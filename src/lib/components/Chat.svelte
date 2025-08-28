<script lang="ts">
	import loadingAnimation from "$lib/assets/loading.svg";
	import { faRotateLeft } from "@fortawesome/free-solid-svg-icons/faRotateLeft";
	import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
	import { chatState, setSelectedChatMessage, resetChatMessages } from "$lib/states/chat.svelte";

	const selectAnswer = (event: MouseEvent & { currentTarget: HTMLButtonElement }) => {
		const { currentTarget } = event;

		const { index } = currentTarget.dataset;
		if (!index) {
			return;
		}

		setSelectedChatMessage(+index);
	};
</script>

<ul class="messages">
	{#if chatState.messages.length > 0}
		<li class="reset">
			<button class="button small" onclick={resetChatMessages}> Start over </button>
			or enhance what"s already here.
		</li>
	{/if}
	{#if chatState.pending}
		<li class="loader" aria-hidden="true">
			<img src={loadingAnimation} width="80" alt="" />
		</li>
	{/if}
	{#each chatState.messages as message, index (message.id)}
		{#if message.answer}
			<li class={`message system ${index === chatState.selected ? "active" : ""}`}>
				<b>ChatGPT</b>
				{message.answer.message}
				{#if index !== chatState.selected}
					<button
						title="Select answer"
						type="button"
						class="button square small jump"
						data-index={index}
						onclick={selectAnswer}
					>
						<FontAwesomeIcon icon={faRotateLeft} />
					</button>
				{/if}
			</li>
		{/if}
		<li class="message user">
			<b>You</b>
			{message.prompt}
		</li>
	{/each}
	<li class="message system">
		<b>ChatGPT</b>
		Hello 👋
	</li>
</ul>

<style>
	.messages {
		grid-area: chat;
		display: flex;
		flex-direction: column;
		padding: 48px 24px;
		gap: 18px;
		overflow: auto;
		border: 1px solid var(--border-primary);
		border-top-left-radius: 10px;
		border-bottom: none;
		margin: 0;
		list-style: none;
		overflow: auto;
	}

	.reset {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: 14px;
		margin-left: auto;
	}

	.loader {
		display: flex;
		justify-content: center;
	}

	.message {
		display: flex;
		flex-direction: column;
		padding: 16px;
		font-size: 18px;
		border-radius: 14px 14px 14px 4px;
		width: fit-content;
		transition: background 200ms;
		position: relative;
		max-width: 90%;
		word-break: break-word;
	}
	.message.system {
		background: var(--accent-purple);
	}
	.message.user {
		background: var(--accent-orange);
		margin-left: auto;
		align-items: flex-end;
	}
	.message.active {
		background: var(--accent-violet);
	}

	.jump {
		position: absolute;
		right: -36px;
		top: 0;
	}

	@media screen and (max-width: 900px) {
		.messages {
			border-top: 0;
			border-top-left-radius: 0;
		}
	}
</style>
