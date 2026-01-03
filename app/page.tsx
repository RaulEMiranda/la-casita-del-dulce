// app/page.tsx

import { Beneficios } from "@/components/home/Beneficios";
import { Categorias } from "@/components/home/Categorias";
import { CTAFinal } from "@/components/home/CTAFinal";
import { Hero } from "@/components/home/Hero";
import { ProductosDestacados } from "@/components/home/ProductosDestacados";
import { Promociones } from "@/components/home/Promociones";
import { Testimonios } from "@/components/home/Testimonios";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductosDestacados />
      <Categorias />
      <Beneficios />
      <Promociones />
      <Testimonios />
      <CTAFinal />
    </main>
  );
}
