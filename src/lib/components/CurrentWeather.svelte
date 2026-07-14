<script lang="ts">
	import type { CurrentWeather } from '$lib/types';
	import { getWeatherInfo } from '$lib/weatherCodes';

	let { data, cityName }: { data: CurrentWeather; cityName: string } = $props();

	let info = $derived(getWeatherInfo(data.weatherCode));
</script>

<div class="current-weather card">
	<div class="city-label">{cityName}</div>
	<div class="main-row">
		<div class="temp-section">
			<span class="temp-value">{Math.round(data.temperature)}°</span>
			<span class="temp-unit">C</span>
		</div>
		<div class="icon-section">
			<span class="weather-icon">{info.icon}</span>
			<span class="weather-label">{info.label}</span>
		</div>
	</div>

	<div class="details-grid">
		<div class="detail">
			<span class="detail-label">Feels like</span>
			<span class="detail-value">{Math.round(data.apparentTemperature)}°C</span>
		</div>
		<div class="detail">
			<span class="detail-label">Humidity</span>
			<span class="detail-value">{data.humidity}%</span>
		</div>
		<div class="detail">
			<span class="detail-label">Wind</span>
			<span class="detail-value">{data.windSpeed.toFixed(1)} km/h</span>
		</div>
		<div class="detail">
			<span class="detail-label">Precip.</span>
			<span class="detail-value">{data.precipitation.toFixed(1)} mm</span>
		</div>
	</div>
</div>

<style>
.current-weather {
	text-align: center;
}

.city-label {
	font-size: 1.1rem;
	color: var(--text-secondary, #6b7280);
	margin-bottom: 4px;
	font-weight: 500;
}

.main-row {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 28px;
	margin-bottom: 28px;
	flex-wrap: wrap;
}

.temp-section {
	display: flex;
	align-items: flex-start;
}

.temp-value {
	font-size: 4.5rem;
	font-weight: 200;
	line-height: 1;
	letter-spacing: -0.03em;
	color: var(--text-primary, #1f2937);
}

.temp-unit {
	font-size: 1.5rem;
	color: var(--text-secondary, #6b7280);
	margin-top: 8px;
	font-weight: 400;
}

.icon-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
}

.weather-icon {
	font-size: 3.5rem;
	line-height: 1;
	filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.weather-label {
	font-size: 0.9rem;
	color: var(--text-secondary, #6b7280);
	font-weight: 500;
}

.details-grid {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 10px;
}

.detail {
	background: var(--accent-light, rgba(255, 255, 255, 0.5));
	border-radius: 12px;
	padding: 12px 6px;
	display: flex;
	flex-direction: column;
	gap: 4px;
	transition: background 0.3s ease;
}

.detail-label {
	font-size: 0.7rem;
	color: var(--text-secondary, #9ca3af);
	text-transform: uppercase;
	letter-spacing: 0.06em;
	font-weight: 600;
}

.detail-value {
	font-size: 1rem;
	font-weight: 600;
	color: var(--text-primary, #1f2937);
}
</style>
