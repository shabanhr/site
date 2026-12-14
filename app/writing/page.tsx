import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/writing",
  description: "Writing by Shaban Haider",
  title: "Writing",
});

export default function WritingPage() {
  return (
    <div className="flex h-full flex-col gap-16">
      <div className="cpx">
        <p className="text-muted-foreground">
          Nothing here yet. I’ll bring the first piece soon.
        </p>
      </div>
    </div>
  );
}
