import type { Planet, Rgb } from "../data/projects";
import { fbm, seeded } from "./noise";

function hsl(h: number, s: number, l: number): Rgb {
	const f = (n: number) => {
		const k = (n + h / 30) % 12;
		return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
	};
	return [f(0), f(8), f(4)];
}

const blend = (a: Rgb, b: Rgb, t: number): Rgb => {
	const c = Math.max(0, Math.min(1, t));
	return [a[0] + (b[0] - a[0]) * c, a[1] + (b[1] - a[1]) * c, a[2] + (b[2] - a[2]) * c];
};

/** Surface colour at a point on the unit sphere. */
function surface({ kind, hue, palette }: Planet, x: number, y: number, z: number, seed: number): Rgb {
	const n = fbm(x * 2.2 + seed, y * 2.2, z * 2.2);
	const detail = fbm(x * 7, y * 7 + seed, z * 7, 6);

	switch (kind) {
		case "terran": {
			const land = blend(hsl(105, 0.35, 0.22), hsl(35, 0.35, 0.42), (detail - 0.4) * 4);
			const ocean = blend(hsl(hue + 10, 0.7, 0.13), hsl(hue - 10, 0.65, 0.32), n * 1.8 - 0.3);
			const ground = n > 0.52 ? land : ocean;
			// Finer mottling so coastlines and seas hold up at high resolution.
			const grain = 0.82 + fbm(x * 19, y * 19, z * 19 + seed, 3) * 0.36;
			return [ground[0] * grain, ground[1] * grain, ground[2] * grain];
		}
		case "gas": {
			const band = Math.sin(y * 13 + (n - 0.5) * 7) * 0.5 + 0.5;
			if (palette) {
				const [dark, red, orange] = palette;
				const base = blend(dark, red, (band - 0.25) * 1.8);
				return blend(base, orange, (detail - 0.45) * 2 + (band - 0.7) * 2.5);
			}
			const base = blend(hsl(hue, 0.45, 0.28), hsl(hue + 35, 0.5, 0.68), band);
			return blend(base, hsl(hue - 30, 0.4, 0.82), (detail - 0.55) * 3);
		}
		case "ice": {
			const base = blend(hsl(hue, 0.55, 0.45), hsl(hue, 0.35, 0.88), (n - 0.3) * 2.5);
			const crack = 1 - Math.abs(detail - 0.5) * 22;
			return blend(base, hsl(hue + 15, 0.6, 0.25), crack);
		}
		case "lava": {
			const rock = blend(hsl(hue, 0.15, 0.06), hsl(hue, 0.2, 0.22), detail);
			const flow = 1 - Math.abs(n - 0.5) * 14;
			return blend(rock, hsl(hue + 20, 1, 0.55), flow);
		}
		case "rocky":
			return blend(hsl(hue, 0.25, 0.14), hsl(hue + 8, 0.3, 0.62), (n * 0.55 + detail * 0.45 - 0.3) * 2.4);
	}
}

/** Warm colour of city lights. */
const CITY: Rgb = [1, 0.78, 0.4];

interface Crater {
	x: number;
	y: number;
	z: number;
	r: number;
}

function craters(random: () => number): Crater[] {
	return Array.from({ length: 22 }, () => {
		const z = random() * 2 - 1;
		const angle = random() * Math.PI * 2;
		const radius = Math.sqrt(1 - z * z);
		return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), z, r: 0.05 + random() ** 3 * 0.25 };
	});
}

function craterShade(list: Crater[], x: number, y: number, z: number) {
	let shade = 1;
	for (const c of list) {
		const d = Math.hypot(x - c.x, y - c.y, z - c.z) / c.r;
		// Darker floor, with a bright rim on the side facing away from the light.
		if (d < 1) shade *= d > 0.75 ? 1 + (x - c.x + y - c.y > 0 ? 0.35 : -0.3) : 0.8;
	}
	return shade;
}

/** The whole surface unrolled into a flat map, so that spinning is just sliding along it. */
function surfaceMap(planet: Planet, width: number, height: number, seed: number) {
	const data = new Uint8ClampedArray(width * height * 3);
	const marks = planet.kind === "rocky" ? craters(seeded(seed)) : [];
	for (let row = 0; row < height; row++) {
		const latitude = ((row + 0.5) / height - 0.5) * Math.PI;
		for (let column = 0; column < width; column++) {
			const longitude = (column / width) * Math.PI * 2;
			const x = Math.cos(latitude) * Math.sin(longitude);
			const y = Math.sin(latitude);
			const z = Math.cos(latitude) * Math.cos(longitude);
			const shade = marks.length ? craterShade(marks, x, y, z) : 1;
			const [r, g, b] = surface(planet, x, y, z, seed);
			data.set([r * shade, g * shade, b * shade], (row * width + column) * 3);
		}
	}
	return data;
}

/** Cloud cover and night-side city lights for living worlds, unrolled like the surface. */
function weather(map: Uint8ClampedArray, width: number, height: number, seed: number) {
	const clouds = new Uint8ClampedArray(width * height);
	const lights = new Uint8ClampedArray(width * height);
	const random = seeded(seed + 1);
	for (let row = 0; row < height; row++) {
		const latitude = ((row + 0.5) / height - 0.5) * Math.PI;
		for (let column = 0; column < width; column++) {
			const longitude = (column / width) * Math.PI * 2;
			const x = Math.cos(latitude) * Math.sin(longitude);
			const y = Math.sin(latitude);
			const z = Math.cos(latitude) * Math.cos(longitude);
			const at = row * width + column;
			clouds[at] = (fbm(x * 3 + 9, y * 7, z * 3 + seed, 6) - 0.5) * 3.5 * 255;
			// Land is redder than it is blue; cities cluster in patches of it.
			const land = map[at * 3]! > map[at * 3 + 2]!;
			if (land && random() > 0.9 && fbm(x * 5, y * 5 + seed, z * 5, 3) > 0.52) lights[at] = 120 + random() * 135;
		}
	}
	return { clouds, lights };
}

