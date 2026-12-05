import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Link from "@mui/material/Link"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import logo from "../assets/logo.png"
import FormField from "../components/FormField"
import { signin } from "../lib/api"
import { useAuth } from "../lib/useAuth"

interface SigninValues {
  email: string
  password: string
}

function Signin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState("")
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<SigninValues>({ defaultValues: { email: "", password: "" } })

  // After signing in, go back to the page that asked for it (or My Projects)
  const from = (location.state as { from?: string } | null)?.from ?? "/my-projects"

  async function onSubmit(values: SigninValues) {
    setError("")
    try {
      const session = await signin(values.email, values.password)
      login(session)
      navigate(from, { replace: true })
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Paper sx={{ p: 4, border: "1px solid #333" }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box component="img" src={logo} alt="" sx={{ width: 64, height: 64, borderRadius: 2 }} />
          <Typography variant="h5" component="h1" sx={{ mt: 1 }}>Sign In</Typography>
          <Typography color="text.secondary">Welcome back, necromancer.</Typography>
        </Box>
        <Stack component="form" spacing={2.5} onSubmit={handleSubmit(onSubmit)} noValidate>
          {error && <Alert severity="error">{error}</Alert>}
          <FormField name="email" control={control} label="Email" type="email" autoComplete="email"
            rules={{ required: "Email is required", pattern: { value: /.+@.+\..+/, message: "Enter a valid email" } }} />
          <FormField name="password" control={control} label="Password" type="password" autoComplete="current-password"
            rules={{ required: "Password is required" }} />
          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>Sign In</Button>
        </Stack>
        <Typography sx={{ mt: 3, textAlign: "center" }} color="text.secondary">
          New here? <Link component={RouterLink} to="/signup">Create an account</Link>
        </Typography>
      </Paper>
    </Container>
  )
}

export default Signin
