"""Bulletins avalanche officiels au format CAAML v6 (SLF Suisse, AINEVA Vallée d'Aoste via EAWS) -> m/<massif>/bra_<voie>.json
Même format que bra.json du Mont-Blanc. Lancé par .github/workflows/bulletin.yml.  python robot/caaml.py"""
import json,urllib.request,datetime,re,os
NIV={'low':1,'moderate':2,'considerable':3,'high':4,'very_high':5}
TYP={'new_snow':'neige fraîche','wind_slab':'neige ventée','persistent_weak_layers':'sous-couches fragiles persistantes','wet_snow':'neige mouillée','gliding_snow':'avalanches de glissement','favourable_situation':'situation favorable'}
PHR={1:'Degré 1, faible.',2:'Degré 2, limité.',3:'Degré 3, marqué.',4:'Degré 4, fort.',5:'Degré 5, très fort.'}
# voie -> (source, région)
V={'cervin/hornli':('slf','CH-4222'),'cervin/lion':('it23','IT-23-AO-20'),'montblanc/gonella':('it23','IT-23-AO-22'),'montblanc/innominata':('it23','IT-23-AO-22')}  # AO-22 = Val Veny (Mont-Blanc côté italien)
def get(u):return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'montagnes-3d'}),timeout=60))
def txt(s):return re.sub(r'<[^>]+>',' ',s or '').replace('  ',' ').strip()
def lit(b):
    vt=b['validTime'];jour=(datetime.datetime.fromisoformat(vt['endTime'].replace('Z','+00:00'))-datetime.timedelta(hours=1)).date().isoformat()
    pub=b.get('publicationTime') or vt['startTime'];R=b.get('dangerRatings',[])
    haut=bas=0;alt=None
    for r in R:
        n=NIV.get(r['mainValue'],0);e=r.get('elevation',{})
        if 'lowerBound' in e:haut=max(haut,n);alt=int(re.sub(r'\D','',e['lowerBound']) or 0) or alt
        elif 'upperBound' in e:bas=max(bas,n);alt=int(re.sub(r'\D','',e['upperBound']) or 0) or alt
        else:haut=max(haut,n);bas=max(bas,n)
    if not bas:bas=haut
    if not haut:haut=bas
    if haut==bas:alt=None
    P=b.get('avalancheProblems',[]);types=list(dict.fromkeys(TYP.get(p['problemType'],p['problemType']) for p in P if p['problemType']!='favourable_situation'))
    pl=[int(re.sub(r'\D','',p.get('elevation',{}).get('lowerBound','0')) or 0) for p in P if p['problemType']=='wind_slab']
    ti=txt(b.get('highlights') or b.get('avalancheActivity',{}).get('highlights') or (P[0].get('customData',{}).get('CH',{}).get('coreZoneText') if P else ''))
    t=b.get('tendency') or [];su=None
    if t and t[0].get('tendencyType') in('decreasing','steady','increasing'):
        d=t[0]['tendencyType'];su={'jour':(datetime.date.fromisoformat(jour)+datetime.timedelta(days=1)).isoformat(),'indice':max(1,min(5,haut+{'decreasing':-1,'steady':0,'increasing':1}[d]))}
    return {'redige':pub[:10],'jour':jour,'titre':ti,'haut':haut,'bas':bas,'alt':alt,'phrase':PHR.get(haut,''),'types':types,'plaques':min(pl) if pl else None,'suite':su,'source':'SLF' if 'CH' in str(b.get('customData',{})) else 'AINEVA Valle d\'Aosta'}
def main():
    src={}
    try:src['slf']=get('https://aws.slf.ch/api/bulletin/caaml/fr/json')['bulletins']
    except Exception as e:print('SLF',e)
    for k in range(2):
        d=(datetime.date.today()+datetime.timedelta(days=1-k)).isoformat()
        try:src['it23']=get(f'https://static.avalanche.report/eaws_bulletins/{d}/{d}-IT-23.fr.json')['bulletins'];break
        except Exception as e:print('IT23',d,e)
    for v,(s,reg) in V.items():
        for b in src.get(s,[]):
            if any(r['regionID'].startswith(reg) for r in b['regions']):
                o=lit(b);f=f"m/{v.split('/')[0]}/bra_{v.split('/')[1]}.json";json.dump(o,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1);print(v,o['jour'],o['haut'],o['bas'],o['alt'],o['types']);break
if __name__=='__main__':main()
