import { useEffect, useState } from "react"
import { Link as RouterLink } from "react-router-dom"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import logo from "../assets/logo.png"
import ProjectCard from "../components/ProjectCard"
import { listProjects } from "../lib/api"
import type { Project } from "../lib/types"
import { useAuth } from "../lib/useAuth"
import { colors } from "../theme"

const steps = [
  { icon: "🪦", title: "Bury", text: "Post the side project you gave up on, with its repo, tech stack and cause of death." },
  { icon: "⚡", title: "Resurrect", text: "Browse the graveyard and adopt a dead project you want to bring back to life." },
  { icon: "🌱", title: "Revive", text: "Finish it, share the link, and mark it Revived so the original owner can see it live." },
]

function Home() {
  const { isSignedIn } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    listProjects().then(setProjects).catch((err: Error) => setError(err.message))
  }, [])

  const count = (status: string) => projects.filter((p) => p.status === status).length
  const stats = [
    { label: "Dead", value: count("Dead"), color: colors.ash },
    { label: "Being Revived", value: count("Being Revived"), color: colors.orange },
    { label: "Revived", value: count("Revived"), color: colors.green },
  ]

  return (
    <>
      {/* Hero */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: 6, textAlign: "center" }}>
        <Box component="img" src={logo} alt="Team Undefined logo" sx={{ width: { xs: 120, md: 160 }, height: "auto", mb: 3, borderRadius: 3 }} />
        <Typography variant="h2" component="h1" sx={{ fontSize: { xs: "2.4rem", md: "3.6rem" } }}>
          Project <Box component="span" sx={{ color: colors.yellow }}>Necromancer</Box>
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 640, mx: "auto", mt: 2, fontWeight: 400 }}>
          A graveyard for abandoned side projects. Bury yours, or bring someone else's back from the dead.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "center", mt: 4 }}>
          <Button component={RouterLink} to="/graveyard" variant="contained" size="large">Explore the Graveyard</Button>
          <Button component={RouterLink} to={isSignedIn ? "/bury" : "/signup"} variant="outlined" size="large" color="secondary">
            {isSignedIn ? "Bury a Project" : "Join the Ritual"}
          </Button>
        </Stack>
      </Container>

      <Container maxWidth="lg">
        {/* Counts */}
        <Grid container spacing={2} sx={{ mb: 8 }}>
          {stats.map((stat) => (
            <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
              <Paper sx={{ p: 3, textAlign: "center", border: "1px solid #333" }}>
                <Typography variant="h3" sx={{ color: stat.color }}>{stat.value}</Typography>
                <Typography color="text.secondary">{stat.label}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* How it works */}
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>How it works</Typography>
        <Grid container spacing={2} sx={{ mb: 8 }}>
          {steps.map((step) => (
            <Grid key={step.title} size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3, height: "100%", border: "1px solid #333" }}>
                <Typography sx={{ fontSize: 36 }}>{step.icon}</Typography>
                <Typography variant="h6" sx={{ color: colors.yellow, mt: 1 }}>{step.title}</Typography>
                <Typography color="text.secondary">{step.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Latest projects (the objects) */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h4" component="h2">Freshly buried</Typography>
          <Button component={RouterLink} to="/graveyard">See all →</Button>
        </Box>
        {error && <Typography color="error">{error}</Typography>}
        {!error && projects.length === 0 && <Typography color="text.secondary">The graveyard is empty… for now.</Typography>}
        <Grid container spacing={3}>
          {projects.slice(0, 6).map((project) => (
            <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  )
}

export default Home
