/**
 * Skilledcampus - applications.js
 * Handles gig applications submission, status updates, rejection, acceptance, and auto-project creation.
 */

const Applications = {
  getAll() {
    return Storage.get(DB.KEYS.APPLICATIONS, []);
  },

  getById(id) {
    if (!id) return null;
    const apps = this.getAll();
    return apps.find(a => a.id === id) || null;
  },

  getByGig(gigId) {
    return this.getAll().filter(a => a.gigId === gigId);
  },

  getByFreelancer(userId) {
    return this.getAll().filter(a => a.freelancerId === userId);
  },

  hasAlreadyApplied(gigId, userId) {
    const apps = this.getAll();
    return apps.some(a => a.gigId === gigId && a.freelancerId === userId && a.status !== 'Withdrawn');
  },

  apply(appData) {
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: 'Please login to apply for this gig.' };
    }

    const gig = Gigs.getById(appData.gigId);
    if (!gig) {
      return { success: false, message: 'Gig does not exist.' };
    }

    if (gig.clientId === currentUser.id) {
      return { success: false, message: 'You cannot apply to your own posted gig!' };
    }

    if (this.hasAlreadyApplied(appData.gigId, currentUser.id)) {
      return { success: false, message: 'You have already applied for this gig.' };
    }

    const applications = this.getAll();
    const newApplication = {
      id: Storage.generateId('app'),
      gigId: gig.id,
      gigTitle: gig.title,
      freelancerId: currentUser.id,
      freelancerName: currentUser.fullName,
      freelancerEmail: currentUser.email,
      freelancerCollege: currentUser.college,
      clientId: gig.clientId,
      intro: appData.intro.trim(),
      relevantSkills: Array.isArray(appData.relevantSkills) ? appData.relevantSkills : [appData.relevantSkills],
      experience: appData.experience.trim(),
      proposedBudget: parseFloat(appData.proposedBudget) || gig.budget,
      expectedDays: parseInt(appData.expectedDays, 10) || 7,
      status: 'Pending', // Pending, Accepted, Rejected, Withdrawn
      appliedAt: new Date().toISOString()
    };

    applications.unshift(newApplication);
    Storage.set(DB.KEYS.APPLICATIONS, applications);

    // Update applicant count on gig
    const updatedCount = (gig.applicantsCount || 0) + 1;
    Gigs.update(gig.id, { applicantsCount: updatedCount });

    // Notify the gig owner (client)
    Notifications.create({
      userId: gig.clientId,
      type: 'new_application',
      title: 'New Applicant for Your Gig! 📩',
      message: `${currentUser.fullName} applied for "${gig.title}". Proposed: ₹${newApplication.proposedBudget}.`,
      link: `my-applications.html?gigId=${gig.id}`
    });

    return { success: true, application: newApplication };
  },

  withdraw(id) {
    const apps = this.getAll();
    const app = apps.find(a => a.id === id);
    if (!app) return { success: false, message: 'Application not found' };

    if (app.status === 'Accepted') {
      return { success: false, message: 'Cannot withdraw an accepted application. Please coordinate with client.' };
    }

    app.status = 'Withdrawn';
    Storage.set(DB.KEYS.APPLICATIONS, apps);
    return { success: true };
  },

  accept(id) {
    const apps = this.getAll();
    const app = apps.find(a => a.id === id);
    if (!app) return { success: false, message: 'Application not found' };

    app.status = 'Accepted';
    Storage.set(DB.KEYS.APPLICATIONS, apps);

    const gig = Gigs.getById(app.gigId);

    // Calculate deadline date based on expected days
    const deadlineDate = new Date();
    deadlineDate.setDate(deadlineDate.getDate() + (app.expectedDays || 7));
    const deadlineStr = deadlineDate.toISOString().split('T')[0];

    // Automatically create a new active project!
    const newProject = Projects.create({
      title: app.gigTitle,
      gigId: app.gigId,
      clientId: app.clientId,
      clientName: gig ? gig.clientName : 'Campus Client',
      freelancerId: app.freelancerId,
      freelancerName: app.freelancerName,
      budget: app.proposedBudget,
      deadline: deadlineStr
    });

    // Notify freelancer
    Notifications.create({
      userId: app.freelancerId,
      type: 'application_accepted',
      title: 'Application Accepted! 🚀',
      message: `Congratulations! Your proposal for "${app.gigTitle}" was accepted. Work space is ready.`,
      link: 'my-projects.html'
    });

    return { success: true, project: newProject };
  },

  reject(id) {
    const apps = this.getAll();
    const app = apps.find(a => a.id === id);
    if (!app) return { success: false, message: 'Application not found' };

    app.status = 'Rejected';
    Storage.set(DB.KEYS.APPLICATIONS, apps);

    // Notify freelancer
    Notifications.create({
      userId: app.freelancerId,
      type: 'application_rejected',
      title: 'Application Update',
      message: `Your application for "${app.gigTitle}" was not selected. Keep exploring opportunities!`,
      link: 'my-applications.html'
    });

    return { success: true };
  }
};

window.Applications = Applications;
