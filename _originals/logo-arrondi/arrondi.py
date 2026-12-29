# Version arrondie du logo : même face, mêmes six couleurs, mêmes couches (20 unités par bande, bas gauche).
import re,sys,os
from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely import affinity as af, get_parts
SORTIE=os.path.expanduser('~/Desktop/logo-arrondi/'); os.makedirs(SORTIE,exist_ok=True)
SRC=os.path.expanduser('~/Pictures/KLIP_KLAP/LOGO_FINAL/klipklap-face-dore.svg')
COUL=['#D09400','#A86F00','#784F00','#472F08','#1E1608']; FACE='#F5C800'; PAS=20
def lire():
    s=open(SRC).read(); d=re.search(r'fill="#F5C800"[^>]*?d="([^"]*)"',s)[1]
    R=[Polygon([tuple(map(float,p.split())) for p in x.rstrip('Z').split('L')]).buffer(0) for x in d.split('M')[1:]]
    pleins=[r for r in R if not any(o is not r and o.contains(r.representative_point()) and o.area>r.area for o in R)]
    out=[]
    for p in pleins:
        for h in R:
            if h is not p and p.area>h.area and p.contains(h.representative_point()): p=p.difference(h)
        out.append(p)
    return out
def arrondir(g,ext,creux):
    q=dict(quad_segs=14)
    a=g.buffer(-ext,**q).buffer(ext,**q)          # angles sortants
    return a.buffer(creux,**q).buffer(-creux,**q) # angles rentrants
def tirer(g,n):
    dx,dy=-n,n; P=[g,af.translate(g,dx,dy)]
    for p in get_parts(g):
        for r in (p.exterior,*p.interiors):
            c=list(r.coords)
            for a,b in zip(c,c[1:]):
                q=Polygon([a,b,(b[0]+dx,b[1]+dy),(a[0]+dx,a[1]+dy)])
                if q.area>.001: P.append(q.buffer(.03))
    return unary_union(P)
def d(g):
    o=''
    for p in get_parts(g):
        if p.geom_type!='Polygon' or p.area<2: continue
        for r in (p.exterior,*p.interiors):
            if Polygon(r).area<2: continue
            c=list(r.simplify(.03).coords)[:-1]; o+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in c)+'Z'
    return o
def corps_plein(F,haut=2.5):
    # Bloc unique, comme le logo d'origine : interstices comblés, et un pont entre lettres sur chaque ligne de base
    from shapely.geometry import box
    q=dict(join_style=2,mitre_limit=3); P=[F.union(F.buffer(13,**q).buffer(-13,**q))]
    for yb in (306,626):
        iv=sorted((p.bounds[0],p.bounds[2]) for p in get_parts(F.intersection(box(-9,yb-2.5,9999,yb-.5))))
        for (a0,a1),(b0,b1) in zip(iv,iv[1:]):
            if 0<b0-a1<45: P.append(box(a1-3,yb-haut,b0+3,yb))
    return unary_union(P)
def ponts(F,haut):
    # Bord bas plein entre deux lettres voisines, d'un milieu de pied à l'autre
    from shapely.geometry import box
    P=[];B=corps_plein(F,haut)
    for yb in (306,626):
        iv=sorted((p.bounds[0],p.bounds[2]) for p in get_parts(F.intersection(box(-9,yb-2.5,9999,yb-.5))))
        for (a0,a1),(b0,b1) in zip(iv,iv[1:]):
            if 0<b0-a1<45: P.append(B.intersection(box((a0+a1)/2,yb-haut,(b0+b1)/2,yb)))
    return unary_union(P)
def sans_trous(g): return unary_union([Polygon(p.exterior) for p in get_parts(g)])
def couches(face,base,coul,pas):
    n=len(coul); L=[(FACE,face)]
    for i,c in enumerate(coul): L.append((c,tirer(base,pas*(i+1))))
    L[-1]=(L[-1][0],sans_trous(L[-1][1])); return L
def ecrire(L,marge=6,carre=None,fond=None):
    x0,y0,x1,y1=L[-1][1].bounds; w,h=x1-x0+2*marge,y1-y0+2*marge; ox,oy=marge-x0,marge-y0
    if carre: w=h=max(w,h)*carre; ox,oy=(w-(x1-x0))/2-x0,(h-(y1-y0))/2-y0
    corps=''.join(f'<path fill="{c}" fill-rule="evenodd" d="{d(af.translate(g,ox,oy))}"/>' for c,g in reversed(L))
    f=f'<rect width="{w:.0f}" height="{h:.0f}" fill="{fond}"/>' if fond else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img"><title>KLIP KLAP</title>{f}{corps}</svg>'
if __name__=='__main__':
    L=lire(); O=unary_union(L); B=corps_plein(O); EXT=26
    open(SORTIE+'recree.svg','w').write(ecrire(couches(O,B,COUL,PAS)))
    F=unary_union([arrondir(g,EXT,9) for g in L]); Br=arrondir(corps_plein(O,34),EXT,9).union(F).union(ponts(O,34))
    s=ecrire(couches(F,Br,COUL,PAS)); open(SORTIE+'arrondi.svg','w').write(s); print('logo',len(s),s[40:62])
    K=min(L,key=lambda g:g.bounds[0]+g.bounds[1]); k=arrondir(K,EXT,9)
    c3=['#D09400','#784F00','#1E1608']
    open(SORTIE+'k-fond.svg','w').write(ecrire(couches(k,k,c3,22),carre=1.5,fond='#F2EDE1'))
    open(SORTIE+'k.svg','w').write(ecrire(couches(k,k,c3,22),carre=1.03))
