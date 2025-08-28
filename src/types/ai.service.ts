import type { ChatMessageAnswer } from "$types/message";

export interface AIService {
	generateCode(prompt: string, apiKey: string, code?: string): Promise<ChatMessageAnswer>;
}
