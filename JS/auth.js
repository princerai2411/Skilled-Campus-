/**
 * Skilledcampus - auth.js
 * Handles user authentication state, registration, login, logout, and access guards.
 */

const Auth = {
  getCurrentUser() {
    return Storage.get(DB.KEYS.CURRENT_USER, null);
  },

  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },

  setCurrentUser(user) {
    if (user) {
      // Never store raw password in current session object for cleanliness
      const sanitizedUser = { ...user };
      delete sanitizedUser.password;
      Storage.set(DB.KEYS.CURRENT_USER, sanitizedUser);
    } else {
      Storage.remove(DB.KEYS.CURRENT_USER);
    }
  },

  login(email, password) {
    const users = Storage.get(DB.KEYS.USERS, []);
    const cleanEmail = String(email).trim().toLowerCase();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { success: false, message: 'No registered student account found with this email.' };
    }

    if (user.password !== password) {
      return { success: false, message: 'Incorrect password. (Hint for demo: "password123")' };
    }

    this.setCurrentUser(user);
    return { success: true, user };
  },

  register(userData) {
    const users = Storage.get(DB.KEYS.USERS, []);
    const cleanEmail = String(userData.email).trim().toLowerCase();

    // Check duplicate email
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: 'An account with this email address already exists.' };
    }

    const newUser = {
      id: Storage.generateId('usr'),
      fullName: userData.fullName.trim(),
      email: cleanEmail,
      college: userData.college.trim(),
      studentId: userData.studentId ? userData.studentId.trim() : 'ID-' + Math.floor(1000 + Math.random() * 9000),
      course: userData.course.trim(),
      yearOfStudy: userData.yearOfStudy,
      password: userData.password,
      role: userData.role || 'Campus Freelancer',
      bio: userData.bio || `Student at ${userData.college.trim()} eager to collaborate on projects.`,
      hourlyRate: parseInt(userData.hourlyRate, 10) || 300,
      availability: 'Available',
      skills: Array.isArray(userData.skills) ? userData.skills : (userData.skills ? userData.skills.split(',').map(s => s.trim()) : ['General']),
      profilePicture: userData.profilePicture || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userData.fullName)}`,
      rating: 5.0,
      reviewsCount: 0,
      completedProjectsCount: 0,
      createdAt: new Date().toISOString(),
      portfolios: []
    };

    users.push(newUser);
    Storage.set(DB.KEYS.USERS, users);
    this.setCurrentUser(newUser);

    // Create welcome notification
    Notifications.create({
      userId: newUser.id,
      type: 'system',
      title: 'Welcome to Skilledcampus! 🎓',
      message: 'Your profile has been created. Start exploring gigs or post an opportunity for fellow students.',
      link: 'dashboard.html'
    });

    return { success: true, user: newUser };
  },

  logout() {
    this.setCurrentUser(null);
    window.location.href = 'login.html';
  },

  requireAuth() {
    if (!this.isLoggedIn()) {
      // Determine relative path based on location
      const isPagesFolder = window.location.pathname.includes('/pages/');
      const loginUrl = isPagesFolder ? 'login.html' : 'pages/login.html';
      window.location.href = loginUrl;
      return false;
    }
    return true;
  },

  redirectIfLoggedIn() {
    if (this.isLoggedIn()) {
      const isPagesFolder = window.location.pathname.includes('/pages/');
      const dashUrl = isPagesFolder ? 'dashboard.html' : 'pages/dashboard.html';
      window.location.href = dashUrl;
      return true;
    }
    return false;
  }
};

window.Auth = Auth;
