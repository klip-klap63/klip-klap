# Logo sur une ligne : mêmes lettres, mêmes angles arrondis, mêmes couches de 20 unités, mêmes couleurs
from bombe import *
MOT=125
def rang(g): return af.translate(g,1258+MOT,-320) if g.bounds[1]>300 else g
if __name__=='__main__':
    L=[rang(g) for g in lire()]; O=unary_union(L)
    F=unary_union([arrondir(g,28,9) for g in L])
    B=arrondir(corps_plein(O,34),28,9).union(F).union(ponts(O,34))
    s=ecrire([(c,net(g)) for c,g in couches(F,B,COUL,PAS)]); open('gen/ligne.svg','w').write(s); print(s[40:64],s.count('<path'))
