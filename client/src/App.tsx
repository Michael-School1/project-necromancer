import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Box from "@mui/material/Box"
import CircularProgress from "@mui/material/CircularProgress"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import PrivateRoute from "./components/PrivateRoute"
import Home from "./pages/Home"

// Pages load only when they are opened (code splitting)
const Graveyard = lazy(() => import("./pages/Graveyard"))
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"))
const BuryProject = lazy(() => import("./pages/BuryProject"))
const EditProject = lazy(() => import("./pages/EditProject"))
const MyProjects = lazy(() => import("./pages/MyProjects"))
const Profile = lazy(() => import("./pages/Profile"))
const Signin = lazy(() => import("./pages/Signin"))
const Signup = lazy(() => import("./pages/Signup"))
const NotFound = lazy(() => import("./pages/NotFound"))

function Loading() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}>
      <CircularProgress />
    </Box>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/graveyard" element={<Graveyard />} />
              <Route path="/projects/:projectId" element={<ProjectDetail />} />
              <Route path="/signin" element={<Signin />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/bury" element={<PrivateRoute><BuryProject /></PrivateRoute>} />
              <Route path="/projects/:projectId/edit" element={<PrivateRoute><EditProject /></PrivateRoute>} />
              <Route path="/my-projects" element={<PrivateRoute><MyProjects /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  )
}

export default App
