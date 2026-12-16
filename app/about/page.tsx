import { Education } from "@/components/about/education";
import { Projects } from "@/components/about/projects";
import { Stack } from "@/components/about/stack";
import { Work } from "@/components/about/work";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/about",
  description: "About Shaban Haider",
  title: "About",
});

export default function AboutPage() {
  return (
    <div className="flex h-full flex-col gap-16">
      <div className="cpx text-foreground/85 flex flex-col gap-4">
        <p>
          My work sits at the intersection of design and engineering. I care
          about craft, speed, and the details that make software feel
          considered.
        </p>
        <p>Below is a fuller picture of the projects I’ve built.</p>
      </div>
      <Work />
      <Projects />
      <Education />
      <Stack />
    </div>
  );
}
