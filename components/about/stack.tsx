import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = [
  "Frontend",
  "Backend",
  "Workflow & AI",
  "Personal",
] as const;

type Category = (typeof CATEGORIES)[number];

interface StackItem {
  description: string;
  name: string;
  url: string;
}

const STACK: Record<Category, StackItem[]> = {
  Frontend: [
    {
      name: "React",
      description: "Interfaces, built from components.",
      url: "https://react.dev",
    },
    {
      name: "Next.js",
      description: "The React framework.",
      url: "https://nextjs.org",
    },
    {
      name: "Tailwind CSS",
      description: "Styling in the markup.",
      url: "https://tailwindcss.com",
    },
    {
      name: "shadcn/ui",
      description: "Components I copy in and own.",
      url: "https://ui.shadcn.com",
    },
    {
      name: "UI SDK",
      description: "Unstyled components and behaviors.",
      url: "https://ui-sdk.dev",
    },
    {
      name: "Motion",
      description: "Animation for the interface.",
      url: "https://motion.dev",
    },
  ],
  Backend: [
    {
      name: "Node.js",
      description: "JavaScript on the server.",
      url: "https://nodejs.org",
    },
    {
      name: "Bun",
      description: "Runtime and package manager.",
      url: "https://bun.sh",
    },
    {
      name: "PostgreSQL",
      description: "The database.",
      url: "https://www.postgresql.org",
    },
    {
      name: "Drizzle ORM",
      description: "Type-safe SQL.",
      url: "https://orm.drizzle.team",
    },
    {
      name: "S3",
      description: "Object storage.",
      url: "https://aws.amazon.com/s3/",
    },
  ],
  "Workflow & AI": [
    {
      name: "Claude",
      description: "The model I write with.",
      url: "https://claude.ai",
    },
    {
      name: "Cursor",
      description: "The editor I build in.",
      url: "https://cursor.com",
    },
    {
      name: "Git",
      description: "Version control.",
      url: "https://git-scm.com",
    },
    {
      name: "GitHub",
      description: "Where the code lives.",
      url: "https://github.com",
    },
    {
      name: "Vercel",
      description: "Where it ships.",
      url: "https://vercel.com",
    },
  ],
  Personal: [
    {
      name: "Hevy",
      description: "Workouts and lifting logs.",
      url: "https://www.hevyapp.com",
    },
    {
      name: "Finqalab",
      description: "Stocks, from Pakistan.",
      url: "https://finqalab.com",
    },
    {
      name: "Grok Bot",
      description: "The other model in the chat.",
      url: "https://grok.com/product/bot",
    },
    {
      name: "MyFitnessPal",
      description: "Food and calories.",
      url: "https://www.myfitnesspal.com",
    },
    {
      name: "YouTube Music",
      description: "What I listen to.",
      url: "https://music.youtube.com",
    },
  ],
};

export function Stack() {
  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">Stack</h2>
      <Tabs className="gap-7" defaultValue="Frontend">
        <TabsList aria-label="Tools by category">
          {CATEGORIES.map((name) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {CATEGORIES.map((name) => (
          <TabsContent key={name} value={name}>
            <ul className="grid gap-4">
              {STACK[name].map((item) => (
                <li
                  className="grid items-baseline gap-0.5 md:grid-cols-[9rem_1fr] md:gap-6"
                  key={item.name}
                >
                  <Link
                    className="link-underline text-foreground/85 font-heading w-fit"
                    href={item.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {item.name}
                  </Link>
                  <span className="text-muted-foreground">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
