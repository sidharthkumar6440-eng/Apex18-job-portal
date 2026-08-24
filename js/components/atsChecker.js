/**
 * ATS Resume Optimizer & Keyword Scoring Engine Component
 * Features a deterministic role-targeted keyword and section analysis system:
 * - Real-time keyword & phrase matching across target job profiles
 * - Section health evaluation (Skills, Projects, Education, Layout)
 * - Dynamic gap-driven recommendations based on actual missing technologies
 * - Visual circular SVG score progress ring and section progress meters
 */

export const ATS_ROLE_PROFILES = {
  'sde-fullstack': {
    name: 'SDE 1 - Full Stack (Java / React / SQL)',
    skills: {
      core: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
      frameworks: ['React', 'Spring Boot', 'Node.js', 'Express', 'Next.js', 'Redux', 'Tailwind'],
      databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
      tools: ['Git', 'Docker', 'REST API', 'Postman', 'AWS', 'Linux'],
      fundamentals: ['Data Structures', 'Algorithms', 'OOPs', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design']
    },
    benchmarkSkills: 10
  },
  'data-engineer': {
    name: 'Big Data Engineer (Python / Spark / SQL / AWS)',
    skills: {
      core: ['Python', 'SQL', 'Scala', 'Java'],
      frameworks: ['Apache Spark', 'Hadoop', 'Kafka', 'Airflow', 'Hive', 'PySpark', 'dbt'],
      databases: ['PostgreSQL', 'BigQuery', 'Snowflake', 'Redshift', 'MongoDB', 'Cassandra'],
      tools: ['AWS', 'Docker', 'Kubernetes', 'Git', 'Linux', 'Terraform', 'ETL'],
      fundamentals: ['Data Structures', 'Algorithms', 'Data Warehousing', 'Data Pipelines', 'Distributed Systems']
    },
    benchmarkSkills: 10
  },
  'frontend-engineer': {
    name: 'Frontend Engineer (React / TypeScript / Next.js)',
    skills: {
      core: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
      frameworks: ['React', 'Next.js', 'Redux', 'Tailwind', 'Zustand', 'Vue'],
      databases: ['REST API', 'GraphQL', 'Firebase'],
      tools: ['Git', 'Webpack', 'Vite', 'Jest', 'Figma', 'Postman'],
      fundamentals: ['Responsive Design', 'Web Vitals', 'DOM', 'Accessibility', 'Data Structures']
    },
    benchmarkSkills: 9
  },
  'ai-ml-engineer': {
    name: 'AI / Machine Learning Engineer (Python / PyTorch / RAG)',
    skills: {
      core: ['Python', 'SQL', 'C++', 'Linear Algebra', 'Statistics'],
      frameworks: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'Hugging Face', 'LangChain'],
      databases: ['Vector Database', 'Qdrant', 'Pinecone', 'MongoDB'],
      tools: ['FastAPI', 'Docker', 'Git', 'AWS', 'Linux', 'MLflow'],
      fundamentals: ['Machine Learning', 'Deep Learning', 'LLMs', 'RAG', 'NLP', 'Computer Vision', 'Data Structures']
    },
    benchmarkSkills: 10
  }
};

export function hasKeyword(text, keyword) {
  const kw = keyword.toLowerCase().trim();
  if (kw === 'c++') return /\bc\+\+(\b|\s|[^\w]|$)/i.test(text);
  if (kw === 'c#') return /\bc#(\b|\s|[^\w]|$)/i.test(text);
  if (kw === '.net') return /(\b|\s)\.net(\b|\s|[^\w]|$)/i.test(text);
  if (kw === 'next.js' || kw === 'nextjs') return /\bnext(\.|\s)?js\b/i.test(text);
  if (kw === 'node.js' || kw === 'nodejs') return /\bnode(\.|\s)?js\b/i.test(text);
  if (kw === 'spring boot') return /\bspring(\s+|-)?boot\b/i.test(text);
  if (kw === 'rest api' || kw === 'rest') return /\brest(ful)?(\s+|-)?api\b|\brestful\b|\brest\b/i.test(text);
  if (kw === 'data structures' || kw === 'dsa') return /\bdata\s+structures\b|\bdsa\b/i.test(text);
  if (kw === 'machine learning' || kw === 'ml') return /\bmachine\s+learning\b|\bml\b/i.test(text);
  if (kw === 'deep learning') return /\bdeep\s+learning\b/i.test(text);
  if (kw === 'apache spark' || kw === 'spark' || kw === 'pyspark') return /\b(apache\s+)?spark\b|\bpyspark\b/i.test(text);
  if (kw === 'operating systems' || kw === 'os') return /\boperating\s+systems\b|\bos\b/i.test(text);
  if (kw === 'computer networks' || kw === 'cn') return /\bcomputer\s+networks\b|\bcn\b/i.test(text);
  if (kw === 'vector database') return /\bvector\s+(database|db)s?\b/i.test(text);
  if (kw === 'hugging face') return /\bhugging\s*face\b/i.test(text);
  if (kw === 'scikit-learn') return /\bscikit(-|\s*)learn\b|\bsklearn\b/i.test(text);
  if (kw === 'data warehousing') return /\bdata\s+warehous(ing|e)\b/i.test(text);
  if (kw === 'data pipelines') return /\bdata\s+pipelines?\b/i.test(text);
  if (kw === 'web vitals') return /\bweb\s+vitals\b|\blcp\b|\bcls\b|\binp\b/i.test(text);
  if (kw === 'responsive design') return /\bresponsive(\s+design)?\b/i.test(text);

  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  return regex.test(text);
}

