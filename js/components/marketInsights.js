/**
 * Market Insights & Tech Trends Component
 * Interactive Big Data & Tech demand analytics featuring SVG Line & Bar Charts,
 * tech growth indicators, multi-stack toggles, and hiring surge metrics.
 */

export const MarketInsightsComponent = {
  chartType: 'line', // 'line' or 'bar'
  activeStacks: { python: true, java: true, sql: true, react: true },

  months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],

  seriesData: {
    python: { name: 'Python & AI/ML', color: '#00f2fe', data: [65, 72, 78, 85, 92, 98], growth: '+50.7%' },
    java: { name: 'Java & Microservices', color: '#7c3aed', data: [70, 74, 76, 80, 83, 88], growth: '+25.7%' },
    sql: { name: 'SQL & Big Data', color: '#10b981', data: [80, 82, 85, 89, 91, 95], growth: '+18.8%' },
    react: { name: 'React & Frontend', color: '#f59e0b', data: [60, 66, 73, 79, 84, 90], growth: '+50.0%' }
  },

  render(container) {
    container.innerHTML = `
      <div class="insights-header">
        <div class="insights-title-block">
          <h1 class="page-title">Big Data & Tech Market Insights</h1>
          <p class="page-subtitle">Real-time demand velocity, hiring index, and 6-month skill growth analytics</p>
        </div>

        <div class="chart-controls-toolbar">
          <div class="pill-group">
            <button class="pill-btn ${this.chartType === 'line' ? 'active' : ''}" id="btn-chart-line">
              📈 Line Chart
            </button>
            <button class="pill-btn ${this.chartType === 'bar' ? 'active' : ''}" id="btn-chart-bar">
              📊 Bar Chart
            </button>
          </div>
        </div>
      </div>

      <!-- Top Summary Metrics Grid -->
      <div class="insights-stats-grid">
        <div class="stat-card card">
          <div class="stat-card-header">
            <span class="stat-icon">🐍</span>
            <span class="badge badge-success">+50.7% Surge</span>
          </div>
          <h3>Python & GenAI</h3>
          <p class="text-muted">Demand Index: <strong>98 / 100</strong></p>
          <small class="stat-trend text-emerald">↑ Highest growth across SDE roles</small>
        </div>

        <div class="stat-card card">
          <div class="stat-card-header">
            <span class="stat-icon">☕</span>
            <span class="badge badge-accent">₹24 LPA Avg</span>
          </div>
          <h3>Java Distributed</h3>
          <p class="text-muted">Demand Index: <strong>88 / 100</strong></p>
          <small class="stat-trend text-purple">Top choice for MNC backend hiring</small>
        </div>

        <div class="stat-card card">
          <div class="stat-card-header">
            <span class="stat-icon">🗄️</span>
            <span class="badge badge-primary">95% Standard</span>
          </div>
          <h3>SQL & Big Data</h3>
          <p class="text-muted">Demand Index: <strong>95 / 100</strong></p>
          <small class="stat-trend text-cyan">Required in 9 out of 10 tech assessments</small>
        </div>

        <div class="stat-card card">
          <div class="stat-card-header">
            <span class="stat-icon">⚛️</span>
            <span class="badge badge-warning">+50.0% Growth</span>
          </div>
          <h3>React & Web Vitals</h3>
          <p class="text-muted">Demand Index: <strong>90 / 100</strong></p>
          <small class="stat-trend text-amber">Highest demand in remote tech roles</small>
        </div>
      </div>

      <!-- Main Analytics Viewport Layout -->
      <div class="insights-main-layout">
        <!-- SVG Chart Widget -->
        <div class="chart-viewport-card card">
          <div class="chart-header-row">
            <div>
              <h3>Tech Stack Hiring Index (6-Month Velocity)</h3>
              <p class="text-muted">Indexed demand score (0 - 100) from March 2026 to August 2026</p>
            </div>

            <!-- Legend Toggles -->
            <div class="chart-legend-toggles">
              ${Object.keys(this.seriesData).map(key => {
                const item = this.seriesData[key];
                return `
                  <label class="legend-toggle-item" style="color: ${item.color}">
                    <input type="checkbox" class="toggle-stack-chk" data-stack="${key}" ${this.activeStacks[key] ? 'checked' : ''}>
                    <span class="legend-dot" style="background: ${item.color}"></span>
                    ${item.name}
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Interactive Chart Box -->
          <div class="chart-svg-container" id="chart-svg-box">
            ${this.renderChartSVG()}
          </div>
        </div>

        <!-- Hiring Breakdown & Recommendations Panel -->
        <div class="insights-sidebar-card card">
          <h3>🚀 Key Takeaways & Prep Tips</h3>
          
          <div class="insights-list">
            <div class="insight-item">
              <div class="insight-bullet">1</div>
              <div>
                <strong>SQL & Database Mastery</strong>
                <p>SQL query optimization (CTEs, Window Functions, JOINS) remains the #1 tested subject across all tier-1 tech companies.</p>
              </div>
            </div>

            <div class="insight-item">
              <div class="insight-bullet">2</div>
              <div>
                <strong>Python + LLM Integration</strong>
                <p>Python demand surged +50.7% due to RAG and generative AI workflow adoption in enterprise backend services.</p>
              </div>
            </div>

            <div class="insight-item">
              <div class="insight-bullet">3</div>
              <div>
                <strong>Java Microservices Demand</strong>
                <p>High-concurrency Java Spring Boot skills command premium compensation packages for freshers (₹18 - ₹24 LPA).</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  renderChartSVG() {
    const width = 720;
    const height = 320;
    const padding = { top: 40, right: 30, bottom: 40, left: 45 };

    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    const maxVal = 100;
    const minVal = 50;

    const getY = (val) => padding.top + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;
    const getX = (index) => padding.left + (index / (this.months.length - 1)) * chartW;

    // Y Axis Grid lines
    const yTicks = [50, 65, 80, 95, 100];
    let gridLinesHtml = yTicks.map(val => {
      const y = getY(val);
      return `
        <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="var(--border-color)" stroke-dasharray="3,3" />
        <text x="${padding.left - 10}" y="${y + 4}" fill="var(--text-muted)" font-size="11" text-anchor="end">${val}</text>
      `;
    }).join('');

    // X Axis Labels
    let xLabelsHtml = this.months.map((m, i) => {
      const x = getX(i);
      return `<text x="${x}" y="${height - 12}" fill="var(--text-muted)" font-size="12" text-anchor="middle">${m}</text>`;
    }).join('');

    // Active Series Elements
    let seriesHtml = '';

    if (this.chartType === 'line') {
      Object.keys(this.seriesData).forEach(key => {
        if (!this.activeStacks[key]) return;
        const series = this.seriesData[key];
        const points = series.data.map((val, i) => `${getX(i)},${getY(val)}`).join(' ');

        // Polyline (correct SVG element for multi-segment lines)
        seriesHtml += `
          <polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        `;

        // Points
        series.data.forEach((val, i) => {
          const cx = getX(i);
          const cy = getY(val);
          seriesHtml += `
            <circle cx="${cx}" cy="${cy}" r="5" fill="${series.color}" stroke="#0b0f19" stroke-width="2">
              <title>${series.name} (${this.months[i]}): ${val} Index Score</title>
            </circle>
          `;
        });
      });
    } else {
      // Bar Chart Rendering
      const numActive = Object.keys(this.activeStacks).filter(k => this.activeStacks[k]).length || 1;
      const groupWidth = chartW / this.months.length;
      const barWidth = Math.min(16, (groupWidth * 0.7) / numActive);

      this.months.forEach((m, i) => {
        const groupCenterX = getX(i);
        let barOffsetIndex = 0;

        Object.keys(this.seriesData).forEach(key => {
          if (!this.activeStacks[key]) return;
          const series = this.seriesData[key];
          const val = series.data[i];
          const barH = ((val - minVal) / (maxVal - minVal)) * chartH;
          const x = groupCenterX - ((numActive * barWidth) / 2) + (barOffsetIndex * barWidth);
          const y = getY(val);

          seriesHtml += `
            <rect x="${x}" y="${y}" width="${barWidth - 2}" height="${barH}" fill="${series.color}" rx="3" opacity="0.9">
              <title>${series.name} (${m}): ${val}</title>
            </rect>
          `;
          barOffsetIndex++;
        });
      });
    }

    return `
      <svg viewBox="0 0 ${width} ${height}" class="insights-svg">
        <g class="grid-lines">${gridLinesHtml}</g>
        <g class="x-labels">${xLabelsHtml}</g>
        <g class="series-group">${seriesHtml}</g>
      </svg>
    `;
  },

  bindEvents(container) {
    const lineBtn = document.getElementById('btn-chart-line');
    const barBtn = document.getElementById('btn-chart-bar');

    if (lineBtn) {
      lineBtn.addEventListener('click', () => {
        this.chartType = 'line';
        this.render(container);
      });
    }

    if (barBtn) {
      barBtn.addEventListener('click', () => {
        this.chartType = 'bar';
        this.render(container);
      });
    }

    container.querySelectorAll('.toggle-stack-chk').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const stack = e.target.dataset.stack;
        this.activeStacks[stack] = e.target.checked;
        const svgBox = document.getElementById('chart-svg-box');
        if (svgBox) svgBox.innerHTML = this.renderChartSVG();
      });
    });
  }
};
