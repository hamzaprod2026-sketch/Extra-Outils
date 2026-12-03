import { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const ANSWERS: Record<string, string> = {
  "Équipement":
    "Extra Outils est active dans les matériels et équipements industriels. Décrivez votre besoin via le formulaire de devis ou appelez-nous au +212 522 246 163.",
  "Fournitures industrielles":
    "Extra Outils propose des fournitures industrielles aux professionnels. Pour vérifier la disponibilité, envoyez votre demande via le formulaire ou appelez le +212 661 472 809.",
  "Maintenance / dépannage":
    "Cette activité n'est pas confirmée à ce jour. Contactez-nous directement pour en discuter : +212 522 246 163.",
  "Demande de devis":
    "Rendez-vous sur le formulaire de contact en bas de page : indiquez votre nom, entreprise, coordonnées et votre besoin.",
  Contact:
    "97, rue Rahal Ben Ahmed – Belvédère, Casablanca 20300. Tél. : +212 522 246 163 / +212 661 472 809.",
};

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Bonjour 👋 Que recherchez-vous ?" }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const pick = (k: string) => {
    setMsgs((m) => [...m, { from: "user", text: k }, { from: "bot", text: ANSWERS[k] ?? "" }]);
    if (k === "Demande de devis") setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 600);
  };

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <p className="text-sm font-bold">Extra Outils</p>
              <p className="text-xs text-ink-muted">Assistant</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "bot" ? "mr-8 rounded-lg rounded-tl-none bg-muted p-3 text-sm" : "ml-8 rounded-lg rounded-tr-none bg-primary p-3 text-sm text-primary-foreground"}>
                {m.text}
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="flex flex-wrap gap-2 border-t p-3">
            {Object.keys(ANSWERS).map((k) => (
              <button key={k} onClick={() => pick(k)} className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary hover:text-primary">
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Ouvrir le chat" className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105" style={{ boxShadow: "var(--shadow-cta)" }}>
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
