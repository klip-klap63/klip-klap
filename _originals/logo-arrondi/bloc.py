# Logo à plat : silhouette rectangulaire, angles nettement arrondis, aucune courbe d'ensemble.
# Chaque angle est arrondi un par un (congé), donc aucune partie fine de lettre ne disparaît.
import math,sys
from bombe import *
def conge(anneau,R,r,sens):
    c=list(Polygon(anneau).simplify(.15).exterior.coords)[:-1]; n=len(c)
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
def gabarit(L,C):
    # Le rectangle du bloc, avec ses quatre coins arrondis (rayon C)
    x0,y0,x1,y1=unary_union(L).bounds
    return arrondir(box(x0,y0,x1,y1),C,0)
def coins(L,C):
    # Lettres coupées par ce rectangle. Le dernier P n'a pas de matière dans le coin bas droit :
    # c'est le bas de sa panse qui prend l'arrondi.
    G=gabarit(L,C); fin=max(L,key=lambda g:(round(g.bounds[1]/50),g.bounds[2])); x0,y0,x1,y1=fin.bounds
    bas=fin.intersection(box(x1-150,0,x1-140,2000)).bounds[3]
    masque=arrondir(box(x0-400,y0-400,x1,bas),C,0).union(box(x0-400,y0-400,x1-C*1.3,y1+9))
    return [(g.intersection(masque) if g is fin else g).intersection(G) for g in L],G,masque,fin
def dessiner(L,R,C,r=12):
    L,G,masque,fin=coins(L,C); O=unary_union(L)
    # Dernier passage : adoucit la pointe laissée là où un coin du bloc rejoint le bord d'une lettre
    lisse=lambda g: arrondir(g,17,0)
    F=unary_union([lisse(rond(g,R,r)) for g in L])
    B=lisse(rond(corps_plein(O,34).intersection(G),R,r)).union(F).union(ponts(O,34).intersection(G))
    return F,[(c,net(g)) for c,g in couches(F,B,COUL,PAS)]
if __name__=='__main__':
    # R : angles des lettres ; C : coins du bloc ; RP : angles des P (les bords du bloc restent droits entre les mots)
    import bombe; os.makedirs('rond',exist_ok=True)
    def sortir(nom,L,R,C):
        s=ecrire(dessiner(L,R,C)[1]); open(f'rond/{nom}.svg','w').write(s); print(nom,re.search('viewBox="0 0 ([^"]*)"',s)[1],len(s))
    bombe.RP=50; L=bombe.lettres()
    sortir('klipklap-face-dore-bloc',L,34,122)
    sortir('klipklap-face-dore-bloc-ligne',[af.translate(g,1258+125,-320) if g.bounds[1]>300 else g for g in L],34,92)
