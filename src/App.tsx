import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import logo from "@/assets/d120-logo.png";
import clientLogo from "@/assets/client-logo.png";
import vincent from "@/assets/vincent.jpg";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { RoiCalculator } from "@/components/RoiCalculator";

const CAL_URL = "https://cal.com/vincent-dompeyre/rdv-de-decouverte";

const VIMEO_ID = "1248818735";

function DemoVideo() {
  // Le lecteur Vimeo n'est chargé qu'à l'arrivée de la vidéo à l'écran : elle démarre alors au début.
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.4 });

  return (
    <section className="lg:py-28 bg-accent/20 overflow-hidden py-[40px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Aperçu</div>
        </Reveal>
        <Reveal>
          <div
            ref={frameRef}
            className="relative aspect-video rounded-2xl overflow-hidden border border-border/60 bg-background shadow-xl"
          >
            {inView && (
              <iframe
                src={`https://player.vimeo.com/video/${VIMEO_ID}?background=1&autoplay=1&loop=1&muted=1&byline=0&title=0&portrait=0`}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                title="Démo D120 — interface de pilotage"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-50"
    />
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center">
          <motion.img
            src={logo}
            alt="D120 - Pilotage de studio"
            className="h-9 w-auto"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm text-secondary/80">
          <a href="#resultats" className="hover:text-primary transition-colors">Résultats</a>
          <a href="#enjeux" className="hover:text-primary transition-colors">Enjeux</a>
          <a href="#methode" className="hover:text-primary transition-colors">Méthode</a>
          <a href="#vision" className="hover:text-primary transition-colors">Vision</a>
          <a href="#qui" className="hover:text-primary transition-colors">À propos</a>
        </nav>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
        >
          Prendre rendez-vous
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -60]);

  return (
    <section id="top" className="relative lg:pt-36 lg:pb-44 overflow-hidden py-[40px]">
      <motion.div style={{ y }} className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary mb-8 font-bold"
          >
            <span className="h-px w-8 bg-primary" />
            Pilotage de studio
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.05] text-secondary"
          >
            Gagnez <span className="text-primary">5&nbsp;à&nbsp;10&nbsp;% de marge brute</span> dans votre studio
            de production audiovisuelle.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 text-lg md:text-xl text-secondary/70 max-w-2xl leading-relaxed font-medium"
          >
            Nous co-construisons avec vous le pilotage opérationnel et financier de votre studio : la marge de chaque projet, visible en temps réel. Résultat constaté chez Anatole Studio.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-wrap items-center gap-6"
          >
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              Prendre un rendez-vous
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Proof() {
  return (
    <section className="py-16 border-y border-border/60 bg-accent/20 overflow-hidden">
      <Reveal className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6">
          <div className="text-xs uppercase tracking-[0.2em] text-primary shrink-0 font-bold self-start md:self-auto">
            Déjà déployé
          </div>
          <p className="text-xl md:text-2xl font-display font-light text-secondary leading-snug">
            Dans un studio de doublage de{" "}
            <span className="font-medium">
              <AnimatedNumber value={50} /> personnes
            </span>{" "}
            et{" "}
            <span className="font-medium">
              <AnimatedNumber value={5} /> M€ de chiffre d'affaires
            </span>{" "}
            en région lyonnaise.
          </p>
          <img
            src={clientLogo}
            alt="Logo anatole Studio"
            className="h-28 md:h-44 w-auto shrink-0 md:ml-auto"
          />
        </div>
      </Reveal>
    </section>
  );
}

function Results() {
  return (
    <section id="resultats" className="py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">
            Résultats constatés
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
            Ce que D120 change, chiffres à l'appui.
          </h2>
        </Reveal>

        <StaggerGroup className="grid md:grid-cols-2 gap-6" stagger={0.15}>
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-border/60 bg-accent/20 p-8 lg:p-10"
          >
            <div className="font-display text-5xl lg:text-6xl font-medium text-primary leading-none">
              <AnimatedNumber value={5} /> à <AnimatedNumber value={10} />&nbsp;%
            </div>
            <p className="mt-5 text-lg md:text-xl text-secondary/75 leading-snug font-medium">
              de marge brute gagnés sur l'année.
            </p>
          </motion.div>
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-border/60 bg-accent/20 p-8 lg:p-10"
          >
            <div className="font-display text-5xl lg:text-6xl font-medium text-primary leading-none">
              1h30
            </div>
            <p className="mt-5 text-lg md:text-xl text-secondary/75 leading-snug font-medium">
              gagnées chaque jour par chargé de production.
            </p>
          </motion.div>
        </StaggerGroup>

        <Reveal className="mt-14 lg:mt-20">
          <figure className="max-w-4xl">
            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-snug text-secondary">
              «&nbsp;On gagne entre 5 et 10&nbsp;% de marge brute sur l'année. C'est l'effet compteur.&nbsp;»
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-base text-secondary/75">
              <span className="h-px w-10 bg-primary shrink-0" />
              <span>
                <span className="font-medium text-secondary">Vincent Veyrié</span>, directeur général,
                Anatole Studio
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

const pains = [
  {
    n: "01",
    title: "Vos chargés de prod passent leurs journées à planifier, au lieu de piloter.",
    body: "Nous centralisons la vision de vos ressources : intervenants humains, studios, matériels — pour que votre équipe arbitre vite, sans aller-retour. Chez Anatole, cela représente 1h30 gagnée chaque jour par chargé de production. Vous maximisez l'occupation de vos studios, et donc votre chiffre d'affaires.",
  },
  {
    n: "02",
    title: "Certains projets vous coûtent plus qu'ils ne rapportent. Vous ne savez pas lesquels.",
    body: "Nous calculons la marge de chaque projet en temps réel — coûts RH, rémunérations externes, coûts fixes, dépenses IA — et nous la recalculons à chaque dépense. Vous corrigez la dérive pendant le projet, pas au bilan de fin d'année : chez Anatole, cela représente 5 à 10 % de marge brute gagnés sur l'année.",
  },
  {
    n: "03",
    title: "Vos outils fonctionnent, mais ne se parlent pas.",
    body: "Votre nouvel ERP devient la source de vérité — il est connecté à vos calendriers, votre CRM, vos outils RH. Vous évitez la double saisie et les erreurs, et chaque chiffre du pilotage s'appuie sur la même donnée.",
  },
];

function Pains() {
  return (
    <section id="enjeux" className="lg:py-28 overflow-hidden py-[60px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">Les enjeux</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
            Trois angles morts qui coûtent de la marge aux studios.
          </h2>
        </Reveal>

        <StaggerGroup className="space-y-px" stagger={0.15}>
          {pains.map((p) => (
            <motion.article
              key={p.n}
              variants={staggerItem}
              className="group relative grid md:grid-cols-12 gap-8 py-12 lg:py-16 border-t border-border/60 last:border-b transition-colors hover:bg-accent/15"
            >
              <div className="absolute left-0 top-0 bottom-0 w-px bg-primary origin-top scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <div className="md:col-span-2">
                <div className="text-sm font-display font-medium text-primary tracking-wider transition-transform duration-300 ease-out group-hover:translate-x-2">
                  {p.n}
                </div>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-xl md:text-2xl font-medium leading-snug">{p.title}</h3>
              </div>
              <div className="md:col-span-4">
                <p className="text-secondary/70 leading-relaxed font-normal">{p.body}</p>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

type Step = {
  n: string;
  title: string;
  body: string;
  price?: string;
  items?: string[];
  note?: string;
};

const steps: Step[] = [
  {
    n: "01",
    title: "Audit",
    price: "4 000 € HT",
    body: "Plusieurs ateliers sur site pour cartographier vos process et vos données business, créer une architecture système, et dessiner une expérience utilisateur.",
    items: [
      "Interviews de la direction et des utilisateurs principaux (admins, chargés de production, etc.)",
      "Architecture du système (diagramme ERD)",
      "Workflows principaux (diagrammes swimlanes)",
      "Design de l'expérience utilisateur via des maquettes",
    ],
    note: "2 versions de chaque livrable, pour intégrer vos retours.",
  },
  {
    n: "02",
    title: "Co-construction",
    body: "Nous développons avec vous, par itérations courtes, uniquement les modules dont votre équipe a besoin. Vous validez à chaque étape — pas de développement figé sur un cahier des charges qui aura changé six mois plus tard.",
  },
  {
    n: "03",
    title: "Déploiement & formation",
    body: "Mise en production progressive, formation de vos équipes, et ajustements pendant les premières semaines d'usage réel — jusqu'à ce que l'outil colle vraiment à votre façon de travailler.",
  },
];

function Process() {
  return (
    <section id="methode" className="lg:py-28 bg-accent/10 overflow-hidden py-[60px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">Méthode</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
            Comment nous construisons votre ERP.
          </h2>
        </Reveal>

        <div className="relative mb-10 md:mb-14">
          <motion.div
            aria-hidden
            className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="hidden md:grid grid-cols-3 gap-10 lg:gap-12 relative">
            {steps.map((s, i) => (
              <div key={s.n} className="flex justify-start py-4">
                <div className="relative h-3 w-3">
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-primary/50"
                    initial={{ scale: 1, opacity: 0.6 }}
                    whileInView={{ scale: 2.4, opacity: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.1, delay: 0.4 + i * 0.15, ease: "easeOut" }}
                  />
                  <motion.span
                    className="relative block h-3 w-3 rounded-full bg-primary"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <StaggerGroup className="grid md:grid-cols-3 gap-10 lg:gap-12" stagger={0.15}>
          {steps.map((s) => (
            <motion.div key={s.n} variants={staggerItem} className="group relative">
              <div className="text-sm font-display font-medium text-primary tracking-wider mb-4 transition-transform duration-300 ease-out group-hover:translate-x-1">
                {s.n}
              </div>
              <div className="flex items-center flex-wrap gap-3 mb-3">
                <h3 className="text-xl md:text-2xl font-medium leading-snug transition-colors duration-300 group-hover:text-primary">
                  {s.title}
                </h3>
                {s.price && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {s.price}
                  </span>
                )}
              </div>
              <p className="text-secondary/70 leading-relaxed font-normal">{s.body}</p>
              {s.items && (
                <ul className="mt-5 space-y-2.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-secondary/70 leading-relaxed">
                      <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {s.note && (
                <p className="mt-5 text-sm text-secondary/50 italic">{s.note}</p>
              )}
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="relative py-20 lg:py-28 bg-secondary text-background overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full bg-primary/20 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-8 font-bold">Vision</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-background">
            Une production assistée par l'IA.
          </h2>
          <p className="mt-10 text-lg md:text-xl text-background/75 leading-relaxed font-normal">
            L'IA peut transformer votre manière de chiffrer un projet. D120 prépare dès aujourd'hui les outils qui permettront demain de lire un brief client, estimer les dépenses, et préparer le projet pour votre validation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="qui" className="py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">À propos</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">Qui est D120</h2>
          </Reveal>
          <div className="md:col-span-8 md:pt-2">
            <StaggerGroup className="space-y-6 text-lg text-secondary/80 leading-relaxed font-normal" stagger={0.15}>
              <motion.p variants={staggerItem}>
                Vincent a un TDAH. Depuis toujours, il ne supporte pas l'information éparpillée. Ingénieur de formation, commercial pendant 6 ans, il a développé par nécessité une obsession : <span className="text-secondary font-normal">centraliser, structurer, rendre lisible ce qui ne l'est pas.</span>
              </motion.p>
              <motion.p variants={staggerItem}>
                En découvrant la production audiovisuelle, il a trouvé son terrain : un secteur exigeant, en pleine mutation avec l'IA, et encore très dépendant d'Excel pour piloter des projets complexes.
              </motion.p>
              <motion.p variants={staggerItem}>
                D120 est né de cette rencontre, entre une méthode et un métier qui en avait besoin.
              </motion.p>
              <motion.div variants={staggerItem} className="pt-8">
                <motion.img
                  src={vincent}
                  alt="Vincent Dompeyre"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="h-32 w-32 rounded-full object-cover border-4 border-primary"
                />
              </motion.div>
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-primary overflow-hidden">
      <Reveal className="mx-auto max-w-6xl px-6 lg:px-10 py-16 lg:py-24 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-primary-foreground leading-tight">
          Parlons de votre studio.
        </h2>
        <div className="mt-12">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-secondary px-8 py-4 text-base font-medium text-background transition-all hover:bg-secondary/90 hover:shadow-2xl hover:-translate-y-0.5"
          >
            Prendre un rendez-vous
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary/60">
        <div>
          <span className="font-display font-medium text-secondary">D120</span> — <a href="mailto:vincent@d120.fr" className="hover:text-primary transition-colors">vincent@d120.fr</a>
        </div>
        <div>© {new Date().getFullYear()} D120. Tous droits réservés.</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Proof />
        <Results />
        <RoiCalculator ctaHref={CAL_URL} />
        <Pains />
        <Process />
        <DemoVideo />
        <Vision />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
