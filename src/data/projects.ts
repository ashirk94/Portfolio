import bloom from "../assets/images/bloom.webp";
import myGameList from "../assets/images/mygamelist.webp";
import produceShop from "../assets/images/produceshop.webp";
import rentTech from "../assets/images/renttech.webp";
import scandinavianFood from "../assets/images/scandinavianfood.webp";

export type Rgb = [number, number, number];

export interface Planet {
	/** Position on the galaxy map, as a percentage of its width and height. */
	x: number;
	y: number;
	/** Diameter in pixels. */
	size: number;
	kind: "terran" | "gas" | "rocky" | "ice" | "lava";
	hue: number;
	ringed?: boolean;
	/** Dark, middle and light RGB colours, to match a project's own branding (gas planets). */
	palette?: [Rgb, Rgb, Rgb];
}

export interface Project {
	slug: string;
	name: string;
	summary: string;
	planet: Planet;
	tech: string[];
	highlights: string[];
	featured: boolean;
	repoUrl?: string;
	demoUrl?: string;
	/** YouTube video id. */
	videoId?: string;
	image?: string;
}

const github = (repo: string) => `https://github.com/ashirk94/${repo}`;

export const projects: Project[] = [
	{
		slug: "bloom",
		planet: { x: 30, y: 30, size: 120, kind: "terran", hue: 205 },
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
		planet: { x: 66, y: 27, size: 90, kind: "gas", hue: 14, ringed: true, palette: [[18, 20, 28], [220, 38, 38], [249, 115, 22]] },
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
		slug: "scandinavian-food",
		planet: { x: 77, y: 62, size: 74, kind: "ice", hue: 200 },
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
		planet: { x: 47, y: 72, size: 64, kind: "rocky", hue: 28 },
		name: "Groundwork",
		summary: "Tracks the work behind a software job search and presents it as a portfolio.",
		tech: ["TypeScript", "React", "Express", "Zod"],
		highlights: ["Progress dashboard with an activity heatmap and coding streak"],
		featured: true,
		repoUrl: github("Groundwork")
	},
	{
		slug: "rent-tech",
		planet: { x: 10, y: 14, size: 40, kind: "rocky", hue: 215 },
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
		planet: { x: 17, y: 62, size: 40, kind: "gas", hue: 95 },
		name: "Produce Shop",
		summary: "A React shop for selling produce, with authentication.",
		tech: ["JavaScript", "React", "Firebase"],
		highlights: [],
		featured: false,
		repoUrl: github("produce-shop"),
		videoId: "t-l0-b0YqN4",
		image: produceShop
	},
	{
		slug: "my-game-list",
		planet: { x: 90, y: 80, size: 40, kind: "lava", hue: 12 },
		name: "MyGameList",
		summary: "A full-stack app for sharing cover art and details about favorite video games.",
		tech: ["JavaScript", "Node.js", "Express", "MongoDB"],
		highlights: [],
		featured: false,
		repoUrl: github("MyGameList"),
		videoId: "tUUEKhYIz3I",
		image: myGameList
	},
	{
		slug: "bitewise",
		planet: { x: 49, y: 15, size: 56, kind: "gas", hue: 42 },
		name: "BiteWise",
		summary: "A food image classifier I built as my part of a team visual computing project at Portland State.",
		tech: ["Python", "PyTorch"],
		highlights: [
			"Fine-tuned an EfficientNet-B0 model on eight food categories from the Food-101 dataset",
			"88% accuracy on a test set of 160 images"
		],
		featured: true,
		repoUrl: github("BiteWise")
	},
	{
		slug: "customer-clustering",
		planet: { x: 87, y: 20, size: 52, kind: "ice", hue: 272 },
		name: "Customer Clustering",
		summary: "Groups wholesale customers by their spending, in a data clustering project at Portland State.",
		tech: ["Python", "scikit-learn"],
		highlights: [
			"Implemented k-means and compared random with k-means++ starting points",
			"Compared it with hierarchical clustering using silhouette scores and PCA plots"
		],
		featured: true,
		repoUrl: github("wholesale_customer_clustering")
	}
];

export const findProject = (slug: string | undefined) => projects.find((project) => project.slug === slug);
