import React from "react";
import { Trash2 } from "lucide-react";
import "./LikedList.css";

const LikedList = ({ liked, deleteQuote }) => {
  if (liked.length === 0) {
    return (
      <div className="glass-panel text-center">
        <p className="opacity-50">You haven't liked any quotes yet. Find some inspiration above!</p>
      </div>
    );
  }

  return (
    <div className="glass-panel liked-list-container">
      <h2 className="mb-4 text-center">Your Inspiration Library</h2>
      <div className="liked-list">
        {liked.map((q) => (
          <div className="liked-card" key={q.id}>
            <div className="liked-content">
              <p className="liked-text">"{q.text}"</p>
              <p className="liked-author">— {q.author}</p>
            </div>
            <button 
              className="btn-secondary btn-icon-only delete-btn" 
              onClick={() => deleteQuote(q.id)}
              title="Remove from liked"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LikedList;
