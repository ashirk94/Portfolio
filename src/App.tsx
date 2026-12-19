import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import Projects from "./pages/Projects";

// Addresses from the old site, so existing links keep working.
const oldProjectPaths = ["produce-shop", "my-game-list", "rent-tech", "scandinavian-food"];

export default function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<Home />} />
				<Route path="about" element={<About />} />
				<Route path="contact" element={<Contact />} />
				<Route path="projects" element={<Projects />} />
				<Route path="projects/:slug" element={<ProjectPage />} />
				<Route path="portfolio" element={<Navigate to="/projects" replace />} />
				{oldProjectPaths.map((slug) => (
					<Route key={slug} path={slug} element={<Navigate to={`/projects/${slug}`} replace />} />
				))}
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}
