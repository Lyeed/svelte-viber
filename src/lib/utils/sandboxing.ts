import sandbox from "./sandbox.html?raw";

// Injecting Javascript, CSS and the Svelte compiler's potential error in the HTML template
export const prepareSandboxSrcDoc = (
	js: string | null,
	css: string | null,
	error?: string | null
) =>
	sandbox
		.replace(
			"/* JAVASCRIPT */",
			js ? `${js}\nnew Sandbox({ target: document.getElementById("svelte-root") });` : ""
		)
		.replace("/* CSS */", css ?? "")
		.replace(
			"<!-- ERROR -->",
			error ? `Compilation error: ${error.replace(/</g, "&lt;").replace(/>/g, "&gt;")}` : ""
		);
