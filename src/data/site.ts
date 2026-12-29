// Coordonnées et textes communs, repris à l'identique du site en ligne.

export const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Prestations' },
  { href: '/projets', label: 'Projets' },
  { href: '/contact', label: 'Contact' },
];

export const contact = {
  email: 'klipklap63@hotmail.com',
  telephone: '06 63 29 26 71',
  telephoneLien: 'tel:+33663292671',
  rue: '39 rue Jean Groslier',
  ville: '63140 Châtel-Guyon',
};

export const reseaux = [
  { label: 'Instagram', href: 'https://www.instagram.com/klip.klap__/' },
  { label: 'Facebook', href: 'https://www.facebook.com/p/KLIP-KLAP-100075680977037/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ronan-fayt-5a7227268/' },
];

export const signature = 'Vidéaste en Auvergne. Live multicam, drone, clips et films.';

export const atouts = [
  { valeur: 'LIVE', label: 'Multicam' },
  { valeur: 'DGAC', label: 'Télépilote diplômé' },
  { valeur: '360°', label: 'Prestation complète' },
];

export const apropos = [
  "Je conçois des images cinématographiques où le regard, le temps et le contraste occupent une place centrale. Mon travail consiste à transformer une intention en récit visuel, en croisant ma vision créative avec celle du client. À travers des projets pour des artistes, des événements, des entreprises, le sport ou l'automobile, je cherche à créer des images qui racontent, qui respirent, et qui laissent une trace.",
  "Basé à Châtel-Guyon, entre Riom et Clermont-Ferrand, j'interviens dans tout le Puy-de-Dôme et en Auvergne : Clermont, Vichy, Thiers, Issoire, et plus loin sur demande. Collectivités, organisateurs de festivals, clubs sportifs, entreprises, commerces ou artistes : je suis chaque projet de A à Z, de la préparation du tournage à la livraison des fichiers, montage et étalonnage compris.",
  "Je réalise des captations live multicaméra de concerts, de matchs et d'événements, avec diffusion en direct sur YouTube, Twitch ou Facebook, et des prises de vue aériennes en tant que télépilote diplômé DGAC. Je tourne aussi des clips musicaux, des films d'entreprise, des aftermovies et des contenus verticaux pour Instagram et TikTok. Un seul interlocuteur, un regard cinématographique, et des images pensées pour l'endroit où elles seront vues.",
];

export const photo = {
  src: '/images/ronan-fayt-videaste-drone-clermont-ferrand.webp',
  alt: 'Ronan Fayt, vidéaste et télépilote drone KLIP KLAP à Châtel-Guyon, près de Clermont-Ferrand',
  width: 1290,
  height: 1037,
};

// Cadre utile de chaque vidéo Vimeo : `image` = proportions de l'image filmée,
// `lecteur` = proportions du fichier (différentes quand des bandes noires sont incrustées).
const cadres: Record<string, { image: number; lecteur: number }> = {
  '1188800457': { image: 2.56, lecteur: 2.56 },
  '1188799527': { image: 0.5625, lecteur: 0.5625 },
  '1188799371': { image: 2.8, lecteur: 1.7778 },
};
export function cadre(vimeoId: string): string {
  const c = cadres[vimeoId] ?? { image: 1.7778, lecteur: 1.7778 };
  return `--image:${c.image};--lecteur:${c.lecteur}`;
}

// Clients et partenaires cités sur l'accueil. `projet` : page du projet réalisé, quand elle existe.
export const references: { nom: string; projet?: string }[] = [
  { nom: 'CPAM 63' },
  { nom: 'Vulcania' },
  { nom: 'SDIS 63' },
  { nom: 'Université Clermont Auvergne', projet: 'onyx-festival-2026-aftermovie' },
  { nom: 'SUC' },
  { nom: 'Idée Santé', projet: 'idee-sante-retours-formation' },
  { nom: 'Riom Forme', projet: 'riom-forme-pub-verticale' },
  { nom: 'Domatisme', projet: 'domatisme-header-site' },
  { nom: 'FC Châtel', projet: 'fc-chatel-rc-riorges-feminin' },
  { nom: 'Team SR63', projet: 'rediffusion-live-team-sr63' },
  { nom: 'Maison François Lassère', projet: 'maison-francois-lassere-10-ans-au-coeur-de-charroux' },
  { nom: 'Résidence Plaisance', projet: 'residence-plaisance' },
];
