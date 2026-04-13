import React from "react";
import Column from "./Column";

function Board() {
  const todoTasks = [
    { title: "Design Login Page", description: "Create UI", priority: "High" },
    { title: "Setup Project", description: "Install dependencies", priority: "Medium" }
  ];

  const progressTasks = [
    { title: "API Integration", description: "Connect backend", priority: "High" }
  ];

  const doneTasks = [
    { title: "Project Setup Done", description: "Completed", priority: "Low" }
  ];

  return (
    <div style={{ display: "flex", justifyContent: "space-around", padding: "20px" }}>
      <Column title="To Do" initialTasks={todoTasks} />
      <Column title="In Progress" initialTasks={progressTasks} />
      <Column title="Done" initialTasks={doneTasks} />
    </div>
  );
}

export default Board;