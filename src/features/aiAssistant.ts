/**
 * AI Writing Assistant Modal
 * Interactive UI for AI assistance
 */

import { App, Modal, Notice, TextAreaComponent, ButtonComponent, MarkdownView } from 'obsidian';
import { AIService, AIResponse } from './aiService';
import { WriteAllTimeSettings } from '../types/settings';

export class AIAssistantModal extends Modal {
	private aiService: AIService;
	private settings: WriteAllTimeSettings;
	private inputTextArea: TextAreaComponent;
	private outputTextArea: TextAreaComponent;
	private isProcessing: boolean = false;

	constructor(app: App, settings: WriteAllTimeSettings, initialText: string = '') {
		super(app);
		this.settings = settings;
		this.aiService = new AIService(settings);
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('ai-assistant-modal');

		// Header with title and model info
		const header = contentEl.createEl('div', {
			cls: 'ai-modal-header'
		});

		header.createEl('h2', {
			text: '🤖 AI Writing Assistant',
			cls: 'ai-modal-title'
		});

		const headerInfo = header.createEl('div', {
			cls: 'ai-header-info'
		});

		const providerBadge = headerInfo.createEl('span', {
			cls: 'ai-provider-badge'
		});
		providerBadge.setText(this.settings.aiProvider === 'together' ? '⚡ Together AI' : '🤖 Poe AI');

		const modelBadge = headerInfo.createEl('span', {
			text: this.settings.aiModel,
			cls: 'ai-model-badge'
		});

		if (this.settings.aiStreamEnabled) {
			headerInfo.createEl('span', {
				text: '📡 Streaming',
				cls: 'ai-stream-badge'
			});
		}

		// Main content container
		const mainContent = contentEl.createEl('div', {
			cls: 'ai-main-content'
		});

		// Input section
		const inputSection = mainContent.createEl('div', {
			cls: 'ai-input-section'
		});

		const inputHeader = inputSection.createEl('div', {
			cls: 'ai-section-header'
		});

		inputHeader.createEl('label', {
			text: '📝 Input',
			cls: 'ai-label'
		});

		inputHeader.createEl('span', {
			text: 'Masukkan teks yang ingin diproses',
			cls: 'ai-label-hint'
		});

		this.inputTextArea = new TextAreaComponent(inputSection);
		this.inputTextArea.inputEl.addClass('ai-textarea', 'ai-input');
		this.inputTextArea.setPlaceholder('Ketik atau paste teks Anda di sini...\n\nContoh:\n- Teks yang ingin diperbaiki\n- Outline yang ingin dikembangkan\n- Topik untuk brainstorming');
		this.inputTextArea.inputEl.rows = 4;

		// Action buttons
		const actionsContainer = mainContent.createEl('div', {
			cls: 'ai-actions-container'
		});

		const actionsHeader = actionsContainer.createEl('div', {
			cls: 'ai-section-header'
		});

		actionsHeader.createEl('h3', {
			text: '✨ Quick Actions',
			cls: 'ai-actions-title'
		});

		actionsHeader.createEl('span', {
			text: 'Pilih aksi atau buat custom prompt',
			cls: 'ai-label-hint'
		});

		const buttonGrid = actionsContainer.createEl('div', {
			cls: 'ai-button-grid'
		});

		// Action buttons dengan icon yang lebih baik
		this.createActionButton(buttonGrid, '✍️', 'Perbaiki', 'Perbaiki grammar, struktur, dan tingkatkan kualitas teks', 
			() => this.handleAction('improve'));
		
		this.createActionButton(buttonGrid, '➡️', 'Lanjutkan', 'Lanjutkan menulis dari teks yang ada', 
			() => this.handleAction('continue'));
		
		this.createActionButton(buttonGrid, '📋', 'Ringkas', 'Buat ringkasan singkat dan padat', 
			() => this.handleAction('summarize'));
		
		this.createActionButton(buttonGrid, '💡', 'Brainstorm', 'Generate ide-ide kreatif', 
			() => this.handleAction('brainstorm'));
		
		this.createActionButton(buttonGrid, '📖', 'Kembangkan', 'Expand dan elaborasi lebih detail', 
			() => this.handleAction('expand'));
		
		this.createActionButton(buttonGrid, '✔️', 'Grammar', 'Fix grammar dan ejaan saja', 
			() => this.handleAction('grammar'));

		// Custom prompt section
		const customSection = actionsContainer.createEl('div', {
			cls: 'ai-custom-section'
		});

		const customHeader = customSection.createEl('div', {
			cls: 'ai-custom-header'
		});

		customHeader.createEl('span', {
			text: '💬',
			cls: 'ai-custom-icon'
		});

		const customPromptInput = customSection.createEl('input', {
			type: 'text',
			cls: 'ai-custom-prompt-input',
			placeholder: 'Custom prompt: Ubah tone jadi formal, Translate ke English, dll...'
		});

		const customButton = new ButtonComponent(customSection);
		customButton.setButtonText('🚀 Kirim');
		customButton.setClass('ai-custom-button');
		customButton.onClick(() => {
			const prompt = customPromptInput.value.trim();
			if (prompt) {
				this.handleCustomPrompt(prompt);
				customPromptInput.value = '';
			} else {
				new Notice('⚠️ Masukkan prompt terlebih dahulu');
			}
		});

		// Output section
		const outputSection = mainContent.createEl('div', {
			cls: 'ai-output-section'
		});

		const outputHeader = outputSection.createEl('div', {
			cls: 'ai-section-header'
		});

		outputHeader.createEl('label', {
			text: '🤖 Output',
			cls: 'ai-label'
		});

		outputHeader.createEl('span', {
			text: this.settings.aiStreamEnabled ? 'Streaming enabled - teks akan muncul real-time' : 'Hasil AI',
			cls: 'ai-label-hint'
		});

		this.outputTextArea = new TextAreaComponent(outputSection);
		this.outputTextArea.inputEl.addClass('ai-textarea', 'ai-output');
		this.outputTextArea.setPlaceholder('Hasil dari AI akan muncul di sini...\n\n' + 
			(this.settings.aiStreamEnabled ? '⚡ Response akan streaming word-by-word' : '💭 Tunggu response dari AI'));
		this.outputTextArea.inputEl.rows = 6;
		this.outputTextArea.inputEl.readOnly = true;

		// Footer with action buttons
		const footer = contentEl.createEl('div', {
			cls: 'ai-modal-footer'
		});

		const copyButton = new ButtonComponent(footer);
		copyButton.setButtonText('📋 Salin');
		copyButton.setTooltip('Salin hasil ke clipboard');
		copyButton.onClick(() => {
			const output = this.outputTextArea.getValue();
			if (output && output.trim()) {
				navigator.clipboard.writeText(output);
				new Notice('✅ Hasil disalin ke clipboard!');
			} else {
				new Notice('⚠️ Tidak ada hasil untuk disalin');
			}
		});

		const insertButton = new ButtonComponent(footer);
		insertButton.setButtonText('➕ Insert ke Editor');
		insertButton.setClass('mod-cta');
		insertButton.setTooltip('Masukkan hasil ke editor dan tutup modal');
		insertButton.onClick(() => {
			const output = this.outputTextArea.getValue();
			if (output && output.trim()) {
				this.insertToEditor(output);
				new Notice('✅ Teks dimasukkan ke editor');
				this.close();
			} else {
				new Notice('⚠️ Tidak ada hasil untuk dimasukkan');
			}
		});

		const closeButton = new ButtonComponent(footer);
		closeButton.setButtonText('✕ Tutup');
		closeButton.onClick(() => this.close());
	}

