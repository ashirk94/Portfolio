export interface Profile {
	name: string;
	title: string;
	location: string;
	summary: string;
	about: string[];
	links: { label: string; url: string }[];
}

export const profile: Profile = {
	name: "Alan Shirk",
	title: "Software Engineer",
	location: "Eugene, Oregon",
	summary: "I build full-stack web apps with TypeScript, React and Node.js.",
	about: [
		"I was a React developer at Northwest Media in 2025, building interactive exercises and shared components for Foster Parent College.",
		"I currently work on AI training tasks that involve evaluating coding agents.",
		"I have a Bachelor's degree in Computer Science from Portland State University and an Associate's degree in Computer Programming from Lane Community College."
	],
	links: [
		{ label: "GitHub", url: "https://github.com/ashirk94" },
		{ label: "LinkedIn", url: "https://www.linkedin.com/in/alan-shirk/" }
	]
};
