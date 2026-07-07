#!/usr/bin/env node
/**
 * Embedding pipeline: scraped txt files → gemini-embedding-001 → Supabase pgvector
 *
 * Run once (or after new scrapes):
 *   set GEMINI_API_KEY=your_key
 *   set SUPABASE_URL=https://xxxx.supabase.co
 *   set SUPABASE_SERVICE_KEY=your_service_role_key
 *   node scripts/embed.mjs
 *
 * Options:
 *   --category islamic    Only embed one category
 *   --reset               Delete all existing chunks before re-embedding
 */

import { readFileSync, readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SCRAPED_DIR = join(root, "..", "scraped"); // C:\dikistop\scraped

const CHUNK_SIZE = 6000;   // chars per embedding — smaller than extractor for precision
const CHUNK_STEP = 5500;
const EMBED_DELAY = 200;   // ms between API calls (free tier: 1500 req/min for embedding)
const BATCH_UPSERT = 50;   // rows per Supabase upsert

const TRADITION_MAP = {
  vedic: "Vedic / Hindu",
  ayurveda: "Ayurveda",
  islamic: "Islamic / Unani",
  buddhist: "Buddhist",
  sikh: "Sikh",
  jain: "Jain",
  zoroastrian: "Zoroastrian",
  jewish: "Jewish",
  christian: "Christian",
  yoga_tantra: "Yoga / Tantra",
};

// ── ENV CHECK ────────────────────────────────────────────────────────────────
const GEMINI_KEY = process.env.GEMINI_API_KEY;
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY;

if (!GEMINI_KEY || !SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Missing env vars. Set GEMINI_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_KEY.");
  process.exit(1);
}

// ── DYNAMIC IMPORTS (avoid bundler issues) ───────────────────────────────────
const { GoogleGenAI } = await import("@google/genai");
const { createClient } = await import("@supabase/supabase-js");

const ai = new GoogleGenAI({ apiKey: GEMINI_KEY });
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── ARGS ─────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const catFilter = args.includes("--category") ? args[args.indexOf("--category") + 1] : null;
const doReset = args.includes("--reset");

// ── HELPERS ──────────────────────────────────────────────────────────────────
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function chunkText(text) {
  const chunks = [];
  let pos = 0;
  while (pos < text.length) {
    chunks.push(text.slice(pos, pos + CHUNK_SIZE));
    pos += CHUNK_STEP;
  }
  return chunks;
}

async function embedText(text) {
  const result = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: { taskType: "RETRIEVAL_DOCUMENT", outputDimensionality: 768 },
  });
  return result.embeddings?.[0]?.values ?? [];
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
if (doReset) {
  const { error } = await supabase.from("document_chunks").delete().neq("id", 0);
  if (error) console.error("Reset error:", error.message);
  else console.log("Cleared all existing chunks.");
}

// Find already-embedded source files to skip
const { data: existing } = await supabase
  .from("document_chunks")
  .select("source_file")
  .limit(10000);
const embeddedFiles = new Set((existing ?? []).map((r) => r.source_file));

let totalChunks = 0;
let totalFiles = 0;

for (const cat of Object.keys(TRADITION_MAP)) {
  if (catFilter && cat !== catFilter) continue;
  const catDir = join(SCRAPED_DIR, cat);
  let files;
  try {
    files = readdirSync(catDir).filter((f) => f.endsWith(".txt"));
  } catch {
    continue;
  }

  const tradition = TRADITION_MAP[cat];
  console.log(`\n[${cat}] ${files.length} files`);

  for (const fname of files) {
    const sourceKey = `${cat}/${fname}`;
    if (embeddedFiles.has(sourceKey)) {
      process.stdout.write(`  skip ${fname} (already embedded)\n`);
      continue;
    }

    const fpath = join(catDir, fname);
    const text = readFileSync(fpath, "utf-8");
    if (text.length < 200) continue;

    const chunks = chunkText(text);
    process.stdout.write(`  ${fname} — ${chunks.length} chunks `);

    const rows = [];
    for (let i = 0; i < chunks.length; i++) {
      try {
        const embedding = await embedText(chunks[i]);
        rows.push({
          tradition,
          source_file: sourceKey,
          chunk_index: i,
          content: chunks[i].slice(0, 2000), // store preview for context window
          embedding,
        });
        process.stdout.write(".");
        await sleep(EMBED_DELAY);
      } catch (e) {
        if (e.message?.includes("429")) {
          console.log("\n  [rate limit] sleeping 60s...");
          await sleep(60000);
          i--; // retry
        } else {
          console.error(`\n  [error] chunk ${i}: ${e.message}`);
        }
      }

      // Batch upsert every BATCH_UPSERT rows
      if (rows.length >= BATCH_UPSERT) {
        const { error } = await supabase.from("document_chunks").insert(rows.splice(0));
        if (error) console.error("\n  [db error]", error.message);
      }
    }

    // Flush remaining rows
    if (rows.length > 0) {
      const { error } = await supabase.from("document_chunks").insert(rows);
      if (error) console.error("\n  [db error]", error.message);
    }

    totalChunks += chunks.length;
    totalFiles++;
    console.log(" done");
  }
}

console.log(`\nEmbedding complete: ${totalFiles} files, ${totalChunks} chunks.`);
