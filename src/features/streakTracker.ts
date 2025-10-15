/**
 * Write Streak Tracker Feature
 * Tracks daily writing streaks and provides badges
 */

import { PluginData, DailyWriteRecord, StreakData } from '../types/data';
import { WriteAllTimeSettings } from '../types/settings';
import { getTodayISO, isYesterday, isSameDay } from '../utils/dateUtils';

export class StreakTracker {
	private data: PluginData;
	private settings: WriteAllTimeSettings;

	constructor(data: PluginData, settings: WriteAllTimeSettings) {
		this.data = data;
		this.settings = settings;
	}

	/**
	 * Record today's writing activity
	 */
	recordWrite(wordCount: number, filePath: string): void {
		if (!this.settings.streakEnabled) return;
		if (wordCount < this.settings.streakMinWords) return;

		const today = getTodayISO();
		const streakData = this.data.streak;

		// Check if already recorded today
		const todayRecord = streakData.dailyRecords.find(r => r.date === today);
		
		if (todayRecord) {
			// Update existing record
			todayRecord.wordCount += wordCount;
			if (!todayRecord.filesWritten.includes(filePath)) {
				todayRecord.filesWritten.push(filePath);
			}
		} else {
			// Create new record
			const newRecord: DailyWriteRecord = {
				date: today,
				wordCount: wordCount,
				filesWritten: [filePath],
				timestamp: Date.now()
			};
			streakData.dailyRecords.push(newRecord);

			// Update streak
			this.updateStreak(today);
		}
	}

	/**
	 * Update streak count
	 */
	private updateStreak(today: string): void {
		const streakData = this.data.streak;
		const lastWriteDate = streakData.lastWriteDate;

		if (!lastWriteDate) {
			// First time writing
			streakData.currentStreak = 1;
			streakData.longestStreak = 1;
			streakData.totalDays = 1;
		} else if (isSameDay(lastWriteDate, today)) {
			// Already wrote today, don't increment
			return;
		} else if (isYesterday(lastWriteDate)) {
			// Continuing streak
			streakData.currentStreak += 1;
			streakData.totalDays += 1;
			
			if (streakData.currentStreak > streakData.longestStreak) {
				streakData.longestStreak = streakData.currentStreak;
			}
		} else {
			// Streak broken
			streakData.currentStreak = 1;
			streakData.totalDays += 1;
		}

		streakData.lastWriteDate = today;
	}

	/**
	 * Get current streak status
	 */
	getStreakStatus(): StreakStatus {
		const streakData = this.data.streak;
		const today = getTodayISO();
		const hasWrittenToday = isSameDay(streakData.lastWriteDate, today);

		return {
			currentStreak: streakData.currentStreak,
			longestStreak: streakData.longestStreak,
			totalDays: streakData.totalDays,
			hasWrittenToday: hasWrittenToday,
			badge: this.getBadge(streakData.currentStreak)
		};
	}

	/**
	 * Get badge based on streak
	 */
	private getBadge(streak: number): string {
		if (streak >= 100) return "🏆 Centurion Writer!";
		if (streak >= 50) return "💎 Diamond Streak!";
		if (streak >= 30) return "⭐ Month Warrior!";
		if (streak >= 14) return "🌟 Two Week Champion!";
		if (streak >= 7) return "🔥 Week Streak!";
		if (streak >= 3) return "✨ Getting Started!";
		return "";
	}

	/**
	 * Get total words written this month
	 */
	getMonthlyWordCount(): number {
		const now = new Date();
		const currentMonth = now.getMonth();
		const currentYear = now.getFullYear();

		return this.data.streak.dailyRecords
			.filter(record => {
				const date = new Date(record.date);
				return date.getMonth() === currentMonth && 
				       date.getFullYear() === currentYear;
			})
			.reduce((total, record) => total + record.wordCount, 0);
	}

	/**
	 * Get heatmap data for display (last 90 days)
	 */
	getHeatmapData(): HeatmapDay[] {
		const days: HeatmapDay[] = [];
		const today = new Date();

		for (let i = 89; i >= 0; i--) {
			const date = new Date(today);
			date.setDate(date.getDate() - i);
			const dateStr = date.toISOString().split('T')[0];

			const record = this.data.streak.dailyRecords.find(r => r.date === dateStr);
			
			days.push({
				date: dateStr,
				wordCount: record?.wordCount || 0,
				hasWritten: !!record,
				intensity: this.getIntensity(record?.wordCount || 0)
			});
		}

		return days;
	}

	/**
	 * Calculate intensity for heatmap (0-4)
	 */
	private getIntensity(wordCount: number): number {
		if (wordCount === 0) return 0;
		if (wordCount < 200) return 1;
		if (wordCount < 500) return 2;
		if (wordCount < 1000) return 3;
		return 4;
	}
}

export interface StreakStatus {
	currentStreak: number;
	longestStreak: number;
	totalDays: number;
	hasWrittenToday: boolean;
	badge: string;
}

export interface HeatmapDay {
	date: string;
	wordCount: number;
	hasWritten: boolean;
	intensity: number; // 0-4 for color intensity
}
