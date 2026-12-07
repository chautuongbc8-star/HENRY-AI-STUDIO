(function () {
  const patterns = window.HENRY_SENTENCE_PATTERNS;
  if (!Array.isArray(patterns) || patterns.length !== 100) {
    throw new Error("The 100 English Sentence Patterns resource is missing or incomplete.");
  }

  const advanced = patterns.filter(item => item.number >= 65);
  const grammar = advanced.map((item, index) => {
    const distractors = [1, 2, 3].map(offset => advanced[(index + offset) % advanced.length]);
    const choices = [item, ...distractors].map(pattern => pattern.pattern);
    return {
      prompt: `Choose the sentence pattern that matches this meaning: ${item.meaning}`,
      choices,
      answer: `A. ${choices[0]}`,
      explanation: `Pattern ${item.number}. Model: ${item.examples[0]}`
    };
  });
  const writing = advanced.map(item => ({
    prompt: `Translate into English using “${item.pattern}”: ${item.meaning}`,
    choices: [],
    answer: item.examples[0],
    explanation: `Model sentence for pattern ${item.number}.`
  }));
  const grammarLines = grammar.map(question =>
    `${question.prompt} | ${question.choices.map((choice, index) => `${String.fromCharCode(65 + index)}. ${choice}`).join(" | ")} | A | Giải thích: ${question.explanation}`
  );
  const writingLines = writing.map(question =>
    `${question.prompt} | Đáp án: ${question.answer} | Giải thích: ${question.explanation}`
  );
  const rawText = [
    "[Ngữ pháp - Từ vựng]",
    ...grammarLines,
    "",
    "[Viết lại câu]",
    ...writingLines
  ].join("\n");
  const record = {
    title: "Group C Advanced: Sentence Patterns 65-100",
    rawText,
    sections: {
      pronunciation: [],
      stress: [],
      grammar,
      reading: [],
      writing
    },
    appendix: advanced.map(item => `${item.number}. ${item.pattern} — ${item.meaning}`)
  };
  const records = Array.isArray(window.EXAM_DATA) ? window.EXAM_DATA : [];
  window.EXAM_DATA = records
    .filter(item => !item || item.title !== record.title)
    .concat(record);
}());
