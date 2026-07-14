/**
 * WMO Weather interpretation codes mapping.
 * See https://open-meteo.com/en/docs#weathervariables
 */
export interface WeatherCodeInfo {
	label: string;
	icon: string; // emoji
}

const codeMap: Record<number, WeatherCodeInfo> = {
	0:  { label: 'Clear sky',          icon: '☀️' },
	1:  { label: 'Mainly clear',       icon: '🌤️' },
	2:  { label: 'Partly cloudy',      icon: '⛅' },
	3:  { label: 'Overcast',           icon: '☁️' },
	45: { label: 'Foggy',              icon: '🌫️' },
	48: { label: 'Depositing rime fog',icon: '🌫️' },
	51: { label: 'Light drizzle',      icon: '🌦️' },
	53: { label: 'Moderate drizzle',   icon: '🌦️' },
	55: { label: 'Dense drizzle',      icon: '🌧️' },
	56: { label: 'Freezing drizzle',   icon: '🌧️' },
	57: { label: 'Dense freezing dz.', icon: '🌧️' },
	61: { label: 'Slight rain',        icon: '🌦️' },
	63: { label: 'Moderate rain',      icon: '🌧️' },
	65: { label: 'Heavy rain',         icon: '🌧️' },
	66: { label: 'Freezing rain',      icon: '🌧️' },
	67: { label: 'Heavy freezing rain',icon: '🌧️' },
	71: { label: 'Slight snow',        icon: '🌨️' },
	73: { label: 'Moderate snow',      icon: '🌨️' },
	75: { label: 'Heavy snow',         icon: '❄️'  },
	77: { label: 'Snow grains',        icon: '❄️'  },
	80: { label: 'Slight rain showers',icon: '🌦️' },
	81: { label: 'Moderate rain sh.',  icon: '🌧️' },
	82: { label: 'Violent rain sh.',   icon: '🌧️' },
	85: { label: 'Slight snow sh.',    icon: '🌨️' },
	86: { label: 'Heavy snow sh.',     icon: '❄️'  },
	95: { label: 'Thunderstorm',       icon: '⛈️'  },
	96: { label: 'Thunderstorm + hail',icon: '⛈️'  },
	99: { label: 'Severe thunderstorm',icon: '⛈️'  },
};

export function getWeatherInfo(code: number): WeatherCodeInfo {
	return codeMap[code] ?? { label: 'Unknown', icon: '❓' };
}
