import { App, Editor, MarkdownView, Modal, Notice, Plugin, TFile } from 'obsidian';

// Import types
import { WriteAllTimeSettings, DEFAULT_SETTINGS } from './src/types/settings';
import { PluginData, DEFAULT_PLUGIN_DATA } from './src/types/data';

// Import features
import { StreakTracker } from './src/features/streakTracker';
import { MorningPrompt } from './src/features/morningPrompt';
import { DailyWordGoal } from './src/features/dailyWordGoal';
import { QuoteToWrite } from './src/features/quoteToWrite';
import { WritingGarden } from './src/features/writingGarden';
import { AIAssistantModal } from './src/features/aiAssistant';
import { AIService } from './src/features/aiService';

// Import settings
import { WriteAllTimeSettingTab } from './src/settings/settingsTab';

// Import utilities
import { countWords } from './src/utils/wordCounter';

export default class WriteAllTimePlugin extends Plugin {
	settings: WriteAllTimeSettings;
	data: PluginData;

	// Feature instances
	streakTracker: StreakTracker | null = null;
	morningPrompt: MorningPrompt | null = null;
	dailyWordGoal: DailyWordGoal | null = null;
	quoteToWrite: QuoteToWrite | null = null;
	writingGarden: WritingGarden | null = null;
	aiService: AIService | null = null;

	// UI elements
	statusBarItem: HTMLElement | null = null;
	ribbonIconEl: HTMLElement | null = null;

	async onload() {
		console.log('Loading Write All Time Plugin');

		// Load settings and data
		await this.loadSettings();
		await this.loadPluginData();

		// Initialize feature modules
		this.initializeFeatures();

		// Setup commands
		this.registerCommands();

		// Setup UI
		this.setupUI();

		// Setup ribbon icon for AI
		this.setupRibbonIcon();

		// Setup editor change listener for word counting
		this.setupEditorChangeListener();

		// Add settings tab
		this.addSettingTab(new WriteAllTimeSettingTab(this.app, this));

		// Show startup quote if enabled
		this.quoteToWrite?.showStartupQuote();

		console.log('Write All Time Plugin loaded successfully');
	}

	onunload() {
		console.log('Unloading Write All Time Plugin');

		// Cleanup features
		this.morningPrompt?.stopScheduler();
		this.dailyWordGoal?.cleanup();

		// Remove UI elements
		if (this.statusBarItem) {
			this.statusBarItem.remove();
		}
	}

	/**
	 * Initialize all feature modules
	 */
	private initializeFeatures(): void {
		// Initialize AI service first
		this.aiService = new AIService(this.settings);

		// Initialize features with AI service
		this.streakTracker = new StreakTracker(this.data, this.settings);
		this.morningPrompt = new MorningPrompt(this.app, this.settings, this.aiService);
		this.dailyWordGoal = new DailyWordGoal(this.app, this.data, this.settings);
		this.quoteToWrite = new QuoteToWrite(this.app, this.data, this.settings, this.aiService);
		this.writingGarden = new WritingGarden(this.data, this.settings);

		// Start schedulers
		this.morningPrompt.startScheduler();
		this.dailyWordGoal.initialize();

		// Update garden state
		this.writingGarden.updateGarden();
	}

	/**
	 * Register plugin commands
	 */
	private registerCommands(): void {
		// Morning Prompt
		this.addCommand({
			id: 'create-morning-prompt',
			name: '📝 Create Morning Writing Prompt',
			callback: () => {
				this.morningPrompt?.createPromptNow();
			}
		});

		// Quote to Write
		this.addCommand({
			id: 'show-writing-quote',
			name: '💬 Show Writing Quote',
			callback: () => {
				this.quoteToWrite?.showQuoteModal();
			}
		});

		// Streak Status
		this.addCommand({
			id: 'show-streak-status',
			name: '🔥 Show Writing Streak',
			callback: () => {
				const status = this.streakTracker?.getStreakStatus();
				if (status) {
					const message = `
🔥 Current Streak: ${status.currentStreak} days
🏆 Longest Streak: ${status.longestStreak} days
📊 Total Days Written: ${status.totalDays}
${status.badge ? '\n' + status.badge : ''}
					`.trim();
					new Notice(message, 8000);
				}
			}
		});

		// Garden Status
		this.addCommand({
			id: 'show-garden-status',
			name: '🌳 Show Writing Garden',
			callback: () => {
				const display = this.writingGarden?.getGardenDisplay();
				if (display) {
					new Notice(display, 10000);
				}
			}
		});

		// Word Goal Progress
		this.addCommand({
			id: 'show-word-goal-progress',
			name: '🎯 Show Daily Word Goal Progress',
			callback: () => {
				const progress = this.dailyWordGoal?.getProgress();
				if (progress) {
					const message = progress.achieved
						? `🎉 Goal achieved! ${progress.current} / ${progress.target} words (${progress.percentage}%)`
						: `📝 Progress: ${progress.current} / ${progress.target} words (${progress.percentage}%)\n${progress.remaining} words remaining`;
					new Notice(message, 5000);
				}
			}
		});

		// AI Writing Assistant Commands
		this.addCommand({
			id: 'ai-writing-assistant',
			name: '🤖 AI Writing Assistant',
			callback: () => {
				const selectedText = this.getSelectedText();
				new AIAssistantModal(this.app, this.settings, selectedText).open();
			}
		});

		this.addCommand({
			id: 'ai-with-selection',
			name: '🤖 AI Assistant (dengan teks terpilih)',
			editorCallback: (editor: Editor) => {
				const selectedText = editor.getSelection();
				new AIAssistantModal(this.app, this.settings, selectedText).open();
			}
		});

	}

