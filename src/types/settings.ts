/**
 * Plugin Settings Interface
 * Contains all configuration options for Write All Time features
 */

export interface WriteAllTimeSettings {
	// Write Streak Tracker
	streakEnabled: boolean;
	streakMinWords: number;
	showHeatmap: boolean;
	showStreakInStatusBar: boolean;

	// Morning Writing Prompt
	morningPromptEnabled: boolean;
	morningPromptTime: string; // Format: "07:00"
	morningPromptFolder: string;
	customPrompts: string[];

	// Daily Word Goal
	wordGoalEnabled: boolean;
	dailyWordTarget: number;
	showProgressBar: boolean;
	showNotificationOnComplete: boolean;

	// Quote to Write
	quoteEnabled: boolean;
	showQuoteOnStartup: boolean;
	quoteFolder: string;

	// Writing Garden
	gardenEnabled: boolean;
	gardenMinWords: number;
	showGardenInSidebar: boolean;
	gardenDecayDays: number; // Days before plants start wilting

	// AI Writing Assistant
	aiEnabled: boolean;
	aiProvider: 'poe' | 'together';
	aiPoeApiKey: string;
	aiTogetherApiKey: string;
	aiModel: string;
	aiTemperature: number;
	aiMaxTokens: number;
	aiStreamEnabled: boolean;
	aiShowInRibbon: boolean;
	aiGeneratePrompts: boolean; // Use AI for morning prompts
	aiGenerateQuotes: boolean; // Use AI for quotes
	aiQuoteCategory: 'writers' | 'philosophers' | 'leaders' | 'artists' | 'scientists' | 'mixed'; // Category of famous person for quotes
}

export const DEFAULT_SETTINGS: WriteAllTimeSettings = {
	// Write Streak Tracker
	streakEnabled: true,
	streakMinWords: 200,
	showHeatmap: true,
	showStreakInStatusBar: true,

	// Morning Writing Prompt
	morningPromptEnabled: true,
	morningPromptTime: "07:00",
	morningPromptFolder: "Morning Writes",
	customPrompts: [
		"Apa yang membuatmu bersemangat hari ini?",
		"Tuliskan 3 hal yang ingin kamu capai minggu ini.",
		"Ceritakan sesuatu kecil yang kamu syukuri.",
		"Apa yang kamu pelajari kemarin?",
		"Siapa yang ingin kamu hubungi hari ini?"
	],

	// Daily Word Goal
	wordGoalEnabled: true,
	dailyWordTarget: 500,
	showProgressBar: true,
	showNotificationOnComplete: true,

	// Quote to Write
	quoteEnabled: true,
	showQuoteOnStartup: true,
	quoteFolder: "Reflections",

	// Writing Garden
	gardenEnabled: true,
	gardenMinWords: 200,
	showGardenInSidebar: true,
	gardenDecayDays: 3,

	// AI Writing Assistant
	aiEnabled: true,
	aiProvider: 'together',
	aiPoeApiKey: '',
	aiTogetherApiKey: '',
	aiModel: 'openai/gpt-oss-20b',
	aiTemperature: 0.7,
	aiMaxTokens: 2000,
	aiStreamEnabled: true,
	aiShowInRibbon: true,
	aiGeneratePrompts: false,
	aiGenerateQuotes: false,
	aiQuoteCategory: 'writers'
};
