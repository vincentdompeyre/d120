import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import supabase from "@/assets/securite/supabase.svg";
import xano from "@/assets/securite/xano.svg";

// Logos officiels, utilisés sans modification (Supabase : supabase.com/brand-assets ; Xano : xano.com).
// Certifications : celles des hébergeurs, d'après leurs pages officielles (Trust Center Xano, documentation Supabase).
const hebergeurs = [
  { nom: "Xano", logo: xano },
  { nom: "Supabase", logo: supabase },
];

const certifications = ["SOC 2 Type II", "ISO 27001"];

const normes = [
  {
    titre: "Données en France",
    texte:
      "Vos données sont hébergées dans la région de Paris, chez nos deux hébergeurs.",
  },
  {
    titre: "SOC 2 Type II",
    texte:
      "Un audit indépendant vérifie, sur la durée, que les systèmes de l'hébergeur protègent la sécurité, la disponibilité et la confidentialité des données.",
  },
  {
    titre: "ISO 27001",
    texte:
      "La norme internationale de management de la sécurité de l'information : les risques sont gérés de façon documentée et auditée.",
  },
];

function Epingle() {
  return (
    <svg className="h-4 w-4 shrink-0 text-primary" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 14.5s5-4.3 5-8.2A5 5 0 0 0 3 6.3c0 3.9 5 8.2 5 8.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.3" r="1.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Security() {
  return (
    <section id="securite" className="py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">Sécurité</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
            Vos données restent en France, chez des hébergeurs certifiés.
          </h2>
          <p className="mt-6 text-lg text-secondary/70 leading-relaxed font-medium">
            D120 s'appuie sur deux plateformes reconnues. Leurs certifications de sécurité sont celles de
            nos hébergeurs.
          </p>
        </Reveal>

        <StaggerGroup className="grid md:grid-cols-2 gap-6" stagger={0.15}>
          {hebergeurs.map(({ nom, logo }) => (
            <motion.div
              key={nom}
              variants={staggerItem}
              className="rounded-2xl border border-border/60 bg-accent/20 p-8 lg:p-10"
            >
              <img src={logo} alt={nom} className="h-7 w-auto" />
              <p className="mt-6 flex items-center gap-2 text-base text-secondary/80">
                <Epingle />
                Hébergement en France (Paris)
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {certifications.map((certification) => (
                  <span
                    key={certification}
                    className="rounded-full border border-primary/40 bg-background px-4 py-1.5 text-sm font-medium text-secondary"
                  >
                    {certification}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </StaggerGroup>

        <StaggerGroup className="mt-6 grid md:grid-cols-3 gap-6" stagger={0.12}>
          {normes.map(({ titre, texte }) => (
            <motion.div key={titre} variants={staggerItem} className="py-6 border-t border-border/60">
              <h3 className="text-lg md:text-xl font-medium">{titre}</h3>
              <p className="mt-3 text-base text-secondary/70 leading-relaxed">{texte}</p>
            </motion.div>
          ))}
        </StaggerGroup>

        <Reveal className="mt-8 max-w-3xl space-y-3">
          <p className="text-sm text-secondary/60 leading-relaxed">
            Quand vous interrogez vos données avec un assistant IA, elles sont traitées par l'éditeur de
            cet assistant, selon ses propres conditions : choisissez-le en conséquence.
          </p>
          <p className="text-xs text-secondary/50 leading-relaxed">
            Xano et Supabase sont des marques de leurs propriétaires. D120 n'est affilié à aucune de ces
            sociétés.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
