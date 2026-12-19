import type { Project } from "../data/projects";

export default function ProjectLinks({ project }: { project: Project }) {
	const links = [
		project.demoUrl && { label: "Live demo", url: project.demoUrl },
		project.repoUrl && { label: "GitHub", url: project.repoUrl },
		project.link
	].filter((link) => !!link);

	return (
		<p className="links">
			{links.map((link) => (
				<a key={link.url} href={link.url} target="_blank" rel="noreferrer">
					{link.label}
				</a>
			))}
		</p>
	);
}
