import Link from "next/link";
import { SOCIAL_LINKS } from "@/config";
import { GithubIcon } from "./icons/github-icon";
import { OpenaiIcon } from "./icons/openai-icon";
import { XIcon } from "./icons/x-icon";
import { Button } from "./ui/button";

const footerLinks = [
  {
    id: "chatgpt",
    href: "https://chatgpt.com/?hints=search&prompt=Who%20is%20Shaban%20Haider%3F",
    icon: OpenaiIcon,
  },
  {
    id: "github",
    href: SOCIAL_LINKS.github,
    icon: GithubIcon,
  },
  {
    id: "x",
    href: SOCIAL_LINKS.x,
    icon: XIcon,
  },
];

export function SiteFooter() {
  return (
    <footer className="text-muted-foreground cpx flex py-4">
      {footerLinks.map((link) => (
        <Button
          key={link.id}
          nativeButton={false}
          rel="noopener noreferrer"
          render={<Link href={link.href} target="_blank" />}
          size="icon-sm"
          variant="ghost"
        >
          <link.icon aria-label={link.id} className="size-3.5" />
        </Button>
      ))}
    </footer>
  );
}
