import Link from "next/link";
import { MultiTencoIcon } from "@/components/icons/multi-tenco-icon";

export interface Work {
  company: string;
  description: React.ReactNode;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  period: string;
  role: string;
}

export const WORK: Work[] = [
  {
    company: "Multi-Techno",
    role: "Design Engineer",
    period: "Jan 2025 – Apr 2025",
    description: (
      <>
        Joined as a Design Engineer intern and was promoted within 15 days.
        Redesigned{" "}
        <Link
          className="link-underline"
          href="https://axonerp.com"
          target="_blank"
        >
          AxonERP
        </Link>{" "}
        with shadcn/ui, built new product pages, and refreshed Multi-Techno’s
        logo and visual identity.
      </>
    ),
    icon: MultiTencoIcon,
  },
];

export function Work() {
  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">Work</h2>
      <div className="flex flex-col">
        {WORK.map((entry) => (
          <WorkCard key={`${entry.company}-${entry.period}`} work={entry} />
        ))}
      </div>
    </div>
  );
}

function WorkCard({ work }: { work: Work }) {
  return (
    <div className="flex gap-4 border-b py-6 first:pt-0 last:border-b-0">
      {work.icon ? <work.icon aria-hidden className="size-8 shrink-0" /> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-foreground/85 font-medium tracking-wider">
              {work.company}
            </h3>
            <p className="text-muted-foreground text-sm">{work.role}</p>
          </div>
          <time
            className="text-muted-foreground shrink-0 font-mono text-sm font-medium"
            dateTime="2025-01/2025-04"
          >
            {work.period}
          </time>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {work.description}
        </p>
      </div>
    </div>
  );
}
