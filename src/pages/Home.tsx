import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import photo from "../assets/images/me.jpg";
import Briefing from "../components/Briefing";
import NameMark from "../components/NameMark";
import PlanetArt from "../components/PlanetArt";
import { profile } from "../data/profile";
import { projects, type Project } from "../data/projects";

/** Skills offered as constellation filters. */
const skills = ["TypeScript", "JavaScript", "React", "Node.js", "Express", "MongoDB", "C#", "ASP.NET Core", "Python", "PyTorch"];
const FLIGHT_MS = 450;

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function Home() {
	const [skill, setSkill] = useState<string | null>(null);
	const [target, setTarget] = useState<Project | null>(null);
	const [open, setOpen] = useState(false);
	const [list, setList] = useState(reducedMotion);

	// Fly toward the chosen planet, then show the briefing.
	useEffect(() => {
		if (!target) return;
		const timer = window.setTimeout(() => setOpen(true), list || reducedMotion() ? 0 : FLIGHT_MS);
		return () => window.clearTimeout(timer);
	}, [target, list]);

	const matches = (project: Project) => !skill || project.tech.includes(skill);
	const constellation = projects
		.filter((project) => skill && matches(project))
		.map((project) => project.planet)
		.sort((a, b) => a.x - b.x);

	return (
		<div className="home">
			<section className="hero">
				<img src={photo} alt={profile.name} />
				<div>
					<h1>
						<NameMark name={profile.name} />
					</h1>
					<p className="role">
						{profile.title} · {profile.location}
					</p>
					<p>{profile.summary}</p>
					<p className="looking">{profile.lookingFor}</p>
					<ul className="stack">
						{profile.badges.map((badge) => (
							<li key={badge}>{badge}</li>
						))}
					</ul>
				</div>
			</section>

			<div className="toolbar">
				<div role="group" aria-label="Filter projects by skill">
					{skills.map((name) => (
						<button key={name} type="button" aria-pressed={skill === name} onClick={() => setSkill(skill === name ? null : name)}>
							{name}
						</button>
					))}
				</div>
				<button type="button" className="view" onClick={() => setList(!list)}>
					{list ? "Map view" : "List view"}
				</button>
			</div>

			<div
				className={`map${list ? " list" : ""}${target ? " zoomed" : ""}`}
				style={target ? { transformOrigin: `${target.planet.x}% ${target.planet.y}%` } : undefined}
			>
				<div className="galaxy" aria-hidden="true" />
				<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
					{constellation.length > 1 && <polyline points={constellation.map((p) => `${p.x},${p.y}`).join(" ")} />}
				</svg>
				{projects.map((project) => (
					<button
						key={project.slug}
						type="button"
						className={`planet${project.featured ? "" : " outer"}${matches(project) ? "" : " dim"}`}
						style={
							{
								"--x": `${project.planet.x}%`,
								"--y": `${project.planet.y}%`,
								"--size": `${project.planet.size}px`
							} as CSSProperties
						}
						onClick={() => setTarget(project)}
					>
						<PlanetArt project={project} />
						<span className="label">
							{project.name}
						</span>
					</button>
				))}
			</div>

			<p className="all">
				<Link to="/projects">All projects on one page</Link>
			</p>

			{target && open && (
				<Briefing
					project={target}
					onClose={() => {
						setOpen(false);
						setTarget(null);
					}}
				/>
			)}
		</div>
	);
}