/** Returns a function that paints the lit globe turned by the given fraction of a full rotation. */
function globe(planet: Planet, pixels: number, seed: number) {
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = pixels;
	const context = canvas.getContext("2d");
	if (!context) return null;

	const width = pixels * 2;
	const map = surfaceMap(planet, width, pixels, seed);
	const living = planet.kind === "terran" ? weather(map, width, pixels, seed) : null;
	const image = context.createImageData(pixels, pixels);
	const air = planet.kind === "terran" || planet.kind === "ice" || planet.kind === "gas";
	const sky = hsl(planet.hue, 0.8, 0.72);
	const radius = pixels / 2;
	// Light comes from the upper left, towards the viewer.
	const light: Rgb = [-0.55, -0.5, 0.67];

	// Only the surface moves, so work out each visible pixel's position and lighting once.
	const points: { at: number; row: number; down: number; column: number; shade: number; haze: number; night: number }[] = [];
	for (let py = 0; py < pixels; py++) {
		for (let px = 0; px < pixels; px++) {
			const x = (px + 0.5 - radius) / radius;
			const y = (py + 0.5 - radius) / radius;
			const d = Math.hypot(x, y);
			if (d > 1) continue;
			const z = Math.sqrt(1 - d * d);
			const lit = Math.max(0, x * light[0] + y * light[1] + z * light[2]);
			const at = (py * pixels + px) * 4;
			image.data[at + 3] = Math.min(1, (1 - d) * radius) * 255;
			const v = Math.max(0, Math.min(pixels - 1.001, (Math.asin(y) / Math.PI + 0.5) * pixels - 0.5));
			points.push({
				at,
				row: Math.floor(v),
				down: v % 1,
				column: (Math.atan2(x, z) / (Math.PI * 2) + 1) * width,
				shade: 0.05 + 1.15 * lit,
				// Atmosphere scatters light near the edge of the day side.
				haze: air ? Math.min(1, (1 - z) ** 3 * (0.15 + lit)) : 0,
				night: Math.max(0, 1 - lit * 5)
			});
		}
	}

	return (turn: number) => {
		const offset = turn * width;
		for (const { at, row, down, column, shade, haze, night } of points) {
			const u = column - offset + width;
			const across = u % 1;
			const left = Math.floor(u) % width;
			const right = (left + 1) % width;
			let cloud = 0;
			let city = 0;
			if (living) {
				city = living.lights[row * width + left]! * night;
				// Clouds drift faster than the ground turns.
				const drift = Math.floor(column - offset * 2 + width * 2) % width;
				cloud = living.clouds[row * width + drift]! / 255;
				city *= 1 - cloud;
			}
			for (let channel = 0; channel < 3; channel++) {
				const at0 = row * width * 3 + channel;
				const at1 = at0 + width * 3;
				const top = map[at0 + left * 3]! * (1 - across) + map[at0 + right * 3]! * across;
				const bottom = map[at1 + left * 3]! * (1 - across) + map[at1 + right * 3]! * across;
				const ground = top + (bottom - top) * down;
				const color = (ground + (245 - ground) * cloud) * shade + city * CITY[channel]!;
				image.data[at + channel] = color + (sky[channel]! - color) * haze;
			}
		}
		context.putImageData(image, 0, 0);
		return canvas;
	};
}

/**
 * Prepares a planet, and its rings if it has them, on a canvas twice as wide as the planet.
 * Returns a function that draws it at a given rotation, or null where canvas isn't available.
 */
export function createPlanet(target: HTMLCanvasElement, planet: Planet, seed: number) {
	// At least two pixels per screen pixel, which smooths edges on ordinary displays.
	const size = Math.round(planet.size * Math.max(2, Math.min(3, window.devicePixelRatio || 1)));
	target.width = target.height = size * 2;
	const context = target.getContext("2d");
	const body = context && globe(planet, size, seed);
	if (!context || !body) return null;

	const ring = (from: number, to: number) => {
		for (let i = 0; i < 16; i++) {
			const r = size * (0.68 + i * 0.016);
			context.strokeStyle = `hsl(${planet.palette ? planet.hue : planet.hue + 30} ${planet.palette ? 75 : 35}% ${55 + (i % 4) * 9}% / ${i === 9 ? 0.1 : 0.55})`;
			context.lineWidth = size * 0.013;
			context.beginPath();
			context.ellipse(size, size, r, r * 0.3, -0.3, from, to);
			context.stroke();
		}
	};

	// A glow around the planet: its atmosphere, or the heat of its lava.
	const glow = (alpha: number) => `hsl(${planet.kind === "lava" ? planet.hue + 20 : planet.hue} 90% 65% / ${alpha})`;
	const halo = context.createRadialGradient(size, size, size * 0.46, size, size, size * 0.8);
	const strength = planet.kind === "rocky" ? 0.2 : 0.6;
	halo.addColorStop(0, glow(strength));
	halo.addColorStop(0.25, glow(strength * 0.4));
	halo.addColorStop(1, glow(0));

	return (turn: number) => {
		context.clearRect(0, 0, size * 2, size * 2);
		context.fillStyle = halo;
		context.fillRect(0, 0, size * 2, size * 2);
		// The far half of a ring goes behind the planet, the near half in front.
		if (planet.ringed) ring(Math.PI, Math.PI * 2);
		context.drawImage(body(turn), size / 2, size / 2);
		if (planet.ringed) ring(0, Math.PI);
	};
}
