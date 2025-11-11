import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  const sorted = [...tasks].sort((a,b) => {
    // incomplete first, then by due date
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.dueDate && b.dueDate) return new Date(a.dueDate) - new Date(b.dueDate);
    return 0;
  });

  return (
    <div className="list">
      {sorted.map(task => (
        <TaskItem 
          key={task.id}
          task={task}
          onToggle={()=>onToggle(task.id)}
          onDelete={()=>onDelete(task.id)}
          onEdit={(patch)=>onEdit(task.id, patch)}
        />
      ))}
    </div>
  );
}
