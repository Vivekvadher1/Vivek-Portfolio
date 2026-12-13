
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm tracking-[0.3em] uppercase opacity-50">
        Error 404
      </p>

      <h1 className="mt-6 text-6xl font-bold">
        Page not found.
      </h1>

      <p className="mt-4 text-base opacity-60">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 underline underline-offset-4"
      >
        Back to Home
      </Link>
    </main>
  );
}
