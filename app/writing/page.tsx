import Link from "next/link";
import { getWritings } from "@/content/writing/posts";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/writing",
  description: "Writing by Shaban Haider",
  title: "Writing",
});

export default function WritingPage() {
  const writings = getWritings();

  return (
    <div className="flex h-full flex-col gap-16">
      <ul className="flex flex-col gap-5">
        {writings.map((writing) => (
          <li className="cpx" key={writing.slug}>
            <Link
              className="flex items-baseline justify-between gap-8 border-b py-4 last:border-b-0"
              href={`/writing/${writing.slug}`}
            >
              <span className="link-underline font-heading text-foreground/85 font-medium tracking-wider">
                {writing.title}
              </span>
              <time
                className="text-muted-foreground shrink-0 font-mono text-sm"
                dateTime={writing.date}
              >
                {writing.date.slice(0, 4)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
