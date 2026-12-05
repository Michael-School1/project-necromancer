import { getSession } from "./auth-helper"
import type { Project, ProjectFilters, ProjectInput, Session, User } from "./types"

// All calls go to the Express API. In development Vite forwards /api and /auth to port 3000.
async function request<T>(url: string, method = "GET", body?: unknown, withToken = false): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" }
  if (body !== undefined) headers["Content-Type"] = "application/json"
  if (withToken) {
    const session = getSession()
    if (session) headers.Authorization = `Bearer ${session.token}`
  }

  const response = await fetch(url, {
    method,
    headers,
    credentials: "include",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`)
  }
  return data as T
}

// ---------- Auth ----------
export const signin = (email: string, password: string) =>
  request<Session>("/auth/signin", "POST", { email, password })

export const signout = () => request<{ message: string }>("/auth/signout")

// ---------- Users (CRUD) ----------
export const signup = (user: { name: string; email: string; password: string }) =>
  request<{ message: string; user: User }>("/api/users", "POST", user)

export const readUser = (id: string) => request<User>(`/api/users/${id}`, "GET", undefined, true)

export const updateUser = (id: string, changes: Partial<User> & { password?: string }) =>
  request<User>(`/api/users/${id}`, "PUT", changes, true)

export const deleteUser = (id: string) =>
  request<{ message: string }>(`/api/users/${id}`, "DELETE", undefined, true)

// ---------- Projects (CRUD) ----------
export function listProjects(filters: ProjectFilters = {}) {
  const query = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) query.set(key, value)
  })
  const qs = query.toString()
  return request<Project[]>(`/api/projects${qs ? `?${qs}` : ""}`)
}

export const readProject = (id: string) => request<Project>(`/api/projects/${id}`)

export const createProject = (project: ProjectInput) =>
  request<{ message: string; project: Project }>("/api/projects", "POST", project, true)

export const updateProject = (id: string, project: ProjectInput) =>
  request<Project>(`/api/projects/${id}`, "PUT", project, true)

export const deleteProject = (id: string) =>
  request<{ message: string }>(`/api/projects/${id}`, "DELETE", undefined, true)

export const listMyProjects = () =>
  request<{ buried: Project[]; adopted: Project[] }>("/api/projects/mine", "GET", undefined, true)

// ---------- Project actions ----------
export const resurrectProject = (id: string) =>
  request<{ message: string; project: Project }>(`/api/projects/${id}/resurrect`, "POST", undefined, true)

export const abandonProject = (id: string) =>
  request<{ message: string; project: Project }>(`/api/projects/${id}/abandon`, "POST", undefined, true)

export const reviveProject = (id: string, revivedLink: string) =>
  request<{ message: string; project: Project }>(`/api/projects/${id}/revive`, "PUT", { revivedLink }, true)

export const payRespects = (id: string) =>
  request<{ message: string; respects: number; project: Project }>(`/api/projects/${id}/respects`, "POST")
