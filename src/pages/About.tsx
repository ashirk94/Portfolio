import ProfileLinks from "../components/ProfileLinks";
import { profile } from "../data/profile";

export default function About() {
	return (
		<section>
			<h1>About me</h1>
			{profile.about.map((part) => (
				<div key={part.heading}>
					<h2>{part.heading}</h2>
					<p>{part.text}</p>
				</div>
			))}
			<h2>Get in touch</h2>
			<p>{profile.lookingFor} Message me on LinkedIn, or see what I'm building on GitHub.</p>
			<ProfileLinks />
		</section>
	);
}
