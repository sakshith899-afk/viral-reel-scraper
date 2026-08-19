(function () {
  const config = window.CodexCounterConfig;
  const ROOT_ID = "codex-counter-root";

  function percent(value, max) {
    return Math.max(0, Math.min(100, (value / max) * 100));
  }

  function compactNumber(value) {
    return Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(value);
  }

  function countdown(target) {
    const remaining = Math.max(0, target - Date.now());
    const minutes = Math.floor(remaining / 60000) % 60;
    const hours = Math.floor(remaining / 3600000) % 24;
    const days = Math.floor(remaining / 86400000);
    if (days) return `${days}d ${hours}h`;
    if (hours) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  function ensureRoot() {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("aside");
      root.id = ROOT_ID;
      root.setAttribute("aria-label", "Codex Counter");
      document.body.appendChild(root);
    }
    return root;
  }

  function bar(label, value, max, resetText) {
    const pct = percent(value, max);
    return `
      <div class="cc-row">
        <div class="cc-row-top"><span>${label}</span><span>${compactNumber(value)} / ${compactNumber(max)}</span></div>
        <div class="cc-track"><div class="cc-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <div class="cc-reset">${resetText}</div>
      </div>`;
  }

  function render({ tokens, usage }) {
    const root = ensureRoot();
    root.innerHTML = `
      <div class="cc-title">Codex Counter</div>
      ${bar("Context", tokens, config.contextLimit, `${percent(tokens, config.contextLimit).toFixed(1)}% of ${compactNumber(config.contextLimit)} token window`)}
      <div class="cc-cache">Cache estimate: ${countdown(usage.cacheExpiresAt)}</div>
      ${bar("Local 5h", usage.sessionTokens, config.localSessionBudgetTokens, `resets in ${countdown(usage.sessionResetAt)}`)}
      ${bar("Local 7d", usage.weeklyTokens, config.localWeeklyBudgetTokens, `resets in ${countdown(usage.weeklyResetAt)}`)}
      <div class="cc-note">Uses local DOM-based estimates; no data leaves your browser.</div>
    `;
  }

  window.CodexCounterUI = { render };
})();
