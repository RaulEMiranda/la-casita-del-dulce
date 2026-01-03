"use client";

import React, { useRef, useState, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  portions?: string;
  ingredients?: string[];
  prepTime?: string;
}

interface FlipBookProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
}

// Hook para detectar si es móvil
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

// Página Base del Libro
const Page = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    number?: number;
    className?: string;
  }
>(({ children, number, className = "" }, ref) => (
  <div
    ref={ref}
    className={`relative bg-white shadow-2xl ${className}`}
    style={{
      boxShadow: "inset 0 0 30px rgba(0,0,0,0.1), 0 0 20px rgba(0,0,0,0.1)",
    }}
  >
    {children}
    {number !== undefined && (
      <div className="absolute bottom-3 md:bottom-5 left-0 right-0 text-center">
        <span className="text-xs md:text-sm text-gray-400 font-serif">
          {number}
        </span>
      </div>
    )}
  </div>
));
Page.displayName = "Page";

// Portada - Cover Page
const CoverPage = React.forwardRef<HTMLDivElement>((props, ref) => (
  <Page ref={ref} className="overflow-hidden">
    <div className="relative h-full w-full">
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1200&q=90"
          alt="Portada"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>

      {/* Contenido de la portada */}
      <div className="relative h-full flex flex-col items-center justify-center p-4 md:p-8 text-white">
        <div className="text-4xl md:text-6xl mb-3 md:mb-6">🍰</div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-1 md:mb-2 text-center font-serif tracking-tight">
          La Casita
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-4 md:mb-6 text-center font-serif italic">
          del Dulce
        </h2>
        <div className="w-24 md:w-32 h-1 bg-linear-to-r from-transparent via-white to-transparent mb-4 md:mb-6"></div>
        <p className="text-base md:text-xl font-semibold tracking-widest mb-1 md:mb-2">
          CATÁLOGO 2025
        </p>
        <p className="text-xs md:text-base opacity-90 text-center max-w-xs md:max-w-sm leading-relaxed px-4">
          Postres Peruanos & Repostería Artesanal
        </p>

        {/* Información adicional */}
        <div className="mt-6 md:mt-8 space-y-2 md:space-y-3 text-center">
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-xl md:text-2xl">✨</span>
            <span className="text-xs md:text-sm font-medium">
              Ingredientes 100% Naturales
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-xl md:text-2xl">👨‍🍳</span>
            <span className="text-xs md:text-sm font-medium">
              Recetas Tradicionales Peruanas
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-xl md:text-2xl">🚚</span>
            <span className="text-xs md:text-sm font-medium">
              Delivery en Lima
            </span>
          </div>
        </div>

        {/* Decoración inferior */}
        <div className="absolute bottom-6 md:bottom-8 left-0 right-0 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
          <div className="w-2 h-2 rounded-full bg-white/80"></div>
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
        </div>
      </div>
    </div>
  </Page>
));
CoverPage.displayName = "CoverPage";

