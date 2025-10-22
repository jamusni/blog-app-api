const Post = require('../models/Post');


exports.createPost = async (req, res) => {
const { title, content } = req.body;
if (!title || !content) return res.status(400).json({ message: 'Title and content required' });
const post = await Post.create({ title, content, author: req.user._id });
res.status(201).json(post);
};


exports.getAll = async (req, res) => {
const posts = await Post.find().populate('author', 'username email').sort({ createdAt: -1 });
res.json(posts);
};


exports.getOne = async (req, res) => {
const post = await Post.findById(req.params.id).populate('author', 'username email');
if (!post) return res.status(404).json({ message: 'Post not found' });
res.json(post);
};


exports.updatePost = async (req, res) => {
const { title, content } = req.body;
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Post not found' });
if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) return res.status(403).json({ message: 'Unauthorized' });
post.title = title || post.title;
post.content = content || post.content;
await post.save();
res.json(post);
};


exports.deletePost = async (req, res) => {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Post not found' });
if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) return res.status(403).json({ message: 'Unauthorized' });
await post.remove();
};