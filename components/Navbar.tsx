import Image from "next/image";
import Link from "next/link";

// Top navigation bar for the homepage
export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Image
            src="/quickbite_logo.png"
            alt="QuickBite logo"
            width={44}
            height={44}
          />
          QuickBite
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="#restaurants"
            className="hidden text-muted hover:text-brand sm:block"
          >
            Restaurants
          </a>
          <Link href="/login" className="font-bold hover:text-brand">
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-brand px-4 py-2 font-bold text-white hover:bg-brand-dark"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}