import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

// A logo oficial NÃO é redesenhada, recortada nem recolorida: o arquivo em
// public/brand/ é uma cópia idêntica do original em assets/.
const candidatos = ["logo.svg", "logo.png", "logo.webp", "logo.jpg"];

function arquivoDaLogo() {
  const dir = path.join(process.cwd(), "public", "brand");
  return candidatos.find((nome) => fs.existsSync(path.join(dir, nome))) ?? null;
}

/**
 * `sobreEscuro`: a logo tem fundo branco, então em áreas roxas ela é
 * apresentada dentro de uma placa branca, inteira e sem alteração.
 */
export function Logo({
  tamanho = 56,
  sobreEscuro = false,
  prioridade = false,
  fluido = false,
}: {
  tamanho?: number;
  sobreEscuro?: boolean;
  prioridade?: boolean;
  /** Ocupa a largura do contêiner (até `tamanho`), em vez de um tamanho fixo. */
  fluido?: boolean;
}) {
  const arquivo = arquivoDaLogo();
  if (!arquivo) {
    return (
      <span
        role="img"
        aria-label="Espaço reservado para a logo oficial do CAMUSAG"
        className="flex shrink-0 items-center justify-center rounded-full border border-dashed border-brand-400 bg-white text-center text-[9px] font-medium leading-tight text-brand-600"
        style={{ width: tamanho, height: tamanho }}
      >
        logo
        <br />
        oficial
      </span>
    );
  }
  const imagem = (
    <Image
      src={`/brand/${arquivo}`}
      alt="Logo do CAMUSAG – Centro Acadêmico de Medicina, Universidade Santo Amaro Guarulhos"
      width={tamanho}
      height={tamanho}
      sizes={`${tamanho}px`}
      className={fluido ? "h-auto w-full object-contain" : "shrink-0 object-contain"}
      style={fluido ? { maxWidth: tamanho } : { width: tamanho, height: tamanho }}
      priority={prioridade}
    />
  );
  if (!sobreEscuro) return imagem;
  return <span className="inline-flex shrink-0 rounded-2xl bg-white p-2">{imagem}</span>;
}
