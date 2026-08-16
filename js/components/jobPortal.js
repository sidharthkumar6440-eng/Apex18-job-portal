/**
 * React-powered Job Portal Component
 * Features React state hooks (useState, useMemo, useEffect) for functional search,
 * location filter, job type filter, local state job array management,
 * and smooth real-time 'Applied' status & top stats counter increment.
 */

import { JOBS_DATA } from '../data/jobsData.js';
import { DSA_PROBLEMS } from '../data/dsaSheetData.js';
import { Storage } from '../storage.js';

export const JobPortalComponent = {
  render(container, onAppStatusUpdate) {
    // If React is available, render React tree into container
    if (window.React && window.ReactDOM) {
      if (container._reactRoot) {
        try {
          container._reactRoot.unmount();
        } catch (e) {}
        container._reactRoot = null;
      }
      container.innerHTML = '';
      const root = window.ReactDOM.createRoot(container);
      container._reactRoot = root;
      root.render(window.React.createElement(JobPortalReactApp, { onAppStatusUpdate }));
    } else {
      console.warn("React library fallback");
    }
  },

  // Export helper for global search opening detail modal
  openJobDetailModal(jobId) {
    const event = new CustomEvent('open-job-detail-modal', { detail: { jobId } });
    window.dispatchEvent(event);
  }
};

