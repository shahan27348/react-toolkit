/**
 * Copies text using the Clipboard API when available, otherwise falls back to
 * a hidden textarea + `document.execCommand('copy')`.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
  const clipboard = globalThis.navigator?.clipboard;
  if (clipboard && typeof clipboard.writeText === 'function') {
    try {
      await clipboard.writeText(text);
      return;
    } catch {
      // Fall through to legacy path when the Clipboard API rejects.
    }
  }

  fallbackCopy(text);
}

function fallbackCopy(text: string): void {
  if (typeof document === 'undefined') {
    throw new Error('Clipboard is not available in this environment.');
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.width = '1px';
  textarea.style.height = '1px';
  textarea.style.padding = '0';
  textarea.style.border = 'none';
  textarea.style.outline = 'none';
  textarea.style.boxShadow = 'none';
  textarea.style.background = 'transparent';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let successful = false;
  try {
    successful = document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }

  if (!successful) {
    throw new Error('Failed to copy text using fallback method.');
  }
}
