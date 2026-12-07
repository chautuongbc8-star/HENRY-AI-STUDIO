(function () {
  const patterns = window.HENRY_SENTENCE_PATTERNS;
  if (!Array.isArray(patterns) || patterns.length !== 100) {
    throw new Error("The 100 English Sentence Patterns resource is missing or incomplete.");
  }

  const source = window.FLASHCARD_DATA;
  if (!source || !Array.isArray(source.units)) {
    throw new Error("The Flashcard vocabulary source is unavailable.");
  }

  const unitKey = "sentence-patterns-1-100";
  source.units = source.units.filter(unit => unit && unit.key !== unitKey);
  const advanced = patterns.filter(item => item.number >= 65);
  const appendix = [
    "Flashcard guide: front — English sentence pattern; back — Vietnamese meaning and a model example.",
    "Pattern groups: A (Beginner) 1–20; B (Intermediate) 21–40; C (Advanced) 41–100.",
    "For patterns 65–100, the first example is shown on the card. Additional examples and explanations:"
  ];
  advanced.forEach(item => {
    if (item.examples.length > 1) appendix.push(`${item.number}. ${item.pattern} — ${item.examples.slice(1).join(" / ")}`);
  });

  source.units.push({
    key: unitKey,
    title: "100 English Sentence Patterns · Groups A–C",
    badge: "Sentence Patterns · 1–100",
    frontBack: true,
    words: patterns.map(item => ({
      id: item.number,
      word: `${item.number}. ${item.pattern}`,
      ipa: "",
      meaning: item.meaning,
      example: item.examples[0] || ""
    })),
    appendix
  });
  window.FLASHCARD_DATA = source;
}());