export function analyzeATSResume(rawText, targetRoleKey = 'sde-fullstack') {
  const text = (rawText || '').trim();
  const lowerText = text.toLowerCase();
  const profile = ATS_ROLE_PROFILES[targetRoleKey] || ATS_ROLE_PROFILES['sde-fullstack'];

  if (!text || text.length < 2) {
    return {
      overallScore: 0,
      skillsScore: 0,
      projectsScore: 0,
      educationScore: 0,
      layoutScore: 0,
      matchedSkills: [],
      missingSkills: [
        ...profile.skills.core,
        ...profile.skills.frameworks,
        ...profile.skills.databases
      ].slice(0, 6),
      recommendations: [
        {
          type: 'warning',
          icon: '🚨',
          title: 'Resume Content Missing',
          desc: 'Paste your resume text or upload a document to run the ATS keyword and section evaluation.'
        }
      ]
    };
  }

  // 1. Skills & Tech Stack Analysis (Weight: 40%)
  const allRoleSkills = [
    ...profile.skills.core,
    ...profile.skills.frameworks,
    ...profile.skills.databases,
    ...profile.skills.tools,
    ...profile.skills.fundamentals
  ];

  const matchedSkills = [];
  const missingSkills = [];

  allRoleSkills.forEach(skill => {
    if (hasKeyword(lowerText, skill)) {
      if (!matchedSkills.includes(skill)) matchedSkills.push(skill);
    } else {
      if (!missingSkills.includes(skill)) missingSkills.push(skill);
    }
  });

  const benchmark = profile.benchmarkSkills || 10;
  const skillsScore = Math.min(100, Math.round((matchedSkills.length / benchmark) * 100));

  // 2. Project Highlights & Metrics Analysis (Weight: 25%)
  const actionVerbs = [
    'developed', 'built', 'implemented', 'designed', 'optimized', 'reduced', 'increased',
    'created', 'engineered', 'deployed', 'scaled', 'architected', 'integrated', 'led',
    'automated', 'improved', 'achieved', 'spearheaded', 'refactored', 'collaborated'
  ];
  const matchedVerbs = actionVerbs.filter(v => hasKeyword(lowerText, v));

  const hasNumbers = /\b\d+(\.\d+)?(%|ms|s|k|m|x|lpa|gb|tb|fps)?\b/i.test(text);
  const metricKeywords = ['reduced', 'increased', 'improved', 'boosted', 'latency', 'throughput', 'percentage', '%', 'scale', 'users', 'queries'];
  const matchedMetrics = metricKeywords.filter(m => hasKeyword(lowerText, m));

  const projectKeywords = ['project', 'projects', 'system', 'application', 'app', 'service', 'pipeline', 'model', 'api', 'platform', 'tool'];
  const matchedProjectTerms = projectKeywords.filter(p => hasKeyword(lowerText, p));

  let projectsScore = 0;
  if (matchedProjectTerms.length > 0 || matchedVerbs.length > 0) {
    const verbFactor = Math.min(40, matchedVerbs.length * 10);
    const metricFactor = (hasNumbers ? 25 : 0) + Math.min(20, matchedMetrics.length * 5);
    const projectFactor = Math.min(15, matchedProjectTerms.length * 5);
    projectsScore = Math.min(100, verbFactor + metricFactor + projectFactor);
  } else {
    projectsScore = 0;
  }

  // 3. Education & Academics Analysis (Weight: 15%)
  const educationTerms = [
    'b.tech', 'btech', 'b.e.', 'be', 'bachelor', 'bachelors', 'm.tech', 'mtech', 'mca',
    'master', 'masters', 'degree', 'computer science', 'information technology',
    'engineering', 'university', 'institute', 'college', 'cgpa', 'gpa', 'percentage',
    'graduated', 'graduation', 'academic', 'curriculum'
  ];
  const matchedEdu = educationTerms.filter(e => hasKeyword(lowerText, e));

  let educationScore = 0;
  if (matchedEdu.length >= 4) educationScore = 95;
  else if (matchedEdu.length === 3) educationScore = 80;
  else if (matchedEdu.length === 2) educationScore = 60;
  else if (matchedEdu.length === 1) educationScore = 35;
  else educationScore = 0;

  // 4. ATS Layout & Structure Analysis (Weight: 20%)
  const sectionHeaders = [
    'skills', 'technical skills', 'experience', 'work experience', 'projects',
    'education', 'certifications', 'summary', 'profile', 'contact', 'achievements', 'internship'
  ];
  const matchedSections = sectionHeaders.filter(s => hasKeyword(lowerText, s));

  const words = text.split(/\s+/).filter(Boolean).length;
  let wordCountScore = 0;
  if (words >= 150) wordCountScore = 30;
  else if (words >= 80) wordCountScore = 20;
  else if (words >= 30) wordCountScore = 10;
  else if (words >= 10) wordCountScore = 5;
  else wordCountScore = 0;

  const sectionScore = Math.min(70, matchedSections.length * 15);
  const layoutScore = Math.min(100, sectionScore + wordCountScore);

  // 5. Total Weighted Score
  const overallScore = Math.min(100, Math.round(
    (skillsScore * 0.40) +
    (projectsScore * 0.25) +
    (educationScore * 0.15) +
    (layoutScore * 0.20)
  ));

  // 6. Dynamic Recommendations
  const recommendations = [];

  const missingCoreOrFramework = missingSkills.filter(s =>
    profile.skills.core.includes(s) || profile.skills.frameworks.includes(s)
  ).slice(0, 3);

  if (missingCoreOrFramework.length > 0) {
    recommendations.push({
      type: 'warning',
      icon: '🚨',
      title: `Missing Core ${profile.name.split('(')[0].trim()} Tech Stack`,
      desc: `Consider adding demonstrated proficiency in <code>${missingCoreOrFramework.join('</code>, <code>')}</code> to pass recruiter keyword filters.`
    });
  }

  const missingToolsOrDB = missingSkills.filter(s =>
    profile.skills.databases.includes(s) || profile.skills.tools.includes(s)
  ).slice(0, 2);

  if (missingToolsOrDB.length > 0) {
    recommendations.push({
      type: 'info',
      icon: '🛠️',
      title: 'Database, Tools & Cloud Enhancement',
      desc: `Strengthen your resume by showcasing practical experience with <code>${missingToolsOrDB.join('</code>, <code>')}</code>.`
    });
  }

  if (!hasNumbers || matchedVerbs.length < 2) {
    recommendations.push({
      type: 'success',
      icon: '📈',
      title: 'Quantify Project Results & Impact',
      desc: 'Add measurable metrics to your project bullet points (e.g. <em>"Reduced API response latency by 35% using Redis caching and database indexing"</em>).'
    });
  }

  if (educationScore < 50 || matchedSections.length < 2) {
    recommendations.push({
      type: 'info',
      icon: '📋',
      title: 'Format Standard Resume Sections',
      desc: 'Ensure your resume explicitly includes structured section headings like <strong>Technical Skills</strong>, <strong>Projects</strong>, and <strong>Education</strong> (Degree, Branch, CGPA).'
    });
  }

  if (recommendations.length === 0 || (overallScore >= 80 && recommendations.length <= 1)) {
    recommendations.unshift({
      type: 'success',
      icon: '⭐',
      title: 'Strong Keyword Alignment',
      desc: `Great job! Your resume demonstrates strong keyword density for ${matchedSkills.slice(0, 4).join(', ')}.`
    });
  }

  return {
    overallScore,
    skillsScore,
    projectsScore,
    educationScore,
    layoutScore,
    matchedSkills,
    missingSkills: missingSkills.slice(0, 8),
    recommendations: recommendations.slice(0, 3)
  };
}

