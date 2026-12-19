/** Custom angular lettering, drawn as lines so it needs no font file. */
const glyphs: Record<string, { width: number; path: string }> = {
	A: { width: 60, path: "M0 80 L22 0 H38 L60 80 M17 56 H43" },
	L: { width: 46, path: "M0 0 V70 L10 80 H46" },
	N: { width: 52, path: "M0 80 V0 L52 80 V0" },
	S: { width: 54, path: "M54 10 L44 0 H10 L0 10 V30 L10 40 H44 L54 50 V70 L44 80 H10 L0 70" },
	H: { width: 52, path: "M0 0 V80 M52 0 V80 M0 40 H52" },
	I: { width: 0, path: "M0 0 V80" },
	R: { width: 52, path: "M0 80 V0 H40 L52 12 V30 L40 42 H0 M28 42 L52 80" },
	K: { width: 52, path: "M0 0 V80 M50 0 L0 48 M19 30 L52 80" }
};

const GAP = 22;
const SPACE = 30;

function layOut(text: string) {
	let x = 0;
	const letters: { x: number; path: string }[] = [];
	for (const character of text.toUpperCase()) {
		const glyph = glyphs[character];
		if (!glyph) {
			x += SPACE;
			continue;
		}
		letters.push({ x, path: glyph.path });
		x += glyph.width + GAP;
	}
	return { letters, width: x - GAP };
}

export default function NameMark({ name }: { name: string }) {
	const { letters, width } = layOut(name);

	return (
		<>
			<span className="sr-only">{name}</span>
			<svg className="name-mark" viewBox={`-6 -6 ${width + 12} 92`} aria-hidden="true">
				<defs>
					<linearGradient id="name-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80">
						<stop offset="0" stopColor="#ffffff" />
						<stop offset="1" stopColor="#5fc8ff" />
					</linearGradient>
				</defs>
				{letters.map((letter, index) => (
					<path key={index} d={letter.path} transform={`translate(${letter.x} 0)`} />
				))}
			</svg>
		</>
	);
}
