/**
 * Copy text to the clipboard. If the Clipboard API is unavailable or refused,
 * select the given element's contents instead so the user can copy by hand.
 * Returns true when the text reached the clipboard.
 */
export async function copyText(text: string, fallback?: Element): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		if (fallback) {
			const range = document.createRange();
			range.selectNodeContents(fallback);
			const selection = window.getSelection();
			selection?.removeAllRanges();
			selection?.addRange(range);
		}
		return false;
	}
}
