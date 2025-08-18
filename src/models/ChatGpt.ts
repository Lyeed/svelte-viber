import type {
    ModelBase,
    PromptPayload,
    PromptResponse,
} from "../@types/models";
import { instructions } from "./instructions";

class ChatGpt implements ModelBase {
    async prompt(payload: PromptPayload): Promise<PromptResponse> {
        const { prompt, lastVersion } = payload;

        const response = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_CHAT_GPT_API_KEY}`,
            },
            body: JSON.stringify({
                model: "o3-mini",
                input: `${instructions}${`Current page is: \`\`\`svelte\n${lastVersion?.code ?? ""}\`\`\` You MUST use it as base for the next generated page. `}${prompt}`,
            }),
        });

        if (!response.ok) {
            throw new Error("Request error");
        }

        const json = (await response.json()) as {
            output: {
                status: string;
                content: {
                    text: string;
                }[];
            }[];
        };

        let text = json.output
            .find((out) => out.status === "completed")
            ?.content.map((c) => c.text)
            .join(" ");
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

const chatGptModel = new ChatGpt();

export default chatGptModel;
