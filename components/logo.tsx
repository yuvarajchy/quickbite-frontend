import Image from "next/image";
import Link from "next/link";

// QuickBite logo, reused on several pages
export default function Logo() {
  return (
    <Link href="/">
      <Image
        src="/quickbite_logo.png"
        alt="QuickBite logo"
        width={110}
        height={110}
        className="rounded-xl"
        priority
      />
    </Link>
  );
}