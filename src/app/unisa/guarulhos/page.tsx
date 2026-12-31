import type { Metadata } from "next";
import { campi } from "@/content/unisa";
import { CampusPage } from "@/components/CampusPage";

export const metadata: Metadata = { title: "UNISA Guarulhos", description: campi.guarulhos.resumo };

export default function GuarulhosPage() {
  return <CampusPage campus={campi.guarulhos} outro={campi.interlagos} />;
}
