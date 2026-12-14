import type { Metadata } from "next";
import RetoActualizacionFiscalLanding from "./reto-landing";

export const metadata: Metadata = {
  title: "Reto de Actualización Fiscal Total 2027 | CEFIN",
  description:
    "Prepárate para los cambios fiscales de 2027 en tres sesiones en vivo y gratuitas con Alfredo Cobos.",
  openGraph: {
    title: "Reto de Actualización Fiscal Total 2027 | CEFIN",
    description:
      "Tres sesiones en vivo para anticiparte a los cambios fiscales rumbo a 2027.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RetoActualizacionFiscalPage() {
  return <RetoActualizacionFiscalLanding />;
}
