import bloom from "../assets/images/bloom.webp";
import myGameList from "../assets/images/mygamelist.webp";
import produceShop from "../assets/images/produceshop.webp";
import rentTech from "../assets/images/renttech.webp";
import scandinavianFood from "../assets/images/scandinavianfood.webp";

export interface Project {
	slug: string;
	name: string;
	summary: string;
	tech: string[];
	highlights: string[];
	featured: boolean;
	repoUrl?: string;
	/** Any other link worth showing, such as a landed patch. */
	link?: { label: string; url: string };
	demoUrl?: string;
	/** YouTube video id. */
	videoId?: string;
	image?: string;
}

const github = (repo: string) => `https://github.com/ashirk94/${repo}`;

export const projects: Project[] = [
	{
		slug: "bloom",
		name: "Bloom",
		summary: "A social app that helps people make friends nearby, matched on what they care about most.",
		tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Socket.IO", "Playwright"],
		highlights: [
			"Matching scores ranked interests and values, and shows why someone was suggested",
			"Geospatial index made matching about 30× faster at 50,000 users",
			"Over 240 tests, run in GitHub Actions",
			"Logo, artwork and original UI/UX design by Sarah Martin"
		],
		featured: true,
		repoUrl: github("Bloom"),
		image: bloom
	},
	{
		slug: "gamerchat",
		name: "GamerChat",
		summary: "A real-time chat app for gamers, created with Joseph Gafron.",
		tech: ["TypeScript", "React", "Node.js", "Express", "Socket.IO", "MongoDB"],
		highlights: [
			"Direct messages, group chats, friend requests and user profiles",
			"Sessions in httpOnly cookies and single-use password reset links"
		],
		featured: true,
		repoUrl: github("GamerChat")
	},
	{
		slug: "firefox",
		name: "Firefox contribution",
		summary: "A patch landed in Firefox that shows each window's device pixel ratio on the about:support page.",
		tech: ["JavaScript", "Mozilla"],
		highlights: ["Reviewed and landed for Bug 890531"],
		featured: true,
		link: {
			label: "Landed patch",
			url: "https://hg.mozilla.org/integration/autoland/rev/79123d1214a030372ad4ea8e33cc12c6ba881413"
		}
	},
	{
		slug: "scandinavian-food",
		name: "Scandinavian Food",
		summary: "A site about Scandinavian food with a forum, a quiz and member accounts, first built in college and since modernized.",
		tech: ["C#", ".NET 10", "ASP.NET Core", "SQLite"],
		highlights: ["Accounts and admin moderation with ASP.NET Core Identity", "Hand-written responsive design with dark mode"],
		featured: true,
		repoUrl: github("Scandinavian_Food"),
		videoId: "ySgNTcQkQcs",
		image: scandinavianFood
	},
	{
		slug: "groundwork",
		name: "Groundwork",
		summary: "Tracks the work behind a software job search and presents it as a portfolio.",
		tech: ["TypeScript", "React", "Express", "Zod"],
		highlights: ["Progress dashboard with an activity heatmap and coding streak"],
		featured: true,
		repoUrl: github("Groundwork")
	},
	{
		slug: "bikeped-portal",
		name: "BikePed Portal",
		summary: "Portland State capstone: a team project managing pedestrian and bicycle traffic data for urban planners.",
		tech: ["Python", "Django", "Celery", "PostgreSQL"],
		highlights: ["Automated data processing with Celery"],
		featured: true
	},
	{
		slug: "rent-tech",
		name: "Rent Tech",
		summary: "An ASP.NET Core rental site with accounts, admin roles and sandbox payments.",
		tech: ["C#", "ASP.NET Core", "SQL Server"],
		highlights: [],
		featured: false,
		repoUrl: github("RentTech"),
		videoId: "qeKBVKBlL7o",
		image: rentTech
	},
	{
		slug: "produce-shop",
		name: "Produce Shop",
		summary: "A React shop for selling produce, with authentication.",
		tech: ["React"],
		highlights: [],
		featured: false,
		repoUrl: github("produce-shop"),
		videoId: "t-l0-b0YqN4",
		image: produceShop
	},
	{
		slug: "my-game-list",
		name: "MyGameList",
		summary: "A full-stack app for sharing cover art and details about favorite video games.",
		tech: ["JavaScript"],
		highlights: [],
		featured: false,
		repoUrl: github("MyGameList"),
		videoId: "tUUEKhYIz3I",
		image: myGameList
	}
];

export const findProject = (slug: string | undefined) => projects.find((project) => project.slug === slug);
