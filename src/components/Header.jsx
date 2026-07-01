import { useState, useEffect } from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Link,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { navLinks } from '../data/services'

function Header() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setDrawerOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinkSx = {
    color: 'text.primary',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '1rem',
    px: 2,
    py: 1,
    borderRadius: 1,
    position: 'relative',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: 4,
      left: '50%',
      width: 0,
      height: 2,
      bgcolor: 'primary.main',
      transition: 'width 0.3s ease, left 0.3s ease',
    },
    '&:hover': {
      color: 'primary.main',
      '&::after': {
        width: '70%',
        left: '15%',
      },
    },
  }

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          bgcolor: 'white',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <Toolbar sx={{ justifyContent: 'center', minHeight: { xs: 56, md: 64 } }}>
          {isMobile ? (
            <>
              <IconButton
                edge="start"
                onClick={() => setDrawerOpen(true)}
                sx={{ position: 'absolute', left: 8, color: 'text.primary' }}
                aria-label="menu"
              >
                <MenuIcon />
              </IconButton>
              <Box sx={{ fontWeight: 700, color: 'primary.main', fontSize: '1rem' }}>
                Salão da Jaqueline
              </Box>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  component="button"
                  onClick={() => handleNavClick(link.href)}
                  sx={navLinkSx}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250, pt: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton onClick={() => handleNavClick(link.href)}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}

export default Header
