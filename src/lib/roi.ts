// Hypothèses du calculateur de gain. Sources : retours d'Anatole Studio (client pilote)
// et hypothèses RH courantes (à ajuster ici, elles s'affichent aussi dans la page).
export const ROI = {
  // Gain de marge brute, en proportion du chiffre d'affaires (5 à 10 points) — chiffre donné par le client.
  gainMargeMin: 0.05,
  gainMargeMax: 0.1,
  // Temps gagné par chargé de production — mesuré chez Anatole Studio.
  heuresGagneesParJour: 1.5,
  joursTravaillesParAn: 220,
  // Valorisation : coût employeur = salaire brut × coefficient, ramené à la durée légale annuelle.
  coefficientCoutEmployeur: 1.45,
  heuresAnnuelles: 1607,
  // Valeurs proposées par défaut dans le calculateur.
  caParDefautMEuros: 3,
  chargesDeProdParDefaut: 4,
  salaireBrutParDefaut: 40000,
} as const;

export function gainMarge(chiffreAffaires: number) {
  return {
    min: chiffreAffaires * ROI.gainMargeMin,
    max: chiffreAffaires * ROI.gainMargeMax,
  };
}

export function gainTemps(nbChargesDeProd: number, salaireBrutAnnuel: number) {
  const heures = nbChargesDeProd * ROI.heuresGagneesParJour * ROI.joursTravaillesParAn;
  const coutHoraire = (salaireBrutAnnuel * ROI.coefficientCoutEmployeur) / ROI.heuresAnnuelles;
  return {
    heures,
    euros: heures * coutHoraire,
    postes: heures / ROI.heuresAnnuelles,
  };
}

export const arrondir = (valeur: number, pas: number) => Math.round(valeur / pas) * pas;

// Espaces insécables : le montant ne se coupe jamais en fin de ligne.
export const formatNombre = (valeur: number) =>
  Math.round(valeur).toLocaleString("fr-FR").replace(/\s/g, " ");

export const formatEuros = (valeur: number) => `${formatNombre(valeur)} €`;