// React Component Definition
function JobPortalReactApp({ onAppStatusUpdate }) {
  const { useState, useMemo, useEffect } = window.React;

  // React State Hook for Right Sidebar Visibility ('Daily Streak & DSA Checklist')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Listen for top hero widget clicks to open sidebar
  useEffect(() => {
    const handleOpenSidebar = () => setIsSidebarOpen(true);
    const dsaWidget = document.getElementById('widget-dsa-solved');
    const streakWidget = document.getElementById('widget-streak');
    if (dsaWidget) dsaWidget.addEventListener('click', handleOpenSidebar);
    if (streakWidget) streakWidget.addEventListener('click', handleOpenSidebar);

    return () => {
      if (dsaWidget) dsaWidget.removeEventListener('click', handleOpenSidebar);
      if (streakWidget) streakWidget.removeEventListener('click', handleOpenSidebar);
    };
  }, []);

  // React State Hook for Job Postings Array
  const [jobs, setJobs] = useState(() => {
    const existingApps = Storage.getApplications();
    const appliedJobIds = new Set(existingApps.map(a => a.jobId));
    return JOBS_DATA.map(j => ({
      ...j,
      isApplied: appliedJobIds.has(j.id)
    }));
  });

  // React State Hook for Submitted Applications
  const [applications, setApplications] = useState(() => Storage.getApplications());

  // React State Hook for Bookmarked Saved Jobs
  const [savedJobIds, setSavedJobIds] = useState(() => Storage.getSavedJobs());

  // React State Hooks for Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');

  // Active View Tab ('all', 'saved', 'applications')
  const [activeTab, setActiveTab] = useState('all');

  // Modal State
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyModalJob, setApplyModalJob] = useState(null);

  // Listen for global search detail modal requests
  useEffect(() => {
    const handleGlobalModalReq = (e) => {
      const targetJob = jobs.find(j => j.id === e.detail.jobId);
      if (targetJob) setSelectedJob(targetJob);
    };
    window.addEventListener('open-job-detail-modal', handleGlobalModalReq);
    return () => window.removeEventListener('open-job-detail-modal', handleGlobalModalReq);
  }, [jobs]);

  // Reactive Memoized Filtered Jobs
  const filteredJobs = useMemo(() => {
    let result = jobs;

    if (activeTab === 'saved') {
      result = result.filter(j => savedJobIds.includes(j.id));
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(j =>
        j.title.toLowerCase().includes(term) ||
        j.company.toLowerCase().includes(term) ||
        j.tags.some(t => t.toLowerCase().includes(term))
      );
    }

    if (locationFilter) {
      result = result.filter(j => j.location.toLowerCase().includes(locationFilter.toLowerCase()));
    }

    if (jobTypeFilter) {
      result = result.filter(j => j.type === jobTypeFilter);
    }

    if (experienceFilter) {
      result = result.filter(j => j.experience.includes(experienceFilter));
    }

    return result;
  }, [jobs, savedJobIds, activeTab, searchTerm, locationFilter, jobTypeFilter, experienceFilter]);

  // Toggle Bookmark Handler
  const toggleBookmark = (e, jobId) => {
    e.stopPropagation();
    const updatedSaved = Storage.toggleSaveJob(jobId);
    setSavedJobIds([...updatedSaved]);
  };

  // React State Hook Handler for Applying to a Job
  const handleApplyJob = (job, customResumeName = 'Standard_ATS_Resume.pdf') => {
    // 1. Update job status to 'Applied' in local jobs state array
    setJobs(prevJobs => prevJobs.map(j => {
      if (j.id === job.id) {
        return { ...j, isApplied: true };
      }
      return j;
    }));

    // 2. Add to Local Storage & Applications state
    const newApp = Storage.submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      resumeName: customResumeName
    });

    setApplications(prev => [newApp, ...prev.filter(a => a.jobId !== job.id)]);

    // 3. Smoothly update top stats counter without full page reload
    if (onAppStatusUpdate) onAppStatusUpdate();

    // 4. Close modals
    setSelectedJob(null);
    setApplyModalJob(null);

    // Toast feedback
    showToastNotification(`Application submitted for ${job.title} at ${job.company}!`);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setJobTypeFilter('');
    setExperienceFilter('');
  };

  return window.React.createElement('div', { className: 'job-portal-react-root' },
    // Header Row
    window.React.createElement('div', { className: 'portal-header' },
      window.React.createElement('div', { className: 'portal-title-block' },
        window.React.createElement('h1', { className: 'page-title' }, 'Explore Tech Jobs & Internships'),
        window.React.createElement('p', { className: 'page-subtitle' }, 'Curated high-growth software roles with direct hiring access')
      ),
      window.React.createElement('div', { className: 'portal-nav-pills' },
        window.React.createElement('button', {
          className: `pill-btn ${activeTab === 'all' ? 'active' : ''}`,
          onClick: () => setActiveTab('all')
        }, `💼 All Jobs (${jobs.length})`),
        window.React.createElement('button', {
          className: `pill-btn ${activeTab === 'saved' ? 'active' : ''}`,
          onClick: () => setActiveTab('saved')
        }, `🔖 Saved Jobs (${savedJobIds.length})`),
        window.React.createElement('button', {
          className: `pill-btn ${activeTab === 'applications' ? 'active' : ''}`,
          onClick: () => setActiveTab('applications')
        }, `📝 My Applications (${applications.length})`)
      )
    ),

    // Content Body based on Active Tab
    activeTab === 'applications'
      ? renderApplicationsTable(applications, (jobId) => {
          const target = jobs.find(j => j.id === jobId);
          if (target) setSelectedJob(target);
        }, () => setActiveTab('all'))
      : window.React.createElement('div', { className: 'jobs-layout' },
          // Sidebar Filter Card
          window.React.createElement('aside', { className: 'filter-card card' },
            window.React.createElement('div', { className: 'filter-header' },
              window.React.createElement('h3', null, '🔍 Search & Filters'),
              window.React.createElement('button', { className: 'text-btn', onClick: handleResetFilters }, 'Reset')
            ),

            // Search Keyword Input
            window.React.createElement('div', { className: 'form-group' },
              window.React.createElement('label', { className: 'form-label' }, 'Job Search Keyword'),
              window.React.createElement('input', {
                type: 'text',
                className: 'form-input',
                placeholder: 'Role, skill, company...',
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value)
              })
            ),

            // Job Type Dropdown Filter
            window.React.createElement('div', { className: 'form-group' },
              window.React.createElement('label', { className: 'form-label' }, 'Job Type'),
              window.React.createElement('select', {
                className: 'form-select',
                value: jobTypeFilter,
                onChange: (e) => setJobTypeFilter(e.target.value)
              },
                window.React.createElement('option', { value: '' }, 'All Job Types'),
                window.React.createElement('option', { value: 'Full-time' }, 'Full-time'),
                window.React.createElement('option', { value: 'Internship' }, 'Internship')
              )
            ),

            // Location Dropdown Filter
            window.React.createElement('div', { className: 'form-group' },
              window.React.createElement('label', { className: 'form-label' }, 'Location'),
              window.React.createElement('select', {
                className: 'form-select',
                value: locationFilter,
                onChange: (e) => setLocationFilter(e.target.value)
              },
                window.React.createElement('option', { value: '' }, 'All Locations'),
                window.React.createElement('option', { value: 'Remote' }, 'Remote'),
                window.React.createElement('option', { value: 'Bangalore' }, 'Bangalore'),
                window.React.createElement('option', { value: 'Hyderabad' }, 'Hyderabad'),
                window.React.createElement('option', { value: 'Pune' }, 'Pune'),
                window.React.createElement('option', { value: 'Delhi NCR' }, 'Delhi NCR')
              )
            ),

            // Experience Level Filter
            window.React.createElement('div', { className: 'form-group' },
              window.React.createElement('label', { className: 'form-label' }, 'Experience Level'),
              window.React.createElement('select', {
                className: 'form-select',
                value: experienceFilter,
                onChange: (e) => setExperienceFilter(e.target.value)
              },
                window.React.createElement('option', { value: '' }, 'Any Experience'),
                window.React.createElement('option', { value: '0-1 Yrs' }, 'Fresher / 0-1 Yrs'),
                window.React.createElement('option', { value: '0-2 Yrs' }, '0-2 Yrs'),
                window.React.createElement('option', { value: '1-3 Yrs' }, '1-3 Yrs')
              )
            )
          ),

          // Jobs Grid Container
          window.React.createElement('main', { className: 'jobs-feed' },
            filteredJobs.length === 0
              ? window.React.createElement('div', { className: 'empty-state card' },
                  window.React.createElement('div', { className: 'empty-icon' }, '🔍'),
                  window.React.createElement('h3', null, 'No Jobs Found Matching Criteria'),
                  window.React.createElement('p', null, 'Try adjusting your search terms, location, or job type filters.')
                )
              : window.React.createElement('div', { className: 'jobs-grid' },
                  filteredJobs.map(job => {
                    const isSaved = savedJobIds.includes(job.id);
                    return window.React.createElement('div', {
                      key: job.id,
                      className: `job-card ${job.featured ? 'featured' : ''}`
                    },
                      // Header
                      window.React.createElement('div', { className: 'job-card-header' },
                        window.React.createElement('div', { className: 'company-badge-row' },
                          window.React.createElement('span', { className: 'company-logo' }, job.logo),
                          window.React.createElement('div', null,
                            window.React.createElement('h4', { className: 'job-company' }, job.company),
                            window.React.createElement('span', { className: 'job-posted' }, job.postedDays)
                          )
                        ),
                        window.React.createElement('button', {
                          className: `bookmark-btn ${isSaved ? 'saved' : ''}`,
                          onClick: (e) => toggleBookmark(e, job.id),
                          title: isSaved ? 'Unsave Job' : 'Save Job'
                        }, isSaved ? '★' : '☆')
                      ),

                      // Title
                      window.React.createElement('h3', { className: 'job-title' }, job.title),

                      // Meta Row
                      window.React.createElement('div', { className: 'job-meta-row' },
                        window.React.createElement('span', { className: 'meta-item' }, `📍 ${job.location}`),
                        window.React.createElement('span', { className: 'meta-item' }, `💼 ${job.type}`),
                        window.React.createElement('span', { className: 'meta-item' }, `🎯 ${job.experience}`),
                        window.React.createElement('span', { className: 'meta-item salary' }, `💰 ${job.salary}`)
                      ),

                      // Tags
                      window.React.createElement('div', { className: 'job-tags' },
                        job.tags.map(t => window.React.createElement('span', { key: t, className: 'tag-badge' }, t))
                      ),

                      // Footer Action
                      window.React.createElement('div', { className: 'job-card-footer' },
                        window.React.createElement('span', { className: 'applicants-text' }, `👥 ${job.applicantsCount} applicants`),
                        window.React.createElement('button', {
                          className: `btn ${job.isApplied ? 'btn-success' : 'btn-primary'}`,
                          disabled: job.isApplied,
                          onClick: () => setSelectedJob(job)
                        }, job.isApplied ? '✓ Applied' : 'View Role & Apply')
                      )
                    );
                  })
                )
        ),

    // Detail Modal Popup
    selectedJob && renderRoleDetailModal(selectedJob, () => setSelectedJob(null), (j) => {
      setSelectedJob(null);
      setApplyModalJob(j);
    }),

    // Apply Form Modal Popup
    applyModalJob && renderApplyFormModal(applyModalJob, () => setApplyModalJob(null), (j, resume) => handleApplyJob(j, resume))
  );
}

