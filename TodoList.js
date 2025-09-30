import { useState } from "react";
import "./App.css";

export default function TodoList() {
  // Start with some tasks
  const [tasks, setTasks] = useState(["Buy milk", "Study React", "Exercise"]);

  // Function to delete a task by index
  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">My Tasks</h2>

      {/* Conditional rendering */}
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks for today 🎉</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index} className="task-item">
              <span>{task}</span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(index)}
              >
                ❌ Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
