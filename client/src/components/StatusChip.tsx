import Chip from "@mui/material/Chip"
import type { ProjectStatus } from "../lib/types"

const statusColor: Record<ProjectStatus, "default" | "warning" | "success"> = {
  Dead: "default",
  "Being Revived": "warning",
  Revived: "success",
}

const statusIcon: Record<ProjectStatus, string> = {
  Dead: "🪦",
  "Being Revived": "⚡",
  Revived: "🌱",
}

function StatusChip({ status }: { status: ProjectStatus }) {
  return <Chip size="small" color={statusColor[status]} label={`${statusIcon[status]} ${status}`} sx={{ fontWeight: 700 }} />
}

export default StatusChip
