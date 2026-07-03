import { useState } from 'react'
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  IconButton,
  InputAdornment,
  Divider,
} from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import PersonIcon from '@mui/icons-material/Person'
import ContentCutIcon from '@mui/icons-material/ContentCut'
import WbSunnyIcon from '@mui/icons-material/WbSunny'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { serviceOptions } from '../data/services'

const WHATSAPP_NUMBER = '5547988838485'
const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#F48CB825',
  },
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

function isDateDisabled(year, month, day) {
  const date = new Date(year, month, day)
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const dayOfWeek = date.getDay()
  if (dayOfWeek === 0 || dayOfWeek === 1) return true
  if (date < todayStart) return true
  return false
}

function MonthCalendar({ selectedDate, onSelectDate }) {
  const today = new Date()
  const [viewDate, setViewDate] = useState(new Date())

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1))

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  const isSelected = (day) =>
    selectedDate &&
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === month &&
    selectedDate.getFullYear() === year

  const isToday = (day) =>
    today.getDate() === day &&
    today.getMonth() === month &&
    today.getFullYear() === year

  const handleDayClick = (day) => {
    if (isDateDisabled(year, month, day)) return
    onSelectDate(new Date(year, month, day))
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <CalendarMonthIcon sx={{ color: 'primary.main' }} />
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Selecione a data
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <IconButton onClick={prevMonth} size="small" aria-label="mês anterior">
          <ChevronLeftIcon />
        </IconButton>
        <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
          {MONTHS[month]}, {year}
        </Typography>
        <IconButton onClick={nextMonth} size="small" aria-label="próximo mês">
          <ChevronRightIcon />
        </IconButton>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 0.5,
        }}
      >
        {WEEKDAYS.map((day) => (
          <Typography
            key={day}
            align="center"
            sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', py: 0.5 }}
          >
            {day}
          </Typography>
        ))}

        {days.map((day, index) => {
          if (!day) return <Box key={index} sx={{ height: 36 }} />

          const disabled = isDateDisabled(year, month, day)
          const selected = isSelected(day)
          const todayDay = isToday(day)

          return (
            <Box
              key={index}
              onClick={() => handleDayClick(day)}
              sx={{
                width: 36,
                height: 36,
                mx: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                cursor: disabled ? 'not-allowed' : 'pointer',
                fontSize: '0.875rem',
                fontWeight: selected || todayDay ? 700 : 400,
                color: disabled
                  ? 'text.disabled'
                  : selected
                    ? 'white'
                    : 'primary.main',
                bgcolor: disabled
                  ? 'transparent'
                  : selected
                    ? 'primary.main'
                    : todayDay
                      ? 'secondary.light'
                      : 'transparent',
                opacity: disabled ? 0.4 : 1,
                transition: 'all 0.2s ease',
                pointerEvents: disabled ? 'none' : 'auto',
                '&:hover': disabled
                  ? {}
                  : {
                      bgcolor: selected ? 'primary.dark' : 'secondary.light',
                    },
              }}
            >
              {day}
            </Box>
          )
        })}
      </Box>

      {selectedDate && (
        <Typography
          align="center"
          sx={{ mt: 2, color: 'primary.main', fontWeight: 600, fontSize: '0.9rem' }}
        >
          Data selecionada: {selectedDate.toLocaleDateString('pt-BR')}
        </Typography>
      )}
    </Box>
  )
}

function Booking() {
  const [form, setForm] = useState({
    nome: '',
    servicos: [],
    periodo: '',
  })
  const [selectedDate, setSelectedDate] = useState(null)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleServicesChange = (e) => {
    const value = e.target.value
    setForm((prev) => ({
      ...prev,
      servicos: typeof value === 'string' ? value.split(',') : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedDate) {
      alert('Por favor, selecione uma data no calendário.')
      return
    }

    if (
      isDateDisabled(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
      )
    ) {
      alert('A data selecionada não está disponível. Escolha um dia a partir de hoje, exceto domingos e segundas.')
      return
    }

    const dataFormatada = selectedDate.toLocaleDateString('pt-BR')
    const servicosTexto = form.servicos.join(', ')
    const periodoTexto = form.periodo ? ` no período da ${form.periodo}` : ''

    const mensagem = `Oi, tudo bem? Meu nome é ${form.nome}. Vim pelo site e gostaria de saber se está disponível para agendar ${servicosTexto} para o dia ${dataFormatada}${periodoTexto}. Poderia me informar se há disponibilidade?`

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Box
      id="contato"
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
        }}
      >
        Agende seu horário
      </Typography>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={3}
        sx={{
          maxWidth: 1000,
          mx: 'auto',
          p: { xs: 3, md: 4 },
          borderRadius: 3,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
            order: { xs: 2, md: 1 },
          }}
        >
          <TextField
            label="Nome"
            value={form.nome}
            onChange={handleChange('nome')}
            required
            fullWidth
            sx={fieldSx}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: 'primary.main' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          <FormControl fullWidth required>
            <InputLabel id="servicos-label">Serviços desejados</InputLabel>
            <Select
              labelId="servicos-label"
              multiple
              value={form.servicos}
              onChange={handleServicesChange}
              input={
                <OutlinedInput
                  label="Serviços desejados"
                  startAdornment={
                    <InputAdornment position="start">
                      <ContentCutIcon sx={{ color: 'primary.main', ml: 0.5 }} />
                    </InputAdornment>
                  }
                />
              }
              renderValue={(selected) => selected.join(', ')}
              sx={fieldSx}
            >
              {serviceOptions.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox checked={form.servicos.includes(name)} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth required>
            <InputLabel id="periodo-label">Preferência de periodo</InputLabel>
            <Select
              labelId="periodo-label"
              value={form.periodo}
              onChange={handleChange('periodo')}
              label="Preferência de horário"
              input={
                <OutlinedInput
                  label="Preferência de horário"
                  startAdornment={
                    <InputAdornment position="start">
                      <WbSunnyIcon sx={{ color: 'primary.main', ml: 0.5 }} />
                    </InputAdornment>
                  }
                />
              }
              sx={fieldSx}
            >
              <MenuItem value="manhã">Manhã</MenuItem>
              <MenuItem value="tarde">Tarde</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="outlined"
            startIcon={<WhatsAppIcon />}
            sx={{
              mt: 1,
              py: 1.5,
              borderColor: 'primary.main',
              color: 'primary.main',
              borderWidth: 2,
              fontWeight: 600,
              '&:hover': {
                borderWidth: 2,
                bgcolor: 'primary.main',
                color: 'white',
              },
            }}
          >
            Enviar pelo WhatsApp
          </Button>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: 'none', md: 'block' } }}
        />

        <Divider sx={{ display: { xs: 'block', md: 'none' } }} />

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            order: { xs: 1, md: 2 },
          }}
        >
          <MonthCalendar
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        </Box>
      </Paper>
    </Box>
  )
}

export default Booking
