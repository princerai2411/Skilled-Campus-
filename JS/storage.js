/**
 * Skilledcampus - storage.js
 * Robust wrapper around localStorage for CRUD and database operations.
 */

const Storage = {
  /**
   * Fetch item from LocalStorage parsed as JSON, with optional fallback
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      if (item === null || item === undefined) return defaultValue;
      return JSON.parse(item);
    } catch (e) {
      console.error(`Storage.get error for key "${key}":`, e);
      return defaultValue;
    }
  },

  /**
   * Save item to LocalStorage serialized as JSON
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Storage.set error for key "${key}":`, e);
      return false;
    }
  },

  /**
   * Remove item from LocalStorage
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error(`Storage.remove error for key "${key}":`, e);
      return false;
    }
  },

  /**
   * Check if a key exists in LocalStorage
   */
  exists(key) {
    return localStorage.getItem(key) !== null;
  },

  /**
   * Clear all app-related storage keys
   */
  clearAppStorage() {
    const appKeys = [
      'sc_users',
      'sc_current_user',
      'sc_gigs',
      'sc_applications',
      'sc_projects',
      'sc_messages',
      'sc_notifications',
      'sc_reviews',
      'sc_bookmarks',
      'sc_reports',
      'sc_settings',
      'sc_initialized'
    ];
    appKeys.forEach(k => localStorage.removeItem(k));
  },

  /**
   * Generate an ID with prefix
   */
  generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  }
};

window.Storage = Storage;
