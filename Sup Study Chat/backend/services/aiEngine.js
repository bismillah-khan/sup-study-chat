// Centralized rule-based AI engine for Study Chatbot
// All logic is modular and easily extendable for future LLM integration

const KEYWORDS = {
  explain: ["explain", "what is", "define", "describe"],
  solve: ["solve", "calculate", "find", "answer"],
  summarize: ["summarize", "summary", "main points", "gist"],
  quiz: ["quiz", "mcq", "question", "test"],
  studyPlan: ["study plan", "schedule", "plan"],
  code: ["code", "program", "script", "algorithm"]
};

function keywordMatch(text, keywords) {
  if (!text) return false;
  const lower = text.toLowerCase();
  return keywords.some(k => lower.includes(k));
}

exports.explainTopic = (topic) => {
  // Simple rule-based explanation
  return `Explanation for "${topic}":\n${topic} is an important concept. Here is a basic overview: ... [This is a rule-based placeholder. Add more logic as needed.]`;
};

exports.solveQuestion = (question) => {
  // Simple rule-based solver
  return `Step-by-step solution for: ${question}\n1. Understand the problem.\n2. Identify knowns and unknowns.\n3. Apply relevant formulas or logic.\n4. Arrive at the answer.\n[This is a rule-based placeholder. Add more logic as needed.]`;
};

exports.summarizeChapter = (chapter) => {
  // Simple summarizer
  return `Summary:\n${chapter.slice(0, 300)}...\n[This is a rule-based summary. Add more logic as needed.]`;
};

exports.generateQuiz = (topic) => {
  // Generate 5 MCQs
  const questions = [];
  for (let i = 1; i <= 5; i++) {
    questions.push({
      question: `Sample MCQ ${i} for ${topic}?`,
      options: ["A", "B", "C", "D"],
      answer: "A"
    });
  }
  return questions;
};

exports.generateStudyPlan = (subject, time) => {
  // Simple study plan
  return `Study Plan for ${subject} (${time}):\n- Break down chapters\n- Allocate time slots\n- Review and practice\n[This is a rule-based plan. Add more logic as needed.]`;
};

exports.codeHelp = (question) => {
  // Simple code help
  return `Explanation for coding question: ${question}\nSample code:\nfunction example() {\n  // ...\n}\n[This is a rule-based code help. Add more logic as needed.]`;
};
