import React, { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'COMPLETED';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Demo data để test UI (thay thế bằng API calls sau)
  useEffect(() => {
    const demoTasks: Task[] = [
      {
        id: 1,
        title: "Hoàn thành báo cáo tháng",
        description: "Viết báo cáo tổng kết công việc tháng 12",
        status: "PENDING",
        priority: "HIGH",
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Học React TypeScript",
        description: "Hoàn thành khóa học React với TypeScript",
        status: "COMPLETED",
        priority: "MEDIUM",
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
    setTasks(demoTasks);
  }, []);

  const handleAddTask = (newTask: { title: string; description: string; priority: string }) => {
    const task: Task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      status: 'PENDING',
      priority: newTask.priority as 'HIGH' | 'MEDIUM' | 'LOW',
      createdAt: new Date().toISOString()
    };
    
    setTasks(prev => [task, ...prev]);
    setShowForm(false);
    
    // TODO: Call API to create task
    console.log('Creating task:', task);
  };

  const handleToggleStatus = (id: number, status: 'PENDING' | 'COMPLETED') => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, status } : task
    ));
    
    // TODO: Call API to update task status
    console.log('Updating task status:', id, status);
  };

  const handleDeleteTask = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa nhiệm vụ này?')) {
      setTasks(prev => prev.filter(task => task.id !== id));
      
      // TODO: Call API to delete task
      console.log('Deleting task:', id);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 TaskMaster</h1>
        <p>Quản lý nhiệm vụ thông minh</p>
        <small>✨ Powered by Agentic AI</small>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Add Task Section */}
          <section className="add-task-section">
            {!showForm ? (
              <button 
                className="btn btn-primary btn-large"
                onClick={() => setShowForm(true)}
              >
                ➕ Thêm nhiệm vụ mới
              </button>
            ) : (
              <div className="task-form-container">
                <h2>📝 Tạo nhiệm vụ mới</h2>
                <TaskForm
                  onSubmit={handleAddTask}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            )}
          </section>

          {/* Task List Section */}
          <section className="task-list-section">
            <h2>📋 Danh sách nhiệm vụ</h2>
            <TaskList
              tasks={tasks}
              onToggleStatus={handleToggleStatus}
              onDeleteTask={handleDeleteTask}
            />
          </section>

          {/* Stats Section */}
          <section className="stats-section">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{tasks.length}</h3>
                <p>Tổng nhiệm vụ</p>
              </div>
              <div className="stat-card">
                <h3>{tasks.filter(t => t.status === 'PENDING').length}</h3>
                <p>Đang làm</p>
              </div>
              <div className="stat-card">
                <h3>{tasks.filter(t => t.status === 'COMPLETED').length}</h3>
                <p>Hoàn thành</p>
              </div>
              <div className="stat-card">
                <h3>{tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'COMPLETED').length / tasks.length) * 100) : 0}%</h3>
                <p>Tiến độ</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;