import { NavLink, Outlet } from "react-router";
import { profile } from "../data/profile";

export default function Layout() {
	return (
		<>
			<header>
				<nav aria-label="Main">
					<NavLink to="/" end>
						{profile.name}
					</NavLink>
					<NavLink to="/projects">Projects</NavLink>
					<NavLink to="/about">About</NavLink>
					<NavLink to="/contact">Contact</NavLink>
				</nav>
			</header>
			<main>
				<Outlet />
			</main>
			<footer>
				{profile.links.map((link) => (
					<a key={link.url} href={link.url} target="_blank" rel="noreferrer">
						{link.label}
					</a>
				))}
			</footer>
		</>
	);
}
