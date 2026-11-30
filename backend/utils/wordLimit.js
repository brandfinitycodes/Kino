/**
 * Count whitespace-separated words in a string.
 */
const countWords = (text) => {
  if (typeof text !== 'string') return 0;
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
};

module.exports = { countWords };
