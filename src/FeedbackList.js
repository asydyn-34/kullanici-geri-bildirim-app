import React from "react";

function FeedbackList({ feedbacks, onDeleteFeedback }) { 
  return (
    <div>
      <h2>Geri Bildirimler</h2>
      {feedbacks.length === 0 ? (
        <p>Henüz geri bildirim yok.</p>
      ) : (
        <ul>
          {feedbacks.map((fb) => (
            <li key={fb.id}>
              {fb.text} <span style={{ fontSize: "12px", color: "gray" }}>({fb.date})</span>
              <button
                onClick={() => onDeleteFeedback(fb.id)} 
                style={{ marginLeft: "10px" }}
              >
                Sil
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeedbackList;
