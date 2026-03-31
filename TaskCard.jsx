import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TaskCard = ({ task, onToggleComplete, onDeleteTask }) => {
  const handleCheckboxChange = () => {
    onToggleComplete(task?.id);
  };

  const handleDelete = () => {
    onDeleteTask(task?.id);
  };

  return (
    <div className="task-card animate-fade-in">
      <input
        type="checkbox"
        checked={task?.completed}
        onChange={handleCheckboxChange}
        className="task-checkbox"
        aria-label={`Mark "${task?.text}" as ${task?.completed ? 'incomplete' : 'complete'}`}
      />
      <span className={`task-text ${task?.completed ? 'completed' : ''}`}>
        {task?.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        className="delete-button"
        aria-label={`Delete task "${task?.text}"`}
      >
        <Icon name="Trash2" size={18} />
      </Button>
    </div>
  );
};

export default TaskCard;