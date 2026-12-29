// Flipbook : un projet pointé fait défiler trois images de sa vidéo. Au doigt, c'est celui du milieu de l'écran.
// Les images ne sont demandées qu'à ce moment-là.
import { calme } from './mouvement';

function jouer(a: HTMLElement) {
  const base = a.querySelector<HTMLImageElement>('.tirage img');
  const id = base?.src.match(/\/vi\/([\w-]+)\//)?.[1];
  if (!base || !id) return () => {};
  let vues = Array.from(base.parentElement!.querySelectorAll<HTMLImageElement>('.vue'));
  if (vues[0]?.dataset.id !== id) {
    vues.forEach((v) => v.remove());
    vues = [1, 2, 3].map((n) => {
      const v = base.cloneNode() as HTMLImageElement; // garde les styles de la page
      v.classList.add('vue'); v.dataset.id = id; v.alt = ''; v.loading = 'eager';
      v.removeAttribute('onerror');
      v.src = `https://img.youtube.com/vi_webp/${id}/maxres${n}.webp`;
      base.after(v);
      return v;
    });
  }
  let i = -1;
  const suite = () => {
    const pretes = vues.filter((v) => v.complete && v.naturalWidth > 200);
    if (pretes.length < 2) return;
    i = (i + 1) % pretes.length;
    vues.forEach((v) => v.classList.toggle('vu', v === pretes[i]));
    dispatchEvent(new Event('kk:vue'));
  };
  suite();
  const h = setInterval(suite, 420);
  return () => { clearInterval(h); vues.forEach((v) => v.classList.remove('vu')); };
}

export function flipbook(cartes: HTMLElement[]) {
  if (calme) return;
  let courante: HTMLElement | null = null, arreter = () => {};
  const montrer = (a: HTMLElement | null) => {
    if (a === courante) return;
    arreter(); courante = a; arreter = a ? jouer(a) : () => {};
  };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cartes.forEach((a) => {
      a.addEventListener('pointerenter', () => montrer(a));
      a.addEventListener('pointerleave', () => montrer(null));
      a.addEventListener('focus', () => montrer(a));
      a.addEventListener('blur', () => montrer(null));
    });
    return;
  }
  let attente = 0;
  addEventListener('scroll', () => {
    clearTimeout(attente);
    attente = window.setTimeout(() => {
      montrer(cartes.find((a) => {
        const r = a.querySelector('.tirage')!.getBoundingClientRect();
        return r.width && r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.5 && r.left < innerWidth * 0.5 && r.right > innerWidth * 0.5;
      }) ?? null);
    }, 160);
  }, { passive: true });
}
