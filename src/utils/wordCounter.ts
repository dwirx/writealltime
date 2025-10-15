/**
 * Word counting utilities
 */

export function countWords(text: string): number {
	if (!text || text.trim().length === 0) {
		return 0;
	}

	// Remove markdown formatting
	const cleanText = text
		.replace(/```[\s\S]*?```/g, '') // Code blocks
		.replace(/`[^`]*`/g, '') // Inline code
		.replace(/!\[.*?\]\(.*?\)/g, '') // Images
		.replace(/\[.*?\]\(.*?\)/g, '') // Links (keep text)
		.replace(/[#*_~]/g, '') // Formatting characters
		.replace(/^\s*[-*+]\s/gm, '') // List markers
		.replace(/^\s*\d+\.\s/gm, ''); // Numbered lists

	// Count words (split by whitespace and filter empty strings)
	const words = cleanText
		.trim()
		.split(/\s+/)
		.filter(word => word.length > 0);

	return words.length;
}

export function getWordCountFromFile(content: string): number {
	// Remove frontmatter
	const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/m, '');
	return countWords(withoutFrontmatter);
}

export function formatWordCount(count: number): string {
	if (count >= 1000) {
		return `${(count / 1000).toFixed(1)}k`;
	}
	return count.toString();
}
