/**
 * Inspirational quotes about writing
 */

export const WRITING_QUOTES = [
	{
		text: "You can't wait for inspiration. You have to go after it with a club.",
		author: "Jack London"
	},
	{
		text: "Start writing, no matter what. The water does not flow until the faucet is turned on.",
		author: "Louis L'Amour"
	},
	{
		text: "There is no greater agony than bearing an untold story inside you.",
		author: "Maya Angelou"
	},
	{
		text: "If there's a book that you want to read, but it hasn't been written yet, then you must write it.",
		author: "Toni Morrison"
	},
	{
		text: "You don't start out writing good stuff. You start out writing crap and thinking it's good stuff, and then gradually you get better at it.",
		author: "Octavia E. Butler"
	},
	{
		text: "The first draft is just you telling yourself the story.",
		author: "Terry Pratchett"
	},
	{
		text: "Writing is an exploration. You start from nothing and learn as you go.",
		author: "E.L. Doctorow"
	},
	{
		text: "Don't tell me the moon is shining; show me the glint of light on broken glass.",
		author: "Anton Chekhov"
	},
	{
		text: "One day I will find the right words, and they will be simple.",
		author: "Jack Kerouac"
	},
	{
		text: "Write what should not be forgotten.",
		author: "Isabel Allende"
	},
	{
		text: "The secret of getting ahead is getting started.",
		author: "Mark Twain"
	},
	{
		text: "You can always edit a bad page. You can't edit a blank page.",
		author: "Jodi Picoult"
	},
	{
		text: "If you want to be a writer, you must do two things above all others: read a lot and write a lot.",
		author: "Stephen King"
	},
	{
		text: "There is no real ending. It's just the place where you stop the story.",
		author: "Frank Herbert"
	},
	{
		text: "The scariest moment is always just before you start.",
		author: "Stephen King"
	}
];

export function getRandomQuote() {
	return WRITING_QUOTES[Math.floor(Math.random() * WRITING_QUOTES.length)];
}
