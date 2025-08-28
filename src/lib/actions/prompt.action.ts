import { fail, type RequestEvent } from "@sveltejs/kit";
import { env } from "$env/dynamic/private";
import { gptService } from "$lib/services/gpt.ai.service";
import { validateFormString, validateApiKey, validateLength } from "$lib/utils/validation";
import { RateLimiter } from "$lib/utils/RateLimiter";

const rateLimiter = new RateLimiter(
	parseInt(env.RATE_LIMIT_REQUESTS_PER_WINDOW || "20"),
	parseInt(env.RATE_LIMIT_WINDOW_MS || "30000")
);

export const validateFormData = (
	prompt: FormDataEntryValue | null,
	apiKey: FormDataEntryValue | null,
	code: FormDataEntryValue | null
) => {
	const errors: string[] = [];

	let promptStr: string;
	let apiKeyStr: string;
	let codeStr: string;

	try {
		promptStr = validateFormString(prompt, "Prompt");
	} catch (error) {
		errors.push(error instanceof Error ? error.message : "Prompt validation error");
		promptStr = "";
	}

	try {
		apiKeyStr = validateFormString(apiKey, "API Key");
	} catch (error) {
		errors.push(error instanceof Error ? error.message : "API Key validation error");
		apiKeyStr = "";
	}

	try {
		codeStr = code ? validateFormString(code, "Code") : "";
	} catch (error) {
		errors.push(error instanceof Error ? error.message : "Code validation error");
		codeStr = "";
	}

	if (promptStr) {
		const promptValidation = validateLength(promptStr, 3, 512, "Prompt");
		errors.push(...promptValidation.errors);
	}

	if (apiKeyStr && !validateApiKey(apiKeyStr)) {
		errors.push("Valid OpenAI API key is required");
	}

	return { errors, prompt: promptStr, apiKey: apiKeyStr, code: codeStr };
};

export const promptAction = async ({ request, getClientAddress }: RequestEvent) => {
	const clientIP = getClientAddress();

	if (!rateLimiter.check(clientIP)) {
		return fail(429, { error: "Rate limit exceeded. Please try again later." });
	}

	const data = await request.formData();
	const prompt = data.get("prompt");
	const apiKey = data.get("api_key");
	const code = data.get("code");

	const {
		errors,
		prompt: validatedPrompt,
		apiKey: validatedApiKey,
		code: validatedCode
	} = validateFormData(prompt, apiKey, code);

	if (errors.length > 0) {
		return fail(400, { error: errors.join(", ") });
	}

	// Mock response for testing
	if (env.MOCK_API === "true") {
		await new Promise((resolve) => setTimeout(resolve, 5000));

		return {
			code: `<button class="modern-btn">Click Me</button>\n\n<style>\n\t.modern-btn {\n\t\tbackground: #007bff;\n\t\tcolor: white;\n\t\tpadding: 12px 24px;\n\t\tborder: none;\n\t\tborder-radius: 8px;\n\t\tcursor: pointer;\n\t}\n\n\t.modern-btn:hover {\n\t\tbackground: #0056b3;\n\t}\n</style>`,
			message: "I've created a modern button component with hover effects and clean styling."
		};
	}

	try {
		return await gptService.generateCode(validatedPrompt, validatedApiKey, validatedCode);
	} catch (error) {
		console.error(error);
		return fail(500, { error });
	}
};
