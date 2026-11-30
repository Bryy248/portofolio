import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-300 flex-col items-start gap-4 px-4 py-32 sm:px-6">
      <p className="font-mono text-xs tracking-widest text-muted uppercase">404</p>
      <h1 className="text-title font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
