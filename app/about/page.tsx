import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/about",
  description: "About Shaban Haider",
  title: "About",
});

export default function AboutPage() {
  return (
    <div className="flex h-full flex-col">
      <h1 className="font-heading font-medium tracking-tight">About</h1>
      <p className="text-muted-foreground leading-relaxed">
        Things that are true about me. None of them are ranked.
      </p>
    </div>
  );
}