// Applications Table Sub-Component
function renderApplicationsTable(applications, onViewJob, onBrowseJobs) {
  if (applications.length === 0) {
    return window.React.createElement('div', { className: 'empty-state' },
      window.React.createElement('div', { className: 'empty-icon' }, '📂'),
      window.React.createElement('h3', null, 'No Applications Submitted Yet'),
      window.React.createElement('p', null, 'Explore active job openings and click "View Role & Apply" to track your progress here!'),
      window.React.createElement('button', { className: 'btn btn-primary', onClick: onBrowseJobs }, 'Browse Jobs')
    );
  }

  return window.React.createElement('div', { className: 'applications-container card' },
    window.React.createElement('h3', { className: 'section-title' }, `Submitted Job Applications (${applications.length})`),
    window.React.createElement('div', { className: 'table-responsive' },
      window.React.createElement('table', { className: 'custom-table' },
        window.React.createElement('thead', null,
          window.React.createElement('tr', null,
            window.React.createElement('th', null, 'Job Title & Company'),
            window.React.createElement('th', null, 'Applied Date'),
            window.React.createElement('th', null, 'Status'),
            window.React.createElement('th', null, 'Resume Submitted'),
            window.React.createElement('th', null, 'Actions')
          )
        ),
        window.React.createElement('tbody', null,
          applications.map(app => window.React.createElement('tr', { key: app.id },
            window.React.createElement('td', null,
              window.React.createElement('div', { className: 'app-job-meta' },
                window.React.createElement('strong', null, app.jobTitle),
                window.React.createElement('span', { className: 'text-muted' }, app.company)
              )
            ),
            window.React.createElement('td', null, new Date(app.appliedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })),
            window.React.createElement('td', null, window.React.createElement('span', { className: 'badge badge-success' }, app.status)),
            window.React.createElement('td', null, window.React.createElement('code', null, app.resumeName || 'Default_ATS_Resume.pdf')),
            window.React.createElement('td', null, window.React.createElement('button', {
              className: 'btn btn-sm btn-outline',
              onClick: () => onViewJob(app.jobId)
            }, 'View Details'))
          ))
        )
      )
    )
  );
}

