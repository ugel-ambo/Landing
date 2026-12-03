'use client';
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import SectionHeader from "@/components/section-header";

const MapClient = dynamic(() => import("./MapClient"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto max-w-7xl px-4">
      <div className="h-[480px] w-full animate-pulse rounded-2xl bg-muted" />
    </div>
  ),
});

export default function MapsPage() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#eef9fd] to-[#f8fcfe] px-4 py-14 md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#049DD9]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        {/* Encabezado */}
        <SectionHeader
          badgeIcon={<MapPin className="w-3.5 h-3.5 text-[#049DD9]" />}
          badgeText="Sede Institucional"
          title="Encuéntranos"
          titleHighlight="en Ambo"
          description="Visita nuestra sede en Ayancocha, Ambo, o comunícate con nosotros para recibir orientación."
        />

        <MapClient />
      </div>
    </section>
  );
}