	/**
	 * Create action button with icon and label
	 */
	private createActionButton(
		container: HTMLElement,
		icon: string,
		label: string,
		tooltip: string,
		onClick: () => void
	): void {
		const buttonWrapper = container.createEl('div', {
			cls: 'ai-action-button-wrapper'
		});

		const button = new ButtonComponent(buttonWrapper);
		button.setButtonText(`${icon} ${label}`);
		button.setTooltip(tooltip);
		button.onClick(onClick);
		button.buttonEl.addClass('ai-action-button');
	}

	/**
	 * Handle AI action
	 */
	private async handleAction(action: string): Promise<void> {
		const inputText = this.inputTextArea.getValue().trim();

		if (!inputText && action !== 'brainstorm') {
			new Notice('⚠️ Masukkan teks terlebih dahulu');
			return;
		}

		if (this.isProcessing) {
			new Notice('⏳ Sedang memproses request sebelumnya...');
			return;
		}

		this.isProcessing = true;
		this.outputTextArea.setValue('');

		// Setup streaming callback if enabled
		const streamCallback = this.settings.aiStreamEnabled ? (chunk: string, done: boolean) => {
			if (!done && chunk) {
				const currentText = this.outputTextArea.getValue();
				this.outputTextArea.setValue(currentText + chunk);
			}
		} : undefined;

		let response: AIResponse;

		try {
			switch (action) {
				case 'improve':
					response = await this.aiService.improveText(inputText, streamCallback);
					break;
				case 'continue':
					response = await this.aiService.continueWriting(inputText, streamCallback);
					break;
				case 'summarize':
					response = await this.aiService.summarizeText(inputText, streamCallback);
					break;
				case 'brainstorm':
					const topic = inputText || 'ide menulis umum';
					response = await this.aiService.brainstormIdeas(topic, streamCallback);
					break;
				case 'expand':
					response = await this.aiService.expandText(inputText, streamCallback);
					break;
				case 'grammar':
					response = await this.aiService.fixGrammar(inputText, streamCallback);
					break;
				default:
					response = {
						success: false,
						content: '',
						error: 'Aksi tidak dikenal'
					};
			}

			// If not streaming or failed, update with full content
			if (!this.settings.aiStreamEnabled || !response.success) {
				if (response.success) {
					this.outputTextArea.setValue(response.content);
				} else {
					this.outputTextArea.setValue(`❌ Error: ${response.error}`);
					new Notice(`Error: ${response.error}`);
				}
			}

		} catch (error) {
			this.outputTextArea.setValue(`❌ Error: ${error.message}`);
			new Notice(`Error: ${error.message}`);
		} finally {
			this.isProcessing = false;
		}
	}

