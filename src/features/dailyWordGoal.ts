/**
 * Daily Word Goal Feature
 * Tracks and displays daily word count progress
 */

import { App, Editor, MarkdownView, Notice } from 'obsidian';
import { PluginData } from '../types/data';
import { WriteAllTimeSettings } from '../types/settings';
import { getTodayISO } from '../utils/dateUtils';
import { getWordCountFromFile } from '../utils/wordCounter';

export class DailyWordGoal {
	private app: App;
	private data: PluginData;
	private settings: WriteAllTimeSettings;
	private progressBarEl: HTMLElement | null = null;

	constructor(app: App, data: PluginData, settings: WriteAllTimeSettings) {
		this.app = app;
		this.data = data;
		this.settings = settings;
	}

	/**
	 * Initialize word goal tracking
	 */
	initialize(): void {
		if (!this.settings.wordGoalEnabled) return;

		// Reset counter if it's a new day
		this.checkDailyReset();

		// Create progress bar if enabled
		if (this.settings.showProgressBar) {
			this.createProgressBar();
		}
	}

	/**
	 * Check if we need to reset the daily counter
	 */
	private checkDailyReset(): void {
		const today = getTodayISO();
		if (this.data.lastResetDate !== today) {
			this.data.todayWordCount = 0;
			this.data.lastResetDate = today;
		}
	}

	/**
	 * Update word count for today
	 */
	updateWordCount(additionalWords: number): void {
		if (!this.settings.wordGoalEnabled) return;

		this.checkDailyReset();

		const previousCount = this.data.todayWordCount;
		this.data.todayWordCount += additionalWords;

		// Update progress bar
		this.updateProgressBar();

		// Check if goal was just reached
		if (
			previousCount < this.settings.dailyWordTarget &&
			this.data.todayWordCount >= this.settings.dailyWordTarget &&
			this.settings.showNotificationOnComplete
		) {
			this.showGoalAchievedNotification();
		}
	}

	/**
	 * Calculate total words written today across all files
	 */
	async calculateTodayTotal(): Promise<number> {
		let total = 0;
		const files = this.app.vault.getMarkdownFiles();

		for (const file of files) {
			const content = await this.app.vault.read(file);
			const words = getWordCountFromFile(content);
			total += words;
		}

		return total;
	}

	/**
	 * Get current progress
	 */
	getProgress(): WordGoalProgress {
		const percentage = Math.min(
			100,
			(this.data.todayWordCount / this.settings.dailyWordTarget) * 100
		);

		return {
			current: this.data.todayWordCount,
			target: this.settings.dailyWordTarget,
			percentage: Math.round(percentage),
			remaining: Math.max(0, this.settings.dailyWordTarget - this.data.todayWordCount),
			achieved: this.data.todayWordCount >= this.settings.dailyWordTarget
		};
	}

	/**
	 * Create progress bar UI
	 */
	private createProgressBar(): void {
		const statusBar = document.querySelector('.status-bar');
		if (!statusBar) return;

		// Remove existing progress bar if any
		this.removeProgressBar();

		// Create container
		const container = statusBar.createEl('div', {
			cls: 'word-goal-progress-container',
			attr: { 'data-plugin': 'write-all-time' }
		});

		// Create progress bar
		const progressWrapper = container.createEl('div', {
			cls: 'word-goal-progress-wrapper'
		});

		const progressBar = progressWrapper.createEl('div', {
			cls: 'word-goal-progress-bar'
		});

		const progressFill = progressBar.createEl('div', {
			cls: 'word-goal-progress-fill'
		});

		// Create text label
		const label = container.createEl('span', {
			cls: 'word-goal-label'
		});

		this.progressBarEl = container;

		// Initial update
		this.updateProgressBar();
	}

	/**
	 * Update progress bar display
	 */
	private updateProgressBar(): void {
		if (!this.progressBarEl) return;

		const progress = this.getProgress();
		const fill = this.progressBarEl.querySelector('.word-goal-progress-fill') as HTMLElement;
		const label = this.progressBarEl.querySelector('.word-goal-label') as HTMLElement;

		if (fill) {
			fill.style.width = `${progress.percentage}%`;
			
			// Change color based on progress
			if (progress.achieved) {
				fill.style.backgroundColor = 'var(--interactive-success)';
			} else if (progress.percentage > 75) {
				fill.style.backgroundColor = 'var(--interactive-accent)';
			} else {
				fill.style.backgroundColor = 'var(--interactive-accent-hover)';
			}
		}

		if (label) {
			if (progress.achieved) {
				label.setText(`🎉 ${progress.current} / ${progress.target} words`);
			} else {
				label.setText(`📝 ${progress.current} / ${progress.target} words`);
			}
		}
	}

	/**
	 * Remove progress bar
	 */
	removeProgressBar(): void {
		const existing = document.querySelector('[data-plugin="write-all-time"]');
		if (existing) {
			existing.remove();
		}
		this.progressBarEl = null;
	}

	/**
	 * Show goal achieved notification
	 */
	private showGoalAchievedNotification(): void {
		new Notice('🎉 Selamat! Kamu sudah mencapai target menulis hari ini!', 5000);
	}

	/**
	 * Cleanup
	 */
	cleanup(): void {
		this.removeProgressBar();
	}
}

export interface WordGoalProgress {
	current: number;
	target: number;
	percentage: number;
	remaining: number;
	achieved: boolean;
}
