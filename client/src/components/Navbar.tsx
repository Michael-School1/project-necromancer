import { useState } from "react"
import { Link as RouterLink, NavLink, useNavigate } from "react-router-dom"
import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Divider from "@mui/material/Divider"
import Drawer from "@mui/material/Drawer"
import IconButton from "@mui/material/IconButton"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemText from "@mui/material/ListItemText"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import logo from "../assets/logo.png"
import { colors } from "../theme"
import { useAuth } from "../lib/useAuth"

interface NavItem {
  label: string
  to: string
}

const publicLinks: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Graveyard", to: "/graveyard" },
]

const memberLinks: NavItem[] = [
  { label: "Bury a Project", to: "/bury" },
  { label: "My Projects", to: "/my-projects" },
]

// The current page's link is underlined in yellow (NavLink adds the "active" class)
const linkSx = {
  color: colors.ash,
  textDecoration: "none",
  fontWeight: 600,
  px: 1.5,
  py: 1,
  borderBottom: "2px solid transparent",
  "&:hover": { color: colors.bone },
  "&.active": { color: colors.yellow, borderBottomColor: colors.yellow },
}

function Navbar() {
  const { session, isSignedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const links = isSignedIn ? [...publicLinks, ...memberLinks] : publicLinks

  async function handleSignOut() {
    setOpen(false)
    await logout()
    navigate("/")
  }

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "rgba(18,18,18,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid #2c2c2c" }}>
      <Toolbar sx={{ gap: 2, maxWidth: 1200, width: "100%", mx: "auto" }}>
        <Box component={RouterLink} to="/" sx={{ display: "flex", alignItems: "center", gap: 1.2, textDecoration: "none", color: "inherit", mr: 2 }}>
          <Box component="img" src={logo} alt="Team Undefined logo" sx={{ width: 36, height: 36, borderRadius: 1 }} />
          <Typography sx={{ fontWeight: 900, letterSpacing: "0.02em", display: { xs: "none", sm: "block" } }}>
            Project <Box component="span" sx={{ color: colors.yellow }}>Necromancer</Box>
          </Typography>
        </Box>

        {/* Desktop links */}
        <Box component="nav" sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, flexGrow: 1 }}>
          {links.map((link) => (
            <Box key={link.to} component={NavLink} to={link.to} end={link.to === "/"} sx={linkSx}>
              {link.label}
            </Box>
          ))}
        </Box>

        {/* Desktop account area */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
          {isSignedIn ? (
            <>
              <Box component={NavLink} to="/profile" sx={linkSx}>
                My Profile ({session?.user.name})
              </Box>
              <Button variant="outlined" color="inherit" onClick={handleSignOut}>
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Box component={NavLink} to="/signin" sx={linkSx}>
                Sign In
              </Box>
              <Button component={RouterLink} to="/signup" variant="contained">
                Sign Up
              </Button>
            </>
          )}
        </Box>

        {/* Mobile menu button */}
        <Box sx={{ display: { xs: "flex", md: "none" }, ml: "auto" }}>
          <IconButton color="inherit" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Box component="span" sx={{ fontSize: 26, lineHeight: 1 }}>☰</Box>
          </IconButton>
        </Box>
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="navigation">
          <List>
            {links.map((link) => (
              <ListItemButton key={link.to} component={NavLink} to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}
                sx={{ "&.active": { color: colors.yellow, bgcolor: "rgba(245,220,46,0.08)" } }}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <List>
            {isSignedIn ? (
              <>
                <ListItemButton component={NavLink} to="/profile" onClick={() => setOpen(false)}
                  sx={{ "&.active": { color: colors.yellow } }}>
                  <ListItemText primary="My Profile" secondary={session?.user.name} />
                </ListItemButton>
                <ListItemButton onClick={handleSignOut}>
                  <ListItemText primary="Sign Out" />
                </ListItemButton>
              </>
            ) : (
              <>
                <ListItemButton component={NavLink} to="/signin" onClick={() => setOpen(false)}>
                  <ListItemText primary="Sign In" />
                </ListItemButton>
                <ListItemButton component={NavLink} to="/signup" onClick={() => setOpen(false)}>
                  <ListItemText primary="Sign Up" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default Navbar
