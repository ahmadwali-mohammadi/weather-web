<script lang="ts">
	import type { DailyForecast } from '$lib/types';
	import { getWeatherInfo } from '$lib/weatherCodes';

	let { data }: { data: DailyForecast[] } = $props();

	const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

	function dayLabel(dateStr: string): string {
		const d = new Date(dateStr + 'T00:00:00');
		const today = new Date();
		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);

		if (d.toDateString() === today.toDateString()) return 'Today';
		if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
		return dayNames[d.getDay()];
	}
</script>

<div class="forecast card">
	<h3 class="section-title">7-Day Forecast</h3>
	<div class="forecast-list">
		{#each data as day}
			{@const info = getWeatherInfo(day.weatherCode)}
			<div class="forecast-row">
				<span class="day-name">{dayLabel(day.time)}</span>
				<span class="day-icon">{info.icon}</span>
				<span class="day-desc">{info.label}</span>
				<span class="day-precip">{day.precipitationSum.toFixed(1)} mm</span>
				<div class="day-temps">
					<span class="temp-high">{Math.round(day.tempMax)}°</span>
					<span class="temp-sep">/</span>
					<span class="temp-low">{Math.round(day.tempMin)}°</span>
				</div>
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

.forecast-list {
	display: flex;
	flex-direction: column;
}

.forecast-row {
	display: grid;
	grid-template-columns: 70px 32px 1fr auto 90px;
	align-items: center;
	gap: 8px;
	padding: 12px 0;
	border-bottom: 1px solid var(--border-color, #f0f0f0);
	transition: background 0.2s;
}

.forecast-row:last-child {
	border-bottom: none;
}

.forecast-row:hover {
	background: var(--accent-light, transparent);
	border-radius: 8px;
	padding-left: 8px;
	padding-right: 8px;
	margin: 0 -8px;
}

.day-name {
	font-weight: 600;
	font-size: 0.9rem;
	color: var(--text-primary, #1f2937);
}

.day-icon {
	font-size: 1.2rem;
	text-align: center;
}

.day-desc {
	font-size: 0.85rem;
	color: var(--text-secondary, #6b7280);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.day-precip {
	font-size: 0.8rem;
	color: var(--text-secondary, #6b7280);
	text-align: right;
}

.day-temps {
	display: flex;
	gap: 4px;
	justify-content: flex-end;
}

.temp-high {
	font-weight: 600;
	font-size: 0.9rem;
	color: var(--text-primary, #1f2937);
}

.temp-sep {
	color: var(--border-color, #d1d5db);
}

.temp-low {
	color: var(--text-secondary, #9ca3af);
	font-size: 0.9rem;
}
</style>
