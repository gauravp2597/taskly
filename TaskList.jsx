import React from 'react';
import TaskCard from './TaskCard';
import Icon from '../../../components/AppIcon';

const TaskList = ({ tasks, onToggleComplete, onDeleteTask }) => {
  if (tasks?.length === 0) {
    return (
      <div className="empty-state">
        <Icon name="CheckCircle2" className="empty-state-icon" />
        <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
        <p className="text-base">Add your first task above to get started with your productivity journey.</p>
      </div>
    );
  }

  const completedTasks = tasks?.filter(task => task?.completed);
  const pendingTasks = tasks?.filter(task => !task?.completed);

  return (
    <div className="task-list-section">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Your Tasks</h2>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Icon name="Clock" size={16} />
            Pending: {pendingTasks?.length}
          </span>
          <span className="flex items-center gap-2">
            <Icon name="CheckCircle" size={16} />
            Completed: {completedTasks?.length}
          </span>
        </div>
      </div>
      {pendingTasks?.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="Circle" size={16} />
            Pending Tasks
          </h3>
          <div className="space-y-3">
            {pendingTasks?.map(task => (
              <TaskCard
                key={task?.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}
      {completedTasks?.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="CheckCircle" size={16} />
            Completed Tasks
          </h3>
          <div className="space-y-3">
            {completedTasks?.map(task => (
              <TaskCard
                key={task?.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;