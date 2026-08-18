const VISITOR_KEY = "portfolio_visitor_id";
const SESSION_KEY = "portfolio_session_id";

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function getVisitorId() {
  if (typeof window === "undefined") return null;
  let id = window.localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = createId();
    window.localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function getSessionId() {
  if (typeof window === "undefined") return null;
  let id = window.sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = createId();
    window.sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}