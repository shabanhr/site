import Link from "next/link";
import { SiteNav } from "@/components/header/nav";
import { SITE_NAME } from "@/config";

export function SiteHeader() {
  return (
    <header className="cpx flex items-center justify-between py-12">
      <Link className="font-heading font-medium tracking-wider" href="/">
        {SITE_NAME}
      </Link>
      <SiteNav />
    </header>
  );
}
