import React from "react";

function priorityLabel(p){
  if(p==="high") return "High";
  if(p==="med") return "Medium";
  return "Low";
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : null;
  return (
    <div className="card">
      <div className="left">
        <input className="checkbox" type="checkbox" checked={task.completed} onChange={onToggle} />
        <div>
          <div className={`title-small ${task.completed ? "muted" : ""}`}>{task.title}</div>
          <div className="meta">
            {due && <span>Due: {due} • </span>}
            <span>{priorityLabel(task.priority)}</span>
          </div>
        </div>
      </div>

      <div className="toolbar">
        <button className="btn" onClick={() => onEdit(task.id, { completed: !task.completed })}>
          {task.completed ? "Undo" : "Done"}
        </button>
        <button className="btn" style={{background:"#ef4444"}} onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}
