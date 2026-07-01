import { useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Paper,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { services } from '../data/services'

function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const active = services[activeIndex]

  return (
    <Box
      id="servicos"
      component="section"
      sx={{
        bgcolor: '#F48CB825',
        py: { xs: 6, md: 8 },
        px: { xs: 2, sm: 4, md: 6 },
      }}
    >
      <Typography
        variant="h3"
        component="h2"
        align="center"
        sx={{
          mb: { xs: 4, md: 6 },
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2.25rem' },
          color: 'text.primary',
        }}
      >
        Que tipo de serviço você procura?
      </Typography>

      <Paper
        elevation={3}
        sx={{
          maxWidth: 1000,
          mx: 'auto',
          borderRadius: 3,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          minHeight: { md: 380 },
        }}
      >
        <Box
          sx={{
            bgcolor: '#F48CB825',
            p: { xs: 2, md: 3 },
            display: 'flex',
            flexDirection: isMobile ? 'row' : 'column',
            flexWrap: isMobile ? 'wrap' : 'nowrap',
            gap: 1,
            justifyContent: isMobile ? 'center' : 'flex-start',
            minWidth: { md: 240 },
          }}
        >
          {services.map((service, index) => {
            const isActive = index === activeIndex
            return (
              <Button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                endIcon={
                  <ArrowForwardIosIcon
                    sx={{ fontSize: '0.75rem !important', opacity: isActive ? 1 : 0.6 }}
                  />
                }
                sx={{
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  px: 2,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: isActive ? 600 : 400,
                  fontSize: { xs: '0.8rem', md: '0.9rem' },
                  color: isActive ? 'white' : 'primary.main',
                  bgcolor: isActive ? 'primary.main' : 'secondary.main',
                  width: isMobile ? 'auto' : '100%',
                  minWidth: isMobile ? 140 : 'auto',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: isActive ? 'primary.dark' : 'secondary.light',
                    transform: 'translateX(4px)',
                  },
                  '& .MuiButton-endIcon': {
                    ml: 1,
                  },
                }}
              >
                {service.name}
              </Button>
            )
          })}
        </Box>

        <Box
          sx={{
            flex: 1,
            p: { xs: 3, md: 4 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Box
            component="img"
            src={active.image}
            alt={active.name}
            sx={{
              width: { xs: 160, sm: 180, md: 200 },
              height: { xs: 160, sm: 180, md: 200 },
              borderRadius: '50%',
              objectFit: 'cover',
              flexShrink: 0,
              boxShadow: '0 4px 16px rgba(161,5,80,0.2)',
            }}
          />

          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography
              variant="h4"
              component="h3"
              sx={{ mb: 1, fontWeight: 700 }}
            >
              {active.name}
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: 'primary.main', fontWeight: 600, mb: 2 }}
            >
              {active.price}
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {active.description}
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default Services
