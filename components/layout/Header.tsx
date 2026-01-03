// componentes/layout/Header.tsx

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiShoppingBag,
  FiPhone,
  FiInstagram,
  FiFacebook,
} from "react-icons/fi";
import { GiCupcake } from "react-icons/gi";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Inicio", href: "/" },
    { name: "Catálogo", href: "/catalogo" },
    { name: "Promociones", href: "/promociones" },
    { name: "Contacto", href: "/contacto" },
    { name: "Faq", href: "/faq" },
  ];

  return (
    <>
      {/* Header Principal */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass-effect shadow-lg py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Creativo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
                <div className="relative bg-linear-to-br from-primary to-secondary p-3 rounded-2xl transform group-hover:rotate-12 transition-transform duration-300">
                  <GiCupcake className="text-white text-2xl" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold gradient-text">
                  La Casita del Dulce
                </h1>
                <p className="text-xs text-neutral">Endulzando Lima con amor</p>
              </div>
            </Link>

            {/* Menú Desktop */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="relative px-4 py-2 text-neutral-dark font-medium group overflow-hidden rounded-lg"
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {item.name}
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              ))}
            </nav>

            {/* Acciones Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-primary-light/20 transition-colors text-primary"
              >
                <FiInstagram className="text-xl" />
              </a>
              <a
                href="tel:+51999999999"
                className="p-2 rounded-full hover:bg-accent/30 transition-colors text-secondary"
              >
                <FiPhone className="text-xl" />
              </a>
              <Link
                href="/catalogo"
                className="flex items-center gap-2 bg-linear-to-r from-primary to-secondary text-white px-6 py-2.5 rounded-full font-semibold hover-lift shadow-md"
              >
                <FiShoppingBag />
                <span>Ver Catálogo</span>
              </Link>
            </div>

            {/* Botón Menú Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative w-10 h-10 rounded-full bg-linear-to-br from-primary to-secondary text-white flex items-center justify-center hover-lift shadow-md"
            >
              {isOpen ? (
                <FiX className="text-xl" />
              ) : (
                <FiMenu className="text-xl" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menú Mobile (Fullscreen con animación única) */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Overlay con blur */}
        <div
          className="absolute inset-0 backdrop-blur-md bg-background/95"
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Contenido del menú */}
        <div className="relative h-full flex flex-col items-center justify-center p-8">
          {/* Decoración de fondo */}
          <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float animation-delay-500"></div>

          {/* Items del menú con animación escalonada */}
          <nav className="relative flex flex-col items-center gap-6 mb-12">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-3xl font-bold text-neutral-dark hover:text-primary transition-all duration-300 transform hover:scale-110 ${
                  isOpen ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Redes sociales */}
          <div
            className={`flex gap-6 mb-8 ${
              isOpen ? "animate-fade-in-up animation-delay-500" : ""
            }`}
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-linear-to-br from-pink-500 to-purple-600 text-white hover-lift shadow-lg"
            >
              <FiInstagram className="text-2xl" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-linear-to-br from-blue-500 to-blue-700 text-white hover-lift shadow-lg"
            >
              <FiFacebook className="text-2xl" />
            </a>
            <a
              href="tel:+51999999999"
              className="p-4 rounded-full bg-linear-to-br from-secondary to-accent-dark text-white hover-lift shadow-lg"
            >
              <FiPhone className="text-2xl" />
            </a>
          </div>

          {/* CTA Button */}
          <Link
            href="/catalogo"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 bg-linear-to-r from-primary to-secondary text-white px-8 py-4 rounded-full font-bold text-lg hover-lift shadow-xl ${
              isOpen ? "animate-fade-in-up animation-delay-600" : ""
            }`}
          >
            <FiShoppingBag className="text-xl" />
            <span>Ver Catálogo</span>
          </Link>
        </div>
      </div>
    </>
  );
};
