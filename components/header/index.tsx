import Link from "next/link";
import { SITE_NAME } from "@/config";

export function SiteHeader() {
  return (
    <header className="cpx flex items-center justify-between py-12">
      <Link className="font-heading tracking-wider" href="/">
        {SITE_NAME}
      </Link>

      <nav className="flex items-center gap-2">
        <Link href="/facts">Facts</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
