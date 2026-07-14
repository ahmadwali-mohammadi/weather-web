<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Weather</title>
</svelte:head>

{@render children()}

<style>
:global(*) {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

:global(body) {
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
	min-height: 100vh;
	color: #1f2937;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
	background: #e2e8f0;
	transition: background 0.8s ease;
}

:global(.card) {
	background: rgba(255, 255, 255, 0.85);
	backdrop-filter: blur(16px);
	-webkit-backdrop-filter: blur(16px);
	border-radius: 20px;
	padding: 24px;
	box-shadow:
		0 1px 3px rgba(0, 0, 0, 0.04),
		0 8px 24px rgba(0, 0, 0, 0.06);
	border: 1px solid rgba(255, 255, 255, 0.5);
	transition: background 0.5s ease, box-shadow 0.3s ease, border-color 0.5s ease;
}
</style>
