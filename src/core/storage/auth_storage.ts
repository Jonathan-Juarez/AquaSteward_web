const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user_data";
const SESSION_EXPIRED_EVENT = "aqua_steward_session_expired";

// Administra el almacenamiento persistente de autenticación y sesión en el navegador
export const authStorage = {
  // Obtiene el token guardado en localStorage
  getToken(): string | null {
    try { return localStorage.getItem(TOKEN_KEY) }
    catch { return null }
  },

  // Guarda el token en localStorage
  setToken(token: string): void {
    try { localStorage.setItem(TOKEN_KEY, token) }
    catch { /* localStorage no disponible */ }
  },

  // Obtiene el usuario guardado en localStorage deserializado
  getUser<T>(): T | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch { return null }
  },

  // Guarda el usuario en formato JSON en localStorage
  setUser<T>(user: T): void {
    try { localStorage.setItem(USER_KEY, JSON.stringify(user)) }
    catch { /* localStorage no disponible */ }
  },

  // Limpia toda la sesión activa
  clearSession(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch { /* localStorage no disponible */ }
  },

  // Notifica globalmente que la sesión ha expirado (por ejemplo, tras un error 401)
  notifySessionExpired(message?: string): void {
    this.clearSession();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT, { detail: { message: message || "Tu sesión ha expirado. Por favor, inicia sesión nuevamente." } }));
    }
  },

  // Se suscribe al evento de expiración de sesión
  onSessionExpired(callback: (message: string) => void): () => void {
    if (typeof window === "undefined") return () => { };
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string }>;
      callback(customEvent.detail?.message || "Tu sesión ha expirado.");
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, handler);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handler);
  },
};
