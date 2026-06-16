import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-bg text-text">
      <p className="text-[120px] font-bold leading-none text-elevated select-none">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted text-sm">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="mt-2 px-6 py-2.5 rounded-md bg-elevated border border-border text-sm text-silver hover:text-text transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
