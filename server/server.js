const express = require('express');
const mongoose = require('mongoose');
const { Thread, Comment } = require('./model');


const cors = require('cors');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(cors());

app.get('/', (req, res) => {
    res.send('the thread is now alive!');
});



mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('connected to MongoDB'))
    .catch((err) => console.error('Mongodb connection error'));

app.post('/api/threads', async (req, res) => {
    try {
        const newThread = new Thread({
            content: req.body.content
        });
        await newThread.save();
        res.status(201).json(newThread);

    } catch (error) {
        res.status(500).json({ error: "Failed to create thread" });
    }
});

app.get('/api/threads', async (req, res) => {
    try {
        const threads = await Thread.find().sort({ createdAt: -1 });
        res.json(threads);
    } catch (error) {
        res.status(500).json({ error: "Failed to create thread " });
    }
});

app.post('/api/threads/:id/like', async (req, res) => {
    try {
        const thread = await Thread.findByIdAndUpdate(req.params.id,
            { $inc: { likes: 1 } },
            { new: true }
        );
        res.json(thread);
    } catch (error) {
        res.status(500).json({ error: "Failed to like thread" });
    }
});

app.post('/api/threads/:id/comments', async (req, res) => {
    try {
        const newComment = new Comment({
            content: req.body.content,
            threadId: req.params.id,
            parentId: req.body.parentId || null
        });
        await newComment.save();
        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({ error: "Failed to add comment" });
    }
})

app.get('/api/threads/:id/comments', async (req, res) => {
    try {
        const comments = await Comment.find({ threadId: req.params.id });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch comments" });
    }
});

app.listen(PORT, () => {
    console.log(`server is runing on http://localhost:${PORT}`);
});

