// ================================================
// storage.js — LocalStorage Utilities for Career Tool
// ================================================

// Keys (with optional versioning for easier migration)
const STORAGE_VERSION = "v1";
const KEYS = {
  USERS: `career_users_${STORAGE_VERSION}`,
  CURRENT_USER: `career_current_user_${STORAGE_VERSION}`,
  ASSESSMENTS: `career_assessments_${STORAGE_VERSION}`,
  RESULTS: `career_results_${STORAGE_VERSION}`,
};

// -----------------------------
// 🔧 Helper: Safe JSON parser
// -----------------------------
function safeParse(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch (e) {
    console.warn("[Storage] JSON parse failed:", e);
    return fallback;
  }
}

// -----------------------------
// 🧠 Generic Getters & Setters
// -----------------------------
function getItem(key, fallback = null) {
  const value = localStorage.getItem(key);
  return safeParse(value, fallback);
}

function setItem(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`[Storage] Failed to set ${key}:`, e);
  }
}

function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error(`[Storage] Failed to remove ${key}:`, e);
  }
}

// -----------------------------
// 👥 User Management
// -----------------------------
export function getUsers() {
  return getItem(KEYS.USERS, []);
}

export function saveUsers(users = []) {
  setItem(KEYS.USERS, users);
}

export function getCurrentUser() {
  return getItem(KEYS.CURRENT_USER, null);
}

export function saveCurrentUser(user) {
  setItem(KEYS.CURRENT_USER, user);
}

export function clearCurrentUser() {
  removeItem(KEYS.CURRENT_USER);
}

// -----------------------------
// 📚 Assessments Management
// -----------------------------
export function getAssessments() {
  return getItem(KEYS.ASSESSMENTS, []);
}

export function saveAssessments(list = []) {
  setItem(KEYS.ASSESSMENTS, list);
}

// -----------------------------
// 🧾 Results Management
// -----------------------------
export function getResults() {
  return getItem(KEYS.RESULTS, []);
}

export function saveResults(list = []) {
  setItem(KEYS.RESULTS, list);
}

// -----------------------------
// 🧹 Utility Methods
// -----------------------------
export function clearAllStorage() {
  Object.values(KEYS).forEach(removeItem);
  console.log("[Storage] All data cleared.");
}

export function exportStorageData() {
  const data = {
    users: getUsers(),
    currentUser: getCurrentUser(),
    assessments: getAssessments(),
    results: getResults(),
  };
  return JSON.stringify(data, null, 2);
}

export function importStorageData(jsonString) {
  try {
    const data = safeParse(jsonString, {});
    if (data.users) saveUsers(data.users);
    if (data.assessments) saveAssessments(data.assessments);
    if (data.results) saveResults(data.results);
    if (data.currentUser) saveCurrentUser(data.currentUser);
    console.log("[Storage] Data imported successfully.");
  } catch (e) {
    console.error("[Storage] Failed to import data:", e);
  }
}

// -----------------------------
// 🧩 Export Default Object
// -----------------------------
export default {
  getUsers,
  saveUsers,
  getCurrentUser,
  saveCurrentUser,
  clearCurrentUser,
  getAssessments,
  saveAssessments,
  getResults,
  saveResults,
  clearAllStorage,
  exportStorageData,
  importStorageData,
};
