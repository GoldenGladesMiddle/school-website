/* Golden Glades Middle - Management authentication (Supabase)
 * Shared by management/login.html and management/dashboard.html
 */
(function () {
  'use strict';

  // ---- Configuration -------------------------------------------------------
  var SUPABASE_URL = 'https://coltxjqtvppnbdcggmdh.supabase.co';
  var SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvbHR4anF0dnBwbmJkY2dnbWRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA5ODAyOTksImV4cCI6MjEwNjU1NjI5OX0.2KYPor5i0UlWlRjlOfcIb0g_KTqewvoVHabxPhU3fzw';

  // Supabase signs in with an email. If someone types a plain username
  // (e.g. "admin"), this domain is appended: admin -> admin@goldengladesms.org
  var EMAIL_DOMAIN = 'goldengladesms.org';

  // A user may enter management only if app_metadata.role is one of these.
  var ALLOWED_ROLES = ['owner', 'administrator', 'admin'];

  var REMEMBER_DAYS = 30;
  var FLAG_KEY = 'ggm_mgmt_remember';
  var STAMP_KEY = 'ggm_mgmt_signed_in_at';

  // ---- Session storage -----------------------------------------------------
  // "Remember me" checked   -> session kept in localStorage (survives restarts)
  // "Remember me" unchecked -> session kept in sessionStorage (ends with the tab/browser)
  function remembered() {
    try { return localStorage.getItem(FLAG_KEY) === '1'; } catch (e) { return false; }
  }

  var storage = {
    getItem: function (key) {
      try {
        var v = localStorage.getItem(key);
        return v !== null ? v : sessionStorage.getItem(key);
      } catch (e) { return null; }
    },
    setItem: function (key, value) {
      try {
        var keep = remembered() ? localStorage : sessionStorage;
        var other = remembered() ? sessionStorage : localStorage;
        keep.setItem(key, value);
        other.removeItem(key);
      } catch (e) {}
    },
    removeItem: function (key) {
      try { localStorage.removeItem(key); sessionStorage.removeItem(key); } catch (e) {}
    }
  };

  var client = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { storage: storage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      })
    : null;

  // ---- Helpers -------------------------------------------------------------
  function toEmail(username) {
    var value = String(username || '').trim();
    if (!value) return '';
    value = value.toLowerCase();
    return value.indexOf('@') !== -1 ? value : value + '@' + EMAIL_DOMAIN;
  }

  function roleOf(user) {
    var meta = (user && user.app_metadata) || {};
    return String(meta.role || '').toLowerCase();
  }

  function hasAccess(user) {
    return ALLOWED_ROLES.indexOf(roleOf(user)) !== -1;
  }

  function rememberExpired() {
    if (!remembered()) return false;
    try {
      var stamp = Number(localStorage.getItem(STAMP_KEY) || 0);
      if (!stamp) return false;
      return Date.now() - stamp > REMEMBER_DAYS * 24 * 60 * 60 * 1000;
    } catch (e) { return false; }
  }

  // ---- Public API ----------------------------------------------------------
  async function signIn(username, password, remember) {
    if (!client) throw new Error('unavailable');
    try {
      localStorage.setItem(FLAG_KEY, remember ? '1' : '0');
      localStorage.setItem(STAMP_KEY, String(Date.now()));
    } catch (e) {}

    var result = await client.auth.signInWithPassword({ email: toEmail(username), password: password });
    if (result.error) {
      console.error('[Management sign-in]', result.error);
      var msg = String(result.error.message || '').toLowerCase();
      if (msg.indexOf('invalid login credentials') !== -1) throw new Error('invalid');
      if (msg.indexOf('email not confirmed') !== -1) throw new Error('unconfirmed');
      if (msg.indexOf('api key') !== -1) throw new Error('config');
      if (result.error.status === 429 || msg.indexOf('rate limit') !== -1) throw new Error('rate');
      throw new Error('unavailable');
    }
    if (!result.data || !result.data.session) {
      throw new Error('unavailable');
    }
    if (!hasAccess(result.data.user)) {
      await client.auth.signOut();
      throw new Error('no-access');
    }
    return result.data.session;
  }

  // Resolves to { session, reason }. session is null when access is not allowed.
  async function getAccess() {
    if (!client) return { session: null, reason: 'unavailable' };
    var res = await client.auth.getSession();
    var session = res && res.data ? res.data.session : null;
    if (!session) return { session: null, reason: 'signed-out' };
    if (rememberExpired()) {
      await client.auth.signOut();
      return { session: null, reason: 'expired' };
    }
    if (!hasAccess(session.user)) {
      await client.auth.signOut();
      return { session: null, reason: 'no-access' };
    }
    return { session: session, reason: 'ok' };
  }

  async function signOut() {
    if (client) await client.auth.signOut();
    try { localStorage.removeItem(STAMP_KEY); } catch (e) {}
  }

  window.GGMManagement = {
    client: client,
    signIn: signIn,
    signOut: signOut,
    getAccess: getAccess,
    roleOf: roleOf,
    isRemembered: remembered,
    rememberDays: REMEMBER_DAYS
  };
})();