// Role Detail Modal
function renderRoleDetailModal(job, onClose, onOpenApply) {
  return window.React.createElement('div', { className: 'modal-overlay', onClick: (e) => e.target.className === 'modal-overlay' && onClose() },
    window.React.createElement('div', { className: 'modal-card card' },
      window.React.createElement('button', { className: 'modal-close-btn', onClick: onClose }, '×'),
      window.React.createElement('div', { className: 'modal-header' },
        window.React.createElement('div', { className: 'company-info-lg' },
          window.React.createElement('span', { className: 'company-logo-lg' }, job.logo),
          window.React.createElement('div', null,
            window.React.createElement('h2', null, job.title),
            window.React.createElement('p', { className: 'company-name-sub' }, `${job.company} • ${job.location}`)
          )
        ),
        window.React.createElement('span', { className: 'salary-badge' }, job.salary)
      ),

      window.React.createElement('div', { className: 'modal-body' },
        window.React.createElement('div', { className: 'job-meta-grid' },
          window.React.createElement('div', { className: 'meta-box' }, window.React.createElement('span', null, 'Job Type'), window.React.createElement('strong', null, job.type)),
          window.React.createElement('div', { className: 'meta-box' }, window.React.createElement('span', null, 'Experience'), window.React.createElement('strong', null, job.experience)),
          window.React.createElement('div', { className: 'meta-box' }, window.React.createElement('span', null, 'Applicants'), window.React.createElement('strong', null, `${job.applicantsCount}+`)),
          window.React.createElement('div', { className: 'meta-box' }, window.React.createElement('span', null, 'Posted'), window.React.createElement('strong', null, job.postedDays))
        ),

        window.React.createElement('div', { className: 'modal-section' },
          window.React.createElement('h4', null, 'Role Overview'),
          window.React.createElement('p', null, job.description)
        ),

        window.React.createElement('div', { className: 'modal-section' },
          window.React.createElement('h4', null, 'Key Responsibilities'),
          window.React.createElement('ul', null, job.responsibilities.map((r, i) => window.React.createElement('li', { key: i }, r)))
        ),

        window.React.createElement('div', { className: 'modal-section' },
          window.React.createElement('h4', null, 'Requirements & Qualifications'),
          window.React.createElement('ul', null, job.requirements.map((req, i) => window.React.createElement('li', { key: i }, req)))
        )
      ),

      window.React.createElement('div', { className: 'modal-footer' },
        window.React.createElement('button', { className: 'btn btn-outline', onClick: onClose }, 'Close'),
        job.isApplied
          ? window.React.createElement('button', { className: 'btn btn-success', disabled: true }, '✓ Applied Already')
          : window.React.createElement('button', { className: 'btn btn-primary', onClick: () => onOpenApply(job) }, 'Confirm Application')
      )
    )
  );
}

