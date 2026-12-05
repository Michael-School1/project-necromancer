export function formatDate(date?: string) {
  if (!date) return ""
  return new Date(date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
}

// "Unity, C#, Blender" -> ["Unity", "C#", "Blender"]
export function splitTech(text: string) {
  return text.split(",").map((t) => t.trim()).filter(Boolean)
}
