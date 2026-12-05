import type { Control, ControllerProps, FieldValues, Path } from "react-hook-form"
import { Controller } from "react-hook-form"
import MenuItem from "@mui/material/MenuItem"
import TextField from "@mui/material/TextField"

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label: string
  rules?: ControllerProps<T, Path<T>>["rules"]
  type?: string
  multiline?: boolean
  rows?: number
  helperText?: string
  autoComplete?: string
  options?: readonly string[]
}

// One MUI text box (or drop-down when "options" is given) wired to react-hook-form
function FormField<T extends FieldValues>({ name, control, label, rules, type = "text", multiline, rows, helperText, autoComplete, options }: FormFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { ref, value, ...field }, fieldState }) => (
        <TextField
          {...field}
          value={value ?? ""}
          inputRef={ref}
          id={name}
          label={label}
          type={type}
          multiline={multiline}
          rows={rows}
          select={!!options}
          autoComplete={autoComplete}
          fullWidth
          error={!!fieldState.error}
          helperText={fieldState.error?.message ?? helperText}
        >
          {options?.map((option) => (
            <MenuItem key={option} value={option}>{option}</MenuItem>
          ))}
        </TextField>
      )}
    />
  )
}

export default FormField
