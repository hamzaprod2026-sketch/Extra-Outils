import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Phone, MapPin, Wrench, Package, Cog, Building2, Briefcase, MessageSquareText, FileText, ChevronDown, CheckCircle2, CalendarDays } from "lucide-react";
import hero from "@/assets/hero.jpg";
import workshop from "@/assets/workshop.jpg";
import { ChatBot } from "@/components/ChatBot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Extra Outils – Fournitures & équipements industriels à Casablanca" },
      { name: "description", content: "Matériels, équipements et fournitures industriels pour les professionnels à Casablanca. Demandez votre devis." },
      { property: "og:title", content: "Extra Outils – Fournitures industrielles à Casablanca" },
      { property: "og:description", content: "Fournisseur industriel de proximité pour les professionnels à Casablanca. Demandez un devis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TEL1 = "+212522246163";
const TEL2 = "+212661472809";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground"><Wrench className="h-5 w-5" /></span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-ink-foreground" : ""}`}>EXTRA<span className="text-primary">OUTILS</span></span>
    </a>
  );
}

const faqs = [
  { q: "Comment demander un devis ?", a: "Remplissez le formulaire de contact en décrivant votre besoin (type de matériel ou fourniture, quantité si connue), ou appelez-nous directement. Nous revenons vers vous pour préciser votre demande." },
  { q: "Quels types de produits proposez-vous ?", a: "Extra Outils est active dans les matériels et équipements industriels ainsi que les fournitures industrielles. Pour un article précis, décrivez-le dans votre demande et nous vous confirmerons sa disponibilité." },
  { q: "Où êtes-vous situés ?", a: "Au 97, rue Rahal Ben Ahmed – Belvédère, Casablanca 20300, Maroc." },
  { q: "Travaillez-vous avec les professionnels ?", a: "Oui, Extra Outils s'adresse aux professionnels : entreprises, ateliers et acheteurs industriels." },
  { q: "Proposez-vous la livraison ou la maintenance ?", a: "Ces informations sont à confirmer. Contactez-nous directement pour en discuter." },
];

function Index() {
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <div id="top" className="font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden gap-8 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#solutions" className="hover:text-foreground">Solutions</a>
            <a href="#pourquoi" className="hover:text-foreground">Pourquoi nous</a>
            <a href="#apropos" className="hover:text-foreground">À propos</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${TEL1}`} className="hidden items-center gap-2 text-sm font-bold lg:flex"><Phone className="h-4 w-4 text-primary" />+212 522 246 163</a>
            <a href="#contact" className="btn-cta !px-4 !py-2.5">Demander un devis</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Entrepôt d'outillage et d'équipements industriels" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-36">
          <p className="eyebrow mb-5 animate-in fade-in slide-in-from-bottom-2">Casablanca · Maroc</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            Fournitures & équipements industriels <span className="text-primary">pour les professionnels</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Matériels, équipements et fournitures industriels. Un fournisseur de proximité à Casablanca, à l'écoute de votre besoin.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="btn-cta">Demander un devis <ArrowRight className="h-4 w-4" /></a>
            <a href={`tel:${TEL1}`} className="btn-ghost-ink"><Phone className="h-4 w-4" />Nous contacter</a>
          </div>
        </div>
        <div className="stripe h-2 w-full" />
      </section>

      {/* Reassurance */}
      <section className="border-b bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: MapPin, t: "Basés à Casablanca", d: "Belvédère, 20300" },
            { i: CalendarDays, t: "Créée en 2019", d: "Entreprise active" },
            { i: Briefcase, t: "Orientée professionnels", d: "Clients B2B" },
            { i: Phone, t: "Deux lignes directes", d: "Fixe & mobile" },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-background text-primary shadow-card"><I className="h-5 w-5" /></span>
              <div><p className="font-bold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="mx-auto max-w-7xl px-5 py-24">
        <p className="eyebrow">Nos solutions</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">Ce que nous fournissons aux professionnels</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { i: Cog, t: "Matériels industriels", d: "Matériels destinés aux activités industrielles et aux ateliers professionnels." },
            { i: Package, t: "Fournitures industrielles", d: "Fournitures pour le fonctionnement quotidien de vos activités." },
            { i: Wrench, t: "Équipements professionnels", d: "Équipements pour les entreprises et les environnements de travail techniques." },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="card-ind group">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><I className="h-6 w-6" /></span>
              <h3 className="mt-6 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary">Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
            </div>
          ))}
        </div>
      </section>

      {/* Pourquoi */}
      <section id="pourquoi" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-5">
          <p className="eyebrow">Pourquoi Extra Outils ?</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">Un interlocuteur simple et proche de vous</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: MapPin, t: "Proximité", d: "Implantés à Casablanca, au quartier Belvédère." },
              { i: Building2, t: "Orientation pro", d: "Une offre pensée pour les entreprises et ateliers." },
              { i: MessageSquareText, t: "À l'écoute du besoin", d: "Décrivez ce que vous cherchez, nous étudions votre demande." },
              { i: FileText, t: "Devis simplifié", d: "Un formulaire court ou un simple appel suffit." },
            ].map(({ i: I, t, d }, n) => (
              <div key={t} className="card-ind">
                <div className="flex items-center justify-between"><I className="h-6 w-6 text-primary" /><span className="text-sm font-bold text-muted-foreground">0{n + 1}</span></div>
                <h3 className="mt-6 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="relative overflow-hidden rounded-2xl bg-ink p-10 text-ink-foreground md:p-16">
          <div className="stripe absolute right-0 top-0 h-full w-3" />
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">Vous recherchez un matériel ou une fourniture industrielle ?</h2>
          <p className="mt-4 max-w-xl text-ink-muted">Décrivez votre besoin en quelques lignes. Nous revenons vers vous pour en discuter.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="btn-cta">Décrire mon besoin <ArrowRight className="h-4 w-4" /></a>
            <a href={`tel:${TEL2}`} className="btn-ghost-ink"><Phone className="h-4 w-4" />+212 661 472 809</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="apropos" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 md:grid-cols-2">
        <img src={workshop} alt="Outils professionnels sur un établi d'atelier" loading="lazy" width={1200} height={912} className="aspect-[4/3] w-full rounded-xl object-cover shadow-card" />
        <div>
          <p className="eyebrow">À propos</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Extra Outils, à Casablanca depuis 2019</h2>
          <p className="mt-5 text-muted-foreground">Extra Outils est une entreprise marocaine basée à Casablanca, active dans les matériels et équipements industriels ainsi que les fournitures industrielles.</p>
          <p className="mt-4 text-muted-foreground">Notre adresse : 97, rue Rahal Ben Ahmed – Belvédère, Casablanca 20300.</p>
          <a href="#contact" className="btn-outline mt-8">Nous contacter <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-secondary py-24">
        <div className="mx-auto max-w-3xl px-5">
          <p className="eyebrow text-center">FAQ</p>
          <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight md:text-4xl">Questions fréquentes</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-lg border bg-card">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
                  {f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <p className="px-5 pb-5 text-muted-foreground animate-in fade-in">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Prêt à formuler votre demande ?</h2>
        <p className="mt-3 text-muted-foreground">Un formulaire court, une réponse à votre besoin.</p>
        <a href="#contact" className="btn-cta mt-8">Demander un devis <ArrowRight className="h-4 w-4" /></a>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Parlons de votre besoin</h2>
            <div className="mt-10 space-y-6">
              <div className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /><p>97, rue Rahal Ben Ahmed – Belvédère<br />Casablanca 20300, Maroc</p></div>
              <a href={`tel:${TEL1}`} className="flex gap-4 hover:text-primary"><Phone className="h-5 w-5 text-primary" />+212 522 246 163</a>
              <a href={`tel:${TEL2}`} className="flex gap-4 hover:text-primary"><Phone className="h-5 w-5 text-primary" />+212 661 472 809</a>
            </div>
          </div>
          <div className="rounded-xl bg-card p-8 text-card-foreground lg:col-span-3">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-bold">Merci, votre demande est prête.</h3>
                <p className="mt-2 text-muted-foreground">Pour un traitement rapide, vous pouvez aussi nous appeler au +212 522 246 163.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <h3 className="text-xl font-bold sm:col-span-2">Demande de devis</h3>
                <input required className="field" placeholder="Nom *" />
                <input required className="field" placeholder="Entreprise *" />
                <input required className="field sm:col-span-2" placeholder="Téléphone ou e-mail *" />
                <textarea required rows={5} className="field sm:col-span-2" placeholder="Décrivez votre besoin (matériel, fourniture, quantité…) *" />
                <button type="submit" className="btn-cta sm:col-span-2">Envoyer ma demande <ArrowRight className="h-4 w-4" /></button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-foreground/10 bg-ink pb-24 pt-8 text-sm text-ink-muted md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 md:flex-row">
          <Logo light />
          <p>© {new Date().getFullYear()} Extra Outils · Casablanca</p>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-background p-3 md:hidden">
        <a href={`tel:${TEL1}`} className="btn-outline !py-2.5"><Phone className="h-4 w-4" />Appeler</a>
        <a href="#contact" className="btn-cta !py-2.5">Devis</a>
      </div>

      <ChatBot />
    </div>
  );
}