// Página en blanco (contraportada interna)
const BlankPage = React.forwardRef<HTMLDivElement>((props, ref) => (
  <Page ref={ref} className="overflow-hidden">
    <div className="relative h-full w-full bg-linear-to-br from-gray-50 to-gray-100">
      {/* Pattern decorativo sutil */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,.03) 20px, rgba(0,0,0,.03) 40px)",
          }}
        ></div>
      </div>

      {/* Contenido decorativo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="text-5xl md:text-7xl mb-4 md:mb-6 opacity-20">🍰</div>
        <p className="text-lg md:text-2xl font-serif text-gray-400 italic text-center">
          Endulzando Lima
          <br />
          desde el corazón
        </p>
      </div>
    </div>
  </Page>
));
BlankPage.displayName = "BlankPage";

// Página de Producto Individual
const ProductPage = React.forwardRef<
  HTMLDivElement,
  {
    product: Product;
    pageNumber: number;
    onViewDetails: (p: Product) => void;
  }
>(({ product, pageNumber, onViewDetails }, ref) => {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hola! Me interesa: ${product.name} - ${product.price}`
    );
    window.open(`https://wa.me/51999999999?text=${message}`, "_blank");
  };

  return (
    <Page ref={ref} number={pageNumber}>
      <div className="h-full flex flex-col p-4 md:p-10">
        {/* Badge de categoría */}
        <div className="mb-3 md:mb-5">
          <span className="inline-block px-3 md:px-5 py-1 md:py-2 bg-pink-500 text-white text-xs md:text-sm font-semibold rounded-full">
            {product.category}
          </span>
        </div>

        {/* Imagen del producto */}
        <div
          className="relative mb-4 md:mb-6 overflow-hidden rounded-xl md:rounded-2xl shadow-xl group"
          style={{ height: "42%" }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Información del producto */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-4 font-serif leading-tight">
            {product.name}
          </h3>

          <p className="text-xs md:text-base text-gray-600 leading-relaxed mb-3 md:mb-5 line-clamp-3">
            {product.description}
          </p>

          {product.portions && (
            <div className="flex items-center gap-2 md:gap-3 text-xs md:text-base text-gray-500 mb-3 md:mb-5">
              <span className="text-lg md:text-2xl">🍰</span>
              <span className="font-medium">{product.portions}</span>
            </div>
          )}

          {/* Precio y acciones */}
          <div className="mt-auto pt-3 md:pt-5 border-t-2 border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">
                  Precio
                </p>
                <p className="text-2xl md:text-4xl font-bold text-pink-600">
                  {product.price}
                </p>
              </div>

              <div className="flex gap-2 md:gap-3 w-full sm:w-auto">
                <button
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg md:rounded-xl transition-colors duration-300 shadow-lg hover:shadow-xl text-xs md:text-base font-semibold flex-1 sm:flex-initial"
                >
                  <FaWhatsapp className="text-base md:text-xl" />
                  <span>Pedir</span>
                </button>

                <button
                  onClick={() => onViewDetails(product)}
                  className="px-3 md:px-5 py-2 md:py-3 border-2 border-pink-500 text-pink-600 hover:bg-pink-500 hover:text-white rounded-lg md:rounded-xl transition-colors duration-300 text-xs md:text-base font-semibold flex-1 sm:flex-initial"
                >
                  Ver más
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
});
ProductPage.displayName = "ProductPage";

// Contraportada
const BackCoverPage = React.forwardRef<HTMLDivElement>((props, ref) => (
  <Page ref={ref} className="overflow-hidden">
    <div className="relative h-full bg-linear-to-br from-pink-500 via-pink-600 to-pink-700">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.5) 35px, rgba(255,255,255,.5) 70px)",
          }}
        ></div>
      </div>

      <div className="relative h-full flex flex-col items-center justify-center p-6 md:p-10 text-white">
        <div className="text-4xl md:text-6xl mb-4 md:mb-6">🎂</div>

        <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3 text-center font-serif">
          ¡Gracias!
        </h2>
        <p className="text-base md:text-xl mb-6 md:mb-8 opacity-90 text-center">
          Por visitar nuestro catálogo
        </p>

        <div className="w-24 md:w-32 h-1 bg-white/50 mb-6 md:mb-10"></div>

        {/* Información de contacto */}
        <div className="space-y-3 md:space-y-4 text-center mb-6 md:mb-10">
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <FaWhatsapp className="text-lg md:text-2xl" />
            <span className="text-sm md:text-lg font-semibold">
              +51 999 999 999
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-lg md:text-2xl">📍</span>
            <span className="text-sm md:text-lg">Lima, Perú</span>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-lg md:text-2xl">🕐</span>
            <span className="text-sm md:text-lg">Lun-Vie: 9am - 8pm</span>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-lg md:text-2xl">📧</span>
            <span className="text-xs md:text-lg">
              contacto@lacasitadedulce.pe
            </span>
          </div>
        </div>

        <div className="max-w-xs md:max-w-md text-center space-y-3 md:space-y-4 mb-6 md:mb-8">
          <p className="text-sm md:text-base font-medium">
            Especialistas en postres peruanos tradicionales
          </p>
          <p className="text-xs md:text-sm italic opacity-80 leading-relaxed">
            Elaboramos cada producto con ingredientes frescos y naturales,
            siguiendo recetas de familia transmitidas por generaciones.
          </p>
        </div>

        <p className="text-base md:text-lg font-semibold text-center">
          ¡Esperamos endulzar tus momentos especiales!
        </p>

        {/* Redes sociales */}
        <div className="absolute bottom-6 md:bottom-8 flex gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
            <span className="text-lg md:text-xl">📱</span>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
            <span className="text-lg md:text-xl">💬</span>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
            <span className="text-lg md:text-xl">📸</span>
          </div>
        </div>
      </div>
    </div>
  </Page>
));
BackCoverPage.displayName = "BackCoverPage";

