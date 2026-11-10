/**
 * Skilledcampus - gigs.js
 * Handles gig marketplace browsing, posting, editing, bookmarks, and filtering.
 */

const Gigs = {
  CATEGORIES: [
    'Web Development',
    'App Development',
    'Graphic Designing',
    'Video Editing',
    'Content Writing',
    'Photography',
    'UI/UX Designing',
    'Digital Marketing',
    'Data Entry',
    'Academic and Technical Assistance'
  ],

  getAll() {
    return Storage.get(DB.KEYS.GIGS, []);
  },

  getById(id) {
    if (!id) return null;
    const gigs = this.getAll();
    return gigs.find(g => g.id === id) || null;
  },

  create(gigData) {
    const gigs = this.getAll();
    const currentUser = Auth.getCurrentUser();

    if (!currentUser) {
      return { success: false, message: 'You must be logged in to post a gig.' };
    }

    const newGig = {
      id: Storage.generateId('gig'),
      title: gigData.title.trim(),
      description: gigData.description.trim(),
      category: gigData.category,
      requiredSkills: Array.isArray(gigData.requiredSkills)
        ? gigData.requiredSkills
        : gigData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
      budget: parseFloat(gigData.budget),
      deadline: gigData.deadline,
      projectType: gigData.projectType || 'Fixed Price',
      freelancersNeeded: parseInt(gigData.freelancersNeeded, 10) || 1,
      clientId: currentUser.id,
      clientName: currentUser.fullName,
      clientCollege: currentUser.college,
      postedDate: new Date().toISOString(),
      status: 'Open',
      applicantsCount: 0
    };

    gigs.unshift(newGig);
    Storage.set(DB.KEYS.GIGS, gigs);

    // Create confirmation notification for poster
    Notifications.create({
      userId: currentUser.id,
      type: 'gig_posted',
      title: 'Gig Posted Successfully 📢',
      message: `Your gig "${newGig.title}" is now live in the campus marketplace.`,
      link: `gig-details.html?id=${newGig.id}`
    });

    return { success: true, gig: newGig };
  },

  update(id, updatedFields) {
    const gigs = this.getAll();
    const index = gigs.findIndex(g => g.id === id);
    if (index === -1) return { success: false, message: 'Gig not found' };

    gigs[index] = { ...gigs[index], ...updatedFields };
    Storage.set(DB.KEYS.GIGS, gigs);
    return { success: true, gig: gigs[index] };
  },

  delete(id) {
    let gigs = this.getAll();
    const gig = gigs.find(g => g.id === id);
    if (!gig) return false;

    gigs = gigs.filter(g => g.id !== id);
    Storage.set(DB.KEYS.GIGS, gigs);
    return true;
  },

  closeApplications(id) {
    return this.update(id, { status: 'Closed' });
  },

  // Bookmark Management
  getBookmarks() {
    return Storage.get(DB.KEYS.BOOKMARKS, []);
  },

  isBookmarked(gigId) {
    const bookmarks = this.getBookmarks();
    return bookmarks.includes(gigId);
  },

  toggleBookmark(gigId) {
    let bookmarks = this.getBookmarks();
    let isAdded = false;
    if (bookmarks.includes(gigId)) {
      bookmarks = bookmarks.filter(id => id !== gigId);
      isAdded = false;
    } else {
      bookmarks.push(gigId);
      isAdded = true;
    }
    Storage.set(DB.KEYS.BOOKMARKS, bookmarks);
    return { bookmarked: isAdded, total: bookmarks.length };
  }
};

window.Gigs = Gigs;
