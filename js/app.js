/**
 * Main Application Script (app.js)
 * Router, theme controller, global stats tracking, and search modal launcher.
 */

import { Storage } from './storage.js';
import { JobPortalComponent } from './components/jobPortal.js';
import { PrepNotesComponent } from './components/prepNotes.js';
import { CompanyGuidesComponent } from './components/companyGuides.js';
import { DSASheetComponent } from './components/dsaSheet.js';
import { ATSCheckerComponent } from './components/atsChecker.js';
import { MarketInsightsComponent } from './components/marketInsights.js';
import { JOBS_DATA } from './data/jobsData.js';
import { DSA_PROBLEMS } from './data/dsaSheetData.js';
import { COMPANIES_DATA } from './data/companiesData.js';

class App {
  constructor() {
    this.currentView = 'jobs'; // 'jobs', 'prep', 'companies', 'dsa', 'ats'
    this.authMode = 'login'; // 'login' or 'signup'
    this.initTheme();
    this.initNavigation();
    this.initGlobalSearch();
    this.initWelcomePortal();
    this.initAuthModal();
    this.updateUserProfileUI();
    this.updateStats();
    this.renderCurrentView();
  }

  initTheme() {
    const savedTheme = Storage.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeButtonUI(savedTheme);

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        Storage.setTheme(next);
        this.updateThemeButtonUI(next);
      });
    }
  }

  updateThemeButtonUI(theme) {
    const iconEl = document.getElementById('theme-toggle-icon');
    const textEl = document.getElementById('theme-toggle-text');
    if (theme === 'dark') {
      if (iconEl) iconEl.textContent = '☀️';
      if (textEl) textEl.textContent = 'Light Mode';
    } else {
      if (iconEl) iconEl.textContent = '🌙';
      if (textEl) textEl.textContent = 'Dark Mode';
    }
  }

  // Clean Static Welcome Screen Controls & Direct Actions
  initWelcomePortal() {
    const stage = document.getElementById('welcome-portal-stage');
    const user = Storage.getUserSession();

    // If user has an active session, hide the intro portal
    if (user && stage) {
      stage.classList.add('portal-hidden');
    }

    // Launch Workspace CTA button
    const launchBtn = document.getElementById('btn-launch-welcome');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => {
        this.openAuthModal('login');
      });
    }

    // 1-Click Recruiter Demo Button
    const recruiterBtn = document.getElementById('btn-welcome-recruiter');
    if (recruiterBtn) {
      recruiterBtn.addEventListener('click', () => {
        const recruiterUser = {
          name: 'Senior Tech Recruiter',
          email: 'recruiter.demo@apex18.tech',
          role: 'Talent Acquisition Partner',
          track: 'Tier-1 Hiring & ATS Screening',
          avatar: '👔'
        };
        Storage.setUserSession(recruiterUser);
        this.updateUserProfileUI();
        this.closeWelcomePortal('Welcome Recruiter! Demo access granted.');
      });
    }

    // Sign In / Register Secondary Button
    const signinBtn = document.getElementById('btn-welcome-signin');
    if (signinBtn) {
      signinBtn.addEventListener('click', () => {
        this.openAuthModal('login');
      });
    }

    // Direct Guest Access Button
    const guestBtn = document.getElementById('btn-welcome-guest');
    if (guestBtn) {
      guestBtn.addEventListener('click', () => {
        const guestUser = {
          name: 'Guest Explorer',
          email: 'guest.candidate@apex18.tech',
          role: 'Candidate Member',
          track: 'Full Stack Engineering',
          avatar: '🚀'
        };
        Storage.setUserSession(guestUser);
        this.updateUserProfileUI();
        this.closeWelcomePortal('Welcome Guest! Workspace unlocked.');
      });
    }

    // Top-Bar Welcome Portal Trigger (to re-open anytime)
    const portalTriggerBtn = document.getElementById('welcome-portal-trigger-btn');
    if (portalTriggerBtn) {
      portalTriggerBtn.addEventListener('click', () => {
        if (stage) {
          stage.classList.remove('portal-hidden');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    // Top-Bar Profile Widget click -> Open profile switcher dialog
    const profileWidget = document.getElementById('nav-user-profile-widget');
    if (profileWidget) {
      profileWidget.addEventListener('click', () => this.openProfileDetailsModal());
    }
  }

  // 100% Static Clean Enterprise Auth Modal Controller
  initAuthModal() {
    const authOverlay = document.getElementById('auth-modal-overlay');
    const closeBtn = document.getElementById('auth-modal-close');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const switchBtn = document.getElementById('auth-switch-btn');
    const recruiterFillBtn = document.getElementById('btn-quick-recruiter-fill');
    const guestBypassBtn = document.getElementById('btn-auth-guest-bypass');
    const eyeToggle = document.getElementById('password-eye-toggle');
    const passwordInput = document.getElementById('auth-password-input');
    const authForm = document.getElementById('auth-form');

    // Close button and Backdrop click
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeAuthModal());
    }
    if (authOverlay) {
      authOverlay.addEventListener('click', (e) => {
        if (e.target === authOverlay) this.closeAuthModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && authOverlay && authOverlay.classList.contains('open')) {
        this.closeAuthModal();
      }
    });

    // Mode Switchers
    if (tabLogin) tabLogin.addEventListener('click', () => this.setAuthMode('login'));
    if (tabSignup) tabSignup.addEventListener('click', () => this.setAuthMode('signup'));
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        this.setAuthMode(this.authMode === 'login' ? 'signup' : 'login');
      });
    }

    // Password Eye Visibility Toggle
    if (eyeToggle && passwordInput) {
      eyeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        eyeToggle.textContent = isPassword ? '🙈' : '👁️';
        eyeToggle.title = isPassword ? 'Hide password' : 'Show password';
      });
    }

    // Password Strength Real-time Analyzer in Sign-up Mode
    if (passwordInput) {
      passwordInput.addEventListener('input', (e) => {
        if (this.authMode !== 'signup') return;
        const val = e.target.value;
        const fill = document.getElementById('password-strength-fill');
        const label = document.getElementById('password-strength-label');
        if (!fill || !label) return;

        let score = 0;
        if (val.length >= 6) score += 25;
        if (/[A-Z]/.test(val)) score += 25;
        if (/[0-9]/.test(val)) score += 25;
        if (/[^A-Za-z0-9]/.test(val)) score += 25;

        fill.style.width = score + '%';
        if (score <= 25) {
          fill.style.backgroundColor = 'var(--accent-rose)';
          label.textContent = 'Security strength: Weak (Include uppercase, numbers & symbols)';
        } else if (score <= 50) {
          fill.style.backgroundColor = 'var(--accent-amber)';
          label.textContent = 'Security strength: Moderate';
        } else if (score <= 75) {
          fill.style.backgroundColor = 'var(--accent-cyan)';
          label.textContent = 'Security strength: Strong';
        } else {
          fill.style.backgroundColor = 'var(--accent-emerald)';
          label.textContent = 'Security strength: Protected 🛡️';
        }
      });
    }

    // 1-Click Recruiter Fill Action
    if (recruiterFillBtn) {
      recruiterFillBtn.addEventListener('click', () => {
        const emailInput = document.getElementById('auth-email-input');
        const passInput = document.getElementById('auth-password-input');
        if (emailInput) emailInput.value = 'recruiter.demo@apex18.tech';
        if (passInput) passInput.value = 'Apex18#CyberRecruiter2026';

        const recruiterUser = {
          name: 'Senior Tech Recruiter',
          email: 'recruiter.demo@apex18.tech',
          role: 'Talent Acquisition Lead',
          track: 'MNC Tech Hiring',
          avatar: '👔'
        };
        Storage.setUserSession(recruiterUser);
        this.updateUserProfileUI();
        this.closeAuthModal();
        this.closeWelcomePortal('Authenticated as Senior Tech Recruiter ⚡');
      });
    }

    // Guest Bypass Action
    if (guestBypassBtn) {
      guestBypassBtn.addEventListener('click', () => {
        const guestUser = {
          name: 'Guest Candidate',
          email: 'candidate@apex18.tech',
          role: 'Engineering Aspirant',
          track: 'Full Stack Track',
          avatar: '👨‍💻'
        };
        Storage.setUserSession(guestUser);
        this.updateUserProfileUI();
        this.closeAuthModal();
        this.closeWelcomePortal('Welcome Guest Candidate! Workspace ready.');
      });
    }

    // Direct Form Submit Handler -> Validate non-empty fields and enter workspace immediately
    const emailInputEl = document.getElementById('auth-email-input');
    if (emailInputEl) {
      emailInputEl.addEventListener('input', () => this.clearAuthError());
    }
    if (passwordInput) {
      passwordInput.addEventListener('input', () => this.clearAuthError());
    }

    if (authForm) {
      authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email-input')?.value.trim() || '';
        const password = document.getElementById('auth-password-input')?.value.trim() || '';

        if (!email || !password) {
          this.showAuthError('Please enter both your email address and password.');
          if (!email) {
            document.getElementById('auth-email-input')?.focus();
          } else {
            document.getElementById('auth-password-input')?.focus();
          }
          return;
        }

        this.clearAuthError();
        const name = document.getElementById('auth-name-input')?.value.trim() || (this.authMode === 'signup' ? 'New Candidate' : email.split('@')[0]);
        const track = document.getElementById('auth-target-track')?.value || 'SDE 1 - Full Stack';

        const user = {
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email: email,
          role: this.authMode === 'signup' ? 'Registered Candidate' : 'Verified Candidate',
          track: track,
          avatar: '👨‍💻'
        };

        Storage.setUserSession(user);
        this.updateUserProfileUI();
        this.closeAuthModal();
        this.closeWelcomePortal(`Identity Verified. Welcome aboard, ${user.name}!`);
      });
    }
  }

  showAuthError(message) {
    const errorEl = document.getElementById('auth-error-message');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  clearAuthError() {
    const errorEl = document.getElementById('auth-error-message');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  setAuthMode(mode) {
    this.authMode = mode;
    this.clearAuthError();
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const nameGroup = document.getElementById('signup-name-group');
    const roleGroup = document.getElementById('signup-role-group');
    const passStrength = document.getElementById('password-strength-container');
    const subtitle = document.getElementById('auth-card-subtitle');
    const submitBtn = document.getElementById('btn-auth-submit');
    const prompt = document.getElementById('auth-switch-prompt');
    const switchBtn = document.getElementById('auth-switch-btn');

    if (mode === 'signup') {
      if (tabLogin) tabLogin.classList.remove('active');
      if (tabSignup) tabSignup.classList.add('active');
      if (nameGroup) nameGroup.classList.remove('hidden');
      if (roleGroup) roleGroup.classList.remove('hidden');
      if (passStrength) passStrength.classList.remove('hidden');
      if (subtitle) subtitle.textContent = 'Create your placement candidate identity';
      if (submitBtn) submitBtn.innerHTML = '<span>Create Account</span>';
      if (prompt) prompt.textContent = 'Already have an identity?';
      if (switchBtn) switchBtn.textContent = 'Log In';
    } else {
      if (tabSignup) tabSignup.classList.remove('active');
      if (tabLogin) tabLogin.classList.add('active');
      if (nameGroup) nameGroup.classList.add('hidden');
      if (roleGroup) roleGroup.classList.add('hidden');
      if (passStrength) passStrength.classList.add('hidden');
      if (subtitle) subtitle.textContent = 'Authenticate your candidate workstation';
      if (submitBtn) submitBtn.innerHTML = '<span>Log In</span>';
      if (prompt) prompt.textContent = 'New to Apex18?';
      if (switchBtn) switchBtn.textContent = 'Create an Account';
    }
  }

  openAuthModal(mode = 'login') {
    this.setAuthMode(mode);
    const authOverlay = document.getElementById('auth-modal-overlay');
    if (authOverlay) {
      authOverlay.classList.add('open');
      setTimeout(() => {
        document.getElementById('auth-email-input')?.focus();
      }, 50);
    }
  }

  closeAuthModal() {
    const authOverlay = document.getElementById('auth-modal-overlay');
    if (authOverlay) authOverlay.classList.remove('open');
  }

  closeWelcomePortal(message = '') {
    const stage = document.getElementById('welcome-portal-stage');
    if (stage) stage.classList.add('portal-hidden');
  }

  // Direct Instant Transition
  triggerFluidTransition(callback) {
    if (callback) callback();
  }

  // Synchronize User Profile UI with Storage
  updateUserProfileUI() {
    const user = Storage.getUserSession() || { name: 'Guest Explorer', role: 'Candidate Member', avatar: '👨‍💻' };
    const nameEl = document.getElementById('nav-user-name');
    const avatarEl = document.getElementById('nav-avatar-icon');
    if (nameEl) nameEl.textContent = user.name;
    if (avatarEl) avatarEl.textContent = user.avatar || '👨‍💻';
  }

  // Profile Details & Sign Out Modal
  openProfileDetailsModal() {
    const user = Storage.getUserSession() || { name: 'Guest Explorer', email: 'guest@apex18.tech', role: 'Guest Candidate', track: 'Full Stack Engineering', avatar: '👨‍💻' };
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'profile-details-modal';
    modalOverlay.innerHTML = `
      <div class="modal-card card sm">
        <div class="modal-header">
          <h3>👤 Candidate Profile & Identity</h3>
          <button class="modal-close-btn">&times;</button>
        </div>
        <div class="modal-body text-center py-4">
          <div style="font-size: 3rem; margin-bottom: 10px;">${user.avatar || '👨‍💻'}</div>
          <h4>${user.name}</h4>
          <p class="text-cyan font-mono text-sm">${user.email}</p>
          <div class="badge badge-accent mt-2" style="display: inline-block;">${user.role || 'Tier-1 Candidate'}</div>
          <p class="text-muted text-xs mt-3">Target Track: <strong>${user.track || 'Full Stack SDE'}</strong></p>
        </div>
        <div class="modal-footer" style="display: flex; gap: 8px; justify-content: space-between;">
          <button id="btn-reopen-welcome" class="btn btn-outline btn-sm">🌟 Open Welcome Portal</button>
          <button id="btn-signout-user" class="btn btn-danger btn-sm">🚪 Switch / Sign Out</button>
        </div>
      </div>
    `;
    document.body.appendChild(modalOverlay);

    const close = () => modalOverlay.remove();
    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', close);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) close(); });

    modalOverlay.querySelector('#btn-reopen-welcome').addEventListener('click', () => {
      close();
      const stage = document.getElementById('welcome-portal-stage');
      if (stage) stage.classList.remove('portal-hidden');
    });

    modalOverlay.querySelector('#btn-signout-user').addEventListener('click', () => {
      close();
      Storage.clearUserSession();
      this.updateUserProfileUI();
      const stage = document.getElementById('welcome-portal-stage');
      if (stage) stage.classList.remove('portal-hidden');
      this.openAuthModal('login');
    });
  }

  initNavigation() {
    // Delegated click listener for all data-view elements
    document.addEventListener('click', (e) => {
      const viewEl = e.target.closest('[data-view]');
      if (viewEl) {
        e.preventDefault();
        const view = viewEl.dataset.view;
        if (view) {
          this.switchView(view);
        }
      }
    });

    // Custom event listener for opening specific DSA problems
    window.addEventListener('open-dsa-problem', (e) => {
      this.switchView('dsa');
      if (e.detail && e.detail.problemId) {
        DSASheetComponent.openCodeRunnerModal(e.detail.problemId);
      }
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('main-nav');
    if (menuBtn && navMenu) {
      menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
      });
    }
  }

  switchView(view) {
    this.currentView = view;
    document.querySelectorAll('[data-view]').forEach(link => {
      link.classList.toggle('active', link.dataset.view === view);
    });

    const navMenu = document.getElementById('main-nav');
    if (navMenu) navMenu.classList.remove('open');

    this.renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderCurrentView() {
    const viewContainer = document.getElementById('app-view-container');
    if (!viewContainer) return;

    // Safely unmount existing React root if present before rendering new view
    if (viewContainer._reactRoot) {
      try {
        viewContainer._reactRoot.unmount();
      } catch (err) {}
      viewContainer._reactRoot = null;
    }

    viewContainer.className = 'view-fade-in app-container';

    switch (this.currentView) {
      case 'jobs':
        JobPortalComponent.render(viewContainer, () => this.updateStats());
        break;
      case 'prep':
        PrepNotesComponent.render(viewContainer);
        break;
      case 'companies':
        CompanyGuidesComponent.render(viewContainer);
        break;
      case 'dsa':
        DSASheetComponent.render(viewContainer);
        break;
      case 'insights':
        MarketInsightsComponent.render(viewContainer);
        break;
      case 'ats':
        ATSCheckerComponent.render(viewContainer);
        break;
      default:
        JobPortalComponent.render(viewContainer, () => this.updateStats());
    }

    this.updateStats();
  }

  updateStats() {
    const progress = Storage.getDSAProgress();
    const dsaSolved = Object.values(progress).filter(p => p.completed).length;
    const appsCount = Storage.getApplications().length;
    const streak = Storage.getStreak();

    const dsaSolvedEl = document.getElementById('stat-dsa-solved');
    if (dsaSolvedEl) dsaSolvedEl.textContent = `${dsaSolved} / ${DSA_PROBLEMS.length}`;

    const appsCountEl = document.getElementById('stat-apps-submitted');
    if (appsCountEl) appsCountEl.textContent = appsCount;

    const streakEl = document.getElementById('stat-streak');
    if (streakEl) streakEl.textContent = `${streak.count} 🔥`;
  }

  initGlobalSearch() {
    const triggerBtn = document.getElementById('global-search-trigger');
    if (!triggerBtn) return;

    triggerBtn.addEventListener('click', () => {
      this.openGlobalSearchModal();
    });

    // Keyboard shortcut (Ctrl+K or Cmd+K)
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openGlobalSearchModal();
      }
    });
  }

  openGlobalSearchModal() {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'global-search-modal';
    modalOverlay.innerHTML = `
      <div class="modal-card card sm search-modal-layout">
        <div class="search-input-header">
          <span class="search-icon">🔍</span>
          <input type="text" id="global-search-input" class="search-input-lg" placeholder="Type to search Jobs, DSA Problems, or Company Patterns (Press Esc to close)..." autofocus>
          <button class="modal-close-btn">&times;</button>
        </div>
        <div id="global-search-results" class="search-results-list">
          <div class="search-hint-state">
            <span>💡</span> Start typing to search across <strong>Jobs</strong>, <strong>DSA Sheet</strong>, and <strong>Companies</strong>.
          </div>
        </div>
    `;

    document.body.appendChild(modalOverlay);

    const input = modalOverlay.querySelector('#global-search-input');
    const resultsBox = modalOverlay.querySelector('#global-search-results');
    const close = () => modalOverlay.remove();

    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', close);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) close();
    });

    input.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        resultsBox.innerHTML = `<div class="search-hint-state"><span>💡</span> Start typing to search across <strong>Jobs</strong>, <strong>DSA Sheet</strong>, and <strong>Companies</strong>.</div>`;
        return;
      }

      // Search Jobs
      const matchedJobs = JOBS_DATA.filter(j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q));
      // Search DSA
      const matchedDSA = DSA_PROBLEMS.filter(p => p.title.toLowerCase().includes(q) || p.topicId.toLowerCase().includes(q));
      // Search Companies
      const matchedCompanies = COMPANIES_DATA.filter(c => c.name.toLowerCase().includes(q));

      let html = '';

      if (matchedJobs.length > 0) {
        html += `<div class="search-group-title">💼 Matching Jobs (${matchedJobs.length})</div>`;
        matchedJobs.slice(0, 3).forEach(j => {
          html += `
            <div class="search-result-item" data-type="job" data-id="${j.id}">
              <strong>${j.title}</strong>
              <small>${j.company} &bull; ${j.location}</small>
            </div>
          `;
        });
      }

      if (matchedDSA.length > 0) {
        html += `<div class="search-group-title">⚡ Matching DSA Problems (${matchedDSA.length})</div>`;
        matchedDSA.slice(0, 4).forEach(p => {
          html += `
            <div class="search-result-item" data-type="dsa" data-id="${p.id}">
              <strong>${p.title}</strong>
              <small>${p.difficulty} &bull; ${p.topicId.toUpperCase()}</small>
            </div>
          `;
        });
      }

      if (matchedCompanies.length > 0) {
        html += `<div class="search-group-title">🏢 Company Hiring Guides (${matchedCompanies.length})</div>`;
        matchedCompanies.forEach(c => {
          html += `
            <div class="search-result-item" data-type="company" data-id="${c.id}">
              <strong>${c.name}</strong>
              <small>${c.tier}</small>
            </div>
          `;
        });
      }

      if (!html) {
        html = `<div class="search-hint-state"><span>🔍</span> No matches found for "${q}".</div>`;
      }

      resultsBox.innerHTML = html;
    });

    resultsBox.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        const type = item.dataset.type;
        const id = item.dataset.id;
        close();
        if (type === 'job') {
          this.switchView('jobs');
          JobPortalComponent.openJobDetailModal(id);
        } else if (type === 'dsa') {
          this.switchView('dsa');
          DSASheetComponent.openCodeRunnerModal(id);
        } else if (type === 'company') {
          this.switchView('companies');
          CompanyGuidesComponent.openCompanyModal(id);
        }
      }
    });
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.appInstance = new App();
});
