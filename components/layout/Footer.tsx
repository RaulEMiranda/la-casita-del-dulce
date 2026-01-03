// components/layout/Footer.tsx

"use client";

import React from "react";
import Link from "next/link";
import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiHeart,
} from "react-icons/fi";
import { GiCupcake } from "react-icons/gi";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const enlaces = {
    rapidos: [
      { name: "Inicio", href: "/" },
      { name: "Catálogo", href: "/catalogo" },
      { name: "Promociones", href: "/promociones" },
      { name: "Testimonios", href: "/testimonios" },
    ],
    info: [
      { name: "Sobre Nosotras", href: "/nosotras" },
      { name: "Cómo Pedir", href: "/pedidos" },
      { name: "Preguntas Frecuentes", href: "/faq" },
      { name: "Contacto", href: "/contacto" },
    ],
  };

  return (
    <footer className="relative bg-linear-to-b from-surface-alt to-neutral-light overflow-hidden">
      {/* Onda decorativa superior */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            fill="var(--color-background)"
          />
        </svg>
      </div>

      {/* Contenido Principal */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Columna 1: Logo e Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-linear-to-br from-primary to-secondary p-3 rounded-2xl">
                  <GiCupcake className="text-white text-3xl" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-dark">
                  La Casita del Dulce
                </h3>
                <p className="text-sm text-neutral">Endulzando Lima</p>
              </div>
            </div>

            <p className="text-neutral text-sm leading-relaxed">
              Repostería artesanal peruana hecha con amor, ingredientes frescos
              y las mejores recetas tradicionales.
            </p>

            {/* Redes Sociales con hover único */}
            <div className="flex gap-3">
              {[
                {
                  Icon: FiInstagram,
                  href: "https://instagram.com",
                  color: "from-pink-500 to-purple-600",
                },
                {
                  Icon: FiFacebook,
                  href: "https://facebook.com",
                  color: "from-blue-500 to-blue-700",
                },
                {
                  Icon: FiMail,
                  href: "mailto:info@lacasitadeldulce.com",
                  color: "from-red-500 to-orange-600",
                },
              ].map(({ Icon, href, color }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative p-3 rounded-xl bg-white hover-lift shadow-md overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  ></div>
                  <Icon className="relative text-neutral-dark group-hover:text-white transition-colors duration-300 text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 className="text-lg font-bold text-neutral-dark mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-linear-to-b from-primary to-secondary rounded-full"></div>
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              {enlaces.rapidos.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-neutral hover:text-primary transition-all duration-300"
                  >
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
                    <span className="relative group-hover:translate-x-1 inline-block transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Información */}
          <div>
            <h4 className="text-lg font-bold text-neutral-dark mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-linear-to-b from-primary to-secondary rounded-full"></div>
              Información
            </h4>
            <ul className="space-y-3">
              {enlaces.info.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-neutral hover:text-primary transition-all duration-300"
                  >
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
                    <span className="relative group-hover:translate-x-1 inline-block transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="text-lg font-bold text-neutral-dark mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-linear-to-b from-primary to-secondary rounded-full"></div>
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-white group-hover:bg-primary transition-colors shadow-sm">
                  <FiPhone className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-neutral mb-1">Teléfono</p>
                  <a
                    href="tel:+51999999999"
                    className="text-sm font-medium text-neutral-dark hover:text-primary"
                  >
                    +51 999 999 999
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-white group-hover:bg-primary transition-colors shadow-sm">
                  <FiMapPin className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-neutral mb-1">Zona de Entrega</p>
                  <p className="text-sm font-medium text-neutral-dark">
                    Lima Metropolitana
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-white group-hover:bg-primary transition-colors shadow-sm">
                  <FiClock className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-neutral mb-1">Horario</p>
                  <p className="text-sm font-medium text-neutral-dark">
                    Lun-Sáb: 9am - 8pm
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor con decoración */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-light"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="px-4 bg-linear-to-b from-surface-alt to-neutral-light">
              <GiCupcake className="text-3xl text-primary" />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center space-y-2">
          <p className="text-neutral text-sm flex items-center justify-center gap-2 flex-wrap">
            <span>© {currentYear} La Casita del Dulce</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Hecho con <FiHeart className="text-primary animate-pulse" /> en
              Lima, Perú
            </span>
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-neutral">
            <Link
              href="/politicas"
              className="hover:text-primary transition-colors"
            >
              Políticas de Privacidad
            </Link>
            <span>•</span>
            <Link
              href="/terminos"
              className="hover:text-primary transition-colors"
            >
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>

      {/* Decoración de fondo */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
    </footer>
  );
};
