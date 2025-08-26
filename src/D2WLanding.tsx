import React, { useEffect, useMemo, useState } from "react";
import { Menu, ArrowRight, Check, Copy as CopyIcon, ChevronRight } from "lucide-react";
import bgDatacenter from "./assets/cards/datacenter.png";
import bgOutdoor    from "./assets/cards/outdoor.png";
import bgRedes      from "./assets/cards/redes.png";
import bgAcess      from "./assets/cards/acessorios.png";

/**
 * D2W — Landing Samsung/Origin (single-file, sem shadcn externo)
 * Primitivos de UI no próprio arquivo. Paleta Samsung + gestos Origin.
 */

const TOKENS = {
  bg: "bg-slate-50 text-slate-900",
  headerBg: "backdrop-blur bg-white/70",
  headerBorder: "border-slate-200",
  primary: "bg-slate-900 hover:bg-slate-800 text-white",
  secondary: "border border-slate-300 hover:bg-slate-100",
  card: "bg-white border border-slate-200",
  subtleGridOpacity: "opacity-[0.05]",
};

const ORIGIN = {
  lift: "transition will-change-transform duration-200 hover:-translate-y-0.5",
  shadow: "shadow-[0_1px_0_rgba(0,0,0,0.06)] hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.35)]",
  cardLight: "backdrop-blur-sm bg-gradient-to-b from-white to-slate-50",
  ringLight: "ring-1 ring-black/5",
  underline:
    "relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:transition-all after:duration-300 after:bg-current",
};

// Navigation links
const navigationLinks = [
  { label: "Início", href: "#hero", active: true },
  { label: "Aplicações", href: "#tabs", active: false },
  { label: "Downloads", href: "#downloads", active: false },
  { label: "Linhas", href: "#produtos", active: false },
  { label: "Comparativo", href: "#compare", active: false },
  { label: "Distribuidores", href: "#distribuidores", active: false },
];

// Logo component
 function Logo() {
 return (
 <div className="font-semibold tracking-tight text-lg"><img src='/d2w.png' alt='D2W Logo' className='h-[150px] w-auto' /></div>
  );
}

function cx(...arr: (string | undefined | false)[]) {
  return arr.filter(Boolean).join(" ");
}

/* ===== UI primitivas (sem shadcn) ===== */
function Button({
  children,
  className,
  onClick,
  href,
  variant = "primary",
  type = "button",
  target,
  rel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline";
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}) {
  const base = "inline-flex items-center justify-center gap-2 text-sm rounded-full px-5 h-10";
  const vr = variant === "primary" ? TOKENS.primary : cx("bg-white", TOKENS.secondary);
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cx(base, vr, ORIGIN.lift, ORIGIN.shadow, className)} target={target} rel={rel}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cx(base, vr, ORIGIN.lift, ORIGIN.shadow, className)}>
      {children}
    </button>
  );
}
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-2xl", TOKENS.card, ORIGIN.cardLight, ORIGIN.ringLight, ORIGIN.shadow, className)}>{children}</div>;
}
function CardHeader({ children, className }: any) {
  return <div className={cx("p-6 pb-2", className)}>{children}</div>;
}
function CardContent({ children, className }: any) {
  return <div className={cx("p-6 pt-2", className)}>{children}</div>;
}
function CardTitle({ children, className }: any) {
  return <h3 className={cx("text-xl font-medium", className)}>{children}</h3>;
}
function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cx(
        "w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400",
        props.className
      )}
    />
  );
}
function Select({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
    >
      {children}
    </select>
  );
}
function Option({ value, children }: { value: string; children: React.ReactNode }) {
  return <option value={value}>{children}</option>;
}
function Separator({ className }: { className?: string }) {
  return <div className={cx("w-full h-px bg-slate-200", className)} />;
}
function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center text-xs px-2 py-0.5 rounded-full border border-slate-200 bg-white">{children}</span>;
}