// Componente Principal FlipBook
export const FlipBook = ({ products, onViewDetails }: FlipBookProps) => {
  const flipBookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const isMobile = useIsMobile();

  // Dimensiones responsivas
  // Móvil: 1 página a la vez (más ancho)
  // Desktop: 2 páginas (más estrecho cada una para el efecto libro)
  const dimensions = isMobile
    ? { width: 340, height: 500 } // Móvil: 1 página completa
    : { width: 500, height: 700 }; // Desktop: cada página del libro

  const totalPages = products.length + 3; // portada + blanco + productos + contraportada

  const nextPage = () => {
    flipBookRef.current?.pageFlip()?.flipNext();
  };

  const prevPage = () => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  };

  const onPageChange = (e: any) => {
    setCurrentPage(e.data);
  };

  return (
    <div className="relative w-full">
      {/* Book Container */}
      <div className="flex flex-col items-center justify-center py-4 md:py-8 px-4">
        {/* Book Wrapper con sombra realista */}
        <div
          className="relative mb-6 md:mb-8"
          style={{
            filter:
              "drop-shadow(0 10px 30px rgba(0,0,0,0.3)) drop-shadow(0 20px 60px rgba(0,0,0,0.15))",
          }}
        >
          {isMobile !== undefined && (
            <HTMLFlipBook
              ref={flipBookRef}
              width={dimensions.width}
              height={dimensions.height}
              size="fixed"
              minWidth={dimensions.width}
              maxWidth={dimensions.width}
              minHeight={dimensions.height}
              maxHeight={dimensions.height}
              showCover={false}
              mobileScrollSupport={true}
              onFlip={onPageChange}
              className="shadow-2xl"
              style={{}}
              startPage={0}
              drawShadow={true}
              flippingTime={1000}
              usePortrait={isMobile} // true en móvil = 1 página, false en desktop = 2 páginas
              startZIndex={0}
              autoSize={false}
              maxShadowOpacity={0.5}
              showPageCorners={true}
              disableFlipByClick={false}
              clickEventForward={true}
              useMouseEvents={true}
              swipeDistance={50}
            >
              <CoverPage />
              <BlankPage />
              {products.map((product, index) => (
                <ProductPage
                  key={product.id}
                  product={product}
                  pageNumber={index + 1}
                  onViewDetails={onViewDetails}
                />
              ))}
              <BackCoverPage />
            </HTMLFlipBook>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 md:gap-6 bg-white/90 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-full shadow-xl">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="p-2 md:p-3 rounded-full bg-pink-500 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-pink-600 transition-colors duration-300 hover:scale-110 transform"
            aria-label="Página anterior"
          >
            <FiChevronLeft className="text-lg md:text-xl" />
          </button>

          <div className="flex items-center gap-2 text-gray-700 font-semibold min-w-16 md:min-w-20 justify-center">
            <span className="text-sm md:text-base">{currentPage + 1}</span>
            <span className="text-gray-400">/</span>
            <span className="text-sm md:text-base text-gray-500">
              {totalPages}
            </span>
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage >= totalPages - 1}
            className="p-2 md:p-3 rounded-full bg-pink-500 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-pink-600 transition-colors duration-300 hover:scale-110 transform"
            aria-label="Página siguiente"
          >
            <FiChevronRight className="text-lg md:text-xl" />
          </button>
        </div>

        {/* Instructions */}
        <p className="mt-4 md:mt-6 text-center text-xs md:text-sm text-gray-500 px-4">
          <span className="hidden sm:inline">
            🖱️ Click en los bordes de las páginas para avanzar
          </span>
          <span className="sm:hidden">👆 Desliza para cambiar de página</span>
        </p>
      </div>
    </div>
  );
};