export const ATSCheckerComponent = {
  uploadedFile: null,
  uploadedFileText: '',

  render(container) {
    container.innerHTML = `
      <div class="ats-header">
        <div class="ats-title-block">
          <h1 class="page-title">ATS Resume Optimizer & Skill Scanner</h1>
          <p class="page-subtitle">Automated keyword and section ATS scoring engine for software engineering candidates</p>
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
            <input type="file" id="ats-file-input" class="hidden-file-input" accept=".pdf,.doc,.docx,.txt,.md,.rtf">
            <div class="dropzone-content">
              <div class="dropzone-icon">📥</div>
              <h4>Drag & Drop your Resume here</h4>
              <p class="text-muted">Supports PDF, DOCX, DOC, TXT, MD (Max 5MB)</p>
              <button class="btn btn-outline btn-sm mt-3" id="btn-browse-file">Browse File</button>
            </div>
            <div id="file-info-badge" class="file-info-badge hidden">
              <!-- Dynamically filled -->
            </div>
          </div>

          <div class="or-divider"><span>OR PASTE TEXT</span></div>

          <div class="form-group">
            <label class="form-label">Resume Raw Text</label>
            <textarea id="ats-resume-text" class="form-textarea" rows="4" placeholder="Paste your resume text here... e.g. B.Tech CS student skilled in Java, Data Structures, React, SQL, Spring Boot..."></textarea>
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
        <p class="text-muted max-w-md mx-auto">Upload your resume or paste text above to evaluate keyword density, section health, and targeted role alignment.</p>
      </div>
    `;
  },

  renderScanningStateHTML() {
    return `
      <div class="scanning-state text-center py-5">
        <div class="radar-spinner"></div>
        <h3 class="mt-4">Scanning & Analyzing Resume...</h3>
        <p id="scanner-log-text" class="text-cyan font-mono mt-2">Normalizing resume tokens & extracting keywords...</p>

        <div class="scan-progress-bar-track mt-4">
          <div id="scan-bar-fill" class="scan-bar-fill" style="width: 0%"></div>
        </div>
      </div>
    `;
  },

  renderReportResultsHTML(analysis, filename = 'Pasted_Resume_Text') {
    const score = analysis.overallScore;
    const strokeDasharray = 339.29;
    const strokeDashoffset = strokeDasharray - (strokeDasharray * score) / 100;
    const scoreColor = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

    let verdictTitle = '🚨 Low ATS Match Rate';
    let verdictDesc = 'Your resume is missing key technical skills and structured sections for this role. Follow the recommendations below to improve your score.';
    if (score >= 80) {
      verdictTitle = '🎉 Strong ATS Placement Match!';
      verdictDesc = 'Your resume has high keyword alignment and strong section structure for this target profile.';
    } else if (score >= 50) {
      verdictTitle = '👍 Moderate Match — Keyword Tuning Needed';
      verdictDesc = 'Your resume has a good foundation, but incorporating the missing keywords and metrics below will boost your shortlist probability.';
    }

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
            <span class="badge ${score >= 50 ? 'badge-success' : 'badge-warning'}">✓ Scanned: ${filename}</span>
            <h3>${verdictTitle}</h3>
            <p class="text-muted">${verdictDesc}</p>
          </div>
        </div>

        <!-- Section Breakdown Health Progress Bars -->
        <div class="section-health-box">
          <h4>📊 Section Health Breakdown</h4>
          <div class="health-item">
            <div class="health-label"><span>Skills & Tech Stack Match</span><strong>${analysis.skillsScore}%</strong></div>
            <div class="health-track"><div class="health-fill ${analysis.skillsScore >= 70 ? 'bg-emerald' : analysis.skillsScore >= 40 ? 'bg-amber' : 'bg-rose'}" style="width: ${analysis.skillsScore}%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>Project Highlights & Metrics</span><strong>${analysis.projectsScore}%</strong></div>
            <div class="health-track"><div class="health-fill ${analysis.projectsScore >= 70 ? 'bg-emerald' : analysis.projectsScore >= 40 ? 'bg-amber' : 'bg-rose'}" style="width: ${analysis.projectsScore}%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>Education & Academics</span><strong>${analysis.educationScore}%</strong></div>
            <div class="health-track"><div class="health-fill ${analysis.educationScore >= 70 ? 'bg-cyan' : analysis.educationScore >= 40 ? 'bg-amber' : 'bg-rose'}" style="width: ${analysis.educationScore}%"></div></div>
          </div>
          <div class="health-item">
            <div class="health-label"><span>ATS Layout & Readability</span><strong>${analysis.layoutScore}%</strong></div>
            <div class="health-track"><div class="health-fill ${analysis.layoutScore >= 70 ? 'bg-purple' : analysis.layoutScore >= 40 ? 'bg-amber' : 'bg-rose'}" style="width: ${analysis.layoutScore}%"></div></div>
          </div>
        </div>

        <!-- Matched vs Missing Skills Chips -->
        <div class="skills-detected-summary mt-4">
          <h4>🔍 Detected Technologies (${analysis.matchedSkills.length})</h4>
          <div class="roles-chips mt-2">
            ${analysis.matchedSkills.length > 0
              ? analysis.matchedSkills.map(s => `<span class="badge badge-success">✓ ${s}</span>`).join('')
              : '<span class="text-muted text-sm">No role-relevant skills detected in input text.</span>'}
          </div>
        </div>

        <!-- Actionable Placement Recommendations -->
        <div class="custom-advice-section mt-4">
          <h4>💡 Actionable Placement Recommendations</h4>
          ${analysis.recommendations.map(rec => `
            <div class="advice-card advice-${rec.type || 'info'}">
              <span class="advice-icon">${rec.icon}</span>
              <div>
                <strong>${rec.title}</strong>
                <p>${rec.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Action Footer -->
        <div class="report-footer mt-4">
          <button class="btn btn-outline btn-sm" id="btn-re-audit">🔄 Audit Another Text / File</button>
          <button class="btn btn-primary btn-sm" id="btn-export-report">📥 Download Optimization Summary</button>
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
    this.uploadedFileText = '';

    if (fileBadge) {
      fileBadge.classList.remove('hidden');
      const sizeKB = (file.size / 1024).toFixed(1);
      fileBadge.innerHTML = `
        <span>📄 <strong>${file.name}</strong> (${sizeKB} KB)</span>
        <span class="badge badge-success">File Loaded</span>
      `;
    }

    // Extract text from file
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const buffer = e.target.result;
        if (typeof buffer === 'string') {
          this.uploadedFileText = buffer;
        } else {
          const bytes = new Uint8Array(buffer);
          let str = '';
          for (let i = 0; i < bytes.length; i++) {
            const b = bytes[i];
            if ((b >= 32 && b <= 126) || b === 10 || b === 13 || b === 9) {
              str += String.fromCharCode(b);
            } else {
              str += ' ';
            }
          }
          this.uploadedFileText = str;
        }
      } catch (err) {
        this.uploadedFileText = '';
      }
    };

    if (file.type.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
      reader.readAsText(file);
    } else {
      reader.readAsArrayBuffer(file);
    }
  },

  startSimulatedScan(container) {
    const reportViewport = document.getElementById('ats-report-viewport');
    if (!reportViewport) return;

    const rawTextareaValue = document.getElementById('ats-resume-text')?.value || '';
    const fullText = (this.uploadedFileText + ' ' + rawTextareaValue).trim();
    const targetRole = document.getElementById('ats-target-profile')?.value || 'sde-fullstack';

    // Show Scanning Animation
    reportViewport.innerHTML = this.renderScanningStateHTML();

    const logText = document.getElementById('scanner-log-text');
    const barFill = document.getElementById('scan-bar-fill');

    const logs = [
      'Normalizing resume tokens & text structure...',
      'Matching technical keywords against target role criteria...',
      'Evaluating project action verbs & quantifiable metrics...',
      'Calculating weighted ATS match rate and gap analysis...'
    ];

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (barFill) barFill.style.width = `${step * 25}%`;
      if (logText && logs[step]) logText.textContent = logs[step];

      if (step >= 4) {
        clearInterval(interval);
        const filename = this.uploadedFile ? this.uploadedFile.name : (rawTextareaValue ? 'Pasted_Resume_Text' : 'Empty_Input');
        const analysis = analyzeATSResume(fullText, targetRole);
        reportViewport.innerHTML = this.renderReportResultsHTML(analysis, filename);

        // Bind Re-audit button
        const reAuditBtn = document.getElementById('btn-re-audit');
        if (reAuditBtn) {
          reAuditBtn.addEventListener('click', () => {
            this.uploadedFile = null;
            this.uploadedFileText = '';
            this.render(container);
          });
        }

        const exportBtn = document.getElementById('btn-export-report');
        if (exportBtn) {
          exportBtn.addEventListener('click', () => {
            alert(`ATS Optimization Summary for ${filename} (Match Score: ${analysis.overallScore}%) generated!`);
          });
        }
      }
    }, 400);
  }
};
