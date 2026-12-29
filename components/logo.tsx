import Link from "next/link";

// QuickBite logo, reused on several pages
export default function Logo() {
  return (
    <Link href="/" className="flex flex-col items-center gap-2">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
        <span className="h-4 w-4 rounded-full border-4 border-white" />
      </span>
      <span className="text-lg font-bold">
        QUICK<span className="text-brand">BITE</span>
      </span>
    </Link>
  );
}