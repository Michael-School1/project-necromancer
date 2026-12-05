import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: "1px solid #2c2c2c", py: 3, mt: 8, textAlign: "center" }}>
      <Typography variant="body2" color="text.secondary">
        Project Necromancer · Team Undefined · COMP229 Web Application Development · Final Release
      </Typography>
    </Box>
  )
}

export default Footer
