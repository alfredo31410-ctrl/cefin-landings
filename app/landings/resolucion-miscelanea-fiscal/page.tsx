import type { Metadata } from "next";
import { campaign } from "./config";
import { RmfLanding } from "./landing";

export const metadata: Metadata = {
  title: `${campaign.title} | Clase gratuita CEFIN`,
  description: campaign.description,
  openGraph: { title: campaign.title, description: campaign.description, type: "website" },
};

export default function ResolucionMiscelaneaFiscalPage() {
  return <RmfLanding />;
}
