export interface ChatMessage {
	id: string;
	prompt: string;
	answer: ChatMessageAnswer | null;
}

export interface ChatMessageAnswer {
	message: string;
	code: string;
}
