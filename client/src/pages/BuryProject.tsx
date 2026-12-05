import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Container from "@mui/material/Container"
import Paper from "@mui/material/Paper"
import PageHeader from "../components/PageHeader"
import ProjectForm from "../components/ProjectForm"
import { createProject } from "../lib/api"
import type { ProjectInput } from "../lib/types"

function BuryProject() {
  const navigate = useNavigate()
  const [error, setError] = useState("")

  async function handleCreate(project: ProjectInput) {
    try {
      const result = await createProject(project)
      navigate(`/projects/${result.project._id}`)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <PageHeader title="Bury a Project" subtitle="Give your abandoned project a proper resting place." />
      <Paper sx={{ p: { xs: 3, md: 4 }, border: "1px solid #333" }}>
        <ProjectForm submitText="🪦 Bury it" error={error} onSubmit={handleCreate} onCancel={() => navigate(-1)} />
      </Paper>
    </Container>
  )
}

export default BuryProject
