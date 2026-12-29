// Quand jouer les bruitages. Les navigateurs interdisent tout son avant un premier clic ou une touche :
// d'ici là le site reste muet, et rien n'est gardé en attente.
import { creerSons, type Sons } from './sons';

const CLE = 'kk_son';
const lire = () => { try { return localStorage.getItem(CLE); } catch { return null; } };
const bouton = document.getElementById('son')!;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
let actif = lire() ? lire() === 'oui' : !calme;
let ctx: AudioContext | null = null, sons: Sons | null = null;

function montrer() { bouton.setAttribute('aria-pressed', String(actif)); }
function reveiller() {
  if (!actif) return;
  if (!ctx) {
    // Sur iPhone : respecte le bouton silencieux et ne coupe pas la musique en cours
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = 'ambient';
    ctx = new AudioContext({ latencyHint: 'interactive' });
    sons = creerSons(ctx, ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
type Simple = Exclude<keyof Sons, 'frotter' | 'poser'>;
function jouer(nom: Simple) { if (pret()) sons![nom](ctx!.currentTime); }
const pret = () => actif && ctx?.state === 'running';

montrer();
// Page suivante : certains navigateurs autorisent le son tout de suite si on a déjà cliqué sur le site
try { if (sessionStorage.getItem(CLE)) reveiller(); } catch {}
const premier = () => { reveiller(); try { sessionStorage.setItem(CLE, '1'); } catch {} };
for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, premier, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) ctx?.suspend(); else if (ctx && actif) ctx.resume().catch(() => {});
});

bouton.addEventListener('click', () => {
  actif = !actif;
  try { localStorage.setItem(CLE, actif ? 'oui' : 'non'); } catch {}
  montrer();
  if (!actif) { ctx?.suspend(); return; }
  reveiller();
  ctx!.resume().then(() => jouer('titre')).catch(() => {});
});

// Titres : un froissement et une note, une seule fois chacun
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting || !pret()) return;
  io.unobserve(e.target);
  jouer('titre');
}), { threshold: 0.6 });
document.querySelectorAll('h1, h2.titre, #t-projets').forEach((t) => io.observe(t));
// Liste des prestations de l'accueil : une touche légère à chaque ligne qui s'allume
document.querySelectorAll('.prestations li').forEach((li) =>
  new MutationObserver(() => { if (li.classList.contains('actif')) jouer('survol'); }).observe(li, { attributeFilter: ['class'] }));

// « Klip » quand on appuie, « klap » quand on relâche
const cliquable = 'a[href], button, summary, select, label';
const cible = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>(cliquable) ?? null;
let appuye: HTMLElement | null = null;
addEventListener('pointerdown', (e) => {
  if (e.button || e.pointerType !== 'mouse') return;
  appuye = cible(e);
  if (appuye) jouer(appuye.closest('.place') ? 'prendre' : 'klip');
}, { passive: true });
addEventListener('pointerup', () => {
  if (!appuye) return;
  if (appuye.closest('.place')) { if (pret()) sons!.poser(ctx!.currentTime); } else jouer('klap');
  appuye = null;
}, { passive: true });
// Au doigt, seulement si c'est un vrai toucher (pas un défilement)
addEventListener('click', (e) => { if ((e as PointerEvent).pointerType === 'touch' && cible(e)) jouer('klap'); }, { passive: true });

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let dessus: HTMLElement | null = null, dernier = 0, x = 0, y = 0, quand = 0, arret = 0;
  addEventListener('pointerover', (e) => {
    const c = cible(e);
    if (c === dessus) return;
    dessus = c;
    if (c && e.timeStamp - dernier > 60) { dernier = e.timeStamp; jouer('survol'); }
  }, { passive: true });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !pret()) return;
    const dt = e.timeStamp - quand;
    if (dt < 24) return;
    const v = dt > 200 ? 0 : Math.hypot(e.clientX - x, e.clientY - y) / dt; // pixels par milliseconde
    x = e.clientX; y = e.clientY; quand = e.timeStamp;
    sons!.frotter(ctx!.currentTime, Math.min(1, v / 3.2));
    clearTimeout(arret);
    arret = window.setTimeout(() => sons!.frotter(ctx!.currentTime, 0), 50);
  }, { passive: true });
}

// Menu du téléphone
const menu = document.getElementById('menu') as HTMLDialogElement;
new MutationObserver(() => {
  if (menu.classList.contains('part')) jouer('fermer'); else if (menu.open) jouer('ouvrir');
}).observe(menu, { attributeFilter: ['open', 'class'] });
document.querySelectorAll('details').forEach((x) => x.addEventListener('toggle', () => { if (x.open) jouer('prendre'); }));

// Page Projets : photos battues, distribuées, posées ; images du flipbook
document.getElementById('melanger')?.addEventListener('click', () => jouer('battre'));
addEventListener('kk:distribue', (e) => {
  if (!pret()) return;
  const { n, delai } = (e as CustomEvent<{ n: number; delai: number }>).detail;
  for (let i = 0; i < n; i++) sons!.poser(ctx!.currentTime + (delai + i * 75 + 330) / 1000, 0.5);
});
let posee = 0;
addEventListener('kk:pose', (e) => {
  if (!pret() || e.timeStamp - posee < 90) return;
  posee = e.timeStamp;
  sons!.poser(ctx!.currentTime + 0.4, 0.5);
});
addEventListener('kk:vue', () => jouer('vue'));
