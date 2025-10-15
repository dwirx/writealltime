/**
 * Date utility functions
 */

export function getTodayISO(): string {
	return new Date().toISOString().split('T')[0];
}

export function formatDate(date: Date): string {
	return date.toISOString().split('T')[0];
}

export function parseDate(dateStr: string): Date {
	return new Date(dateStr);
}

export function isSameDay(date1: string, date2: string): boolean {
	return date1 === date2;
}

export function isYesterday(dateStr: string): boolean {
	const yesterday = new Date();
	yesterday.setDate(yesterday.getDate() - 1);
	return dateStr === formatDate(yesterday);
}

export function daysSince(dateStr: string): number {
	const date = parseDate(dateStr);
	const now = new Date();
	const diff = now.getTime() - date.getTime();
	return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function formatTime(date: Date): string {
	return date.toLocaleTimeString('id-ID', { 
		hour: '2-digit', 
		minute: '2-digit' 
	});
}

export function getFormattedDate(date: Date): string {
	return date.toLocaleDateString('id-ID', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}
