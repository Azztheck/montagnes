"""Historique météo au sommet, jour par jour depuis 2021 -> m/<massif>/histo.json
Vent, froid, isotherme : archives des prévisions du modèle américain GFS (Open-Meteo), seul modèle avec les niveaux d'altitude sur toutes ces années.
Neige : précipitations horaires de la réanalyse (archive-api, même source toutes les années), comptées en neige quand l'isotherme 0° est à moins de 300 m au-dessus du sommet, 0,7 cm par mm.
Pas le « snowfall » tout fait : il est calculé à l'altitude moyenne de la maille, donc presque nul l'été. Derniers jours : précipitations GFS, refaits ensuite.
python robot/histo.py          ajoute les jours manquants (robot quotidien)
python robot/histo.py --tout   refait tout depuis 2021
Une ligne par jour : vent max au sommet 5h-15h (km/h), température mini 5h-15h (°C), neige du jour (cm), isotherme 0° max (m, /10)"""
import json,os,sys,time,datetime as D,urllib.request as U,urllib.error
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));DEB=D.date(2021,4,1)
M={'montblanc':(45.8326,6.8652,4806),'cervin':(45.9764,7.6586,4478)}
NV=[600,550,500]
VAR=','.join(f'{v}_{l}hPa' for l in NV for v in('temperature','wind_speed','geopotential_height'))+',precipitation,freezing_level_height'
def lire(u,cle):
    for k in range(5):
        try:return json.load(U.urlopen(U.Request(u,headers={'User-Agent':'montagnes-3d'}),timeout=50))[cle]
        except (urllib.error.URLError,TimeoutError):
            if k==4:raise
            time.sleep(3*(k+1))
def neige(la,lo,z,a,b):
    d=lire(f'https://archive-api.open-meteo.com/v1/archive?latitude={la}&longitude={lo}&elevation={z}&start_date={a}&end_date={b}&hourly=precipitation&timezone=Europe%2FParis','hourly');return {k:x for k,x in zip(d['time'],d['precipitation']) if x is not None}
def get(la,lo,z,a,b):
    u=f'https://historical-forecast-api.open-meteo.com/v1/forecast?latitude={la}&longitude={lo}&elevation={z}&start_date={a}&end_date={b}&models=gfs_seamless&hourly={VAR}&timezone=Europe%2FParis'
    return lire(u,'hourly')
def air(h,i,z):
    g=[h[f'geopotential_height_{l}hPa'][i] for l in NV]
    if None in g:return None
    k=0 if z<=g[1] else 1;f=min(1,max(0,(z-g[k])/(g[k+1]-g[k])));o=[]
    for v in('wind_speed','temperature'):
        p,q=h[f'{v}_{NV[k]}hPa'][i],h[f'{v}_{NV[k+1]}hPa'][i]
        if p is None or q is None:return None
        o.append(p+(q-p)*f)
    return o
def jours(h,z,N):
    o={}
    for i0 in range(0,len(h['time'])-23,24):
        J=[air(h,i,z) for i in range(i0+5,i0+16)];j=h['time'][i0][:10];pl=[N.get(h['time'][i],h['precipitation'][i]) for i in range(i0,i0+24)];fz=h['freezing_level_height'][i0:i0+24];n=None if None in pl or None in fz else sum(p*.7 for p,f in zip(pl,fz) if f<z+300);iso=[x for x in h['freezing_level_height'][i0:i0+24] if x is not None]
        if None in J or n is None or not iso:continue
        o[j]=[round(max(x[0] for x in J)),round(min(x[1] for x in J)),round(n,1),round(max(iso)/10)*10]
    return o
def lit(m):
    try:d=json.load(open(f'{R}/m/{m}/histo.json',encoding='utf8'));t=D.date.fromisoformat(d['debut']);return {(t+D.timedelta(i)).isoformat():x for i,x in enumerate(d['j']) if x}
    except FileNotFoundError:return {}
if __name__=='__main__':
    hier=D.date.today()-D.timedelta(1)
    for m,(la,lo,z) in M.items():
        J={} if '--tout' in sys.argv else lit(m);a=D.date.fromisoformat(max(J))-D.timedelta(10) if J else DEB
        while a<=hier:
            b=min(hier,a+D.timedelta(364));J.update(jours(get(la,lo,z,a,b),z,neige(la,lo,z,a,b)));a=b+D.timedelta(1)
        n=(D.date.fromisoformat(max(J))-DEB).days+1;L=[J.get((DEB+D.timedelta(i)).isoformat(),0) for i in range(n)]
        json.dump({'debut':DEB.isoformat(),'j':L},open(f'{R}/m/{m}/histo.json','w',encoding='utf8'),separators=(',',':'));print(m,n,'jours, manquants',L.count(0),'dernier',max(J))
