import { useEffect, useMemo, useRef, useState } from 'react';
import CalendarView from './components/CalendarView';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { loadTasks, saveTasks } from './utils/storage';
import {
  getCurrentTimeKey,
  getTodayDateKey,
  requestNotificationPermission,
  sendTaskNotification,
} from './utils/notifications';

function createTask(task) {
  return {
    ...task,
    id: crypto.randomUUID(),
  };
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey());
  const [tasksByDate, setTasksByDate] = useState(() => loadTasks());
  const [editingTask, setEditingTask] = useState(null);
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    saveTasks(tasksByDate);
  }, [tasksByDate]);

  useEffect(() => {
    const interval = setInterval(() => {
      const dateKey = getTodayDateKey();
      const currentTime = getCurrentTimeKey();
      const tasks = tasksByDate[dateKey] || [];

      tasks.forEach((task) => {
        const notificationKey = `${dateKey}-${task.id}-${task.reminderTime}`;
        if (
          !task.completed &&
          task.reminderTime === currentTime &&
          !notifiedRef.current.has(notificationKey)
        ) {
          sendTaskNotification(task, dateKey);
          notifiedRef.current.add(notificationKey);
        }
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [tasksByDate]);

  const tasksForDate = useMemo(() => tasksByDate[selectedDate] || [], [tasksByDate, selectedDate]);

  const updateDateTasks = (updater) => {
    setTasksByDate((prev) => {
      const oldTasks = prev[selectedDate] || [];
      const newTasks = updater(oldTasks);
      return { ...prev, [selectedDate]: newTasks };
    });
  };

  const addOrUpdateTask = (taskData) => {
    if (editingTask) {
      updateDateTasks((tasks) =>
        tasks.map((task) => (task.id === editingTask.id ? { ...task, ...taskData } : task))
      );
      setEditingTask(null);
      return;
    }

    updateDateTasks((tasks) => [...tasks, createTask(taskData)]);
  };

  const deleteTask = (taskId) => {
    updateDateTasks((tasks) => tasks.filter((task) => task.id !== taskId));
  };

  const toggleComplete = (taskId) => {
    updateDateTasks((tasks) =>
      tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  return (
    <main className="app">
      <header className="header">
        <h1>Daily Reminder Calendar</h1>
        <p>Plan your day and get notified on time.</p>
      </header>

      <div className="grid">
        <CalendarView selectedDate={selectedDate} onDateChange={setSelectedDate} />
        <TaskForm
          onSubmit={addOrUpdateTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />
      </div>

      <TaskList
        tasks={tasksForDate}
        onToggleComplete={toggleComplete}
        onEdit={setEditingTask}
        onDelete={deleteTask}
      />
    </main>
  );
}
