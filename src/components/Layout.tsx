import { NavLink, Outlet } from "react-router";
import ProfileLinks from "./ProfileLinks";

const tabs = [
	{ to: "/", label: "Galaxy Map", icon: "M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10M3 17c-3-3 15-13 18-10s-15 13-18 10" },
	{ to: "/projects", label: "Projects", icon: "M12 3l9 5l-9 5l-9-5zM3 13l9 5l9-5" },
	{ to: "/about", label: "About", icon: "M12 3a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4 21c1-9 15-9 16 0" }
];

export default function Layout() {
	return (
		<>
			<div className="sky" aria-hidden="true" />
			<header>
				<nav aria-label="Main">
					{tabs.map((tab) => (
						<NavLink key={tab.to} to={tab.to} end={tab.to === "/"}>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d={tab.icon} />
							</svg>
							{tab.label}
						</NavLink>
					))}
					<ProfileLinks />
				</nav>
			</header>
			<main>
				<Outlet />
			</main>
			<footer>
				<span className="credit">
					Galaxy NGC 4414:{" "}
					<a href="https://commons.wikimedia.org/wiki/File:NGC_4414_(NASA-med).jpg" target="_blank" rel="noreferrer">
						The Hubble Heritage Team (AURA/STScI/NASA)
					</a>
					{" · "}Interface inspired by Mass Effect 3. Not affiliated with BioWare or Electronic Arts.
				</span>
			</footer>
		</>
	);
}
