import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

/*
  Simple To-Do App
  - Stores tasks in localStorage under key "todo_tasks_v1"
  - Task shape:
    { id, title, description, dueDate (ISO), priority ('low'|'med'|'high'), completed }
*/

const STORAGE_KEY = "todo_tasks_v1";

export default function App(){
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  });

  // sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // CRUD helpers
  const addTask = (task) => setTasks(prev => [...prev, task]);
  const updateTask = (id, patch) => setTasks(prev => prev.map(t => t.id === id ? {...t, ...patch} : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  // derived display
  const remaining = tasks.filter(t => !t.completed).length;

  return (
    <div className="app">
      <div className="header">
        <div>
          <div className="title">📝 To-Do App</div>
          <div className="meta">Organize tasks — remaining: <span className="badge">{remaining}</span></div>
        </div>
        <div className="controls">
          <div className="meta">Light / Dark toggle (optional)</div>
        </div>
      </div>

      <TaskForm addTask={addTask} />

      <TaskList 
        tasks={tasks} 
        onToggle={(id) => updateTask(id, { completed: !tasks.find(t => t.id === id).completed })}
        onDelete={deleteTask}
        onEdit={updateTask}
      />

      {tasks.length === 0 && <div className="empty">No tasks yet. Add one above ✨</div>}
    </div>
  );
}
