const BASE = import.meta.env.VITE_API_URL ?? "/api";

function getToken() {
  return localStorage.getItem("token");
}

async function request(method, path, body) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Ukjent feil");
  return data;
}

export const api = {
  get: (path) => request("GET", path),
  post: (path, body) => request("POST", path, body),
  patch: (path, body) => request("PATCH", path, body),
  delete: (path) => request("DELETE", path),
};

// --- Auth ---
export const authApi = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  me: () => api.get("/auth/me"),
};

// --- Listings ---
export const listingsApi = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return api.get(`/listings${qs ? "?" + qs : ""}`);
  },
  getMine: () => api.get("/listings/mine"),
  getById: (id) => api.get(`/listings/${id}`),
  create: (data) => api.post("/listings", data),
  update: (id, data) => api.patch(`/listings/${id}`, data),
  delete: (id) => api.delete(`/listings/${id}`),
};

// --- Bookings ---
export const bookingsApi = {
  getAll: () => api.get("/bookings"),
  create: (data) => api.post("/bookings", data),
  updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
};

// --- Messages ---
export const messagesApi = {
  getConversations: () => api.get("/messages/conversations"),
  getThread: (partnerId) => api.get(`/messages/${partnerId}`),
  send: (data) => api.post("/messages", data),
};
