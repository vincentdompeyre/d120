// Hypothèses du calculateur de gain. Sources : retours d'Anatole Studio (client pilote, France)
// et hypothèses RH par pays (à ajuster ici, elles s'affichent aussi dans la page).
export type Pays = "FR" | "CH";

export const ROI = {
  // Gain de marge brute, en proportion du chiffre d'affaires (5 à 10 points) — chiffre donné par le client.
  gainMargeMin: 0.05,
  gainMargeMax: 0.1,
  // Temps gagné par chargé de production — mesuré chez Anatole Studio.
  heuresGagneesParJour: 1.5,
  joursTravaillesParAn: 220,
  // Valeurs proposées par défaut dans le calculateur.
  caParDefautM: 3,
  chargesDeProdParDefaut: 4,
} as const;

// Valorisation du temps : coût employeur = salaire brut × coefficient, ramené aux heures travaillées par an.
export const PAYS = {
  FR: {
    nom: "France",
    devise: "€",
    deviseCA: "M€",
    salaireBrutParDefaut: 40000,
    coefficientCoutEmployeur: 1.45,
    heuresAnnuelles: 1607, // durée légale annuelle
  },
  CH: {
    nom: "Suisse",
    devise: "CHF",
    deviseCA: "M CHF",
    // Salaire médian OFS 2024 (enquête sur la structure des salaires) : 7 024 CHF brut par mois, × 12.
    salaireBrutParDefaut: 84288,
    // AVS/AI/APG 5,3 %, assurance-chômage 1,1 %, allocations familiales, accidents et prévoyance
    // professionnelle : surcoût de 13 à 15 % du brut (retenu : 14 %).
    coefficientCoutEmployeur: 1.14,
    heuresAnnuelles: 1900, // environ 41 h par semaine sur 46 semaines
  },
} as const;

export function gainMarge(chiffreAffaires: number) {
  return {
    min: chiffreAffaires * ROI.gainMargeMin,
    max: chiffreAffaires * ROI.gainMargeMax,
  };
}

export function gainTemps(nbChargesDeProd: number, salaireBrutAnnuel: number, pays: Pays = "FR") {
  const { coefficientCoutEmployeur, heuresAnnuelles } = PAYS[pays];
  const heures = nbChargesDeProd * ROI.heuresGagneesParJour * ROI.joursTravaillesParAn;
  const coutHoraire = (salaireBrutAnnuel * coefficientCoutEmployeur) / heuresAnnuelles;
  return {
    heures,
    montant: heures * coutHoraire,
    postes: heures / heuresAnnuelles,
  };
}

export const arrondir = (valeur: number, pas: number) => Math.round(valeur / pas) * pas;

// Espaces insécables : le montant ne se coupe jamais en fin de ligne.
export const formatNombre = (valeur: number) =>
  Math.round(valeur).toLocaleString("fr-FR").replace(/\s/g, " ");

export const formatMontant = (valeur: number, pays: Pays = "FR") =>
  pays === "CH" ? `CHF ${formatNombre(valeur)}` : `${formatNombre(valeur)} €`;
