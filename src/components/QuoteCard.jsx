import React from "react";
import "./QuoteCard.css";

const QuoteCard = ({ quote, loading }) => {
  return (
    <div className="glass-panel quote-card text-center relative">
      {loading ? (
        <div className="quote-loader">
          <div className="spinner"></div>
          <p className="mt-4 opacity-50">Discovering wisdom...</p>
        </div>
      ) : (
        <>
          <span className="quote-mark">“</span>
          <p className="quote-text">{quote?.text || "No quote available."}</p>
          <span className="quote-mark right">”</span>
          {quote?.author && <p className="quote-author">— {quote.author}</p>}
        </>
      )}
    </div>
  );
};

export default QuoteCard;
