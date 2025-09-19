import React, { useState, useEffect } from "react";

function FeedbackForm({ onAddFeedback }) {
  const [text, setText] = useState(""); 
  const [showThanks, setShowThanks] = useState(false); 

  const handleChange = (e) => {
    setText(e.target.value); 
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (text.trim() === "") return; 

    const newFeedback = {
      id: Date.now(),
      text,
      date: new Date().toLocaleString()
    };

    onAddFeedback(newFeedback); 
    setText(""); 


    setShowThanks(true);
  };

  
  useEffect(() => {
    if (showThanks) {
      const timer = setTimeout(() => setShowThanks(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showThanks]);

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Geri bildiriminizi yazın"
      />
      <button type="submit">Gönder</button>
      {showThanks && <p style={{ color: "green" }}>Teşekkürler!</p>}
    </form>
  );
}

export default FeedbackForm;
