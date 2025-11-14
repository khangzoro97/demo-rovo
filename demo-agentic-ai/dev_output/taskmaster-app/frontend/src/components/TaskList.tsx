import React, { useState, useEffect } from 'react';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'COMPLETED';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
}

interface TaskListProps {
  tasks: Task[];
  onToggleStatus: (id: number, status: 'PENDING' | 'COMPLETED') => void;
  onDeleteTask: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleStatus, onDeleteTask }) => {
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'ALL') return true;
    return task.status === filter;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'HIGH': return '🔴';
      case 'MEDIUM': return '🟡';
      case 'LOW': return '🟢';
      default: return '⚪';
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <div className="task-list">
      {/* Filter Tabs */}
      <div className="task-filters">
        <button
          className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
          onClick={() => setFilter('ALL')}
        >
          📋 Tất cả ({tasks.length})
        </button>
        <button
          className={`filter-btn ${filter === 'PENDING' ? 'active' : ''}`}
          onClick={() => setFilter('PENDING')}
        >
          ⏳ Đang làm ({tasks.filter(t => t.status === 'PENDING').length})
        </button>
        <button
          className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
          onClick={() => setFilter('COMPLETED')}
        >
          ✅ Hoàn thành ({tasks.filter(t => t.status === 'COMPLETED').length})
        </button>
      </div>

      {/* Task Items */}
      <div className="tasks">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {filter === 'ALL' ? '📝 Chưa có nhiệm vụ nào. Hãy thêm nhiệm vụ đầu tiên!' : 
               filter === 'PENDING' ? '🎉 Không có nhiệm vụ đang chờ!' :
               '📋 Chưa có nhiệm vụ nào được hoàn thành!'}
            </p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div
              key={task.id}
              className={`task-item ${task.status.toLowerCase()}`}
              data-testid="task-item"
            >
              <div className="task-checkbox">
                <input
                  type="checkbox"
                  checked={task.status === 'COMPLETED'}
                  onChange={(e) => 
                    onToggleStatus(task.id, e.target.checked ? 'COMPLETED' : 'PENDING')
                  }
                  data-testid="task-checkbox"
                />
              </div>

              <div className="task-content">
                <div className="task-header">
                  <h3 className={task.status === 'COMPLETED' ? 'completed-title' : ''}>
                    {getPriorityIcon(task.priority)} {task.title}
                  </h3>
                  <span className="task-date">{formatDate(task.createdAt)}</span>
                </div>
                
                {task.description && (
                  <p className="task-description">{task.description}</p>
                )}

                <div className="task-meta">
                  <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority === 'HIGH' ? 'Cao' : task.priority === 'MEDIUM' ? 'Trung bình' : 'Thấp'}
                  </span>
                  <span className={`status-badge status-${task.status.toLowerCase()}`}>
                    {task.status === 'PENDING' ? 'Đang làm' : 'Hoàn thành'}
                  </span>
                </div>
              </div>

              <div className="task-actions">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDeleteTask(task.id)}
                  title="Xóa nhiệm vụ"
                  data-testid="delete-task-button"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;