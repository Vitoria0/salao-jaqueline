export const services = [
  {
    id: 'manicure',
    name: 'Manicure',
    image: '/manicure.jpg',
    price: 'R$ 40',
    description:
      'Cuidado completo para as unhas das mãos, com limpeza das cutículas, lixamento, hidratação e esmaltação na cor de sua preferência. Um serviço pensado para deixar suas mãos bonitas, bem cuidadas e prontas para o dia a dia ou ocasiões especiais.',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    image: '/pedicure.jpeg',
    price: 'R$ 40',
    description:
      'Tratamento relaxante e revitalizante para os pés, com remoção de calosidades, esfoliação, hidratação profunda e esmaltação. Ideal para quem busca conforto, bem-estar e pés macios e bem apresentados.',
  },
  {
    id: 'cabeleleira-feminino',
    name: 'Cabeleleira Feminino',
    image: '/cabelo.png',
    price: 'A partir de R$ 60',
    description:
      'Cortes, escovas, coloração, hidratação e outros tratamentos capilares feitos de acordo com o seu estilo e tipo de cabelo. Cada atendimento é personalizado para realçar sua beleza natural e deixar você se sentindo ainda mais confiante.',
  },
  {
    id: 'cabeleleira-masculino',
    name: 'Cabeleleira Masculino',
    image: '/cabeleleiramasculino.png',
    price: 'R$ 35',
    description:
      'Cortes modernos e clássicos, alinhados ao seu estilo e rotina, com acabamento caprichado e atenção aos detalhes. Um visual masculino bem cuidado, com praticidade e qualidade profissional.',
  },
  {
    id: 'depilacao',
    name: 'Depilação',
    image: '/progressiva.png',
    price: 'Meia perna e Virilha R$ 35 — Axila R$ 25',
    description:
      'Depilação com cera quente ou fria, realizada com técnica delicada para garantir pele macia, livre de pelos e com maior durabilidade. Atendemos meia perna, virilha e axilas, sempre respeitando a sensibilidade de cada cliente.',
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    image: '/sombrancelha.jpg',
    price: 'R$ 25',
    description:
      'Design e depilação de sobrancelhas para definir o formato ideal do seu rosto, corrigir falhas e valorizar o olhar. Um detalhe que faz toda a diferença na expressão e na harmonia do visual.',
  },
  {
    id: 'progressiva',
    name: 'Progressiva',
    image: '/progressiva.jpg',
    price: 'A partir de R$ 200',
    description:
      'Alisamento progressivo para reduzir o volume, alinhar os fios e deixar o cabelo mais macio, solto e com brilho natural. Indicado para quem deseja praticidade no dia a dia sem abrir mão de fios saudáveis e bem cuidados.',
  },
  {
    id: 'luzes',
    name: 'Luzes',
    image: '/cabeleleirafeminino.jpeg',
    price: 'A partir de R$ 200',
    description:
      'Mechas e luzes aplicadas com técnica profissional para iluminar o cabelo, realçar o tom natural e criar profundidade nos fios. O resultado é um visual mais vibrante, moderno e cheio de movimento.',
  },
]

export const serviceOptions = services.map((s) => s.name)

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]
