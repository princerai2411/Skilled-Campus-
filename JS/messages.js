/**
 * Skilledcampus - messages.js
 * In-browser simulated chat system with conversation threads, persistent chat bubbles, and auto-reply simulation.
 */

const Messages = {
  getAll() {
    return Storage.get(DB.KEYS.MESSAGES, []);
  },

  getThreadId(userA, userB) {
    return [userA, userB].sort().join('_');
  },

  getConversationThreads(currentUserId) {
    const all = this.getAll();
    const threadsMap = {};

    all.forEach(msg => {
      if (msg.senderId === currentUserId || msg.receiverId === currentUserId) {
        const partnerId = msg.senderId === currentUserId ? msg.receiverId : msg.senderId;
        const partnerName = msg.senderId === currentUserId ? msg.receiverName : msg.senderName;
        const threadId = msg.threadId || this.getThreadId(currentUserId, partnerId);

        if (!threadsMap[threadId] || new Date(msg.timestamp) > new Date(threadsMap[threadId].lastMessageTime)) {
          threadsMap[threadId] = {
            threadId,
            partnerId,
            partnerName,
            lastMessage: msg.text,
            lastMessageTime: msg.timestamp,
            unread: msg.receiverId === currentUserId && !msg.read
          };
        }
      }
    });

    return Object.values(threadsMap).sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));
  },

  getThreadMessages(threadId) {
    const all = this.getAll();
    return all.filter(m => m.threadId === threadId).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  },

  sendMessage({ senderId, receiverId, text }) {
    if (!senderId || !receiverId || !text.trim()) {
      return { success: false, message: 'Invalid message parameters' };
    }

    const users = Storage.get(DB.KEYS.USERS, []);
    const sender = users.find(u => u.id === senderId);
    const receiver = users.find(u => u.id === receiverId);

    const threadId = this.getThreadId(senderId, receiverId);
    const messages = this.getAll();

    const newMsg = {
      id: Storage.generateId('msg'),
      threadId,
      senderId,
      senderName: sender ? sender.fullName : 'Student',
      receiverId,
      receiverName: receiver ? receiver.fullName : 'Campus Peer',
      text: text.trim(),
      timestamp: new Date().toISOString(),
      read: false
    };

    messages.push(newMsg);
    Storage.set(DB.KEYS.MESSAGES, messages);

    // Notify receiver
    Notifications.create({
      userId: receiverId,
      type: 'new_message',
      title: `Message from ${newMsg.senderName}`,
      message: text.length > 60 ? text.slice(0, 60) + '...' : text,
      link: `messages.html?partnerId=${senderId}`
    });

    return { success: true, message: newMsg };
  },

  markThreadAsRead(threadId, currentUserId) {
    const messages = this.getAll();
    let updated = false;

    messages.forEach(m => {
      if (m.threadId === threadId && m.receiverId === currentUserId && !m.read) {
        m.read = true;
        updated = true;
      }
    });

    if (updated) {
      Storage.set(DB.KEYS.MESSAGES, messages);
    }
    return updated;
  }
};

window.Messages = Messages;
