<script lang="ts">
	import { enhance } from "$app/forms";
	import type { SubmitFunction } from "@sveltejs/kit";
	import type { ActionData } from "../../routes/$types";
	import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
	import { faSpinner } from "@fortawesome/free-solid-svg-icons/faSpinner";
	import {
		chatState,
		setChatPending,
		addChatMessage,
		answerChatMessage,
		setSelectedChatMessage
	} from "$lib/states/chat.svelte";

	let prompt = $state("");

	const submitPrompt: SubmitFunction<NonNullable<ActionData>, HTMLFormElement> = (input) => {
		setChatPending(true);

		const code = chatState.messages[chatState.selected]?.answer?.code ?? "";

		const id = crypto.randomUUID();

		addChatMessage({
			id,
			prompt,
			answer: null
		});

		// We reset the prompt on submit but keep the API key field unchanged
		prompt = "";

		input.formData.set("id", id);
		input.formData.set("code", code);

		return async ({ result }) => {
			if (result.type === "success" && result.data?.message) {
				answerChatMessage(id, result.data);
				setSelectedChatMessage(0);
			} else if (result.type === "failure" && result.data) {
				answerChatMessage(id, {
					code: "",
					message: result.data.error ?? "An error occurred."
				});
			} else if (result.type === "error") {
				answerChatMessage(id, {
					code: "",
					message: "An error occurred."
				});
			}
			setChatPending(false);
		};
	};
</script>

<form method="POST" use:enhance={submitPrompt} aria-busy={chatState.pending}>
	<input name="api_key" class="input" placeholder="OpenAI API key" required />
	<input
		id="prompt"
		name="prompt"
		required
		class="input"
		placeholder="Type a feeling, get a page."
		maxlength={512}
		minlength={3}
		bind:value={prompt}
	/>
	<button
		class={`button submit ${chatState.pending ? "loading toggled" : ""}`}
		type="submit"
		disabled={chatState.pending}
	>
		{#if chatState.pending}
			<FontAwesomeIcon icon={faSpinner} spinPulse />
		{:else}
			Send
		{/if}
	</button>
</form>

<style>
	form {
		grid-area: prompt;
		display: flex;
		gap: 6px;
		padding: 8px;
		border: 1px solid var(--border-primary);
		border-bottom-left-radius: 10px;
		border-bottom-right-radius: 10px;
	}

	.input {
		flex: 1;
	}

	.submit {
		width: 140px;
		font-weight: 600;
		font-size: 22px;
	}

	@media screen and (max-width: 900px) {
		form {
			flex-direction: column;
		}

		.input,
		.submit {
			width: 100%;
		}
	}
</style>
