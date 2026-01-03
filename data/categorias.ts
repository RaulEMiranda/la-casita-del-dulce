// config/categorias.ts

export const CATEGORIAS_FILTRO = [
  "Todas",
  "Tortas Clásicas",
  "Tortas Personalizadas",
  "Postres Peruanos",
  "Bocaditos",
  "Cupcakes",
  "Galletas",
  "Cheesecakes",
  "Tortas de Chocolate",
  "Tortas de Frutas",
] as const;

export type CategoriaFiltro = (typeof CATEGORIAS_FILTRO)[number];

// Categorías detalladas para la página de inicio (con más info)
export const CATEGORIAS_HOME = [
  {
    nombre: "Tortas & Pasteles",
    icono: "🎂",
    cantidad: "25+",
    descripcion: "Clásicas, personalizadas y temáticas",
    href: "/catalogo?categoria=tortas",
    imagen:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600",
    filtro: "Tortas Clásicas" as CategoriaFiltro,
  },
  {
    nombre: "Bocaditos & Galletas",
    icono: "🍪",
    cantidad: "30+",
    descripcion: "Alfajores, galletas y más",
    href: "/catalogo?categoria=bocaditos",
    imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600",
    filtro: "Bocaditos" as CategoriaFiltro,
  },
  {
    nombre: "Postres Peruanos",
    icono: "🍮",
    cantidad: "15+",
    descripcion: "Suspiro, mazamorra, arroz con leche",
    href: "/catalogo?categoria=postres",
    imagen:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
    filtro: "Postres Peruanos" as CategoriaFiltro,
  },
  {
    nombre: "Cupcakes & Muffins",
    icono: "🧁",
    cantidad: "20+",
    descripcion: "Decorados para toda ocasión",
    href: "/catalogo?categoria=cupcakes",
    imagen:
      "https://images.unsplash.com/photo-1426869884541-df7117556757?w=600",
    filtro: "Cupcakes" as CategoriaFiltro,
  },
  {
    nombre: "Tortas Personalizadas",
    icono: "🎉",
    cantidad: "∞",
    descripcion: "Tu idea, nuestra creación",
    href: "/catalogo?categoria=personalizadas",
    imagen:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600",
    filtro: "Tortas Personalizadas" as CategoriaFiltro,
  },
  {
    nombre: "Tortas Temáticas",
    icono: "🍰",
    cantidad: "50+",
    descripcion: "Para todas las ocasiones",
    href: "/catalogo?categoria=tematicas",
    imagen:
      "https://images.unsplash.com/photo-1568827999250-3f6afff96e66?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    filtro: "Tortas Clásicas" as CategoriaFiltro,
  },
];
