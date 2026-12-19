import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-semibold tracking-tightest">Not found</h1>
      <p className="mt-2 text-content-secondary">
        That page doesn't exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-content px-6 py-3 text-[14px] text-content-inverse dark:bg-content-inverse dark:text-content"
      >
        Back home
      </Link>
    </div>
  );
}
