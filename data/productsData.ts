// data/productsData.ts

import { Product } from "@/types/product";

export const productsData: Product[] = [
  {
    id: "1",
    name: "Torta de Chocolate",
    description:
      "Deliciosa torta de chocolate con cobertura de ganache y decoración artesanal",
    price: "S/ 65.00",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    category: "Tortas",
    portions: "12-15 porciones",
    ingredients: ["Chocolate", "Huevos", "Harina", "Mantequilla"],
    prepTime: "24 horas",
  },
  {
    id: "2",
    name: "Tres Leches",
    description:
      "Clásico postre peruano con tres tipos de leche y merengue suave",
    price: "S/ 55.00",
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e5b80ae0?w=800&q=80",
    category: "Postres Peruanos",
    portions: "10-12 porciones",
    ingredients: ["Leche", "Leche Condensada", "Leche Evaporada", "Huevos"],
    prepTime: "24 horas",
  },
  {
    id: "3",
    name: "Suspiro Limeño",
    description:
      "Tradicional postre limeño con manjar blanco y merengue italiano",
    price: "S/ 35.00",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
    category: "Postres Peruanos",
    portions: "6-8 porciones",
    ingredients: ["Manjar Blanco", "Vino Oporto", "Claras de Huevo", "Canela"],
    prepTime: "12 horas",
  },
  {
    id: "4",
    name: "Alfajores Artesanales",
    description: "Alfajores rellenos de manjar blanco con coco rallado",
    price: "S/ 25.00",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
    category: "Bocaditos",
    portions: "12 unidades",
    ingredients: ["Harina", "Mantequilla", "Manjar Blanco", "Coco"],
    prepTime: "24 horas",
  },
  {
    id: "5",
    name: "Cheesecake de Frutos Rojos",
    description: "Cremoso cheesecake con base de galleta y frutos del bosque",
    price: "S/ 70.00",
    image:
      "https://images.unsplash.com/photo-1533134242-e89d2b3a54e4?w=800&q=80",
    category: "Cheesecakes",
    portions: "10-12 porciones",
    ingredients: ["Queso Crema", "Fresas", "Arándanos", "Galletas"],
    prepTime: "48 horas",
  },
  {
    id: "6",
    name: "Cupcakes de Vainilla",
    description:
      "Set de 12 cupcakes con frosting de vainilla y decoración personalizada",
    price: "S/ 45.00",
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80",
    category: "Cupcakes",
    portions: "12 unidades",
    ingredients: ["Harina", "Huevos", "Vainilla", "Buttercream"],
    prepTime: "24 horas",
  },
  {
    id: "7",
    name: "Torta Red Velvet",
    description:
      "Elegante torta de terciopelo rojo con frosting de queso crema",
    price: "S/ 75.00",
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&q=80",
    category: "Tortas",
    portions: "15-18 porciones",
    ingredients: ["Cacao", "Colorante Rojo", "Queso Crema", "Buttermilk"],
    prepTime: "48 horas",
  },
  {
    id: "8",
    name: "Mazamorra Morada",
    description: "Postre tradicional peruano hecho con maíz morado y frutas",
    price: "S/ 20.00",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
    category: "Postres Peruanos",
    portions: "6 porciones",
    ingredients: ["Maíz Morado", "Piña", "Membrillo", "Canela"],
    prepTime: "6 horas",
  },
  {
    id: "9",
    name: "King Kong de Manjar",
    description:
      "Tradicional bocadito lambayecano con relleno de manjar blanco",
    price: "S/ 30.00",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    category: "Bocaditos",
    portions: "8-10 porciones",
    ingredients: ["Harina", "Manjar Blanco", "Piña", "Maní"],
    prepTime: "24 horas",
  },
  {
    id: "10",
    name: "Torta de Zanahoria",
    description:
      "Jugosa torta de zanahoria con nueces y frosting de queso crema",
    price: "S/ 60.00",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80",
    category: "Tortas",
    portions: "12-14 porciones",
    ingredients: ["Zanahoria", "Nueces", "Canela", "Queso Crema"],
    prepTime: "24 horas",
  },
  {
    id: "11",
    name: "Arroz con Leche",
    description: "Cremoso arroz con leche tradicional peruano con canela",
    price: "S/ 18.00",
    image:
      "https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=800&q=80",
    category: "Postres Peruanos",
    portions: "6 porciones",
    ingredients: ["Arroz", "Leche", "Canela", "Clavo"],
    prepTime: "4 horas",
  },
  {
    id: "12",
    name: "Torta Personalizada",
    description: "Torta completamente personalizada según tu temática favorita",
    price: "Desde S/ 90.00",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80",
    category: "Personalizadas",
    portions: "Variable",
    ingredients: ["Según diseño"],
    prepTime: "72 horas",
  },
  {
    id: "13",
    name: "Brownies de Chocolate",
    description:
      "Brownies artesanales de chocolate intenso con interior húmedo y textura suave",
    price: "S/ 28.00",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
    category: "Bocaditos",
    portions: "12 unidades",
    ingredients: ["Chocolate", "Mantequilla", "Huevos", "Azúcar", "Harina"],
    prepTime: "24 horas",
  },
];
