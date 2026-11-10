/**
 * Skilledcampus - search.js
 * Fast client-side multi-parameter search & filtering engine for Gigs and Freelancers.
 */

const Search = {
  filterGigs(gigs, { query = '', category = 'All', maxBudget = null, sortBy = 'latest' } = {}) {
    let results = [...gigs];

    // Text search (Title, Description, Skills)
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      results = results.filter(g => {
        const titleMatch = g.title.toLowerCase().includes(q);
        const descMatch = g.description.toLowerCase().includes(q);
        const skillMatch = (g.requiredSkills || []).some(s => s.toLowerCase().includes(q));
        const clientMatch = (g.clientName || '').toLowerCase().includes(q);
        return titleMatch || descMatch || skillMatch || clientMatch;
      });
    }

    // Category filter
    if (category && category !== 'All') {
      results = results.filter(g => g.category === category);
    }

    // Budget filter
    if (maxBudget && !isNaN(parseFloat(maxBudget)) && parseFloat(maxBudget) > 0) {
      results = results.filter(g => g.budget <= parseFloat(maxBudget));
    }

    // Sorting
    if (sortBy === 'latest') {
      results.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
    } else if (sortBy === 'budget_high') {
      results.sort((a, b) => b.budget - a.budget);
    } else if (sortBy === 'budget_low') {
      results.sort((a, b) => a.budget - b.budget);
    } else if (sortBy === 'deadline') {
      results.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }

    return results;
  },

  filterFreelancers(freelancers, { query = '', skill = 'All', availability = 'All', sortBy = 'rating' } = {}) {
    let results = [...freelancers];

    // Text search (Name, Bio, Skills, College)
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      results = results.filter(f => {
        const nameMatch = f.fullName.toLowerCase().includes(q);
        const bioMatch = (f.bio || '').toLowerCase().includes(q);
        const skillMatch = (f.skills || []).some(s => s.toLowerCase().includes(q));
        const collegeMatch = (f.college || '').toLowerCase().includes(q);
        return nameMatch || bioMatch || skillMatch || collegeMatch;
      });
    }

    // Skill filter
    if (skill && skill !== 'All') {
      results = results.filter(f => (f.skills || []).includes(skill));
    }

    // Availability filter
    if (availability && availability !== 'All') {
      results = results.filter(f => f.availability === availability);
    }

    // Sorting
    if (sortBy === 'rating') {
      results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'rate_low') {
      results.sort((a, b) => (a.hourlyRate || 0) - (b.hourlyRate || 0));
    } else if (sortBy === 'rate_high') {
      results.sort((a, b) => (b.hourlyRate || 0) - (a.hourlyRate || 0));
    } else if (sortBy === 'projects') {
      results.sort((a, b) => (b.completedProjectsCount || 0) - (a.completedProjectsCount || 0));
    }

    return results;
  }
};

window.Search = Search;
