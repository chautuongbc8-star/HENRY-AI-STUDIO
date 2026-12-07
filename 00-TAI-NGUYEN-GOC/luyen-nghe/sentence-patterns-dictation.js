(function () {
  const patterns = window.HENRY_SENTENCE_PATTERNS;
  if (!Array.isArray(patterns) || patterns.length !== 100) {
    throw new Error("The 100 English Sentence Patterns resource is missing or incomplete.");
  }

  const advanced = patterns.filter(item => item.number >= 65);
  const paragraphs = advanced.flatMap(item => item.examples.map(example => example.trim()).filter(Boolean));
  const appendix = [
    "Appendix · Group C Advanced formula guide"
  ].concat(advanced.map(item => `${item.number}. ${item.pattern} — ${item.meaning}`));

  const lessons = window.DICTATION_DATA;
  if (!Array.isArray(lessons)) {
    throw new Error("The Dictation lesson source is unavailable.");
  }
  const lesson = {
    id: "group-c-sentence-patterns-65-100",
    title: "Group C - Advanced Sentence Patterns (65-100)",
    paragraphs,
    sentences: paragraphs.map(text => ({ text })),
    appendix
  };
  window.DICTATION_DATA = lessons.filter(item => !item || item.id !== lesson.id).concat(lesson);
}());
