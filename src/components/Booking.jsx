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
} from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { serviceOptions } from '../data/services'

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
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

  return (
    <Box sx={{ width: '100%' }}>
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

        {days.map((day, index) =>
          day ? (
            <Box
              key={index}
              onClick={() => onSelectDate(new Date(year, month, day))}
              sx={{
                width: 36,
                height: 36,
                mx: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: isSelected(day) || isToday(day) ? 700 : 400,
                color: isSelected(day) ? 'white' : 'primary.main',
                bgcolor: isSelected(day)
                  ? 'primary.main'
                  : isToday(day)
                    ? 'secondary.light'
                    : 'transparent',
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: isSelected(day) ? 'primary.dark' : 'secondary.light',
                },
              }}
            >
              {day}
            </Box>
          ) : (
            <Box key={index} sx={{ height: 36 }} />
          )
        )}
      </Box>
    </Box>
  )
}

function Booking() {
  const [form, setForm] = useState({
    nome: '',
    celular: '',
    email: '',
    servicos: [],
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
    alert(
      `Agendamento enviado!\nNome: ${form.nome}\nData: ${selectedDate?.toLocaleDateString('pt-BR') || 'Não selecionada'}\nServiços: ${form.servicos.join(', ') || 'Nenhum'}`
    )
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

      <Box
        sx={{
          maxWidth: 1000,
          mx: 'auto',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 3,
        }}
      >
        <Paper
          component="form"
          onSubmit={handleSubmit}
          elevation={3}
          sx={{
            flex: 1,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
          }}
        >
          <TextField
            label="Nome"
            value={form.nome}
            onChange={handleChange('nome')}
            required
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: '#F48CB825',
              },
            }}
          />

          <TextField
            label="Celular"
            value={form.celular}
            onChange={handleChange('celular')}
            required
            fullWidth
            placeholder="(00) 00000-0000"
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: '#F48CB825',
              },
            }}
          />

          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            required
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: '#F48CB825',
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel id="servicos-label">Serviços desejados</InputLabel>
            <Select
              labelId="servicos-label"
              multiple
              value={form.servicos}
              onChange={handleServicesChange}
              input={<OutlinedInput label="Serviços desejados" />}
              renderValue={(selected) => selected.join(', ')}
              sx={{
                bgcolor: '#F48CB825',
              }}
            >
              {serviceOptions.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox checked={form.servicos.includes(name)} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="outlined"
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
            Enviar
          </Button>
        </Paper>

        <Paper
          elevation={3}
          sx={{
            flex: 1,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <MonthCalendar
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          {selectedDate && (
            <Typography
              align="center"
              sx={{ mt: 2, color: 'primary.main', fontWeight: 600 }}
            >
              Data selecionada: {selectedDate.toLocaleDateString('pt-BR')}
            </Typography>
          )}
        </Paper>
      </Box>
    </Box>
  )
}

export default Booking
