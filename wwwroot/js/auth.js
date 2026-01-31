const API_BASE = "http://localhost:8080/api";
const STORAGE_USER_KEY = "bgh_current_user";

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem(STORAGE_USER_KEY);
}

async function postJson(url, data) {
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    let msg = "Request failed";
    try {
      const j = await res.json();
      msg = j.message || j.error || msg;
    } catch {}
    throw new Error(msg);
  }

  const text = await res.text();
  try { return text ? JSON.parse(text) : {}; } catch { return {}; }
}

async function loginUser(email, password) {
  const data = await postJson(`${API_BASE}/auth/login`, { email, password });
  const user = { email: data.email || email, id: data.id };
  setCurrentUser(user);
  return { ok: true, user, mode: "backend" };
}

async function registerUser(email, password) {
  const data = await postJson(`${API_BASE}/auth/register`, { email, password });
  const user = { email: data.email || email, id: data.id };
  setCurrentUser(user);
  return { ok: true, user, mode: "backend" };
}

// GET /api/auth/me -> returns user or 401
async function fetchMe() {
  const res = await fetch(`${API_BASE}/auth/me`, { credentials: "include" });
  if (res.status === 401) return null;
  if (!res.ok) return null;

  const data = await res.json();
  const user = { email: data.email, id: data.id };
  setCurrentUser(user);
  return user;
}

async function backendLogout() {
  try {
    await fetch(`${API_BASE}/auth/logout`, { method: "POST", credentials: "include" });
  } catch {}
  logoutUser();
}
