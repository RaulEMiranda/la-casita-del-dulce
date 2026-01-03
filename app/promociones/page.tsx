// app/promociones/page.tsx
import CalendarioTemporada from "@/components/promocion/CalendarioTemporada";
import CombosEspeciales from "@/components/promocion/CombosEspeciales";
import DescuentosVolumen from "@/components/promocion/DescuentosVolumen";
import HeroPromocion from "@/components/promocion/HeroPromocion";
import PromocionDelMes from "@/components/promocion/PromocionDelMes";
import React from "react";

export default function PromocionesPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroPromocion />
      <PromocionDelMes />
      <CombosEspeciales />
      <DescuentosVolumen />
      <CalendarioTemporada />
      {/* <Newsletter />
      <CTAFinal /> */}
    </div>
  );
}
