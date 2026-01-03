// components/home/ProductosDestacados.tsx

"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCards } from "swiper/modules";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FiShoppingBag, FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-cards";

export const ProductosDestacados = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const swiperRef = useRef<any>(null);

  const productos = [
    {
      id: 1,
      nombre: "Torta de Chocolate Premium",
      descripcion: "3 capas de bizcocho de chocolate con ganache",
      precio: "S/ 65.00",
      porciones: "12-15 porciones",
      imagen:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
      categoria: "Tortas",
      badge: "Más Vendido",
      badgeVariant: "primary" as const,
    },
    {
      id: 2,
      nombre: "Suspiro a la Limeña",
      descripcion: "Postre tradicional con merengue italiano",
      precio: "S/ 35.00",
      porciones: "8 porciones",
      imagen:
        "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
      categoria: "Postres",
      badge: "Tradicional",
      badgeVariant: "accent" as const,
    },
    {
      id: 3,
      nombre: "Alfajores Premium",
      descripcion: "Docena de alfajores con manjar casero",
      precio: "S/ 25.00",
      porciones: "12 unidades",
      imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500",
      categoria: "Bocaditos",
      badge: "Popular",
      badgeVariant: "secondary" as const,
    },
    {
      id: 4,
      nombre: "Cupcakes Decorados",
      descripcion: "Set de 6 cupcakes personalizados",
      precio: "S/ 40.00",
      porciones: "6 unidades",
      imagen:
        "https://images.unsplash.com/photo-1426869884541-df7117556757?w=500",
      categoria: "Cupcakes",
      badge: "Nuevo",
      badgeVariant: "success" as const,
    },
    {
      id: 5,
      nombre: "Torta Tres Leches",
      descripcion: "Torta húmeda con tres tipos de leche",
      precio: "S/ 55.00",
      porciones: "10-12 porciones",
      imagen:
        "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500",
      categoria: "Tortas",
      badge: "Especial",
      badgeVariant: "primary" as const,
    },
    {
      id: 6,
      nombre: "Mazamorra Morada",
      descripcion: "Postre peruano con frutas frescas",
      precio: "S/ 20.00",
      porciones: "6 porciones",
      imagen: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500",
      categoria: "Postres",
      badge: "Tradicional",
      badgeVariant: "accent" as const,
    },
  ];

  const generarMensajeWhatsApp = (producto: (typeof productos)[0]) => {
    const mensaje = `¡Hola! Me interesa el producto *${producto.nombre}* (${producto.precio}). ¿Está disponible?`;
    return `https://wa.me/51999999999?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Lo más pedido
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
              Productos Destacados
            </h2>
            <p className="text-lg text-neutral max-w-2xl">
              Los favoritos de nuestros clientes, perfectos para cualquier
              ocasión especial
            </p>
          </div>

          {/* Controles personalizados */}
          <div className="flex gap-2 mt-6 md:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 rounded-full border-2 border-neutral-light hover:border-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 rounded-full border-2 border-neutral-light hover:border-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </motion.div>

        {/* Swiper con diseño de tarjetas */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-12!"
          >
            {productos.map((producto) => (
              <SwiperSlide key={producto.id}>
                <div className="bg-surface rounded-2xl overflow-hidden border border-neutral-light hover:shadow-xl transition-all duration-300 group">
                  {/* Imagen */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Badges sobre imagen */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge variant={producto.badgeVariant}>
                        {producto.badge}
                      </Badge>
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="p-6">
                    <div className="text-sm text-neutral mb-2">
                      {producto.categoria}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-dark mb-2">
                      {producto.nombre}
                    </h3>
                    <p className="text-neutral mb-3">{producto.descripcion}</p>
                    <div className="text-xs text-neutral mb-4 flex items-center gap-2">
                      <span className="w-1 h-1 bg-neutral rounded-full"></span>
                      {producto.porciones}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-neutral-light">
                      <div className="text-2xl font-bold text-primary">
                        {producto.precio}
                      </div>
                      <a
                        href={generarMensajeWhatsApp(producto)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="primary" size="sm">
                          <FiShoppingBag />
                          Pedir
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: var(--color-primary);
          opacity: 0.3;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};
