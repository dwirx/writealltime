/**
 * Settings Tab for Write All Time Plugin
 */

import { App, PluginSettingTab, Setting } from 'obsidian';
import WriteAllTimePlugin from '../../main';

export class WriteAllTimeSettingTab extends PluginSettingTab {
	plugin: WriteAllTimePlugin;

	constructor(app: App, plugin: WriteAllTimePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		containerEl.createEl('h1', { text: '✍️ Write All Time Settings' });

		// Write Streak Tracker Section
		this.addStreakSection(containerEl);

		// Morning Writing Prompt Section
		this.addMorningPromptSection(containerEl);

		// Daily Word Goal Section
		this.addWordGoalSection(containerEl);

		// Quote to Write Section
		this.addQuoteSection(containerEl);

		// Writing Garden Section
		this.addGardenSection(containerEl);

		// AI Writing Assistant Section
		this.addAISection(containerEl);
	}

	private addStreakSection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '🔥 Write Streak Tracker' });
		containerEl.createEl('p', { 
			text: 'Track your daily writing habit and maintain your streak.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable Streak Tracker')
			.setDesc('Track writing streaks and show badges')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.streakEnabled)
				.onChange(async (value) => {
					this.plugin.settings.streakEnabled = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Minimum Words for Streak')
			.setDesc('Minimum words required to count towards daily streak')
			.addText(text => text
				.setPlaceholder('200')
				.setValue(String(this.plugin.settings.streakMinWords))
				.onChange(async (value) => {
					const num = parseInt(value);
					if (!isNaN(num) && num > 0) {
						this.plugin.settings.streakMinWords = num;
						await this.plugin.saveSettings();
					}
				}));

		new Setting(containerEl)
			.setName('Show in Status Bar')
			.setDesc('Display streak counter in status bar')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showStreakInStatusBar)
				.onChange(async (value) => {
					this.plugin.settings.showStreakInStatusBar = value;
					await this.plugin.saveSettings();
					this.plugin.updateStatusBar();
				}));
	}

	private addMorningPromptSection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '⏰ Morning Writing Prompt' });
		containerEl.createEl('p', { 
			text: 'Get daily writing prompts to start your day.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable Morning Prompts')
			.setDesc('Automatically create morning writing prompts')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.morningPromptEnabled)
				.onChange(async (value) => {
					this.plugin.settings.morningPromptEnabled = value;
					await this.plugin.saveSettings();
					if (value) {
						this.plugin.morningPrompt?.startScheduler();
					} else {
						this.plugin.morningPrompt?.stopScheduler();
					}
				}));

		new Setting(containerEl)
			.setName('Prompt Time')
			.setDesc('Time to create daily prompt (HH:MM format, e.g., 07:00)')
			.addText(text => text
				.setPlaceholder('07:00')
				.setValue(this.plugin.settings.morningPromptTime)
				.onChange(async (value) => {
					if (/^\d{2}:\d{2}$/.test(value)) {
						this.plugin.settings.morningPromptTime = value;
						await this.plugin.saveSettings();
						this.plugin.morningPrompt?.stopScheduler();
						this.plugin.morningPrompt?.startScheduler();
					}
				}));

		new Setting(containerEl)
			.setName('Prompt Folder')
			.setDesc('Folder where morning prompts will be created')
			.addText(text => text
				.setPlaceholder('Morning Writes')
				.setValue(this.plugin.settings.morningPromptFolder)
				.onChange(async (value) => {
					this.plugin.settings.morningPromptFolder = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Create Prompt Now')
			.setDesc('Manually create today\'s morning prompt')
			.addButton(button => button
				.setButtonText('Create Prompt')
				.setCta()
				.onClick(async () => {
					await this.plugin.morningPrompt?.createPromptNow();
				}));
	}

	private addWordGoalSection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '🎯 Daily Word Goal' });
		containerEl.createEl('p', { 
			text: 'Set and track your daily writing word count goal.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable Word Goal')
			.setDesc('Track daily word count with progress bar')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.wordGoalEnabled)
				.onChange(async (value) => {
					this.plugin.settings.wordGoalEnabled = value;
					await this.plugin.saveSettings();
					if (value) {
						this.plugin.dailyWordGoal?.initialize();
					} else {
						this.plugin.dailyWordGoal?.cleanup();
					}
				}));

		new Setting(containerEl)
			.setName('Daily Word Target')
			.setDesc('Target number of words to write each day')
			.addText(text => text
				.setPlaceholder('500')
				.setValue(String(this.plugin.settings.dailyWordTarget))
				.onChange(async (value) => {
					const num = parseInt(value);
					if (!isNaN(num) && num > 0) {
						this.plugin.settings.dailyWordTarget = num;
						await this.plugin.saveSettings();
					}
				}));

		new Setting(containerEl)
			.setName('Show Progress Bar')
			.setDesc('Display progress bar in status bar')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showProgressBar)
				.onChange(async (value) => {
					this.plugin.settings.showProgressBar = value;
					await this.plugin.saveSettings();
					if (value) {
						this.plugin.dailyWordGoal?.initialize();
					} else {
						this.plugin.dailyWordGoal?.cleanup();
					}
				}));

		new Setting(containerEl)
			.setName('Goal Achievement Notification')
			.setDesc('Show notification when daily goal is reached')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showNotificationOnComplete)
				.onChange(async (value) => {
					this.plugin.settings.showNotificationOnComplete = value;
					await this.plugin.saveSettings();
				}));
	}

	private addQuoteSection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '💬 Quote to Write' });
		containerEl.createEl('p', { 
			text: 'Get inspired with daily writing quotes.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable Quotes')
			.setDesc('Show inspirational quotes')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.quoteEnabled)
				.onChange(async (value) => {
					this.plugin.settings.quoteEnabled = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Show on Startup')
			.setDesc('Show quote modal when Obsidian starts')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showQuoteOnStartup)
				.onChange(async (value) => {
					this.plugin.settings.showQuoteOnStartup = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Reflection Folder')
			.setDesc('Folder where reflection notes will be created')
			.addText(text => text
				.setPlaceholder('Reflections')
				.setValue(this.plugin.settings.quoteFolder)
				.onChange(async (value) => {
					this.plugin.settings.quoteFolder = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Show Quote Now')
			.setDesc('Manually show a quote and create reflection')
			.addButton(button => button
				.setButtonText('Show Quote')
				.setCta()
				.onClick(() => {
					this.plugin.quoteToWrite?.showQuoteModal();
				}));
	}

	private addGardenSection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '🌳 Writing Garden' });
		containerEl.createEl('p', { 
			text: 'Grow a virtual garden by writing consistently.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable Writing Garden')
			.setDesc('Gamify your writing with a virtual garden')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.gardenEnabled)
				.onChange(async (value) => {
					this.plugin.settings.gardenEnabled = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Words to Plant Seed')
			.setDesc('Minimum words required to plant a new seed')
			.addText(text => text
				.setPlaceholder('200')
				.setValue(String(this.plugin.settings.gardenMinWords))
				.onChange(async (value) => {
					const num = parseInt(value);
					if (!isNaN(num) && num > 0) {
						this.plugin.settings.gardenMinWords = num;
						await this.plugin.saveSettings();
					}
				}));

		new Setting(containerEl)
			.setName('Days Before Wilting')
			.setDesc('Number of days without writing before plants wilt')
			.addText(text => text
				.setPlaceholder('3')
				.setValue(String(this.plugin.settings.gardenDecayDays))
				.onChange(async (value) => {
					const num = parseInt(value);
					if (!isNaN(num) && num > 0) {
						this.plugin.settings.gardenDecayDays = num;
						await this.plugin.saveSettings();
					}
				}));

		new Setting(containerEl)
			.setName('Show Garden View')
			.setDesc('Display garden in sidebar')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showGardenInSidebar)
				.onChange(async (value) => {
					this.plugin.settings.showGardenInSidebar = value;
					await this.plugin.saveSettings();
				}));
	}

	private addAISection(containerEl: HTMLElement): void {
		containerEl.createEl('h2', { text: '🤖 AI Writing Assistant' });
		containerEl.createEl('p', { 
			text: 'Gunakan AI untuk membantu menulis, brainstorm ide, dan perbaiki teks. Mendukung Poe API dan Together AI.',
			cls: 'setting-item-description'
		});

		new Setting(containerEl)
			.setName('Enable AI Assistant')
			.setDesc('Aktifkan fitur AI writing assistant')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.aiEnabled)
				.onChange(async (value) => {
					this.plugin.settings.aiEnabled = value;
					await this.plugin.saveSettings();
					this.plugin.setupRibbonIcon();
				}));

		new Setting(containerEl)
			.setName('Show in Ribbon')
			.setDesc('Tampilkan icon AI di sidebar kiri untuk akses cepat')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.aiShowInRibbon)
				.onChange(async (value) => {
					this.plugin.settings.aiShowInRibbon = value;
					await this.plugin.saveSettings();
					this.plugin.setupRibbonIcon();
				}));

		new Setting(containerEl)
			.setName('AI Provider')
			.setDesc('Pilih provider AI yang ingin digunakan')
			.addDropdown(dropdown => dropdown
				.addOption('together', 'Together AI (Recommended)')
				.addOption('poe', 'Poe API')
				.setValue(this.plugin.settings.aiProvider)
				.onChange(async (value: 'poe' | 'together') => {
					this.plugin.settings.aiProvider = value;
					// Update model default berdasarkan provider
					if (value === 'together') {
						this.plugin.settings.aiModel = 'openai/gpt-oss-20b';
					} else {
						this.plugin.settings.aiModel = 'GPT-5-mini';
					}
					await this.plugin.saveSettings();
					this.display(); // Refresh display
				}));

		// Show API key field based on selected provider
		if (this.plugin.settings.aiProvider === 'together') {
			new Setting(containerEl)
				.setName('Together AI API Key')
				.setDesc('API Key dari together.ai (dapatkan di together.ai)')
				.addText(text => {
					text.inputEl.type = 'password';
					text
						.setPlaceholder('Enter Together AI API key...')
						.setValue(this.plugin.settings.aiTogetherApiKey)
						.onChange(async (value) => {
							this.plugin.settings.aiTogetherApiKey = value;
							await this.plugin.saveSettings();
						});
				});
		} else {
			new Setting(containerEl)
				.setName('Poe API Key')
				.setDesc('API Key dari poe.com (dapatkan di poe.com/api_key)')
				.addText(text => {
					text.inputEl.type = 'password';
					text
						.setPlaceholder('sk-...')
						.setValue(this.plugin.settings.aiPoeApiKey)
						.onChange(async (value) => {
							this.plugin.settings.aiPoeApiKey = value;
							await this.plugin.saveSettings();
						});
				});
		}

		new Setting(containerEl)
			.setName('AI Model')
			.setDesc(this.plugin.settings.aiProvider === 'together' 
				? 'Model Together AI (default: openai/gpt-oss-20b)' 
				: 'Model Poe AI (default: GPT-5-mini)')
			.addText(text => text
				.setPlaceholder(this.plugin.settings.aiProvider === 'together' ? 'openai/gpt-oss-20b' : 'GPT-5-mini')
				.setValue(this.plugin.settings.aiModel)
				.onChange(async (value) => {
					this.plugin.settings.aiModel = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Temperature')
			.setDesc('Kreativitas AI (0.0 = fokus, 1.0 = kreatif)')
			.addSlider(slider => slider
				.setLimits(0, 1, 0.1)
				.setValue(this.plugin.settings.aiTemperature)
				.setDynamicTooltip()
				.onChange(async (value) => {
					this.plugin.settings.aiTemperature = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Max Tokens')
			.setDesc('Panjang maksimal response AI')
			.addText(text => text
				.setPlaceholder('2000')
				.setValue(String(this.plugin.settings.aiMaxTokens))
				.onChange(async (value) => {
					const num = parseInt(value);
					if (!isNaN(num) && num > 0) {
						this.plugin.settings.aiMaxTokens = num;
						await this.plugin.saveSettings();
					}
				}));

		new Setting(containerEl)
			.setName('Enable Streaming')
			.setDesc('Stream response secara real-time (lebih responsif)')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.aiStreamEnabled)
				.onChange(async (value) => {
					this.plugin.settings.aiStreamEnabled = value;
					await this.plugin.saveSettings();
				}));

		// AI Feature Integrations
		containerEl.createEl('h3', { text: 'Integrasi Fitur AI', cls: 'setting-item-heading' });

		new Setting(containerEl)
			.setName('AI-Generated Morning Prompts')
			.setDesc('Gunakan AI untuk generate pertanyaan morning journal')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.aiGeneratePrompts)
				.onChange(async (value) => {
					this.plugin.settings.aiGeneratePrompts = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('AI-Generated Quotes')
			.setDesc('Gunakan AI untuk generate quote inspirasional dari tokoh terkenal')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.aiGenerateQuotes)
				.onChange(async (value) => {
					this.plugin.settings.aiGenerateQuotes = value;
					await this.plugin.saveSettings();
					// Refresh display to show/hide category dropdown
					this.display();
				}));

		// Quote Category Setting (only show if AI quotes enabled)
		if (this.plugin.settings.aiGenerateQuotes) {
			new Setting(containerEl)
				.setName('Quote Category')
				.setDesc('Pilih kategori tokoh terkenal untuk generate quote')
				.addDropdown(dropdown => dropdown
					.addOption('writers', '✍️ Penulis (Stephen King, J.K. Rowling, dll)')
					.addOption('philosophers', '🧠 Filsuf (Socrates, Nietzsche, dll)')
					.addOption('leaders', '👑 Pemimpin (Mandela, Churchill, Soekarno, dll)')
					.addOption('artists', '🎨 Seniman (Picasso, Van Gogh, dll)')
					.addOption('scientists', '🔬 Ilmuwan (Einstein, Curie, dll)')
					.addOption('mixed', '🌟 Campur (Random dari semua kategori)')
					.setValue(this.plugin.settings.aiQuoteCategory)
					.onChange(async (value: 'writers' | 'philosophers' | 'leaders' | 'artists' | 'scientists' | 'mixed') => {
						this.plugin.settings.aiQuoteCategory = value;
						await this.plugin.saveSettings();
					}));
		}

		new Setting(containerEl)
			.setName('Test Connection')
			.setDesc('Test koneksi dengan AI API')
			.addButton(button => button
				.setButtonText('Test API')
				.setCta()
				.onClick(async () => {
					if (!this.plugin.aiService) {
						button.setButtonText('AI tidak aktif');
						setTimeout(() => button.setButtonText('Test API'), 2000);
						return;
					}

					button.setButtonText('Testing...');
					button.setDisabled(true);
					
					try {
						const testMessages = [{ role: 'user' as const, content: 'Hello' }];
						const response = await this.plugin.aiService.sendMessage(testMessages);
						button.setButtonText('✓ Berhasil!');
						setTimeout(() => {
							button.setButtonText('Test API');
							button.setDisabled(false);
						}, 2000);
					} catch (error) {
						button.setButtonText('✗ Gagal');
						setTimeout(() => {
							button.setButtonText('Test API');
							button.setDisabled(false);
						}, 2000);
					}
				}));

		// Info section
		containerEl.createEl('h3', { text: 'Informasi Provider', cls: 'setting-item-heading' });

		if (this.plugin.settings.aiProvider === 'together') {
			const togetherInfoEl = containerEl.createDiv({ cls: 'setting-item-description' });
			togetherInfoEl.createEl('strong', { text: '🚀 Together AI - Cara mendapatkan API Key:' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '1. Kunjungi ' });
			togetherInfoEl.createEl('a', { 
				text: 'together.ai',
				href: 'https://together.ai',
				attr: { target: '_blank' }
			});
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '2. Sign up dan dapatkan free credit' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '3. Generate API key di Settings' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createEl('br');
			togetherInfoEl.createEl('strong', { text: 'Model Together AI yang tersedia:' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '• openai/gpt-oss-20b (default, fast & free) ⭐' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '• meta-llama/Llama-3-70b-chat-hf' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '• mistralai/Mixtral-8x7B-Instruct-v0.1' });
			togetherInfoEl.createEl('br');
			togetherInfoEl.createSpan({ text: '• Qwen/Qwen2-72B-Instruct' });
		} else {
			const poeInfoEl = containerEl.createDiv({ cls: 'setting-item-description' });
			poeInfoEl.createEl('strong', { text: '🤖 Poe API - Cara mendapatkan API Key:' });
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '1. Kunjungi ' });
			poeInfoEl.createEl('a', { 
				text: 'poe.com/api_key',
				href: 'https://poe.com/api_key',
				attr: { target: '_blank' }
			});
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '2. Login dan generate API key' });
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '3. Copy dan paste di settings' });
			poeInfoEl.createEl('br');
			poeInfoEl.createEl('br');
			poeInfoEl.createEl('strong', { text: 'Model Poe yang tersedia:' });
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '• GPT-5-mini (default) ⭐' });
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '• GPT-4o-Mini, GPT-4o' });
			poeInfoEl.createEl('br');
			poeInfoEl.createSpan({ text: '• Claude-3.5-Sonnet, Claude-3-Opus' });
		}
	}
}


