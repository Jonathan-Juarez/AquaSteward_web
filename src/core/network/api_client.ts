import { authStorage } from "../storage/auth_storage";

export const BASE_API_URL: string = import.meta.env.VITE_API_URL || "";

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  token?: string | null;
}

// Estructura de error que puede devolver el backend.
interface ErrorBody {
  message?: string;
  msg?: string;
  error?: string;
  errors?: Array<{ message: string }>;
}

// Procesa la respuesta HTTP de manera segura contra respuestas vacías (204) o errores no-JSON.
async function procesarRespuesta<T>(res: Response): Promise<T> {
  const text = await res.text();
  let data: (ErrorBody & Record<string, unknown>) | null = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  }

  // 401 Unauthorized: token expirado o inválido.
  if (res.status === 401) {
    const errorMsg =
      data?.errors?.[0]?.message ||
      data?.message ||
      data?.msg ||
      data?.error ||
      "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.";
    authStorage.notifySessionExpired(errorMsg);
    throw new Error(errorMsg);
  }

  // Si la respuesta no es exitosa, extrae el mensaje de error del backend.
  if (!res.ok) {
    const mensaje =
      data?.errors?.[0]?.message ||
      data?.message ||
      data?.msg ||
      data?.error ||
      `Error ${res.status}: ${res.statusText || "No fue posible completar la operación."}`;
    throw new Error(mensaje);
  }

  return data as T;
}

// Construye las cabeceras predeterminadas inyectando el token si existe.
function header(customToken?: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const token = customToken !== undefined ? customToken : authStorage.getToken();
  if (token) { headers["x-auth-token"] = token }
  return headers;
}

// Ejecuta una petición HTTP genérica usando fetch.
export async function request<T>(
  method: string,
  endpoint: string,
  options?: RequestOptions
): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${BASE_API_URL}${endpoint}`;
  const defaultHeaders = header(options?.token);
  const customHeaders = (options?.headers as Record<string, string>) || {};

  const headers: Record<string, string> = {
    ...defaultHeaders,
    ...customHeaders,
  };

  const res = await fetch(url, {
    ...options,
    method,
    headers,
    body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  return procesarRespuesta<T>(res);
}

// Cliente HTTP centralizado basado en fetch nativo.
export const apiClient = {
  headers: header,
  request,
  get: <T>(endpoint: string, options?: Omit<RequestOptions, "body">): Promise<T> =>
    request<T>("GET", endpoint, options),
  post: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>("POST", endpoint, { ...options, body }),
  put: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>("PUT", endpoint, { ...options, body }),
  patch: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>("PATCH", endpoint, { ...options, body }),
  delete: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>("DELETE", endpoint, { ...options, body }),
};
