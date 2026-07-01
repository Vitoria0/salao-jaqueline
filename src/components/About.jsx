import { Box, Typography } from '@mui/material'

function About() {
  return (
    <Box
      id="sobre"
      component="section"
      sx={{
        py: { xs: 4, md: 6 },
        px: { xs: 2, sm: 4, md: 6 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1100,
          mx: 'auto',
          bgcolor: '#A10550',
          borderRadius: { xs: 2, md: 3 },
          overflow: 'hidden',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          minHeight: { md: 320 },
        }}
      >
        <Box
          sx={{
            flex: 1,
            p: { xs: 4, md: 6 },
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: 'white',
              fontSize: { xs: '1rem', md: '1.15rem' },
              lineHeight: 1.8,
            }}
          >
            Trabalhando há mais de 15 anos na área, Jaqueline transforma cada
            visita em uma experiência única de cuidado e bem-estar. Com
            dedicação, técnica e carinho, o salão oferece serviços de alta
            qualidade para realçar a beleza natural de cada cliente. Venha
            conhecer um ambiente acolhedor onde você é a prioridade.
          </Typography>
        </Box>

        <Box
          sx={{
            flex: 1,
            minHeight: { xs: 250, md: 'auto' },
          }}
        >
          <Box
            component="img"
            src="https://picsum.photos/seed/salao-about/800/600"
            alt="Equipe do Salão da Jaqueline"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </Box>
      </Box>
    </Box>
  )
}

export default About
