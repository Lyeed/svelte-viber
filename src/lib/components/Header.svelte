<script lang="ts">
	import logo from "$lib/assets/logo.webp";
</script>

<header class="container">
	<img height="128" width="128" src={logo} alt="" />
	<h1 class="title">
		SvelteViber
		<small>
			Where AI meets <a
				class="link"
				target="_blank"
				rel="noreferrer"
				href="https://svelte.dev/">Svelte</a
			>. You type an idea → the AI instantly generates a live Svelte page → you can refine it
			through a natural chat.
		</small>
	</h1>
</header>

<style>
	.container {
		display: flex;
		align-items: center;
		grid-area: header;
	}

	.title {
		font-family: "Space Grotesk", sans-serif;
		font-weight: 700;
		display: flex;
		flex-direction: column;
		margin: 0;
		font-size: 48px;
		padding-bottom: 12px;
	}
	.title small {
		font-size: 0.35em;
		font-weight: 600;
	}

	@media screen and (max-width: 900px) {
		.title {
			font-size: 42px;
			text-align: center;
		}

		.container {
			flex-direction: column;
		}
	}
</style>
