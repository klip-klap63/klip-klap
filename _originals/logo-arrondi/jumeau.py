from egal import *
def jumelles(L_=240,barre=84,fut=61,R=34,RC=58,r=12,oeil=(1.3,1.12)):
    """K, L et P : un seul dessin chacun, copié dans les deux mots. I et A : même largeur."""
    A=egales(222,322); K,L,_,P,_,_,Aa,_=A
    import numpy as np, shapely
    q=L.bounds[2]; x0,x1=q-70,q-20; dd=L_-222
    f=lambda c: np.column_stack([np.where(c[:,0]<=x0,c[:,0],np.where(c[:,0]>=x1,c[:,0]+dd,x0+(c[:,0]-x0)*(x1-x0+dd)/(x1-x0))),c[:,1]])
    L=shapely.transform(shapely.segmentize(L,4),f).buffer(0).simplify(.05)
    a,b=L.bounds[2]+20,P.bounds[0]-20
    I=box(a,6,b,306).difference(unary_union([box(a-1,6+barre,(a+b)/2-fut,306-barre),box((a+b)/2+fut,6+barre,b+1,306-barre)]))
    Aa=af.scale(Aa,(b-a)/(Aa.bounds[2]-Aa.bounds[0]),1,origin=(Aa.bounds[2],0)); Aa=af.translate(Aa,b-Aa.bounds[2],0)
    lisse=lambda g: arrondir(g,17,0)
    K,L,I,P,Aa=[lisse(rond(g,R,r)) for g in (K,L,I,P,Aa)]
    # angles extérieurs plus ronds, les mêmes sur chaque K (dos) et chaque P (panse)
    kx,ky,_,kb=K.bounds; K=K.intersection(arrondir(box(kx,ky,kx+900,kb),RC,0))
    px,py,pr,pb=P.bounds; pan=P.intersection(box(pr-60,0,pr-50,2000)).bounds[3]
    P=P.intersection(arrondir(box(px-900,py,pr,pan),RC,0).union(box(px-900,py,pr-RC*1.5,pb)))
    # l'œil du A, un peu plus ouvert pour respirer comme celui du P
    g=max(get_parts(Aa),key=lambda z:z.area); h=Polygon(max(g.interiors,key=lambda z:Polygon(z).area))
    Aa=Polygon(g.exterior).difference(af.scale(h,*oeil,origin=h.centroid))
    # même largeur et même place que le I une fois les angles arrondis
    x,y,X_,Y_=Aa.bounds; Aa=af.translate(af.scale(Aa,(b-a)/(X_-x),300/(Y_-y),origin=(x,y)),a-x,6-y)
    # creux du K : un seul arrondi net, sans encoche
    K=K.buffer(9,quad_segs=32).buffer(-9,quad_segs=32)
    bas=lambda g: af.translate(g,0,320)
    return [K,L,I,P,bas(K),bas(L),bas(Aa),bas(P)]
def composer(L):
    # Socle de l'ombre : les lettres voisines sont soudées par des bords bien droits
    O=unary_union(L); S=[]
    for m in (L[:4],L[4:]):
        y0,y1=unary_union(m).bounds[1::2]
        for n in range(3):
            a,b=m[n].bounds[2],m[n+1].bounds[0]
            S.append(box(a-36,y1-46,b+36,y1))
        if m is not L and m[2].intersection(box(m[2].bounds[0],y0,m[2].bounds[2],y0+40)).bounds[2]>m[2].bounds[2]-5: S.append(box(m[2].bounds[2]-36,y0,m[3].bounds[0]+36,y0+46))
    if L[4].bounds[1]>300:  # deux étages : on soude aussi les fûts, et la fente entre les deux mots
        x=L[0].bounds[0]; p=L[3].bounds[0]
        S+=[box(x,240,x+112,392),box(L[1].bounds[0],260,L[1].bounds[0]+112,372),box(p,260,p+112,372),box(x,290,p+112,342)]
    B=unary_union([O]+S)
    return [(c,net(g)) for c,g in couches(O,B,COUL,PAS)]
ligne=lambda L:[af.translate(g,1258+125,-320) if g.bounds[1]>300 else g for g in L]
if __name__=='__main__':
    os.makedirs('jum',exist_ok=True); L=jumelles()
    for i,j,n in((0,4,'K'),(1,5,'L'),(3,7,'P')): print(n,'identiques',af.translate(L[i],0,320).symmetric_difference(L[j]).area<1e-6)
    print('I',L[2].bounds,'A',L[6].bounds,'largeurs mots',unary_union(L[:4]).bounds,unary_union(L[4:]).bounds)
    print('aires',[round(g.area/1000) for g in L])
    for n,X in(('bloc',L),('ligne',ligne(L))):
        open(f'jum/{n}.svg','w').write(ecrire(composer(X))); open(f'jum/{n}-noir.svg','w').write(ecrire([('#1E1608',unary_union(X))]))
