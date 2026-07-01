export const services = [
  {
    id: 'escova',
    name: 'Escova',
    image: 'https://picsum.photos/seed/escova/400/400',
    price: 'A partir de R$ 60',
    description:
      'Escova modeladora para todos os tipos de cabelo. Deixe seus fios alinhados, com brilho e movimento natural.',
  },
  {
    id: 'cabelo-feminino',
    name: 'Cabelo Feminino',
    image: 'https://picsum.photos/seed/cabelofem/400/400',
    price: 'Valores sob consulta',
    description:
      'Cortes, coloração, hidratação e tratamentos capilares personalizados para realçar sua beleza.',
  },
  {
    id: 'cabelo-masculino',
    name: 'Cabelo Masculino',
    image: 'https://picsum.photos/seed/cabelomas/400/400',
    price: 'A partir de R$ 40',
    description:
      'Cortes modernos e clássicos, barba e acabamento impecável para o visual masculino.',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    image: 'https://picsum.photos/seed/manicure/400/400',
    price: 'Mão R$ 50 — Pé R$ 80 / Valores sob consulta',
    description:
      'Cuidado completo para suas unhas com esmaltação, cutículas e acabamento profissional.',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    image: 'https://picsum.photos/seed/pedicure/400/400',
    price: 'A partir de R$ 80',
    description:
      'Tratamento relaxante e revitalizante para os pés, com esfoliação e hidratação profunda.',
  },
  {
    id: 'depilacao-facial',
    name: 'Depilação Facial',
    image: 'https://picsum.photos/seed/depifacial/400/400',
    price: 'Valores sob consulta',
    description:
      'Depilação delicada e eficiente para rosto, com técnicas que respeitam a sensibilidade da pele.',
  },
  {
    id: 'depilacao-corporal',
    name: 'Depilação Corporal',
    image: 'https://picsum.photos/seed/depicorp/400/400',
    price: 'Valores sob consulta',
    description:
      'Depilação corporal completa com cera quente ou fria, garantindo pele macia e livre de pelos.',
  },
]

export const serviceOptions = services.map((s) => s.name)

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]
