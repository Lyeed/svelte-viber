import { describe, it, expect } from "vitest";
import {
	addChatMessage,
	answerChatMessage,
	updateChatMessageCode,
	resetChatMessages,
	setSelectedChatMessage,
	chatState
} from "./chat.svelte";
import type { ChatMessage } from "$types/message";

describe("Chat State Management", () => {
	it("adds a new message", () => {
		const initialLength = chatState.messages.length;
		const initialSelected = chatState.selected;

		const newMessage: ChatMessage = {
			id: "test-id",
			prompt: "Test prompt",
			answer: null
		};

		addChatMessage(newMessage);

		expect(chatState.messages).toHaveLength(initialLength + 1);
		expect(chatState.messages[0]).toEqual(newMessage);
		expect(chatState.selected).toBe(initialSelected + 1);
	});

	it("answers an existing message", () => {
		const messageId = "answer-test-id";
		const message: ChatMessage = {
			id: messageId,
			prompt: "Test prompt",
			answer: null
		};

		addChatMessage(message);

		const answer = {
			code: "<div>Test code</div>",
			message: "Test answer"
		};

		answerChatMessage(messageId, answer);

		const updatedMessage = chatState.messages.find((m) => m.id === messageId);
		expect(updatedMessage?.answer).toEqual(answer);
	});

	it("updates message code", () => {
		const messageId = "update-test-id";
		const message: ChatMessage = {
			id: messageId,
			prompt: "Test prompt",
			answer: { code: "old code", message: "test" }
		};

		addChatMessage(message);

		const newCode = "<div>New code</div>";
		updateChatMessageCode(messageId, newCode);

		const updatedMessage = chatState.messages.find((m) => m.id === messageId);
		expect(updatedMessage?.answer?.code).toBe(newCode);
		expect(updatedMessage?.answer?.message).toBe("test");
	});

	it("resets chat state", () => {
		addChatMessage({
			id: "reset-test",
			prompt: "Test",
			answer: null
		});

		resetChatMessages();

		expect(chatState.messages).toHaveLength(0);
		expect(chatState.selected).toBe(-1);
	});

	it("sets selected message index", () => {
		setSelectedChatMessage(5);
		expect(chatState.selected).toBe(5);
	});
});
