const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const chatController = require('../controllers/chatController');

// Multer config for PDF upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Chatbot endpoints
router.post('/explain', chatController.explainTopic);
router.post('/solve', chatController.solveQuestion);
router.post('/summarize', chatController.summarizeChapter);
router.post('/quiz', chatController.generateQuiz);
router.post('/study-plan', chatController.generateStudyPlan);
router.post('/code-help', chatController.codeHelp);
router.post('/upload-pdf', upload.single('pdf'), chatController.uploadPdf);

// Universal chat endpoints for compatibility with frontend
router.post('/message', chatController.universalMessage);
router.post('/message-with-files', chatController.universalMessageWithFiles);

module.exports = router;
