import { cn } from "cn";
import Link from "next/link";
import type { Project } from "@/config";
import { PROJECTS } from "@/config";

export function Projects() {
  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">Projects</h2>
      <div className="flex flex-col">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const active = project.status === "active";
  const nameClassName = "font-heading font-medium tracking-wider";

  return (
    <div className="grid grid-cols-[1fr_auto] border-b py-4 last:border-b-0 max-md:gap-y-1 md:grid-cols-[0.3fr_1fr_0.1fr]">
      <div
        className={cn(
          "col-start-1 row-start-1 flex items-center gap-4",
          active ? "text-foreground/85" : "text-muted-foreground"
        )}
      >
        {!!project.icon && <project.icon className="size-4" />}
        {project.url ? (
          <Link
            className={cn(nameClassName, "link-underline")}
            href={project.url}
            target="_blank"
          >
            {project.name}
          </Link>
        ) : (
          <span className={nameClassName}>{project.name}</span>
        )}
      </div>
      <p
        className={cn(
          "col-span-2 row-start-2 max-md:ps-8 md:col-span-1 md:col-start-2 md:row-start-1",
          active ? "text-muted-foreground" : "text-muted-foreground/80"
        )}
      >
        {project.description}
      </p>
      <span className="text-muted-foreground col-start-2 row-start-1 font-mono font-medium md:col-start-3">
        {project.status}
      </span>
    </div>
  );
}
