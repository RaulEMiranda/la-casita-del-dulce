// components/promociones/CombosEspeciales.tsx
"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Gift } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface Combo {
  id: number;
  nombre: string;
  descripcion: string;
  precio: string;
  precioOriginal: string;
  ahorro: string;
  imagen: string;
}

const combosData: Combo[] = [
  {
    id: 1,
    nombre: "Combo Cumpleaños",
    descripcion: "Torta de 20 porciones + 2 docenas de cupcakes decorados",
    precio: "S/ 180",
    precioOriginal: "S/ 220",
    ahorro: "18%",
    imagen:
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80",
  },
  {
    id: 2,
    nombre: "Combo Oficina",
    descripcion: "4 docenas de alfajores + 2 docenas de bocaditos surtidos",
    precio: "S/ 135",
    precioOriginal: "S/ 165",
    ahorro: "18%",
    imagen:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&q=80",
  },
  {
    id: 3,
    nombre: "Combo Dulce Sorpresa",
    descripcion: "Torta personalizada + ramo de rosas + tarjeta dedicatoria",
    precio: "S/ 165",
    precioOriginal: "S/ 200",
    ahorro: "17%",
    imagen:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function CombosEspeciales() {
  return (
    <Section
      title="Combos Especiales"
      subtitle="Paquetes diseñados para cada ocasión, con el mejor precio"
      background="alt"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {combosData.map((combo) => (
          <motion.div key={combo.id} variants={itemVariants}>
            <Card hover>
              <div className="relative overflow-hidden rounded-lg mb-4 h-48">
                <img
                  src={combo.imagen}
                  alt={combo.nombre}
                  className="w-full h-full object-cover hover-scale transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-white rounded-full text-sm font-bold">
                  Ahorra {combo.ahorro}
                </div>
              </div>

              <h3 className="text-xl font-bold text-neutral-dark mb-2">
                {combo.nombre}
              </h3>

              <p className="text-neutral mb-4">{combo.descripcion}</p>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-primary">
                  {combo.precio}
                </span>
                <span className="text-lg text-neutral line-through">
                  {combo.precioOriginal}
                </span>
              </div>

              <Button variant="primary" className="w-full">
                <Gift className="w-4 h-4" />
                Pedir Combo
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
