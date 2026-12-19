import { useEffect, useRef } from "react";
import { Link } from "react-router";
import type { Project } from "../data/projects";
import ProjectLinks from "./ProjectLinks";

export default function Briefing({ project, onClose }: { project: Project; onClose: () => void }) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		ref.current?.showModal();
	}, []);

	return (
		<dialog
			ref={ref}
			aria-labelledby="briefing-name"
			onClose={onClose}
			// A click on the backdrop lands on the dialog element itself.
			onClick={(event) => event.target === ref.current && ref.current?.close()}
		>
			<div className="briefing">
				<button type="button" className="close" onClick={() => ref.current?.close()}>
					Return to map
				</button>
				<p className="eyebrow">Mission briefing</p>
				<h2 id="briefing-name">{project.name}</h2>
				<p>{project.summary}</p>
				<ul className="stack">
					{project.tech.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
				<ul>
					{project.highlights.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
				<ProjectLinks project={project} />
				<p>
					<Link to={`/projects/${project.slug}`}>{project.videoId ? "Full page and demo video" : "Full page"}</Link>
				</p>
				{project.image && <img src={project.image} alt={`${project.name} preview`} />}
			</div>
		</dialog>
	);
}
