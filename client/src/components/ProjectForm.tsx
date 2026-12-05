import { useForm } from "react-hook-form"
import Alert from "@mui/material/Alert"
import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import FormField from "./FormField"
import { CAUSES_OF_DEATH, type Project, type ProjectInput } from "../lib/types"
import { splitTech } from "../lib/format"

interface ProjectFormValues {
  name: string
  description: string
  repoLink: string
  techStack: string
  causeOfDeath: string
  epitaph: string
}

interface ProjectFormProps {
  initial?: Project
  submitText: string
  error?: string
  onSubmit: (project: ProjectInput) => Promise<void>
  onCancel?: () => void
}

// Shared by "Bury a Project" (create) and "Edit Project" (update)
function ProjectForm({ initial, submitText, error, onSubmit, onCancel }: ProjectFormProps) {
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<ProjectFormValues>({
    defaultValues: {
      name: initial?.name ?? "",
      description: initial?.description ?? "",
      repoLink: initial?.repoLink ?? "",
      techStack: initial?.techStack.join(", ") ?? "",
      causeOfDeath: initial?.causeOfDeath ?? "",
      epitaph: initial?.epitaph ?? "",
    },
  })

  const submit = (values: ProjectFormValues) =>
    onSubmit({ ...values, techStack: splitTech(values.techStack) })

  return (
    <Stack component="form" spacing={2.5} onSubmit={handleSubmit(submit)} noValidate>
      {error && <Alert severity="error">{error}</Alert>}
      <FormField name="name" control={control} label="Project name" rules={{ required: "Project name is required" }} />
      <FormField name="description" control={control} label="What was it supposed to be?" multiline rows={4}
        rules={{ required: "Description is required", minLength: { value: 10, message: "Write at least 10 characters" } }} />
      <FormField name="repoLink" control={control} label="Repository link" helperText="Example: https://github.com/you/project"
        rules={{ required: "Repository link is required", pattern: { value: /^https?:\/\/.+/i, message: "Must start with http:// or https://" } }} />
      <FormField name="techStack" control={control} label="Tech stack" helperText="Separate with commas, e.g. React, Node, MongoDB"
        rules={{ required: "Add at least one technology" }} />
      <FormField name="causeOfDeath" control={control} label="Cause of death" options={CAUSES_OF_DEATH}
        rules={{ required: "Pick a cause of death" }} />
      <FormField name="epitaph" control={control} label="Epitaph (optional)" helperText="Last words on the tombstone"
        rules={{ maxLength: { value: 140, message: "Keep it under 140 characters" } }} />
      <Stack direction="row" spacing={2}>
        <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>{submitText}</Button>
        {onCancel && <Button color="inherit" onClick={onCancel}>Cancel</Button>}
      </Stack>
    </Stack>
  )
}

export default ProjectForm
