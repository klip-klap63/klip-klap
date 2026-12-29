// Mouvement commun à toutes les pages : défilement fluide, tirages flottants, pied de page dévoilé.
// Rien de tout cela ne démarre si « réduire les animations » est actif.
import Lenis from 'lenis';

export const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lenis = calme ? null : new Lenis({ lerp: 0.1, anchors: true });
export const borne = (v: number) => Math.min(1, Math.max(0, v));

const auDefilement: (() => void)[] = [];
/** Appelé à chaque image où la page a bougé (et après un redimensionnement). */
export function surDefilement(f: () => void) { auDefilement.push(f); dernier = -1; }
let dernier = -1;

if (lenis) {
  document.documentElement.classList.add('defile');

  // Tirages : ils suivent légèrement la souris et le défilement, chacun à sa profondeur.
  const flottants = Array.from(document.querySelectorAll<HTMLElement>('[data-flotte]')).map((el) => ({ el, k: Number(el.dataset.flotte), vu: false }));
  const io = new IntersectionObserver((es) => es.forEach((e) => { flottants.find((f) => f.el === e.target)!.vu = e.isIntersecting; }), { rootMargin: '120px' });
  flottants.forEach((f) => io.observe(f.el));
  let sx = 0, sy = 0, x = 0, y = 0;
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', (e) => { sx = e.clientX / innerWidth - 0.5; sy = e.clientY / innerHeight - 0.5; }, { passive: true });
  }

  const ecran = document.getElementById('ecran'), pied = document.getElementById('pied')!;
  // Fin de page : l'écran se resserre et découvre le pied
  surDefilement(() => {
    const q = borne(1 - (pied.parentElement!.getBoundingClientRect().bottom - innerHeight) / pied.offsetHeight);
    if (ecran) ecran.style.clipPath = `inset(0 ${(q * 1.4).toFixed(3)}vw 0 round ${(q * 22).toFixed(1)}px)`;
    pied.style.transform = `translateY(${((q - 1) * 34).toFixed(2)}%)`;
    pied.style.opacity = String(0.25 + q * 0.75);
  });

  const image = (t: number) => {
    lenis.raf(t);
    x += (sx - x) * 0.07; y += (sy - y) * 0.07;
    for (const f of flottants) {
      if (!f.vu) continue;
      const r = f.el.parentElement!.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2) / innerHeight - 0.5));
      f.el.style.translate = `${(x * f.k).toFixed(2)}px ${((y + p * 1.6) * f.k).toFixed(2)}px`;
    }
    if (scrollY !== dernier) { dernier = scrollY; auDefilement.forEach((f) => f()); }
    requestAnimationFrame(image);
  };
  addEventListener('resize', () => { dernier = -1; });
  requestAnimationFrame(image);
}
