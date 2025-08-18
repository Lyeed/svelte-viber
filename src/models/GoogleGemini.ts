import type {
    ModelBase,
    PromptPayload,
    PromptResponse,
} from "../@types/models";
import { instructions } from "./instructions";

class GoogleGemini implements ModelBase {
    async prompt(payload: PromptPayload): Promise<PromptResponse> {
        const { prompt, lastVersion } = payload;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-goog-api-key": import.meta.env
                        .VITE_GOOGLE_GEMINI_API_KEY,
                },
                body: JSON.stringify({
                    contents: {
                        parts: [
                            {
                                text: instructions,
                            },
                            {
                                text: `Current page is: \`\`\`svelte\n${lastVersion?.code ?? ""}\`\`\` You MUST use it as base for the next generated page`,
                            },
                            {
                                text: prompt,
                            },
                        ],
                    },
                }),
            }
        );

        if (!response.ok) {
            throw new Error("Request error");
        }

        const json = (await response.json()) as {
            candidates?: {
                content?: {
                    parts: {
                        text: string;
                    }[];
                };
            }[];
        };

        let text = json.candidates?.[0]?.content?.parts[0]?.text;
        if (!text) {
            throw new Error("Response format error");
        }

        text = text.replaceAll(/\\u003c/g, "<").replaceAll(/\\u003e/g, ">");

        const matches = /```(?:\w+)?\s*([\s\S]*?)```([\s\S]*)/.exec(text);
        if (!matches) {
            throw new Error("Regex exec error");
        }

        return {
            code: matches[1] ?? "",
            message: matches[2] ?? "",
        };
    }
}

const googleGeminiModel = new GoogleGemini();

export default googleGeminiModel;
