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
    this.initTheme();
    this.initNavigation();
    this.initGlobalSearch();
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

    viewContainer.className = 'view-fade-in';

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

    triggerBtn.addEventListener('click', () => this.openGlobalSearchModal());

    // Keyboard shortcut Ctrl+K or Cmd+K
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
          <input type="text" id="global-search-input" class="search-input-lg" placeholder="Type to search Jobs, DSA Problems, or Company Patterns (Press Esc to close)..." autoFocus>
          <button class="modal-close-btn">&times;</button>
        </div>

        <div id="global-search-results" class="search-results-list">
          <div class="search-hint-state">
            <span>💡</span> Start typing to search across <strong>Jobs</strong>, <strong>DSA Sheet</strong>, and <strong>Companies</strong>.
          </div>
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