// Apply Form Modal
function renderApplyFormModal(job, onClose, onSubmit) {
  return window.React.createElement('div', { className: 'modal-overlay', onClick: (e) => e.target.className === 'modal-overlay' && onClose() },
    window.React.createElement('div', { className: 'modal-card card sm' },
      window.React.createElement('button', { className: 'modal-close-btn', onClick: onClose }, '×'),
      window.React.createElement('div', { className: 'modal-header' },
        window.React.createElement('h3', null, `Apply to ${job.company}`),
        window.React.createElement('p', { className: 'text-muted' }, job.title)
      ),

      window.React.createElement('form', {
        className: 'modal-body',
        onSubmit: (e) => {
          e.preventDefault();
          const fileInput = document.getElementById('apply-resume-file');
          const fileName = fileInput?.files[0]?.name || 'Standard_ATS_Resume.pdf';
          onSubmit(job, fileName);
        }
      },
        window.React.createElement('div', { className: 'form-group' },
          window.React.createElement('label', { className: 'form-label' }, 'Full Name *'),
          window.React.createElement('input', { type: 'text', required: true, className: 'form-input', placeholder: 'Rahul Sharma' })
        ),
        window.React.createElement('div', { className: 'form-group' },
          window.React.createElement('label', { className: 'form-label' }, 'Email Address *'),
          window.React.createElement('input', { type: 'email', required: true, className: 'form-input', placeholder: 'rahul@example.com' })
        ),
        window.React.createElement('div', { className: 'form-group' },
          window.React.createElement('label', { className: 'form-label' }, 'Attach Resume (Text / PDF)'),
          window.React.createElement('input', { type: 'file', id: 'apply-resume-file', className: 'form-input', accept: '.pdf,.doc,.docx,.txt' })
        ),
        window.React.createElement('div', { className: 'modal-footer' },
          window.React.createElement('button', { type: 'button', className: 'btn btn-outline', onClick: onClose }, 'Cancel'),
          window.React.createElement('button', { type: 'submit', className: 'btn btn-primary' }, 'Submit Application')
        )
      )
    )
  );
}

