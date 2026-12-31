const longa = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" });
const curta = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" });
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatarData = (iso: string | null) => (iso ? longa.format(new Date(iso)) : "Data a definir");

export function diaEMes(iso: string) {
  const [dia, mes] = curta.format(new Date(iso)).replace(".", "").split(" de ");
  return { dia, mes };
}

export const formatarMoeda = (valor: number | null) => (valor === null ? "A informar" : moeda.format(valor));
