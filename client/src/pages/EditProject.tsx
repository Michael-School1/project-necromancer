import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import CircularProgress from "@mui/material/CircularProgress"
import Container from "@mui/material/Container"
import Paper from "@mui/material/Paper"
import PageHeader from "../components/PageHeader"
import ProjectForm from "../components/ProjectForm"
import { readProject, updateProject } from "../lib/api"
import type { Project, ProjectInput } from "../lib/types"
import { useAuth } from "../lib/useAuth"

function EditProject() {
  const { projectId = "" } = useParams()
  const { session } = useAuth()
  const navigate = useNavigate()
  const [project, setProject] = useState<Project | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    readProject(projectId).then(setProject).catch((err: Error) => setError(err.message))
  }, [projectId])

  async function handleUpdate(changes: ProjectInput) {
    try {
      await updateProject(projectId, changes)
      navigate(`/projects/${projectId}`)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  if (!project) {
    return error
      ? <Container sx={{ py: 6 }}><Alert severity="error">{error}</Alert></Container>
      : <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}><CircularProgress /></Box>
  }

  if (project.owner?._id !== session?.user._id) {
    return <Container sx={{ py: 6 }}><Alert severity="warning">Only the owner of this project can edit it.</Alert></Container>
  }

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <PageHeader title="Edit Project" subtitle={project.name} />
      <Paper sx={{ p: { xs: 3, md: 4 }, border: "1px solid #333" }}>
        <ProjectForm initial={project} submitText="Save changes" error={error} onSubmit={handleUpdate}
          onCancel={() => navigate(`/projects/${projectId}`)} />
      </Paper>
    </Container>
  )
}

export default EditProject
