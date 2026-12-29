// Bruitages du site, fabriqués à la volée (aucun fichier audio) : papier, petits coups de bois, clap.
// Volumes volontairement très bas. Pour tout monter ou baisser d'un coup : VOLUME.
export const VOLUME = 0.9;

export function creerSons(ctx: BaseAudioContext, vers: AudioNode) {
  const maitre = ctx.createGain();
  maitre.gain.value = VOLUME;
  const frein = ctx.createDynamicsCompressor(); // plusieurs bruits en même temps ne s'additionnent pas trop
  frein.threshold.value = -20;
  maitre.connect(frein).connect(vers);

  const souffle = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = souffle.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  /** Froissement : du souffle filtré qui passe d'une couleur à une autre. */
  function papier(t: number, duree: number, de: number, a: number, force: number, montee = 0.3) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = souffle;
    f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(a, t + duree);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(force, t + duree * montee);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    s.connect(f).connect(g).connect(maitre);
    s.start(t, Math.random() * 1.2, duree + 0.02);
  }
  /** Petit coup rond, comme un doigt sur du bois. */
  function coup(t: number, hauteur: number, duree: number, force: number) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(hauteur, t); o.frequency.exponentialRampToValueAtTime(hauteur * 0.7, t + duree);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(force, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    o.connect(g).connect(maitre);
    o.start(t); o.stop(t + duree + 0.02);
  }

  // Frottement de la souris : un souffle continu, muet tant que rien ne bouge
  const boucle = ctx.createBufferSource(), couleur = ctx.createBiquadFilter(), main = ctx.createGain();
  boucle.buffer = souffle; boucle.loop = true;
  couleur.type = 'bandpass'; couleur.Q.value = 0.7; couleur.frequency.value = 900;
  main.gain.value = 0;
  boucle.connect(couleur).connect(main).connect(maitre);
  boucle.start();

  const gamme = [196, 220, 262, 294, 330]; // cinq notes qui vont toujours ensemble
  let rang = 0;
  const hasard = (v: number) => v * (0.94 + Math.random() * 0.12);

  return {
    titre(t: number) { papier(t, 0.36, 500, 2100, 0.075, 0.55); coup(t + 0.2, gamme[rang++ % 5], 0.2, 0.05); },
    survol(t: number) { coup(t, hasard(880), 0.035, 0.016); },
    klip(t: number) { papier(t, 0.022, 3200, 2400, 0.09, 0.1); coup(t, 420, 0.06, 0.06); },
    klap(t: number) { papier(t, 0.03, 2200, 1500, 0.09, 0.1); coup(t, 280, 0.08, 0.07); },
    ouvrir(t: number) { papier(t, 0.52, 380, 1900, 0.085, 0.4); },
    fermer(t: number) { papier(t, 0.42, 1900, 380, 0.075, 0.25); },
    prendre(t: number) { papier(t, 0.12, 1200, 2800, 0.07, 0.4); },
    poser(t: number, force = 1) { papier(t, 0.1, hasard(1700), 700, 0.075 * force, 0.12); coup(t + 0.01, hasard(150), 0.09, 0.07 * force); },
    battre(t: number) { for (let i = 0; i < 9; i++) papier(t + i * 0.032, 0.045, hasard(2400), 1500, 0.05, 0.2); },
    vue(t: number) { papier(t, 0.018, 2600, 2000, 0.022, 0.15); },
    /** vitesse : de 0 (immobile) à 1 (geste rapide) */
    frotter(t: number, vitesse: number) {
      main.gain.setTargetAtTime(vitesse * 0.026, t, vitesse ? 0.05 : 0.09);
      couleur.frequency.setTargetAtTime(700 + vitesse * 1500, t, 0.06);
    },
  };
}
export type Sons = ReturnType<typeof creerSons>;
