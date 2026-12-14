import Link from "next/link";
import { Projects } from "@/components/projects";
import { profilePageJsonLd } from "@/config/json-ld";

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      <script type="application/ld+json">
        {JSON.stringify(profilePageJsonLd)}
      </script>
      <div className="cpx py-6">
        <h1 className="font-heading tracking-wider">Shaban Haider</h1>
      </div>
      <div className="cpx text-muted-foreground flex flex-1 flex-col justify-center space-y-4 py-6">
        <p className="leading-relaxed">
          A Software Engineer from Pakistan. I work mostly on frounted/design
          stuff O man i love building minial and point-full deletas in a ui.
        </p>

        <p>
          You can gain further insights into my background and interests through
          my{" "}
          <Link className="a" href="/facts">
            facts
          </Link>
          ,{" "}
          <Link className="a" href="/projects">
            projects
          </Link>
          , find me on{" "}
          <Link className="a" href="https://github.com/sshahaider">
            GitHub
          </Link>
          ,{" "}
          <Link className="a" href="https://x.com/sshahaider">
            X (Twitter)
          </Link>
          , and{" "}
          <Link className="a" href="https://www.linkedin.com/in/sshahaider">
            LinkedIn
          </Link>
          .
        </p>
      </div>
      <Projects />
    </div>
  );
}
