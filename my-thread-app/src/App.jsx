import React, { useState, useEffect } from "react";
import CommentSection from "./CommentSection";

const App = () => {
  const [content, setContent] = useState("");
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/threads");
        const data = await response.json();
        setThreads(data);
      } catch (error) {
        console.log("Error fetching threads:", error);
      }
    };
    fetchThreads();
  }, []);

  const handlePost = async () => {
    if (!content.trim()) return;

    try {
      const response = await fetch("http://localhost:5000/api/threads", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      const newThread = await response.json();
      setThreads([newThread, ...threads]);
      setContent("");
    } catch (error) {
      console.log("Error posting thread:", error);
    }
  };

  const handleLike = async (threadId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/threads/${threadId}/like`, {
        method: "POST",
      });
      const updatedThread = await response.json();
      setThreads(threads.map((t) => (t._id === threadId ? updatedThread : t)));
    } catch (error) {
      console.log("Error liking thread:", error);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 flex justify-center py-10 px-4 font-sans">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6 tracking-tight text-white">Threads</h1>

        <div className="bg-neutral-900 rounded-2xl p-4 mb-8 border border-neutral-800 shadow-lg">
          <textarea
            className="w-full bg-transparent text-lg outline-none resize-none placeholder-neutral-500"
            placeholder="What's on your mind?"
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>

          <div className="flex justify-end mt-2">
            <button
              onClick={handlePost}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1.5 px-5 rounded-full transition-colors duration-200"
            >
              Post
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {threads.length === 0 ? (
            <p className="text-neutral-500 text-center mt-10">Loading or Feed is empty...</p>
          ) : (
            threads.map((thread) => (
              <div key={thread._id} className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 shadow-sm">
                <p className="text-white text-lg">{thread.content}</p>

                <div className="mt-4 flex gap-4 text-neutral-500 text-sm items-center">
                  <button
                    onClick={() => handleLike(thread._id)}
                    className="flex items-center gap-1.5 hover:text-red-500 transition-colors duration-200"
                  >
                    <span>❤️</span>
                    <span>{thread.likes}</span>
                  </button>
                </div>

                <CommentSection threadId={thread._id} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
