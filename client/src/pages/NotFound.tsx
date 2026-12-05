import { Link as RouterLink } from "react-router-dom"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Typography from "@mui/material/Typography"

function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: "center" }}>
      <Typography sx={{ fontSize: 72 }}>🪦</Typography>
      <Typography variant="h3" component="h1">404</Typography>
      <Typography color="text.secondary" sx={{ my: 2 }}>This page is dead and nobody has resurrected it.</Typography>
      <Button component={RouterLink} to="/" variant="contained">Back to Home</Button>
    </Container>
  )
}

export default NotFound
