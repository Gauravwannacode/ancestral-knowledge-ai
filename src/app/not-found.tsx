import Link from "next/link";
import { ShinyText } from "@/components/ui/ShinyText";

/** Custom 404. */
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-content flex-col items-center justify-center px-6 py-24 text-center">
      <ShinyText text="( 404 )" className="mb-4" />
      <h1 className="font-serif text-5xl sm:text-7xl">Lost the thread</h1>
      <p className="mt-5 max-w-md text-muted">
        This page has slipped out of the record. Let&apos;s get you back to
        something grounded.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-accent px-7 py-3 font-medium text-on-accent transition-transform hover:scale-[1.03]"
        >
          Back home
        </Link>
        <Link
          href="/library"
          className="rounded-full border border-border px-7 py-3 font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          Browse the library
        </Link>
      </div>
    </div>
  );
}
