// components/home/Beneficios.tsx

"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiCheckCircle,
  FiTruck,
  FiHeart,
  FiClock,
  FiStar,
} from "react-icons/fi";
import { GiCupcake } from "react-icons/gi";

export const Beneficios = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const beneficios = [
    {
      icono: <GiCupcake className="text-4xl" />,
      titulo: "Ingredientes Frescos",
      descripcion:
        "Solo usamos ingredientes de primera calidad, frescos del día y cuidadosamente seleccionados.",
      color: "primary",
      stats: "100% Naturales",
    },
    {
      icono: <FiHeart className="text-4xl" />,
      titulo: "Recetas Tradicionales",
      descripcion:
        "Sabores auténticos peruanos transmitidos de generación en generación con amor.",
      color: "secondary",
      stats: "Desde 1995",
    },
    {
      icono: <FiTruck className="text-4xl" />,
      titulo: "Entrega Garantizada",
      descripcion:
        "Delivery puntual en toda Lima Metropolitana con el máximo cuidado en cada pedido.",
      color: "accent-dark",
      stats: "24-48 horas",
    },
    {
      icono: <FiStar className="text-4xl" />,
      titulo: "100% Artesanal",
      descripcion:
        "Cada producto es elaborado a mano con dedicación y atención a cada detalle.",
      color: "primary",
      stats: "Hecho a mano",
    },
    {
      icono: <FiClock className="text-4xl" />,
      titulo: "Atención Personalizada",
      descripcion:
        "Te asesoramos en cada paso para crear el postre perfecto para tu ocasión especial.",
      color: "secondary",
      stats: "Siempre disponibles",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-lg text-neutral">
            Más que postres, creamos experiencias dulces que perduran en la
            memoria
          </p>
        </motion.div>

        {/* Grid de beneficios con altura uniforme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {beneficios.map((beneficio, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-surface rounded-2xl p-8 border-2 border-neutral-light hover:border-primary hover:shadow-xl transition-all duration-300 min-h-80 flex flex-col relative overflow-hidden">
                {/* Decoración de fondo animada */}
                <div
                  className={`absolute -top-12 -right-12 w-32 h-32 bg-${beneficio.color}/5 rounded-full group-hover:scale-150 transition-transform duration-500`}
                ></div>
                <div
                  className={`absolute -bottom-8 -left-8 w-24 h-24 bg-${beneficio.color}/5 rounded-full group-hover:scale-150 transition-transform duration-500`}
                ></div>

                {/* Contenido */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icono grande */}
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${beneficio.color} text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
                  >
                    {beneficio.icono}
                  </div>

                  {/* Título */}
                  <h3 className="text-xl font-bold text-neutral-dark mb-3">
                    {beneficio.titulo}
                  </h3>

                  {/* Descripción */}
                  <p className="text-neutral leading-relaxed mb-6 grow">
                    {beneficio.descripcion}
                  </p>

                  {/* Stats badge */}
                  <div
                    className={`inline-flex items-center gap-2 self-start bg-${beneficio.color}/10 text-${beneficio.color} px-4 py-2 rounded-full`}
                  >
                    <FiCheckCircle className="text-sm" />
                    <span className="text-sm font-semibold">
                      {beneficio.stats}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Banner de garantía */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-primary rounded-2xl p-8 lg:p-12 relative overflow-hidden"
        >
          {/* Decoración */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="shrink-0 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <span className="text-5xl">🏆</span>
              </div>
              <div className="text-white">
                <h3 className="text-2xl lg:text-3xl font-bold mb-2">
                  Satisfacción Garantizada
                </h3>
                <p className="text-white/90">
                  Si no quedas 100% satisfecho con tu pedido, te devolvemos tu
                  dinero
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <FiCheckCircle className="text-5xl text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
