/**
 * Preparation Notes & Quiz Component
 * Handles Aptitude formulas, CS Subject flashcards, HR guidance, and interactive timed practice quizzes.
 */

import { PREP_CATEGORIES, PREP_NOTES, PRACTICE_QUIZZES } from '../data/prepNotesData.js';
import { Storage } from '../storage.js';

export const PrepNotesComponent = {
  activeCategory: 'aptitude',

  render(container) {
    container.innerHTML = `
      <div class="prep-header">
        <div class="prep-title-block">
          <h1 class="page-title">Placement Preparation Hub</h1>
          <p class="page-subtitle">Master Aptitude, CS Fundamentals, Core DSA Patterns, and HR Strategies</p>
        </div>

        <button class="btn btn-accent" id="start-quiz-btn">
          ⚡ Take Practice Quiz
        </button>
      </div>

      <!-- Categories Bar -->
      <div class="prep-tabs">
        ${PREP_CATEGORIES.map(cat => `
          <button class="prep-tab-btn ${this.activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
            <span class="cat-icon">${cat.icon}</span>
            <div class="cat-info">
              <strong>${cat.name}</strong>
              <small>${cat.count}</small>
            </div>
          </button>
        `).join('')}
      </div>

      <!-- Notes Content Body -->
      <div class="prep-content-body">
        ${this.renderCategoryContent()}
      </div>
    `;

    this.bindEvents(container);
  },

  renderCategoryContent() {
    if (this.activeCategory === 'aptitude') {
      const data = PREP_NOTES.aptitude[0];
      return `
        <div class="prep-notes-card card">
          <h3>${data.title}</h3>
          <div class="formula-accordion-list">
            ${data.subtopics.map(topic => `
              <div class="accordion-item">
                <h4 class="accordion-title">📌 ${topic.name}</h4>
                <div class="accordion-body">
                  <div class="formula-box">
                    <strong>Key Formulas:</strong>
                    <ul>
                      ${topic.formulas.map(f => `<li><code>${f}</code></li>`).join('')}
                    </ul>
                  </div>
                  <div class="example-box">
                    <strong>Solved Example:</strong>
                    <p>${topic.example}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeCategory === 'dsa-concepts') {
      const data = PREP_NOTES['dsa-concepts'][0];
      return `
        <div class="prep-notes-card card">
          <h3>${data.title}</h3>
          <div class="dsa-pattern-grid">
            ${data.subtopics[1].patterns.map(pat => `
              <div class="pattern-card">
                <h4>⚡ ${pat.title}</h4>
                <p>${pat.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeCategory === 'technical') {
      return `
        <div class="tech-subjects-grid">
          ${PREP_NOTES.technical.map(subjectData => `
            <div class="subject-card card">
              <h3 class="subject-title">💻 ${subjectData.subject}</h3>
              <div class="qna-list">
                ${subjectData.qna.map(item => `
                  <div class="qna-item">
                    <strong class="qna-question">Q: ${item.q}</strong>
                    <p class="qna-answer">A: ${item.a}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (this.activeCategory === 'hr') {
      const data = PREP_NOTES.hr[0];
      return `
        <div class="hr-notes-container card">
          <h3>${data.title}</h3>
          <div class="star-framework-banner">
            <h4>🎯 The STAR Interview Framework</h4>
            <p>${data.starGuide}</p>
          </div>

          <div class="hr-questions-list">
            ${data.questions.map((q, idx) => `
              <div class="hr-q-card">
                <h4>${idx + 1}. ${q.q}</h4>
                <div class="tip-box">
                  <strong>Strategic Tip:</strong> ${q.tip}
                </div>
                <div class="sample-answer-box">
                  <strong>High-Scoring Model Answer:</strong>
                  <blockquote class="sample-quote">"${q.sampleAnswer}"</blockquote>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  },

  bindEvents(container) {
    container.querySelectorAll('.prep-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeCategory = e.currentTarget.dataset.cat;
        this.render(container);
      });
    });

    const quizBtn = document.getElementById('start-quiz-btn');
    if (quizBtn) {
      quizBtn.addEventListener('click', () => this.openQuizModal());
    }
  },

  openQuizModal() {
    let currentIdx = 0;
    let score = 0;
    const total = PRACTICE_QUIZZES.length;
    let userAnswers = {};

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'quiz-modal';

    const renderQuizStep = () => {
      if (currentIdx >= total) {
        // Final Results
        Storage.saveQuizScore('Placement Comprehensive', score, total);
        const pct = Math.round((score / total) * 100);
        modalOverlay.innerHTML = `
          <div class="modal-card card sm text-center">
            <button class="modal-close-btn">&times;</button>
            <div class="quiz-result-header">
              <span class="result-emoji">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚'}</span>
              <h2>Quiz Completed!</h2>
              <div class="score-display">${score} / ${total} (${pct}%)</div>
            </div>
            <p>${pct >= 80 ? 'Outstanding! You are well-prepared for technical assessments.' : 'Good effort! Review the notes section to sharpen your accuracy.'}</p>
            <div class="modal-footer justify-center">
              <button class="btn btn-primary close-quiz-action">Done & Save Score</button>
            </div>
          </div>
        `;
        modalOverlay.querySelector('.close-quiz-action').addEventListener('click', () => modalOverlay.remove());
        modalOverlay.querySelector('.modal-close-btn').addEventListener('click', () => modalOverlay.remove());
        return;
      }

      const q = PRACTICE_QUIZZES[currentIdx];

      modalOverlay.innerHTML = `
        <div class="modal-card card sm">
          <button class="modal-close-btn">&times;</button>
          <div class="quiz-header">
            <span class="badge badge-accent">${q.category}</span>
            <span class="quiz-progress-text">Question ${currentIdx + 1} of ${total}</span>
          </div>

          <div class="quiz-body">
            <h3 class="quiz-question-text">${q.question}</h3>

            <div class="quiz-options-list">
              ${q.options.map((opt, oIdx) => `
                <button class="quiz-option-btn ${userAnswers[currentIdx] === oIdx ? 'selected' : ''}" data-idx="${oIdx}">
                  <span class="opt-letter">${String.fromCharCode(65 + oIdx)}</span>
                  <span class="opt-text">${opt}</span>
                </button>
              `).join('')}
            </div>

            <div id="explanation-box" class="explanation-box hidden">
              <strong>Explanation:</strong> ${q.explanation}
            </div>
          </div>

          <div class="modal-footer justify-between">
            <button class="btn btn-outline" id="prev-q-btn" ${currentIdx === 0 ? 'disabled' : ''}>Previous</button>
            <button class="btn btn-primary" id="next-q-btn">${currentIdx === total - 1 ? 'Finish Quiz' : 'Next Question'}</button>
          </div>
        </div>
      `;

      // Bind Quiz Step Listeners
      modalOverlay.querySelector('.modal-close-btn').addEventListener('click', () => modalOverlay.remove());
      
      const optBtns = modalOverlay.querySelectorAll('.quiz-option-btn');
      optBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const selectedIdx = parseInt(e.currentTarget.dataset.idx);
          userAnswers[currentIdx] = selectedIdx;
          
          // Show correctness & explanation
          optBtns.forEach((b, idx) => {
            b.classList.remove('selected', 'correct', 'wrong');
            if (idx === q.correct) b.classList.add('correct');
            else if (idx === selectedIdx) b.classList.add('wrong');
          });

          const expBox = modalOverlay.querySelector('#explanation-box');
          if (expBox) expBox.classList.remove('hidden');
        });
      });

      const nextBtn = modalOverlay.querySelector('#next-q-btn');
      nextBtn.addEventListener('click', () => {
        if (userAnswers[currentIdx] === q.correct) {
          score++;
        }
        currentIdx++;
        renderQuizStep();
      });

      const prevBtn = modalOverlay.querySelector('#prev-q-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentIdx--;
          renderQuizStep();
        });
      }
    };

    document.body.appendChild(modalOverlay);
    renderQuizStep();
  }
};
