<script lang="ts">
	import Header from "$lib/components/Header.svelte";
	import Chat from "$lib/components/Chat.svelte";
	import Prompt from "$lib/components/Prompt.svelte";
	import Viewer from "$lib/components/Viewer.svelte";
</script>

<main class="main">
	<Header />
	<Chat />
	<Viewer />
	<Prompt />
</main>

<style>
	.main {
		display: grid;
		flex: 1;
		grid-template:
			"header header" auto
			"chat viewer" 1fr
			"prompt prompt" auto
			/ 400px 1fr;
		background: var(--bg-primary);
		border-radius: 12px;
		padding: 15px 48px 24px 48px;
		margin: 60px 60px 0;
		overflow: auto;
	}

	@media screen and (max-width: 1300px) {
		.main {
			padding: 8px 32px 18px 32px;
			margin: 24px 24px 0;
		}
	}

	@media screen and (max-width: 900px) {
		.main {
			overflow: visible;
			padding: 8px;
			margin: 12px 12px 0;
			grid-template:
				"header" auto
				"viewer" 600px
				"chat" 600px
				"prompt" auto
				/ 1fr;
		}
	}
</style>
