/**
 * Skilledcampus - reviews.js
 * Handles post-completion ratings, reviews, duplicate review prevention, and aggregate rating calculation.
 */

const Reviews = {
  getAll() {
    return Storage.get(DB.KEYS.REVIEWS, []);
  },

  getByFreelancer(freelancerId) {
    return this.getAll().filter(r => r.freelancerId === freelancerId);
  },

  hasProjectReview(projectId) {
    const list = this.getAll();
    return list.some(r => r.projectId === projectId);
  },

  submitReview({ projectId, freelancerId, rating, feedback }) {
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: 'Must be logged in to leave a review.' };
    }

    const project = Projects.getById(projectId);
    if (!project) {
      return { success: false, message: 'Project not found.' };
    }

    if (project.status !== 'Completed') {
      return { success: false, message: 'Only fully completed projects can be reviewed.' };
    }

    if (this.hasProjectReview(projectId)) {
      return { success: false, message: 'A review has already been submitted for this project.' };
    }

    const numericRating = Math.min(5, Math.max(1, parseInt(rating, 10)));
    const cleanFeedback = String(feedback || '').trim();

    if (!cleanFeedback) {
      return { success: false, message: 'Please share a brief written feedback for the freelancer.' };
    }

    const reviews = this.getAll();
    const newReview = {
      id: Storage.generateId('rev'),
      projectId,
      freelancerId,
      freelancerName: project.freelancerName,
      clientId: currentUser.id,
      clientName: currentUser.fullName,
      rating: numericRating,
      feedback: cleanFeedback,
      createdAt: new Date().toISOString()
    };

    reviews.unshift(newReview);
    Storage.set(DB.KEYS.REVIEWS, reviews);

    // Update project flag
    Projects.getById(projectId); // verify
    const projects = Storage.get(DB.KEYS.PROJECTS, []);
    const projIdx = projects.findIndex(p => p.id === projectId);
    if (projIdx !== -1) {
      projects[projIdx].hasReview = true;
      Storage.set(DB.KEYS.PROJECTS, projects);
    }

    // Re-calculate freelancer average rating
    this.updateFreelancerRating(freelancerId);

    // Notify freelancer
    Notifications.create({
      userId: freelancerId,
      type: 'new_review',
      title: 'New Client Review Received ⭐',
      message: `${currentUser.fullName} rated you ${numericRating} Stars: "${cleanFeedback.slice(0, 50)}..."`,
      link: 'freelancer-profile.html'
    });

    return { success: true, review: newReview };
  },

  updateFreelancerRating(freelancerId) {
    const userReviews = this.getByFreelancer(freelancerId);
    if (userReviews.length === 0) return;

    const totalStars = userReviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = parseFloat((totalStars / userReviews.length).toFixed(1));

    const users = Storage.get(DB.KEYS.USERS, []);
    const user = users.find(u => u.id === freelancerId);
    if (user) {
      user.rating = avg;
      user.reviewsCount = userReviews.length;
      Storage.set(DB.KEYS.USERS, users);
    }
  }
};

window.Reviews = Reviews;
