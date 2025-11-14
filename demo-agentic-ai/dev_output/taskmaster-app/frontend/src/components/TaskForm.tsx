import React, { useState } from 'react';

interface TaskFormProps {
  onSubmit: (task: { title: string; description: string; priority: string }) => void;
  onCancel?: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit({ title: title.trim(), description: description.trim(), priority });
      setTitle('');
      setDescription('');
      setPriority('MEDIUM');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <label htmlFor="title">Tiêu đề nhiệm vụ *</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập tiêu đề nhiệm vụ..."
          required
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Mô tả (tùy chọn)</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả chi tiết nhiệm vụ..."
          maxLength={500}
          rows={3}
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority">Độ ưu tiên</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="HIGH">🔴 Cao</option>
          <option value="MEDIUM">🟡 Trung bình</option>
          <option value="LOW">🟢 Thấp</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
          ✅ Thêm nhiệm vụ
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            ❌ Hủy
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;