// Toast Helper
function showToastNotification(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `<span>🎉</span> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Sidebar Drawer React Component for 'Daily Streak & DSA Checklist'
function SidebarDrawer({ isOpen, setIsSidebarOpen, onAppStatusUpdate }) {
  const { useState, useEffect } = window.React;
  const [dsaProgress, setDsaProgress] = useState(() => Storage.getDSAProgress());
  const [streak, setStreak] = useState(() => Storage.getStreak());

  useEffect(() => {
    if (isOpen) {
      setDsaProgress(Storage.getDSAProgress());
      setStreak(Storage.getStreak());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trendingIds = ['dsa-1', 'dsa-2', 'dsa-3', 'dsa-4', 'dsa-5'];
  const trendingProblems = (typeof DSA_PROBLEMS !== 'undefined' ? DSA_PROBLEMS : []).filter(p => trendingIds.includes(p.id));
  const dsaSolved = Object.values(dsaProgress).filter(p => p.completed).length;

  const handleToggleCheck = (probId) => {
    const isCompleted = Storage.toggleDSACompleted(probId);
    if (isCompleted) {
      Storage.incrementStreak();
    }
    setDsaProgress({ ...Storage.getDSAProgress() });
    setStreak({ ...Storage.getStreak() });
    if (onAppStatusUpdate) onAppStatusUpdate();

    const streakWidget = document.getElementById('widget-streak');
    if (streakWidget) {
      streakWidget.classList.remove('streak-pulse-anim');
      void streakWidget.offsetWidth;
      streakWidget.classList.add('streak-pulse-anim');
      setTimeout(() => streakWidget.classList.remove('streak-pulse-anim'), 1200);
    }
  };

  return window.React.createElement('div', {
    className: 'drawer-overlay',
    onClick: (e) => {
      if (e.target.className === 'drawer-overlay') setIsSidebarOpen(false);
    }
  },
    window.React.createElement('div', { className: 'drawer-panel card' },
      // Header
      window.React.createElement('div', { className: 'drawer-header' },
        window.React.createElement('div', { className: 'drawer-title-row' },
          window.React.createElement('span', { className: 'drawer-title-icon' }, '🔥'),
          window.React.createElement('div', null,
            window.React.createElement('h3', null, 'Daily Streak & DSA Checklist'),
            window.React.createElement('p', { className: 'text-muted' }, 'Check off trending array & loop problems to boost your solved ratio & fire streak')
          )
        ),
        // RED CROSS CLOSE BUTTON WITH ACTIVE TOGGLE CLICK HANDLER onClick={() => setIsSidebarOpen(false)}
        window.React.createElement('button', {
          type: 'button',
          id: 'close-drawer-btn',
          className: 'modal-close-btn red-cross-btn',
          onClick: () => setIsSidebarOpen(false),
          'aria-label': 'Close Sidebar'
        }, '✕')
      ),

      // Body
      window.React.createElement('div', { className: 'drawer-body' },
        // Live Summary Banner
        window.React.createElement('div', { className: 'drawer-summary-banner' },
          window.React.createElement('div', { className: 'summary-box' },
            window.React.createElement('span', null, 'Solved Ratio'),
            window.React.createElement('strong', { id: 'drawer-ratio-text' }, `${dsaSolved} / ${typeof DSA_PROBLEMS !== 'undefined' ? DSA_PROBLEMS.length : 13}`)
          ),
          window.React.createElement('div', { className: 'summary-box' },
            window.React.createElement('span', null, 'Fire Streak'),
            window.React.createElement('strong', { id: 'drawer-streak-text', className: 'text-amber' }, `${streak.count} 🔥`)
          )
        ),

        window.React.createElement('h4', { className: 'mt-4 mb-2' }, '🔥 5 Trending Array & Loop Problems'),
        window.React.createElement('div', { className: 'trending-checklist-group' },
          trendingProblems.map(prob => {
            const status = dsaProgress[prob.id] || { completed: false };
            return window.React.createElement('div', {
              key: prob.id,
              className: `checklist-item-card ${status.completed ? 'completed' : ''}`
            },
              window.React.createElement('label', { className: 'checklist-label' },
                window.React.createElement('input', {
                  type: 'checkbox',
                  className: 'custom-checkbox drawer-prob-chk',
                  checked: !!status.completed,
                  onChange: () => handleToggleCheck(prob.id)
                }),
                window.React.createElement('div', { className: 'prob-meta' },
                  window.React.createElement('strong', null, prob.title),
                  window.React.createElement('span', { className: `badge diff-${prob.difficulty.toLowerCase()}` }, prob.difficulty)
                )
              ),
              window.React.createElement('button', {
                type: 'button',
                className: 'btn btn-xs btn-outline open-drawer-code',
                onClick: () => {
                  setIsSidebarOpen(false);
                  const event = new CustomEvent('open-dsa-problem', { detail: { problemId: prob.id } });
                  window.dispatchEvent(event);
                }
              }, 'Solve 💻')
            );
          })
        )
      )
    )
  );
}
