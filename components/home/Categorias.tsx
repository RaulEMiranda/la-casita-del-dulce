// components/home/Categorias.tsx

"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { CATEGORIAS_HOME } from "@/data/categorias";

export const Categorias = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header simple */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
            Explora Nuestras Categorías
          </h2>
          <p className="text-lg text-neutral max-w-2xl mx-auto">
            Desde tortas clásicas hasta postres tradicionales peruanos
          </p>
        </motion.div>

        {/* Grid uniforme de categorías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIAS_HOME.map((categoria, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={categoria.href}
                className="group block relative overflow-hidden rounded-2xl bg-white border-2 border-neutral-light hover:border-primary transition-all duration-300 h-full"
              >
                {/* Imagen de fondo */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={categoria.imagen}
                    alt={categoria.nombre}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay oscuro para contraste */}
                  <div className="absolute inset-0 bg-neutral-dark/60 group-hover:bg-neutral-dark/40 transition-colors"></div>

                  {/* Icono sobre imagen */}
                  <div className="absolute top-4 right-4 text-5xl transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                    {categoria.icono}
                  </div>

                  {/* Badge de cantidad */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-xs font-bold text-neutral-dark">
                      {categoria.cantidad} productos
                    </span>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-neutral-dark mb-2 group-hover:text-primary transition-colors">
                    {categoria.nombre}
                  </h3>
                  <p className="text-neutral text-sm mb-4">
                    {categoria.descripcion}
                  </p>

                  {/* Botón de ver más */}
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    <span>Ver productos</span>
                    <FiArrowRight className="text-base" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA adicional */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 border-2 border-neutral-light">
            <span className="text-2xl">💡</span>
            <div className="text-left">
              <div className="font-bold text-neutral-dark">
                ¿No encuentras lo que buscas?
              </div>
              <div className="text-sm text-neutral">
                Podemos crear cualquier diseño que imagines
              </div>
            </div>
            <a
              href="https://wa.me/51999999999?text=Quiero%20una%20torta%20personalizada%20🎨"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full font-semibold transition-colors whitespace-nowrap"
            >
              Contáctanos
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
