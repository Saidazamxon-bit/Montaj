from film import *
S=build(1080,1920);pose(S,'A0');O=D.objects;Q=[]
for i in range(int(8.5*120)):putphone(O['tel'],i/120);C.view_layer.update();Q.append([[round(x,6),round(y,6)] for x,y,_ in quad(S,O)])
json.dump(Q,open(H+'/poza.json','w'))
