import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react()],
	// Same output folder Create React App used, so hosting settings still match.
	build: { outDir: "build" },
	test: { environment: "jsdom", setupFiles: "src/test/setup.ts" }
});
