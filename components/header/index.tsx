import { cn } from "cn";
import Link from "next/link";
import { SiteNav } from "@/components/header/nav";
import { SITE_NAME } from "@/config";

export function SiteHeader() {
  return (
    <header className="cpx flex items-center justify-between py-12">
      <Link
        className={cn(
          "font-heading relative font-medium tracking-wider",
          // expanded hit area
          "before:absolute before:inset-x-0 before:-inset-y-1.5"
        )}
        href="/"
      >
        {SITE_NAME}
      </Link>
      <SiteNav />
    </header>
  );
}
