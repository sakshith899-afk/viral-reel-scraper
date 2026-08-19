(function () {
  const tokens = window.CodexCounterTokens;
  const usage = window.CodexCounterUsage;
  const ui = window.CodexCounterUI;

  let scheduled = false;

  function update() {
    scheduled = false;
    const text = tokens.getConversationText();
    const estimatedTokens = tokens.estimateTokens(text);
    ui.render({ tokens: estimatedTokens, usage: usage.recordSnapshot(estimatedTokens) });
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  scheduleUpdate();
  setInterval(scheduleUpdate, 30000);
  new MutationObserver(scheduleUpdate).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener("popstate", scheduleUpdate);
})();
