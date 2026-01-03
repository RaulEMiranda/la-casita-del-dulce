"use client";

import React from "react";
import {
  FiClock,
  FiTruck,
  FiHeart,
  FiShield,
  FiStar,
  FiCheckCircle,
  FiMessageCircle,
  FiGift,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Container } from "../ui/Container";

export const FeaturesSection = () => {
  const benefits = [
    {
      icon: FiHeart,
      title: "Ingredientes Naturales",
      description:
        "Usamos solo ingredientes frescos y de primera calidad. Sin conservantes ni aditivos artificiales.",
      color: "primary",
    },
    {
      icon: FiStar,
      title: "Recetas Tradicionales",
      description:
        "Seguimos recetas familiares peruanas auténticas, pasadas de generación en generación.",
      color: "secondary",
    },
    {
      icon: FiTruck,
      title: "Entrega a Domicilio",
      description:
        "Llevamos tus dulces favoritos directamente a tu puerta en toda Lima Metropolitana.",
      color: "accent",
    },
    {
      icon: FiShield,
      title: "Garantía de Frescura",
      description:
        "Todos nuestros productos son elaborados el mismo día de entrega para garantizar frescura.",
      color: "success",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Explora el Catálogo",
      description:
        "Navega por nuestro catálogo interactivo y descubre todos nuestros productos",
      icon: FiMessageCircle,
    },
    {
      step: "02",
      title: "Elige tu Favorito",
      description:
        "Selecciona el producto que más te guste y revisa sus detalles",
      icon: FiCheckCircle,
    },
    {
      step: "03",
      title: "Contacta por WhatsApp",
      description:
        "Haz clic en el botón de WhatsApp para hacer tu pedido personalizado",
      icon: FaWhatsapp,
    },
    {
      step: "04",
      title: "Recibe tu Pedido",
      description:
        "Coordina la entrega y disfruta de tus dulces frescos y deliciosos",
      icon: FiGift,
    },
  ];

  const guarantees = [
    { icon: FiClock, text: "Productos frescos del día" },
    { icon: FiShield, text: "Higiene y seguridad certificada" },
    { icon: FiHeart, text: "Elaboración artesanal" },
    { icon: FiStar, text: "Satisfacción garantizada" },
  ];

  return (
    <div className="bg-linear-to-b from-background via-surface-alt to-background">
      {/* Process Section */}
      <section className="py-16 sm:py-20 bg-linear-to-br from-primary/5 to-secondary/5">
        <Container>
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <span className="text-secondary font-semibold text-sm sm:text-base mb-3 block">
              ¿Cómo funciona?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
              Proceso de Pedido Simple
            </h2>
            <p className="text-neutral max-w-2xl mx-auto">
              En solo 4 pasos puedes tener tus postres favoritos en casa
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
            {/* Connecting Line - Hidden on mobile */}
            <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-linear-to-r from-primary via-secondary to-accent opacity-20"></div>

            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`relative bg-surface rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up animation-delay-${
                    index * 100
                  }`}
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-linear-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">
                      {item.step}
                    </span>
                  </div>

                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-linear-to-br from-accent-light to-accent rounded-2xl flex items-center justify-center mb-4 sm:mb-6 ml-auto">
                    <Icon className="text-2xl sm:text-3xl text-neutral-dark" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-neutral-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Guarantees Section */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="bg-linear-to-br from-surface to-surface-alt rounded-3xl p-8 sm:p-12 lg:p-16 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              {/* Left Side - Image */}
              <div className="relative animate-fade-in-left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80"
                    alt="Proceso de elaboración"
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xl sm:text-2xl font-bold">
                      Elaboración Artesanal
                    </p>
                    <p className="text-sm sm:text-base opacity-90">
                      Con amor y dedicación
                    </p>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl p-4 sm:p-6 shadow-xl animate-float">
                  <p className="text-3xl sm:text-4xl font-bold">500+</p>
                  <p className="text-xs sm:text-sm">Clientes Felices</p>
                </div>
              </div>

              {/* Right Side - Content */}
              <div className="animate-fade-in-right">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
                  Calidad que Puedes Confiar
                </h2>
                <p className="text-neutral mb-8 leading-relaxed">
                  Nos comprometemos a ofrecerte los mejores productos,
                  elaborados con ingredientes de primera calidad y siguiendo
                  estrictos estándares de higiene.
                </p>

                <div className="space-y-4 mb-8">
                  {guarantees.map((guarantee, index) => {
                    const Icon = guarantee.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all"
                      >
                        <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon className="text-xl text-primary" />
                        </div>
                        <p className="font-semibold text-neutral-dark">
                          {guarantee.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <a
                  href="https://wa.me/51999999999?text=Hola!%20Quiero%20hacer%20una%20consulta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-2xl font-bold hover:bg-[#20ba5a] transition-all hover-lift shadow-lg"
                >
                  <FaWhatsapp className="text-2xl" />
                  Hacer un Pedido Ahora
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
