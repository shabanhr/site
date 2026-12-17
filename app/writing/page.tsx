import Link from "next/link";
import { formatWritingDate, getWritings } from "@/content/writing/posts";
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
      <div className="cpx">
        <p className="text-muted-foreground">
          Longer notes on projects. The first one is still a draft.
        </p>
      </div>
      <ul>
        {writings.map((writing) => (
          <li className="border-b border-dashed" key={writing.slug}>
            <Link
              className="cpx hover:text-foreground flex flex-col gap-2 py-5"
              href={`/writing/${writing.slug}`}
            >
              <span className="font-medium">{writing.title}</span>
              <span className="text-muted-foreground text-sm leading-relaxed">
                {writing.description}
              </span>
              <span className="text-muted-foreground text-sm">
                <time dateTime={writing.date}>
                  {formatWritingDate(writing.date)}
                </time>
                <span aria-hidden="true"> · </span>
                {writing.minutes} min read
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
