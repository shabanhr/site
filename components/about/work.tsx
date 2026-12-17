import Link from "next/link";
import { MultiTencoIcon } from "@/components/icons/multi-tenco-icon";

export interface Work {
  company: string;
  description: React.ReactNode;
  end: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  role: string;
  start: string;
}

const periodDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

const formatPeriod = (value: string) =>
  periodDate.format(new Date(`${value}-01T00:00:00Z`));

export const WORK: Work[] = [
  {
    company: "Multi-Techno",
    role: "Design Engineer",
    start: "2025-01",
    end: "2025-04",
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
          <WorkCard key={`${entry.company}-${entry.start}`} work={entry} />
        ))}
      </div>
    </div>
  );
}

function WorkCard({ work }: { work: Work }) {
  return (
    <div className="flex gap-4 border-b py-6 first:pt-0">
      {work.icon ? <work.icon aria-hidden className="size-8 shrink-0" /> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-foreground/85 font-medium tracking-wider">
              {work.company}
            </h3>
            <p className="text-muted-foreground text-sm">{work.role}</p>
          </div>
          <p className="text-muted-foreground shrink-0 font-mono text-sm font-medium">
            <time dateTime={work.start}>{formatPeriod(work.start)}</time>
            {" – "}
            <time dateTime={work.end}>{formatPeriod(work.end)}</time>
          </p>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {work.description}
        </p>
      </div>
    </div>
  );
}
