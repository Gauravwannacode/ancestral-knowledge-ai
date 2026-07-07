import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ancestral Knowledge AI collects, uses, and protects your information.",
};

const LAST_UPDATED = "July 7, 2026";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <p className="micro-label mb-4 text-muted">Legal</p>
      <h1 className="font-serif text-4xl text-text sm:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {LAST_UPDATED}</p>

      <div className="prose-custom mt-12 space-y-10">
        <Section title="1. Who we are">
          <p>
            Ancestral Knowledge AI (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a
            reference platform for traditional knowledge. Our website is located at{" "}
            <span className="text-accent">ancestralknowledge.ai</span>. Questions about this policy
            can be directed to{" "}
            <a href="mailto:privacy@ancestralknowledge.ai" className="text-accent underline">
              privacy@ancestralknowledge.ai
            </a>
            .
          </p>
        </Section>

        <Section title="2. Information we collect">
          <p>
            <strong className="text-text">Information you provide.</strong> We do not require
            account registration. If you contact us by email we receive whatever you include in
            that message.
          </p>
          <p className="mt-3">
            <strong className="text-text">Automatically collected data.</strong> When you visit our
            site, standard server logs and analytics tools may collect your IP address, browser
            type, pages visited, and time spent. We use this solely to understand aggregate usage
            and improve performance.
          </p>
          <p className="mt-3">
            <strong className="text-text">AI chat inputs.</strong> Messages you send to the AI
            chat feature are processed to generate a response and are not stored beyond the
            duration of your session. We do not use chat inputs to train models.
          </p>
          <p className="mt-3">
            <strong className="text-text">Local storage.</strong> We store your theme preference
            (dark / light) in your browser&rsquo;s <code>localStorage</code>. This data never
            leaves your device.
          </p>
        </Section>

        <Section title="3. How we use your information">
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>To serve and improve the website.</li>
            <li>To respond to enquiries you send us.</li>
            <li>To understand aggregate usage patterns (no individual profiling).</li>
            <li>To comply with legal obligations.</li>
          </ul>
          <p className="mt-3">
            We do <strong className="text-text">not</strong> sell, rent, or share your personal
            data with third parties for marketing purposes.
          </p>
        </Section>

        <Section title="4. Third-party services">
          <p>
            We use the following third-party services. Each has its own privacy policy:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>
              <strong className="text-text">Vercel</strong> — hosting and edge network. Vercel may
              log request metadata per their{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong className="text-text">Google Fonts</strong> — font delivery. Fonts are
              loaded at build time and cached; no runtime requests to Google are made after the
              first load.
            </li>
          </ul>
        </Section>

        <Section title="5. Cookies">
          <p>
            We do not use tracking or advertising cookies. The only browser storage we use is{" "}
            <code>localStorage</code> for your theme preference, which is not a cookie and is not
            sent to any server.
          </p>
        </Section>

        <Section title="6. Data retention">
          <p>
            Server logs are retained for a maximum of 30 days and then deleted. Email
            correspondence is retained only as long as necessary to resolve your enquiry.
          </p>
        </Section>

        <Section title="7. Your rights">
          <p>
            Depending on where you are located you may have the right to access, correct, or
            delete personal data we hold about you. To exercise these rights, email us at{" "}
            <a href="mailto:privacy@ancestralknowledge.ai" className="text-accent underline">
              privacy@ancestralknowledge.ai
            </a>
            . We will respond within 30 days.
          </p>
        </Section>

        <Section title="8. Children">
          <p>
            This site is not directed at children under 13. We do not knowingly collect personal
            data from anyone under 13.
          </p>
        </Section>

        <Section title="9. Changes to this policy">
          <p>
            We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at
            the top reflects the most recent revision. Continued use of the site after changes
            constitutes acceptance of the updated policy.
          </p>
        </Section>

        <Section title="10. Contact">
          <p>
            Questions or concerns? Email{" "}
            <a href="mailto:privacy@ancestralknowledge.ai" className="text-accent underline">
              privacy@ancestralknowledge.ai
            </a>
            .
          </p>
        </Section>
      </div>

      <div className="mt-16 flex gap-6 text-sm text-muted">
        <Link href="/terms" className="hover:text-accent">Terms of Use</Link>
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
