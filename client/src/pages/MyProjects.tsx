import { useEffect, useState } from "react"
import { Link as RouterLink } from "react-router-dom"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"
import Typography from "@mui/material/Typography"
import PageHeader from "../components/PageHeader"
import ProjectCard from "../components/ProjectCard"
import { listMyProjects } from "../lib/api"
import type { Project } from "../lib/types"

function MyProjects() {
  const [tab, setTab] = useState<"buried" | "adopted">("buried")
  const [data, setData] = useState<{ buried: Project[]; adopted: Project[] }>({ buried: [], adopted: [] })
  const [error, setError] = useState("")

  useEffect(() => {
    listMyProjects().then(setData).catch((err: Error) => setError(err.message))
  }, [])

  const list = data[tab]

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <PageHeader title="My Projects" subtitle="Projects you buried and projects you are bringing back."
        action={<Button component={RouterLink} to="/bury" variant="contained">+ Bury a Project</Button>} />
      <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mb: 3 }}>
        <Tab value="buried" label={`Buried by me (${data.buried.length})`} />
        <Tab value="adopted" label={`I'm reviving (${data.adopted.length})`} />
      </Tabs>
      {error && <Typography color="error">{error}</Typography>}
      {list.length === 0 ? (
        <Typography color="text.secondary">
          {tab === "buried" ? "You haven't buried anything yet." : "You haven't adopted any projects yet. Visit the Graveyard to find one."}
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {list.map((project) => (
            <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default MyProjects
