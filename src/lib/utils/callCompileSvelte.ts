export const callCompileSvelte = async (source: string, signal: AbortSignal) => {
	const response = await fetch("/api/compile", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ source }),
		signal
	});

	return (await response.json()) as {
		js: string | null;
		css: string | null;
		error: string | null;
	};
};
