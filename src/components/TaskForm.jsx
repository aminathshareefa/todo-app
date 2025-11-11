import React, { useState } from "react";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("med");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Please enter a task title.");
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: "",
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    addTask(newTask);
    setTitle(""); setDueDate(""); setPriority("med");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Task title (required)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        className="input"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <select className="select" value={priority} onChange={(e)=>setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="med">Medium</option>
        <option value="high">High</option>
      </select>
      <button className="btn" type="submit">Add</button>
    </form>
  );
}
