import { Link } from "react-router";
import type { Project } from "../data/projects";
import ProjectLinks from "./ProjectLinks";

export default function ProjectCard({ project }: { project: Project }) {
	return (
		<article className="card">
			<h3>
				<Link to={`/projects/${project.slug}`}>{project.name}</Link>
			</h3>
			<p>{project.summary}</p>
			<p className="tech">{project.tech.join(" · ")}</p>
			<ProjectLinks project={project} />
		</article>
	);
}
