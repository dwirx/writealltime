/**
 * AI Writing Assistant Service
 * Supports Poe API and Together AI with streaming
 */

import { Notice, requestUrl } from 'obsidian';
import { WriteAllTimeSettings } from '../types/settings';

export interface AIMessage {
	role: 'system' | 'user' | 'assistant';
	content: string;
}

export interface AIResponse {
	success: boolean;
	content: string;
	error?: string;
}

export type StreamCallback = (chunk: string, done: boolean) => void;

export class AIService {
	constructor(private settings: WriteAllTimeSettings) {}

	/**
	 * Get API endpoint based on provider
	 */
	private getEndpoint(): string {
		return this.settings.aiProvider === 'poe'
			? 'https://api.poe.com/v1/chat/completions'
			: 'https://api.together.xyz/v1/chat/completions';
	}

	/**
	 * Get API key based on provider
	 */
	private getApiKey(): string {
		return this.settings.aiProvider === 'poe'
			? this.settings.aiPoeApiKey
			: this.settings.aiTogetherApiKey;
	}

	/**
	 * Send message to AI with optional streaming
	 */
	async sendMessage(
		messages: AIMessage[],
		onStream?: StreamCallback
	): Promise<AIResponse> {
		if (!this.settings.aiEnabled) {
			return {
				success: false,
				content: '',
				error: 'AI Assistant tidak diaktifkan'
			};
		}

		const apiKey = this.getApiKey();
		if (!apiKey) {
			return {
				success: false,
				content: '',
				error: `API Key ${this.settings.aiProvider} belum diatur. Silakan atur di Settings`
			};
		}

		// Use streaming if enabled and callback provided
		if (this.settings.aiStreamEnabled && onStream) {
			return this.sendStreamingMessage(messages, onStream);
		}

		// Non-streaming request
		try {
			const response = await requestUrl({
				url: this.getEndpoint(),
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${apiKey}`
				},
				body: JSON.stringify({
					model: this.settings.aiModel,
					messages: messages,
					temperature: this.settings.aiTemperature,
					max_tokens: this.settings.aiMaxTokens,
					stream: false
				})
			});

			if (response.status !== 200) {
				throw new Error(`API Error: ${response.status}`);
			}

			const data = response.json;
			const content = data.choices?.[0]?.message?.content || '';

			return {
				success: true,
				content: content
			};

		} catch (error) {
			console.error('AI Service Error:', error);
			return {
				success: false,
				content: '',
				error: error.message || 'Terjadi kesalahan saat menghubungi AI'
			};
		}
	}

	/**
	 * Send streaming message using fetch API
	 */
	private async sendStreamingMessage(
		messages: AIMessage[],
		onStream: StreamCallback
	): Promise<AIResponse> {
		const apiKey = this.getApiKey();
		let fullContent = '';

		try {
			const response = await fetch(this.getEndpoint(), {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${apiKey}`
				},
				body: JSON.stringify({
					model: this.settings.aiModel,
					messages: messages,
					temperature: this.settings.aiTemperature,
					max_tokens: this.settings.aiMaxTokens,
					stream: true
				})
			});

			if (!response.ok) {
				throw new Error(`API Error: ${response.status}`);
			}

			const reader = response.body?.getReader();
			if (!reader) {
				throw new Error('Stream reader not available');
			}

			const decoder = new TextDecoder();
			let buffer = '';

			while (true) {
				const { done, value } = await reader.read();
				
				if (done) {
					onStream('', true);
					break;
				}

				buffer += decoder.decode(value, { stream: true });
				const lines = buffer.split('\n');
				buffer = lines.pop() || '';

				for (const line of lines) {
					if (line.startsWith('data: ')) {
						const data = line.slice(6);
						if (data === '[DONE]') continue;

						try {
							const parsed = JSON.parse(data);
							const content = parsed.choices?.[0]?.delta?.content || '';
							if (content) {
								fullContent += content;
								onStream(content, false);
							}
						} catch (e) {
							// Skip invalid JSON
						}
					}
				}
			}

			return {
				success: true,
				content: fullContent
			};

		} catch (error) {
			console.error('AI Streaming Error:', error);
			return {
				success: false,
				content: fullContent,
				error: error.message || 'Terjadi kesalahan saat streaming'
			};
		}
	}

	/**
	 * Helper: Improve text
	 */
	async improveText(text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten menulis yang membantu memperbaiki dan meningkatkan kualitas teks. Berikan saran yang konstruktif dan versi yang lebih baik dari teks yang diberikan.'
			},
			{
				role: 'user',
				content: `Tolong perbaiki dan tingkatkan teks berikut:\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Helper: Continue writing
	 */
	async continueWriting(text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten menulis kreatif. Lanjutkan teks yang diberikan dengan gaya yang konsisten dan alur yang natural.'
			},
			{
				role: 'user',
				content: `Lanjutkan teks berikut:\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Helper: Summarize text
	 */
	async summarizeText(text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten yang pandai merangkum teks. Buat ringkasan yang jelas dan padat dari teks yang diberikan.'
			},
			{
				role: 'user',
				content: `Rangkum teks berikut:\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Helper: Brainstorm ideas
	 */
	async brainstormIdeas(topic: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten kreatif yang membantu brainstorming ide-ide menulis. Berikan ide-ide yang menarik dan beragam.'
			},
			{
				role: 'user',
				content: `Berikan ide-ide untuk topik: ${topic}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Helper: Expand text
	 */
	async expandText(text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten menulis yang membantu mengembangkan teks menjadi lebih detail dan lengkap.'
			},
			{
				role: 'user',
				content: `Kembangkan teks berikut menjadi lebih detail:\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Helper: Fix grammar
	 */
	async fixGrammar(text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah editor yang ahli dalam tata bahasa. Perbaiki kesalahan tata bahasa dan ejaan dalam teks.'
			},
			{
				role: 'user',
				content: `Perbaiki tata bahasa dan ejaan:\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Custom prompt
	 */
	async customPrompt(prompt: string, text: string, onStream?: StreamCallback): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'user',
				content: `${prompt}\n\n${text}`
			}
		];

		return this.sendMessage(messages, onStream);
	}

	/**
	 * Generate morning writing prompt
	 */
	async generateMorningPrompt(): Promise<AIResponse> {
		const messages: AIMessage[] = [
			{
				role: 'system',
				content: 'Kamu adalah asisten motivasi menulis. Buat pertanyaan reflektif yang menarik untuk morning journal dalam bahasa Indonesia. Buat 1 pertanyaan saja yang mendalam dan memotivasi.'
			},
			{
				role: 'user',
				content: 'Buatkan satu pertanyaan morning journal yang reflektif dan memotivasi untuk hari ini.'
			}
		];

		return this.sendMessage(messages);
	}

	/**
	 * Generate inspirational writing quote from famous person
	 */
	async generateQuote(): Promise<AIResponse> {
		const categoryMap = {
			'writers': 'penulis terkenal seperti Stephen King, J.K. Rowling, Ernest Hemingway, Virginia Woolf, Pramoedya Ananta Toer, Tere Liye',
			'philosophers': 'filsuf terkenal seperti Socrates, Plato, Friedrich Nietzsche, Confucius, Lao Tzu, Albert Camus',
			'leaders': 'pemimpin dunia seperti Nelson Mandela, Winston Churchill, Mahatma Gandhi, Abraham Lincoln, Soekarno',
			'artists': 'seniman dan kreator seperti Pablo Picasso, Leonardo da Vinci, Vincent van Gogh, Frida Kahlo, Maya Angelou',
			'scientists': 'ilmuwan terkenal seperti Albert Einstein, Marie Curie, Carl Sagan, Stephen Hawking, Richard Feynman',
			'mixed': 'tokoh terkenal dari berbagai bidang (penulis, filsuf, pemimpin, seniman, atau ilmuwan)'
		};

		const category = this.settings.aiQuoteCategory || 'writers';
		const categoryDescription = categoryMap[category];

		const messages: AIMessage[] = [
			{
				role: 'system',
				content: `Kamu adalah kurator quote inspiratif. Buatkan quote motivasi tentang menulis, kreativitas, atau proses kreatif dari ${categoryDescription}. 

PENTING:
1. Quote harus benar-benar dari tokoh yang disebutkan (bisa quote asli atau parafrasa yang sesuai dengan filosofi mereka)
2. Quote harus dalam bahasa Indonesia atau Inggris (pilih yang paling cocok)
3. Quote harus bermakna, mendalam, dan menginspirasi tentang menulis atau kreativitas
4. Format HARUS PERSIS: "Isi quote di sini" - Nama Lengkap Tokoh

Contoh format yang BENAR:
"Tulislah dengan jujur, maka kamu akan menulis dengan baik." - Ernest Hemingway
"Imajinasi lebih penting daripada pengetahuan." - Albert Einstein`
			},
			{
				role: 'user',
				content: 'Buatkan satu quote inspiratif tentang menulis atau kreativitas dari tokoh terkenal. Pastikan formatnya: "Quote" - Nama Tokoh'
			}
		];

		return this.sendMessage(messages);
	}
}
