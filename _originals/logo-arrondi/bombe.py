from arrondi import *
# SORTIE vient de arrondi.py : ~/Desktop/logo-arrondi
import shapely, numpy as np
from shapely.geometry import box
RP=88
X,Y=(106,1364),(6,626); CX,CY=735,316; RX,RY=629,310
def bomber(g,a,p,b):
    def f(c):
        u,v=(c[:,0]-CX)/RX,(c[:,1]-CY)/RY; U,V=np.clip(abs(u),0,1),np.clip(abs(v),0,1)
        return np.column_stack([CX+RX*u*(1-b*V**2.2),CY+RY*1.06*v*(1-a*U**p)])
    return shapely.transform(shapely.segmentize(g,3),f).buffer(0)
def ovale(n,mx=1.0,my=1.06):
    # Superellipse : entre le rectangle et l'ovale, elle donne la silhouette générale
    t=np.linspace(0,2*np.pi,720,endpoint=False); c,s=np.cos(t),np.sin(t)
    return Polygon(np.column_stack([CX+RX*mx*np.sign(c)*abs(c)**(2/n),CY+RY*my*np.sign(s)*abs(s)**(2/n)]))
def lettres():
    L=lire(); out=[]
    for g in L:
        x0,y0,x1,y1=g.bounds
        if x1>1300: # les deux P : panse en rectangle très arrondi, même fût, contre-forme recentrée
            pied=g.intersection(box(0,y1-6,2000,y1-4)).bounds; bas=g.intersection(box(x1-150,0,x1-140,2000)).bounds[3]
            tr=[Polygon(r).bounds for q in get_parts(g) for r in q.interiors][0]
            P=arrondir(box(x0,y0,x1,bas),RP,0).union(box(x0,y0,pied[2],y1)).union(box(x0,y0,x0+120,y1))
            m=(y0+bas)/2; h=min(tr[3]-tr[1],(bas-y0)-2*74)/2
            g=P.difference(arrondir(box(tr[0],m-h,tr[2],m+h),h*.8,0))
        out.append(g)
    return out
def net(g):
    # Retire les miettes et les bavures de moins d'une unité
    g=g.buffer(-.5).buffer(1).buffer(-.5)
    return unary_union([Polygon(p.exterior,[r for r in p.interiors if Polygon(r).area>120]) for p in get_parts(g) if p.area>120])
def logo(a,p,b,n,ext,creux=9):
    L=lettres(); O=unary_union(L); M=ovale(n)
    F=unary_union([arrondir(bomber(g,a,p,b).intersection(M),ext,creux) for g in L])
    B=arrondir(bomber(corps_plein(O,34),a,p,b).intersection(M),ext,creux).union(F).union(bomber(ponts(O,34),a,p,b).intersection(M))
    return F,[(c,net(g)) for c,g in couches(F,B,COUL,PAS)]
if __name__=='__main__':
    # bombé, puissance, resserrement haut/bas, silhouette (2 = ovale, grand = rectangle), rayon des angles
    s=ecrire(logo(.18,2.6,.05,4.0,28)[1]); open(SORTIE+'bombe.svg','w').write(s); print(s[40:64],s.count('<path'))
    # Version légère (logo actif) : courbe réduite, lettres d'origine sans retouche des P
    lettres=lire
    s=ecrire(logo(.07,2.6,.02,6.5,28)[1]); open(SORTIE+'doux.svg','w').write(s)
