export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    return 'unsupported';
  }

  if (Notification.permission === 'default') {
    return Notification.requestPermission();
  }

  return Notification.permission;
}

export function sendTaskNotification(task, dateKey) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  new Notification(`Reminder: ${task.title}`, {
    body: `${dateKey} at ${task.reminderTime}${task.description ? `\n${task.description}` : ''}`,
    tag: `task-${task.id}`,
  });
}

export function getTodayDateKey() {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

export function getCurrentTimeKey() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
