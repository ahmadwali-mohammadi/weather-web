<script lang="ts">
	import type { HourlyData } from '$lib/types';
	import { getWeatherInfo } from '$lib/weatherCodes';

	let { data }: { data: HourlyData[] } = $props();

	// Show next 48 hours
	let items = $derived(data.slice(0, 48));

	function hourLabel(timeStr: string): string {
		const d = new Date(timeStr);
		const now = new Date();
		const h = d.getHours();

		if (d.toDateString() === now.toDateString() && d.getHours() === now.getHours()) {
			return 'Now';
		}

		const ampm = h >= 12 ? 'PM' : 'AM';
		const h12 = h % 12 || 12;
		return `${h12}${ampm}`;
	}
</script>

<div class="hourly card">
	<h3 class="section-title">Hourly Forecast</h3>
	<div class="hourly-scroll">
		{#each items as hour}
			{@const info = getWeatherInfo(hour.weatherCode)}
			<div class="hour-item">
				<span class="hour-label">{hourLabel(hour.time)}</span>
				<span class="hour-icon">{info.icon}</span>
				<span class="hour-temp">{Math.round(hour.temperature)}°</span>
				<span class="hour-wind">{hour.windSpeed.toFixed(0)} km/h</span>
			</div>
		{/each}
	</div>
</div>

<style>
.section-title {
	margin: 0 0 12px 0;
	font-size: 1rem;
	font-weight: 600;
	color: var(--text-primary, #374151);
}

.hourly-scroll {
	display: flex;
	gap: 0;
	overflow-x: auto;
	padding-bottom: 8px;
	scrollbar-width: thin;
	scrollbar-color: var(--border-color, #d1d5db) transparent;
}

.hour-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
	padding: 12px 16px;
	min-width: 68px;
	flex-shrink: 0;
	border-right: 1px solid var(--border-color, #f3f4f6);
	border-radius: 0;
	transition: background 0.2s;
}

.hour-item:first-child {
	padding-left: 4px;
}

.hour-item:last-child {
	border-right: none;
}

.hour-item:hover {
	background: var(--accent-light, transparent);
	border-radius: 10px;
}

.hour-label {
	font-size: 0.8rem;
	font-weight: 600;
	color: var(--text-secondary, #6b7280);
	white-space: nowrap;
}

.hour-icon {
	font-size: 1.4rem;
}

.hour-temp {
	font-size: 1rem;
	font-weight: 600;
	color: var(--text-primary, #1f2937);
}

.hour-wind {
	font-size: 0.7rem;
	color: var(--text-secondary, #9ca3af);
	white-space: nowrap;
}
</style>
