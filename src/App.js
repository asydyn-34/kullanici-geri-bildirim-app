import React, { useState } from "react";
import  './App.css';
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (newFeedback) => {
    setFeedbacks([newFeedback, ...feedbacks]);
  };
  const deleteFeedback = (id) => {
    const updatedFeedbacks = feedbacks.filter((fb) => fb.id !== id);
    setFeedbacks(updatedFeedbacks);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kullanıcı Geri Bildirim Uygulaması</h1>
      <FeedbackForm onAddFeedback={addFeedback} />
      <FeedbackList feedbacks={feedbacks} onDeleteFeedback={deleteFeedback} />
    </div>
  );
}

export default App;
