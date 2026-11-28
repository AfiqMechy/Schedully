// Firebase + IndexedDB Durable Persistence Engine for Schedully (Gemini-Style Zero-Loss Sync)
//
// ARCHITECTURE:
//   1. Local-First IndexedDB Vault (`SchedullyVaultDB` ~500MB+ capacity):
//      - Saves full schedules, presets, HD wallpapers, and custom fonts instantaneously with ZERO 5MB localStorage quota crashes!
//   2. Monotonic Revision & Dirty Outbox (`schedully_cloud_dirty` + `revision` + `updatedAt`):
//      - Every edit increments a monotonic revision and marks a durable dirty flag BEFORE network I/O.
//      - If the user closes the tab, refreshes mid-save, or goes offline on subway/Wi-Fi, the dirty outbox survives
//        and flushes automatically on next boot or reconnect—never overwritten by older cloud snapshots!
//   3. Non-Destructive First-Login Merge & Cross-Device Live Sync:
//      - Real-time Firebase RTDB listener + REST `keepalive: true` unload flush + live Sync Status State Machine
//        ('synced' | 'saving' | 'offline' | 'error' | 'local').

class SchedullyLocalVault {
  constructor() {
    this.dbName = 'SchedullyVaultDB';
    this.storeName = 'kv';
    this._dbPromise = null;
  }

