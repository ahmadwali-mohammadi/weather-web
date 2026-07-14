export interface GeoCity {
	id: number;
	name: string;
	latitude: number;
	longitude: number;
	country: string;
	country_code: string;
	admin1?: string;
}

export interface CurrentWeather {
	temperature: number;
	apparentTemperature: number;
	humidity: number;
	precipitation: number;
	windSpeed: number;
	weatherCode: number;
	time: string;
}

export interface DailyForecast {
	time: string;
	weatherCode: number;
	tempMax: number;
	tempMin: number;
	precipitationSum: number;
	windSpeedMax: number;
}

export interface HourlyData {
	time: string;
	temperature: number;
	precipitation: number;
	weatherCode: number;
	windSpeed: number;
}

export interface WeatherData {
	current: CurrentWeather;
	daily: DailyForecast[];
	hourly: HourlyData[];
	timezone: string;
}
