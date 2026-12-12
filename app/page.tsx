import Link from "next/link";
import { SOCIAL_HANDLE } from "@/config";
import { profilePageJsonLd } from "@/config/json-ld";

const START_YEAR = 2023;

const works = [
  {
    title: "Efferd",
    tagline: "latest one",
    description:
      "A collection of components/blocks build using shadcn/ui for building modern web applications.",
    url: "https://ui.efferd.com",
  },
  {
    title: "Ambassador at 21st Dev",
    tagline: "joind in Fed 2025",
    description:
      "I am an ambassador at 21st.dev. I contribute to the community by sharing my components and knowledge with others.",
    url: `https://21st.dev/community/${SOCIAL_HANDLE}`,
  },
  {
    title: "Ilhaf",
    tagline: "acquired",
    description:
      "Ilhaf is an online diary for reciters. where reciters can find all the content they need to recite.",
    url: "https://ilhaf.com",
  },
  {
    title: "Shhaz",
    tagline: "built when I was 15",
    description:
      "shhaz.com - Explore millions of names with their origin, meaning, gender, pronunciation, lucky number, and more.",
    url: "https://shhaz.com",
  },
];

export default function Home() {
  const birthDate = new Date("2007-02-09");
  const today = new Date();
  const age =
    today.getFullYear() -
    birthDate.getFullYear() -
    (today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate())
      ? 1
      : 0);

  const yearsOfExperience = new Date().getFullYear() - START_YEAR; // Started coding in 2020

  return (
    <div className="flex h-full flex-col">
      <script type="application/ld+json">
        {JSON.stringify(profilePageJsonLd)}
      </script>
      <div className="cpx border-b py-6">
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
    </div>
  );
}
