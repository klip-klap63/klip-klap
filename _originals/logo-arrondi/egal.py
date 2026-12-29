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
def egales(L_,A_,I_=None,mode='barres'):
    # K, L et P strictement identiques dans les deux mots, même largeur totale (1258).
    import bombe, shapely, numpy as np; bombe.RP=50
    G=sorted(bombe.lettres(),key=lambda g:(g.bounds[1]>300,g.bounds[0])); K,L1,I,P,K2,L2,A,P2=G
    def pousser(g,x0,x1,d):  # raccourcit (d<0) ou allonge la zone x0-x1, le reste ne se déforme pas
        def f(c):
            x=c[:,0]; return np.column_stack([np.where(x<=x0,x,np.where(x>=x1,x+d,x0+(x-x0)*(x1-x0+d)/(x1-x0))),c[:,1]])
        return shapely.transform(shapely.segmentize(g,4),f).buffer(0).simplify(.05)
    lp=1258-328-60-L_-A_                                   # largeur commune des P
    p=pousser(P,1135,1235,lp-376); p=af.translate(p,1364-p.bounds[2],0)
    l=pousser(L1,600,700,L_-318)
    a=af.scale(A,A_/369,1,origin=(678,0)); a=af.translate(a,454+L_+20-a.bounds[0],0)
    x0=454+L_+20; x1=x0+A_
    if mode=='barres': i=box(x0,6,x1,306).difference(unary_union([box(x0-1,6+88,(x0+x1)/2-62,306-88),box((x0+x1)/2+62,6+88,x1+1,306-88)]))
    else: i=box(x1-I_,6,x1,306); l1=pousser(L1,600,700,L_+A_-I_-318)
    bas=lambda g: af.translate(g,0,320)
    return [K,l if mode=='barres' else l1,i,p,bas(K),bas(l),a,bas(p)]
# Correction à l'œil : un I plein paraît plus gros qu'un A et raccourcit le L voisin.
# Le premier L est donc un peu plus long, le I un peu plus étroit et ses barres plus fines.
def optique(l1=240,i_=304,l2=222,a_=322,barre=82,fut=62):
    import bombe
    A=egales(222,322)  # K,L,I,P,K,L,A,P ; P commun conservé
    K,L,_,P,K2,L_b,Aa,P2=A
    def pousser(g,x0,x1,dd):
        import numpy as np, shapely
        def f(c):
            x=c[:,0]; return np.column_stack([np.where(x<=x0,x,np.where(x>=x1,x+dd,x0+(x-x0)*(x1-x0+dd)/(x1-x0))),c[:,1]])
        return shapely.transform(shapely.segmentize(g,4),f).buffer(0).simplify(.05)
    r=L.bounds[2]; u=(r-70,r-20)
    La=pousser(L,*u,l1-222); Lb=pousser(L_b,*u,l2-222)
    x0=La.bounds[2]+20; x1=P.bounds[0]-20
    I=box(x0,6,x1,306).difference(unary_union([box(x0-1,6+barre,(x0+x1)/2-fut,306-barre),box((x0+x1)/2+fut,6+barre,x1+1,306-barre)]))
    s=(P2.bounds[0]-20)-(Lb.bounds[2]+20); w=Aa.bounds[2]-Aa.bounds[0]
    Ab=af.scale(Aa,s/w,1,origin=(Aa.bounds[2],0))
    return [K,La,I,P,K2,Lb,Ab,P2]
if __name__=='__main__':
    os.makedirs('rond',exist_ok=True)
    def sortir(nom,L,R,C):
        s=ecrire(dessiner(L,R,C)[1]); open(f'rond/{nom}.svg','w').write(s); print(nom,re.search('viewBox="0 0 ([^"]*)"',s)[1],len(s))
    ligne=lambda L:[af.translate(g,1258+125,-320) if g.bounds[1]>300 else g for g in L]
    L=optique()
    sortir('klipklap-face-dore-egal',L,34,122); sortir('klipklap-face-dore-egal-ligne',ligne(L),34,92)
