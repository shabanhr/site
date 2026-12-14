"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteNav } from "@/components/header/nav";
import { SITE_NAME } from "@/config";

export function SiteHeader() {
  const isHome = usePathname() === "/";

  return (
    <header className="cpx flex items-center justify-between py-16">
      {isHome ? (
        <h1 className="font-heading font-medium tracking-wider">{SITE_NAME}</h1>
      ) : (
        <Link className="font-heading font-medium tracking-wider" href="/">
          {SITE_NAME}
        </Link>
      )}
      <SiteNav />
    </header>
  );
}
