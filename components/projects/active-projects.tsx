import Link from "next/link";
import type { Project } from "@/config";
import { PROJECTS } from "@/config";

const ACTIVE_PROJECTS = PROJECTS.filter(
  (project) => project.status === "active"
);

export function ActiveProjects() {
  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">
        Active Projects
      </h2>
      <div className="flex flex-col gap-6">
        {ACTIVE_PROJECTS.map((project) => (
          <ActiveProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

function ActiveProjectCard({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-[0.25fr_1fr]">
      <div className="text-foreground/80 flex items-center gap-4">
        {!!project.icon && <project.icon className="size-4" />}
        <Link
          className="font-heading font-medium tracking-wider underline decoration-[0.25px] underline-offset-4"
          href={project.url ?? "/"}
          target="_blank"
        >
          {project.name}
        </Link>
      </div>
      <div>
        <p className="text-muted-foreground">{project.description}</p>
      </div>
    </div>
  );
}
