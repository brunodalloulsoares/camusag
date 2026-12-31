import type { Metadata } from "next";
import { Eye, Megaphone, Scale, Sprout, Users } from "lucide-react";
import { getDiretoria } from "@/lib/data";
import { AValidar, ButtonLink, Card, PageHero, Photo, Prose, Section, SectionHeading } from "@/components/ui";
import { DiretoriaBlock } from "@/components/blocks";
import { gestaoAtual } from "@/content/institucional";

export const metadata: Metadata = {
  title: "Conheça o CAMUSAG",
  description: "O que é o Centro Acadêmico de Medicina da UNISA Guarulhos, sua finalidade, princípios, estrutura e diretoria.",
};

const principios = [
  { icone: Users, titulo: "Representatividade", texto: "Atuar em nome de todos os estudantes de Medicina do campus." },
  { icone: Eye, titulo: "Transparência", texto: "Registrar e publicar reuniões, decisões e contas." },
  { icone: Megaphone, titulo: "Diálogo", texto: "Manter canais abertos com estudantes, coordenação e universidade." },
  { icone: Sprout, titulo: "Compromisso social", texto: "Promover ações que aproximem a Medicina da comunidade." },
  { icone: Scale, titulo: "Autonomia", texto: "Decidir de forma independente, conforme o estatuto." },
];

export default async function CamusagPage() {
  const diretoria = await getDiretoria();
  return (
    <>
      <PageHero
        titulo="Conheça o CAMUSAG"
        texto="O Centro Acadêmico de Medicina da Universidade Santo Amaro, campus Guarulhos."
        trilha={[{ titulo: "O CAMUSAG" }]}
      />

      <Section tom="branco">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="mb-5 text-[1.75rem] font-medium leading-tight sm:mb-6 sm:text-3xl text-brand-900">O que é o Centro Acadêmico</h2>
            <Prose>
              <p>
                O centro acadêmico é a entidade de representação dos estudantes de um curso. É por meio dele que os
                alunos se organizam, apresentam suas demandas à instituição e participam das decisões que afetam a vida
                universitária.
              </p>
              <p>
                O CAMUSAG cumpre esse papel para os estudantes de Medicina da UNISA no campus Guarulhos: leva as
                questões dos alunos à coordenação do curso e à universidade, acompanha os encaminhamentos e presta
                contas do que foi feito.
              </p>
              <p>
                Além da representação, o Centro Acadêmico organiza campanhas de saúde, ações sociais, eventos
                acadêmicos e projetos de extensão, e apoia as ligas acadêmicas do curso.
              </p>
            </Prose>
          </div>
          <Photo legenda="Fotografia institucional a adicionar" proporcao="aspect-[4/3] lg:aspect-[4/5]" className="rounded-2xl" />
        </div>
      </Section>

      <Section>
        <SectionHeading sobretitulo="Finalidade" titulo="Para que existimos" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Card>
            <h3 className="text-xl font-medium text-brand-900">Representação estudantil</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Ser a voz organizada dos estudantes diante da coordenação, dos professores e dos demais setores da universidade.
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-medium text-brand-900">Atuação institucional</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Participar de reuniões, encaminhar demandas e acompanhar cada resposta até a sua conclusão.
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-medium text-brand-900">Formação e comunidade</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Promover atividades que complementam a formação médica e geram impacto fora da sala de aula.
            </p>
          </Card>
        </div>
      </Section>

      <Section tom="lavanda">
        <SectionHeading sobretitulo="Princípios e objetivos" titulo="O que orienta a nossa atuação" texto="Texto de referência; os princípios oficiais são os definidos no estatuto do CAMUSAG." />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
          {principios.map(({ icone: Icone, titulo, texto }) => (
            <li key={titulo} className="rounded-xl bg-white p-4 last:col-span-2 sm:p-5 lg:last:col-span-1">
              <Icone className="size-5 text-brand-600" aria-hidden />
              <h3 className="mt-3 text-base font-medium text-brand-900 sm:mt-4 sm:text-lg">{titulo}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted sm:mt-2 sm:text-sm">{texto}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tom="branco">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="mb-4 text-[1.75rem] font-medium leading-tight sm:mb-5 sm:text-3xl text-brand-900">Nossa história</h2>
            <Prose>
              <p>
                <AValidar>Ano de fundação, contexto de criação e primeiras gestões do CAMUSAG</AValidar> serão descritos
                aqui pela diretoria.
              </p>
            </Prose>
            <div className="mt-6">
              <ButtonLink href="/nossa-historia" variante="contorno">Ver a memória das gestões</ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-[1.75rem] font-medium leading-tight sm:mb-5 sm:text-3xl text-brand-900">Estrutura organizacional</h2>
            <Prose>
              <p>
                O Centro Acadêmico é conduzido por uma diretoria eleita pelos estudantes, organizada em cargos com
                responsabilidades definidas. <AValidar>A composição e as atribuições oficiais seguem o estatuto</AValidar>.
              </p>
            </Prose>
            <div className="mt-6">
              <ButtonLink href="/transparencia/documentos" variante="contorno">Consultar o estatuto</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section id="diretoria">
        <SectionHeading
          sobretitulo={`Gestão ${gestaoAtual}`}
          titulo="Conheça a diretoria"
          texto="O CA é feito por alunos e para alunos. Somos a ponte entre a faculdade e a comunidade acadêmica, criando oportunidades, ouvindo demandas e fazendo tudo acontecer de forma mais coletiva e participativa."
        />
        {/* Celular: atalhos para pular direto a cada diretoria */}
        <nav aria-label="Diretorias" className="rail -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 lg:hidden">
          {diretoria.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              className="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-line bg-white px-4 text-sm font-medium text-ink"
            >
              {d.nome}
            </a>
          ))}
        </nav>
        <div className="space-y-5 sm:space-y-6">
          {diretoria.map((d) => (
            <DiretoriaBlock key={d.id} diretoria={d} />
          ))}
        </div>
      </Section>
    </>
  );
}
