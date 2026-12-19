import { useEffect, useRef } from "react";
import type { Project } from "../data/projects";
import { createPlanet } from "../space/planet";

const FRAME_MS = 32;

export default function PlanetArt({ project }: { project: Project }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		let frame = 0;
		// Painting the surface takes a moment, so let the page appear first.
		const timer = window.setTimeout(() => {
			if (!ref.current) return;
			const seed = [...project.slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
			const draw = createPlanet(ref.current, project.planet, seed);
			if (!draw) return;
			draw(0);
			if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

			// Bigger planets turn more slowly.
			const period = 30_000 + project.planet.size * 400;
			let last = 0;
			const spin = (time: number) => {
				if (time - last >= FRAME_MS) {
					last = time;
					draw((time % period) / period);
				}
				frame = requestAnimationFrame(spin);
			};
			frame = requestAnimationFrame(spin);
		});

		return () => {
			window.clearTimeout(timer);
			cancelAnimationFrame(frame);
		};
	}, [project]);

	return <canvas ref={ref} className="planet-art" aria-hidden="true" />;
}
