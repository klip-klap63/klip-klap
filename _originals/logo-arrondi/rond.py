# Logo à plat : silhouette rectangulaire, angles nettement arrondis, aucune courbe d'ensemble.
# Chaque angle est arrondi un par un (congé), donc aucune partie fine de lettre ne disparaît.
import math,sys
from bombe import *
def conge(anneau,R,r,sens):
    c=list(Polygon(anneau).simplify(.8).exterior.coords)[:-1]; n=len(c)
    if Polygon(c).exterior.is_ccw!=sens: c=c[::-1]
    out=[]
    for i in range(n):
        a,b,d_=c[i-1],c[i],c[(i+1)%n]
        u=(a[0]-b[0],a[1]-b[1]); v=(d_[0]-b[0],d_[1]-b[1]); lu,lv=math.hypot(*u),math.hypot(*v)
        cr=(b[0]-a[0])*(d_[1]-b[1])-(b[1]-a[1])*(d_[0]-b[0])
        tour=math.acos(max(-1,min(1,-(u[0]*v[0]+u[1]*v[1])/(lu*lv))))
        if tour<math.radians(24): out.append(b); continue
        ray=R if cr>0 else r
        t=min(ray*math.tan(tour/2),lu*.49,lv*.49,ray*1.5)
        p=(b[0]+u[0]/lu*t,b[1]+u[1]/lu*t); q=(b[0]+v[0]/lv*t,b[1]+v[1]/lv*t)
        # arc tangent (conique) entre p et q
        w=math.cos(tour/2)
        for k in range(17):
            s=k/16; e=(1-s)**2+2*w*s*(1-s)+s*s
            out.append(tuple(((1-s)**2*p[j]+2*w*s*(1-s)*b[j]+s*s*q[j])/e for j in (0,1)))
    return out
def rond(g,R,r=12):
    P=[]
    for p in get_parts(g):
        if p.area<200: continue
        P.append(Polygon(conge(p.exterior,R,r,True),[conge(h,min(R,15),r,True) for h in p.interiors if Polygon(h).area>120]).buffer(0))
    return unary_union(P)
def dessiner(L,R,r=12):
    O=unary_union(L); F=unary_union([rond(g,R,r) for g in L])
    B=rond(corps_plein(O,34),R,r).union(F).union(ponts(O,34))
    return F,[(c,net(g)) for c,g in couches(F,B,COUL,PAS)]
if __name__=='__main__':
    # Rayon des angles 48 ; panses des P en rectangle arrondi (84). Sorties : dossier rond/
    import bombe; bombe.RP=84; os.makedirs('rond',exist_ok=True)
    def sortir(nom,L,R=48):
        s=ecrire(dessiner(L,R)[1]); open(f'rond/{nom}.svg','w').write(s); print(nom,re.search('viewBox="0 0 ([^"]*)"',s)[1],len(s))
    L=bombe.lettres(); sortir('klipklap-face-dore-rond',L)
    sortir('klipklap-face-dore-rond-ligne',[af.translate(g,1258+125,-320) if g.bounds[1]>300 else g for g in L])
    k=rond(min(L,key=lambda g:g.bounds[0]+g.bounds[1]),48)
    open('rond/k.svg','w').write(ecrire(couches(k,k,['#D09400','#784F00','#1E1608'],22),carre=1.03))
