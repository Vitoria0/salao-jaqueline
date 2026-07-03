import { Box, Typography } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PhoneIcon from '@mui/icons-material/Phone'

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#A10550',
        py: 4,
        px: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 2, sm: 6 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocationOnIcon sx={{ color: 'white', fontSize: 22 }} />
          <Typography variant="body2" sx={{ color: 'white' }}>
            Rua Max Zech, 212, Itoupava Central, Blumenau - SC
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PhoneIcon sx={{ color: 'white', fontSize: 22 }} />
          <Typography
            variant="body2"
            component="a"
            href="tel:+5547988838485"
            sx={{
              color: 'white',
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            (47) 98883-8485
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default Footer
