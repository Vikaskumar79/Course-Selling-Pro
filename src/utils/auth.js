const USERS_KEY = "sa_registered_users";
const SESSION_KEY = "sa_auth_session";
const CURRENT_USER_KEY = "sa_current_user";
const ADMIN_FLAG_KEY = "sa_is_admin";

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getAuthSession() {
  try {
    const raw =
      localStorage.getItem(SESSION_KEY) || localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed) return null;

    if (localStorage.getItem(ADMIN_FLAG_KEY) === "true" && !parsed.role) {
      return { ...parsed, role: "admin", isAdmin: true };
    }
    return parsed;
  } catch {
    return null;
  }
}

export function setAdminSessionOnRegister({ name, phone, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  const existing = users.find((u) => u.email === normalizedEmail);

  const adminUser = {
    id: existing?.id || Date.now().toString(),
    name: name.trim(),
    phone: (phone || "").trim(),
    email: normalizedEmail,
    password: password.trim(),
    role: "admin",
    isAdmin: true,
    isAuthenticated: true,
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const updatedUsers = existing
    ? users.map((u) => (u.email === normalizedEmail ? adminUser : u))
    : [...users, adminUser];

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  localStorage.setItem(SESSION_KEY, JSON.stringify(adminUser));
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(adminUser));
  localStorage.setItem(ADMIN_FLAG_KEY, "true");
  window.dispatchEvent(new Event("sa-auth-change"));

  return adminUser;
}

export function clearAuthSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem(ADMIN_FLAG_KEY);
  window.dispatchEvent(new Event("sa-auth-change"));
}