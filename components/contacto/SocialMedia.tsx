// src/components/contact/SocialMedia.tsx

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Card } from "../ui/Card";
import { Heart, ChevronRight, ExternalLink } from "lucide-react";
import { FaInstagram, FaFacebook, FaTiktok, FaWhatsapp } from "react-icons/fa";

interface SocialMediaProps {
  className?: string;
}

const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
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

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export const SocialMedia = ({ className = "" }: SocialMediaProps) => {
  const socialNetworks = [
    {
      name: "Instagram",
      handle: "@lacasitadeldulce",
      followers: "2.5K",
      description: "Mira nuestras últimas creaciones y promociones",
      url: "https://instagram.com/lacasitadeldulce",
      color: "from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      textColor: "text-[#E4405F]",
      icon: <FaInstagram className="w-8 h-8" />,
    },
    {
      name: "Facebook",
      handle: "La Casita del Dulce",
      followers: "1.8K",
      description: "Únete a nuestra comunidad dulce",
      url: "https://facebook.com/lacasitadeldulce",
      color: "from-[#1877F2] to-[#0C63D4]",
      textColor: "text-[#1877F2]",
      icon: <FaFacebook className="w-8 h-8" />,
    },
    {
      name: "TikTok",
      handle: "@lacasitadeldulce",
      followers: "3.2K",
      description: "Videos de nuestro proceso creativo",
      url: "https://tiktok.com/@lacasitadeldulce",
      color: "from-[#00f2ea] to-[#ff0050]",
      textColor: "text-[#00f2ea]",
      icon: <FaTiktok className="w-8 h-8" />,
    },
  ];

  const recentPosts = [
    {
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
      likes: "245",
      platform: "instagram",
    },
    {
      image:
        "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400",
      likes: "198",
      platform: "instagram",
    },
    {
      image:
        "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400",
      likes: "312",
      platform: "instagram",
    },
    {
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400",
      likes: "276",
      platform: "instagram",
    },
  ];

  return (
    <div className={className}>
      {/* Header */}
      <motion.div
        className="text-center mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInDown}
      >
        <motion.h2
          className="text-4xl font-bold text-neutral-dark mb-3"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Síguenos en Redes Sociales
        </motion.h2>
        <motion.p
          className="text-lg text-neutral max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Comparte la dulzura con nosotros. Descubre recetas, promociones
          exclusivas y mucho más.
        </motion.p>
      </motion.div>

      {/* Redes sociales principales */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {socialNetworks.map((network, index) => (
          <motion.a
            key={index}
            href={network.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
            variants={scaleIn}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <Card hover className="h-full">
              <div className="text-center">
                {/* Icono con gradiente */}
                <motion.div
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br ${network.color} p-0.5 mb-4`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                    <div className={network.textColor}>{network.icon}</div>
                  </div>
                </motion.div>

                {/* Información */}
                <h3 className="text-xl font-bold text-neutral-dark mb-1">
                  {network.name}
                </h3>
                <p className={`font-medium mb-2 ${network.textColor}`}>
                  {network.handle}
                </p>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-neutral" />
                  <span className="text-sm text-neutral font-semibold">
                    {network.followers} seguidores
                  </span>
                </div>
                <p className="text-sm text-neutral mb-4">
                  {network.description}
                </p>

                {/* CTA */}
                <motion.div
                  className="inline-flex items-center gap-2 text-primary font-medium text-sm"
                  initial={{ gap: 8 }}
                  whileHover={{ gap: 12 }}
                  transition={{ duration: 0.2 }}
                >
                  Visitar perfil
                  <ExternalLink className="w-4 h-4" />
                </motion.div>
              </div>
            </Card>
          </motion.a>
        ))}
      </motion.div>

      {/* Galería de Instagram */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-12 h-12 rounded-full bg-linear-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaInstagram className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-neutral-dark">
                  Nuestro Instagram
                </h3>
                <p className="text-sm text-neutral">@lacasitadeldulce</p>
              </div>
            </div>
            <motion.a
              href="https://instagram.com/lacasitadeldulce"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 transition-colors"
              whileHover={{ gap: 6 }}
            >
              Ver más
              <ChevronRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Grid de posts */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {recentPosts.map((post, index) => (
              <motion.a
                key={index}
                href="https://instagram.com/lacasitadeldulce"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-lg overflow-hidden"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={post.image}
                  alt={`Post ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Overlay en hover */}
                <motion.div
                  className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-4"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 text-white text-sm">
                    <Heart className="w-5 h-5" fill="currentColor" />
                    <span className="font-semibold">{post.likes}</span>
                  </div>
                </motion.div>
              </motion.a>
            ))}
          </motion.div>
        </Card>
      </motion.div>

      {/* CTA final */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
      >
        <Card className="mt-8 bg-linear-to-r from-primary/10 to-secondary/10 border-none">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                ¿Quieres aparecer en nuestras redes?
              </h3>
              <p className="text-neutral">
                Etiquétanos en tus fotos con nuestros productos usando{" "}
                <span className="font-semibold text-primary">
                  #LaCasitaDelDulce
                </span>
              </p>
            </div>
            <motion.a
              href="https://wa.me/51987654321"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BA5A] transition-colors">
                <FaWhatsapp className="w-5 h-5" />
                Contáctanos
              </div>
            </motion.a>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
