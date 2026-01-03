// components/promociones/DescuentosVolumen.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Percent } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface Descuento {
  cantidad: string;
  descuento: string;
  precioEjemplo: string;
}

const descuentosData: Descuento[] = [
  {
    cantidad: "5 docenas de bocaditos",
    descuento: "10%",
    precioEjemplo: "S/ 135 (antes S/ 150)",
  },
  {
    cantidad: "10 docenas de bocaditos",
    descuento: "15%",
    precioEjemplo: "S/ 255 (antes S/ 300)",
  },
  {
    cantidad: "Tortas corporativas (3+)",
    descuento: "12%",
    precioEjemplo: "Consultar precio",
  },
  {
    cantidad: "Pedidos mensuales",
    descuento: "20%",
    precioEjemplo: "Plan personalizado",
  },
];

const tableVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function DescuentosVolumen() {
  return (
    <Section
      title="Descuentos por Volumen"
      subtitle="Mientras más pides, más ahorras. Ideal para eventos corporativos y grandes celebraciones"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-alt">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-dark">
                    Cantidad
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-dark">
                    Descuento
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-dark">
                    Ejemplo de Precio
                  </th>
                </tr>
              </thead>
              <motion.tbody
                variants={tableVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="divide-y divide-neutral-light"
              >
                {descuentosData.map((item, index) => (
                  <motion.tr
                    key={index}
                    variants={rowVariants}
                    className="hover:bg-surface-alt transition-colors"
                  >
                    <td className="px-6 py-4 text-neutral-dark font-medium">
                      {item.cantidad}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/40 bg-opacity-20 text-accent/120 rounded-full text-sm font-semibold">
                        {item.descuento}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral">
                      {item.precioEjemplo}
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 bg-surface-alt border-t border-neutral-light"
          >
            <p className="text-sm text-neutral mb-4">
              * Los descuentos se aplican automáticamente al momento de hacer tu
              pedido. Para pedidos corporativos o eventos grandes, contáctanos
              para un presupuesto personalizado.
            </p>
            <Button variant="outline">Solicitar Presupuesto Corporativo</Button>
          </motion.div>
        </Card>
      </motion.div>
    </Section>
  );
}
