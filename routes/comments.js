import express from 'express';
import Comment from '../models/Comment.js';

const router = express.Router();

// ➕ Create a new comment
router.post('/', async (req, res) => {
  try {
    const { content, author, postId } = req.body;

    // Validate
    if (!content || !author || !postId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const comment = await Comment.create({ content, author, postId });
    res.status(201).json(comment);
  } catch (error) {
    console.error('Error creating comment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// 📜 Get all comments
router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🗑️ Delete a comment
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Comment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Comment not found' });
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
