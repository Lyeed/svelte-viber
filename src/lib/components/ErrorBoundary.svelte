<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		fallback?: string;
		onError?: (error: Error) => void;
		children: Snippet;
	}

	const { fallback = "Something went wrong", onError, children }: Props = $props();

	let hasError = $state(false);
	let error: Error | null = $state(null);

	const handleError = (err: Error) => {
		hasError = true;
		error = err;
		onError?.(err);
		console.error("Error caught:", err);
	};

	$effect(() => {
		const errorHandler = (event: ErrorEvent) => {
			handleError(new Error(event.message));
		};

		const rejectionHandler = (event: PromiseRejectionEvent) => {
			handleError(new Error(`Unhandled promise rejection: ${event.reason}`));
		};

		window.addEventListener("error", errorHandler);
		window.addEventListener("unhandledrejection", rejectionHandler);

		return () => {
			window.removeEventListener("error", errorHandler);
			window.removeEventListener("unhandledrejection", rejectionHandler);
		};
	});
</script>

{#if hasError}
	<div class="error-boundary">
		<div class="error-content">
			<h2>Something went wrong</h2>
			<p>{fallback}</p>
			{#if error}
				<details>
					<summary>Error details</summary>
					<pre>{error.message}</pre>
				</details>
			{/if}
		</div>
	</div>
{:else}
	{@render children()}
{/if}

<style>
	.error-boundary {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 200px;
		padding: 20px;
		margin: auto;
	}

	.error-content {
		text-align: center;
		max-width: 400px;
	}

	.error-content h2 {
		margin-bottom: 12px;
	}

	.error-content p {
		margin-bottom: 16px;
	}

	details {
		margin: 16px 0;
		text-align: left;
	}

	pre {
		padding: 8px;
		border-radius: 4px;
		font-size: 12px;
		overflow-x: auto;
	}
</style>
