import { Link as RouterLink } from "react-router-dom"
import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import CardActionArea from "@mui/material/CardActionArea"
import Chip from "@mui/material/Chip"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import StatusChip from "./StatusChip"
import type { Project } from "../lib/types"
import { formatDate } from "../lib/format"
import { colors } from "../theme"

// Tombstone-shaped card: rounded top, grey stone, epitaph in italics
function ProjectCard({ project }: { project: Project }) {
  return (
    <Card sx={{ height: "100%", borderRadius: "90px 90px 10px 10px", bgcolor: colors.slab, borderColor: "#3a3a3a", transition: "transform .15s, border-color .15s", "&:hover": { transform: "translateY(-4px)", borderColor: colors.yellow } }}>
      <CardActionArea component={RouterLink} to={`/projects/${project._id}`} sx={{ height: "100%", p: 3, pt: 4, display: "flex", flexDirection: "column", alignItems: "stretch", justifyContent: "flex-start" }}>
        <Typography variant="overline" sx={{ textAlign: "center", color: colors.ash, letterSpacing: "0.3em" }}>R.I.P.</Typography>
        <Typography variant="h6" component="h3" sx={{ textAlign: "center", fontWeight: 800, mb: 1 }}>{project.name}</Typography>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 1.5 }}>
          <StatusChip status={project.status} />
        </Box>
        {project.epitaph && (
          <Typography variant="body2" sx={{ textAlign: "center", fontStyle: "italic", color: colors.ash, mb: 1.5 }}>
            “{project.epitaph}”
          </Typography>
        )}
        <Typography variant="body2" sx={{ mb: 2, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {project.description}
        </Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.5, mb: 2 }}>
          {project.techStack.slice(0, 4).map((tech) => (
            <Chip key={tech} label={tech} size="small" variant="outlined" color="info" />
          ))}
        </Stack>
        <Box sx={{ mt: "auto", display: "flex", justifyContent: "space-between", color: colors.ash, fontSize: 13 }}>
          <span>Died of: {project.causeOfDeath}</span>
          <span>🕯️ {project.respects}</span>
        </Box>
        <Typography variant="caption" sx={{ color: colors.ash, mt: 0.5 }}>
          Buried by {project.owner?.name ?? "a deleted user"} · {formatDate(project.createdAt)}
        </Typography>
      </CardActionArea>
    </Card>
  )
}

export default ProjectCard