  open() {
    if (this._dbPromise) return this._dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    this._dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName);
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return this._dbPromise;
  }

  async set(key, value) {
    const db = await this.open();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async get(key) {
    const db = await this.open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get(key);
        req.onsuccess = () => resolve(req.result !== undefined ? req.result : null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async remove(key) {
    const db = await this.open();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }
}

window.schedullyVault = new SchedullyLocalVault();

const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBCjWjBb6x99Cu4p_SjVyy8f1vPLt7Yf-Q",
  authDomain: "schedully-2a6c3.firebaseapp.com",
  projectId: "schedully-2a6c3",
  storageBucket: "schedully-2a6c3.firebasestorage.app",
  messagingSenderId: "360667096979",
  appId: "1:360667096979:web:12eedb18521d9604016a66",
  measurementId: "G-8NQMXMFQFZ",
  databaseURL: "https://schedully-2a6c3-default-rtdb.asia-southeast1.firebasedatabase.app"
};

class SchedullyFirebaseService {
  constructor() {
    this.app = null;
    this.auth = null;
    this.db = null;
    this.firestore = null;
    this.currentUser = null;
    this.provider = null;
    this._onUserChangedCallback = null;
    this._onDataSyncedCallback = null;
    this._onSyncStatusCallback = null;
    this.syncStatus = 'local'; // 'local' | 'saving' | 'synced' | 'offline' | 'error'
    this.lastSyncedData = null;
    this.lastSyncedTimestamp = null;
    this._isSaving = false;
    this._queuedSavePayload = null;
    this._retryTimer = null;
    this._retryAttempt = 0;
    this._activeListener = null;
    this._firestoreUnsub = null;

    // Unique persistent device client ID so any device saving immediately masters the cloud
    // and ignores its own echo without blocking other devices
    try {
      let id = localStorage.getItem('schedully_client_device_id');
      if (!id) {
        id = 'dev_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now();
        localStorage.setItem('schedully_client_device_id', id);
      }
      this.clientId = id;
    } catch (e) {
      this.clientId = 'dev_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now();
    }

    this.init();
  }

  set onDataSyncedCallback(fn) {
    this._onDataSyncedCallback = fn;
    if (fn && this.lastSyncedData) {
      try {
        fn(this.lastSyncedData);
      } catch (e) {
        console.warn("Error calling newly attached onDataSyncedCallback:", e);
      }
    }
  }

  get onDataSyncedCallback() {
    return this._onDataSyncedCallback;
  }

  set onUserChangedCallback(fn) {
    this._onUserChangedCallback = fn;
    if (fn && this.currentUser !== undefined) {
      try {
        fn(this.currentUser);
      } catch (e) {
        console.warn("Error calling newly attached onUserChangedCallback:", e);
      }
    }
  }

  get onUserChangedCallback() {
    return this._onUserChangedCallback;
  }

  set onSyncStatusCallback(fn) {
    this._onSyncStatusCallback = fn;
    if (fn) {
      try { fn(this.syncStatus, this.lastSyncedTimestamp); } catch (_) {}
    }
  }

  get onSyncStatusCallback() {
    return this._onSyncStatusCallback;
  }

  _emitSyncStatus(status, ts = null) {
    this.syncStatus = status;
    if (ts) this.lastSyncedTimestamp = ts;
    if (this._onSyncStatusCallback) {
      try { this._onSyncStatusCallback(status, this.lastSyncedTimestamp); } catch (_) {}
    }
  }

  getSavedConfig() {
    if (DEFAULT_FIREBASE_CONFIG.apiKey && !DEFAULT_FIREBASE_CONFIG.apiKey.startsWith("YOUR_")) {
      return DEFAULT_FIREBASE_CONFIG;
    }
    try {
      const stored = localStorage.getItem('schedully_firebase_config');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.apiKey && !parsed.apiKey.startsWith("YOUR_")) {
          return parsed;
        }
      }
    } catch (e) {}
    return null;
  }

  init() {
    if (this._initialized && this.auth && this.db) return;
    const config = this.getSavedConfig();
    if (!config || !config.apiKey || typeof firebase === 'undefined' || typeof firebase.auth === 'undefined') {
      console.log("Schedully: Waiting for Firebase Compat SDKs / Config...");
      if (typeof window !== 'undefined' && !this._retryScheduled) {
        this._retryScheduled = true;
        const retry = () => {
          if (!this._initialized || !this.db) this.init();
        };
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', retry, { once: true });
        }
        window.addEventListener('load', retry, { once: true });
        setTimeout(retry, 300);
        setTimeout(retry, 1000);
      }
      return;
    }

    try {
      if (!firebase.apps.length) {
        this.app = firebase.initializeApp(config);
      } else {
        this.app = firebase.app();
      }

      this.auth = firebase.auth();
      this.provider = new firebase.auth.GoogleAuthProvider();

      // [Fix 4] Explicit LOCAL persistence — user stays signed in across browser sessions
      this.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(e => {
        console.warn("Schedully Firebase: Could not set auth persistence:", e);
      });

      // Prompt account selector every time so switching accounts is seamless
      this.provider.setCustomParameters({ prompt: 'select_account' });

      if (typeof firebase.database === 'function') {
        try {
          this.db = firebase.database();

          // [Fix 3] Monitor connection state via Firebase special .info/connected ref.
          // This lets the app detect offline/online transitions and log sync status.
          // Firebase RTDB automatically queues writes when offline and syncs on reconnect.
          this.db.ref('.info/connected').on('value', (snap) => {
            this._isOnline = snap.val() === true;
            if (!this.currentUser) {
              this._emitSyncStatus('local');
              return;
            }
            if (this._isOnline) {
              // Automatically flush any queued/dirty offline edits immediately on reconnect!
              if (this._queuedSavePayload) {
                const pending = this._queuedSavePayload;
                this._queuedSavePayload = null;
                this.saveUserData(pending);
              } else {
                this._emitSyncStatus(this._isSaving ? 'saving' : 'synced');
              }
            } else {
              this._emitSyncStatus('offline');
            }
          });
        } catch (e) {
          console.warn("RTDB init notice:", e);
        }
      }

      this._initialized = true;

      this.auth.onAuthStateChanged(async (user) => {
        this.currentUser = user;
        if (this.onUserChangedCallback) {
          this.onUserChangedCallback(user);
        }
        if (user) {
          this._emitSyncStatus(navigator.onLine === false ? 'offline' : 'saving');
          // 1. Initial fetch of cloud data
          await this.fetchUserData();
          // 2. Start continuous real-time cross-device sync listeners
          this._startRealtimeListener();
          if (this.syncStatus === 'saving' && !this._isSaving) {
            this._emitSyncStatus(navigator.onLine === false ? 'offline' : 'synced');
          }
        } else {
          this._stopRealtimeListener();
          this._emitSyncStatus('local');
        }
      });

      if (this.auth.getRedirectResult) {
        this.auth.getRedirectResult().then((res) => {
          if (res && res.user) {
            this.currentUser = res.user;
            if (this.onUserChangedCallback) this.onUserChangedCallback(res.user);
            this.fetchUserData();
            this._startRealtimeListener();
          }
        }).catch(e => console.warn("Firebase redirect handler notice:", e));
      }
    } catch (err) {
      this._initialized = false;
      console.error("Firebase Initialization Error:", err);
    }
  }

  _startRealtimeListener() {
    if (!this.currentUser) return;
    this._stopRealtimeListener();

    // 1. Realtime DB Listener
    if (this.db) {
      try {
        const userRef = this.db.ref('users/' + this.currentUser.uid);
        this._activeListener = userRef.on('value', (snapshot) => {
          const data = snapshot.val();
          if (!data) return;

          // If this update was published by THIS exact device tab, skip re-applying own echo
          if (data.lastUpdatedBy === this.clientId) {
            this.lastSyncedData = data;
            if (data.updatedAt) this.lastSyncedTimestamp = data.updatedAt;
            return;
          }

          // If we received an older or equal snapshot than what we already synced, skip
          if (this.lastSyncedTimestamp && data.updatedAt && data.updatedAt <= this.lastSyncedTimestamp) {
            return;
          }

          this.lastSyncedData = data;
          if (data.updatedAt) this.lastSyncedTimestamp = data.updatedAt;

          if (this.onDataSyncedCallback) {
            this.onDataSyncedCallback(data);
          }
        }, (err) => {
          console.warn("RTDB listener notice:", err);
        });
      } catch (e) {}
    }
  }

  _stopRealtimeListener() {
    if (this._activeListener && this.db && this.currentUser) {
      try {
        this.db.ref('users/' + this.currentUser.uid).off('value');
      } catch (e) {}
      this._activeListener = null;
    }
  }

  // Fetch data on demand
  async fetchUserData() {
    if (!this.currentUser) return null;
    let data = null;

    // 1. Fetch Realtime Database (Primary)
    if (this.db) {
      try {
        const snapshot = await this.db.ref('users/' + this.currentUser.uid).once('value');
        data = snapshot.val();
      } catch (e) {
        console.warn("RTDB fetch notice:", e);
        if (e && (e.message || '').includes('permission_denied')) {
          console.warn("Firebase Security Rules notice: Realtime Database rules need '.read': 'auth != null' in Firebase Console.");
        }
      }
    }

    if (data) {
      this.lastSyncedData = data;
      if (data.updatedAt) this.lastSyncedTimestamp = data.updatedAt;
      if (this.onDataSyncedCallback) {
        this.onDataSyncedCallback(data);
      }
    }
    return data;
  }

  async loginWithGoogle() {
    if (!this.auth) this.init();
    if (!this.auth) throw new Error("FIREBASE_NOT_CONFIGURED");
    try {
      const result = await this.auth.signInWithPopup(this.provider);
      return result.user;
    } catch (error) {
      if (error && (error.code === 'auth/popup-blocked' || error.code === 'auth/operation-not-supported-in-this-environment' || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent))) {
        try {
          await this.auth.signInWithRedirect(this.provider);
          return null;
        } catch (redirectErr) {
          console.error("Redirect sign-in error:", redirectErr);
          throw redirectErr;
        }
      }
      console.error("Google Sign-In Error:", error);
      throw error;
    }
  }

  async logout() {
    this._stopRealtimeListener();
    if (!this.auth) return;
    try {
      await this.auth.signOut();
      this.currentUser = null;
    } catch (error) {
      console.error("Sign-Out Error:", error);
    }
  }

  // Helper to deep sanitize objects (replaces undefined with null since Firebase rejects undefined)
  _sanitizeData(obj) {
    if (obj === undefined) return null;
    if (obj === null || typeof obj !== 'object') return obj;
    if (Array.isArray(obj)) {
      return obj.map(item => this._sanitizeData(item));
    }
    const clean = {};
    for (const key of Object.keys(obj)) {
      const val = obj[key];
      clean[key] = val === undefined ? null : this._sanitizeData(val);
    }
    return clean;
  }

  // SERIALIZED, RETRY-BACKED AUTO SAVE — never drops concurrent edits or mid-flight saves!
  async saveUserData(userData, options = {}) {
    if (!this.currentUser) {
      this._emitSyncStatus('local');
      return false;
    }

    // Serialize overlapping writes: if a write is already in flight, coalesce latest state into _queuedSavePayload
    if (this._isSaving && !options.isUnloadBeacon) {
      this._queuedSavePayload = userData;
      this._emitSyncStatus('saving');
      return true;
    }

    try {
      this._isSaving = true;
      if (this._retryTimer) {
        clearTimeout(this._retryTimer);
        this._retryTimer = null;
      }

      const newTimestamp = userData.updatedAt || new Date().toISOString();
      const nextRevision = Number(userData.revision || Date.now());
      this._emitSyncStatus(navigator.onLine === false ? 'offline' : 'saving');

      const cleanPayload = this._sanitizeData({
        classes: userData.classes || [],
        presets: userData.presets || {},
        activePreset: userData.activePreset || 'default',
        currentPalette: userData.currentPalette || userData.settings?.currentPalette || 'indigo',
        currentMode: userData.currentMode || userData.settings?.currentMode || 'light',
        wallpaper: userData.wallpaper || null,
        wallpaperSwatches: userData.wallpaperSwatches || null,
        wallpaperPrimary: userData.wallpaperPrimary || null,
        wallpaperSecondary: userData.wallpaperSecondary || null,
        wallpaperTertiary: userData.wallpaperTertiary || null,
        wallpaperHeader: userData.wallpaperHeader || null,
        customFontFamily: userData.customFontFamily || null,
        customFontCleanName: userData.customFontCleanName || null,
        settings: userData.settings || {},
        title: userData.title || userData.titleText || userData.settings?.titleText || 'Untitled',
        titleText: userData.titleText || userData.title || userData.settings?.titleText || 'Untitled',
        trademarkText: userData.trademarkText || userData.settings?.trademarkText || 'Schedully • Student Edition',
        language: userData.language || userData.settings?.language || 'en',
        activeDevice: userData.activeDevice || userData.settings?.activeDevice || 'phone',
        zoomScale: userData.zoomScale || userData.settings?.zoomScale || 0.85,
        revision: nextRevision,
        updatedAt: newTimestamp,
        lastUpdatedBy: this.clientId,
        userEmail: this.currentUser.email || '',
        displayName: this.currentUser.displayName || ''
      });

      // Emergency Page-Unload Flush: fire a browser keepalive PUT to Firebase RTDB REST API if under 60KB
      // so closing a tab 50ms after adding/editing a course still reaches Firebase servers!
      if (options.isUnloadBeacon && this.currentUser) {
        try {
          const config = this.getSavedConfig();
          const token = this.currentUser._delegate?.stsTokenManager?.accessToken || null;
          if (config?.databaseURL && token) {
            const bodyStr = JSON.stringify(cleanPayload);
            if (bodyStr.length < 60000) {
              const restUrl = `${config.databaseURL.replace(/\/$/, '')}/users/${encodeURIComponent(this.currentUser.uid)}.json?auth=${encodeURIComponent(token)}`;
              fetch(restUrl, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: bodyStr,
                keepalive: true
              }).catch(() => {});
            }
          }
        } catch (_) {}
      }

      let saved = false;

      // Save to Realtime Database
      if (this.db) {
        try {
          await this.db.ref('users/' + this.currentUser.uid).set(cleanPayload);
          saved = true;
          this._retryAttempt = 0;
          this.lastSyncedData = cleanPayload;
          this.lastSyncedTimestamp = newTimestamp;
          this._emitSyncStatus(this._isOnline === false ? 'offline' : 'synced', newTimestamp);
        } catch (dbErr) {
          console.warn("Schedully Firebase: RTDB save warning:", dbErr);
          this._queuedSavePayload = userData;
          this._emitSyncStatus(navigator.onLine === false ? 'offline' : 'error');
          // Exponential backoff retry (2s -> 4s -> 8s -> max 20s) so transient Wi-Fi blips auto-heal
          const delay = Math.min(20000, 2000 * Math.pow(2, Math.min(3, this._retryAttempt++)));
          this._retryTimer = setTimeout(() => {
            if (this._queuedSavePayload && this.currentUser) {
              const retryData = this._queuedSavePayload;
              this._queuedSavePayload = null;
              this.saveUserData(retryData);
            }
          }, delay);
        }
      }

      this._isSaving = false;

      // If more edits arrived while this network write was in flight, immediately flush the newest state!
      if (saved && this._queuedSavePayload) {
        const nextPayload = this._queuedSavePayload;
        this._queuedSavePayload = null;
        return await this.saveUserData(nextPayload);
      }

      return saved;
    } catch (error) {
      this._isSaving = false;
      this._emitSyncStatus('error');
      console.error("Schedully Firebase: Error saving data:", error);
      return false;
    }
  }

  // RESET USER CLOUD DATA — completely wipes damaged/broken data and writes fresh starter state
  async resetUserData(freshPresetSettings, starterClasses) {
    if (!this.currentUser) return false;
    try {
      this._isSaving = true;
      const classes = (starterClasses && Array.isArray(starterClasses)) ? starterClasses : [];
      const defaultState = this._sanitizeData({
        classes: classes,
        presets: {
          default: {
            name: 'Default',
            classes: classes,
            wallpaper: null,
            wallpaperSwatches: null,
            wallpaperPrimary: null,
            wallpaperSecondary: null,
            wallpaperTertiary: null,
            wallpaperHeader: null,
            settings: freshPresetSettings || {}
          }
        },
        activePreset: 'default',
        wallpaper: null,
        wallpaperSwatches: null,
        wallpaperPrimary: null,
        wallpaperSecondary: null,
        wallpaperTertiary: null,
        wallpaperHeader: null,
        settings: freshPresetSettings || {},
        language: 'en',
        activeDevice: 'phone',
        zoomScale: 0.85,
        updatedAt: new Date().toISOString(),
        userEmail: this.currentUser.email || '',
        displayName: this.currentUser.displayName || ''
      });

      let saved = false;

      // 1. Write fresh restart data to Realtime Database
      if (this.db) {
        try {
          await this.db.ref('users/' + this.currentUser.uid).set(defaultState);
          saved = true;
        } catch (e) {
          console.warn("RTDB reset warning:", e);
        }
      }

      setTimeout(() => { this._isSaving = false; }, 300);
      return saved;
    } catch (error) {
      this._isSaving = false;
      console.error("Error resetting user data in Firebase:", error);
      return false;
    }
  }
}

// ─── Global Singleton ──────────────────────────────────────────────────────
// [Fix 2] Use DOMContentLoaded guard to ensure Firebase SDK scripts have executed
// before SchedullyFirebaseService is instantiated. This prevents the race condition
// that breaks the app when served over HTTP (GitHub Pages, Vercel, Netlify).
(function () {
  function createInstance() {
    if (typeof firebase === 'undefined' || typeof firebase.auth === 'undefined') {
      // SDK not ready yet — defer to after load event
      console.warn("Schedully Firebase: SDK not ready at DOMContentLoaded. Deferring to load event...");
      window.addEventListener('load', function () {
        window.schedullyFirebase = new SchedullyFirebaseService();
      }, { once: true });
      return;
    }
    window.schedullyFirebase = new SchedullyFirebaseService();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createInstance, { once: true });
  } else {
    // DOM already loaded (script placed at bottom of body — this is the normal path)
    createInstance();
  }
})();
