// LOGO ET COULEURS DU SITE : le seul endroit à modifier.
// Les couleurs sont celles du fichier SVG du logo, de la face vers le fond du relief.
// Pour tester une autre version : copier ses fichiers dans public/logo/<nom>/,
// ajouter une entrée ci-dessous (`arrondi` : rayon des blocs du site, en pixels, assorti au logo), puis changer `logoActif`. Les icônes d'onglet (public/favicon*,
// klipklap-k-*.png) et l'image de partage (og-default.jpg) sont des fichiers à remplacer à la main.

const dore = {
  face: '#F5C800',
  relief1: '#D09400',
  relief2: '#A86F00',
  relief3: '#784F00',
  relief4: '#472F08',
  relief5: '#1E1608',
};

export const logos = {
  // Version d'origine, angles vifs : copie exacte du fichier LOGO_FINAL
  dore: { fichier: '/logo/dore/klipklap-face-dore.svg', largeur: 1370, hauteur: 732, arrondi: 0, couleurs: dore },
  // Mêmes lettres, mêmes couches et mêmes couleurs, angles arrondis
  doreArrondi: { fichier: '/logo/dore-arrondi/klipklap-face-dore-arrondi.svg', largeur: 1370, hauteur: 732, arrondi: 14, couleurs: dore },
  // Silhouette générale bombée, mêmes couches et mêmes couleurs
  doreBombe: { fichier: '/logo/dore-bombe/klipklap-face-dore-bombe.svg', largeur: 1368, hauteur: 769, arrondi: 14, couleurs: dore },
  // À plat, bloc rectangulaire, angles nettement arrondis
  doreRond: { fichier: '/logo/dore-rond/klipklap-face-dore-rond.svg', largeur: 1370, hauteur: 732, arrondi: 14, couleurs: dore },
  // Le bloc entier est un rectangle aux quatre coins arrondis
  doreBloc: { fichier: '/logo/dore-bloc/klipklap-face-dore-bloc.svg', largeur: 1370, hauteur: 732, arrondi: 14, couleurs: dore },
  // Même bloc, lettres équilibrées à l'œil entre les deux mots
  doreEgal: { fichier: '/logo/dore-egal/klipklap-face-dore-egal.svg', largeur: 1370, hauteur: 732, arrondi: 14, couleurs: dore },
  // Un seul K, un seul L, un seul P, copiés à l'identique dans les deux mots ; I et A de même largeur (logo actuel)
  doreJumeau: { fichier: '/logo/dore-jumeau/klipklap-face-dore-jumeau.svg', largeur: 1370, hauteur: 732, arrondi: 14, couleurs: dore },
  // Courbe générale légère, lettres d'origine
  doreDoux: { fichier: '/logo/dore-doux/klipklap-face-dore-doux.svg', largeur: 1368, hauteur: 769, arrondi: 14, couleurs: dore },
};

export const logoActif = logos.doreJumeau;
/** Le même logo sur une seule ligne, pour la grande ouverture de l'accueil. */
export const logoLigne = { fichier: '/logo/dore-jumeau/klipklap-face-dore-jumeau-ligne.svg', largeur: 2753, hauteur: 412 };

/** Relief en escalier de 1px : mêmes bandes et même angle (bas gauche) que le logo. */
export function relief(epaisseurBande: number): string {
  const ombres: string[] = [];
  for (let bande = 1; bande <= 5; bande++) {
    for (let px = 1; px <= epaisseurBande; px++) {
      const d = (bande - 1) * epaisseurBande + px;
      ombres.push(`${-d}px ${d}px 0 var(--relief${bande})`);
    }
  }
  return ombres.join(',');
}

export const variablesCss =
  ':root{' +
  Object.entries(logoActif.couleurs).map(([nom, valeur]) => `--${nom}:${valeur}`).join(';') +
  `;--arrondi:${logoActif.arrondi}px;--extrusion-xs:${relief(1)};--extrusion-s:${relief(2)};--extrusion-m:${relief(4)}` +
  '}';
