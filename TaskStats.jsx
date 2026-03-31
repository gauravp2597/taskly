import React from 'react';
import Icon from '../../../components/AppIcon';

const TaskStats = ({ tasks }) => {
  const totalTasks = tasks?.length;
  const completedTasks = tasks?.filter(task => task?.completed)?.length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      id: 1,
      label: 'Total Tasks',
      value: totalTasks,
      icon: 'List',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 2,
      label: 'Pending',
      value: pendingTasks,
      icon: 'Clock',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      id: 3,
      label: 'Completed',
      value: completedTasks,
      icon: 'CheckCircle',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      id: 4,
      label: 'Progress',
      value: `${completionRate}%`,
      icon: 'TrendingUp',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats?.map(stat => (
        <div key={stat?.id} className="bg-card rounded-lg p-4 border border-border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat?.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{stat?.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;