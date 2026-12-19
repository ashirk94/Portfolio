export interface Profile {
	name: string;
	title: string;
	location: string;
	summary: string;
	/** What visitors are invited to get in touch about. */
	lookingFor: string;
	/** Short highlights shown under the introduction. */
	badges: string[];
	about: { heading: string; text: string }[];
	/** `icon` is an SVG path on a 24×24 grid. */
	links: { label: string; url: string; icon: string }[];
}

export const profile: Profile = {
	name: "Alan Shirk",
	title: "Software Engineer & AI Trainer",
	location: "Eugene, Oregon",
	summary: "I have a computer science degree, build full-stack projects with AI tools, and help train coding agents.",
	lookingFor: "Open to software roles and interesting collaborations.",
	badges: ["B.S. Computer Science", "Building with AI tools", "AI training"],
	about: [
		{
			heading: "Computer science",
			text: "I have a Bachelor's degree in Computer Science from Portland State University and an Associate's degree in Computer Programming from Lane Community College."
		},
		{
			heading: "Building",
			text: "I build full-stack projects with TypeScript, React, Node.js and C#, have done machine learning coursework in Python, and I'm currently building with AI tools. In 2025 I was also a React developer at Northwest Media, making interactive exercises for Foster Parent College."
		},
		{
			heading: "AI training",
			text: "I evaluate coding agents. It has grown into a career of its own, and it keeps me close to what these tools do well and where they fall short."
		},
		{
			heading: "Off the clock",
			text: "Lately I've been replaying Knights of the Old Republic, Mass Effect and The Elder Scrolls. I'm also into cooking, fitness, investing and YouTube."
		}
	],
	links: [
		{
			label: "LinkedIn",
			url: "https://www.linkedin.com/in/alan-shirk/",
			icon: "M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM5 9.500V19h3V9.500zM6.5 4.800a1.7 1.7 0 1 0 0 3.400a1.7 1.7 0 0 0 0-3.400zM10 9.500V19h3v-5c0-2.5 3-2.7 3 0v5h3v-6c0-4.3-4.7-4.1-6-2V9.500z"
		},
		{
			label: "GitHub",
			url: "https://github.com/ashirk94",
			icon: "M12 .5C5.7.5.6 5.6.6 11.9c0 5 3.3 9.3 7.8 10.8.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.200a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.200v3.200c0 .3.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.800C23.4 5.6 18.3.5 12 .5z"
		}
	]
};
