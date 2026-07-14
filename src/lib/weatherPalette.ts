export interface WeatherPalette {
	/** CSS gradient for page background */
	bgGradient: string;
	/** Card background with transparency */
	cardBg: string;
	/** Primary accent color (buttons, highlights) */
	accent: string;
	/** Lighter accent tint (hover states, subtle fills) */
	accentLight: string;
	/** Primary text color */
	textPrimary: string;
	/** Secondary/muted text color */
	textSecondary: string;
	/** Border/divider color */
	border: string;
}

const palettes: Record<string, WeatherPalette> = {
	clear: {
		bgGradient: 'linear-gradient(135deg, #f59e0b 0%, #fb923c 50%, #f97316 100%)',
		cardBg: 'rgba(255, 255, 255, 0.88)',
		accent: '#f59e0b',
		accentLight: '#fef3c7',
		textPrimary: '#1c1917',
		textSecondary: '#78716c',
		border: '#fde68a'
	},
	partlyCloudy: {
		bgGradient: 'linear-gradient(135deg, #fbbf24 0%, #60a5fa 100%)',
		cardBg: 'rgba(255, 255, 255, 0.88)',
		accent: '#f59e0b',
		accentLight: '#fef3c7',
		textPrimary: '#1e293b',
		textSecondary: '#64748b',
		border: '#fde68a'
	},
	overcast: {
		bgGradient: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
		cardBg: 'rgba(255, 255, 255, 0.86)',
		accent: '#6b7280',
		accentLight: '#f3f4f6',
		textPrimary: '#1f2937',
		textSecondary: '#6b7280',
		border: '#e5e7eb'
	},
	fog: {
		bgGradient: 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)',
		cardBg: 'rgba(255, 255, 255, 0.88)',
		accent: '#64748b',
		accentLight: '#f1f5f9',
		textPrimary: '#1e293b',
		textSecondary: '#64748b',
		border: '#e2e8f0'
	},
	drizzle: {
		bgGradient: 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%)',
		cardBg: 'rgba(255, 255, 255, 0.88)',
		accent: '#3b82f6',
		accentLight: '#dbeafe',
		textPrimary: '#1e3a5f',
		textSecondary: '#64748b',
		border: '#bfdbfe'
	},
	rain: {
		bgGradient: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)',
		cardBg: 'rgba(255, 255, 255, 0.85)',
		accent: '#2563eb',
		accentLight: '#bfdbfe',
		textPrimary: '#1e3a5f',
		textSecondary: '#475569',
		border: '#93c5fd'
	},
	snow: {
		bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%)',
		cardBg: 'rgba(255, 255, 255, 0.92)',
		accent: '#0ea5e9',
		accentLight: '#e0f2fe',
		textPrimary: '#0c4a6e',
		textSecondary: '#64748b',
		border: '#bae6fd'
	},
	thunderstorm: {
		bgGradient: 'linear-gradient(135deg, #475569 0%, #334155 50%, #1e293b 100%)',
		cardBg: 'rgba(255, 255, 255, 0.88)',
		accent: '#8b5cf6',
		accentLight: '#ede9fe',
		textPrimary: '#1e293b',
		textSecondary: '#64748b',
		border: '#c4b5fd'
	}
};

function categorizeWeather(code: number): string {
	if (code === 0) return 'clear';
	if (code <= 2) return 'partlyCloudy';
	if (code === 3) return 'overcast';
	if (code === 45 || code === 48) return 'fog';
	if ((code >= 51 && code <= 57) || code === 80) return 'drizzle';
	if ((code >= 61 && code <= 67) || code === 81 || code === 82) return 'rain';
	if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
	if (code >= 95 && code <= 99) return 'thunderstorm';
	return 'partlyCloudy';
}

export function getWeatherPalette(code: number): WeatherPalette {
	const category = categorizeWeather(code);
	return palettes[category];
}

export function getPaletteByCategory(category: string): WeatherPalette | undefined {
	return palettes[category];
}
