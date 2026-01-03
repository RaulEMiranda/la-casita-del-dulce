// components/home/Promociones.tsx

"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  FiShoppingBag,
  FiGift,
  FiPercent,
  FiTag,
  FiClock,
} from "react-icons/fi";

export const Promociones = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
            Promociones del Mes
          </h2>
          <p className="text-lg text-neutral max-w-2xl mx-auto">
            Aprovecha nuestras ofertas especiales y ahorra en tus postres
            favoritos
          </p>
        </motion.div>

        {/* Grid de promociones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Promoción Principal - 2x1 Alfajores */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:row-span-2 relative"
          >
            <div className="h-full bg-primary rounded-3xl overflow-hidden relative group">
              {/* Imagen de fondo */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800"
                  alt="Alfajores"
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
                />
              </div>

              {/* Contenido */}
              <div className="relative z-10 p-8 lg:p-12 h-full flex flex-col">
                {/* Badge flotante */}
                <div className="absolute top-8 right-8 bg-accent rounded-2xl px-4 py-2 shadow-lg animate-bounce">
                  <div className="text-2xl font-black text-neutral-dark">
                    50%
                  </div>
                  <div className="text-xs font-bold text-neutral-dark">OFF</div>
                </div>

                <div className="grow flex flex-col justify-center">
                  {/* Tag */}
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 self-start">
                    <FiTag className="text-white" />
                    <span className="text-sm font-semibold text-white">
                      Oferta Limitada
                    </span>
                  </div>

                  {/* Título */}
                  <h3 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                    2x1 en Alfajores
                  </h3>

                  <p className="text-xl text-white/95 mb-6">
                    Por la compra de 2 docenas, llévate la segunda a mitad de
                    precio
                  </p>

                  {/* Precio */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 inline-block border-2 border-white/20">
                    <div className="flex items-end gap-3">
                      <div>
                        <div className="text-sm text-white/80 mb-1">
                          Ahora desde
                        </div>
                        <div className="text-5xl font-black text-white">
                          S/ 38
                        </div>
                      </div>
                      <div className="pb-2">
                        <div className="text-lg text-white/80 line-through">
                          S/ 50
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href="https://wa.me/51999999999?text=Quiero%20aprovechar%20el%202x1%20en%20Alfajores%20🍪"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="accent" size="lg" className="shadow-2xl">
                      <FiShoppingBag />
                      Aprovechar Oferta
                    </Button>
                  </a>

                  {/* Timer */}
                  <div className="flex items-center gap-2 text-white/90 mt-6">
                    <FiClock />
                    <span className="text-sm">Válido hasta fin de mes</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Combo Cumpleaños */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white rounded-2xl border-2 border-neutral-light hover:border-secondary hover:shadow-xl transition-all duration-300 overflow-hidden group h-full">
              {/* Header con imagen */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600"
                  alt="Combo Cumpleaños"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-secondary/60"></div>

                {/* Badge sobre imagen */}
                <div className="absolute top-4 right-4 bg-white rounded-xl px-4 py-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FiGift className="text-secondary" />
                    <span className="font-bold text-secondary">Combo</span>
                  </div>
                </div>

                {/* Icono grande */}
                <div className="absolute bottom-4 left-4 text-6xl">🎂</div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                <h4 className="text-2xl font-bold text-neutral-dark mb-2">
                  Combo Cumpleaños
                </h4>
                <p className="text-neutral mb-4">
                  Torta mediana + 6 cupcakes decorados + velas y decoración
                </p>

                {/* Lista de incluye */}
                <div className="bg-surface-alt rounded-xl p-4 mb-4">
                  <div className="text-xs font-semibold text-neutral-dark mb-2">
                    Incluye:
                  </div>
                  <ul className="space-y-1 text-sm text-neutral">
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Torta personalizada
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>6 cupcakes
                      decorados
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Velas y decoración
                    </li>
                  </ul>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-3xl font-bold text-secondary">
                      S/ 85
                    </div>
                    <div className="text-sm text-neutral line-through">
                      S/ 120
                    </div>
                  </div>
                  <div className="bg-secondary/10 text-secondary rounded-full px-4 py-2 font-bold">
                    Ahorra S/ 35
                  </div>
                </div>

                <a
                  href="https://wa.me/51999999999?text=Quiero%20el%20Combo%20Cumpleaños%20🎂"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="secondary" className="w-full">
                    <FiShoppingBag />
                    Pedir Ahora
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Descuento Corporativo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-white rounded-2xl border-2 border-neutral-light hover:border-accent-dark hover:shadow-xl transition-all duration-300 overflow-hidden group h-full">
              {/* Header con patrón */}
              <div className="relative h-48 bg-accent-dark overflow-hidden">
                {/* Patrón decorativo */}
                <img
                  src="https://images.unsplash.com/photo-1565498253128-c06e0488ddee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Combo Cumpleaños"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-accent-dark/30"></div>
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white rounded-xl px-4 py-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FiPercent className="text-accent-dark" />
                    <span className="font-bold text-accent-dark">10% OFF</span>
                  </div>
                </div>

                {/* Contenido centrado */}
                <div className="relative z-10 h-full flex items-center justify-center text-center p-6">
                  <div className="text-white">
                    <div className="text-5xl font-black mb-2">10%</div>
                    <div className="text-xl font-bold">Descuento</div>
                  </div>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                <h4 className="text-2xl font-bold text-neutral-dark mb-2">
                  Pedidos Corporativos
                </h4>
                <p className="text-neutral mb-4">
                  10% de descuento en pedidos mayores a S/ 200 para empresas
                </p>

                <div className="bg-accent/10 rounded-xl p-4 mb-4">
                  <div className="text-sm text-neutral-dark">
                    <span className="font-bold">Ideal para:</span> Eventos
                    corporativos, reuniones, aniversarios de empresa
                  </div>
                </div>

                <div className="text-3xl font-bold text-accent-dark mb-4">
                  -10%
                </div>

                <a
                  href="https://wa.me/51999999999?text=Quiero%20información%20sobre%20pedidos%20corporativos%20💼"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="accent" className="w-full">
                    <FiShoppingBag />
                    Consultar
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Banner adicional - Descuento por volumen */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-surface-alt border-2 border-neutral-light rounded-2xl p-8 hover:shadow-lg transition-all"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="shrink-0 w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                <FiPercent className="text-4xl text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-neutral-dark mb-2">
                  Descuentos Progresivos por Volumen
                </h4>
                <div className="flex flex-wrap gap-4 text-sm text-neutral">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>
                      5 docenas: <strong>10% OFF</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>
                      10 docenas: <strong>15% OFF</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>
                      +15 docenas: <strong>Precio especial</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <a
              href="https://wa.me/51999999999?text=Quiero%20más%20información%20sobre%20descuentos%20por%20volumen"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" className="whitespace-nowrap">
                Más Información
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
