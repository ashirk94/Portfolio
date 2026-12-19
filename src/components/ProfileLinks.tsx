import { profile } from "../data/profile";

/** GitHub and LinkedIn as large buttons: the ways to get in touch. */
export default function ProfileLinks() {
	return (
		<div className="profile-links">
			{profile.links.map((link) => (
				<a key={link.url} href={link.url} target="_blank" rel="noreferrer">
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path d={link.icon} />
					</svg>
					{link.label}
				</a>
			))}
		</div>
	);
}
