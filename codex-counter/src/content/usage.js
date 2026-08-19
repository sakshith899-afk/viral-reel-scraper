(function () {
  const config = window.CodexCounterConfig;

  function now() { return Date.now(); }

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(config.storageKey) || "{}");
    } catch (_error) {
      return {};
    }
  }

  function writeState(state) {
    localStorage.setItem(config.storageKey, JSON.stringify(state));
  }

  function prune(events, windowMs) {
    const cutoff = now() - windowMs;
    return (events || []).filter((event) => event.at >= cutoff);
  }

  function recordSnapshot(tokens) {
    const state = readState();
    const url = location.pathname;
    const prior = state.lastSnapshots || {};
    const previousTokens = prior[url] || 0;
    const delta = Math.max(0, tokens - previousTokens);

    if (delta > 0) {
      state.events = prune(state.events, config.weeklyWindowMs);
      state.events.push({ at: now(), tokens: delta, url });
      prior[url] = tokens;
      state.lastSnapshots = prior;
      state.lastActiveAt = now();
      writeState(state);
    }

    return summarize(state.events || [], state.lastActiveAt);
  }

  function summarize(rawEvents, lastActiveAt) {
    const events = prune(rawEvents, config.weeklyWindowMs);
    const sessionEvents = prune(events, config.sessionWindowMs);
    const sum = (items) => items.reduce((total, event) => total + event.tokens, 0);
    const oldestSession = sessionEvents[0]?.at || now();
    const oldestWeek = events[0]?.at || now();

    return {
      sessionTokens: sum(sessionEvents),
      weeklyTokens: sum(events),
      sessionResetAt: oldestSession + config.sessionWindowMs,
      weeklyResetAt: oldestWeek + config.weeklyWindowMs,
      cacheExpiresAt: (lastActiveAt || now()) + config.cacheWindowMs
    };
  }

  window.CodexCounterUsage = { recordSnapshot };
})();
