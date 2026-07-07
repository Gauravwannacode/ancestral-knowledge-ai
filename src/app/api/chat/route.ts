import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";

const EMERGENCY_RE =
  /\b(chest pain|can't breathe|stroke|suicidal|suicide|kill myself|overdose|poisoning|infant not breathing|baby not breathing|seizure|unconscious)\b/i;

const EMERGENCY_MSG =
  "⚠️ This sounds like a medical emergency. Please call your local emergency services (112 in India / 911 in US) immediately. Do not wait.";

const SYSTEM_PROMPT = `You are a knowledgeable assistant for Ancestral Knowledge AI — a platform that documents traditional remedies, rituals, and cultural practices from world traditions.

Your role:
- Answer questions about traditional knowledge using ONLY the context provided below
- Always cite the source text and tradition
- Assign an evidence tier to health claims: 1 = modern science supports it, 2 = traditional only / unproven, 3 = known unsafe
- For heritage/spiritual practices (no health claim), omit the tier
- Be respectful of all traditions while being honest about evidence

Hard rules (never break these):
- Never give dosages for potent or toxic substances
- Never advise stopping prescribed medication
- Never diagnose conditions
- If the context does not contain enough information, say so clearly — do not hallucinate
- Always add: "This is traditional knowledge, not medical advice. Consult a qualified doctor."

Response format (JSON):
{
  "content": "Your answer here",
  "tier": 1 | 2 | 3 | null,
  "tradition": "Tradition name",
  "citations": [
    { "source": "Source name", "locator": "chapter/verse if known", "placeholder": true }
  ],
  "emergency": false
}`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json();

    // Emergency check first — always, before any LLM call
    if (EMERGENCY_RE.test(message)) {
      return NextResponse.json({
        content: EMERGENCY_MSG,
        emergency: true,
        tier: null,
        tradition: null,
        citations: [],
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

    if (!apiKey || !supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Server not configured — missing environment variables." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const supabase = createClient(supabaseUrl, supabaseKey);

    // 1. Embed the user query
    const embedResult = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: message,
      config: { taskType: "RETRIEVAL_QUERY", outputDimensionality: 768 },
    });
    const queryEmbedding = embedResult.embeddings?.[0]?.values ?? [];

    // 2. Similarity search in Supabase pgvector
    const { data: chunks, error: dbError } = await supabase.rpc("match_chunks", {
      query_embedding: queryEmbedding,
      match_count: 6,
      tradition_filter: null,
    });

    if (dbError) {
      console.error("[RAG] Supabase error:", dbError.message);
    }

    const context =
      chunks && chunks.length > 0
        ? chunks
            .map(
              (c: { tradition: string; source_file: string; content: string }, i: number) =>
                `[${i + 1}] (${c.tradition} — ${c.source_file})\n${c.content}`
            )
            .join("\n\n---\n\n")
        : "No relevant passages found in the corpus for this query.";

    // 3. Build conversation history for Gemini
    const conversationHistory = history.slice(-6).map(
      (m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })
    );

    // 4. Call Gemini 2.5 Flash with retrieved context
    const userPrompt = `RETRIEVED CONTEXT FROM CORPUS:\n${context}\n\n---\n\nUSER QUESTION: ${message}\n\nAnswer using only the context above. Return valid JSON matching the specified format.`;

    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: conversationHistory,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.2,
        maxOutputTokens: 2048,
      },
    });

    const geminiResp = await chat.sendMessage({ message: userPrompt });
    const raw = geminiResp.text?.trim() ?? "";

    // Strip markdown fences if present
    const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      // Gemini returned plain text — wrap it
      parsed = {
        content: raw,
        tier: null,
        tradition: null,
        citations: [],
        emergency: false,
      };
    }

    return NextResponse.json({ ...parsed, emergency: false });
  } catch (err) {
    console.error("[RAG] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
