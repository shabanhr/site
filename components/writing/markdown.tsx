import Image from "next/image";
import Link from "next/link";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  a: ({ href, children }) => {
    if (!href) {
      return children;
    }
    if (href.startsWith("/")) {
      return <Link href={href}>{children}</Link>;
    }
    return (
      <a href={href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  },
  img: ({ alt, src }) => {
    if (typeof src !== "string") {
      return null;
    }

    return (
      <Image
        alt={alt ?? ""}
        className="h-auto w-full rounded-lg border"
        height={1440}
        sizes="(min-width: 48rem) 40rem, 100vw"
        src={src}
        width={2560}
      />
    );
  },
};

export function WritingMarkdown({ source }: { source: string }) {
  return (
    <ReactMarkdown components={components} remarkPlugins={[remarkGfm]}>
      {source}
    </ReactMarkdown>
  );
}
