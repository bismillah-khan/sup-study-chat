const aiEngine = require('../services/aiEngine');
const pdfParse = require('pdf-parse');
const fs = require('fs');

// Universal chat endpoint: routes message to appropriate AI function
exports.universalMessage = async (req, res, next) => {
  try {
    const { message, input_mode, output_mode } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    // Simple intent detection (rule-based)
    let response;
    const text = message.toLowerCase();
    if (text.includes('explain') || text.includes('define') || text.includes('describe')) {
      response = aiEngine.explainTopic(message);
    } else if (text.includes('solve') || text.includes('calculate') || text.includes('find')) {
      response = aiEngine.solveQuestion(message);
    } else if (text.includes('summarize') || text.includes('summary') || text.includes('main points')) {
      response = aiEngine.summarizeChapter(message);
    } else if (text.includes('quiz') || text.includes('mcq') || text.includes('test')) {
      response = aiEngine.generateQuiz(message);
    } else if (text.includes('study plan') || text.includes('schedule')) {
      response = aiEngine.generateStudyPlan(message, '1 week');
    } else if (text.includes('code') || text.includes('program') || text.includes('script')) {
      response = aiEngine.codeHelp(message);
    } else {
      response = aiEngine.explainTopic(message); // Default fallback
    }
    res.json({ data: { response } });
  } catch (err) { next(err); }
};

// Universal chat endpoint with files (stub, extend as needed)
exports.universalMessageWithFiles = async (req, res, next) => {
  try {
    // For now, just echo message and file_ids
    const { message, file_ids, input_mode, output_mode } = req.body;
    let response = `Received message: ${message}`;
    if (file_ids && file_ids.length > 0) {
      response += `\nAttached files: ${file_ids.join(', ')}`;
    }
    res.json({ data: { response } });
  } catch (err) { next(err); }
};

exports.explainTopic = async (req, res, next) => {
  try {
    const { topic } = req.body;
    if (!topic) return res.status(400).json({ error: 'Topic is required' });
    const response = aiEngine.explainTopic(topic);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.solveQuestion = async (req, res, next) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Question is required' });
    const response = aiEngine.solveQuestion(question);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.summarizeChapter = async (req, res, next) => {
  try {
    const { chapter } = req.body;
    if (!chapter) return res.status(400).json({ error: 'Chapter text is required' });
    const response = aiEngine.summarizeChapter(chapter);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.generateQuiz = async (req, res, next) => {
  try {
    const { topic } = req.body;
    if (!topic) return res.status(400).json({ error: 'Topic is required' });
    const response = aiEngine.generateQuiz(topic);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.generateStudyPlan = async (req, res, next) => {
  try {
    const { subject, time } = req.body;
    if (!subject || !time) return res.status(400).json({ error: 'Subject and time are required' });
    const response = aiEngine.generateStudyPlan(subject, time);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.codeHelp = async (req, res, next) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Coding question is required' });
    const response = aiEngine.codeHelp(question);
    res.json({ response });
  } catch (err) { next(err); }
};

exports.uploadPdf = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'PDF file is required' });
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const summary = aiEngine.summarizeChapter(pdfData.text);
    const explanation = aiEngine.explainTopic(pdfData.text);
    res.json({ summary, explanation });
  } catch (err) { next(err); }
};
