import { Link } from "react-router";
import photo from "../assets/images/me.jpg";
import ProjectCard from "../components/ProjectCard";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

export default function Home() {
	return (
		<>
			<section className="intro">
				<img src={photo} alt={profile.name} />
				<h1>{profile.name}</h1>
				<p>
					{profile.title} in {profile.location}. {profile.summary}
				</p>
				<Link to="/projects">See all projects</Link>
			</section>
			<section>
				<h2>Selected work</h2>
				<div className="grid">
					{projects.slice(0, 3).map((project) => (
						<ProjectCard key={project.slug} project={project} />
					))}
				</div>
			</section>
		</>
	);
}
