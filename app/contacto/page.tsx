// src/pages/ContactPage.tsx

"use client";

import { motion, type Variants } from "framer-motion";
import { ContactForm } from "@/components/contacto/ContactForm";
import { ContactInfo } from "@/components/contacto/ContactInfo";
import { SocialMedia } from "@/components/contacto/SocialMedia";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ArrowRight, CheckCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { DeliveryZones } from "@/components/contacto/DeliveryZones";

// Variantes de animación
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const ContactPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Diseño asimétrico */}
      <Section background="gradient" className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              fill="currentColor"
              className="text-primary"
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.9,-45.8C88,-32.6,91.2,-16.3,89.8,-0.9C88.4,14.6,82.3,29.2,74.1,42.8C65.9,56.4,55.6,68.9,42.3,76.8C29,84.7,14.5,88,-0.1,88.2C-14.7,88.4,-29.4,85.5,-42.9,77.9C-56.4,70.3,-68.7,58,-76.8,43.2C-84.9,28.4,-88.8,11.2,-87.7,-5.6C-86.6,-22.4,-80.5,-38.8,-71.2,-52.8C-61.9,-66.8,-49.4,-78.4,-35.1,-85.4C-20.8,-92.4,-10.4,-94.8,1.5,-97.3C13.4,-99.8,26.8,-102.4,44.7,-76.4Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="relative">
          {/* Contenido Hero - Layout asimétrico */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Lado izquierdo - 3 columnas */}
            <motion.div
              className="lg:col-span-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInRight}
            >
              <motion.div
                className="inline-block mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span className="px-4 py-2 bg-primary-light/30 text-primary text-sm font-semibold rounded-full">
                  Estamos aquí para ti
                </span>
              </motion.div>

              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-dark mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Conversemos sobre tu{" "}
                <span className="gradient-text">próximo dulce</span>
              </motion.h1>

              <motion.p
                className="text-xl text-neutral mb-8 max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Ya sea para una celebración especial o simplemente para
                consentirte, estamos listos para ayudarte a crear momentos
                inolvidables.
              </motion.p>

              {/* CTAs principales */}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <a
                  href="https://wa.me/51987654321"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="lg" className="group">
                    <FaWhatsapp className="w-5 h-5" />
                    Escríbenos por WhatsApp
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <Button variant="outline" size="lg">
                  Ver Catálogo
                </Button>
              </motion.div>

              {/* Stats rápidos */}
              <motion.div
                className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-neutral-light/50"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                {[
                  { value: "24-48h", label: "Tiempo de respuesta" },
                  { value: "+500", label: "Clientes felices" },
                  { value: "7 días", label: "Disponibles" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center lg:text-left"
                    variants={fadeInUp}
                  >
                    <div className="text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-neutral">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Lado derecho - 2 columnas - Imagen decorativa */}
            <motion.div
              className="lg:col-span-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInLeft}
            >
              <div className="relative">
                {/* Círculo decorativo de fondo */}
                <motion.div
                  className="absolute -top-10 -right-10 w-72 h-72 bg-linear-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.7, 0.5],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Imagen principal */}
                <motion.div
                  className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=800&fit=crop"
                    alt="Contacto La Casita del Dulce"
                    className="w-full h-125 object-cover"
                  />
                  {/* Overlay con info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-8 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <motion.div
                        className="w-3 h-3 bg-success rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-sm font-medium">
                        Disponibles ahora
                      </span>
                    </div>
                    <p className="text-lg font-semibold">
                      Lun - Vie: 9am - 8pm
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Información de Contacto y Formulario - Layout asimétrico */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Información de contacto - 2 columnas */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInRight}
          >
            <ContactInfo />
          </motion.div>

          {/* Formulario - 3 columnas */}
          <motion.div
            className="lg:col-span-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInLeft}
          >
            <ContactForm />
          </motion.div>
        </div>
      </Section>

      {/* Zonas de Entrega */}
      <Section background="alt">
        <DeliveryZones />
      </Section>

      {/* Redes Sociales */}
      <Section background="gradient">
        <SocialMedia />
      </Section>

      {/* CTA Final - Diseño completo width con contenido asimétrico */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-primary to-secondary opacity-5"></div>
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Lado izquierdo */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInRight}
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-neutral-dark mb-4"
                variants={fadeInUp}
              >
                Hagamos realidad tu{" "}
                <span className="gradient-text">momento dulce</span>
              </motion.h2>

              <motion.p
                className="text-lg text-neutral mb-8"
                variants={fadeInUp}
              >
                Nuestro equipo está listo para asesorarte y crear el dulce
                perfecto para tu ocasión especial. ¡Contáctanos ahora!
              </motion.p>

              {/* Beneficios rápidos */}
              <motion.div
                className="space-y-4 mb-8"
                variants={staggerContainer}
              >
                {[
                  "Asesoría personalizada sin compromiso",
                  "Cotización inmediata por WhatsApp",
                  "Entregas programadas en toda Lima",
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    variants={fadeInUp}
                  >
                    <div className="w-6 h-6 bg-success/20 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <span className="text-neutral">{benefit}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div className="flex flex-wrap gap-4" variants={fadeInUp}>
                <a
                  href="https://wa.me/51987654321"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="lg">
                    <FaWhatsapp className="w-5 h-5" />
                    Hacer mi Pedido
                  </Button>
                </a>
                <Button variant="outline" size="lg">
                  Ver Catálogo
                </Button>
              </motion.div>
            </motion.div>

            {/* Lado derecho - Grid de productos */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {[
                "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300",
                "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=300",
                "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=300",
                "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300",
              ].map((image, index) => (
                <motion.div
                  key={index}
                  className="rounded-xl overflow-hidden"
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={image}
                    alt={`Producto ${index + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ContactPage;
