/**
 * Quote to Write Feature
 * Shows inspirational quotes (from list or AI-generated) and creates reflection notes
 */

import { App, Modal, TFile, Notice } from 'obsidian';
import { PluginData } from '../types/data';
import { WriteAllTimeSettings } from '../types/settings';
import { getRandomQuote } from '../constants/quotes';
import { getTodayISO, getFormattedDate } from '../utils/dateUtils';
import { AIService } from './aiService';

export class QuoteToWrite {
	private app: App;
	private data: PluginData;
	private settings: WriteAllTimeSettings;
	private aiService: AIService | null = null;

	constructor(app: App, data: PluginData, settings: WriteAllTimeSettings, aiService?: AIService) {
		this.app = app;
		this.data = data;
		this.settings = settings;
		this.aiService = aiService || null;
	}

	/**
	 * Show quote modal on startup
	 */
	async showStartupQuote(): Promise<void> {
		if (!this.settings.quoteEnabled || !this.settings.showQuoteOnStartup) return;

		const today = getTodayISO();
		
		// Only show once per day
		if (this.data.quote.lastShownDate === today) return;

		const quote = await this.getQuote();
		this.data.quote.lastShownQuote = quote.text;
		this.data.quote.lastShownDate = today;

		// Show modal after a short delay
		setTimeout(() => {
			new QuoteModal(this.app, quote, () => this.createReflectionNote(quote)).open();
		}, 1000);
	}

	/**
	 * Create reflection note from quote
	 */
	async createReflectionNote(quote: { text: string; author: string }): Promise<void> {
		const today = new Date();
		const dateStr = getTodayISO();
		const formattedDate = getFormattedDate(today);

		// Ensure folder exists
		await this.ensureFolder(this.settings.quoteFolder);

		// Create filename with timestamp to avoid conflicts
		const timestamp = Date.now();
		const filename = `${this.settings.quoteFolder}/Reflection ${dateStr}-${timestamp}.md`;

		// Generate content
		const content = this.generateReflectionContent(formattedDate, quote);

		// Create file
		const file = await this.app.vault.create(filename, content);

		// Increment reflection count
		this.data.quote.reflectionCount++;

		// Open the file
		await this.app.workspace.getLeaf().openFile(file);
	}

	/**
	 * Generate reflection note content
	 */
	private generateReflectionContent(
		date: string,
		quote: { text: string; author: string }
	): string {
		return `---
created: ${new Date().toISOString()}
tags: [reflection, quote-inspired]
quote-author: ${quote.author}
---

# 💭 Reflection — ${date}

## Inspirasi

> ${quote.text}
> 
> — **${quote.author}**

---

## Refleksi Saya

`;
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
	 * Show quote modal manually
	 */
	async showQuoteModal(): Promise<void> {
		const quote = await this.getQuote();
		new QuoteModal(this.app, quote, () => this.createReflectionNote(quote)).open();
	}

	/**
	 * Get quote (AI-generated or random from list)
	 */
	private async getQuote(): Promise<{ text: string; author: string }> {
		// Use AI if enabled
		if (this.settings.aiEnabled && this.settings.aiGenerateQuotes && this.aiService) {
			try {
				const response = await this.aiService.generateQuote();
				if (response.success && response.content) {
					return this.parseAIQuote(response.content);
				}
			} catch (error) {
				console.error('Failed to generate AI quote:', error);
				new Notice('⚠️ Gagal generate quote dengan AI, menggunakan quote random');
			}
		}

		// Fallback to random quote
		return getRandomQuote();
	}

	/**
	 * Parse AI-generated quote (format: "Quote" - Author)
	 */
	private parseAIQuote(content: string): { text: string; author: string } {
		// Try to extract quote and author
		const match = content.match(/"(.+)"\s*-\s*(.+)/);
		if (match) {
			return {
				text: match[1].trim(),
				author: match[2].trim()
			};
		}

		// Fallback: use entire content as quote
		return {
			text: content.trim(),
			author: 'AI Generated'
		};
	}
}

/**
 * Modal for displaying quotes
 */
class QuoteModal extends Modal {
	private quote: { text: string; author: string };
	private onReflect: () => void;

	constructor(
		app: App,
		quote: { text: string; author: string },
		onReflect: () => void
	) {
		super(app);
		this.quote = quote;
		this.onReflect = onReflect;
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('quote-modal');

		// Title with icon
		const titleContainer = contentEl.createEl('div', {
			cls: 'quote-modal-header'
		});

		titleContainer.createEl('h2', {
			text: '✨ Inspirasi dari Tokoh Terkenal',
			cls: 'quote-modal-title'
		});

		// Quote content
		const quoteContainer = contentEl.createEl('div', {
			cls: 'quote-container'
		});

		// Quote mark decoration
		const quoteMarkTop = quoteContainer.createEl('div', {
			cls: 'quote-mark quote-mark-top'
		});
		quoteMarkTop.createEl('span', { text: '❝' });

		// Quote text
		quoteContainer.createEl('blockquote', {
			text: this.quote.text,
			cls: 'quote-text'
		});

		// Quote mark bottom decoration
		const quoteMarkBottom = quoteContainer.createEl('div', {
			cls: 'quote-mark quote-mark-bottom'
		});
		quoteMarkBottom.createEl('span', { text: '❞' });

		// Author section with emphasis
		const authorContainer = contentEl.createEl('div', {
			cls: 'quote-author-container'
		});

		authorContainer.createEl('div', {
			cls: 'quote-author-label',
			text: '—'
		});

		authorContainer.createEl('div', {
			text: this.quote.author,
			cls: 'quote-author-name'
		});

		// Divider
		contentEl.createEl('div', {
			cls: 'quote-divider'
		});

		// Description
		contentEl.createEl('p', {
			text: '💡 Quote ini bisa menjadi inspirasi untuk refleksi menulis Anda hari ini',
			cls: 'quote-description'
		});

		// Buttons
		const buttonContainer = contentEl.createEl('div', {
			cls: 'quote-modal-buttons'
		});

		const reflectButton = buttonContainer.createEl('button', {
			text: '📝 Tulis Refleksi Saya',
			cls: 'mod-cta quote-reflect-button'
		});

		reflectButton.addEventListener('click', () => {
			this.onReflect();
			this.close();
		});

		const laterButton = buttonContainer.createEl('button', {
			text: '⏰ Nanti Saja',
			cls: 'quote-later-button'
		});

		laterButton.addEventListener('click', () => {
			this.close();
		});
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
