import React, { useState, useEffect } from "react";
import QuoteCard from "./components/QuoteCard";
import LikedList from "./components/LikedList";
import { RefreshCw, Heart, List, X } from "lucide-react";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState([]);
  const [showLiked, setShowLiked] = useState(false);

  // Fetch initial quote & load from local storage
  useEffect(() => {
    getQuote();
    const savedQuotes = JSON.parse(localStorage.getItem("likedQuotes"));
    if (savedQuotes) {
      setLiked(savedQuotes);
    }
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(liked));
  }, [liked]);

  const getQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote({
        id: data.id,
        text: data.quote,
        author: data.author
      });
    } catch (err) {
      console.log("Error fetching quote", err);
    }
    setLoading(false);
  };

  const likeQuote = () => {
    if (!quote) return;
    
    // check if it's already liked
    const alreadyLiked = liked.find((q) => q.id === quote.id);
    if (!alreadyLiked) {
      setLiked([{ ...quote, likedAt: Date.now() }, ...liked]);
    }
  };

  const deleteQuote = (idToDelete) => {
    const updatedList = liked.filter((q) => q.id !== idToDelete);
    setLiked(updatedList);
  };

  return (
    <div className="main-container">
      <h1>Motivation Hub</h1>

      <QuoteCard 
        quote={quote}
        loading={loading}
      />

      <div className="controls">
        <button className="btn-secondary" onClick={getQuote}>
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          New Quote
        </button>
        <button className="btn-primary" onClick={likeQuote}>
          <Heart size={18} fill="currentColor" />
          Like
        </button>
        <button className="btn-secondary" onClick={() => setShowLiked(!showLiked)}>
          {showLiked ? <X size={18} /> : <List size={18} />}
          {showLiked ? "Hide Liked" : `Show Liked (${liked.length})`}
        </button>
      </div>

      {showLiked && (
        <LikedList 
          liked={liked}
          deleteQuote={deleteQuote}
        />
      )}
    </div>
  );
}

export default App;
