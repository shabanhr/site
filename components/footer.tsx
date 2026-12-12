import Link from "next/link";
import { SOCIAL_HANDLE } from "@/config";
import { GithubIcon } from "./icons/github-icon";
import { OpenaiIcon } from "./icons/openai-icon";
import { XIcon } from "./icons/x-icon";
import { YoutubeIcon } from "./icons/youtube-icon";
import { Button } from "./ui/button";

const socialLinks = [
  {
    id: "chatgpt",
    href: "https://chatgpt.com/?hints=search&prompt=Who%20is%20Shaban%20Haider%3F",
    icon: OpenaiIcon,
  },
  {
    id: "github",
    href: `https://github.com/${SOCIAL_HANDLE}`,
    icon: GithubIcon,
  },
  {
    id: "youtube",
    href: `https://youtube.com/@${SOCIAL_HANDLE}`,
    icon: YoutubeIcon,
  },
  {
    id: "x",
    href: `https://x.com/${SOCIAL_HANDLE}`,
    icon: XIcon,
  },
];

export function Footer() {
  return (
    <footer className="text-muted-foreground cpx flex py-4">
      {socialLinks.map((link) => (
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
