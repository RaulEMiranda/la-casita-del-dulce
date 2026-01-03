"use client";

import React from "react";
import {
  FiBook,
  FiHeart,
  FiStar,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { Container } from "../ui/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const carouselImages = [
  {
    url: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1920&q=80",
    alt: "Deliciosos postres artesanales",
    title: "Postres Artesanales",
  },
  {
    url: "https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=1920&q=80",
    alt: "Tortas decoradas con amor",
    title: "Tortas Especiales",
  },
  {
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80",
    alt: "Cupcakes y dulces peruanos",
    title: "Dulces Tradicionales",
  },
  {
    url: "https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=1920&q=80",
    alt: "Panadería fresca del día",
    title: "Panadería Fresca",
  },
  {
    url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1920&q=80",
    alt: "Repostería fina y elegante",
    title: "Repostería Fina",
  },
];

export const CatalogoHero = () => {
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(
    null
  );
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section className="relative min-h-150 sm:min-h-175 lg:min-h-200 flex items-center overflow-hidden">
      {/* Swiper Carousel Background */}
      <div className="absolute inset-0">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          speed={1500}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full h-full"
        >
          {carouselImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent"></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"></div>

                {/* Image Title Indicator */}
                <div className="absolute bottom-8 right-8 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
                  <span className="text-white text-sm font-medium">
                    {image.title}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button
          onClick={() => swiperInstance?.slidePrev()}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 group"
          aria-label="Anterior imagen"
        >
          <FiChevronLeft className="text-2xl group-hover:-translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={() => swiperInstance?.slideNext()}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 group"
          aria-label="Siguiente imagen"
        >
          <FiChevronRight className="text-2xl group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Custom Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => swiperInstance?.slideToLoop(index)}
              className={`h-2 rounded-full transition-all hover:scale-125 ${
                activeIndex === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 sm:right-20 w-40 h-40 sm:w-64 sm:h-64 bg-primary opacity-20 rounded-full blur-3xl animate-float"></div>
      <div
        className="absolute bottom-20 left-10 sm:left-20 w-48 h-48 sm:w-72 sm:h-72 bg-secondary opacity-20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "500ms" }}
      ></div>

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6 animate-fade-in">
            <FiStar className="text-accent text-lg" />
            <span className="text-white text-sm font-semibold">
              Más de 500 clientes felices
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Nuestro Catálogo
            <span className="block text-accent mt-2">de Delicias</span>
          </h1>

          {/* Description */}
          <p
            className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            Descubre nuestra exquisita selección de postres peruanos
            tradicionales y repostería artesanal. Cada producto elaborado con
            amor, ingredientes frescos y las mejores recetas de familia.
          </p>

          {/* Features Grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            <div className="flex items-center gap-3 text-white">
              <div className="shrink-0 w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary/30">
                <FiBook className="text-xl text-accent" />
              </div>
              <div>
                <p className="font-semibold">12+ Productos</p>
                <p className="text-sm text-white/70">Variedad única</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div className="shrink-0 w-12 h-12 bg-secondary/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-secondary/30">
                <FiHeart className="text-xl text-accent" />
              </div>
              <div>
                <p className="font-semibold">100% Natural</p>
                <p className="text-sm text-white/70">Ingredientes frescos</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div className="shrink-0 w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent/30">
                <FiStar className="text-xl text-accent" />
              </div>
              <div>
                <p className="font-semibold">Recetas de Familia</p>
                <p className="text-sm text-white/70">Tradición peruana</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <button
              onClick={() => {
                const catalogSection =
                  document.getElementById("catalogo-flipbook");
                catalogSection?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all hover:shadow-2xl hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
            >
              <FiBook />
              Ver Catálogo Interactivo
            </button>

            <a
              href="https://wa.me/51999999999?text=Hola!%20Me%20gustaría%20hacer%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
