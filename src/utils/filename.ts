/**
 * Filename sanitization, shared by the filename generator and the template
 * helpers.
 *
 * A note's filename can't contain these characters, so Obsidian drops them when
 * creating the file. Anything that has to *match* that filename — a wiki-link
 * target, most importantly — has to drop them too, or it points at a note that
 * can never exist.
 */

/** Characters that are invalid in a filename: / \ : * ? " < > | */
const INVALID_FILENAME_CHARS = /[/\\:*?"<>|]/g;
const LEADING_TRAILING_DOTS = /^\.+|\.+$/g;

/**
 * Strips the characters a filename can't hold, mirroring what Obsidian does when
 * it creates the note.
 *
 * @param value - Raw text (e.g. a film title straight from Letterboxd or TMDB)
 * @returns The text as it will appear in the filename
 */
export function sanitizeFilename(value: string): string {
	return value.replace(INVALID_FILENAME_CHARS, "").trim().replace(LEADING_TRAILING_DOTS, "");
}
