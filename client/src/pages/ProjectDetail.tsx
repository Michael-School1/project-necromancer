import { useEffect, useState } from "react"
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"
import CircularProgress from "@mui/material/CircularProgress"
import Container from "@mui/material/Container"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogTitle from "@mui/material/DialogTitle"
import Link from "@mui/material/Link"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import ConfirmDialog from "../components/ConfirmDialog"
import StatusChip from "../components/StatusChip"
import { abandonProject, deleteProject, payRespects, readProject, resurrectProject, reviveProject } from "../lib/api"
import { formatDate } from "../lib/format"
import type { Project } from "../lib/types"
import { useAuth } from "../lib/useAuth"
import { colors } from "../theme"

function ProjectDetail() {
  const { projectId = "" } = useParams()
  const { session, isSignedIn } = useAuth()
  const navigate = useNavigate()
  const [project, setProject] = useState<Project | null>(null)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [reviveOpen, setReviveOpen] = useState(false)
  const [revivedLink, setRevivedLink] = useState("")

  useEffect(() => {
    readProject(projectId).then(setProject).catch((err: Error) => setError(err.message))
  }, [projectId])

  if (error && !project) {
    return <Container sx={{ py: 6 }}><Alert severity="error">{error}</Alert></Container>
  }
  if (!project) {
    return <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}><CircularProgress /></Box>
  }

  const userId = session?.user._id
  const isOwner = !!userId && project.owner?._id === userId
  const isAdopter = !!userId && project.adoptedBy?._id === userId

  // Runs an action, shows its message and refreshes the project on screen
  async function run(action: () => Promise<{ message: string; project: Project }>) {
    setError("")
    try {
      const result = await action()
      setProject(result.project)
      setNotice(result.message)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  async function handleDelete() {
    try {
      await deleteProject(projectId)
      navigate("/my-projects")
    } catch (err) {
      setError((err as Error).message)
      setConfirmDelete(false)
    }
  }

  async function handleRevive() {
    await run(() => reviveProject(projectId, revivedLink))
    setReviveOpen(false)
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Button component={RouterLink} to="/graveyard" color="inherit" sx={{ mb: 2 }}>← Back to the Graveyard</Button>
      {notice && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setNotice("")}>{notice}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: "120px 120px 12px 12px", bgcolor: colors.slab, border: "1px solid #3a3a3a", textAlign: "center" }}>
        <Typography variant="overline" sx={{ letterSpacing: "0.3em", color: colors.ash }}>Here lies</Typography>
        <Typography variant="h3" component="h1" sx={{ mb: 2 }}>{project.name}</Typography>
        <StatusChip status={project.status} />
        {project.epitaph && (
          <Typography sx={{ fontStyle: "italic", color: colors.ash, mt: 2 }}>“{project.epitaph}”</Typography>
        )}
        <Typography sx={{ mt: 1, color: colors.ash }}>
          Buried {formatDate(project.createdAt)} · Died of: {project.causeOfDeath}
        </Typography>
      </Paper>

      <Paper sx={{ p: 3, mt: 3, border: "1px solid #333" }}>
        <Typography variant="h6" gutterBottom>About this project</Typography>
        <Typography sx={{ whiteSpace: "pre-line", mb: 2 }}>{project.description}</Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 2 }}>
          {project.techStack.map((t) => <Chip key={t} label={t} color="info" variant="outlined" />)}
        </Stack>
        <Typography>Repository: <Link href={project.repoLink} target="_blank" rel="noreferrer">{project.repoLink}</Link></Typography>
        <Typography>Buried by: <strong>{project.owner?.name ?? "a deleted user"}</strong></Typography>
        {project.adoptedBy && <Typography>Necromancer: <strong>{project.adoptedBy.name}</strong></Typography>}
        {project.revivedLink && (
          <Typography>Revived at: <Link href={project.revivedLink} target="_blank" rel="noreferrer">{project.revivedLink}</Link></Typography>
        )}
      </Paper>

      {/* Actions */}
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1.5, mt: 3 }}>
        <Button variant="outlined" onClick={() => run(() => payRespects(projectId))}>🕯️ Pay respects ({project.respects})</Button>

        {isSignedIn && !isOwner && project.status === "Dead" && (
          <Button variant="contained" color="secondary" onClick={() => run(() => resurrectProject(projectId))}>⚡ Resurrect this project</Button>
        )}
        {isAdopter && project.status === "Being Revived" && (
          <>
            <Button variant="contained" color="success" onClick={() => setReviveOpen(true)}>🌱 Mark as Revived</Button>
            <Button variant="outlined" color="inherit" onClick={() => run(() => abandonProject(projectId))}>Abandon</Button>
          </>
        )}
        {isOwner && (
          <>
            <Button component={RouterLink} to={`/projects/${projectId}/edit`} variant="contained">Edit</Button>
            <Button variant="outlined" color="error" onClick={() => setConfirmDelete(true)}>Delete</Button>
          </>
        )}
        {!isSignedIn && project.status === "Dead" && (
          <Button component={RouterLink} to="/signin" state={{ from: `/projects/${projectId}` }} color="secondary">Sign in to resurrect it</Button>
        )}
      </Stack>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this project?"
        message={`"${project.name}" will be removed from the graveyard for good.`}
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      />

      <Dialog open={reviveOpen} onClose={() => setReviveOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>It lives!</DialogTitle>
        <DialogContent>
          <TextField autoFocus fullWidth margin="dense" label="Link to the revived project" placeholder="https://…"
            value={revivedLink} onChange={(e) => setRevivedLink(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={() => setReviveOpen(false)}>Cancel</Button>
          <Button variant="contained" color="success" disabled={!revivedLink.trim()} onClick={handleRevive}>Mark Revived</Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default ProjectDetail
