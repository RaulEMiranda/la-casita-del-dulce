// components/home/Hero.tsx

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FiShoppingBag, FiPhone, FiAward, FiTruck } from "react-icons/fi";

export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-background pt-24 pb-12 overflow-hidden">
      {/* Decoración sutil de fondo */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Contenido Izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge superior - diferente diseño */}
            <div className="inline-flex items-center gap-2 bg-white border-2 border-primary/20 rounded-full px-4 py-2 mb-6 shadow-sm">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-sm font-semibold text-neutral-dark">
                Entrega en 24-48 horas
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-dark mb-6 leading-tight">
              La Casita del Dulce
            </h1>

            <p className="text-xl text-neutral mb-4">
              Endulzando Lima desde el corazón
            </p>

            <p className="text-lg text-neutral mb-8 max-w-xl leading-relaxed">
              Repostería artesanal peruana con ingredientes frescos y recetas
              tradicionales. Perfectos para tus celebraciones más especiales.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/catalogo">
                <Button
                  size="lg"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <FiShoppingBag className="text-xl" />
                  Explorar Catálogo
                </Button>
              </Link>

              <a
                href="https://wa.me/51999999999?text=¡Hola!%20Me%20interesa%20hacer%20un%20pedido%20🍰"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <FiPhone className="text-xl" />
                  Contactar
                </Button>
              </a>
            </div>

            {/* Stats - diseño minimalista */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-neutral">Clientes</div>
              </div>
              <div className="text-center border-l border-r border-neutral-light">
                <div className="text-3xl font-bold text-primary mb-1">4.9★</div>
                <div className="text-sm text-neutral">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-neutral">Artesanal</div>
              </div>
            </div>
          </motion.div>

          {/* Imagen Derecha - Collage de productos */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Grid de imágenes */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
                  alt="Torta de chocolate"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg hover-lift"
                />
                <img
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600"
                  alt="Bocaditos"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg hover-lift"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
                  alt="Postres peruanos"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg hover-lift"
                />
                <img
                  src="https://images.unsplash.com/photo-1426869884541-df7117556757?w=600"
                  alt="Cupcakes"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg hover-lift"
                />
              </div>
            </div>

            {/* Badge flotante */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-neutral-light">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <FiAward className="text-2xl text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-dark">
                    Calidad Premium
                  </div>
                  <div className="text-xs text-neutral">
                    Ingredientes frescos
                  </div>
                </div>
              </div>
            </div>

            {/* Badge flotante 2 */}
            <div className="absolute -top-4 -right-4 bg-accent rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <FiTruck className="text-2xl text-neutral-dark" />
                <div>
                  <div className="text-sm font-bold text-neutral-dark">
                    Delivery
                  </div>
                  <div className="text-xs text-neutral-dark">Todo Lima</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
