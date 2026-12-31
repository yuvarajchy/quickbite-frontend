import Image from "next/image";
import Link from "next/link";

// Top navigation bar that stays visible while scrolling
export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Image
            src="/quickbite_logo.png"
            alt="QuickBite logo"
            width={48}
            height={48}
          />
          <span>
            Quick<span className="text-brand">Bite</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="#restaurants"
            className="hidden font-bold text-muted transition hover:text-brand sm:block"
          >
            Restaurants
          </a>
          <Link
            href="/login"
            className="rounded-full px-4 py-2 font-bold transition hover:bg-brand-light hover:text-brand"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-brand px-5 py-2 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}