import React from 'react';
import './TaskFilter.css';

const TaskFilter = ({ filters, onFilterChange, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="task-filter">
      <input
        type="text"
        name="search"
        placeholder="Search tasks by title or description..."
        value={filters.search}
        onChange={handleChange}
        className="search-input"
      />

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
        <option value="createdAt">Sort by Created Date</option>
        <option value="dueDate">Sort by Due Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="title">Sort by Title</option>
      </select>

      <select name="order" value={filters.order} onChange={handleChange}>
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>

      <button className="btn-reset" onClick={onReset}>
        Reset
      </button>
    </div>
  );
};

export default TaskFilter;
