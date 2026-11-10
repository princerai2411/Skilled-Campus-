/**
 * Skilledcampus - projects.js
 * Project tracking, milestone updates, submissions, revisions, completion confirmations, and deadline flags.
 */

const Projects = {
  STATUSES: [
    'Not Started',
    'In Progress',
    'Submitted',
    'Revision Requested',
    'Completed',
    'Cancelled'
  ],

  getAll() {
    return Storage.get(DB.KEYS.PROJECTS, []);
  },

  getById(id) {
    if (!id) return null;
    const projects = this.getAll();
    return projects.find(p => p.id === id) || null;
  },

  getUserProjects(userId) {
    return this.getAll().filter(p => p.clientId === userId || p.freelancerId === userId);
  },

  create(data) {
    const projects = this.getAll();
    const newProject = {
      id: Storage.generateId('proj'),
      title: data.title,
      gigId: data.gigId || null,
      clientId: data.clientId,
      clientName: data.clientName,
      freelancerId: data.freelancerId,
      freelancerName: data.freelancerName,
      budget: parseFloat(data.budget) || 0,
      deadline: data.deadline,
      progress: 0,
      status: 'Not Started',
      notes: 'Project space initialized. Ready for requirements kickoff.',
      submissionLink: '',
      revisionNotes: '',
      createdAt: new Date().toISOString(),
      completedAt: null,
      hasReview: false
    };

    projects.unshift(newProject);
    Storage.set(DB.KEYS.PROJECTS, projects);
    return newProject;
  },

  updateProgress(id, progress, notes = '') {
    const projects = this.getAll();
    const project = projects.find(p => p.id === id);
    if (!project) return { success: false, message: 'Project not found' };

    project.progress = Math.min(100, Math.max(0, parseInt(progress, 10)));
    if (notes) project.notes = notes;
    if (project.status === 'Not Started' && project.progress > 0) {
      project.status = 'In Progress';
    }

    Storage.set(DB.KEYS.PROJECTS, projects);

    // Notify client about milestone update
    Notifications.create({
      userId: project.clientId,
      type: 'project_updated',
      title: 'Project Progress Updated',
      message: `${project.freelancerName} updated progress on "${project.title}" to ${project.progress}%.`,
      link: 'my-projects.html'
    });

    return { success: true, project };
  },

  submitWork(id, submissionLink, submissionNotes = '') {
    const projects = this.getAll();
    const project = projects.find(p => p.id === id);
    if (!project) return { success: false, message: 'Project not found' };

    project.status = 'Submitted';
    project.progress = 100;
    project.submissionLink = submissionLink;
    if (submissionNotes) project.notes = submissionNotes;

    Storage.set(DB.KEYS.PROJECTS, projects);

    // Notify client
    Notifications.create({
      userId: project.clientId,
      type: 'work_submitted',
      title: 'Work Submitted for Review! 📦',
      message: `${project.freelancerName} has submitted deliverable files for "${project.title}". Please verify.`,
      link: 'my-projects.html'
    });

    return { success: true, project };
  },

  requestRevision(id, revisionReason) {
    const projects = this.getAll();
    const project = projects.find(p => p.id === id);
    if (!project) return { success: false, message: 'Project not found' };

    project.status = 'Revision Requested';
    project.revisionNotes = revisionReason;

    Storage.set(DB.KEYS.PROJECTS, projects);

    // Notify freelancer
    Notifications.create({
      userId: project.freelancerId,
      type: 'revision_requested',
      title: 'Revision Requested ✏️',
      message: `${project.clientName} requested modifications on "${project.title}": "${revisionReason}"`,
      link: 'my-projects.html'
    });

    return { success: true, project };
  },

  confirmCompletion(id) {
    const projects = this.getAll();
    const project = projects.find(p => p.id === id);
    if (!project) return { success: false, message: 'Project not found' };

    project.status = 'Completed';
    project.progress = 100;
    project.completedAt = new Date().toISOString();

    Storage.set(DB.KEYS.PROJECTS, projects);

    // Increment completed projects counter on freelancer profile
    const users = Storage.get(DB.KEYS.USERS, []);
    const fUser = users.find(u => u.id === project.freelancerId);
    if (fUser) {
      fUser.completedProjectsCount = (fUser.completedProjectsCount || 0) + 1;
      Storage.set(DB.KEYS.USERS, users);
    }

    // Notify freelancer
    Notifications.create({
      userId: project.freelancerId,
      type: 'project_completed',
      title: 'Project Completed & Approved! 🎉',
      message: `${project.clientName} confirmed completion for "${project.title}". Earnings credited to demo balance!`,
      link: 'my-projects.html'
    });

    return { success: true, project };
  },

  isOverdue(deadline) {
    if (!deadline) return false;
    const deadlineDate = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return deadlineDate < today;
  }
};

window.Projects = Projects;
