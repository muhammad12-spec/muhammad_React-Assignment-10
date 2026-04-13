import React, { useState } from "react";
import TaskCard from "./TaskCard";

function Column({ title, initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    const task = {
      title: newTask,
      description: "New Task",
      priority: "Low"
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  return (
    <div style={{ width: "30%", background: "#f4f4f4", padding: "10px", borderRadius: "10px" }}>
      <h3>{title}</h3>

      {tasks.map((task, index) => (
        <TaskCard
          key={index}
          title={task.title}
          description={task.description}
          priority={task.priority}
        >
          Assigned to: Ali
        </TaskCard>
      ))}

      <input
        type="text"
        placeholder="New Task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default Column;