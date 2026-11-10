/**
 * Skilledcampus - notifications.js
 * Manages in-app notifications, badge updates, and read states.
 */

const Notifications = {
  getAll(userId = null) {
    const list = Storage.get(DB.KEYS.NOTIFICATIONS, []);
    if (!userId) {
      const cur = Auth.getCurrentUser();
      userId = cur ? cur.id : null;
    }
    if (!userId) return [];
    return list.filter(n => n.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getUnreadCount(userId = null) {
    const notifs = this.getAll(userId);
    return notifs.filter(n => !n.read).length;
  },

  create({ userId, type, title, message, link = '#' }) {
    if (!userId) return false;
    const list = Storage.get(DB.KEYS.NOTIFICATIONS, []);
    const newNotif = {
      id: Storage.generateId('notif'),
      userId,
      type: type || 'system',
      title,
      message,
      link,
      read: false,
      createdAt: new Date().toISOString()
    };
    list.unshift(newNotif);
    Storage.set(DB.KEYS.NOTIFICATIONS, list);
    return newNotif;
  },

  markAsRead(id) {
    const list = Storage.get(DB.KEYS.NOTIFICATIONS, []);
    const target = list.find(n => n.id === id);
    if (target) {
      target.read = true;
      Storage.set(DB.KEYS.NOTIFICATIONS, list);
      return true;
    }
    return false;
  },

  markAllAsRead(userId = null) {
    if (!userId) {
      const cur = Auth.getCurrentUser();
      userId = cur ? cur.id : null;
    }
    if (!userId) return false;
    const list = Storage.get(DB.KEYS.NOTIFICATIONS, []);
    list.forEach(n => {
      if (n.userId === userId) n.read = true;
    });
    Storage.set(DB.KEYS.NOTIFICATIONS, list);
    return true;
  },

  clearAll(userId = null) {
    if (!userId) {
      const cur = Auth.getCurrentUser();
      userId = cur ? cur.id : null;
    }
    if (!userId) return false;
    let list = Storage.get(DB.KEYS.NOTIFICATIONS, []);
    list = list.filter(n => n.userId !== userId);
    Storage.set(DB.KEYS.NOTIFICATIONS, list);
    return true;
  }
};

window.Notifications = Notifications;
