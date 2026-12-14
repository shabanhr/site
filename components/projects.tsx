import type { Project } from "@/config";
import { PROJECTS } from "@/config";

export function Projects() {
  return (
    <div className="cpx flex flex-col gap-6">
      <h2 className="font-heading tracking-wider">Active Projects</h2>
      <div className="flex flex-col gap-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-[0.25fr_1fr] gap-2">
      <div>
        <h3 className="font-heading tracking-wider">{project.name}</h3>
      </div>
      <div>
        <p className="text-muted-foreground text-sm">{project.description}</p>
      </div>
    </div>
  );
}
