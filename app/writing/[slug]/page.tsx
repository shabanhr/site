import { notFound } from "next/navigation";
import { WritingMarkdown } from "@/components/writing/markdown";
import {
  formatWritingDate,
  getWriting,
  getWritings,
} from "@/content/writing/posts";
import { constructMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getWritings().map((writing) => ({ slug: writing.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const writing = getWriting(slug);

  if (!writing) {
    return {};
  }

  return constructMetadata({
    url: `/writing/${writing.slug}`,
    description: writing.description,
    title: writing.title,
  });
}

export default async function WritingEntryPage({
  params,
}: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const writing = getWriting(slug);

  if (!writing) {
    notFound();
  }

  return (
    <article className="flex h-full flex-col gap-16">
      <div className="cpx flex flex-col gap-1">
        <h1 className="font-heading text-lg font-medium tracking-wider">
          {writing.title}
        </h1>
        <p className="text-muted-foreground font-mono text-xs">
          <time dateTime={writing.date}>{formatWritingDate(writing.date)}</time>
          <span aria-hidden="true"> · </span>
          {writing.minutes} min read
        </p>
      </div>
      <div className="typeset typeset-writing cpx">
        <WritingMarkdown source={writing.body} />
      </div>
    </article>
  );
}
