import { Box } from '@mui/material'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Booking from './components/Booking'
import Footer from './components/Footer'

function App() {
  return (
    <Box>
      <Header />
      <Box component="main" sx={{ pt: { xs: '56px', md: '64px' } }}>
        <Hero />
        <Services />
        <About />
        <Booking />
      </Box>
      <Footer />
    </Box>
  )
}

export default App
