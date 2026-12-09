import { projects } from "@/data/projects";
import { HorizontalProjects } from "@/components/showcase/HorizontalProjects";

export function ProjectsShowcase() {
  return <HorizontalProjects projects={projects} />;
}
