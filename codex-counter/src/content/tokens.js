(function () {
  const WORDISH_RE = /[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu;

  function getConversationText() {
    const selectors = [
      "main article",
      "main [data-message-author-role]",
      "main [data-testid*='conversation']",
      "main"
    ];
    const seen = new Set();
    const chunks = [];

    for (const selector of selectors) {
      document.querySelectorAll(selector).forEach((node) => {
        const text = (node.innerText || node.textContent || "").trim();
        if (text && !seen.has(text)) {
          seen.add(text);
          chunks.push(text);
        }
      });
      if (chunks.length) break;
    }

    return chunks.join("\n\n");
  }

  function estimateTokens(text) {
    if (!text) return 0;
    const matches = text.match(WORDISH_RE) || [];
    const characterFloor = Math.ceil(text.length / 4);
    return Math.max(matches.length, characterFloor);
  }

  window.CodexCounterTokens = { getConversationText, estimateTokens };
})();
