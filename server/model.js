const mongoose = require('mongoose');

const ThreadSchema = new mongoose.Schema({
    content: { type: String, required: true },
    likes: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

const CommentSchema = new mongoose.Schema({
    content: { type: String, required: true },
    threadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Thread' },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment' },
    createdAt: { type: Date, default: Date.now }
});

const Thread = mongoose.model('Thread', ThreadSchema);
const Comment = mongoose.model('Comment', CommentSchema);

module.exports = { Thread, Comment };