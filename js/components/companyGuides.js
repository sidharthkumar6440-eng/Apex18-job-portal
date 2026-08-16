/**
 * Company Hiring Process Component
 * Detailed exam patterns, syllabus breakdowns, eligibility benchmarks, and selection criteria.
 */

import { COMPANIES_DATA } from '../data/companiesData.js';

export const CompanyGuidesComponent = {
  selectedCategory: 'All',

  render(container) {
    container.innerHTML = `
      <div class="company-header">
        <div class="company-title-block">
          <h1 class="page-title">Company Hiring Patterns & Syllabus</h1>
          <p class="page-subtitle">Round-by-round selection blueprints, test patterns, and interview past questions</p>
        </div>

        <div class="company-filter-pills">
          ${['All', 'Service Based', 'Product Giant'].map(cat => `
            <button class="pill-btn ${this.selectedCategory === cat ? 'active' : ''}" data-tier="${cat}">
              ${cat} Companies
            </button>
          `).join('')}
        </div>
      </div>

      <div class="companies-grid">
        ${this.renderCompanyCards()}
      </div>
    `;

    this.bindEvents(container);
  },

  renderCompanyCards() {
    let list = COMPANIES_DATA;
    if (this.selectedCategory !== 'All') {
      list = list.filter(c => c.tier === this.selectedCategory);
    }

    return list.map(company => `
      <div class="company-card card" data-id="${company.id}">
        <div class="company-card-header">
          <span class="company-logo-badge">${company.logo}</span>
          <div>
            <h3>${company.name}</h3>
            <span class="badge badge-outline">${company.tier}</span>
          </div>
        </div>

        <div class="company-card-body">
          <div class="roles-tag-list">
            <strong>Key Roles Offered:</strong>
            <div class="roles-chips">
              ${company.roles.map(r => `<span class="badge badge-accent">${r}</span>`).join('')}
            </div>
          </div>

          <div class="eligibility-snippet">
            <span>🎓 <strong>Criteria:</strong> ${company.cgpaCriteria}</span>
          </div>
        </div>

        <div class="company-card-footer">
          <button class="btn btn-primary open-company-modal" data-company-id="${company.id}">
            View Complete Blueprint
          </button>
        </div>
      </div>
    `).join('');
  },

  bindEvents(container) {
    container.querySelectorAll('.company-filter-pills .pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedCategory = e.currentTarget.dataset.tier;
        this.render(container);
      });
    });

    container.addEventListener('click', (e) => {
      const modalBtn = e.target.closest('.open-company-modal');
      if (modalBtn) {
        const id = modalBtn.dataset.companyId;
        this.openCompanyModal(id);
      }
    });
  },

  openCompanyModal(companyId) {
    const company = COMPANIES_DATA.find(c => c.id === companyId);
    if (!company) return;

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'company-modal';

    modalOverlay.innerHTML = `
      <div class="modal-card card lg">
        <button class="modal-close-btn">&times;</button>
        <div class="modal-header">
          <div class="company-logo-row">
            <span class="company-logo-xl">${company.logo}</span>
            <div>
              <h2>${company.name} Selection & Exam Guide</h2>
              <span class="badge badge-accent">${company.tier}</span> &bull; <span>${company.batchEligibility}</span>
            </div>
          </div>
        </div>

        <div class="modal-body">
          <!-- Selection Steps Timeline -->
          <div class="modal-section">
            <h4>📌 Selection Process Timeline</h4>
            <div class="timeline-stepper">
              ${company.selectionProcess.map(step => `
                <div class="step-card">
                  <span class="step-badge">${step.step}</span>
                  <strong>${step.title}</strong>
                  <p>${step.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Exam Pattern Table -->
          <div class="modal-section">
            <h4>⏱️ Test Pattern Breakdown (${company.examPattern.duration})</h4>
            <div class="table-responsive">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Section Name</th>
                    <th>Questions</th>
                    <th>Duration</th>
                    <th>Marking & Rules</th>
                  </tr>
                </thead>
                <tbody>
                  ${company.examPattern.sections.map(sec => `
                    <tr>
                      <td><strong>${sec.section}</strong></td>
                      <td>${sec.questions} Qs</td>
                      <td>${sec.duration}</td>
                      <td><span class="text-muted">${sec.marking}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Section Syllabus -->
          <div class="modal-section">
            <h4>📖 Detailed Topic-Wise Syllabus</h4>
            <div class="syllabus-grid">
              ${company.syllabus.map(s => `
                <div class="syllabus-card">
                  <h5>${s.section}</h5>
                  <ul>
                    ${s.topics.map(t => `<li>${t}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Academic Eligibility -->
          <div class="modal-section">
            <h4>🎓 Academic Eligibility Criteria</h4>
            <div class="eligibility-callout">
              <p>${company.cgpaCriteria}</p>
            </div>
          </div>

          <!-- Frequently Asked Interview Questions -->
          <div class="modal-section">
            <h4>❓ Past Technical & HR Interview Questions</h4>
            <ul class="questions-bullet-list">
              ${company.frequentQuestions.map(q => `<li>"${q}"</li>`).join('')}
            </ul>
          </div>

          <!-- Preparation Tips -->
          <div class="modal-section">
            <h4>💡 Expert Preparation Strategy</h4>
            <div class="tips-box">
              <ul>
                ${company.preparationTips.map(tip => `<li>${tip}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-primary modal-close-action">Got It, Close Guide</button>
        </div>
      </div>
    `;

    document.body.appendChild(modalOverlay);

    const close = () => modalOverlay.remove();
    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', close);
    modalOverlay.querySelector('.modal-close-action').addEventListener('click', close);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) close();
    });
  }
};
