import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms and conditions for using Ancestral Knowledge AI.",
};

const LAST_UPDATED = "July 7, 2026";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <p className="micro-label mb-4 text-muted">Legal</p>
      <h1 className="font-serif text-4xl text-text sm:text-5xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {LAST_UPDATED}</p>

      <div className="mt-12 space-y-10">
        <Section title="1. Acceptance">
          <p>
            By accessing or using Ancestral Knowledge AI (&ldquo;the Site&rdquo;) you agree to
            these Terms of Use. If you do not agree, please stop using the Site.
          </p>
        </Section>

        <Section title="2. Not medical advice">
          <p>
            <strong className="text-text">
              Nothing on this Site constitutes medical, health, legal, or professional advice.
            </strong>{" "}
            The content is provided for educational and informational purposes only. Traditional
            remedies described here may be unproven, ineffective, or unsafe. Always consult a
            qualified healthcare provider before making any health decisions.
          </p>
          <p className="mt-3">
            In a medical emergency call your local emergency services immediately. Do not delay
            emergency care because of anything you read on this Site.
          </p>
        </Section>

        <Section title="3. Evidence tiers and limitations">
          <p>
            We label entries with evidence tiers (Supported / Traditional / Unsafe) based on our
            current review of available literature. These labels:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>reflect the state of evidence at the time of publication and may become outdated;</li>
            <li>are not a substitute for peer-reviewed clinical guidance;</li>
            <li>do not account for your individual health circumstances.</li>
          </ul>
          <p className="mt-3">Citations marked &ldquo;PLACEHOLDER — verify before launch&rdquo; have not yet been independently verified and should not be relied upon.</p>
        </Section>

        <Section title="4. Intellectual property">
          <p>
            Original content on this Site (design, curation, commentary) is &copy; Ancestral
            Knowledge AI. Scraped source texts are public-domain or used under fair use for
            educational reference. If you believe any content infringes your rights, contact us at{" "}
            <a href="mailto:legal@ancestralknowledge.ai" className="text-accent underline">
              legal@ancestralknowledge.ai
            </a>
            .
          </p>
        </Section>

        <Section title="5. Permitted use">
          <p>You may use the Site for personal, non-commercial reference. You may not:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>scrape or bulk-download content for redistribution;</li>
            <li>use automated tools to abuse the AI chat feature;</li>
            <li>misrepresent content from this Site as verified medical guidance;</li>
            <li>attempt to circumvent any technical measures on the Site.</li>
          </ul>
        </Section>

        <Section title="6. AI chat">
          <p>
            The AI chat feature generates responses using a language model. Responses may contain
            errors, hallucinations, or outdated information. Do not rely on AI chat responses for
            medical, legal, or financial decisions. Chat history is not stored after your session
            ends.
          </p>
        </Section>

        <Section title="7. Disclaimer of warranties">
          <p>
            The Site is provided &ldquo;as is&rdquo; without warranties of any kind, express or
            implied. We do not warrant that the Site will be uninterrupted, error-free, or free of
            harmful components.
          </p>
        </Section>

        <Section title="8. Limitation of liability">
          <p>
            To the fullest extent permitted by law, Ancestral Knowledge AI and its contributors
            are not liable for any direct, indirect, incidental, or consequential damages arising
            from your use of the Site or reliance on its content.
          </p>
        </Section>

        <Section title="9. Changes">
          <p>
            We may update these Terms at any time. The &ldquo;Last updated&rdquo; date reflects
            the most recent revision. Continued use of the Site after changes constitutes
            acceptance.
          </p>
        </Section>

        <Section title="10. Governing law">
          <p>
            These Terms are governed by the laws of India. Any disputes shall be subject to the
            exclusive jurisdiction of the courts of India.
          </p>
        </Section>

        <Section title="11. Contact">
          <p>
            Questions about these Terms? Email{" "}
            <a href="mailto:legal@ancestralknowledge.ai" className="text-accent underline">
              legal@ancestralknowledge.ai
            </a>
            .
          </p>
        </Section>
      </div>

      <div className="mt-16 flex gap-6 text-sm text-muted">
        <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
        <Link href="/" className="hover:text-accent">Back to home</Link>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-serif text-xl text-text">{title}</h2>
      <div className="text-muted leading-relaxed">{children}</div>
    </section>
  );
}
