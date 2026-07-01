import { Box, Typography, Button } from '@mui/material'

const HERO_BG = '/hero.png'

function Hero() {
  const handleAgendamento = () => {
    const el = document.querySelector('#contato')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${HERO_BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundAttachment: 'scroll',
        backgroundRepeat: 'no-repeat',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(0, 0, 0, 0.35)',
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          px: 3,
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          sx={{
            color: 'white',
            fontWeight: 700,
            fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
            mb: 3,
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          Salão da Jaqueline
        </Typography>

        <Button
          variant="outlined"
          onClick={handleAgendamento}
          sx={{
            color: 'white',
            borderColor: 'white',
            borderWidth: 2,
            px: 4,
            py: 1.5,
            fontSize: { xs: '0.9rem', md: '1rem' },
            fontWeight: 600,
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: 'white',
              borderWidth: 2,
              bgcolor: 'rgba(255,255,255,0.15)',
              transform: 'translateY(-2px)',
            },
          }}
        >
          Faça Seu Agendamento
        </Button>
      </Box>
    </Box>
  )
}

export default Hero
