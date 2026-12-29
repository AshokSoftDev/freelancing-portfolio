import { projects, type Project } from "@/content/editorial";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cover } from "./Cover";
export function Tags({ project }: { project: Project }) {
  return (
    <ul className="tags">
      {project.stack.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
export function WorkList({ featured = false }: { featured?: boolean }) {
  return (
    <div className={"projects" + (featured ? " featured" : "")}>
      {(featured ? projects.slice(0, 3) : projects).map((project) => (
        <Link
          key={project.slug}
          className="project"
          href={"/work/" + project.slug}
        >
          <Cover project={project} />
          <div className="project-content">
            <p className="meta">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Tags project={project} />
            <span className="text-link">
              View case study
              <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