	/**
	 * Get selected text from active editor
	 */
	private getSelectedText(): string {
		const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (activeView) {
			const editor = activeView.editor;
			return editor.getSelection();
		}
		return '';
	}

	/**
	 * Setup UI elements (status bar, etc.)
	 */
	private setupUI(): void {
		// Create status bar item
		this.statusBarItem = this.addStatusBarItem();
		this.updateStatusBar();

		// Setup ribbon icon if AI is enabled
		this.setupRibbonIcon();
	}

	/**
	 * Setup ribbon icon for quick AI access
	 */
	setupRibbonIcon(): void {
		// Remove existing ribbon icon first
		if (this.ribbonIconEl) {
			this.ribbonIconEl.remove();
			this.ribbonIconEl = null;
		}
		if (!this.settings.aiEnabled || !this.settings.aiShowInRibbon) return;

		this.ribbonIconEl = this.addRibbonIcon(
			'bot',
			'AI Writing Assistant',
			() => {
				const selectedText = this.getSelectedText();
				new AIAssistantModal(this.app, this.settings, selectedText).open();
			}
		);
		this.ribbonIconEl.addClass('write-all-time-ribbon-icon');
	}

	/**
	 * Update status bar with current info
	 */
	updateStatusBar(): void {
		if (!this.statusBarItem) return;

		const parts: string[] = [];

		// Streak info
		if (this.settings.showStreakInStatusBar && this.streakTracker) {
			const status = this.streakTracker.getStreakStatus();
			if (status.currentStreak > 0) {
				parts.push(`🔥 ${status.currentStreak}`);
			}
		}

		// Garden info
		if (this.settings.showGardenInSidebar && this.writingGarden) {
			const compact = this.writingGarden.getCompactDisplay();
			parts.push(compact);
		}

		this.statusBarItem.setText(parts.join(' | ') || '✍️ Write All Time');
	}

	/**
	 * Setup listener for editor changes to track writing
	 */
	private setupEditorChangeListener(): void {
		let lastContent = '';
		let lastFile: TFile | null = null;

		// Track editor changes
		this.registerEvent(
			this.app.workspace.on('editor-change', (editor: Editor, view: MarkdownView) => {
				const file = view.file;
				if (!file) return;

				const newContent = editor.getValue();
				
				// Calculate word count difference
				if (file === lastFile && lastContent) {
					const oldWordCount = countWords(lastContent);
					const newWordCount = countWords(newContent);
					const diff = newWordCount - oldWordCount;

					if (diff > 0) {
						// User added words
						this.handleWritingActivity(diff, file.path);
					}
				}

				lastContent = newContent;
				lastFile = file;
			})
		);

		// Track file modifications
		this.registerEvent(
			this.app.vault.on('modify', (file: TFile) => {
				if (file.extension === 'md') {
					// File was saved, good time to update
					this.savePluginData();
					this.updateStatusBar();
				}
			})
		);
	}

	/**
	 * Handle writing activity (words added)
	 */
	private async handleWritingActivity(wordCount: number, filePath: string): Promise<void> {
		// Update daily word goal
		this.dailyWordGoal?.updateWordCount(wordCount);

		// Record for streak tracker
		this.streakTracker?.recordWrite(wordCount, filePath);

		// Water plants in garden
		this.writingGarden?.waterPlants();

		// Try to plant new seed if threshold met
		const planted = this.writingGarden?.plantSeed(wordCount);
		if (planted) {
			new Notice('🌱 Kamu menanam benih baru di tamanmu!', 3000);
		}

		// Save data periodically
		await this.savePluginData();

		// Update UI
		this.updateStatusBar();
	}

	/**
	 * Load plugin settings
	 */
	async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	/**
	 * Save plugin settings
	 */
	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	/**
	 * Load plugin data
	 */
	async loadPluginData(): Promise<void> {
		const savedData = await this.loadData();
		this.data = Object.assign({}, DEFAULT_PLUGIN_DATA, savedData?.pluginData || {});
	}

	/**
	 * Save plugin data
	 */
	async savePluginData(): Promise<void> {
		const allData = await this.loadData() || {};
		allData.pluginData = this.data;
		await this.saveData(allData);
	}
}
