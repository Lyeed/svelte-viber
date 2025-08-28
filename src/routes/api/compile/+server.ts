import { json } from "@sveltejs/kit";
import { compile } from "svelte/compiler";

export const POST = async ({ request }) => {
	const { source } = await request.json();

	try {
		const { js, css } = compile(source, {
			generate: "client",
			css: "external",
			name: "Sandbox",
			compatibility: {
				componentApi: 4
			}
		});

		return json({
			js: js?.code ?? "",
			css: css?.code ?? "",
			error: null
		});
	} catch (error) {
		return json({
			js: null,
			css: null,
			error: error
				? typeof error === "string"
					? error
					: typeof error === "object" && "message" in error
						? error.message
						: null
				: null
		});
	}
};
