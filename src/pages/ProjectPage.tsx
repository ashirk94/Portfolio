import { useParams } from "react-router";
import ProjectLinks from "../components/ProjectLinks";
import { findProject } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectPage() {
	const project = findProject(useParams().slug);
	if (!project) return <NotFound />;

	return (
		<article>
			<h1>{project.name}</h1>
			<p>{project.summary}</p>
			<p className="tech">{project.tech.join(" · ")}</p>
			<ProjectLinks project={project} />
			{project.highlights.length > 0 && (
				<ul>
					{project.highlights.map((highlight) => (
						<li key={highlight}>{highlight}</li>
					))}
				</ul>
			)}
			{project.videoId ? (
				<iframe
					src={`https://www.youtube-nocookie.com/embed/${project.videoId}`}
					title={`${project.name} demo video`}
					allow="encrypted-media; picture-in-picture"
					allowFullScreen
				/>
			) : (
				project.image && <img src={project.image} alt={`${project.name} preview`} />
			)}
		</article>
	);
}
