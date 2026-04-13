import React from "react";

function TaskCard({ title, description, priority, children }) {
  return (
    <div style={{
      background: "#fff",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h4>{title}</h4>
      <p>{description}</p>
      <p><strong>Priority:</strong> {priority}</p>
      <div>{children}</div>
    </div>
  );
}

export default TaskCard;