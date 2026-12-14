import Link from "next/link";
import { ActiveProjects } from "@/components/projects/active-projects";
import { SOCIAL_LINKS } from "@/config";
import { profilePageJsonLd } from "@/config/json-ld";

export default function Home() {
  return (
    <div className="flex h-full flex-col gap-16">
      <script type="application/ld+json">
        {JSON.stringify(profilePageJsonLd)}
      </script>

      <div className="cpx text-foreground/85 flex flex-1 flex-col justify-center space-y-4">
        <p>
          A software engineer from Pakistan working somewhere between design and
          code. You’ll find me doing both in the same file.
        </p>
        <p>
          I got into the web back in school. I made my first website with
          WordPress in 2020, taught myself to code in 2021, and I’ve been
          building ever since. These days I’m working on{" "}
          <Link className="link-underline" href="https://efferd.com">
            Efferd
          </Link>
          , a library of shadcn/ui blocks used by 50k+ developers around the
          world. You might even be one of them.
        </p>
        <p>
          After hours, you’ll find me at the gym. Curious? I’ve put some truths
          about me on my{" "}
          <Link className="link-underline" href="/facts">
            facts
          </Link>{" "}
          page. Or just come say hi on{" "}
          <Link
            className="link-underline"
            href={SOCIAL_LINKS.x}
            rel="noopener noreferrer"
            target="_blank"
          >
            X
          </Link>
          .
        </p>
      </div>
      <ActiveProjects />
    </div>
  );
}
