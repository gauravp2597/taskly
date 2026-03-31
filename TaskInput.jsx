import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';


const TaskInput = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e?.preventDefault();

    if (!taskText?.trim()) {
      setError('Please enter a task description');
      return;
    }

    if (taskText?.trim()?.length < 3) {
      setError('Task must be at least 3 characters long');
      return;
    }

    onAddTask(taskText?.trim());
    setTaskText('');
    setError('');
  };

  const handleInputChange = (e) => {
    setTaskText(e?.target?.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="task-input-section">
      <h1 className="text-foreground mb-6 text-4xl font-extralight italic underline">Task Management Dashboard</h1>
      <p className="text-muted-foreground mb-6">Organize your daily tasks with ease. Add, complete, and delete tasks to stay productive.</p>
      <form onSubmit={handleSubmit} className="task-input-container">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Enter a new task..."
            value={taskText}
            onChange={handleInputChange}
            error={error}
            className="task-input"
            maxLength={200} />

        </div>
        
        <Button
          type="submit"
          variant="default"
          iconName="Plus"
          iconPosition="left"
          className="add-task-button"
          disabled={!taskText?.trim()}>

          Add Task
        </Button>
      </form>
    </div>);

};

export default TaskInput;