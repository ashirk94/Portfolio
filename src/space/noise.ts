/** Small seeded random and value-noise helpers, so the sky and planets look the same on every visit. */
export function seeded(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function hash(x: number, y: number, z: number) {
	let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
	h = Math.imul(h ^ (h >>> 13), 1274126177);
	return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

function noise(x: number, y: number, z: number) {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const zi = Math.floor(z);
	const u = ease(x - xi);
	const v = ease(y - yi);
	const w = ease(z - zi);
	const layer = (k: number) =>
		mix(mix(hash(xi, yi, k), hash(xi + 1, yi, k), u), mix(hash(xi, yi + 1, k), hash(xi + 1, yi + 1, k), u), v);
	return mix(layer(zi), layer(zi + 1), w);
}

/** Layered noise in the range 0 to 1. */
export function fbm(x: number, y: number, z: number, octaves = 5) {
	let total = 0;
	let amplitude = 0.5;
	for (let i = 0; i < octaves; i++) {
		total += amplitude * noise(x, y, z);
		x *= 2.03;
		y *= 2.03;
		z *= 2.03;
		amplitude /= 2;
	}
	return total / (1 - amplitude * 2);
}
