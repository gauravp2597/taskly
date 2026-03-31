import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';

const TaskManagementDashboard = () => {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskly-tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        // Initialize with empty array if parsing fails
        setTasks([]);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('taskly-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now() + Math.random(), // Unique ID using timestamp and random number
      text: taskText,
      completed: false,
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString()
    };

    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const toggleTaskComplete = (taskId) => {
    setTasks(prevTasks =>
      prevTasks?.map(task =>
        task?.id === taskId
          ? {
              ...task,
              completed: !task?.completed,
              updatedAt: new Date()?.toISOString()
            }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks?.filter(task => task?.id !== taskId));
  };

  return (
    <div className="app-container smooth-scroll">
      <TaskInput onAddTask={addTask} />
      <TaskStats tasks={tasks} />
      <TaskList
        tasks={tasks}
        onToggleComplete={toggleTaskComplete}
        onDeleteTask={deleteTask}
      />
    </div>
  );
};

export default TaskManagementDashboard;