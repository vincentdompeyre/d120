import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import claude from "@/assets/ia/claude.svg";
import chatgpt from "@/assets/ia/chatgpt.svg";
import mistral from "@/assets/ia/mistral.svg";

// Logos : Claude et Mistral (Simple Icons, couleurs de marque), ChatGPT (fichier officiel OpenAI, inchangé).
// `taille` compense les marges propres à chaque fichier pour un rendu visuellement homogène.
const assistants = [
  { nom: "Claude", logo: claude, taille: "h-6 w-6" },
  { nom: "ChatGPT", logo: chatgpt, taille: "h-10 w-10 -m-2" },
  { nom: "Mistral", logo: mistral, taille: "h-6 w-6" },
];

const production = [
  "Recevoir un brief client et en extraire l'essentiel",
  "Estimer les dépenses du projet",
  "Préparer le devis",
  "Créer le projet et pré-remplir ses dépenses",
];

const finance = [
  "Repérer les projets livrés mais pas encore facturés",
  "Préparer le récapitulatif mensuel des dépenses projet et signaler les anomalies avant de les valider",
  "Rapprocher les factures fournisseurs des dépenses du projet",
  "Prévoir la trésorerie à partir du planning et des rémunérations",
  "Produire en une phrase vos reportings de direction, de banque ou de clients",
];

function Colonne({
  titre,
  elements,
  exemple,
}: {
  titre: string;
  elements: string[];
  exemple: string;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className="rounded-2xl border border-background/15 bg-background/5 p-8 lg:p-10"
    >
      <h3 className="text-xl md:text-2xl font-medium text-background">{titre}</h3>
      <ul className="mt-6 space-y-4">
        {elements.map((element) => (
          <li key={element} className="flex gap-3 text-base md:text-lg text-background/80 leading-snug">
            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {element}
          </li>
        ))}
      </ul>
      <p className="mt-8 rounded-xl border border-background/15 bg-background/5 px-5 py-4 text-sm md:text-base italic text-background/70 leading-relaxed">
        «&nbsp;{exemple}&nbsp;»
      </p>
    </motion.div>
  );
}

export function AiConnection() {
  return (
    <section id="ia" className="relative py-20 lg:py-28 bg-secondary text-background overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full bg-primary/20 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <div className="mb-8 flex items-center gap-4">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Connexion IA</div>
            <span className="rounded-full border border-primary/50 px-3 py-1 text-xs font-medium text-primary">
              En préparation
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-background">
            Interrogez votre ERP avec l'IA de votre choix.
          </h2>
          <p className="mt-10 text-lg md:text-xl text-background/75 leading-relaxed font-normal">
            Grâce au standard MCP, D120 prépare la connexion de vos données à votre assistant IA : vous
            posez une question en français, ou vous lui confiez une tâche. Il lit, prépare et propose ;
            vous validez.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-sm text-background/60">Pensé pour</span>
          {assistants.map(({ nom, logo, taille }) => (
            <span
              key={nom}
              className="inline-flex items-center gap-3 rounded-full bg-background px-5 py-3 text-base font-medium text-secondary"
            >
              <img src={logo} alt="" aria-hidden className={`${taille} shrink-0`} />
              {nom}
            </span>
          ))}
          <span className="ml-2 text-sm text-background/60">et tout assistant compatible MCP</span>
        </Reveal>

        <StaggerGroup className="mt-14 grid md:grid-cols-2 gap-6" stagger={0.15}>
          <Colonne
            titre="Côté production"
            elements={production}
            exemple="Voici le brief reçu ce matin : prépare le projet et son estimation."
          />
          <Colonne
            titre="Côté finance"
            elements={finance}
            exemple="Quels projets livrés ce mois-ci ne sont pas encore facturés ?"
          />
        </StaggerGroup>

        <Reveal className="mt-10 max-w-3xl space-y-4">
          <p className="text-base md:text-lg text-background/75 leading-relaxed">
            Notre principe : l'assistant lit, prépare et propose. Rien n'est créé sans votre validation,
            et il ne voit que ce que vos droits d'accès autorisent.
          </p>
          <p className="text-xs text-background/50 leading-relaxed">
            Claude est une marque d'Anthropic, ChatGPT et le logo OpenAI sont des marques d'OpenAI,
            Mistral est une marque de Mistral AI. D120 n'est affilié à aucune de ces sociétés.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
