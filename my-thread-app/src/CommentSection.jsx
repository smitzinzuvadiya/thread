import React, { useState, useEffect } from "react";

const CommentSection = ({ threadId, parentId = null }) => {
  const [comments, setComments] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [showReplyBox, setShowReplyBox] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/threads/${threadId}/comments`);
        const allComments = await response.json();

        const filterParentId = parentId ? parentId : null;
        const myComments = allComments.filter(
          (c) => c.parentId === filterParentId || (!c.parentId && !filterParentId)
        );

        setComments(myComments);
      } catch (error) {
        console.log("Error fetching comments:", error);
      }
    };
    fetchComments();
  }, [threadId, parentId]);

  const handleReply = async () => {
    if (!replyText.trim()) return;

    try {
      const response = await fetch(`http://localhost:5000/api/threads/${threadId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: replyText, parentId: parentId }),
      });
      const newComment = await response.json();
      setComments([...comments, newComment]);
      setReplyText("");
      setShowReplyBox(false);
    } catch (error) {
      console.log("Error posting reply:", error);
    }
  };

  return (
    <div className={`mt-4 ${parentId ? "ml-6 border-l border-neutral-700 pl-4" : ""}`}>
      <button
        onClick={() => setShowReplyBox(!showReplyBox)}
        className="text-neutral-500 text-sm hover:text-white mb-2"
      >
        {parentId ? "Reply to Comment" : "Add a Comment"}
      </button>

      {showReplyBox && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            className="flex-1 bg-neutral-800 rounded-lg px-3 py-1 text-sm outline-none text-white border border-neutral-700"
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button onClick={handleReply} className="text-blue-500 text-sm font-semibold">
            Post
          </button>
        </div>
      )}

      {comments.map((comment) => (
        <div key={comment._id} className="mt-2 text-sm text-neutral-300">
          <p>{comment.content}</p>
          <CommentSection threadId={threadId} parentId={comment._id} />
        </div>
      ))}
    </div>
  );
};

export default CommentSection;
