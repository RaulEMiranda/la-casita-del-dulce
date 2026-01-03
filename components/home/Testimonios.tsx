// components/home/Testimonios.tsx

"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FiStar, FiArrowRight, FiBriefcase, FiUsers } from "react-icons/fi";

export const Testimonios = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonios = [
    {
      id: 1,
      empresa: "Banco Continental",
      representante: "Laura Mendoza",
      cargo: "Gerente de RRHH",
      foto: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      pedido: "300 bocaditos variados + 5 tortas",
      evento: "Aniversario Corporativo",
      comentario:
        "Encargamos 300 bocaditos y 5 tortas para nuestro aniversario corporativo. La calidad fue excepcional, la presentación impecable y llegaron exactamente a tiempo. Nuestros colaboradores quedaron encantados.",
      fecha: "Hace 2 semanas",
      monto: "S/ 1,200",
    },
    {
      id: 2,
      empresa: "Boda Ramirez - Torres",
      representante: "Carlos Ramirez",
      cargo: "Novio",
      foto: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      pedido: "Torta de bodas 3 pisos + 200 bocaditos",
      evento: "Matrimonio",
      comentario:
        "La torta de bodas superó todas nuestras expectativas. Tres pisos hermosamente decorados y un sabor increíble. Los 200 bocaditos fueron un éxito total entre nuestros invitados. Servicio impecable de principio a fin.",
      fecha: "Hace 1 mes",
      monto: "S/ 2,500",
    },
    {
      id: 3,
      empresa: "Colegio San Agustín",
      representante: "Ana Torres",
      cargo: "Directora",
      foto: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      pedido: "500 cupcakes decorados",
      evento: "Día del Niño",
      comentario:
        "Pedimos 500 cupcakes para el Día del Niño en nuestro colegio. Cada uno perfectamente decorado y delicioso. Los niños y padres quedaron fascinados. Definitivamente nuestro proveedor de confianza para eventos escolares.",
      fecha: "Hace 3 semanas",
      monto: "S/ 1,800",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-accent/20 text-accent-dark px-4 py-1 rounded-full text-sm font-semibold mb-4">
            Casos de éxito
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
            Eventos que Endulzamos
          </h2>
          <p className="text-lg text-neutral max-w-2xl mx-auto">
            Empresas, bodas y eventos confían en nosotros para sus pedidos
            grandes
          </p>
        </motion.div>

        {/* Grid de testimonios */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {testimonios.map((testimonio, index) => (
            <motion.div
              key={testimonio.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden border border-neutral-light hover:shadow-xl transition-all"
            >
              {/* Header del testimonio */}
              <div className=" p-6 border-b border-neutral-light">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonio.foto}
                      alt={testimonio.representante}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                    />
                    <div>
                      <h4 className="font-bold text-neutral-dark">
                        {testimonio.representante}
                      </h4>
                      <p className="text-xs text-neutral">{testimonio.cargo}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(testimonio.rating)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="text-accent-dark fill-current text-sm"
                      />
                    ))}
                  </div>
                </div>

                {/* Info del evento */}
                <div className="bg-white rounded-xl p-3 border border-neutral-light">
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-1">
                    <FiBriefcase className="text-base" />
                    {testimonio.empresa}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral">
                    <FiUsers />
                    {testimonio.evento}
                  </div>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                {/* Pedido */}
                <div className="bg-primary/5 rounded-lg p-3 mb-4">
                  <div className="text-xs font-semibold text-primary mb-1">
                    Pedido realizado:
                  </div>
                  <div className="text-sm font-bold text-neutral-dark">
                    {testimonio.pedido}
                  </div>
                </div>

                {/* Comentario */}
                <p className="text-neutral text-sm leading-relaxed mb-4 italic">
                  "{testimonio.comentario}"
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-light">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {testimonio.monto}
                    </div>
                    <div className="text-xs text-neutral">
                      {testimonio.fecha}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Estadísticas corporativas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 border border-neutral-light mb-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-primary mb-2">150+</div>
              <div className="text-sm text-neutral">Eventos Corporativos</div>
            </div>
            <div className="text-center border-l border-neutral-light">
              <div className="text-4xl font-black text-secondary mb-2">80+</div>
              <div className="text-sm text-neutral">Bodas Atendidas</div>
            </div>
            <div className="text-center border-l border-neutral-light">
              <div className="text-4xl font-black text-accent-dark mb-2">
                50K+
              </div>
              <div className="text-sm text-neutral">Bocaditos Entregados</div>
            </div>
            <div className="text-center border-l border-neutral-light">
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <div className="text-sm text-neutral">Clientes Satisfechos</div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <Link href="/testimonios">
            <Button variant="outline" size="lg">
              Ver Más Casos de Éxito
              <FiArrowRight className="text-xl" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
