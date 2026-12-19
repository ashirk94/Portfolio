import { profile } from "../data/profile";

export default function About() {
	return (
		<section>
			<h1>About me</h1>
			{profile.about.map((paragraph) => (
				<p key={paragraph}>{paragraph}</p>
			))}
		</section>
	);
}
