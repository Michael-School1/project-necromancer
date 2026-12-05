import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import Alert from "@mui/material/Alert"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Divider from "@mui/material/Divider"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import ConfirmDialog from "../components/ConfirmDialog"
import FormField from "../components/FormField"
import PageHeader from "../components/PageHeader"
import { deleteUser, readUser, updateUser } from "../lib/api"
import { formatDate } from "../lib/format"
import type { User } from "../lib/types"
import { useAuth } from "../lib/useAuth"

interface ProfileValues {
  name: string
  email: string
  password: string
}

function Profile() {
  const { session, updateUser: updateSessionUser, logout } = useAuth()
  const navigate = useNavigate()
  const userId = session?.user._id ?? ""
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [confirmDelete, setConfirmDelete] = useState(false)
  const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm<ProfileValues>({
    defaultValues: { name: "", email: "", password: "" },
  })

  useEffect(() => {
    readUser(userId)
      .then((data) => { setUser(data); reset({ name: data.name, email: data.email, password: "" }) })
      .catch((err: Error) => setError(err.message))
  }, [userId, reset])

  async function onSubmit(values: ProfileValues) {
    setError("")
    setNotice("")
    const changes: Partial<ProfileValues> = { name: values.name, email: values.email }
    if (values.password) changes.password = values.password // only send a new password if one was typed
    try {
      const updated = await updateUser(userId, changes)
      setUser(updated)
      updateSessionUser(updated) // the nav bar shows the new name right away
      reset({ name: updated.name, email: updated.email, password: "" })
      setNotice("Profile updated.")
    } catch (err) {
      setError((err as Error).message)
    }
  }

  async function handleDelete() {
    try {
      await deleteUser(userId)
      await logout()
      navigate("/")
    } catch (err) {
      setError((err as Error).message)
      setConfirmDelete(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <PageHeader title="My Profile" subtitle={user ? `Member since ${formatDate(user.createdAt)}` : undefined} />
      <Paper sx={{ p: { xs: 3, md: 4 }, border: "1px solid #333" }}>
        <Stack component="form" spacing={2.5} onSubmit={handleSubmit(onSubmit)} noValidate>
          {notice && <Alert severity="success">{notice}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}
          <FormField name="name" control={control} label="Name" rules={{ required: "Name is required" }} />
          <FormField name="email" control={control} label="Email" type="email"
            rules={{ required: "Email is required", pattern: { value: /.+@.+\..+/, message: "Enter a valid email" } }} />
          <FormField name="password" control={control} label="New password" type="password" autoComplete="new-password"
            helperText="Leave blank to keep your current password"
            rules={{ minLength: { value: 6, message: "At least 6 characters" } }} />
          <Button type="submit" variant="contained" disabled={isSubmitting}>Save changes</Button>
        </Stack>

        <Divider sx={{ my: 4 }} />
        <Typography variant="h6" color="error">Danger zone</Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Deleting your account also removes the projects you buried, and returns any project you were reviving to the graveyard.
        </Typography>
        <Button variant="outlined" color="error" onClick={() => setConfirmDelete(true)}>Delete my account</Button>
      </Paper>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete your account?"
        message="This cannot be undone."
        confirmText="Delete account"
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      />
    </Container>
  )
}

export default Profile
