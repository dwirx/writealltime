/**
 * Data models for plugin storage
 */

export interface DailyWriteRecord {
	date: string; // ISO date string (YYYY-MM-DD)
	wordCount: number;
	filesWritten: string[]; // File paths
	timestamp: number; // Unix timestamp
}

export interface StreakData {
	currentStreak: number;
	longestStreak: number;
	lastWriteDate: string; // ISO date string
	totalDays: number;
	dailyRecords: DailyWriteRecord[];
}

export interface GardenData {
	plants: Plant[];
	lastUpdateDate: string;
	totalPlantsGrown: number;
}

export interface Plant {
	id: string;
	plantedDate: string; // ISO date string
	lastWateredDate: string;
	growth: number; // 0-100 (percentage)
	type: PlantType;
	isWilting: boolean;
}

export type PlantType = 'seedling' | 'sprout' | 'flower' | 'tree';

export interface QuoteData {
	lastShownQuote: string;
	lastShownDate: string;
	reflectionCount: number;
}

export interface PluginData {
	streak: StreakData;
	garden: GardenData;
	quote: QuoteData;
	todayWordCount: number;
	lastResetDate: string; // For daily reset
}

export const DEFAULT_PLUGIN_DATA: PluginData = {
	streak: {
		currentStreak: 0,
		longestStreak: 0,
		lastWriteDate: '',
		totalDays: 0,
		dailyRecords: []
	},
	garden: {
		plants: [],
		lastUpdateDate: '',
		totalPlantsGrown: 0
	},
	quote: {
		lastShownQuote: '',
		lastShownDate: '',
		reflectionCount: 0
	},
	todayWordCount: 0,
	lastResetDate: new Date().toISOString().split('T')[0]
};
