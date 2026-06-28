import { defaultRoleConfig, defaultUsers, moduleAccess } from "../utils/authConfig";

function getToken() {
  return localStorage.getItem("kims-dashboard-token");
}

function setToken(token) {
  if (token) {
    localStorage.setItem("kims-dashboard-token", token);
  } else {
    localStorage.removeItem("kims-dashboard-token");
  }
}

// Mock User matching superadmin
const MOCK_USER = {
  id: 1,
  username: "admin",
  name: "Super Admin",
  email: "admin@kims.com",
  phone: "1234567890",
  role: "superadmin",
  roleLabel: "Super Admin",
  landingPath: "/",
  allowedPaths: ["*"],
  active: true,
  avatarUrl: null,
  privacyAccepted: true,
  privacyAcceptedAt: new Date().toISOString()
};

// Auth
export async function login(username, password, site) {
  if (username === "admin" && password === "admin1234") {
    setToken("mock-token-12345");
    return { ...MOCK_USER, username };
  }
  throw new Error("Invalid username or password");
}

export async function fetchMe() {
  const token = getToken();
  if (!token) return null;
  return MOCK_USER;
}

export async function changePassword(currentPassword, newPassword) {
  setToken("mock-token-12345");
  return { success: true, token: "mock-token-12345" };
}

export function logout() {
  setToken(null);
}

// Users
export async function fetchUsers() {
  return defaultUsers.map((u, i) => ({ ...u, id: i + 1 }));
}

export async function createUser(userData) {
  return { ...userData, id: Math.random() };
}

export async function updateUser(id, userData) {
  return { ...userData, id };
}

export async function resetPassword(id, password, skipValidation = false) {
  return { success: true };
}

export async function deleteUser(id) {
  return { success: true };
}

export async function restoreUser(id) {
  return { success: true };
}

// Roles
export async function fetchRoles() {
  return Object.entries(defaultRoleConfig).map(([key, val], i) => ({
    id: i + 1,
    name: key,
    label: val.label,
    landing_path: val.landingPath,
    allowed_paths: val.allowedPaths,
    active: val.active
  }));
}

export async function createRole(roleData) {
  return { ...roleData, id: Math.random() };
}

export async function updateRole(id, roleData) {
  return { ...roleData, id };
}

export async function updateRolePermissions(id, allowedPaths) {
  return { id, allowed_paths: allowedPaths };
}

export async function deleteRole(id) {
  return { success: true };
}

export async function restoreRole(id) {
  return { success: true };
}

// Password Policies
export async function fetchPasswordPolicies() {
  return {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumber: true,
    requireSpecial: true,
    expirationDays: 90
  };
}

export async function updatePasswordPolicies(policies) {
  return { success: true, policies };
}

// Avatar
export async function updateAvatarUrl(avatarUrl) {
  return { success: true, avatarUrl };
}

// Profile
export async function updateProfile({ name, email, phone }) {
  return { ...MOCK_USER, name, email, phone };
}

// Privacy policy acceptance
export async function acceptPrivacy() {
  return { success: true };
}

// Modules
export async function fetchModules() {
  return moduleAccess.map((m, i) => ({
    id: i + 1,
    name: m.label.toLowerCase().replace(/ /g, "_"),
    label: m.label,
    path: m.path,
    maintenance: false,
    coming_soon: false
  }));
}

export async function createModule(modData) {
  return { ...modData, id: Math.random() };
}

export async function updateModule(id, modData) {
  return { ...modData, id };
}

export async function deleteModule(id) {
  return { success: true };
}

// KPIs
export async function fetchKPIs(moduleId) {
  return [];
}

export async function createKPI(kpiData) {
  return { ...kpiData, id: Math.random() };
}

export async function updateKPI(id, kpiData) {
  return { ...kpiData, id };
}

export async function deleteKPI(id) {
  return { success: true };
}

export async function computeKPIs(moduleId, rows) {
  return [];
}

// System Logs
export async function fetchLogs({ page = 1, limit = 50, level, search } = {}) {
  return { logs: [], total: 0 };
}

// Token helper
export { getToken, setToken };
