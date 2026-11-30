import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import {
  ROI,
  arrondir,
  formatEuros,
  formatNombre,
  gainMarge,
  gainTemps,
} from "@/lib/roi";

const clamp = (valeur: number, min: number, max: number) => Math.min(max, Math.max(min, valeur));

// Accepte « 2,5 », « 2.5 » et les espaces ; une saisie invalide vaut 0.
const lire = (saisie: string) => {
  const nombre = Number(saisie.replace(",", ".").replace(/\s/g, ""));
  return Number.isFinite(nombre) ? nombre : 0;
};

const champ =
  "w-full rounded-xl border border-border bg-background px-4 py-3 pr-14 text-lg text-secondary transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/40";

function Champ({
  id,
  label,
  unite,
  value,
  onChange,
  max,
  step = 1,
}: {
  id: string;
  label: string;
  unite: string;
  value: string;
  onChange: (valeur: string) => void;
  max: number;
  step?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={champ}
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-secondary/60">
          {unite}
        </span>
      </div>
    </div>
  );
}

export function RoiCalculator({ ctaHref }: { ctaHref: string }) {
  const [ca, setCa] = useState(String(ROI.caParDefautMEuros));
  const [nbChargesDeProd, setNbChargesDeProd] = useState(String(ROI.chargesDeProdParDefaut));
  const [salaire, setSalaire] = useState(String(ROI.salaireBrutParDefaut));

  const caMEuros = clamp(lire(ca), 0, 500);
  const personnes = clamp(Math.round(lire(nbChargesDeProd)), 0, 200);
  const salaireBrut = clamp(lire(salaire), 0, 300000);

  const marge = gainMarge(caMEuros * 1_000_000);
  const temps = gainTemps(personnes, salaireBrut);
  const postes = Math.round(temps.postes * 10) / 10;

  return (
    <section id="calculateur" className="py-20 lg:py-28 bg-accent/20 border-y border-border/60 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-6 font-bold">
            Calculez votre gain
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
            Combien votre studio peut-il gagner ?
          </h2>
          <p className="mt-6 text-lg text-secondary/70 leading-relaxed font-medium">
            Deux chiffres suffisent pour estimer le gain, d'après les résultats constatés chez Anatole
            Studio.
          </p>
        </Reveal>

        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 lg:self-start rounded-2xl border border-border/60 bg-background p-6 lg:p-8 shadow-xl space-y-6">
            <Champ
              id="roi-ca"
              label="Chiffre d'affaires annuel"
              unite="M€"
              value={ca}
              onChange={setCa}
              max={500}
              step={0.1}
            />
            <input
              type="range"
              aria-label="Chiffre d'affaires annuel, curseur"
              min={0.5}
              max={20}
              step={0.1}
              value={clamp(caMEuros, 0.5, 20)}
              onChange={(e) => setCa(e.target.value)}
              className="w-full accent-primary -mt-3"
            />
            <Champ
              id="roi-personnes"
              label="Personnes en charge des productions"
              unite="pers."
              value={nbChargesDeProd}
              onChange={setNbChargesDeProd}
              max={200}
            />
            <details className="group text-sm text-secondary/70">
              <summary className="cursor-pointer select-none font-medium text-secondary hover:text-primary transition-colors">
                Hypothèses de calcul
              </summary>
              <div className="mt-4 space-y-4">
                <Champ
                  id="roi-salaire"
                  label="Salaire brut annuel moyen"
                  unite="€"
                  value={salaire}
                  onChange={setSalaire}
                  max={300000}
                  step={1000}
                />
                <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                  <li>Gain de marge brute : 5 à 10 % du chiffre d'affaires.</li>
                  <li>Temps gagné : 1h30 par jour et par personne, sur 220 jours travaillés.</li>
                  <li>Coût employeur : salaire brut × {String(ROI.coefficientCoutEmployeur).replace(".", ",")}, sur {formatNombre(ROI.heuresAnnuelles)} h par an.</li>
                </ul>
              </div>
            </details>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6" aria-live="polite">
            <div className="rounded-2xl border border-primary/30 bg-background p-6 lg:p-8 shadow-xl">
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">
                Gain de marge brute estimé
              </div>
              <div className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl font-medium text-secondary leading-tight">
                {caMEuros > 0 ? (
                  <>
                    {formatEuros(arrondir(marge.min, 1000))}
                    <span className="text-secondary/50"> à </span>
                    <span className="text-primary">{formatEuros(arrondir(marge.max, 1000))}</span>
                  </>
                ) : (
                  "—"
                )}
              </div>
              <p className="mt-3 text-secondary/70 leading-relaxed">
                par an, soit 5 à 10 % de votre chiffre d'affaires.
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-background p-6 lg:p-8 shadow-xl">
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">
                Temps libéré chez vos chargés de production
              </div>
              <div className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl font-medium text-secondary leading-tight">
                {personnes > 0 ? <>≈ {formatEuros(arrondir(temps.euros, 100))}</> : "—"}
              </div>
              <p className="mt-3 text-secondary/70 leading-relaxed">
                {personnes > 0 ? (
                  <>
                    de temps de travail libéré par an : {formatNombre(temps.heures)} h, soit{" "}
                    {String(postes).replace(".", ",")} poste{postes >= 2 ? "s" : ""} à temps plein.
                  </>
                ) : (
                  "Indiquez le nombre de personnes en charge des productions."
                )}
              </p>
            </div>

            <p className="text-sm text-secondary/60 leading-relaxed">
              Estimation indicative, fondée sur les résultats constatés chez Anatole Studio, client
              pilote de D120. Elle n'a pas de valeur contractuelle : vos gains réels dépendent de votre
              organisation.
            </p>
            <div>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                Affinez votre ROI avec nous
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                  <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
