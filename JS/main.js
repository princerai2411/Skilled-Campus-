/**
 * Skilledcampus - main.js
 * Core application controller, dynamic navigation bar injector, toast notifications, and global helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure DB is initialized
  if (window.DB) {
    DB.init();
  }

  // Render header navbar and footer automatically across pages
  renderCommonUI();

  // Attach global click listener to close dropdowns
  document.addEventListener('click', (e) => {
    const userMenu = document.querySelector('.user-menu-wrapper');
    const dropdown = document.getElementById('userDropdown');
    if (userMenu && dropdown && !userMenu.contains(e.target)) {
      dropdown.classList.remove('show');
    }
  });
});

/**
 * Common Navigation and Footer Builder
 */
function renderCommonUI() {
  const isPagesFolder = window.location.pathname.includes('/pages/');
  const rootPrefix = isPagesFolder ? '../' : './';
  const pagesPrefix = isPagesFolder ? '' : 'pages/';

  // 1. Render Top Demo Simulation Warning Bar
  const existingBanner = document.querySelector('.demo-banner');
  if (!existingBanner && document.body) {
    const banner = document.createElement('div');
    banner.className = 'demo-banner';
    banner.innerHTML = `
      <span>💡 <strong>College Project Prototype:</strong> LocalStorage simulated data only. No live backend or identity verification.</span>
    `;
    document.body.insertBefore(banner, document.body.firstChild);
  }

  // 2. Render Navbar if placeholder exists or top element is header
  const navContainer = document.getElementById('mainNavbar');
  if (navContainer) {
    const currentUser = window.Auth ? Auth.getCurrentUser() : null;
    const unreadCount = window.Notifications ? Notifications.getUnreadCount() : 0;
    const activePage = window.location.pathname.split('/').pop() || 'index.html';

    let userSection = '';
    if (currentUser) {
      userSection = `
        <div class="nav-actions">
          <a href="${pagesPrefix}messages.html" class="nav-icon-btn" title="Messages">
            💬
          </a>
          <a href="${pagesPrefix}notifications.html" class="nav-icon-btn" title="Notifications">
            🔔
            ${unreadCount > 0 ? `<span class="badge-count">${unreadCount}</span>` : ''}
          </a>

          <div class="user-menu-wrapper">
            <div class="user-profile-pill" onclick="toggleUserDropdown(event)">
              <div class="user-avatar">
                ${currentUser.profilePicture ? `<img src="${currentUser.profilePicture}" alt="${currentUser.fullName}">` : currentUser.fullName.charAt(0)}
              </div>
              <div class="user-info-brief">
                <span class="user-name-short">${currentUser.fullName.split(' ')[0]}</span>
                <span style="font-size: 0.7rem; color: var(--color-text-muted); display:flex; align-items:center; gap:3px;">
                  <span class="user-status-dot"></span> Online
                </span>
              </div>
              <span style="font-size: 0.7rem; margin-left: 2px;">▼</span>
            </div>

            <div class="user-dropdown" id="userDropdown">
              <div class="dropdown-header">
                <div class="dropdown-user-name">${currentUser.fullName}</div>
                <div class="dropdown-user-college">${currentUser.college || 'Student'}</div>
              </div>
              <a href="${pagesPrefix}dashboard.html" class="dropdown-item">📊 Dashboard</a>
              <a href="${pagesPrefix}freelancer-profile.html?id=${currentUser.id}" class="dropdown-item">👤 My Profile</a>
              <a href="${pagesPrefix}my-projects.html" class="dropdown-item">📁 My Projects</a>
              <a href="${pagesPrefix}my-applications.html" class="dropdown-item">📝 My Applications</a>
              <a href="${pagesPrefix}portfolio.html" class="dropdown-item">🎨 Portfolio Showcase</a>
              <a href="${pagesPrefix}settings.html" class="dropdown-item">⚙️ Settings</a>
              <div class="dropdown-divider"></div>
              <a href="javascript:void(0)" onclick="Auth.logout()" class="dropdown-item" style="color: var(--color-danger);">🚪 Logout</a>
            </div>
          </div>
        </div>
      `;
    } else {
      userSection = `
        <div class="nav-actions">
          <a href="${pagesPrefix}login.html" class="btn btn-secondary btn-sm">Log In</a>
          <a href="${pagesPrefix}register.html" class="btn btn-primary btn-sm">Get Started</a>
        </div>
      `;
    }

    navContainer.className = 'navbar';
    navContainer.innerHTML = `
      <div class="container nav-container">
        <a href="${rootPrefix}index.html" class="brand-logo">
          <div class="brand-icon">S</div>
          <span>Skilledcampus</span>
          <span class="brand-tag">Campus Beta</span>
        </a>

        <div class="nav-links" id="navLinks">
          <a href="${pagesPrefix}dashboard.html" class="nav-link ${activePage === 'dashboard.html' ? 'active' : ''}">Dashboard</a>
          <a href="${pagesPrefix}browse-gigs.html" class="nav-link ${activePage === 'browse-gigs.html' ? 'active' : ''}">Explore Gigs</a>
          <a href="${pagesPrefix}browse-freelancers.html" class="nav-link ${activePage === 'browse-freelancers.html' ? 'active' : ''}">Find Talent</a>
          <a href="${pagesPrefix}post-gig.html" class="nav-link ${activePage === 'post-gig.html' ? 'active' : ''}">+ Post Gig</a>
          <a href="${pagesPrefix}my-projects.html" class="nav-link ${activePage === 'my-projects.html' ? 'active' : ''}">Projects</a>
        </div>

        <div style="display:flex; align-items:center; gap:0.75rem;">
          ${userSection}
          <button class="mobile-menu-btn" aria-label="Toggle Menu" onclick="document.getElementById('navLinks').classList.toggle('mobile-open')">☰</button>
        </div>
      </div>
    `;
  }

  // 3. Render Footer if placeholder exists
  const footerContainer = document.getElementById('mainFooter');
  if (footerContainer) {
    footerContainer.className = 'footer';
    footerContainer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand-logo" style="margin-bottom: 0.5rem;">
              <div class="brand-icon">S</div>
              <span>Skilledcampus</span>
            </div>
            <p>Empowering college students to collaborate, build real-world portfolios, and earn through peer campus freelancing.</p>
          </div>
          <div>
            <h4 class="footer-title">Marketplace</h4>
            <ul class="footer-links">
              <li><a href="${pagesPrefix}browse-gigs.html">Browse Campus Gigs</a></li>
              <li><a href="${pagesPrefix}browse-freelancers.html">Find Student Freelancers</a></li>
              <li><a href="${pagesPrefix}post-gig.html">Post an Opportunity</a></li>
              <li><a href="${pagesPrefix}portfolio.html">Student Showcase</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Account & Tasks</h4>
            <ul class="footer-links">
              <li><a href="${pagesPrefix}dashboard.html">My Dashboard</a></li>
              <li><a href="${pagesPrefix}my-applications.html">Applications</a></li>
              <li><a href="${pagesPrefix}my-projects.html">Active Projects</a></li>
              <li><a href="${pagesPrefix}reviews.html">Campus Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Platform Integrity</h4>
            <p style="font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.75rem;">
              Frontend college prototype. Data stored in your browser's LocalStorage.
            </p>
            <a href="${pagesPrefix}settings.html" class="btn btn-secondary btn-sm">⚙️ Demo Settings & Reset</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2026 Skilledcampus. Built with Vanilla HTML5, CSS3 & JavaScript.</span>
          <span>Find skills. Share talent. Build together.</span>
        </div>
      </div>
    `;
  }
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('userDropdown');
  if (dropdown) {
    dropdown.classList.toggle('show');
  }
}

/**
 * Toast Notification System
 */
function showToast(message, type = 'primary') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'ℹ️';
  if (type === 'success') icon = '✅';
  if (type === 'error') icon = '❌';
  if (type === 'warning') icon = '⚠️';

  toast.innerHTML = `
    <span>${icon}</span>
    <div style="flex: 1;">${message}</div>
    <button onclick="this.parentElement.remove()" style="font-size:1.1rem; color:var(--color-text-light);">&times;</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

window.showToast = showToast;
window.renderCommonUI = renderCommonUI;
window.toggleUserDropdown = toggleUserDropdown;
