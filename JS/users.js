/**
 * Skilledcampus - users.js
 * Student profile management, skill updates, portfolio attachments, and profile stats calculation.
 */

const Users = {
  getAll() {
    return Storage.get(DB.KEYS.USERS, []);
  },

  getById(id) {
    if (!id) return null;
    const users = this.getAll();
    return users.find(u => u.id === id) || null;
  },

  updateProfile(id, updatedFields) {
    const users = this.getAll();
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return { success: false, message: 'User not found' };

    // Disallow overwriting password through profile editor
    delete updatedFields.password;
    delete updatedFields.id;

    users[index] = { ...users[index], ...updatedFields };
    Storage.set(DB.KEYS.USERS, users);

    // If updating current user, refresh session
    const current = Auth.getCurrentUser();
    if (current && current.id === id) {
      Auth.setCurrentUser(users[index]);
    }

    return { success: true, user: users[index] };
  },

  calculateProfileCompletion(user) {
    if (!user) return 0;
    const fields = [
      Boolean(user.fullName),
      Boolean(user.college),
      Boolean(user.course),
      Boolean(user.bio && user.bio.length > 20),
      Boolean(user.skills && user.skills.length > 0),
      Boolean(user.hourlyRate && user.hourlyRate > 0),
      Boolean(user.profilePicture),
      Boolean(user.portfolios && user.portfolios.length > 0)
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  },

  addPortfolioItem(userId, item) {
    const users = this.getAll();
    const user = users.find(u => u.id === userId);
    if (!user) return false;

    if (!Array.isArray(user.portfolios)) {
      user.portfolios = [];
    }

    const newItem = {
      id: Storage.generateId('port'),
      title: item.title,
      desc: item.desc || '',
      link: item.link || '',
      image: item.image || 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString()
    };

    user.portfolios.unshift(newItem);
    Storage.set(DB.KEYS.USERS, users);

    const current = Auth.getCurrentUser();
    if (current && current.id === userId) {
      Auth.setCurrentUser(user);
    }

    return newItem;
  },

  removePortfolioItem(userId, portfolioId) {
    const users = this.getAll();
    const user = users.find(u => u.id === userId);
    if (!user || !user.portfolios) return false;

    user.portfolios = user.portfolios.filter(p => p.id !== portfolioId);
    Storage.set(DB.KEYS.USERS, users);

    const current = Auth.getCurrentUser();
    if (current && current.id === userId) {
      Auth.setCurrentUser(user);
    }
    return true;
  }
};

window.Users = Users;
