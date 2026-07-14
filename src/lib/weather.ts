import type { GeoCity, WeatherData, CurrentWeather, DailyForecast, HourlyData } from './types';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCities(query: string): Promise<GeoCity[]> {
	if (!query || query.trim().length < 1) return [];

	const url = `${GEOCODING_URL}?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Geocoding failed: ${res.statusText}`);

	const data = await res.json();
	if (!data.results) return [];

	return data.results.map((r: Record<string, unknown>) => ({
		id: r.id as number,
		name: r.name as string,
		latitude: r.latitude as number,
		longitude: r.longitude as number,
		country: r.country as string,
		country_code: r.country_code as string,
		admin1: r.admin1 as string | undefined
	}));
}

export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
	const params = new URLSearchParams({
		latitude: lat.toString(),
		longitude: lon.toString(),
		current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
		daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
		hourly: 'temperature_2m,precipitation,weather_code,wind_speed_10m',
		timezone: 'auto',
		forecast_days: '7'
	});

	const url = `${FORECAST_URL}?${params}`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Weather fetch failed: ${res.statusText}`);

	const data = await res.json();

	const current: CurrentWeather = {
		temperature: data.current.temperature_2m,
		apparentTemperature: data.current.apparent_temperature,
		humidity: data.current.relative_humidity_2m,
		precipitation: data.current.precipitation,
		windSpeed: data.current.wind_speed_10m,
		weatherCode: data.current.weather_code,
		time: data.current.time
	};

	const daily: DailyForecast[] = data.daily.time.map((t: string, i: number) => ({
		time: t,
		weatherCode: data.daily.weather_code[i],
		tempMax: data.daily.temperature_2m_max[i],
		tempMin: data.daily.temperature_2m_min[i],
		precipitationSum: data.daily.precipitation_sum[i],
		windSpeedMax: data.daily.wind_speed_10m_max[i]
	}));

	const hourly: HourlyData[] = data.hourly.time.map((t: string, i: number) => ({
		time: t,
		temperature: data.hourly.temperature_2m[i],
		precipitation: data.hourly.precipitation[i],
		weatherCode: data.hourly.weather_code[i],
		windSpeed: data.hourly.wind_speed_10m[i]
	}));

	return { current, daily, hourly, timezone: data.timezone };
}
