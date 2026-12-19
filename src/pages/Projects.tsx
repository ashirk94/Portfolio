import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const sections = [
	{ title: "Projects", featured: true },
	{ title: "Earlier work", featured: false }
];

export default function Projects() {
	return sections.map((section) => (
		<section key={section.title}>
			<h2>{section.title}</h2>
			<div className="grid">
				{projects
					.filter((project) => project.featured === section.featured)
					.map((project) => (
						<ProjectCard key={project.slug} project={project} />
					))}
			</div>
		</section>
	));
}
