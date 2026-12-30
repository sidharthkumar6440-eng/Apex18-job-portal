/**
 * Dedicated Topic-Wise DSA Preparation Sheet Component
 * Interactive problem tracker with code runner, notes, difficulty filters, and completion metrics.
 */

import { DSA_TOPICS, DSA_PROBLEMS } from '../data/dsaSheetData.js';
import { Storage } from '../storage.js';

export const DSASheetComponent = {
  activeTopic: 'all',
  activeDifficulty: 'all',
  activeStatus: 'all', // 'all', 'completed', 'revision'
  searchQuery: '',

  render(container) {
    const progress = Storage.getDSAProgress();
    const totalProblems = DSA_PROBLEMS.length;
    const completedCount = Object.values(progress).filter(p => p.completed).length;
    const completionPct = Math.round((completedCount / totalProblems) * 100);

    container.innerHTML = `
      <div class="dsa-header">
        <div class="dsa-title-block">
          <h1 class="page-title">Curated Topic-Wise DSA Sheet</h1>
          <p class="page-subtitle">Master SDE Coding Rounds with 12 structured topic categories, progress tracking, and in-browser code editor</p>
        </div>

        <!-- Overall Progress Meter -->
        <div class="dsa-progress-card card">
          <div class="progress-info-row">
            <div>
              <span class="progress-label">Overall Completion</span>
              <h3>${completedCount} / ${totalProblems} Problems Solved</h3>
            </div>
            <div class="progress-pct-badge">${completionPct}%</div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${completionPct}%"></div>
          </div>
        </div>
      </div>

      <!-- Controls & Filters Bar -->
      <div class="dsa-controls-card card">
        <div class="controls-row">
          <div class="search-box">
            <input type="text" id="dsa-search" class="form-input" placeholder="Search problem by name, topic..." value="${this.searchQuery}">
          </div>

          <div class="filter-group-inline">
            <select id="dsa-filter-difficulty" class="form-select sm">
              <option value="all" ${this.activeDifficulty === 'all' ? 'selected' : ''}>All Difficulties</option>
              <option value="Easy" ${this.activeDifficulty === 'Easy' ? 'selected' : ''}>Easy</option>
              <option value="Medium" ${this.activeDifficulty === 'Medium' ? 'selected' : ''}>Medium</option>
              <option value="Hard" ${this.activeDifficulty === 'Hard' ? 'selected' : ''}>Hard</option>
            </select>

            <select id="dsa-filter-status" class="form-select sm">
              <option value="all" ${this.activeStatus === 'all' ? 'selected' : ''}>All Problems</option>
              <option value="completed" ${this.activeStatus === 'completed' ? 'selected' : ''}>Completed</option>
              <option value="revision" ${this.activeStatus === 'revision' ? 'selected' : ''}>Marked for Revision</option>
            </select>
          </div>
        </div>

        <!-- Topics Horizontal Pills -->
        <div class="topic-pills-scroll">
          <button class="pill-btn ${this.activeTopic === 'all' ? 'active' : ''}" data-topic="all">
            All Topics (${totalProblems})
          </button>
          ${DSA_TOPICS.map(topic => {
            const topicProblems = DSA_PROBLEMS.filter(p => p.topicId === topic.id);
            const topicDone = topicProblems.filter(p => Storage.getProblemStatus(p.id).completed).length;
            return `
              <button class="pill-btn ${this.activeTopic === topic.id ? 'active' : ''}" data-topic="${topic.id}">
                ${topic.icon} ${topic.name} (${topicDone}/${topicProblems.length})
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Problems Table -->
      <div class="dsa-table-container card">
        <div class="table-responsive">
          <table class="custom-table dsa-table">
            <thead>
              <tr>
                <th style="width: 50px;">Status</th>
                <th>Problem Title</th>
                <th style="width: 120px;">Topic</th>
                <th style="width: 100px;">Difficulty</th>
                <th style="width: 140px;">Complexity</th>
                <th style="width: 60px;">Revision</th>
                <th style="width: 180px;">Actions</th>
              </tr>
            </thead>
            <tbody id="dsa-problems-body">
              ${this.renderProblemsRows()}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  renderProblemsRows() {
    let list = DSA_PROBLEMS;

    if (this.activeTopic !== 'all') {
      list = list.filter(p => p.topicId === this.activeTopic);
    }

    if (this.activeDifficulty !== 'all') {
      list = list.filter(p => p.difficulty === this.activeDifficulty);
    }

    if (this.activeStatus === 'completed') {
      list = list.filter(p => Storage.getProblemStatus(p.id).completed);
    } else if (this.activeStatus === 'revision') {
      list = list.filter(p => Storage.getProblemStatus(p.id).revision);
    }

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.topicId.toLowerCase().includes(q));
    }

    if (list.length === 0) {
      return `
        <tr>
          <td colspan="7" class="text-center py-4">
            <div class="empty-state-sm">
              <span>🎯</span> No problems match your selected filters.
            </div>
          </td>
        </tr>
      `;
    }

    return list.map(prob => {
      const status = Storage.getProblemStatus(prob.id);
      const topicObj = DSA_TOPICS.find(t => t.id === prob.topicId) || { name: prob.topicId, icon: '📌' };

      return `
        <tr class="${status.completed ? 'row-completed' : ''}" data-problem-id="${prob.id}">
          <td>
            <input type="checkbox" class="custom-checkbox toggle-dsa-completed" 
              data-id="${prob.id}" ${status.completed ? 'checked' : ''}>
          </td>
          <td>
            <div class="problem-title-block">
              <strong class="problem-title-text">${prob.title}</strong>
              ${status.note ? `<span class="note-indicator" title="Has Personal Note">📝</span>` : ''}
            </div>
          </td>
          <td><span class="topic-chip">${topicObj.icon} ${topicObj.name}</span></td>
          <td>
            <span class="badge diff-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
          </td>
          <td><code>${prob.timeComplexity}</code></td>
          <td>
            <button class="star-btn ${status.revision ? 'active' : ''} toggle-dsa-revision" data-id="${prob.id}">
              ${status.revision ? '⭐' : '☆'}
            </button>
          </td>
          <td>
            <div class="btn-group-sm">
              <button class="btn btn-sm btn-accent open-code-editor" data-id="${prob.id}">
                💻 Solve Code
              </button>
              <a href="${prob.lcUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">
                🔗 LeetCode
              </a>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  },

  bindEvents(container) {
    // Search
    const searchInput = document.getElementById('dsa-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        const body = document.getElementById('dsa-problems-body');
        if (body) body.innerHTML = this.renderProblemsRows();
      });
    }

    // Difficulty filter
    const diffSelect = document.getElementById('dsa-filter-difficulty');
    if (diffSelect) {
      diffSelect.addEventListener('change', (e) => {
        this.activeDifficulty = e.target.value;
        this.render(container);
      });
    }

    // Status filter
    const statusSelect = document.getElementById('dsa-filter-status');
    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        this.activeStatus = e.target.value;
        this.render(container);
      });
    }

    // Topic Pills
    container.querySelectorAll('.topic-pills-scroll .pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeTopic = e.currentTarget.dataset.topic;
        this.render(container);
      });
    });

    // Table click handlers
    container.addEventListener('change', (e) => {
      if (e.target.classList.contains('toggle-dsa-completed')) {
        const id = e.target.dataset.id;
        Storage.toggleDSACompleted(id);
        this.render(container);
      }
    });

    container.addEventListener('click', (e) => {
      const starBtn = e.target.closest('.toggle-dsa-revision');
      if (starBtn) {
        const id = starBtn.dataset.id;
        Storage.toggleDSARevision(id);
        this.render(container);
      }

      const solveBtn = e.target.closest('.open-code-editor');
      if (solveBtn) {
        const id = solveBtn.dataset.id;
        this.openCodeRunnerModal(id);
      }
    });
  },

  openCodeRunnerModal(problemId) {
    const prob = DSA_PROBLEMS.find(p => p.id === problemId);
    if (!prob) return;

    let selectedLang = 'javascript';
    const status = Storage.getProblemStatus(prob.id);

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'code-runner-modal';

    const getStarterCode = (lang) => prob.starterCode[lang] || prob.starterCode.javascript || '// Write solution here';

    modalOverlay.innerHTML = `
      <div class="modal-card card xl code-editor-layout">
        <button class="modal-close-btn">&times;</button>
        
        <!-- Left Panel: Problem Statement -->
        <div class="editor-left-panel">
          <div class="problem-header-bar">
            <span class="badge diff-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
            <h2>${prob.title}</h2>
          </div>

          <div class="problem-desc-content">
            <pre class="statement-text">${prob.statement}</pre>

            <div class="example-box">
              <strong>Example 1:</strong>
              <div><code>Input: ${prob.exampleInput}</code></div>
              <div><code>Output: ${prob.exampleOutput}</code></div>
              ${prob.explanation ? `<p><em>${prob.explanation}</em></p>` : ''}
            </div>

            <div class="hint-accordion">
              <details>
                <summary>💡 Need a Hint?</summary>
                <p>${prob.hint}</p>
              </details>
            </div>

            <!-- Notes Section -->
            <div class="user-notes-section">
              <label class="form-label">📝 My Personal Solution Notes & Complexity</label>
              <textarea id="user-dsa-note" class="form-textarea" rows="3" placeholder="Save your approach, space complexity intuition, or edge cases here...">${status.note || ''}</textarea>
              <button id="save-note-btn" class="btn btn-sm btn-outline mt-2">Save Note</button>
            </div>
          </div>
        </div>

        <!-- Right Panel: Code Workspace -->
        <div class="editor-right-panel">
          <div class="editor-toolbar">
            <div class="lang-selector">
              <label>Language:</label>
              <select id="editor-lang-select" class="form-select sm">
                <option value="javascript">JavaScript (ES6)</option>
                <option value="python">Python 3</option>
                <option value="cpp">C++17</option>
                <option value="java">Java 17</option>
              </select>
            </div>

            <button id="run-code-btn" class="btn btn-success btn-sm">
              ▶ Run & Test Code
            </button>
          </div>

          <div class="code-area-wrapper">
            <textarea id="code-editor-textarea" class="code-textarea" spellcheck="false">${getStarterCode(selectedLang)}</textarea>
          </div>

          <div class="test-results-panel">
            <div class="test-header">
              <strong>Test Case Output Console</strong>
              <span id="test-status-badge" class="badge">Ready</span>
            </div>
            <div id="test-output-log" class="test-output-log">
              Click "Run & Test Code" to execute test suite.
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modalOverlay);

    // Bind Editor Events
    const close = () => modalOverlay.remove();
    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', close);

    const langSelect = modalOverlay.querySelector('#editor-lang-select');
    const editorArea = modalOverlay.querySelector('#code-editor-textarea');

    langSelect.addEventListener('change', (e) => {
      selectedLang = e.target.value;
      editorArea.value = getStarterCode(selectedLang);
    });

    const noteBtn = modalOverlay.querySelector('#save-note-btn');
    noteBtn.addEventListener('click', () => {
      const noteVal = modalOverlay.querySelector('#user-dsa-note').value;
      Storage.saveDSANote(prob.id, noteVal);
      noteBtn.textContent = '✓ Saved!';
      setTimeout(() => noteBtn.textContent = 'Save Note', 2000);
    });

    const runBtn = modalOverlay.querySelector('#run-code-btn');
    const outputLog = modalOverlay.querySelector('#test-output-log');
    const statusBadge = modalOverlay.querySelector('#test-status-badge');

    runBtn.addEventListener('click', () => {
      statusBadge.textContent = 'Executing...';
      statusBadge.className = 'badge badge-warning';
      outputLog.innerHTML = `<span class="spinner">⚙️</span> Compiling code and executing test cases...`;

      setTimeout(() => {
        const result = this.executeCodeTests(prob, selectedLang, editorArea.value);
        statusBadge.textContent = result.badgeText;
        statusBadge.className = `badge ${result.badgeClass}`;
        outputLog.innerHTML = result.html;

        if (result.allPassed && !Storage.getProblemStatus(prob.id).completed) {
          Storage.toggleDSACompleted(prob.id);
        }
      }, 250);
    });
  },

  deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!this.deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
    if (a instanceof RegExp && b instanceof RegExp) return a.source === b.source && a.flags === b.flags;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, key) || !this.deepEqual(a[key], b[key])) return false;
    }
    return true;
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  formatOutputValue(val) {
    if (val === undefined) return 'undefined';
    if (typeof val === 'number' && !Number.isFinite(val)) return String(val);
    if (typeof val === 'function') return '[Function]';
    try {
      const serialized = JSON.stringify(val);
      return serialized === undefined ? String(val) : serialized;
    } catch {
      return String(val);
    }
  },

  extractFunctionNames(code) {
    const names = [];
    const fnDeclRegex = /function\s+([a-zA-Z_$][\w$]*)\s*\(/g;
    const varFnRegex = /(?:const|let|var)\s+([a-zA-Z_$][\w$]*)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[a-zA-Z_$][\w$]*\s*=>)/g;
    let match;
    while ((match = fnDeclRegex.exec(code)) !== null) {
      if (!names.includes(match[1])) names.push(match[1]);
    }
    while ((match = varFnRegex.exec(code)) !== null) {
      if (!names.includes(match[1])) names.push(match[1]);
    }
    return names;
  },

  executeCodeTests(prob, lang, userCode) {
    if (lang !== 'javascript') {
      return {
        allPassed: false,
        badgeText: 'JS Runtime Required',
        badgeClass: 'badge-warning',
        html: `<div class="info-alert">In-browser live execution and output assertion currently supports <strong>JavaScript (ES6)</strong>. Switch the Language selector to JavaScript (ES6) to run and verify test cases.</div>`
      };
    }

    class ListNode {
      constructor(val = 0, next = null) { this.val = val; this.next = next; }
    }
    class TreeNode {
      constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
    }
    const arrayToListNode = (arr) => {
      if (!Array.isArray(arr) || arr.length === 0) return null;
      const dummy = new ListNode(0);
      let curr = dummy;
      for (const item of arr) { curr.next = new ListNode(item); curr = curr.next; }
      return dummy.next;
    };
    const listNodeToArray = (head) => {
      const res = [];
      let curr = head, steps = 0;
      while (curr !== null && curr !== undefined) {
        if (++steps > 10000) throw new Error('Cycle detected in returned Linked List.');
        res.push(curr.val);
        curr = curr.next;
      }
      return res;
    };
    const arrayToTreeNode = (arr) => {
      if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null) return null;
      const root = new TreeNode(arr[0]);
      const queue = [root];
      let i = 1;
      while (queue.length > 0 && i < arr.length) {
        const node = queue.shift();
        if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
          node.left = new TreeNode(arr[i]);
          queue.push(node.left);
        }
        i++;
        if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
          node.right = new TreeNode(arr[i]);
          queue.push(node.right);
        }
        i++;
      }
      return root;
    };

    const starterNames = this.extractFunctionNames(prob.starterCode?.javascript || '');
    const userNames = this.extractFunctionNames(userCode);
    const candidates = [...new Set([...starterNames, ...userNames])];
    const expectedTargetName = starterNames[0] || userNames[0] || '';

    let targetFn = null;
    let resolvedName = expectedTargetName;
    try {
      const lookupChecks = candidates
        .map(name => `if (typeof ${name} === 'function') return { fn: ${name}, name: '${name}' };`)
        .join('\n');
      const factory = new Function('ListNode', 'TreeNode', `${userCode}\n${lookupChecks}\nreturn null;`);
      const resolved = factory(ListNode, TreeNode);
      if (resolved && typeof resolved.fn === 'function') {
        targetFn = resolved.fn;
        resolvedName = resolved.name;
      }
    } catch (err) {
      return {
        allPassed: false,
        badgeText: 'Compilation Error',
        badgeClass: 'badge-danger',
        html: `<div class="text-danger"><strong>Syntax / Compilation Error:</strong> ${this.escapeHtml(err.message)}</div>`
      };
    }

    if (!targetFn) {
      return {
        allPassed: false,
        badgeText: 'Function Not Found',
        badgeClass: 'badge-danger',
        html: `<div class="text-danger"><strong>Execution Error:</strong> Target function <code>${this.escapeHtml(expectedTargetName || 'solution')}</code> is not defined. Please define your function and try again.</div>`
      };
    }

    let passed = 0;
    let logHtml = '';

    prob.testCases.forEach((tc, idx) => {
      const t0 = performance.now();
      let expectedOutput;
      let actualOutput;
      let runtimeErr = null;

      try {
        expectedOutput = new Function(`return (${tc.expected});`)();
        const args = new Function(`return [${tc.input}];`)();

        if ((prob.id === 'dsa-10' || resolvedName === 'reverseList') && Array.isArray(args[0])) {
          args[0] = arrayToListNode(args[0]);
          const rawResult = targetFn(...args);
          if (rawResult === undefined) {
            actualOutput = undefined;
          } else if (rawResult === null || (typeof rawResult === 'object' && !Array.isArray(rawResult) && 'val' in rawResult && 'next' in rawResult)) {
            actualOutput = listNodeToArray(rawResult);
          } else {
            actualOutput = rawResult;
          }
        } else if ((prob.id === 'dsa-11' || resolvedName === 'maxDepth') && Array.isArray(args[0])) {
          args[0] = arrayToTreeNode(args[0]);
          actualOutput = targetFn(...args);
        } else {
          actualOutput = targetFn(...args);
        }
      } catch (err) {
        runtimeErr = err;
      }

      const elapsedMs = Math.max(0.1, performance.now() - t0).toFixed(2);
      const isPass = !runtimeErr && actualOutput !== undefined && this.deepEqual(actualOutput, expectedOutput);
      if (isPass) passed++;

      const expectedDisplay = runtimeErr && expectedOutput === undefined ? tc.expected : this.formatOutputValue(expectedOutput);
      const actualDisplay = runtimeErr ? `Error: ${runtimeErr.message}` : this.formatOutputValue(actualOutput);
      const failReason = runtimeErr ? 'Runtime Error' : (actualOutput === undefined ? 'Returned undefined' : 'Output Mismatch');

      logHtml += `<div class="test-case-line">`;
      logHtml += `<div><strong>Test Case ${idx + 1}:</strong> Input: <code>${this.escapeHtml(tc.input)}</code></div>`;
      logHtml += `<div>Expected Output: <code>${this.escapeHtml(expectedDisplay)}</code></div>`;
      logHtml += `<div>Actual Output: <code>${this.escapeHtml(actualDisplay)}</code></div>`;
      if (isPass) {
        logHtml += `<div class="text-success">✓ Passed (${elapsedMs}ms)</div>`;
      } else {
        logHtml += `<div class="text-danger">✗ Failed (${this.escapeHtml(failReason)} • ${elapsedMs}ms)</div>`;
      }
      logHtml += `</div><hr>`;
    });

    const total = prob.testCases.length;
    const allPassed = total > 0 && passed === total;
    return {
      allPassed,
      badgeText: allPassed ? `All Tests Passed (${passed}/${total})` : `Tests Failed (${passed}/${total} Passed)`,
      badgeClass: allPassed ? 'badge-success' : 'badge-danger',
      html: logHtml
    };
  }
};
