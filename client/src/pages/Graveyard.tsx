import { useEffect, useState } from "react"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import MenuItem from "@mui/material/MenuItem"
import Stack from "@mui/material/Stack"
import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import CircularProgress from "@mui/material/CircularProgress"
import PageHeader from "../components/PageHeader"
import ProjectCard from "../components/ProjectCard"
import { listProjects } from "../lib/api"
import { CAUSES_OF_DEATH, PROJECT_STATUSES, type Project } from "../lib/types"

function Graveyard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState("")
  const [search, setSearch] = useState("")
  const [tech, setTech] = useState("")
  const [cause, setCause] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Reload whenever a filter changes (small delay so typing doesn't spam the API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true)
      listProjects({ status, search, tech, cause })
        .then((data) => { setProjects(data); setError("") })
        .catch((err: Error) => setError(err.message))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(timer)
  }, [status, search, tech, cause])

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <PageHeader title="The Graveyard" subtitle="Every abandoned project, waiting for a necromancer." />

      <Tabs value={status} onChange={(_, value) => setStatus(value)} sx={{ mb: 3 }} variant="scrollable">
        <Tab label="All" value="" />
        {PROJECT_STATUSES.map((s) => <Tab key={s} label={s} value={s} />)}
      </Tabs>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 4 }}>
        <TextField label="Search name or description" value={search} onChange={(e) => setSearch(e.target.value)} fullWidth />
        <TextField label="Tech (e.g. React)" value={tech} onChange={(e) => setTech(e.target.value)} sx={{ minWidth: 200 }} />
        <TextField select label="Cause of death" value={cause} onChange={(e) => setCause(e.target.value)} sx={{ minWidth: 220 }}>
          <MenuItem value="">Any cause</MenuItem>
          {CAUSES_OF_DEATH.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Stack>

      {error && <Typography color="error">{error}</Typography>}
      {loading ? (
        <Stack sx={{ alignItems: "center", py: 8 }}><CircularProgress /></Stack>
      ) : projects.length === 0 ? (
        <Typography color="text.secondary">No graves match those filters.</Typography>
      ) : (
        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default Graveyard