	/**
	 * Handle custom prompt
	 */
	private async handleCustomPrompt(prompt: string): Promise<void> {
		const inputText = this.inputTextArea.getValue().trim();

		if (this.isProcessing) {
			new Notice('⏳ Sedang memproses request sebelumnya...');
			return;
		}

		this.isProcessing = true;
		this.outputTextArea.setValue('');

		// Setup streaming callback if enabled
		const streamCallback = this.settings.aiStreamEnabled ? (chunk: string, done: boolean) => {
			if (!done && chunk) {
				const currentText = this.outputTextArea.getValue();
				this.outputTextArea.setValue(currentText + chunk);
			}
		} : undefined;

		try {
			const response = await this.aiService.customPrompt(prompt, inputText, streamCallback);

			// If not streaming or failed, update with full content
			if (!this.settings.aiStreamEnabled || !response.success) {
				if (response.success) {
					this.outputTextArea.setValue(response.content);
				} else {
					this.outputTextArea.setValue(`❌ Error: ${response.error}`);
					new Notice(`Error: ${response.error}`);
				}
			}

		} catch (error) {
			this.outputTextArea.setValue(`❌ Error: ${error.message}`);
			new Notice(`Error: ${error.message}`);
		} finally {
			this.isProcessing = false;
		}
	}

	/**
	 * Insert text to active editor
	 */
	private insertToEditor(text: string): void {
		const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (activeView) {
			activeView.editor.replaceSelection(text);
		}
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
