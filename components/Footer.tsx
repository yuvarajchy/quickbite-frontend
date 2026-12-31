import Link from "next/link";

// Sign-up banner and footer at the bottom of the landing page
export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 py-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand p-10 text-white sm:flex-row sm:items-center">
        <h2 className="max-w-md text-3xl font-bold">
          Hungry already? Create your QuickBite account.
        </h2>
        <div className="flex items-center gap-5">
          <Link href="/register" className="rounded-lg bg-white px-5 py-3 font-bold text-brand">
            Sign up
          </Link>
          <Link href="/login" className="font-bold underline">
            Login
          </Link>
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-2 border-t border-gray-300 pt-6 text-sm text-muted sm:flex-row">
        <p>QuickBite, food ordering and delivery in Nepal.</p>
        <Link href="/forget-password" className="font-bold text-brand">
          Forgot your password?
        </Link>
      </div>
    </footer>
  );
}