import type { ChatMessage } from "$types/message";

export const chatState = $state({
	messages: [] as ChatMessage[],
	pending: false,
	selected: -1 // index-based selection
});

export const addChatMessage = (item: ChatMessage) => {
	chatState.messages.unshift(item);
	chatState.selected++; // increment selection index as new messages appear at top
};

export const answerChatMessage = (id: string, answer: NonNullable<ChatMessage["answer"]>) => {
	const index = chatState.messages.findIndex((message) => message.id === id);

	if (index === -1 || !chatState.messages[index]) return;
	chatState.messages[index] = { ...chatState.messages[index], answer };
};

export const updateChatMessageCode = (id: string, code: string) => {
	const index = chatState.messages.findIndex((message) => message.id === id);

	if (index === -1 || !chatState.messages[index]) return;
	chatState.messages[index] = {
		...chatState.messages[index],
		answer: { message: chatState.messages[index].answer?.message ?? "", code }
	};
};

export const resetChatMessages = () => {
	chatState.messages = [];
	chatState.selected = -1;
};

export const setChatPending = (value: boolean) => {
	chatState.pending = value;
};

export const setSelectedChatMessage = (index: number) => {
	chatState.selected = index;
};
