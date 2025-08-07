// routes/answers.js
import express from 'express';
import Answer from '../models/Answer.js';
import Question from '../models/Question.js';
import auth from '../middlewares/auth.js';

const router = express.Router();

// Add/update answer (admin only)
router.post('/:questionId', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send({ message: 'Access denied' });
  }
  try {
    const question = await Question.findById(req.params.questionId);
    if (!question) {
      return res.status(404).send({ message: 'Question not found' });
    }

    let answer = await Answer.findOne({ questionId: req.params.questionId });
    
    if (answer) {
      // Update existing answer
      answer.answerText = req.body.answerText;
      answer.adminId = req.user._id;
    } else {
      // Create new answer
      answer = new Answer({
        questionId: req.params.questionId,
        answerText: req.body.answerText,
        adminId: req.user._id
      });
    }
    
    await answer.save();
    res.send(answer);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
});

// Get answer for a question
router.get('/:questionId', async (req, res) => {
  try {
    const answer = await Answer.findOne({ questionId: req.params.questionId })
      .populate('adminId', 'username');
    res.send(answer || {});
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

export default router;
