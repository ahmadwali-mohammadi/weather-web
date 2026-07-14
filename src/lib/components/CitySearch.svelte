<script lang="ts">
	import { searchCities } from '$lib/weather';
	import type { GeoCity } from '$lib/types';

	let { onSelect }: { onSelect: (city: GeoCity) => void } = $props();

	let query = $state('');
	let results = $state<GeoCity[]>([]);
	let open = $state(false);
	let loading = $state(false);
	let selectedIndex = $state(-1);
	let inputEl: HTMLInputElement | undefined = $state();

	let debounceTimer: ReturnType<typeof setTimeout> | undefined;

	async function handleInput(e: Event) {
		const value = (e.target as HTMLInputElement).value;
		query = value;
		selectedIndex = -1;

		clearTimeout(debounceTimer);
		if (value.trim().length < 1) {
			results = [];
			open = false;
			return;
		}

		debounceTimer = setTimeout(async () => {
			loading = true;
			try {
				results = await searchCities(query);
				open = results.length > 0;
			} catch {
				results = [];
				open = false;
			} finally {
				loading = false;
			}
		}, 300);
	}

	function selectCity(city: GeoCity) {
		query = `${city.name}${city.admin1 ? `, ${city.admin1}` : ''}, ${city.country}`;
		results = [];
		open = false;
		onSelect(city);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!open || results.length === 0) return;

		if (e.key === 'ArrowDown') {
			e.preventDefault();
			selectedIndex = Math.min(selectedIndex + 1, results.length - 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			selectedIndex = Math.max(selectedIndex - 1, 0);
		} else if (e.key === 'Enter' && selectedIndex >= 0) {
			e.preventDefault();
			selectCity(results[selectedIndex]);
		} else if (e.key === 'Escape') {
			open = false;
			inputEl?.blur();
		}
	}

	function handleBlur() {
		// delay to allow click on dropdown item
		setTimeout(() => { open = false; }, 200);
	}
</script>

<div class="search-container">
	<div class="search-input-wrapper">
		<span class="search-icon">🔍</span>
		<input
			bind:this={inputEl}
			type="text"
			class="search-input"
			placeholder="Search for a city..."
			value={query}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onblur={handleBlur}
		>
		{#if loading}
			<span class="spinner"></span>
		{/if}
	</div>

	{#if open && results.length > 0}
		<ul class="dropdown" role="listbox">
			{#each results as city, i}
				<li
					role="option"
					aria-selected={i === selectedIndex}
					class="dropdown-item"
					class:active={i === selectedIndex}
					onmousedown={() => selectCity(city)}
				>
					<span class="city-name">{city.name}</span>
					<span class="city-region">
						{city.admin1 ? `${city.admin1}, ` : ''}{city.country}
					</span>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
.search-container {
	position: relative;
	width: 100%;
	max-width: 480px;
}

.search-input-wrapper {
	position: relative;
	display: flex;
	align-items: center;
}

.search-icon {
	position: absolute;
	left: 14px;
	font-size: 1rem;
	pointer-events: none;
	opacity: 0.6;
}

.search-input {
	width: 100%;
	padding: 14px 16px 14px 44px;
	border: 2px solid rgba(255, 255, 255, 0.5);
	border-radius: 14px;
	font-size: 1rem;
	background: rgba(255, 255, 255, 0.88);
	backdrop-filter: blur(8px);
	-webkit-backdrop-filter: blur(8px);
	outline: none;
	transition: border-color 0.25s, box-shadow 0.25s, background 0.3s;
	box-sizing: border-box;
	color: var(--text-primary, #1f2937);
}

.search-input::placeholder {
	color: var(--text-secondary, #9ca3af);
}

.search-input:focus {
	border-color: var(--accent, #6366f1);
	box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent, #6366f1) 20%, transparent);
	background: rgba(255, 255, 255, 0.96);
}

.spinner {
	position: absolute;
	right: 14px;
	width: 18px;
	height: 18px;
	border: 2px solid rgba(0, 0, 0, 0.08);
	border-top: 2px solid var(--accent, #6366f1);
	border-radius: 50%;
	animation: spin 0.6s linear infinite;
}

@keyframes spin {
	to { transform: rotate(360deg); }
}

.dropdown {
	position: absolute;
	top: calc(100% + 6px);
	left: 0;
	right: 0;
	list-style: none;
	margin: 0;
	padding: 6px;
	background: rgba(255, 255, 255, 0.96);
	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);
	border-radius: 14px;
	box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
	border: 1px solid rgba(255, 255, 255, 0.6);
	z-index: 50;
	max-height: 320px;
	overflow-y: auto;
}

.dropdown-item {
	padding: 10px 14px;
	cursor: pointer;
	border-radius: 10px;
	display: flex;
	flex-direction: column;
	gap: 2px;
	transition: background 0.15s;
}

.dropdown-item:hover,
.dropdown-item.active {
	background: var(--accent-light, #f0f0ff);
}

.city-name {
	font-weight: 600;
	font-size: 0.95rem;
	color: var(--text-primary, #1f2937);
}

.city-region {
	font-size: 0.8rem;
	color: var(--text-secondary, #6b7280);
}
</style>
