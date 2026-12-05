import { createTheme } from "@mui/material/styles"

// Colours taken from the Team Undefined logo
export const colors = {
  night: "#121212",
  stone: "#1E1E1E",
  slab: "#2A2A2A",
  bone: "#F1F0EB",
  ash: "#B8B6AE",
  yellow: "#F5DC2E",
  orange: "#E34F27",
  blue: "#2E8CFD",
  green: "#4ADE80",
}

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: colors.yellow, contrastText: colors.night },
    secondary: { main: colors.orange },
    info: { main: colors.blue },
    success: { main: colors.green },
    error: { main: "#FF6B5B" },
    background: { default: colors.night, paper: colors.stone },
    text: { primary: colors.bone, secondary: colors.ash },
    divider: "#333333",
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "Roboto, system-ui, sans-serif",
    h1: { fontWeight: 900, letterSpacing: "-0.02em" },
    h2: { fontWeight: 900, letterSpacing: "-0.01em" },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.night,
          backgroundImage: "radial-gradient(circle at 50% -20%, rgba(245,220,46,0.08), transparent 55%)",
          backgroundAttachment: "fixed",
        },
        a: { color: colors.yellow },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid #333333" } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

export default theme
