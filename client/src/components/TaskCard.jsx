import React from 'react';
import './TaskCard.css';

const priorityColors = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444',
};

const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const formatDate = (dateStr) => {
  if (!dateStr) return 'No due date';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const isOverdue = (dateStr, status) => {
  if (!dateStr || status === 'completed') return false;
  return new Date(dateStr) < new Date();
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className={`task-card ${overdue ? 'task-overdue' : ''}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span
          className="priority-dot"
          style={{ backgroundColor: priorityColors[task.priority] }}
          title={`Priority: ${task.priority}`}
        />
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className={`status-badge status-${task.status}`}>
          {statusLabels[task.status]}
        </span>
        <span className={`due-date ${overdue ? 'overdue-text' : ''}`}>
          {overdue ? '⚠ ' : '📅 '}
          {formatDate(task.dueDate)}
        </span>
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="status-select"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button className="btn-icon" onClick={() => onEdit(task)} title="Edit task">
          Edit
        </button>
        <button
          className="btn-icon btn-danger"
          onClick={() => onDelete(task._id)}
          title="Delete task"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
