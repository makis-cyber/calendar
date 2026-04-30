import { useEffect, useState } from 'react';

const emptyTask = {
  title: '',
  description: '',
  reminderTime: '',
  completed: false,
};

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || '',
        reminderTime: editingTask.reminderTime,
        completed: editingTask.completed,
      });
    } else {
      setForm(emptyTask);
    }
  }, [editingTask]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.reminderTime) return;
    onSubmit({ ...form, title: form.title.trim() });
    if (!editingTask) setForm(emptyTask);
  };

  return (
    <section className="card">
      <h2>{editingTask ? 'Edit Task' : 'Add Task'}</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Task title"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          required
        />
        <textarea
          className="input"
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
        />
        <input
          className="input"
          type="time"
          value={form.reminderTime}
          onChange={(e) => handleChange('reminderTime', e.target.value)}
          required
        />
        <div className="form-actions">
          <button className="btn primary" type="submit">
            {editingTask ? 'Save Changes' : 'Add Task'}
          </button>
          {editingTask && (
            <button className="btn" type="button" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
