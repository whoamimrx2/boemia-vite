import { Product, Review } from './types';

const PRODUCT_IMAGES = [
  'https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfe3rfa3qqkgeb.webp', // Preto
  'https://down-br.img.susercontent.com/file/br-11134207-81z1k-mgfrld4gfwu843.webp', // Bege
  'https://down-br.img.susercontent.com/file/br-11134207-81z1k-mgfrld4gd3pc85.webp', // Marrom/Outro
];

export const MAIN_PRODUCT: Product = {
  id: '1',
  name: 'Kit 2 Calças Com Cinto Social Pantalona Alfaiataria',
  sku: 'MODA-LUXO-001',
  price: 64.90,
  category: 'Moda Feminina',
  vendor: 'Boêmia Style',
  reviews: 124,
  rating: 4.9,
  description: '✨ Lançamento Exclusivo! Elegância e conforto se encontram neste Kit de Calças Pantalona. O caimento perfeito para mulheres que amam sofisticação. 💎👗',
  longDescription: '🌟 Transforme seu visual com o nosso Kit de Calças Pantalona Alfaiataria! Desenvolvidas com tecido premium que não amassa, estas peças oferecem um visual "Moda Luxo" instantâneo. Acompanha cinto forrado para um ajuste perfeito e elegante na cintura. Ideal para compor looks de trabalho ou eventos sociais com máxima classe. Sinta o poder de um corte que alonga a silhueta e proporciona liberdade de movimento. 👠✨',
  images: PRODUCT_IMAGES,
  colors: [
    { name: 'Preto/Bege', hex: '#111111', image: PRODUCT_IMAGES[0] },
    { name: 'Preto/Branco', hex: '#E3C8A6', image: PRODUCT_IMAGES[1] },
    { name: 'Marrom/Bege', hex: '#5D4037', image: PRODUCT_IMAGES[2] }
  ],
  sizes: ['P', 'M', 'G', 'GG']
};

export const BEST_SELLERS: Product[] = [
  {
    id: '2',
    name: 'kit 2 Blusa Gola Alta',
    sku: 'BLS-002',
    price: 89.90,
    category: 'Moda',
    vendor: 'Boêmia',
    reviews: 45,
    rating: 5,
    description: 'Leve e sofisticada.',
    longDescription: '',
    images: ['https://down-br.img.susercontent.com/file/br-11134207-7r98o-mbn7ap1invtu76.webp']
  },
  {
    id: '3',
    name: 'Sandália Salto Bloco',
    sku: 'SDL-003',
    price: 129.00,
    category: 'Calçados',
    vendor: 'Boêmia',
    reviews: 89,
    rating: 4.5,
    description: 'Conforto para o dia todo.',
    longDescription: '',
    images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop']
  },
  {
    id: '4',
    name: 'Bolsa Couro Executiva',
    sku: 'BAG-004',
    price: 250.00,
    category: 'Acessórios',
    vendor: 'Boêmia',
    reviews: 30,
    rating: 4.9,
    description: 'Espaço e elegância.',
    longDescription: '',
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop']
  }
];

