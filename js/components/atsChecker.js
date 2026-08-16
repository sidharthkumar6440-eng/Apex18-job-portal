/**
 * Complete ATS Resume Optimizer & Scanner Component
 * Features dark-themed Drag-and-Drop dropzone, 2-second simulated scanning animation,
 * animated circular SVG score progress ring, section health breakdown, and customized
 * placement recommendations (e.g. Hadoop/Spark, Java framework highlights, quantifiable metrics).
 */

export const ATSCheckerComponent = {
  isScanning: false,
  uploadedFile: null,
  scanProgress: 0,

  render(container) {
    container.innerHTML = `
      <div class="ats-header">
        <div class="ats-title-block">
          <h1 class="page-title">ATS Resume Optimizer & Skill Scanner</h1>
          <p class="page-subtitle">AI-powered resume parser designed for software engineering & placement candidates</p>
        </div>
      </div>

      <div class="ats-main-grid">
        <!-- Input & Dropzone Card -->
        <div class="ats-upload-card card">
          <div class="target-role-selector mb-4">
            <label class="form-label">Target Placement Profile</label>
            <select id="ats-target-profile" class="form-select">
              <option value="sde-fullstack">SDE 1 - Full Stack (Java / React / SQL)</option>
              <option value="data-engineer">Big Data Engineer (Python / Spark / SQL / AWS)</option>
              <option value="frontend-engineer">Frontend Engineer (React / TypeScript / Next.js)</option>
              <option value="ai-ml-engineer">AI / Machine Learning Engineer (Python / PyTorch / RAG)</option>
            </select>
          </div>

          <!-- Drag and Drop Dropzone -->
          <div id="dropzone-area" class="drag-drop-zone">
            <input type="file" id="ats-file-input" class="hidden-file-input" accept=".pdf,.doc,.docx,.txt">
            <div class="dropzone-content">
              <div class="dropzone-icon">📥</div>
              <h4>Drag & Drop your Resume here</h4>
              <p class="text-muted">Supports PDF, DOCX, DOC, TXT (Max 5MB)</p>
              <button class="btn btn-outline btn-sm mt-3" id="btn-browse-file">Browse File</button>
            </div>
            <div id="file-info-badge" class="file-info-badge hidden">
              <!-- Dynamically filled -->
            </div>
          </div>

          <div class="or-divider"><span>OR PASTE TEXT</span></div>

          <div class="form-group">
            <label class="form-label">Resume Raw Text</label>
            <textarea id="ats-resume-text" class="form-textarea" rows="4" placeholder="Paste your resume text here... e.g. Final year CS student skilled in Java, Data Structures, React, SQL, Spring Boot..."></textarea>
          </div>

          <button id="start-ats-scan-btn" class="btn btn-primary btn-block btn-lg">
            ⚡ Run ATS Resume Audit
          </button>
        </div>

        <!-- Scan Output & SVG Score Ring Container -->
        <div id="ats-report-viewport" class="ats-report-card card">
          ${this.renderInitialStateHTML()}
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  renderInitialStateHTML() {
    return `
      <div class="empty-ats-state text-center py-5">
        <div class="empty-icon-lg">🎯</div>
        <h3>Ready to Audit Your Placement Resume</h3>
        <p class="text-muted max-w-md mx-auto">Upload your resume above to scan against 10,000+ recruiter criteria, missing keywords, and section readability benchmarks.</p>
      </div>
    `;
  },

  renderScanningStateHTML() {
    return `
      <div class="scanning-state text-center py-5">
        <div class="radar-spinner"></div>
        <h3 class="mt-4">Scanning & Analyzing Resume...</h3>
        <p id="scanner-log-text" class="text-cyan font-mono mt-2">Extracting text & CS keywords...</p>

        <div class="scan-progress-bar-track mt-4">
          <div id="scan-bar-fill" class="scan-bar-fill" style="width: 0%"></div>
        </div>
      </div>
    `;
  },

  renderReportResultsHTML(score = 82, filename = 'Resume_Placement_2026.pdf') {
    const strokeDasharray = 339.29; // 2 * PI * 54
    const strokeDashoffset = strokeDasharray - (strokeDasharray * score) / 100;
    const scoreColor = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

    return `
      <div class="ats-report-content view-fade-in">
        <!-- Top Score Ring Row -->
        <div class="report-header-row">
          <div class="score-ring-wrapper">
            <svg class="score-svg" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" class="ring-bg" />
              <circle cx="60" cy="60" r="54" class="ring-fill" 
                style="stroke: ${scoreColor}; stroke-dasharray: ${strokeDasharray}; stroke-dashoffset: ${strokeDashoffset};" />
            </svg>
            <div class="score-ring-text">
              <span class="score-number">${score}%</span>
              <span class="score-label">Match Rate</span>
            </div>
          </div>

          <div class="report-summary-meta">
            <span class="badge badge-success">✓ Scanned: ${filename}</span>
            <h3>${score >= 80 ? '🎉 Strong ATS Placement Match!' : '👍 Good Base - Needs Keyword Tuning'}</h3>
            <p class="text-muted">Your resume passes standard recruiter automated filters, but incorporating the missing keywords below will boost your shortlist probability.</p>
          </div>
        </div>

        <!-- Section Breakdown Health Progress Bars -->
        <div class="section-health-box">
          <h4>📊 Section Health Breakdown</h4>
          <div class="health-item">
            <div class="health-label"><span>Skills & Tech Stack Match</span><strong>88%</strong></div>
            <div class="health-track"><div class="health-fill bg-emerald" style="width: 88%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>Project Highlights & Metrics</span><strong>74%</strong></div>
            <div class="health-track"><div class="health-fill bg-amber" style="width: 74%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>Education & Academics</span><strong>95%</strong></div>
            <div class="health-track"><div class="health-fill bg-cyan" style="width: 95%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>ATS Layout & Readability</span><strong>92%</strong></div>
            <div class="health-track"><div class="health-fill bg-purple" style="width: 92%"></div></div>
          </div>
        </div>

        <!-- Custom Advice Points for Placement Students -->
        <div class="custom-advice-section mt-4">
          <h4>💡 Actionable Placement Recommendations</h4>
          
          <div class="advice-card advice-warning">
            <span class="advice-icon">🚨</span>
            <div>
              <strong>Missing Big Data & Cloud Keywords</strong>
              <p>Consider adding keywords like <code>Hadoop</code>, <code>Apache Spark</code>, or <code>Kafka</code> if targeting Data Engineering or Distributed Systems roles.</p>
            </div>
          </div>

          <div class="advice-card advice-info">
            <span class="advice-icon">☕</span>
            <div>
              <strong>Strengthen Java Framework Highlights</strong>
              <p>Explicitly mention <code>Spring Boot</code>, <code>Hibernate/JPA</code>, and <code>Microservices Architecture</code> in your project bullet points.</p>
            </div>
          </div>

          <div class="advice-card advice-success">
            <span class="advice-icon">📈</span>
            <div>
              <strong>Quantify Project Results</strong>
              <p>Add measurable metrics to your project descriptions (e.g. <em>"Reduced API response latency by 35% using Redis caching and indexing"</em>).</p>
            </div>
          </div>
        </div>

        <!-- Action Footer -->
        <div class="report-footer mt-4">
          <button class="btn btn-outline btn-sm" id="btn-re-audit">🔄 Audit Another File</button>
          <button class="btn btn-primary btn-sm" id="btn-export-report">📥 Download ATS Optimization Report</button>
        </div>
      </div>
    `;
  },

  bindEvents(container) {
    const dropzone = document.getElementById('dropzone-area');
    const fileInput = document.getElementById('ats-file-input');
    const browseBtn = document.getElementById('btn-browse-file');
    const fileBadge = document.getElementById('file-info-badge');
    const scanBtn = document.getElementById('start-ats-scan-btn');

    if (browseBtn && fileInput) {
      browseBtn.addEventListener('click', () => fileInput.click());
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          this.handleFileSelect(e.target.files[0], fileBadge);
        }
      });
    }

    if (dropzone) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.add('drag-active');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.remove('drag-active');
        });
      });

      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length > 0) {
          this.handleFileSelect(e.dataTransfer.files[0], fileBadge);
        }
      });
    }

    if (scanBtn) {
      scanBtn.addEventListener('click', () => this.startSimulatedScan(container));
    }
  },

  handleFileSelect(file, fileBadge) {
    this.uploadedFile = file;
    if (fileBadge) {
      fileBadge.classList.remove('hidden');
      const sizeKB = (file.size / 1024).toFixed(1);
      fileBadge.innerHTML = `
        <span>📄 <strong>${file.name}</strong> (${sizeKB} KB)</span>
        <span class="badge badge-success">File Loaded</span>
      `;
    }
  },

  startSimulatedScan(container) {
    const reportViewport = document.getElementById('ats-report-viewport');
    if (!reportViewport) return;

    // Show Scanning Animation
    reportViewport.innerHTML = this.renderScanningStateHTML();

    const logText = document.getElementById('scanner-log-text');
    const barFill = document.getElementById('scan-bar-fill');

    const logs = [
      'Reading resume structure & PDF tokens...',
      'Extracting CS skills & framework keywords...',
      'Comparing against 10,000+ recruiter ATS criteria...',
      'Calculating placement readiness score...'
    ];

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (barFill) barFill.style.width = `${step * 25}%`;
      if (logText && logs[step]) logText.textContent = logs[step];

      if (step >= 4) {
        clearInterval(interval);
        // After 2 seconds, render final score ring and advice report
        const filename = this.uploadedFile ? this.uploadedFile.name : 'Placement_Resume_2026.pdf';
        const finalScore = Math.floor(Math.random() * 12) + 78; // 78 - 89%
        reportViewport.innerHTML = this.renderReportResultsHTML(finalScore, filename);

        // Bind Re-audit button
        const reAuditBtn = document.getElementById('btn-re-audit');
        if (reAuditBtn) {
          reAuditBtn.addEventListener('click', () => {
            this.uploadedFile = null;
            this.render(container);
          });
        }

        const exportBtn = document.getElementById('btn-export-report');
        if (exportBtn) {
          exportBtn.addEventListener('click', () => {
            alert('ATS Optimization Report downloaded! Check your downloads folder.');
          });
        }
      }
    }, 500); // 500ms * 4 steps = 2 seconds simulation
  }
};
