import Link from "next/link";
import type { Project } from "@/config";
import { PROJECTS } from "@/config";

export function Projects() {
  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">Projects</h2>
      <div className="flex flex-col gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-[0.3fr_1fr_0.1fr]">
      <div className="text-foreground/85 flex items-center gap-4">
        {!!project.icon && <project.icon className="size-4" />}
        {project.url === undefined ? (
          <span className="font-heading font-medium tracking-wider">
            {project.name}
          </span>
        ) : (
          <Link
            className="font-heading link-underline font-medium tracking-wider"
            href={project.url}
            target="_blank"
          >
            {project.name}
          </Link>
        )}
      </div>
      <p className="text-muted-foreground">{project.description}</p>
      <span className="text-muted-foreground">{project.status}</span>
    </div>
  );
}
