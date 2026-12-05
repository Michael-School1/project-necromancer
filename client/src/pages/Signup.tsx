import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link as RouterLink, useNavigate } from "react-router-dom"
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
import { signin, signup } from "../lib/api"
import { useAuth } from "../lib/useAuth"

interface SignupValues {
  name: string
  email: string
  password: string
  confirm: string
}

function Signup() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const { control, handleSubmit, getValues, formState: { isSubmitting } } = useForm<SignupValues>({
    defaultValues: { name: "", email: "", password: "", confirm: "" },
  })

  async function onSubmit(values: SignupValues) {
    setError("")
    try {
      await signup({ name: values.name, email: values.email, password: values.password })
      // Sign the new user in straight away
      login(await signin(values.email, values.password))
      navigate("/my-projects")
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Paper sx={{ p: 4, border: "1px solid #333" }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box component="img" src={logo} alt="" sx={{ width: 64, height: 64, borderRadius: 2 }} />
          <Typography variant="h5" component="h1" sx={{ mt: 1 }}>Sign Up</Typography>
          <Typography color="text.secondary">Join the ritual.</Typography>
        </Box>
        <Stack component="form" spacing={2.5} onSubmit={handleSubmit(onSubmit)} noValidate>
          {error && <Alert severity="error">{error}</Alert>}
          <FormField name="name" control={control} label="Name" autoComplete="name" rules={{ required: "Name is required" }} />
          <FormField name="email" control={control} label="Email" type="email" autoComplete="email"
            rules={{ required: "Email is required", pattern: { value: /.+@.+\..+/, message: "Enter a valid email" } }} />
          <FormField name="password" control={control} label="Password" type="password" autoComplete="new-password"
            rules={{ required: "Password is required", minLength: { value: 6, message: "At least 6 characters" } }} />
          <FormField name="confirm" control={control} label="Confirm password" type="password" autoComplete="new-password"
            rules={{ required: "Please confirm your password", validate: (v) => v === getValues("password") || "Passwords do not match" }} />
          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>Create Account</Button>
        </Stack>
        <Typography sx={{ mt: 3, textAlign: "center" }} color="text.secondary">
          Already have an account? <Link component={RouterLink} to="/signin">Sign in</Link>
        </Typography>
      </Paper>
    </Container>
  )
}

export default Signup
