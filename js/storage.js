/**
 * LocalStorage Manager for Elevate Career & Prep Hub
 * Handles persistence for saved jobs, applications, DSA progress, notes, quiz scores & preferences.
 */

const STORAGE_KEYS = {
  SAVED_JOBS: 'apex18_saved_jobs',
  APPLICATIONS: 'apex18_job_applications',
  DSA_PROGRESS: 'apex18_dsa_progress', // { problemId: { completed: bool, revision: bool, note: string } }
  QUIZ_SCORES: 'apex18_quiz_scores', // [ { date, category, score, total } ]
  THEME: 'apex18_theme_preference',
  STREAK: 'apex18_user_streak',
  USER_SESSION: 'apex18_user_session'
};

export const Storage = {
  // User Session & Authentication
  getUserSession() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_SESSION)) || null;
    } catch {
      return null;
    }
  },
  setUserSession(userData) {
    localStorage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(userData));
  },
  clearUserSession() {
    localStorage.removeItem(STORAGE_KEYS.USER_SESSION);
  },

  // Theme
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  },
  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Saved Jobs
  getSavedJobs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED_JOBS)) || [];
    } catch {
      return [];
    }
  },
  toggleSaveJob(jobId) {
    const saved = this.getSavedJobs();
    const index = saved.indexOf(jobId);
    if (index > -1) {
      saved.splice(index, 1);
    } else {
      saved.push(jobId);
    }
    localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(saved));
    // Return updated array so callers can sync React state directly
    return saved;
  },
  isJobSaved(jobId) {
    return this.getSavedJobs().includes(jobId);
  },

  // Applications
  getApplications() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    } catch {
      return [];
    }
  },
  submitApplication(applicationData) {
    const apps = this.getApplications();
    const existingIndex = apps.findIndex(a => a.jobId === applicationData.jobId);
    const newApp = {
      id: 'APP-' + Date.now(),
      appliedAt: new Date().toISOString(),
      status: 'Applied', // Applied, Under Review, Interview Scheduled, Offer
      ...applicationData
    };
    if (existingIndex > -1) {
      apps[existingIndex] = newApp;
    } else {
      apps.unshift(newApp);
    }
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
    this.incrementStreak();
    return newApp;
  },

  // DSA Progress
  getDSAProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.DSA_PROGRESS)) || {};
    } catch {
      return {};
    }
  },
  getProblemStatus(problemId) {
    const progress = this.getDSAProgress();
    return progress[problemId] || { completed: false, revision: false, note: '' };
  },
  toggleDSACompleted(problemId) {
    const progress = this.getDSAProgress();
    if (!progress[problemId]) {
      progress[problemId] = { completed: true, revision: false, note: '' };
    } else {
      progress[problemId].completed = !progress[problemId].completed;
    }
    localStorage.setItem(STORAGE_KEYS.DSA_PROGRESS, JSON.stringify(progress));
    // Note: streak is incremented by the caller (app.js) only when marking as done
    return progress[problemId].completed;
  },
  toggleDSARevision(problemId) {
    const progress = this.getDSAProgress();
    if (!progress[problemId]) {
      progress[problemId] = { completed: false, revision: true, note: '' };
    } else {
      progress[problemId].revision = !progress[problemId].revision;
    }
    localStorage.setItem(STORAGE_KEYS.DSA_PROGRESS, JSON.stringify(progress));
    return progress[problemId].revision;
  },
  saveDSANote(problemId, noteText) {
    const progress = this.getDSAProgress();
    if (!progress[problemId]) {
      progress[problemId] = { completed: false, revision: false, note: noteText };
    } else {
      progress[problemId].note = noteText;
    }
    localStorage.setItem(STORAGE_KEYS.DSA_PROGRESS, JSON.stringify(progress));
  },

  // Quiz Scores
  saveQuizScore(category, score, total) {
    try {
      const scores = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORES)) || [];
      scores.unshift({
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        category,
        score,
        total,
        percentage: Math.round((score / total) * 100)
      });
      localStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(scores.slice(0, 20)));
      this.incrementStreak();
    } catch (e) {
      console.error('Error saving quiz score', e);
    }
  },
  getQuizScores() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORES)) || [];
    } catch {
      return [];
    }
  },

  // Streak Tracker
  getStreak() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEYS.STREAK)) || { count: 1, lastDate: new Date().toDateString() };
      return data;
    } catch {
      return { count: 1, lastDate: new Date().toDateString() };
    }
  },
  incrementStreak() {
    const today = new Date().toDateString();
    const streak = this.getStreak();
    if (streak.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (streak.lastDate === yesterday) {
        streak.count += 1;
      } else {
        streak.count = 1;
      }
      streak.lastDate = today;
      localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streak));
    }
  }
};
