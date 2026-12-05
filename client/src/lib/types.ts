export interface User {
  _id: string
  name: string
  email: string
  createdAt?: string
}

export interface Session {
  token: string
  user: User
}

export const PROJECT_STATUSES = ["Dead", "Being Revived", "Revived"] as const
export type ProjectStatus = (typeof PROJECT_STATUSES)[number]

export const CAUSES_OF_DEATH = [
  "Scope creep",
  "Lost motivation",
  "No time",
  "Too hard",
  "New shiny idea",
  "Exams",
  "Engine or framework update",
  "Other",
] as const

export interface PersonRef {
  _id: string
  name: string
  email?: string
}

export interface Project {
  _id: string
  name: string
  description: string
  repoLink: string
  techStack: string[]
  causeOfDeath: string
  epitaph?: string
  status: ProjectStatus
  respects: number
  owner: PersonRef | null
  adoptedBy: PersonRef | null
  revivedLink?: string
  createdAt: string
  updatedAt: string
}

export interface ProjectInput {
  name: string
  description: string
  repoLink: string
  techStack: string[]
  causeOfDeath: string
  epitaph: string
}

export interface ProjectFilters {
  status?: string
  search?: string
  tech?: string
  cause?: string
}
