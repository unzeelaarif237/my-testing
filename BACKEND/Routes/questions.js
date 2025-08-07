import express from 'express';
import auth from '../middlewares/auth.js'; // note: check folder name
import Question from '../models/Question.js';

const router = express.Router();

// Create question
router.post('/', auth, async (req, res) => {
  try {
    const question = new Question({
      ...req.body,
      userId: req.user.id
    });
    await question.save();
    res.status(201).json(question);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get public questions
router.get('/public', async (req, res) => {
  try {
    const questions = await Question.find({ isPublic: true })
      .populate('userId', 'username');
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's questions
router.get('/my', auth, async (req, res) => {
  try {
    const questions = await Question.find({ userId: req.user.id });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update question
router.put('/:id', auth, async (req, res) => {
  try {
    const question = await Question.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found or unauthorized' });
    }
    
    res.json(question);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete question
router.delete('/:id', auth, async (req, res) => {
  try {
    const question = await Question.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id // Only owner can delete
    });
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found or unauthorized' });
    }
    
    res.json({ message: 'Question deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router; // ✅ ES Module style


