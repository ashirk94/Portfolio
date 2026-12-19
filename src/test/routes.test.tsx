import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";
import { projects } from "../data/projects";

const visit = (path: string) =>
	render(
		<MemoryRouter initialEntries={[path]}>
			<App />
		</MemoryRouter>
	);
const heading = () => screen.getByRole("heading", { level: 1 }).textContent;

afterEach(cleanup);

describe("routes", () => {
	it.each(projects)("shows the page for $name", (project) => {
		visit(`/projects/${project.slug}`);
		expect(heading()).toBe(project.name);
	});

	it("redirects an old project address", () => {
		visit("/rent-tech");
		expect(heading()).toBe("Rent Tech");
	});

	it("handles an unknown project", () => {
		visit("/projects/nope");
		expect(heading()).toBe("Page not found");
	});

	it("gives every project a unique slug", () => {
		expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
	});
});

describe("galaxy map", () => {
	const planet = (name: RegExp) => screen.getByRole("button", { name });

	it("dims projects that don't use the chosen skill", () => {
		visit("/");
		fireEvent.click(screen.getByRole("button", { name: "C#" }));
		expect(planet(/Rent Tech/).className).not.toContain("dim");
		expect(planet(/Bloom/).className).toContain("dim");
	});

	it("opens and closes a project briefing", async () => {
		visit("/");
		fireEvent.click(planet(/Bloom/));
		expect(await screen.findByRole("dialog")).toBeTruthy();
		fireEvent.click(screen.getByRole("button", { name: "Return to map" }));
		expect(screen.queryByRole("dialog")).toBeNull();
	});
});
