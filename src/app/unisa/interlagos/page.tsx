import type { Metadata } from "next";
import { campi } from "@/content/unisa";
import { CampusPage } from "@/components/CampusPage";

export const metadata: Metadata = { title: "UNISA Interlagos", description: campi.interlagos.resumo };

export default function InterlagosPage() {
  return <CampusPage campus={campi.interlagos} outro={campi.guarulhos} />;
}
