"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export interface PontoMapa {
  nome: string;
  endereco: string;
  coordenadas: [number, number];
  destaque?: boolean;
}

export function CampusMap({ pontos, altura = 380 }: { pontos: PontoMapa[]; altura?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapa: import("leaflet").Map | undefined;
    let cancelado = false;

    import("leaflet").then((L) => {
      if (cancelado || !ref.current) return;
      mapa = L.map(ref.current, { scrollWheelZoom: false, dragging: !L.Browser.mobile });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapa);

      for (const p of pontos) {
        const marcador = L.circleMarker(p.coordenadas, {
          radius: p.destaque ? 11 : 9,
          color: "#ffffff",
          weight: 3,
          fillColor: p.destaque ? "#43358f" : "#8a90d2",
          fillOpacity: 1,
        }).addTo(mapa);
        const conteudo = document.createElement("div");
        const titulo = document.createElement("strong");
        titulo.textContent = p.nome;
        const texto = document.createElement("div");
        texto.textContent = p.endereco;
        conteudo.append(titulo, texto);
        marcador.bindPopup(conteudo);
      }

      if (pontos.length === 1) mapa.setView(pontos[0].coordenadas, 15);
      else mapa.fitBounds(L.latLngBounds(pontos.map((p) => p.coordenadas)), { padding: [50, 50] });
    });

    return () => {
      cancelado = true;
      mapa?.remove();
    };
  }, [pontos]);

  return (
    <div
      ref={ref}
      role="application"
      aria-label={`Mapa interativo: ${pontos.map((p) => p.nome).join(" e ")}`}
      className="z-0 w-full overflow-hidden rounded-2xl border border-line bg-brand-50"
      style={{ height: altura }}
    />
  );
}
