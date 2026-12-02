const LEGACY_AUTH_KEYS = [
  "sa_registered_users",
  "sa_auth_session",
  "sa_current_user",
  "sa_is_admin",
  "sa_student_user",
];

export function clearLegacyAuthData() {
  try {
    for (const key of LEGACY_AUTH_KEYS) {
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error("Could not clear legacy browser-only authentication data.", error);
  }
}
