/**
 * Count whitespace-separated words in a string.
 */
export const countWords = (text) => {
  if (typeof text !== 'string') return 0;
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
};

/**
 * Clamp text to at most `maxWords` words, preserving trailing whitespace
 * when the word count is strictly below the limit.
 */
export const enforceWordLimit = (text, maxWords) => {
  if (typeof text !== 'string') return '';
  if (countWords(text) <= maxWords) return text;

  let count = 0;
  let inWord = false;
  let cutIndex = text.length;

  for (let i = 0; i < text.length; i++) {
    const isSpace = /\s/.test(text[i]);
    if (!isSpace && !inWord) {
      count++;
      if (count > maxWords) {
        cutIndex = i;
        break;
      }
      inWord = true;
    } else if (isSpace) {
      inWord = false;
    }
  }

  return text.slice(0, cutIndex).trimEnd();
};