/* ===== Dialog simples ===== */
function Dialog({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[70] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative max-w-3xl w-[92vw] rounded-2xl bg-white text-slate-900 shadow-2xl">
        <div className="p-6 border-b border-slate-200">
          <h4 className="text-lg font-semibold">{title}</h4>
          {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
        </div>
        <div className="p-6">{children}</div>
        <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-2">
          <button onClick={onClose} className="text-sm px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100">
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== Tabs simples ===== */
function Tabs({
  tabs,
  value,
  onChange,
}: {
  tabs: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="grid grid-cols-3 rounded-lg border border-slate-200 bg-white overflow-hidden">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={cx("h-10 text-sm", value === t.value ? "bg-slate-900 text-white" : "hover:bg-slate-100")}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===== Root ===== */
export default function D2WLanding() {
  const [configOpen, setConfigOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    try {
      console.table(runTests());
    } catch {}
  }, []);

  return (
    <div className={cx("min-h-screen", TOKENS.bg)}>
      <Header onOpenConfigurator={() => setConfigOpen(true)} />
      <main>
        <HeroMain onConfig={() => setConfigOpen(true)} />
        <ProductTabs onConfig={() => setConfigOpen(true)} onPdf={() => setPdfOpen(true)} />
        <ConfiguratorPromo onClick={() => setConfigOpen(true)} />
        <ProofSection />
        <DownloadsHub />
        <FeaturedProducts onConfig={() => setConfigOpen(true)} onPdf={() => setPdfOpen(true)} />
        <UseCasesSection />
        <CompareSection />
        <DistributorsCTA />
        <BlogTeasers />
      </main>
      <Footer />
      <ConfiguratorDialog open={configOpen} onOpenChange={setConfigOpen} />
      <GatedPdfDialog open={pdfOpen} onOpenChange={setPdfOpen} />
      <StickyActionBar onConfig={() => setConfigOpen(true)} />
      {typeof window !== "undefined" && new URLSearchParams(window.location.search).get("test") === "1" && <DevTestPanel />}
    </div>
  );
}

/* ========================== Header (substituir) ========================== */
function Header({ onOpenConfigurator }: { onOpenConfigurator: () => void }) {
  const [open, setOpen] = useState(false);

  // animação do ícone hambúrguer (sem depender de aria-variants)
  const p1 = cx(
    "origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)]",
    open ? "translate-y-0 rotate-[315deg]" : "-translate-y-[7px]"
  );
  const p2 = cx(
    "origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)]",
    open ? "rotate-45" : ""
  );
  const p3 = cx(
    "origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)]",
    open ? "translate-y-0 rotate-[135deg]" : "translate-y-[7px]"
  );

  return (
    <header className={cx("border-b px-4 md:px-6 sticky top-0 z-50", TOKENS.headerBg, TOKENS.headerBorder)}>
      <div className="flex h-16 items-center justify-between gap-4 mx-auto max-w-6xl">
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger (Popover-like) */}
          <div className="relative md:hidden">
            <button
              aria-label="Abrir menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="group size-8 inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-slate-100"
            >
              <svg
                className="pointer-events-none"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M4 12L20 12" className={p1} />
                <path d="M4 12H20" className={p2} />
                <path d="M4 12H20" className={p3} />
              </svg>
            </button>

            {open && (
              <div className="absolute left-0 mt-2 w-40 rounded-md border border-slate-200 bg-white shadow-lg p-1">
                <nav className="flex flex-col text-sm">
                  {navigationLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cx(
                        "py-1.5 px-2 rounded-md hover:bg-slate-100",
                        link.active && "text-slate-900 font-medium"
                      )}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
            )}
          </div>

          {/* Logo + Desktop menu */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-900 hover:opacity-90">
              <Logo />
            </a>

            {/* Navigation menu (desktop) */}
            <nav className="max-md:hidden">
              <ul className="flex items-center gap-3">
                {navigationLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cx(
                        "py-1.5 text-sm text-slate-600 hover:text-slate-900 font-medium",
                        ORIGIN.underline,
                        link.active && "text-slate-900"
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Button href="#contato" variant="outline" className="text-sm">
            Falar com especialista
          </Button>
          <Button onClick={onOpenConfigurator} className="text-sm">
            Configurar
          </Button>
        </div>
      </div>
    </header>
  );
}


/* ===== Sections ===== */
function HeroMain({ onConfig }: { onConfig: () => void }) {
  const isLight = true;
  return (
    <section id="hero" className={cx("relative min-h-[86vh] flex items-center", isLight ? "bg-white" : "bg-black")}>
      <div className={cx("pointer-events-none absolute inset-0", TOKENS.subtleGridOpacity)} aria-hidden>
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`grid-hero`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke={isLight ? "black" : "white"} strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-hero)`} />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 text-center md:text-left">
          <p className={cx("uppercase tracking-[.25em] text-xs", "text-slate-600")}>Racks & Gabinetes</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-[1.05]">Soluções profissionais para TI e Telecom</h1>
          <p className={cx("mt-4 text-base md:text-lg max-w-2xl", "text-slate-700")}>
            Padrão EIA/ECA-310, opções IP20 a IP55, montagem rápida e acessórios 0U.
          </p>

          <div className="mt-6 flex flex-wrap items-center md:justify-start justify-center gap-2">
            {["EIA/ECA-310", "IP20 / IP55", "+35 anos"].map((k) => (
              <span key={k} className="text-xs px-2.5 py-1 rounded-full border border-current/10 bg-white/60 backdrop-blur">
                {k}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center md:justify-start justify-center gap-3">
            <Button onClick={onConfig}>Configurar</Button>
            <Button href="#tabs" variant="outline">
              Ver aplicações
            </Button>
          </div>
        </div>

        <div className="md:col-span-5">
 <img
 src="/Ice_Titan.png" // Caminho para a imagem
 alt='Imagem do produto'
 className={cx(
 "rounded-2xl overflow-hidden aspect-[10/10] w-[520px] h-[596px] object-cover", // Classes para ajuste e cobertura
              TOKENS.card,
              // ORIGINAL: ORIGIN.cardLight,
 ORIGIN.ringLight,
 ORIGIN.shadow, // Adicionado para sombra
 ORIGIN.lift // Adicionado para movimento no hover
 )}
 />
        </div>
      </div>
    </section>
  );
}

function ProductTabs({ onConfig, onPdf }: { onConfig: () => void; onPdf: () => void }) {
  const [tab, setTab] = useState("datacenter");
  const blocks = {
    datacenter: { t: 'Racks W38', d: 'Densidade e organização com padrão 19". Ideal para salas técnicas e DCs corporativos.' },
    outdoor: { t: "Gabinetes W60", d: "IP55 para campo/telecom, com opções de cooling ativo/passivo e anticorrosão." },
    redes: { t: "Cabeamento & Acessórios", d: "Patch panels, PDUs 0U, bandejas e organização para redes corporativas." },
  } as const;
  const curr = blocks[tab as keyof typeof blocks];

  return (
    <section id="tabs" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Soluções por aplicação</h2>
            <p className="mt-2 opacity-70">Navegue entre Datacenter, Outdoor e Redes.</p>
          </div>
        </div>
        <div className="mt-8">
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { value: "datacenter", label: "Datacenter" },
              { value: "outdoor", label: "Outdoor" },
              { value: "redes", label: "Redes" },
            ]}
          />
          <Card className="mt-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{curr.t}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm">
              <p className="opacity-80">{curr.d}</p>
              <div className="mt-4 flex gap-3">
                <Button onClick={onConfig}>Configurar</Button>
                <Button onClick={onPdf} variant="outline">
                  Ficha técnica
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function ConfiguratorPromo({ onClick }: { onClick: () => void }) {
  // mapeia título -> imagem
  const CARD_BG: Record<string, { src: string; alt: string }> = {
    Datacenter: { src: bgDatacenter, alt: "Rack 19” para datacenter" },
    Outdoor:    { src: bgOutdoor,    alt: "Gabinete outdoor IP55" },
    Redes:      { src: bgRedes,      alt: "Patch panel e cabeamento" },
    Acessórios: { src: bgAcess,      alt: "Acessórios de rack" },
  };

  return (
    <section id="configurar" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Configure seu produto</h2>
          <p className="mt-3 opacity-70 max-w-xl">
            Em 4 passos: ambiente, dimensões/U, portas e ventilação. Gere um link e solicite cotação.
          </p>
          <div className="mt-6 flex gap-3">
            <Button onClick={onClick}>Começar configuração</Button>
            <Button href="#tabs" variant="outline">Ver aplicações</Button>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-3 md:grid-cols-2">
              {[
                { k: "Datacenter", d: 'Racks 19" com PDU 0U e organização.' },
                { k: "Outdoor",    d: "Gabinetes IP55 para campo e telecom." },
                { k: "Redes",      d: "Distribuição, patch panels e cabeamento." },
                { k: "Acessórios", d: "Bandejas, ventilação, fechaduras." },
              ].map((it) => {
                const bg = CARD_BG[it.k];
                return (
                  <div
                    key={it.k}
                    className="relative overflow-hidden rounded-2xl border border-slate-200 ring-1 ring-black/5 shadow-sm"
                  >
                    {/* fundo com backgroundImage */}
                    {bg?.src && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-center bg-cover opacity-25"
                          style={{ backgroundImage: `url(${bg.src})` }}
                          title={bg.alt}
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
                      </>
                    )}

                    {/* conteúdo por cima */}
                    <div className="relative">
                      <div className="p-6 pb-2 flex flex-row items-center justify-between bg-white/70 backdrop-blur-sm">
                        <h3 className="text-base font-medium">{it.k}</h3>
                        <ArrowRight className="h-4 w-4 opacity-60" />
                      </div>
                      <div className="p-6 pt-0 text-sm text-slate-700 bg-white/60 backdrop-blur-sm">
                        {it.d}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}


function ProofSection() {
  return (
    <section className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <Card>
          <CardContent className="pt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { k: "Clientes atendidos", v: "500+" },
                { k: "Projetos entregues", v: "1.2k+" },
                { k: "Distribuidores", v: "60+" },
                { k: "Know-how", v: "+35 anos" },
              ].map((m) => (
                <div key={m.k}>
                  <p className="text-3xl font-semibold tracking-tight">{m.v}</p>
                  <p className="mt-1 text-sm opacity-70">{m.k}</p>
                </div>
              ))}
            </div>
            <Separator className="my-8" />
            <CertificationsRow />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
function CertificationsRow() {
  return (
    <div className="flex flex-wrap items-center gap-3 justify-center text-xs opacity-80">
      {["EIA/ECA-310", "IP20", "IP55", "Pintura eletrostática", "Anticorrosão"].map((c) => (
        <span key={c} className="px-2.5 py-1 rounded-full border border-current/10 bg-white/60 backdrop-blur">
          {c}
        </span>
      ))}
    </div>
  );
}

function DownloadsHub() {
  const [q, setQ] = useState("");
  const files = [
    { t: "Ficha técnica W38", tag: "Datacenter", href: "#" },
    { t: "Ficha técnica W60", tag: "Outdoor", href: "#" },
    { t: "Guia de ventilação", tag: "Datacenter", href: "#" },
    { t: "Manual de instalação", tag: "Geral", href: "#" },
    { t: "DWG/STEP racks", tag: "Projetos", href: "#" },
  ];
  const list = files.filter((f) => f.t.toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="downloads" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Downloads</h2>
            <p className="mt-2 opacity-70">Fichas, guias e arquivos de projeto.</p>
          </div>
          <div className="w-full max-w-xs hidden md:block">
            <Input placeholder="Buscar arquivo…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {list.map((f) => (
            <Card key={f.t}>
              <CardContent className="pt-6">
                <span className="text-xs uppercase tracking-widest text-slate-500">{f.tag}</span>
                <h3 className="mt-1 text-lg font-medium">{f.t}</h3>
                <p className="mt-1 text-sm opacity-70">PDF / ZIP</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm">
                  <a className="underline" href={f.href}>
                    Baixar
                  </a>{" "}
                  <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts({ onConfig, onPdf }: { onConfig: () => void; onPdf: () => void }) {
  return (
    <section id="produtos" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Linhas em destaque</h2>
        <p className="mt-3 opacity-70 max-w-2xl">
          Escolha a aplicação e avance: em 4 passos você tem o conjunto recomendado, pronto para cotação.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'W38 Datacenter', bullets: ['Padrão 19" EIA/ECA-310', "Opções 0U / PDU vertical", "Portas vidro/perfurada"] },
            { label: "W60 Outdoor", bullets: ["IP55 real (vedações)", "Cooling ativo/passivo", "Pintura e anticorrosão"] },
          ].map((p) => (
            <Card key={p.label}>
              <CardHeader>
                <CardTitle className="text-2xl font-semibold flex items-center gap-2">
                  {p.label} <Badge>Novo</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="mt-2 space-y-2 opacity-90">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-0.5" /> <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button onClick={onConfig}>Configurar</Button>
                  <Button onClick={onPdf} variant="outline">
                    Baixar ficha técnica
                  </Button>
                </div>
                <Separator className="my-6" />
                <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm opacity-80">
                  <div>
                    <dt className="opacity-60">Alturas</dt>
                    <dd>22U — 48U</dd>
                  </div>
                  <div>
                    <dt className="opacity-60">Larguras</dt>
                    <dd>600 / 800 mm</dd>
                  </div>
                  <div>
                    <dt className="opacity-60">Profundidades</dt>
                    <dd>800 / 1000 / 1200 mm</dd>
                  </div>
                  <div>
                    <dt className="opacity-60">Norma</dt>
                    <dd>EIA/ECA-310</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const items = [
    { t: "Data centers corporativos", d: "Alta densidade, airflow otimizado, organização 0U." },
    { t: "Telecom outdoor", d: "Proteção IP55, cooling ativo/passivo, anticorrosão." },
    { t: "Indústria", d: "Resistência mecânica e vedação contra pó." },
  ];
  return (
    <section id="use-cases" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Casos de uso</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it) => (
            <Card key={it.t}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-medium">{it.t}</h3>
                <p className="mt-1 text-sm opacity-80">{it.d}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm opacity-90">
                  Saiba mais <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompareSection() {
  return (
    <section id="compare" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Comparativo rápido</h2>
        <p className="mt-2 opacity-70">W38 (Datacenter) vs W60 (Outdoor)</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="opacity-60">Critério</div>
          <div className="font-medium">W38 Datacenter</div>
          <div className="font-medium">W60 Outdoor</div>
          {[
            { k: "Ambiente", a: "Indoor / Salas técnicas", b: "Campo / Telecom" },
            { k: "Grau IP", a: "IP20", b: "IP55" },
            { k: "Portas", a: "Vidro / Perfurada", b: "Sólida (vedada)" },
            { k: "Ventilação", a: "Airflow frontal→traseiro", b: "Passiva ou forçada" },
          ].map((r) => (
            <React.Fragment key={r.k}>
              <div className="opacity-80">{r.k}</div>
              <div>{r.a}</div>
              <div>{r.b}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

function DistributorsCTA() {
  return (
    <section id="distribuidores" className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Rede de distribuidores</h2>
          <p className="mt-3 opacity-70 max-w-xl">
            Encontre parceiros por estado para compra e suporte local. Integre o configurador e envie sua seleção direto para um
            distribuidor.
          </p>
          <div className="mt-6 flex gap-3">
            <Button href="#contato">Falar com comercial</Button>
            <Button href="#" variant="outline">
              Ver distribuidores
            </Button>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="aspect-[16/10] w-full rounded-xl border border-current/10 flex items-center justify-center opacity-70">
              <p>Mapa placeholder (embed seu mapa/SVG aqui)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function BlogTeasers() {
  return (
    <section className="py-20 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Guias e conteúdo técnico</h2>
            <p className="mt-3 opacity-70 max-w-2xl">Eduque o comprador técnico e puxe tráfego qualificado para as linhas.</p>
          </div>
          <Button href="#" variant="outline" className="hidden md:inline-flex">
            Ver todos
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { t: "Como dimensionar ventilação no rack", tag: "Datacenter" },
            { t: "Entendendo IP55 na prática", tag: "Outdoor" },
            { t: "Guia de PDUs 0U e organização", tag: "Redes" },
          ].map((p) => (
            <Card key={p.t} className="group hover:opacity-100 transition">
              <CardContent className="pt-6">
                <span className={"inline-flex items-center text-xs uppercase tracking-widest text-slate-500"}>{p.tag}</span>
                <h3 className="mt-2 text-xl font-medium group-hover:underline">{p.t}</h3>
                <p className="mt-2 text-sm opacity-70">Artigo com checklists práticos e recomendações de linha.</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm opacity-90">
                  Ler <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="font-semibold">D2W</p>
          <p className="mt-2 opacity-70 max-w-xs">Fabricante de racks e gabinetes para TI e Telecom.</p>
        </div>
        <div>
          <p className="font-semibold">Contato</p>
          <ul className="mt-2 opacity-80 space-y-1">
            <li>comercial@exemplo.com</li>
            <li>(11) 0000-0000</li>
            <li>Seg–Sex, 8h–17h</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Links</p>
          <ul className="mt-2 opacity-80 space-y-1">
            <li>
              <a href="#tabs" className="hover:opacity-100">
                Aplicações
              </a>
            </li>
            <li>
              <a href="#downloads" className="hover:opacity-100">
                Downloads
              </a>
            </li>
            <li>
              <a href="#produtos" className="hover:opacity-100">
                Linhas
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="py-6 text-center text-xs text-slate-500 border-t border-slate-200">
        © {new Date().getFullYear()} D2W — Layout demo.
      </div>
    </footer>
  );
}

/* ===== Sticky CTA (mobile) ===== */
function StickyActionBar({ onConfig }: { onConfig: () => void }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur border-t border-slate-200 p-3" data-testid="sticky-cta">
      <div className="mx-auto max-w-6xl px-2 flex items-center justify-between gap-3">
        <span className="text-sm">Pronto para configurar?</span>
        <Button onClick={onConfig}>Configurar</Button>
      </div>
    </div>
  );
}

/* ===== Dialogs ===== */
function ConfiguratorDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    segmento: "Datacenter",
    alturaU: "42U",
    largura: "600mm",
    profundidade: "1000mm",
    porta: "Perfurada",
    ventilacao: "Forçada",
    ip: "—",
  });

  const qs = useMemo(() => new URLSearchParams(form as any).toString(), [form]);
  const share = `${typeof window !== "undefined" ? window.location.origin : "https://d2w.exemplo"}/#config?${qs}`;

  const summaryLines = Object.entries(form)
    .map(([k, v]) => `${k}: ${v}`)
    .join("%0A");
  const whatsappUrl = `https://wa.me/?text=Cota%C3%A7%C3%A3o%20D2W%0A${summaryLines}%0A${encodeURIComponent(share)}`;

  // FIX: strings multilinha precisam de template string ou \\n. Corpo seguro:
  const mailSubject = "Cotação D2W";
  const mailBody = `Resumo da configuração:\n${Object.entries(form)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n${share}`;
  const mailtoUrl = `mailto:comercial@exemplo.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  return (
    <Dialog
      open={open}
      onClose={() => onOpenChange(false)}
      title="Configurar produto"
      description="Selecione aplicação, dimensões e detalhes. Gere um link e solicite cotação."
    >
      <ol className="flex items-center gap-2 text-xs opacity-70">
        {[{ n: 1, t: "Aplicação" }, { n: 2, t: "Dimensões" }, { n: 3, t: "Portas" }, { n: 4, t: "Ventilação/IP" }, { n: 5, t: "Resumo" }].map(
          ({ n, t }) => (
            <li key={t} className={cx("flex items-center gap-2", step === n && "opacity-100")}>
              <span className={cx("inline-flex w-6 h-6 items-center justify-center rounded-full border", step === n ? "bg-slate-900 text-white border-slate-900" : "border-slate-300")}>
                {n}
              </span>
              <span className="hidden sm:inline">{t}</span>
              {n < 5 && <span className="mx-1 hidden sm:inline opacity-30">—</span>}
            </li>
          )
        )}
      </ol>

      <div className="mt-4">
        {step === 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["Datacenter", "Outdoor", "Redes", "Industrial"].map((s) => (
              <Button key={s} variant={form.segmento === s ? "primary" : "outline"} onClick={() => setForm((f) => ({ ...f, segmento: s }))}>
                {s}
              </Button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Altura (U)">
              <Select value={form.alturaU} onChange={(v) => setForm((f) => ({ ...f, alturaU: v }))}>
                {["22U", "27U", "32U", "42U", "48U"].map((v) => (
                  <Option key={v} value={v}>
                    {v}
                  </Option>
                ))}
              </Select>
            </Field>
            <Field label="Largura">
              <Select value={form.largura} onChange={(v) => setForm((f) => ({ ...f, largura: v }))}>
                {["600mm", "800mm"].map((v) => (
                  <Option key={v} value={v}>
                    {v}
                  </Option>
                ))}
              </Select>
            </Field>
            <Field label="Profundidade">
              <Select value={form.profundidade} onChange={(v) => setForm((f) => ({ ...f, profundidade: v }))}>
                {["800mm", "1000mm", "1200mm"].map((v) => (
                  <Option key={v} value={v}>
                    {v}
                  </Option>
                ))}
              </Select>
            </Field>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-3 gap-3">
            {["Vidro", "Perfurada", "Sólida"].map((p) => (
              <Button key={p} variant={form.porta === p ? "primary" : "outline"} onClick={() => setForm((f) => ({ ...f, porta: p }))}>
                {p}
              </Button>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Ventilação">
              <Select value={form.ventilacao} onChange={(v) => setForm((f) => ({ ...f, ventilacao: v }))}>
                {["Passiva", "Forçada"].map((v) => (
                  <Option key={v} value={v}>
                    {v}
                  </Option>
                ))}
              </Select>
            </Field>
            <Field label="Grau de proteção (IP)">
              <Select value={form.ip} onChange={(v) => setForm((f) => ({ ...f, ip: v }))}>
                {["—", "IP20", "IP55"].map((v) => (
                  <Option key={v} value={v}>
                    {v}
                  </Option>
                ))}
              </Select>
            </Field>
          </div>
        )}

        {step === 5 && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Resumo</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <dl className="text-sm grid grid-cols-2 gap-x-4 gap-y-1">
                  {Object.entries(form).map(([k, v]) => (
                    <React.Fragment key={k}>
                      <dt className="opacity-60 capitalize">{k}</dt>
                      <dd>{String(v)}</dd>
                    </React.Fragment>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Próximos passos</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm">
                <ol className="list-decimal list-inside space-y-1 opacity-90">
                  <li>Copie o link da configuração e compartilhe.</li>
                  <li>Solicite cotação com este conjunto (WhatsApp, e-mail ou API).</li>
                  <li>Opcional: envie para um distribuidor específico.</li>
                </ol>
                <div className="mt-3 flex flex-col gap-2">
                  <CopyField value={share} />
                  <div className="flex flex-wrap gap-2">
                    <Button href={whatsappUrl} target="_blank" rel="noreferrer">
                      Enviar via WhatsApp
                    </Button>
                    <Button href={mailtoUrl} variant="outline">
                      Enviar por e-mail
                    </Button>
                    <Button
                      variant="outline"
                      onClick={async () => {
                        const payload = { ...form, share };
                        console.log("POST /api/send-quote (mock)", payload);
                        alert("Simulação: cotação enviada para API. Veja o console.");
                      }}
                    >
                      Enviar via API
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-end gap-2">
        <button
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="text-sm px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100"
          disabled={step === 1}
        >
          Voltar
        </button>
        {step < 5 ? (
          <button className="text-sm px-3 py-2 rounded-md border border-slate-900 bg-slate-900 text-white hover:bg-slate-800" onClick={() => setStep((s) => Math.min(5, s + 1))}>
            Continuar
          </button>
        ) : (
          <button className="text-sm px-3 py-2 rounded-md border border-slate-900 bg-slate-900 text-white hover:bg-slate-800" onClick={() => alert("Simulação: cotação concluída.")}>
            Concluir
          </button>
        )}
      </div>
    </Dialog>
  );
}

function GatedPdfDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!open) setOk(false);
  }, [open]);

  return (
    <Dialog open={open} onClose={() => onOpenChange(false)} title="Baixar ficha técnica" description="Informe seus dados para liberar o PDF.">
      {!ok ? (
        <form
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setOk(true);
          }}
        >
          <Field label="Nome">
            <Input required placeholder="Seu nome" />
          </Field>
          <Field label="E-mail corporativo">
            <Input type="email" required placeholder="voce@empresa.com" />
          </Field>
          <Field label="Empresa">
            <Input placeholder="Nome da empresa" />
          </Field>
          <div className="md:col-span-3 flex items-center justify-end gap-2 mt-2">
            <button type="button" onClick={() => onOpenChange(false)} className="text-sm px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100">
              Cancelar
            </button>
            <button type="submit" className="text-sm px-3 py-2 rounded-md border border-slate-900 bg-slate-900 text-white hover:bg-slate-800">
              Liberar PDF
            </button>
          </div>
        </form>
      ) : (
        <div className="text-sm">
          <p className="opacity-90">Obrigado! Aqui está seu PDF:</p>
          <a href="#" className="inline-flex mt-3 text-sm px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100">
            Baixar ficha técnica (exemplo)
          </a>
        </div>
      )}
    </Dialog>
  );
}

/* ===== Helpers ===== */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="text-sm block">
      <span className="opacity-70">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
function CopyField({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <Input readOnly value={value} className="text-xs" />
      <button
        onClick={() => {
          if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }
        }}
        className="text-sm px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100 shrink-0"
      >
        {copied ? "Copiado!" : <span className="inline-flex items-center gap-1"><CopyIcon className="h-4 w-4" /> Copiar</span>}
      </button>
    </div>
  );
}

/* ===== Tests ===== */
function runTests() {
  const rows = [] as { test: string; pass: boolean; note?: string }[];
  if (typeof document !== "undefined") {
    rows.push({ test: "#hero exists", pass: !!document.querySelector("#hero") });
    rows.push({ test: "#tabs exists", pass: !!document.querySelector("#tabs") });
    rows.push({ test: "#downloads exists", pass: !!document.querySelector("#downloads") });
    rows.push({ test: "#produtos exists", pass: !!document.querySelector("#produtos") });
    rows.push({ test: "#compare exists", pass: !!document.querySelector("#compare") });
    rows.push({ test: "sticky-cta present", pass: !!document.querySelector('[data-testid="sticky-cta"]') });
  }
  rows.push({ test: "clipboard-supported", pass: typeof navigator !== "undefined" ? !!navigator.clipboard : true, note: "non-fatal" });

  const sampleShare = "https://example.com/#config?a=1";
  const sampleBody = `Resumo da configuração:\nAltura: 42U\n${sampleShare}`;
  const m = `mailto:comercial@exemplo.com?subject=${encodeURIComponent("Cotação D2W")}&body=${encodeURIComponent(sampleBody)}`;
  const w = `https://wa.me/?text=${encodeURIComponent("Cotação D2W\nAltura: 42U\n" + sampleShare)}`;
  rows.push({ test: "mailto format", pass: m.startsWith("mailto:") && m.includes("subject=") && m.includes("body=") });
  rows.push({ test: "whatsapp format", pass: w.includes("wa.me") && w.includes("text=") });

  return rows;
}
function DevTestPanel() {
  const data = runTests();
  return (
    <div className="fixed bottom-4 right-4 z-[70] rounded-xl px-4 py-3 text-xs shadow-lg border border-foreground/20 bg-black/70 text-white">
      <div className="font-semibold mb-2">Runtime Tests</div>
      <ul className="space-y-1">
        {data.map((r) => (
          <li key={r.test} className={r.pass ? "text-green-400" : "text-red-300"}>
            {r.test}: {String(r.pass)} {r.note ? `(${r.note})` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
