<script lang="ts">
	import { getWeather } from '$lib/weather';
	import type { GeoCity, WeatherData } from '$lib/types';
	import CitySearch from '$lib/components/CitySearch.svelte';
	import CurrentWeather from '$lib/components/CurrentWeather.svelte';
	import HourlyForecast from '$lib/components/HourlyForecast.svelte';
	import Forecast from '$lib/components/Forecast.svelte';
	import { getWeatherPalette } from '$lib/weatherPalette';
	import type { WeatherPalette } from '$lib/weatherPalette';

	let city = $state<{ name: string; lat: number; lon: number } | null>(null);
	let weather = $state<WeatherData | null>(null);
	let loading = $state(false);
	let locating = $state(false);
	let locationError = $state<string | null>(null);
	let palette = $derived<WeatherPalette | null>(weather ? getWeatherPalette(weather.current.weatherCode) : null);
	let error = $state<string | null>(null);

	async function loadWeatherFor(selected: { name: string; latitude: number; longitude: number }) {
		city = { name: selected.name, lat: selected.latitude, lon: selected.longitude };
		weather = null;
		error = null;
		loading = true;

		try {
			weather = await getWeather(selected.latitude, selected.longitude);
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to fetch weather data';
		} finally {
			loading = false;
		}
	}

	async function handleCitySelect(selected: GeoCity) {
		await loadWeatherFor({ name: selected.name, latitude: selected.latitude, longitude: selected.longitude });
	}

	// Reverse-geocode coordinates to a human-readable city name using a free,
	// no-API-key reverse geocoding service.
	async function reverseGeocode(lat: number, lon: number): Promise<string> {
		try {
			const res = await fetch(
				`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
			);
			if (!res.ok) throw new Error('Reverse geocoding failed');
			const data = await res.json();
			return data.city || data.locality || data.principalSubdivision || 'Your location';
		} catch {
			return 'Your location';
		}
	}

	function handleUseMyLocation() {
		if (!('geolocation' in navigator)) {
			locationError = 'Geolocation is not supported by your browser';
			return;
		}

		locating = true;
		locationError = null;

		navigator.geolocation.getCurrentPosition(
			async (position) => {
				const { latitude, longitude } = position.coords;
				const name = await reverseGeocode(latitude, longitude);
				locating = false;
				await loadWeatherFor({ name, latitude, longitude });
			},
			(err) => {
				locating = false;
				if (err.code === err.PERMISSION_DENIED) {
					locationError = 'Location permission denied. Please search for a city instead.';
				} else {
					locationError = 'Could not determine your location. Please search for a city instead.';
				}
			},
			{ enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 }
		);
	}
</script>

<div
	class="app"
	style={palette ? `--bg-gradient: ${palette.bgGradient}; --card-bg: ${palette.cardBg}; --accent: ${palette.accent}; --accent-light: ${palette.accentLight}; --text-primary: ${palette.textPrimary}; --text-secondary: ${palette.textSecondary}; --border-color: ${palette.border};` : ''}
>
	<header class="header">
		<div class="header-icon">🌤️</div>
		<h1 class="title">Weather</h1>
		<p class="subtitle">Check the forecast for any city</p>
	</header>

	<div class="search-section">
		<CitySearch onSelect={handleCitySelect} />
	</div>

	<div class="location-section">
		<button class="location-btn" onclick={handleUseMyLocation} disabled={locating}>
			{#if locating}
				<span class="location-spinner"></span> Locating…
			{:else}
				📍 Use my location
			{/if}
		</button>
		{#if locationError}
			<p class="location-error">{locationError}</p>
		{/if}
	</div>

	{#if loading}
		<div class="loading-state">
			<div class="loading-spinner"></div>
			<p>Loading weather data…</p>
		</div>
	{/if}

	{#if error}
		<div class="error-state card">
			<p>⚠️ {error}</p>
			<button class="retry-btn" onclick={() => city && loadWeatherFor({ name: city.name, latitude: city.lat, longitude: city.lon })}>
				Retry
			</button>
		</div>
	{/if}

	{#if weather && city}
		<div class="weather-content">
			<CurrentWeather data={weather.current} cityName={city.name} />
			<HourlyForecast data={weather.hourly} />
			<Forecast data={weather.daily} />
		</div>
	{:else if !loading && !city}
		<div class="welcome card">
			<div class="welcome-icon">🌍</div>
			<p class="welcome-text">Enter a city name above to get started.</p>
			<p class="welcome-hint">Search for any city worldwide, or use your current location, to see current conditions and the week ahead.</p>
		</div>
	{/if}

	<footer class="footer">
		<p>Powered by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></p>
	</footer>
</div>
<style>
.app {
	max-width: 640px;
	margin: 0 auto;
	padding: 32px 16px 48px;
	display: flex;
	flex-direction: column;
	gap: 20px;
	/* transition background when palette changes */
	transition: background 0.6s ease;
}

/* ─── Background layer ─── */
:global(body) {
	background: var(--bg-gradient, linear-gradient(135deg, #667eea, #764ba2));
	background-attachment: fixed;
	transition: background 0.8s ease;
}

.header {
	text-align: center;
	padding: 8px 0 4px;
}

.header-icon {
	font-size: 2.2rem;
	margin-bottom: 4px;
	animation: float 3s ease-in-out infinite;
}

@keyframes float {
	0%, 100% { transform: translateY(0); }
	50% { transform: translateY(-6px); }
}

.title {
	margin: 0;
	font-size: 2rem;
	font-weight: 700;
	color: var(--text-primary, #1f2937);
	letter-spacing: -0.02em;
}

.subtitle {
	margin: 4px 0 0 0;
	color: var(--text-secondary, #6b7280);
	font-size: 0.95rem;
}

.search-section {
	display: flex;
	justify-content: center;
}

.location-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
}

.location-btn {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	background: color-mix(in srgb, var(--card-bg, white) 90%, transparent);
	color: var(--text-primary, #1f2937);
	border: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));
	padding: 8px 18px;
	border-radius: 999px;
	font-size: 0.85rem;
	font-weight: 500;
	cursor: pointer;
	transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
}

.location-btn:hover:not(:disabled) {
	filter: brightness(0.97);
	transform: translateY(-1px);
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.location-btn:disabled {
	opacity: 0.7;
	cursor: default;
}

.location-spinner {
	display: inline-block;
	width: 12px;
	height: 12px;
	border: 2px solid rgba(0, 0, 0, 0.15);
	border-top: 2px solid var(--accent, #6366f1);
	border-radius: 50%;
	animation: spin 0.7s linear infinite;
}

.location-error {
	margin: 0;
	font-size: 0.8rem;
	color: #dc2626;
}

.loading-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 16px;
	padding: 48px 0;
	color: var(--text-secondary, #6b7280);
}

.loading-spinner {
	width: 36px;
	height: 36px;
	border: 3px solid rgba(255, 255, 255, 0.4);
	border-top: 3px solid var(--accent, #6366f1);
	border-radius: 50%;
	animation: spin 0.7s linear infinite;
}

@keyframes spin {
	to { transform: rotate(360deg); }
}

.error-state {
	text-align: center;
	color: #dc2626;
}

.error-state p {
	margin: 0 0 12px 0;
}

.retry-btn {
	background: var(--accent, #6366f1);
	color: white;
	border: none;
	padding: 10px 24px;
	border-radius: 10px;
	font-size: 0.9rem;
	font-weight: 500;
	cursor: pointer;
	transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
	box-shadow: 0 2px 8px color-mix(in srgb, var(--accent, #6366f1) 30%, transparent);
}

.retry-btn:hover {
	filter: brightness(1.1);
	transform: translateY(-1px);
	box-shadow: 0 4px 12px color-mix(in srgb, var(--accent, #6366f1) 40%, transparent);
}

.retry-btn:active {
	transform: translateY(0);
}

.weather-content {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.welcome {
	text-align: center;
	padding: 48px 24px;
}

.welcome-icon {
	font-size: 3rem;
	margin-bottom: 12px;
}

.welcome-text {
	margin: 0;
	color: var(--text-secondary, #6b7280);
	font-size: 1.1rem;
}

.welcome-hint {
	margin: 8px 0 0 0;
	color: var(--text-secondary, #6b7280);
	font-size: 0.9rem;
	opacity: 0.75;
}

.footer {
	text-align: center;
	font-size: 0.8rem;
	color: rgba(255, 255, 255, 0.6);
	margin-top: 16px;
}

.footer a {
	color: rgba(255, 255, 255, 0.85);
	text-decoration: none;
	font-weight: 500;
	transition: color 0.2s;
}

.footer a:hover {
	color: white;
	text-decoration: underline;
}
</style>