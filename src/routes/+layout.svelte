<script lang="ts">
	import Footer from "$lib/components/Footer.svelte";
	import ErrorBoundary from "$lib/components/ErrorBoundary.svelte";
	import logo from "$lib/assets/logo.webp";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={logo} />
</svelte:head>

<div class="app">
	<ErrorBoundary fallback="The application encountered an error. Please refresh the page.">
		{@render children?.()}
	</ErrorBoundary>
	<Footer />
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		flex: 1;
		padding: 60px;
	}

	@media screen and (min-width: 900px) and (max-width: 1300px) {
		.app {
			padding: 24px;
		}
	}

	@media screen and (max-width: 900px) {
		.app {
			padding: 0;
		}
	}
</style>