// Helper para gerar avaliações
const generateReviews = (): Review[] => {
  const baseReviews: Review[] = [

   {
      id: '1',
      userName: 'AndreaLina',
      userProfileImage: 'https://down-br.img.susercontent.com/file/br-11134233-7r98o-m1ryu35r07bc57_tn',
      rating: 5,
      date: '2026-01-20 9:45',
      variant: 'Preto&Bege, M',
      content: 'Essa calça é tudo! O material de alfaiataria é de altíssima qualidade, bem estruturado e valoriza demais a silhueta.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfpn1sb4oikk80.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfpn1sb6330l51.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfpn1sb47nr885.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfpn1sbg8ao55c.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfpn1sb492bob6.webp',
      ],
      sellerResponse: 'Que bom que gostou da sua experiência! Seu apoio é essencial para continuarmos trazendo qualidade e carinho em cada detalhe. Obrigado por escolher a GreenStory!',
      helpfulCount: 20
    },


    {
      id: '1',
      userName: 'c*****i',
      userProfileImage: 'https://down-br.img.susercontent.com/file/4b6c288f47fe572e6ab9a51d524dc048_tn',
      rating: 5,
      date: '2026-01-05 10:22',
      variant: 'Preto&Bege, M',
      content: 'São lindas e o tecido é grosso. Peguei M e visto 38/40, a preta ficou certinha, bem justinha, Veio o cinto de brinde. Adorei, indico muito!',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mhamkx7ozn5x3f.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mhamkx7oy8lh2f.webp'
      ],
      sellerResponse: 'Que bom que gostou da sua experiência! Seu apoio é essencial para continuarmos trazendo qualidade e carinho em cada detalhe. Obrigado por escolher a GreenStory!',
      helpfulCount: 20
    },
    {
      id: '1-alt',
      userName: 'c*****i',
      userProfileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
      date: '2026-01-10 11:26',
      variant: 'Preto&Bege, M',
      content: 'São maravilhosas e o tecido é de ótima qualidade, bem encorpado. Uso 38/40, bem ajustada ao corpo, Amei a compra e recomendo demais!',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-masejuig85btaa.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-masejuig9jw91e.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-masejuigaygpe7.webp'
      ],
      sellerResponse: 'Que bom que gostou da sua experiência! Seu apoio é essencial para continuarmos trazendo qualidade e carinho em cada detalhe. Obrigado por escolher a GreenStory!',
      helpfulCount: 20
    },
    {
      id: '2',
      userName: 'Kátia',
      userProfileImage: 'https://down-br.img.susercontent.com/file/br-11134233-7r98o-lqaxpng81hcvb7_tn',
      rating: 5,
      date: '2026-01-15 16:30',
      variant: 'Preto Clássico, P',
      content: 'Gente, que calça maravilhosa! O tecido alfaiataria é real, super pesado e com caimento perfeito. Chegou super rápido aqui em SP.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-mby209vasjfd93.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-mby209v0sxifa8.webp'
      ],
      helpfulCount: 15
    },
    {
      id: '2-ana',
      userName: 'ana Maria',
      userProfileImage: 'https://randomuser.me/api/portraits/women/68.jpg',
      rating: 5,
      date: '2026-01-19 14:30',
      variant: 'Preto Clássico, P',
      content: 'Simplesmente apaixonada por essa calça! O tecido de alfaiataria é de ótima qualidade, bem encorpado e com caimento impecável.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-81ztc-mj7yzttxxvr79a.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81ztc-mj7yzttxzabn7e.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81ztc-mj7yztty0ow3fc.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81ztc-mj7yztty23gj3a.webp'
      ],
      helpfulCount: 15
    },
    {
      id: '3',
      userName: 'm***a',
      userProfileImage: 'https://randomuser.me/api/portraits/women/90.jpg',
      rating: 4,
      date: '2025-05-18 09:15',
      variant: 'Chocolate, G',
      content: 'A cor é idêntica a da foto. O cinto é um charme, sou baixinha (1,55m) então ficou perfeito, vale muito a pena pelo preço!',
      sellerResponse: 'Olá! Agradecemos o feedback. A modelagem wide leg é realmente um pouco mais alongada para permitir ajustes para todas as alturas. Esperamos ver você novamente!',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-mc0q0hy97qufb0.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-mc0q0hxz85zt22.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-mc0q0hxz85gn71.webp'
      ],
      helpfulCount: 8
    },
    {
      id: '2-ml',
      userName: 'MariaL',
      userProfileImage: 'https://down-br.img.susercontent.com/file/bd16600625a7aa9146b9f344164cef24_tn',
      rating: 5,
      date: '2026-01-18 18:30',
      variant: 'Preto Clássico, P',
      content: 'A calça é incrível! O tecido de alfaiataria é realmente de qualidade, bem estruturado e com um caimento perfeito no corpo.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-md4k4e2jdx6a51.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-md4k4e2jgqb6a4.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-md4k4e2ji4vm11.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-md4k4e2jjjg299.webp'
      ],
      helpfulCount: 15
    },
    {
      id: '2-kamila',
      userName: 'kamilalarraneaga',
      userProfileImage: 'https://down-br.img.susercontent.com/file/4b6c288f47fe572e6ab9a51d524dc048_tn',
      rating: 5,
      date: '2026-01-20 19:30',
      variant: 'Preto Clássico, M',
      content: 'Essa calça é tudo! O material de alfaiataria é de altíssima qualidade, bem estruturado e valoriza demais a silhueta.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfwkxhyr44qv54.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfwkxhyr6xvr8e.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-81z1k-mfwkxhyr8cg7b2.webp',
      ],
      helpfulCount: 15
    },
    {
      id: '2-tatiana',
      userName: 'tatiana',
      userProfileImage: 'https://down-br.img.susercontent.com/file/br-11134233-7r98o-lrf55vu0ucro26_tn',
      rating: 5,
      date: '2026-01-18 18:30',
      variant: 'Preto Clássico, G',
      content: 'Gostei muito, caimento perfeito.',
      images: [
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-majsdh5uyltl2d.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-majsdh0v5wxl8a.webp',
        'https://down-br.img.susercontent.com/file/br-11134103-7r98o-majsdh0v5x8v34.webp'
      ],
      helpfulCount: 15
    }
  ];

  const fillerComments = [
    "Adorei, tecido muito bom!",
    "Chegou antes do prazo, recomendo.",
    "Perfeita, veste super bem.",
    "Ótimo custo benefício.",
    "Linda demais, igual ao anúncio.",
    "O cinto faz toda a diferença no look.",
    "Tecido encorpado, não marca nada.",
    "Comprarei novamente com certeza!",
    "Vendedor atencioso, produto de qualidade.",
    "Amei as cores, são muito vivas."
  ];

  const variants = ['Preto Clássico, P', 'Bege Areia, M', 'Chocolate, G', 'Preto&Bege, GG'];
  
  // Generate 20 more reviews to reach 25
  const extraReviews: Review[] = Array.from({ length: 20 }).map((_, i) => ({
    id: `extra-${i}`,
    userName: `${['mari', 'joana', 'fernanda', 'lucia', 'beatriz'][i % 5]}***${i}`,
    userProfileImage: `https://randomuser.me/api/portraits/women/${(i + 10) % 99}.jpg`,
    rating: Math.random() > 0.2 ? 5 : 4,
    date: `2025-05-${15 - Math.floor(i / 2)} 10:${10 + i}`,
    variant: variants[i % variants.length],
    content: fillerComments[i % fillerComments.length],
    helpfulCount: Math.floor(Math.random() * 10)
  }));

  return [...baseReviews, ...extraReviews];
};

export const REVIEWS = generateReviews();