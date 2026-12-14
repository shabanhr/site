import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/writing",
  description: "Writing by Shaban Haider",
  title: "Writing",
});

export default function WritingPage() {
  return (
    <div className="flex h-full flex-col">
      <h1 className="font-heading font-medium tracking-tight">Writing</h1>
      <p className="text-muted-foreground leading-relaxed">
        Writing by Shaban Haider
      </p>
    </div>
  );
}
