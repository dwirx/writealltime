/**
 * Morning Writing Prompt Feature
 * Creates daily writing prompts with random questions or AI-generated
 */

import { App, TFile, TFolder, Notice } from 'obsidian';
import { WriteAllTimeSettings } from '../types/settings';
import { getTodayISO, getFormattedDate } from '../utils/dateUtils';
import { AIService } from './aiService';

export class MorningPrompt {
	private app: App;
	private settings: WriteAllTimeSettings;
	private scheduledTimeout: NodeJS.Timeout | null = null;
	private aiService: AIService | null = null;

	constructor(app: App, settings: WriteAllTimeSettings, aiService?: AIService) {
		this.app = app;
		this.settings = settings;
		this.aiService = aiService || null;
	}

	/**
	 * Start scheduling morning prompts
	 */
	startScheduler(): void {
		if (!this.settings.morningPromptEnabled) return;

		// Clear existing scheduler
		this.stopScheduler();

		// Calculate next prompt time
		const nextPromptTime = this.getNextPromptTime();
		const msUntilPrompt = nextPromptTime.getTime() - Date.now();

		this.scheduledTimeout = setTimeout(() => {
			this.createMorningPrompt();
			// Schedule for next day
			this.startScheduler();
		}, msUntilPrompt);
	}

	/**
	 * Stop the scheduler
	 */
	stopScheduler(): void {
		if (this.scheduledTimeout) {
			clearTimeout(this.scheduledTimeout);
			this.scheduledTimeout = null;
		}
	}

	/**
	 * Calculate next prompt time
	 */
	private getNextPromptTime(): Date {
		const [hours, minutes] = this.settings.morningPromptTime.split(':').map(Number);
		const now = new Date();
		const promptTime = new Date();
		promptTime.setHours(hours, minutes, 0, 0);

		// If time has passed today, schedule for tomorrow
		if (promptTime <= now) {
			promptTime.setDate(promptTime.getDate() + 1);
		}

		return promptTime;
	}

	/**
	 * Create today's morning prompt note
	 */
	async createMorningPrompt(): Promise<void> {
		const today = new Date();
		const dateStr = getTodayISO();
		const formattedDate = getFormattedDate(today);
		
		// Get prompt (AI or random)
		const prompt = await this.getPrompt();

		// Create folder if it doesn't exist
		await this.ensureFolder(this.settings.morningPromptFolder);

		// Create note filename
		const filename = `${this.settings.morningPromptFolder}/Morning Write — ${dateStr}.md`;

		// Check if file already exists
		const existingFile = this.app.vault.getAbstractFileByPath(filename);
		if (existingFile) {
			// File already exists, just open it
			if (existingFile instanceof TFile) {
				await this.app.workspace.getLeaf().openFile(existingFile);
			}
			return;
		}

		// Create note content
		const content = this.generatePromptContent(formattedDate, prompt);

		// Create file
		const file = await this.app.vault.create(filename, content);

		// Open the file
		await this.app.workspace.getLeaf().openFile(file);
	}

	/**
	 * Generate prompt note content
	 */
	private generatePromptContent(date: string, prompt: string): string {
		return `---
created: ${new Date().toISOString()}
tags: [morning-write, daily-prompt]
---

# 📝 Morning Write — ${date}

## Prompt

> ${prompt}

---

## My Thoughts

`;
	}

	/**
	 * Get writing prompt (AI-generated or random from list)
	 */
	private async getPrompt(): Promise<string> {
		// Use AI if enabled
		if (this.settings.aiEnabled && this.settings.aiGeneratePrompts && this.aiService) {
			try {
				const response = await this.aiService.generateMorningPrompt();
				if (response.success && response.content) {
					return response.content.trim();
				}
			} catch (error) {
				console.error('Failed to generate AI prompt:', error);
				new Notice('⚠️ Gagal generate prompt dengan AI, menggunakan prompt random');
			}
		}

		// Fallback to random prompt
		return this.getRandomPrompt();
	}

	/**
	 * Get random writing prompt from list
	 */
	private getRandomPrompt(): string {
		const prompts = this.settings.customPrompts;
		return prompts[Math.floor(Math.random() * prompts.length)];
	}

	/**
	 * Ensure folder exists
	 */
	private async ensureFolder(folderPath: string): Promise<void> {
		const folder = this.app.vault.getAbstractFileByPath(folderPath);
		if (!folder) {
			await this.app.vault.createFolder(folderPath);
		}
	}

	/**
	 * Manually trigger morning prompt creation (for testing or manual use)
	 */
	async createPromptNow(): Promise<void> {
		await this.createMorningPrompt();
	}

	/**
	 * Add custom prompt to the list
	 */
	addCustomPrompt(prompt: string): void {
		if (!this.settings.customPrompts.includes(prompt)) {
			this.settings.customPrompts.push(prompt);
		}
	}

	/**
	 * Remove custom prompt from the list
	 */
	removeCustomPrompt(prompt: string): void {
		const index = this.settings.customPrompts.indexOf(prompt);
		if (index > -1) {
			this.settings.customPrompts.splice(index, 1);
		}
	}
}
