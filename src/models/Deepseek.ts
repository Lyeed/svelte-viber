import type {
    ModelBase,
    PromptPayload,
    PromptResponse,
} from "../@types/models";
import { instructions } from "./instructions";

class Deepseek implements ModelBase {
    async prompt(payload: PromptPayload): Promise<PromptResponse> {
        const { prompt, lastVersion } = payload;

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${import.meta.env.VITE_OPEN_ROUTER_API_KEY}`,
                },
                body: JSON.stringify({
                    stream: false,
                    model: "deepseek/deepseek-r1:free",
                    messages: [
                        {
                            role: "system",
                            content: instructions,
                        },
                        {
                            role: "system",
                            content: `Current page is: \`\`\`svelte\n${lastVersion?.code ?? ""}\`\`\` You MUST use it as base for the next generated page`,
                        },
                        {
                            role: "user",
                            content: prompt,
                        },
                    ],
                }),
            }
        );

        if (!response.ok) {
            throw new Error("Request error");
        }

        const json = (await response.json()) as {
            choices: {
                message: {
                    content: string;
                };
            }[];
        };

        let text = json.choices?.[0]?.message.content;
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

const deepseekModel = new Deepseek();

export default deepseekModel;
