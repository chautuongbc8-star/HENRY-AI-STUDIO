(function () {
  const source = window.VOCAB_DATA;
  const units = source && typeof source === "object"
    ? Object.keys(source).map(key => {
      const unit = source[key];
      return unit && Array.isArray(unit.words)
        ? {
          key,
          title: unit.title,
          badge: unit.badge || `Unit ${key}`,
          words: unit.words
        }
        : null;
    }).filter(Boolean)
    : [];

  window.FLASHCARD_DATA = { units };
}());
