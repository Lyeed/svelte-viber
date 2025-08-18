import type { AppGenVersion } from "src/@types/app";

export enum SupportedModel {
    GEMINI = "Gemini 2.5 flash",
    DEEP_SEEK = "Deepseek r1",
    CHAT_GPT = "ChatGTP o3 mini",
}

export interface PromptPayload {
    prompt: string;
    lastVersion?: AppGenVersion | null;
}

export interface PromptResponse {
    message: string;
    code: string;
}

export interface ModelBase {
    prompt: (payload: PromptPayload) => Promise<PromptResponse>;
}
