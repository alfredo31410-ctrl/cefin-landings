import type { Metadata } from "next";
import Link from "next/link";
import { campaign } from "../config";
import { CampaignTracking } from "../tracking";

export const metadata: Metadata = {
  title: "Completa tu registro | CEFIN",
  description: "Tu registro está al 80%. Entra al grupo oficial de WhatsApp para recibir el acceso y los avisos de la clase.",
  robots: { index: false, follow: false },
};

export default function GraciasRmfPage() {
  return <main className="min-h-screen overflow-x-hidden bg-[#061d2a] px-5 py-8 text-white sm:px-8 sm:py-12">
    <CampaignTracking thanks />
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl gap-10 lg:grid-cols-[1fr_.7fr] lg:items-center">
      <section>
        <Link href="/landings/resolucion-miscelanea-fiscal" className="text-2xl font-black tracking-[-.06em] text-white">CEFIN</Link>
        <p className="mt-10 inline-flex rounded-full border border-[#79dfca]/40 bg-[#79dfca]/10 px-4 py-2 text-[11px] font-black tracking-[.14em] text-[#8ce5d3]">REGISTRO AL 80%</p>
        <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[.94] tracking-[-.06em] sm:text-7xl">¡Tu registro está al 80%!</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">Para completarlo al 100%, entra al grupo oficial de WhatsApp. Ahí recibirás el acceso a la clase y todos los avisos importantes.</p>
        <div className="mt-9 max-w-2xl rounded-3xl border border-white/12 bg-white/[.06] p-6 shadow-2xl sm:p-8">
          <p className="text-xs font-black tracking-[.15em] text-[#8ce5d3]">COMPLETA EL 20% RESTANTE</p>
          <div className="mt-5" role="progressbar" aria-label="Progreso del registro" aria-valuemin={0} aria-valuemax={100} aria-valuenow={80}>
            <div className="mb-2 flex justify-between text-xs font-black tracking-[.12em] text-white/65"><span>PROGRESO DEL REGISTRO</span><span className="text-[#8ce5d3]">80%</span></div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[80%] rounded-full bg-[#79dfca]" /></div>
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-[-.04em]">Entra al grupo de WhatsApp</h2>
          <p className="mt-4 leading-relaxed text-white/70">El grupo oficial estará disponible próximamente. Ahí recibirás recordatorios, avisos y el enlace para ingresar a la clase.</p>
          <button type="button" disabled aria-disabled="true" title="El enlace oficial de WhatsApp está pendiente" className="mt-7 flex min-h-14 w-full cursor-not-allowed items-center justify-center rounded-2xl bg-white/15 px-6 text-sm font-black tracking-[.04em] text-white/45">GRUPO DE WHATSAPP PRÓXIMAMENTE</button>
          <p className="mt-3 text-center text-xs text-white/45">Activaremos este botón en cuanto recibamos el enlace oficial.</p>
        </div>
        <div className="mt-7 rounded-2xl border border-white/10 bg-white/[.04] px-5 py-4 text-sm leading-relaxed text-white/65"><b className="text-white">Clase gratuita:</b> {campaign.date} · {campaign.time} · En línea y en vivo · Imparte: {campaign.instructor}</div>
      </section>
      <aside className="relative mx-auto w-full max-w-md self-end overflow-hidden rounded-t-[2rem] border border-white/15 bg-gradient-to-b from-[#176a6c] to-[#061d2a] px-6 pt-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- Debe evitar assetPrefix externo en producción. */}
        <img src="https://cefin-landings-z9uk.vercel.app/alfredo-rmf.png" alt="Mtro. Alfredo Cobos" width={500} height={626} className="h-auto w-full object-contain object-bottom" />
      </aside>
    </div>
  </main>;
}
