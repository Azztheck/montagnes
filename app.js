import { onglet as horaire, programme, ecrit } from 'v/horaire';
import { onglet as meteo } from 'm/meteo';
import { poseDate } from 'horaire_moteur';
import topo from './ui/topo.js?v=71';
import { refuges } from 'm/refuges';
import { corrige } from 'detail';
import { autres } from 'histo';
import * as THREE from 'three';
import { Nav } from './nav.js';
import { VIDEOS } from 'v/videos';
import * as P3 from 'v/pistes360';
import { PASSAGES } from 'v/passages';
import { MATOS } from 'v/matos';
import { materiel } from 'matos';
import { TECH, S as SRCT } from 'v/technique';
import { ZONES, SRC } from 'v/accidents';
import { CONF } from 'v/conf';
corrige(PASSAGES); const P360 = P3.P360; const MB = window.MB, VB = window.VB, MD = window.MD;
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
// réponse refusée (503, coupure) : on réessaie, jamais une page d'erreur lue comme du relief
async function sur(u, n = 4) { for (let i = 1; ; i++) { try { const r = await fetch(u, i > 1 ? { cache: 'reload' } : undefined); if (r.ok) return r; throw new Error(r.status + ' ' + u); } catch (e) { if (i >= n) throw e; await new Promise(f => setTimeout(f, 400 * 2 ** i * (.7 + .6 * Math.random()))); } } }
const [T, V] = await Promise.all([MD + 'tuiles.json?v=13', VB + 'voie.json?v=12'].map(f => sur(f).then(r => r.json())));
if (V.saisons) Object.assign(V, V.saisons[window.SAISON] || Object.values(V.saisons)[0]);
const N = T.n, S = T.s, NV = N + 1, petit = innerWidth < 900;
// repère : x = est, z = -nord, y = altitude, origine au centre
const PX = p => p[0] - S / 2, PZ = p => S / 2 - p[1];
const smooth = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const ren = new THREE.WebGLRenderer({ canvas: $('#vue'), antialias: true });
ren.setPixelRatio(Math.min(devicePixelRatio, petit ? 1.5 : 1.25));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(48, 1, 1, 75000);
let sale = 3; const redessine = (n = 3) => { sale = Math.max(sale, n); };
const ctl = new Nav(cam, ren.domElement, (x, z) => Math.max(sol(x, z), bati?.userData.toit(x, z) || 0), () => redessine(), S); let bati = null;

// ---------- lumière et terrain ----------
const vide = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); vide.needsUpdate = true;
const U = { hiver: { value: 1 }, pentes: { value: 0 }, sol: { value: new THREE.Vector3() }, solC: { value: new THREE.Color() }, amb: { value: new THREE.Color() }, brume: { value: new THREE.Color() },
  omA: { value: vide }, omB: { value: vide }, omK: { value: 0 }, pente: { value: vide }, sm: { value: null }, smM: { value: new THREE.Matrix4() }, smP: { value: new THREE.Vector4(0, 1, 0, 0) }, tRoche: { value: vide }, tNeige: { value: vide }, tParoi: { value: vide }, tDalle: { value: vide }, tEboulis: { value: vide }, masque: { value: vide }, masqueR: { value: new THREE.Vector4(1e9, 0, 1, 1) }, paroiOn: { value: new Float32Array(16) } };
const BRUIT = `
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*abs(bruit(p)*2.-1.);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.52;}return s;}`;
const VS = `attribute float pa;varying float vA;varying vec3 vP,vN;varying vec2 vU;void main(){vA=pa;vU=uv;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const TROU = `bool trou(){if(vA>.5)return false;vec2 q=vec2((vP.x-masqueR.x)/masqueR.z,1.-(vP.z-masqueR.y)/masqueR.w);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return false;int k=int(texture2D(masque,q).r*255.+.5);return k>0&&k<=16&&paroiOn[k-1]>.5;}`;
const FS = `precision highp float;uniform sampler2D map,omA,omB,pente,tRoche,tNeige;uniform highp sampler2D sm;uniform mat4 smM;uniform vec4 smP;uniform float hiver,pentes,omK;uniform vec3 sol,solC,amb,brume;varying vec3 vP,vN;varying vec2 vU;varying float vA;uniform sampler2D masque,tParoi,tDalle,tEboulis;uniform vec4 masqueR;uniform float paroiOn[16];${BRUIT}
${TROU}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 if(trou())discard;
 vec3 n=normalize(vN);if(vA>.5&&!gl_FrontFacing)n=-n;vec3 ph=texture2D(map,vU,vA>.5?0.:1.6*(1.-smoothstep(12.,90.,distance(cameraPosition,vP)))).rgb;
 float abrupt=vA>.5?1.-smoothstep(.45,.8,abs(n.y)):0.;vec2 g=vec2(vP.x/${S.toFixed(1)}+.5,.5-vP.z/${S.toFixed(1)});
 float d=distance(cameraPosition,vP),l=dot(ph,vec3(.3,.59,.11));
 float om=mix(texture2D(omA,g).r,texture2D(omB,g).r,omK);
 // ombres nettes autour de l'observateur
 if(smP.x>0.){vec3 q=(smM*vec4(vP+n*(.12+smP.y*2.2),1.)).xyz;vec2 bo=smoothstep(vec2(0.),vec2(.08),min(q.xy,1.-q.xy));float z=bo.x*bo.y;
  if(z>0.){float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=step(q.z-smP.z,texture2D(sm,q.xy+vec2(i,j)*smP.w*1.1).r);om=min(om,mix(1.,s/9.,z));}}
 // de près : textures de roche et de neige, sous les 20-50 cm mesurés
 float pres=1.-smoothstep(90.,420.,d),clR=.5,hN=.5;vec3 nR=n,nS=n;
 vec3 dx=dFdx(vP),dy=dFdy(vP);
 if(pres>0.){
  vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 b=vec3(0.);clR=0.;
  for(int k=0;k<2;k++){float e=k==0?.23:.041,f=k==0?.55:.45;vec3 q=vP*e+float(k)*.37,qx=dx*e,qy=dy*e;
   vec3 a=textureGrad(tRoche,q.zy,qx.zy,qy.zy).rgb,c=textureGrad(tRoche,q.xz,qx.xz,qy.xz).rgb,g3=textureGrad(tRoche,q.xy,qx.xy,qy.xy).rgb;
   clR+=f*(a.b*w.x+c.b*w.y+g3.b*w.z);a.rg=a.rg*2.-1.;c.rg=c.rg*2.-1.;g3.rg=g3.rg*2.-1.;
   b+=f*(w.x*vec3(0.,a.g,a.r)+w.y*vec3(c.r,0.,c.g)+w.z*vec3(g3.r,g3.g,0.));}
  nR=normalize(n+b*1.7*pres);clR=mix(.5,clR,pres);
  vec2 s=vP.xz*.115,u=mat2(.8,.6,-.6,.8)*vP.xz*.52;mat2 m=mat2(.8,.6,-.6,.8);
  vec3 a=textureGrad(tNeige,s,dx.xz*.115,dy.xz*.115).rgb,c=textureGrad(tNeige,u,m*dx.xz*.52,m*dy.xz*.52).rgb;
  float p2=1.-smoothstep(25.,220.,d);vec2 g4=((a.rg*2.-1.)*.75+(c.rg*2.-1.)*.4*(1.-smoothstep(8.,60.,d)))*p2;nS=normalize(n+vec3(g4.x,0.,-g4.y)*.62);hN=mix(.5,a.b,p2);
 }
 // photo : les ombres figées de la prise de vue sont éclaircies
 vec3 cl=ph/max(l,.03)*mix(pow(l,.62)*.92,l,smoothstep(.45,.8,l));
 cl=mix(vec3(dot(cl,vec3(.3,.59,.11)))*vec3(.98,.97,.96),cl,mix(1.,smoothstep(.05,.3,l),${(CONF.desat ?? 0).toFixed(2)}));
 ${CONF.roche ? `float sn=max(smoothstep(.70,.80,l),smoothstep(.0,.03,ph.b-ph.r)*smoothstep(.55,.7,l));cl=mix(cl*vec3(1.,.93,.84)*${CONF.roche.toFixed(2)},cl,sn);` : ''}
 // Mont-Blanc, plus de 4000 m, pente douce : une zone jaune ou brune de la photo aérienne est de la neige mal rendue
 float jn=${window.MASSIF === 'montblanc' ? 'smoothstep(3880.,4080.,vP.y)*smoothstep(.60,.76,n.y)*smoothstep(.0,.05,ph.r-ph.b)' : '0.'};cl=mix(cl,vec3(.83,.85,.88)*(.90+.12*l),jn);
 vec3 teinte=mix(vec3(1.),clamp(ph/max(l,.04),.75,1.3),.55);
 float det=smoothstep(.02,.45,l);
 vec3 roche=vec3(.21,.185,.165)*teinte*(.55+1.15*det)*(.25+1.5*clR);
 float vert=smoothstep(.0,.035,ph.g-max(ph.r,ph.b))*(1.-smoothstep(${CONF.vert[0].toFixed(1)},${CONF.vert[1].toFixed(1)},vP.y));
 float nphoto=smoothstep(.5,.72,l)*smoothstep(-.06,.02,ph.b-ph.r);
 float br=(bruit(vP.xz*.35)-.5)*.13+(bruit(vP.xz*.045)-.5)*.12+(.5-clR)*.55;
 float nei=smoothstep(.56,.70,n.y+br);nei=max(nei,nphoto*smoothstep(.3,.5,n.y));
 // en altitude la photo decide : neige claire ou bleutee = neige, meme en pente raide
 float vn=max(smoothstep(.26,.4,l),smoothstep(.015,.06,ph.b-ph.r)*smoothstep(.1,.18,l)),haute=smoothstep(${CONF.haute[0].toFixed(1)},${CONF.haute[1].toFixed(1)},vP.y);nei=mix(nei,max(vn,nei*smoothstep(.8,.92,n.y)),haute);
 nei*=1.-.72*vert*smoothstep(.0,1.,1.-smoothstep(.25,.45,l));
 vec3 neige=vec3(.74,.785,.85)*(.965+.05*bruit(vec2(vP.x*.06+vP.z*.02,vP.z*.22)));
 n=normalize(mix(nR,nS,nei));float nl=max(dot(n,sol),0.);
 neige*=.70+.22*hN;
 vec3 lum=solC*nl*om+amb*(.62+.38*n.y)+solC*.07*(1.-n.y)*max(sol.y,0.);
 vec3 cH=mix(roche,neige,nei)*lum;
 vec3 cP=pow(cl,vec3(2.2))*(.45+1.1*clR)*(solC*(.25+.75*nl)*mix(.45,1.,om)*.9+amb*.75);
 float raide=(1.-smoothstep(${(CONF.raide?.[0] ?? .3).toFixed(2)},${(CONF.raide?.[1] ?? .3).toFixed(2)}+.001,n.y))*${(CONF.raide ? 1 : 0).toFixed(1)};
${CONF.eboulis ? ` // sol de haute montagne : la photo donne la teinte et la clarte d'ensemble, l'eboulis (texture) le detail sous sa finesse
 float eb=smoothstep(${CONF.eboulis[0].toFixed(1)},${CONF.eboulis[1].toFixed(1)},vP.y+(bruit(vP.xz*.02)-.5)*160.)*(1.-raide)*(1.-hiver)*(1.-smoothstep(.015,.045,ph.g-max(ph.r,ph.b)));
 if(eb>.01){float gl=${CONF.eboulis[2] ? 'smoothstep(.55,.67,l)*smoothstep(-.05,-.015,ph.b-ph.r)' : 'smoothstep(.62,.78,l)*smoothstep(-.01,.03,ph.b-ph.r)'}${CONF.eboulis[2] ? `*smoothstep(${CONF.eboulis[2].toFixed(1)},${CONF.eboulis[3].toFixed(1)},vP.y)` : ''},pe=1.-smoothstep(60.,240.,d),L=dot(cl,vec3(.3,.59,.11));L=min(L,.36+(L-.36)*.38);vec3 nE=n;float to=1.;
  if(pe>0.){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;vec3 b=vec3(0.);float gr=0.,som=0.;mat2 m=mat2(.8,.6,-.6,.8);float bl=smoothstep(.4,.7,bruit(vP.xz*.06)),p3=1.-smoothstep(10.,38.,d);
   for(int k=0;k<3;k++){float e=k==0?.21:k==1?.063:.6,f=k==0?1.-.45*bl:k==1?.35+.75*bl:.6*p3;if(f<.01)continue;
    vec3 q=vP*e+float(k)*.37,qx=dx*e,qy=dy*e;if(k==1){q.xz=m*q.xz;qx.xz=m*qx.xz;qy.xz=m*qy.xz;}
    vec3 a=textureGrad(tEboulis,q.zy,qx.zy,qy.zy).rgb,c1=textureGrad(tEboulis,q.xz,qx.xz,qy.xz).rgb,g3=textureGrad(tEboulis,q.xy,qx.xy,qy.xy).rgb;
    gr+=f*(a.b*w.x+c1.b*w.y+g3.b*w.z);som+=f;a.rg=a.rg*2.-1.;c1.rg=c1.rg*2.-1.;g3.rg=g3.rg*2.-1.;if(k==1)c1.rg=c1.rg*m;
    b+=f*(w.x*vec3(0.,a.g,a.r)+w.y*vec3(c1.r,0.,-c1.g)+w.z*vec3(g3.r,g3.g,0.));}
   gr/=som;nE=normalize(n+b*1.1*pe);to=mix(1.,.08+2.2*gr*(.55+.8*gr),pe);L=mix(L,L*.65+.13,pe*.8);}
  vec3 ce=mix(vec3(L)*vec3(1.03,1.,.95),cl*L/max(dot(cl,vec3(.3,.59,.11)),.03),.3);
  vec3 cE=pow(ce,vec3(2.2))*.95*to*(solC*(.2+.8*max(dot(nE,sol),0.))*mix(.45,1.,om)*.9+amb*.75);cP=mix(cP,cE,eb*(1.-gl)*(1.-jn));}` : ''}
 float gL=.5; // pentes raides vues de loin : grandes masses et fissures, sinon la roche est une couleur unie
 if(raide>.01&&d>60.){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;float g1=0.;for(int k=0;k<3;k++){float e=k==0?.031:k==1?.0083:.0027;vec3 q=vP*e+float(k)*.29,qx=dx*e,qy=dy*e;g1+=(k==0?.4:.3)*(textureGrad(tRoche,q.zy,qx.zy,qy.zy).b*w.x+textureGrad(tRoche,q.xz,qx.xz,qy.xz).b*w.y+textureGrad(tRoche,q.xy,qx.xy,qy.xy).b*w.z);}gL=mix(.5,clamp(.5+(g1-.5)*2.1,0.,1.),smoothstep(60.,300.,d));}
 vec3 cR=vec3(.21,.185,.165)*(.7+.9*clR)*(.8+.2*(bruit(vP.xy*.07)+bruit(vP.zy*.07)))*mix(1.,.10+.80*gL,smoothstep(60.,300.,d))*mix(vec3(1.),(.62+.6*smoothstep(.1,.5,l))*clamp(mix(vec3(l),ph,.8)/max(l,.05),.8,1.2),smoothstep(60.,300.,d))*(.86+.28*smoothstep(.35,.65,bruit(vec2(vP.y*.045+bruit(vP.xz*.012)*2.5,dot(vP.xz,vec2(.004)))))) *lum;
 vec3 c=mix(mix(cP*${(CONF.photo ?? 1).toFixed(2)},cR,raide),mix(cH,cR,raide*.85),hiver);
 if(vA>.5){ // paroi laser : schiste en strates, grain fin ; la photo ne donne que la neige et la teinte d'ensemble
  vec3 flou=texture2D(map,vU,4.5).rgb;float lf=dot(flou,vec3(.3,.59,.11)),pr=1.-smoothstep(40.,160.,d);
  vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;vec3 b=vec3(0.);float gr=0.,som=0.,fis=1.,loin=smoothstep(60.,260.,d);
  mat2 in1=mat2(.94,.342,-.342,.94);
  for(int k=0;k<3;k++){ // 8 m (blocs), 2 m (dalles), 37 m (grandes masses, au loin)
   float e=k==0?.123:k==1?.52:.027,f=k==0?1.:k==1?.55*pr:.35+.5*loin;if(f<.01)continue;
   vec3 q=vP*e+float(k)*.41;vec2 ux=in1*q.zy,uy=q.xz,uz=in1*q.xy,xx=in1*dx.zy*e,xy=in1*dy.zy*e,yx=dx.xz*e,yy=dy.xz*e,zx=in1*dx.xy*e,zy=in1*dy.xy*e;vec3 A1,A2,A3;
   if(k==1){A1=textureGrad(tDalle,ux,xx,xy).rgb;A2=textureGrad(tDalle,uy,yx,yy).rgb;A3=textureGrad(tDalle,uz,zx,zy).rgb;}else{A1=textureGrad(tParoi,ux,xx,xy).rgb;A2=textureGrad(tParoi,uy,yx,yy).rgb;A3=textureGrad(tParoi,uz,zx,zy).rgb;}
   float cl=A1.b*w.x+A2.b*w.y+A3.b*w.z;gr+=f*cl;som+=f;fis*=mix(1.,smoothstep(.0,.55,cl),min(1.,f));A1.rg=(A1.rg*2.-1.)*in1;A2.rg=A2.rg*2.-1.;A3.rg=(A3.rg*2.-1.)*in1;b+=f*(w.x*vec3(0.,A1.g,A1.r)+w.y*vec3(A2.r,0.,A2.g)+w.z*vec3(A3.r,A3.g,0.));}
  gr/=som;vec3 nr=normalize(n+b*1.7);float nl2=max(dot(nr,sol),0.),creux=fis*.78+.22;
  vec3 ro=mix(vec3(.026,.028,.029),vec3(.158,.166,.164),smoothstep(.2,.85,gr))*mix(.78,1.22,smoothstep(.15,.6,lf));ro=mix(ro,ro*vec3(1.20,.97,.84),smoothstep(.5,.75,bruit(vP.xz*.09+vP.y*.08))*.7);ro=mix(ro,ro*vec3(.90,1.03,.95),smoothstep(.45,.75,bruit(vP.zy*.11))*.7);
  float sn2=smoothstep(.60,.68,mix(l,lf,abrupt*.6)+(gr-.45)*.35-abrupt*.45)*smoothstep(-.04,.0,ph.b-ph.r+.03);
  vec3 lr=solC*mix(nl2*om,(.25+.75*nl2)*mix(.45,1.,om)*.9,.35+.65*loin)+amb*(.55+.45*nr.y)+solC*.05*(1.-n.y)*max(sol.y,0.),ne=vec3(.60,.64,.70)*(solC*max(dot(nS,sol),0.)*om*.85+amb*(.7+.3*n.y))*(.85+.25*hN);
  vec3 c0=c*(.62+.76*gr);
  c=mix(mix(ro*creux*lr,ne,sn2),mix(ro*creux*lr,ne,max(sn2,smoothstep(.62,.76,n.y+(gr-.5)*.4))),hiver);
  c=mix(c,c0,loin*.85); // au loin : la teinte du relief voisin, sans couture
 }
 float a=texture2D(pente,g).r*255./2.8;
 vec3 pc=a<35.?vec3(1.,.72,.05):a<40.?vec3(1.,.27,.02):a<45.?vec3(.85,.04,.035):vec3(.34,.06,.72);
 c=mix(c,pc*(.35+dot(lum,vec3(.3))),pentes*.62*step(30.,a));
 c=mix(c,brume,1.-exp(-pow(d/30000.,1.35)));
 gl_FragColor=vec4(pow(aces(c),vec3(1./2.2)),1.);}`;

bati = refuges(S, U); scene.add(bati);

// index partagé : grille + jupes contre les fissures entre niveaux
const idx = (() => { const a = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = j * NV + i; a.push(p, p + 1, p + NV, p + 1, p + NV + 1, p + NV); }
  const b = NV * NV, bord = [k => k, k => (NV - 1) * NV + k, k => k * NV, k => k * NV + NV - 1];
  bord.forEach((f, e) => { for (let k = 0; k < N; k++) { const p = f(k), q = f(k + 1), r = b + e * NV + k, s = r + 1; a.push(p, r, q, q, r, s, p, q, r, q, s, r); } });
  return new THREE.BufferAttribute(new Uint16Array(a), 1); })();
const uvs = (() => { const a = new Float32Array((NV * NV + 4 * NV) * 2); let k = 0; const p = (i, j) => { a[k++] = (i + .0) / N; a[k++] = j / N; };
  for (let j = 0; j < NV; j++) for (let i = 0; i < NV; i++) p(i, j);
  for (let i = 0; i < NV; i++) p(i, 0); for (let i = 0; i < NV; i++) p(i, N); for (let i = 0; i < NV; i++) p(0, i); for (let i = 0; i < NV; i++) p(N, i);
  return new THREE.BufferAttribute(a, 2); })();
const tours = []; const cache = new Map(); let actifs = 0, image = 0; const file = [];
class Tuile {
  constructor(l, i, j) {
    this.l = l; this.i = i; this.j = j; this.k = `${l}_${i}_${j}`; this.c = S / 2 ** l; [this.zm, this.sc, this.zM] = T.t[this.k];
    this.x = i * this.c - S / 2; this.z = S / 2 - j * this.c; this.etat = 0; this.vu = 0;
    this.box = new THREE.Box3(new THREE.Vector3(this.x, this.zm, this.z - this.c), new THREE.Vector3(this.x + this.c, this.zM, this.z));
    this.enf = `${l + 1}_${2 * i}_${2 * j}` in T.t ? [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => [l + 1, 2 * i + a, 2 * j + b]) : null;
  }
  async charge() {
    const [b, im] = await Promise.all([sur(`${MD}tuiles/${this.k}.bin?v=13`).then(r => r.arrayBuffer()), sur(`${MD}tuiles/${this.k}.jpg`).then(r => r.blob()).then(b => createImageBitmap(b, { imageOrientation: 'flipY' }))]);
    await new Promise(f => tours.push(f)); // 2 tuiles prêtes par image, pour éviter les à-coups
    const h = new Uint16Array(b), W = N + 3, sc = this.sc, r = this.c / N, nb = NV * NV, P = new Float32Array((nb + 4 * NV) * 3), M = new Int16Array((nb + 4 * NV) * 4);
    for (let j = 0, k = 0; j < NV; j++) for (let i = 0; i < NV; i++, k++) {
      const q = (j + 1) * W + i + 1; P[3 * k] = i * r; P[3 * k + 1] = h[q] * sc; P[3 * k + 2] = -j * r;
      const nx = (h[q - 1] - h[q + 1]) * sc, nz = (h[q + W] - h[q - W]) * sc, ny = 2 * r, L = 32767 / Math.hypot(nx, ny, nz); M[4 * k] = nx * L; M[4 * k + 1] = ny * L; M[4 * k + 2] = nz * L;
    }
    const jupe = Math.max(1.5, r * 5), bord = [k => k, k => (NV - 1) * NV + k, k => k * NV, k => k * NV + NV - 1];
    bord.forEach((f, e) => { for (let k = 0; k < NV; k++) { const p = f(k), q = nb + e * NV + k; for (let c = 0; c < 3; c++) P[3 * q + c] = P[3 * p + c]; P[3 * q + 1] -= jupe; for (let c = 0; c < 4; c++) M[4 * q + c] = M[4 * p + c]; } });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(M, 4, true)); geo.setAttribute('uv', uvs); geo.setIndex(idx);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(this.c / 2, (this.zM - this.zm) / 2, -this.c / 2), Math.hypot(this.c * .71, (this.zM - this.zm) / 2) + jupe);
    const tex = new THREE.Texture(im); tex.flipY = false; tex.anisotropy = petit ? 4 : 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.needsUpdate = true; tex.onUpdate = () => { im.close(); tex.onUpdate = null; }; // l'image est sur la carte, on rend la RAM
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...U, map: { value: tex } }, vertexShader: VS, fragmentShader: FS }));
    this.mesh.position.set(this.x, this.zm, this.z); this.mesh.visible = false; this.mesh.matrixAutoUpdate = false; this.mesh.updateMatrix(); scene.add(this.mesh); this.P = P; this.etat = 2; redessine();
  }
  libere() { scene.remove(this.mesh); this.mesh.geometry.dispose(); const t = this.mesh.material.uniforms.map.value; t.image?.close?.(); t.dispose(); this.mesh.material.dispose(); this.mesh = this.P = null; this.etat = 0; }
}
const tuile = (l, i, j) => { const k = `${l}_${i}_${j}`; let t = cache.get(k); if (!t) cache.set(k, t = new Tuile(l, i, j)); return t; };
function pompe() {
  file.sort((a, b) => b.pr - a.pr);
  while (actifs < 10 && file.length) { const t = file.pop(); if (t.etat !== 1 || t.vu < image - 3 && t.l > 1) { if (t.etat === 1) t.etat = 0; continue; }
    actifs++; t.etat = 1.5; t.charge().catch(e => { console.error(t.k, e); t.etat = 0; }).finally(() => { actifs--; pompe(); }); }
}
const demande = (t, d) => { t.vu = image; t.pr = d / t.c; if (t.etat === 0) { t.etat = 1; file.push(t); } };
const fr = new THREE.Frustum(), mt = new THREE.Matrix4(); let finesse = petit ? 1.3 : 1.9; const nettete = p => Math.min(devicePixelRatio * (petit ? 1 : p ? 2 : 1.5), petit ? 1.75 : p ? 2 : 1.5);
let choisies = [];
function choisir(t) {
  t.vu = image; const d = t.box.distanceToPoint(cam.position), dedans = fr.intersectsBox(t.box);
  if (t.enf && d < t.c * finesse && (dedans || t.l < 4)) {
    const e = t.enf.map(a => tuile(...a)); e.forEach(x => { x.vu = image; if (x.etat < 2) demande(x, x.box.distanceToPoint(cam.position)); });
    if (e.every(x => x.etat === 2)) { e.forEach(choisir); return; }
  }
  if (t.etat === 2) { t.mesh.visible = dedans; choisies.push(t); }
}
function majTuiles() {
  image++; cam.updateMatrixWorld(); fr.setFromProjectionMatrix(mt.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  for (const t of cache.values()) if (t.etat === 2) t.mesh.visible = false;
  choisies = []; const rac = tuile(0, 0, 0); demande(rac, 0); choisir(rac); pompe();
  const max = petit ? 130 : 420, L = [...cache.values()].filter(t => t.etat === 2);
  if (L.length > max) L.filter(t => t.vu < image && t.l > 2).sort((a, b) => a.vu - b.vu).slice(0, L.length - max).forEach(t => t.libere());
}
const SMN = petit ? 1024 : 3072, rt = new THREE.WebGLRenderTarget(SMN, SMN, { depthTexture: new THREE.DepthTexture(SMN, SMN, THREE.UnsignedIntType) }), lum = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 6000), noir = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `precision highp float;varying vec3 vP;varying float vA;uniform sampler2D masque;uniform vec4 masqueR;uniform float paroiOn[16];${TROU}void main(){if(trou())discard;gl_FragColor=vec4(0.);}`, colorWrite: false, side: THREE.DoubleSide });
U.sm.value = rt.depthTexture;
function ombresNettes(haut, autres) { // carte d'ombre centrée devant l'observateur
  if (haut > 900 || U.sol.value.y < .02) { U.smP.value.x = 0; return; }
  const R = clamp(haut * 1.3, 130, 1000), pas = 2 * R / SMN, f = new THREE.Vector3(); cam.getWorldDirection(f); f.y = 0; f.normalize(); const c = cam.position.clone().addScaledVector(f, R * .72); c.y = sol(c.x, c.z);
  const s = U.sol.value, dr = new THREE.Vector3(0, 1, 0).cross(s).normalize(), ha = s.clone().cross(dr), a = Math.round(c.dot(dr) / pas) * pas, b = Math.round(c.dot(ha) / pas) * pas, k = c.dot(s);
  c.set(0, 0, 0).addScaledVector(dr, a).addScaledVector(ha, b).addScaledVector(s, k); lum.left = lum.bottom = -R; lum.right = lum.top = R; lum.position.copy(c).addScaledVector(s, 3000); lum.up.copy(ha); lum.lookAt(c); lum.updateProjectionMatrix(); lum.updateMatrixWorld();
  U.smM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(lum.projectionMatrix).multiply(lum.matrixWorldInverse); U.smP.value.set(1, pas, (.15 + pas) / 6000, 1 / SMN);
  const vus = choisies.map(t => t.mesh.visible); choisies.forEach(t => t.mesh.visible = true); const av = autres.map(o => o.visible); autres.forEach(o => o.visible = false);
  scene.overrideMaterial = noir; U.sm.value = null; ren.setRenderTarget(rt); ren.clear(); ren.render(scene, lum); ren.setRenderTarget(null); scene.overrideMaterial = null; U.sm.value = rt.depthTexture;
  choisies.forEach((t, i) => t.mesh.visible = vus[i]); autres.forEach((o, i) => o.visible = av[i]);
}
// ---------- vraies parois depuis le nuage laser (scripts/laser/) : elles remplacent la nappe là où le masque le dit ----------
let PAROIS = [], paroiD = petit ? 170 : 420;
if (CONF.paroi) sur(`${MB}paroi/${CONF.paroi}.json?v=2`).then(r => r.json()).then(async j => {
  const im = await createImageBitmap(await (await sur(`${MB}paroi/${CONF.paroi}.png?v=2`)).blob(), { imageOrientation: 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), tx = new THREE.Texture(im);
  Object.assign(tx, { flipY: false, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false, needsUpdate: true }); U.masque.value = tx; U.masqueR.value.set(...j.m);
  const tl = new THREE.TextureLoader(); [['tParoi', 'paroi'], ['tDalle', 'dalle']].forEach(([u, f]) => tl.load(`${MB}paroi/${f}.webp?v=2`, x => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; U[u].value = x; redessine(); }));
  PAROIS = j.p.map((p, n) => ({ n, p, etat: 0, box: new THREE.Box3(new THREE.Vector3(p.b[0], p.b[1], p.b[2]), new THREE.Vector3(p.b[3], p.b[4], p.b[5])) })); redessine();
}).catch(e => console.error('paroi', e));
async function paroiCharge(o) {
  o.etat = 1; const u = `${MB}paroi/${CONF.paroi}_${o.n}`, [b, im] = await Promise.all([sur(u + '.bin?v=2').then(r => r.arrayBuffer()), sur(u + '.jpg?v=2').then(r => r.blob()).then(b => createImageBitmap(b, { imageOrientation: 'flipY' }))]);
  const [ax, ay, az, ex, ey, ez, nv, ni] = new Float32Array(b, 0, 8), q = new Uint16Array(b, 32, nv * 3), t = new Uint8Array(b, 32 + nv * 6, ni * 3), P = new Float32Array(nv * 3), W = new Float32Array(nv * 2), A = new Uint8Array(nv).fill(255), I = new Uint32Array(ni), r = o.p;
  for (let i = 0; i < nv; i++) { const x = ax + q[3 * i] * ex, z = az + q[3 * i + 2] * ez; P[3 * i] = x - ax; P[3 * i + 1] = q[3 * i + 1] * ey; P[3 * i + 2] = z - az; W[2 * i] = (x - r.x) / r.c; W[2 * i + 1] = 1 - (z - r.z) / r.c; }
  for (let i = 0; i < ni; i++) I[i] = t[3 * i] | t[3 * i + 1] << 8 | t[3 * i + 2] << 16;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(W, 2)); g.setAttribute('pa', new THREE.BufferAttribute(A, 1, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeVertexNormals();
  const tex = new THREE.Texture(im); Object.assign(tex, { flipY: false, anisotropy: 8, minFilter: THREE.LinearMipmapLinearFilter, needsUpdate: true, onUpdate: () => { im.close(); tex.onUpdate = null; } });
  o.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, map: { value: tex } }, vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide })); o.mesh.position.set(ax, ay, az); o.mesh.visible = false; scene.add(o.mesh); o.etat = 2; redessine();
}
function majParois() { for (const o of PAROIS) { const d = o.box.distanceToPoint(cam.position); if (!o.etat && d < paroiD) paroiCharge(o).catch(e => { console.error('paroi', o.n, e); o.etat = 3; });
  if (o.etat === 2) { if (d > paroiD * 2.2 && petit) { scene.remove(o.mesh); o.mesh.geometry.dispose(); o.mesh.material.uniforms.map.value.dispose(); o.mesh.material.dispose(); o.mesh = null; o.etat = 0; U.paroiOn.value[o.n] = 0; continue; } const v = paroiTest && d < paroiD * 1.6; o.mesh.visible = v; U.paroiOn.value[o.n] = v ? 1 : 0; } } }
function sol(x, z) { // altitude du terrain le plus fin chargé
  const a = x + S / 2, b = S / 2 - z; if (a <= 0 || b <= 0 || a >= S || b >= S) return 0;
  for (let l = 8; l >= 0; l--) { const c = S / 2 ** l, i = a / c | 0, j = b / c | 0, t = cache.get(`${l}_${i}_${j}`);
    if (t?.etat === 2) { const u = clamp((a - i * c) / c * N, 0, N - .001), v = clamp((b - j * c) / c * N, 0, N - .001), p = u | 0, q = v | 0, f = u - p, g = v - q, y = (i, j) => t.P[3 * (j * NV + i) + 1];
      return t.zm + (y(p, q) * (1 - f) + y(p + 1, q) * f) * (1 - g) + (y(p, q + 1) * (1 - f) + y(p + 1, q + 1) * f) * g; } }
  return 0;
}

// ---------- ciel et soleil ----------
const ciel = new THREE.Mesh(new THREE.SphereGeometry(20000, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, haut: { value: new THREE.Color() } },
  vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `uniform vec3 haut,brume,solC,sol;varying vec3 d;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 n=normalize(d);vec3 c=mix(brume,haut,pow(clamp(n.y*2.2+.04,0.,1.),.55));float s=max(dot(n,sol),0.);c+=solC*(pow(s,900.)*3.+pow(s,12.)*.08);gl_FragColor=vec4(pow(aces(c),vec3(1./2.2)),1.);}` }));
ciel.frustumCulled = false; ciel.renderOrder = -1; scene.add(ciel);
// ---------- montagnes du fond, 7 à 66 km (Copernicus 30 m, scripts/lointain.py) ----------
fetch(MB + 'lointain.bin').then(r => r.ok ? r.arrayBuffer() : null).then(buf => {
  if (!buf) return; const H = new Int16Array(buf), NR = 170, NA = 1440, pa = petit ? 2 : 1, na = NA / pa, P = new Float32Array(NR * na * 3), I = new Uint32Array((NR - 1) * na * 6); let k = 0;
  for (let i = 0; i < NR; i++) for (let j = 0; j < na; j++) { const r = 7600 * Math.pow(66000 / 7600, i / (NR - 1)), a = j / na * 2 * Math.PI, o = (i * na + j) * 3; P[o] = Math.sin(a) * r; P[o + 1] = H[i * NA + j * pa]; P[o + 2] = -Math.cos(a) * r; }
  for (let i = 0; i < NR - 1; i++) for (let j = 0; j < na; j++) { const a = i * na + j, b = i * na + (j + 1) % na, c = a + na, d = b + na; I[k++] = a; I[k++] = b; I[k++] = c; I[k++] = b; I[k++] = d; I[k++] = c; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, neige: { value: window.SAISON === 'ete' ? 3050 : window.SAISON === 'printemps' ? 2100 : 1300 } }, vertexShader: `varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `precision highp float;uniform vec3 sol,solC,amb,brume;uniform float neige;varying vec3 vP,vN;${BRUIT}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){if(max(abs(vP.x),abs(vP.z))<${(S / 2 - 12).toFixed(1)})discard;vec3 n=normalize(vN);if(n.y<0.)n=-n;float z=vP.y,b=bruit(vP.xz*.004)*.6+bruit(vP.xz*.016)*.4;
 vec3 c=mix(vec3(.10,.15,.07),vec3(.20,.22,.11),smoothstep(1700.,2200.,z+b*300.));c=mix(c,vec3(.24,.225,.20),max(smoothstep(2300.,2800.,z+b*300.),smoothstep(.80,.62,n.y)));
 c=mix(c,vec3(.86,.89,.94),smoothstep(-120.,260.,z-neige+(b-.5)*700.-n.z*180.)*smoothstep(.42,.68,n.y+b*.12));
 c*=solC*max(dot(n,sol),0.)+amb*(.6+.4*n.y);float d=distance(cameraPosition,vP);c=mix(c,brume,1.-exp(-d/42000.));gl_FragColor=vec4(pow(aces(c),vec3(1./2.2)),1.);}` }));
  m.frustumCulled = false; scene.add(m); redessine();
});
const charg = new THREE.TextureLoader(), omb = new Map();
const tex = (u, mip) => { const t = charg.load(u, () => redessine()); t.generateMipmaps = !!mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.format = THREE.RedFormat; return t; };
const ombre = m => { if (!omb.has(m)) omb.set(m, tex(`${MD}${window.SOLEIL}/${m}.jpg`)); return omb.get(m); };
U.pente.value = tex(MD + 'pente.jpg', true);
for (const [k, f] of [['tRoche', 'roche.jpg'], ['tNeige', 'neige.jpg'], ...(CONF.eboulis ? [['tEboulis', 'eboulis.webp']] : [])]) charg.load(`lib/${f}`, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = petit ? 4 : 8; t.minFilter = THREE.LinearMipmapLinearFilter; U[k].value = t; t.needsUpdate = true; redessine(); });
const hm = m => `${m / 60 | 0}h${String(Math.round(m % 60)).padStart(2, '0')}`;
function soleil(m) {
  const L = V.soleil, k = clamp((m / 60 - L[0][0]) * 2, 0, L.length - 1.001), i = k | 0, f = k - i, alt = (L[i][1] * (1 - f) + L[i + 1][1] * f) * Math.PI / 180, az = (L[i][2] * (1 - f) + L[i + 1][2] * f) * Math.PI / 180;
  U.sol.value.set(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt));
  U.omA.value = ombre(L[i][0] * 60); U.omB.value = ombre(L[i + 1][0] * 60); U.omK.value = f;
  const j = smooth(clamp((alt * 57.3 + 1) / 14, 0, 1)), n = smooth(clamp((alt * 57.3 + 4) / 6, 0, 1));
  U.solC.value.setRGB(1.75, .85 + .75 * j, .38 + 1.02 * j).multiplyScalar(n * (.6 + .4 * j)); U.amb.value.setRGB(.16 + .1 * j, .22 + .13 * j, .37 + .17 * j).multiplyScalar(.55 + .45 * n);
  U.brume.value.setRGB(.42 - .08 * j, .38 + .13 * j, .46 + .28 * j).multiplyScalar(.5 + .5 * n); ciel.material.uniforms.haut.value.setRGB(.03, .09 + .05 * j, .26 + .14 * j).multiplyScalar(.5 + .5 * n);
  $('#ho').textContent = hm(m); redessine();
}

// ---------- la voie ----------
const lift = { value: 0 }, accid = { value: +!!ZONES.length };
ZONES.forEach(z => z.coul = z.n ? [.74, 0, .38] : [.42, .16, .95]); // morts comptés : framboise ; accidents mortels sans total : violet. Le reste garde l'orange
V.pts.forEach((p, i) => { const a = V.pts[i - 1], b = V.pts[i + 1]; if (a && b && p[2] - Math.max(a[2], b[2]) > 8) p[2] = (a[2] + b[2]) / 2; }); // pic d'un seul point dans le tracé
const PTS = V.pts.map(p => new THREE.Vector3(PX(p), p[2], PZ(p))), LON = (PTS.length - 1) * V.pas;
const RESTE = []; const surVoie = s => { const k = clamp(s / V.pas, 0, PTS.length - 1.001), i = k | 0; return PTS[i].clone().lerp(PTS[i + 1], k - i); };
// portions filmées en 360 : [début, fin, position exacte], mètres le long de la voie. Trous de moins de 20 m comblés, 30 m au moins pour qu'un plan fixe se voie
const FILME = (() => { const O = []; for (const sur of [0, 1]) { const I = Object.values(P360).flat().filter(p => !!p.sur === !!sur).map(p => { const s = p.k.map(k => k[1]); let a = Math.min(...s), b = Math.max(...s); const m = Math.max(0, 15 - (b - a) / 2); return [a - m, b + m]; }).sort((a, b) => a[0] - b[0]), U = []; for (const [a, b] of I) { const l = U.at(-1); if (l && a <= l[1] + 20) l[1] = Math.max(l[1], b); else U.push([a, b]); } O.push(...U.map(u => [clamp(u[0], 0, LON), clamp(u[1], 0, LON), sur])); } return O; })();
const film360 = { value: +!!FILME.length };
{ const n = PTS.length, F = new Float32Array(n * 2), M = new Float32Array(n * 2), P = new Float32Array(n * 6), A = new Float32Array(n * 6), B = new Float32Array(n * 6), C = new Float32Array(n * 2), Q = new Float32Array(n * 6), ix = [];
  for (let i = 0; i < n; i++) { const z = ZONES.find(z => i * V.pas >= z.s0 && i * V.pas < z.s1), q = z ? z.coul : [1, .3, .12]; Q.set(q, 6 * i); Q.set(q, 6 * i + 3); let f = 0; for (const [a, b, sur] of FILME) if (i * V.pas >= a - V.pas / 2 && i * V.pas <= b + V.pas / 2) f = Math.max(f, sur ? 2 : 1); F[2 * i] = F[2 * i + 1] = f; M[2 * i] = M[2 * i + 1] = i * V.pas; }
  for (let i = 0; i < n; i++) for (let s = 0; s < 2; s++) { const k = 2 * i + s; [[P, PTS[i]], [A, PTS[Math.max(0, i - 1)]], [B, PTS[Math.min(n - 1, i + 1)]]].forEach(([t, v]) => { t[3 * k] = v.x; t[3 * k + 1] = v.y + 1; t[3 * k + 2] = v.z; }); C[k] = s * 2 - 1; if (i < n - 1 && !s) ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('av', new THREE.BufferAttribute(A, 3)); g.setAttribute('ap', new THREE.BufferAttribute(B, 3)); g.setAttribute('cote', new THREE.BufferAttribute(C, 1)); g.setAttribute('zone', new THREE.BufferAttribute(Q, 3)); g.setAttribute('film', new THREE.BufferAttribute(F, 1)); g.setAttribute('met', new THREE.BufferAttribute(M, 1)); g.setIndex(ix);
  const m = (op, test, bias) => { const q = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: test, depthWrite: false, side: THREE.DoubleSide, uniforms: { r: ecran, lift, accid, film360, op: { value: op }, bias: { value: bias } },
    vertexShader: `attribute vec3 av,ap,zone;attribute float film,met;varying float vf,vm,vi;varying vec3 vz;uniform float accid,film360;attribute float cote;uniform vec2 r;uniform float bias,lift;varying float c;void main(){c=cote;vz=zone;float ep=3.+accid*(zone.g<.2?1.6:0.),e2=ep+film360*(film>.5?8.5:0.);vf=film;vm=met;vi=ep/e2;ep=e2;mat4 m=projectionMatrix*viewMatrix;vec4 p=m*vec4(position+vec3(0,lift,0),1.),a=m*vec4(av+vec3(0,lift,0),1.),b=m*vec4(ap+vec3(0,lift,0),1.);vec2 d=(b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*r;d=length(d)>1e-5?normalize(d):vec2(1,0);p.xy+=vec2(-d.y,d.x)*cote*ep/r*p.w;p.w+=0.;p.z-=bias*p.w;gl_Position=p;}`,
    fragmentShader: `uniform float op,accid,film360;varying float c,vf,vm,vi;varying vec3 vz;void main(){float a=abs(c),q=length(vec2(dFdx(vm),dFdy(vm))),T=exp2(ceil(log2(max(q*16.,.5)))),k=step(vi,.99)*film360,b=smoothstep(vi*.88,vi*1.06,a)*k,h=smoothstep(vi+(1.-vi)*.26,vi+(1.-vi)*.4,a)*k;float o=1.-smoothstep(mix(.8,.9,k),1.,a);if(vf<1.5)o*=mix(1.,step(fract(vm/T),.5),b);gl_FragColor=vec4(mix(mix(mix(vec3(1.,.3,.12),vz,accid),vec3(1.),b),vec3(0.,.6,1.),h),op*o);}` })); q.frustumCulled = false; q.renderOrder = 5; scene.add(q); };
  var ecran = { value: new THREE.Vector2(1, 1) }; m(.22, false, 0); m(1, true, .00035); }
const grimpeur = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0x0a84ff })); scene.add(grimpeur);

// positions des passages : on recale sur le point de la voie voulu
PASSAGES.forEach(p => { p.s = Math.min(p.s, LON); p.pos = surVoie(p.s); });
const REP = [["Aiguille du Goûter", 6.83124, 45.85095], ["Dôme du Goûter", 6.84347, 45.84258], ["Aiguille de Bionnassay", 6.81867, 45.83605], ["Mont Lachat", 6.79357, 45.8709]];

// ---------- étiquettes ----------
let LIEUX = []; fetch(MB + 'lieux.json').then(r => r.ok ? r.json() : []).then(l => { LIEUX = l.map(([nom, x, z, y, haut]) => { const e = document.createElement('div'); e.className = haut ? 'et som' : 'et val'; e.textContent = haut && y > 2000 ? `${nom}` : nom; e.style.display = 'none'; $('#etiq').append(e); return { nom, e, haut, p: new THREE.Vector3(x, y, z) }; }); redessine(); });
const etiq = PASSAGES.map((p, i) => { const e = document.createElement('div'); e.className = 'et'; e.textContent = p.nom; e.onclick = () => duo ? va(i) : aller(i); $('#etiq').append(e); return e; });
const v = new THREE.Vector3(); let noms = true, marche = null;
// glisser en partant d'un nom : c'est la 3D qui bouge, le nom ne se sélectionne pas ; un simple clic y va toujours
{ const E = $('#etiq'); let d = null; E.addEventListener('pointerdown', e => d = [e.clientX, e.clientY]); E.addEventListener('contextmenu', e => e.preventDefault()); E.addEventListener('dragstart', e => e.preventDefault());
  addEventListener('pointerup', () => d = null, true); E.addEventListener('pointermove', e => { if (!d || !e.buttons || Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 4) return; const o = { pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, button: e.buttons & 2 ? 2 : e.buttons & 4 ? 1 : 0, buttons: e.buttons, shiftKey: e.shiftKey, ctrlKey: e.ctrlKey, clientX: d[0], clientY: d[1] }; d = null; ren.domElement.dispatchEvent(new PointerEvent('pointerdown', o)); ren.domElement.dispatchEvent(new PointerEvent('pointermove', { ...o, clientX: e.clientX, clientY: e.clientY })); }); }
const badges = ZONES.filter(z => z.n).map(z => { const e = document.createElement('div'); e.className = 'et mort'; e.textContent = z.n + ' morts'; e.onclick = () => aller(PASSAGES.findIndex(p => p.id === z.id)); $('#etiq').append(e); return [e, surVoie((z.s0 + z.s1) / 2)]; });
function majEtiq() {
  const [w, h] = dims(), pris = [], ordre = PASSAGES.map((p, i) => [p.pos.distanceTo(cam.position) - (i === courant ? 1e6 : 0), i]).sort((a, b) => a[0] - b[0]);
  badges.forEach(([e, p]) => { v.copy(p); v.project(cam); const x = (v.x + 1) / 2 * w + 78, y = (1 - v.y) / 2 * h, ok = accid.value && !MISE.accueil && v.z < 1 && x > 20 && x < w - 20 && y > 60 && y < h - MISE.marge && !pris.some(q => Math.abs(q[0] - x) < 90 && Math.abs(q[1] - y) < 26); if (ok) { pris.push([x, y]); e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; } e.style.display = ok ? '' : 'none'; });
  const hautOn = enHaut(), B = S / 2 - 20;
  for (const [, i] of ordre) { const p = PASSAGES[i], e = etiq[i]; v.copy(p.pos); v.y += 12; const d = v.distanceTo(cam.position); let ok = noms && !MISE.accueil && !marche && d > 30 && !(hautOn && Math.abs(i - courant) > 1);
    if (ok) for (let k = 1; k < 24; k++) { const t = k / 24, x = cam.position.x + (v.x - cam.position.x) * t, z = cam.position.z + (v.z - cam.position.z) * t, y = cam.position.y + (v.y - cam.position.y) * t; if (sol(x, z) > y + 6 + d * .004) { ok = false; break; } }
    if (ok) { v.project(cam); const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h - 26; const bo = hautOn ? p.nom.length * 4 + 14 : 20; ok = v.z < 1 && x > bo && x < w - bo && y > (hautOn ? 62 : 40) && y < h - MISE.marge && !pris.some(q => Math.abs(q[0] - x) < 130 && Math.abs(q[1] - y) < 26); if (ok) { pris.push([x, y]); e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; } }
    e.style.display = ok ? '' : 'none'; }
  for (const L of LIEUX) { let ok = hautOn && noms; if (ok) { v.copy(L.p); v.y += 40; const d = v.distanceTo(cam.position); for (let k = 1; k < 30; k++) { const t = k / 30, x = cam.position.x + (v.x - cam.position.x) * t, z = cam.position.z + (v.z - cam.position.z) * t; if (Math.abs(x) > B || Math.abs(z) > B) continue; if (sol(x, z) > cam.position.y + (v.y - cam.position.y) * t + 25 + d * .004) { ok = false; break; } }
      v.project(cam); const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h - 16, l = L.nom.length * 4.6 + 60; ok &&= v.z < 1 && x > 50 && x < w - 50 && y > 62 && y < h - MISE.marge && !pris.some(q => Math.abs(q[0] - x) < l && Math.abs(q[1] - y) < 26); if (ok) { pris.push([x, y]); L.e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; } } L.e.style.display = ok ? '' : 'none'; }
}

// ---------- caméra ----------
// MISE : prise pour les interfaces de ui/ (rect = place de la 3D, trame = appelée quand quelque chose change)
// vitesse de lecture : vidéo 360, et avance automatique sans vidéo
let VT = 1; const vitesse = v => { if (v) { VT = v; vtMet(); redessine(); } return VT; }, vtMax = () => VL || !duo ? 4 : 2; // YouTube s'arrête à 2
const MISE = { rect: null, dx: 0, dy: 0, accueil: false, boite: null, marge: 90, trame: null };
let vol = null, courant = -1, posS = 0, duo = false; const touches = new Set();
const dims = () => MISE.rect ? MISE.rect(duo).slice(2) : duo ? petit ? [innerWidth, Math.round(innerHeight * .42)] : [Math.round(innerWidth / 2), innerHeight] : [innerWidth, innerHeight];
function poseVue(p) { const [az, d, h] = p.vue, a = az * Math.PI / 180, e = h * Math.PI / 180; const q = p.pos.clone().add(new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).multiplyScalar(d)); return q; }
function voler(q, c, t = 2200) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) t = 1; vol = { a: cam.position.clone(), b: q, ca: ctl.target.clone(), cb: c.clone(), t0: performance.now(), t, arc: Math.min(1200, cam.position.distanceTo(q) * .16) }; redessine(); }
function aller(i) { povOff(); arretMarche(); courant = i; const p = PASSAGES[i]; posS = p.s; voler(poseVue(p), p.pos); $$('#liste button').forEach((b, k) => { b.classList.toggle('on', k === i); if (k === i) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }); majInfo(); }
// CONF.vue = [azimut d'où l'on regarde, hauteur en degrés, premier passage montré] (scripts/vue_accueil.py)
function cadrage(vue = CONF.vue || [300, 22, 0]) { const [az, el, de] = vue, [w, h] = dims(), [bx, by, bw, bh] = MISE.boite?.() || [40, 40, w - 80, h - 80], a = az * Math.PI / 180, e = el * Math.PI / 180, n = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)), P = PASSAGES.slice(de).map(p => p.pos), c = P.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(P.length), k = new THREE.PerspectiveCamera(48, w / h, 1, 1e5), x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3(); let D = 4000;
  for (let i = 0; i < 70; i++) { k.position.copy(c).addScaledVector(n, D); k.lookAt(c); k.updateMatrixWorld(); const q = P.map(p => { const t = p.clone().project(k); return [(t.x + 1) / 2 * w, (1 - t.y) / 2 * h, t.z]; }); if (q.some(t => t[2] > 1)) { D *= 1.4; continue; }
    const X = q.map(t => t[0]), Y = q.map(t => t[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), m = 1.1 * D * Math.tan(24 * Math.PI / 180) / h; k.matrixWorld.extractBasis(x, y, z); c.addScaledVector(x, ((x0 + x1) / 2 - bx - bw / 2) * m).addScaledVector(y, -((y0 + y1) / 2 - by - bh / 2) * m); D *= clamp(Math.max((x1 - x0) / bw, (y1 - y0) / bh), .6, 1.6) ** .6; }
  const q = c.clone().addScaledVector(n, D), bas = sol(q.x, q.z) + 60; if (q.y < bas && el < 50) return cadrage([az, el + 3, de]); q.y = Math.max(q.y, bas); return [q, c]; } // caméra dans le relief : on monte
function ensemble() { povOff(); arretMarche(); courant = -1; posS = 0; MISE.accueil = true; const [q, c] = cadrage.base = cadrage(); voler(q, c); $$('#liste button').forEach(b => b.classList.remove('on')); majInfo(); }
// Recentrer : garde l'angle choisi et remet toute la voie (ou l'étape ouverte) à l'écran. ensemble() = point de vue de départ
function recentrer() { if (courant >= 0) return aller(courant); const d = cam.position.clone().sub(ctl.target), az = Math.atan2(d.x, -d.z) * 180 / Math.PI, el = clamp(Math.asin(d.y / d.length()) * 180 / Math.PI, 8, 80), [q, c] = cadrage([az, el, CONF.vue?.[2] || 0]); voler(q, c); }
// près : la vue est zoomée, on ne voit plus toute la voie. Deux seuils, sinon l'affichage clignote à la limite
let presOui = false; function pres() { const P = PASSAGES.slice(CONF.vue?.[2] || 0), [q] = cadrage.base ||= cadrage(), m = o => Math.min(...P.map(p => p.pos.distanceTo(o))), r = m(cam.position) / m(q); return presOui = r < (presOui ? .85 : .7); }
// ---------- POV : yeux à 1,75 m du sol ----------
// ---------- pendant la vidéo : la 3D vue d'en haut, comme un drone qui suit ----------
let haut = null; // la vidéo s'ouvre toujours sur la vue de dessus (duoOn)
const enHaut = () => !!(haut && duo && pov), FOV0 = () => MISE.fov || (petit ? 60 : 76), FOVV = () => 2 * Math.atan(Math.tan(FOV0() * RAD / 2) / zoomV) / RAD;
// molette (ou deux doigts) sur la vidéo : son champ, et rien d'autre ; bornes = ce que YouTube accepte, 30 à 120° sur le grand côté
let zoomV = 1; function zoomVideo(k) { const c = $('#vcadre'), g = Math.tan(FOV0() * RAD / 2) * Math.max(c.clientWidth, c.clientHeight) / Math.max(1, ren.domElement.clientHeight); zoomV = clamp(zoomV * k, Math.min(1, g / Math.tan(60 * RAD)), g / Math.tan(15 * RAD)); redessine(); }
function hautMet(o) { haut = o ? {} : null; taille(); redessine(); }
const cone = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(26 * 3), 3)), new THREE.MeshBasicMaterial({ color: 0xb3166b, transparent: true, opacity: .42, depthTest: false, side: THREE.DoubleSide }));
{ const ix = []; for (let i = 1; i < 25; i++) ix.push(0, i, i + 1); cone.geometry.setIndex(ix); cone.renderOrder = 6; cone.frustumCulled = false; cone.visible = false; } let coneA = 0;
function coneMet(a) { if (Math.abs(a - coneA) < .01) return; coneA = a; const P = cone.geometry.attributes.position; for (let i = 0; i < 25; i++) { const t = (i / 24 - .5) * a; P.setXYZ(i + 1, Math.sin(t), 0, -Math.cos(t)); } P.needsUpdate = true; }
scene.add(cone);
// mêmes contrôles que la vue normale (nav.js) : ici on ne fait que suivre le grimpeur, en décalant la caméra d'autant
// face à la pente, côté vallée ; sur le plat, derrière le grimpeur
function versVallee(x, z) { const r = 260, a = sol(x + r, z) - sol(x - r, z), b = sol(x, z + r) - sol(x, z - r); return Math.hypot(a, b) < 60 ? null : Math.atan2(-a, b); }
const DHAUT = 300; // réglé par Noé sur son écran (27/12) : 300 m, environ 25° au-dessus
function visee(H, p) { if (H.vu && H.vu.distanceTo(p) < 2) return; H.vu = p.clone(); const u = surVoie(Math.max(0, posS - 50)), w = surVoie(Math.min(LON, posS + 50)), n = versVallee(p.x, p.z), q = new THREE.Vector3(); H.va = n ?? Math.atan2(u.x - w.x, w.z - u.z); H.ve = n === null ? .8 : .45;
  for (; H.ve < 1.35; H.ve += .08) { const c = Math.cos(H.ve), s = Math.sin(H.ve); let ok = true; for (let i = 1; i < 31 && ok; i++) { const d = i * 10; q.set(p.x + Math.sin(H.va) * c * d, p.y + s * d + 1.5, p.z - Math.cos(H.va) * c * d); if (sol(q.x, q.z) > q.y) ok = false; } if (ok) break; } } // le relief cache le point : on regarde de plus haut
function camHaut(dt) {
  const H = haut, p = new THREE.Vector3(pov.x, pov.y, pov.z), pose = (a, e) => { const c = Math.cos(e); cam.position.set(Math.sin(a) * c, Math.sin(e), -Math.cos(a) * c).multiplyScalar(DHAUT).add(H.c); ctl.target.copy(H.c); H.az = a; H.el = e; }; if (!H.touche || !H.c) visee(H, p);
  if (ctl.doigts.size || ctl.reste || touches.size || vol) H.touche = true;
  if (!H.c || !H.touche && H.c.distanceTo(p) > 150) { H.c = p.clone(); ctl.reste = 0; ctl.vit.set(0, 0, 0); pose(H.va, H.ve); redessine(); }
  const a = H.c.clone(); H.c.lerp(p, H.c.distanceTo(p) > 150 ? 1 : 1 - Math.exp(-dt * 3)); a.subVectors(H.c, a); if (a.length() > .01) redessine();
  if (!H.touche) { const e = court(H.va - H.az), h = H.ve - H.el, k = 1 - Math.exp(-dt * .5); if (Math.abs(e) + Math.abs(h) > .01) redessine(); pose(H.az + e * k, H.el + h * (1 - Math.exp(-dt * 2))); }
  else if (!vol) { cam.position.add(a); ctl.target.add(a); ctl.piv?.add(a); }
  if (vol) cam.lookAt(ctl.target); else ctl.update(dt, touches);
  const d = cam.position.distanceTo(p), v = $('#vcadre'); coneMet(2 * Math.atan(Math.tan(FOVV() * RAD / 2) * v.clientWidth / Math.max(1, v.clientHeight)));
  cone.position.set(pov.x, pov.y + d * .004, pov.z); cone.rotation.y = -pov.lacet; cone.scale.setScalar(d * .2); }
let pov = null; const VIT = [1.5, 4, 10, 25, 60];
function povVitesse(i) { pov.v = clamp(i, 0, VIT.length - 1); $('#pvit').textContent = `${String(VIT[pov.v] * 3.6 | 0)} km/h`; }
function povPose(s) { const p = surVoie(s), a = surVoie(Math.min(LON, s + 25)), b = s > LON - 25 ? surVoie(s - 25) : null; pov.x = p.x; pov.z = p.z; pov.y = null; pov.lacet = b ? Math.atan2(p.x - b.x, -(p.z - b.z)) : Math.atan2(a.x - p.x, -(a.z - p.z)); pov.tang = clamp(Math.atan2(a.y - p.y, 25) * .6, -.4, .5); posS = s; courant = 0; PASSAGES.forEach((q, k) => { if (q.s <= s + 60) courant = k; }); videoSuit(); $('#pnom').textContent = PASSAGES[courant].nom; }
function povOn() { arretMarche(); touches.clear(); ctl.reste = 0; ctl.vit.set(0, 0, 0); ctl.doigts.clear(); vol = null; pov = { av: { p: cam.position.clone(), c: ctl.target.clone() }, auto: false, regard: 0 }; povVitesse(1); povPose(clamp(posS, 0, LON)); ctl.enabled = false; document.body.classList.add('pov'); $('#bpov').setAttribute('aria-pressed', true); cam.fov = 66; lift.value = -.75; $('#paide').hidden = false; clearTimeout(povOn.t); povOn.t = setTimeout(() => $('#paide').hidden = true, 6000); taille(); majInfo(); }
// fermer la vidéo : vue 3D normale au-dessus de l'endroit où on était (même angle si on avait déjà la vue de dessus)
function povOff() { if (!pov) return; const video = duo, garde = enHaut() && haut.c, ici = new THREE.Vector3(pov.x, pov.y, pov.z); duoOff(); let p = surVoie(posS), d = new THREE.Vector3(-Math.sin(pov.lacet), .55, Math.cos(pov.lacet)).multiplyScalar(260);
  if (garde) { d = cam.position.clone().sub(ctl.target); p = ctl.target.clone(); } else if (video) { const H = {}; visee(H, ici); const c = Math.cos(H.ve); p = ici; d.set(Math.sin(H.va) * c, Math.sin(H.ve), -Math.cos(H.va) * c).multiplyScalar(DHAUT); } pov = null; touches.clear(); ctl.enabled = true; ctl.reste = 0; ctl.vit.set(0, 0, 0); ctl.target.copy(p); cam.position.copy(p).add(d); cam.lookAt(p); document.body.classList.remove('pov'); $('#bpov').setAttribute('aria-pressed', false); $('#lire').textContent = '▶'; cam.fov = 48; lift.value = 0; taille(); majInfo(); }
function povPas(dt) {
  const on = (...k) => k.some(x => touches.has(x) && (!enHaut() || x === 'av' || x === 'ar')), av = on('KeyW', 'ArrowUp', 'av') - on('KeyS', 'ArrowDown', 'ar'), co = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft'), vit = VIT[pov.v] * (on('ShiftLeft', 'ShiftRight') ? 3 : 1);
  const g = pov.pousse; pov.pousse = null; // clic droit glissé, en pixels
  if (pov.auto && (av || co || g)) { pov.auto = false; $('#lire').textContent = '▶'; }
  let bouge = false;
  if (voulu && (av || co || g || pov.auto)) prends(!pov.auto);
  if (synchro() && !(av || co || g)) { if (libre) tourne(ytTemps()); else if (tire) main = performance.now(); else if (performance.now() - main > 900) { if (main) { main = 0; ytDit('playVideo'); } if (yt.vu) suis360(dt); } }
  if (pov.auto) { posS = Math.min(LON, posS + vit * dt * VT); const p = surVoie(posS), a = surVoie(Math.min(LON, posS + 14)); pov.x = p.x; pov.z = p.z; if (posS < LON - 14) { let e = Math.atan2(a.x - p.x, -(a.z - p.z)) - pov.lacet; e = Math.atan2(Math.sin(e), Math.cos(e)); if (!pov.tire) pov.lacet += e * Math.min(1, dt * 1.6); } if (posS >= LON) { pov.auto = false; $('#lire').textContent = '▶'; } bouge = true; }
  else if (av || co || g) { const n = Math.hypot(av, co) || 1, u = g ? .012 / dt : 0, A = av / n + (g ? g[1] * u : 0), C = co / n + (g ? g[0] * u : 0), x0 = pov.x, z0 = pov.z, dx = Math.sin(pov.lacet) * A + Math.cos(pov.lacet) * C, dz = -Math.cos(pov.lacet) * A + Math.sin(pov.lacet) * C, b = S / 2 - 50; pov.x = clamp(pov.x + dx * vit * dt, -b, b); pov.z = clamp(pov.z + dz * vit * dt, -b, b); if (bati.userData.toit(pov.x, pov.z) && !bati.userData.toit(x0, z0)) { pov.x = x0; pov.z = z0; }
    let m = 1e18, j = 0; for (let i = 0; i < PTS.length; i++) { const d = (PTS[i].x - pov.x) ** 2 + (PTS[i].z - pov.z) ** 2; if (d < m) { m = d; j = i; } } posS = Math.min(LON, j * V.pas); pov.ecart = Math.sqrt(m); bouge = true; }
  if (av || co || g || pov.auto || !duo) pov.fixe = null; const y = pov.fixe ?? sol(pov.x, pov.z) + 1.75; if (pov.y === null) pov.y = y; const f = y - pov.y; pov.y = Math.max(y - .5, pov.y + f * Math.min(1, dt * 9)); if (Math.abs(f) > .01) redessine();
  // au pied d'une paroi, l'oeil s'écarte de la roche au lieu de la traverser
  let ex = 0, ez = 0; if (pov.fixe === null || pov.fixe === undefined) for (const r of [1.5, 3]) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, sx = Math.sin(a), sz = Math.cos(a), m = clamp((sol(pov.x + sx * r, pov.z + sz * r) - pov.y + .5) / 2, 0, 1); ex -= sx * m; ez -= sz * m; }
  const el = Math.hypot(ex, ez), em = el > .05 ? Math.min(3.2, el * 1.6) / el : 0, ef = pov.ex === undefined || pov.saut !== posS && Math.abs((pov.saut ?? posS) - posS) > 15 ? 1 : Math.min(1, dt * 5); pov.saut = posS;
  pov.ex = (pov.ex ?? 0) + (ex * em - (pov.ex ?? 0)) * ef; pov.ez = (pov.ez ?? 0) + (ez * em - (pov.ez ?? 0)) * ef; if (Math.hypot(ex * em - pov.ex, ez * em - pov.ez) > .02) redessine();
  const ox = pov.x + pov.ex, oz = pov.z + pov.ez, oy = el || pov.ex ** 2 + pov.ez ** 2 > .01 ? Math.max(pov.y, sol(ox, oz) + 1.3) : pov.y;
  cam.position.set(ox, oy, oz); const c = Math.cos(pov.tang); cam.lookAt(ox + Math.sin(pov.lacet) * c, oy + Math.sin(pov.tang), oz - Math.cos(pov.lacet) * c);
  if (bouge) { let i = 0; PASSAGES.forEach((q, k) => { if (q.s <= posS + 60) i = k; }); if (i !== courant) { courant = i; $('#pnom').textContent = PASSAGES[i].nom; videoSuit(); } majInfo(); }
}
$('#bpov').onclick = () => pov ? povOff() : povOn();
$('#pmoins').onclick = () => povVitesse(pov.v - 1); $('#pplus').onclick = () => povVitesse(pov.v + 1);
[['#pav', 'av'], ['#par', 'ar']].forEach(([q, k]) => { const b = $(q); b.onpointerdown = e => { b.setPointerCapture(e.pointerId); touches.add(k); redessine(); }; b.onpointerup = b.onpointercancel = () => touches.delete(k); b.oncontextmenu = e => e.preventDefault(); });
addEventListener('keydown', e => { if (/INPUT/.test(e.target.tagName) && e.target.type !== 'range') return; if (e.code === 'KeyP' && !e.ctrlKey) return $('#bpov').click(); if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (!pov || enHaut() && !/^(Escape|Space)$/.test(e.code)) { if (e.target.tagName !== 'INPUT' && /^(Key[WASDQE]|Arrow|Shift)/.test(e.code)) { if (!e.code.startsWith('Shift')) { vol = null; arretMarche(); } if (e.code.startsWith('Arrow')) e.preventDefault(); touches.add(e.code); redessine(); } return; } if (e.code === 'Escape') return povOff(); if (e.code === 'Space') { e.preventDefault(); return $('#lire').click(); } if (/^(Key[WASD]|Arrow|Shift)/.test(e.code) && !e.ctrlKey) { e.preventDefault(); touches.add(e.code); redessine(); } });
addEventListener('keyup', e => touches.delete(e.code)); addEventListener('blur', () => touches.clear());
{ const el = $('#vcadre'), D = new Map(); let l = 0; const ec = () => { const [a, b] = [...D.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, fin = e => { D.delete(e.pointerId); l = 0; };
  el.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { D.set(e.pointerId, [e.clientX, e.clientY]); l = D.size === 2 ? ec() : 0; } });
  el.addEventListener('pointermove', e => { if (!D.has(e.pointerId)) return; D.set(e.pointerId, [e.clientX, e.clientY]); if (D.size < 2) return; e.stopImmediatePropagation(); const n = ec(); if (l > 20 && n > 20) zoomVideo(n / l); l = n; }); el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin); }
for (const el of [ren.domElement, $('#vcadre')]) { let q = null, b = 0, droit = false; el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('pointerdown', e => { if (pov && !(enHaut() && el === ren.domElement)) { b = e.button ? 9 : 0; droit = e.button === 2 || e.shiftKey; q = [e.clientX, e.clientY]; pov.tire = true; el.setPointerCapture(e.pointerId); } });
  el.addEventListener('pointermove', e => { if (!pov || !q) return; b += Math.abs(e.clientX - q[0]) + Math.abs(e.clientY - q[1]); if (droit) { const g = pov.pousse ||= [0, 0]; g[0] += q[0] - e.clientX; g[1] += e.clientY - q[1]; q = [e.clientX, e.clientY]; redessine(); return; } pov.regarde = true; const gl = .0032 * (duo ? Math.min(1.3, 1 / zoomV) : 1); pov.lacet -= (e.clientX - q[0]) * gl; pov.tang = clamp(pov.tang + (e.clientY - q[1]) * gl, -1.45, 1.45); q = [e.clientX, e.clientY]; redessine(); });
  const f = () => { q = null; if (pov) pov.tire = false; }; el.addEventListener('pointerup', () => { if (q && b < 5 && el.id === 'vcadre') $('#lire').click(); f(); }); el.addEventListener('pointercancel', f);
  el.addEventListener('wheel', e => { if (enHaut() && el === ren.domElement) return; if (duo) return zoomVideo(Math.exp(-clamp(e.deltaMode ? Math.sign(e.deltaY) * 100 : e.deltaY, -300, 300) * .0012)); if (pov) povVitesse(pov.v - Math.sign(e.deltaY)); }, { passive: true }); }
function arretMarche() { if (marche) { marche = null; ctl.enabled = true; $('#lire').textContent = '▶'; } }
// souris pendant « Avancer seul » : le point continue, on tourne autour de lui (glisser) et on s'en approche (molette, deux doigts)
function prendsMarche() { const m = marche; if (m.tour) return m.tour; const c = ctl.target.clone(), o = cam.position.clone().sub(c), d = o.length(); return m.tour = { c, d, az: Math.atan2(o.x, -o.z), el: Math.asin(clamp(o.y / d, -1, 1)) }; }
function zoomMarche(k) { const T = prendsMarche(); T.d = clamp(T.d * k, 8, 3000); redessine(); }
{ const el = ren.domElement, D = new Map(), ec = () => { const [a, b] = [...D.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, fin = e => { if (D.delete(e.pointerId) && !D.size) el.style.cursor = ''; };
  el.addEventListener('pointerdown', e => { if (!marche) return; D.set(e.pointerId, [e.clientX, e.clientY]); try { el.setPointerCapture(e.pointerId); } catch { } el.style.cursor = 'grabbing'; });
  el.addEventListener('pointermove', e => { const a = D.get(e.pointerId); if (!a) return; if (!marche) return fin(e); const l = D.size > 1 ? ec() : 0, dx = e.clientX - a[0], dy = e.clientY - a[1]; D.set(e.pointerId, [e.clientX, e.clientY]); if (D.size > 1) { const n = ec(); if (l > 20 && n > 20) zoomMarche(l / n); return; } if (!dx && !dy) return; const T = prendsMarche(); T.az += dx * .0045; T.el = clamp(T.el + dy * .0045, -.2, 1.5); redessine(); });
  el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin); }
function poseMarche() { const T = marche.tour; if (T) { const q = surVoie(posS); q.y = Math.max(q.y, sol(q.x, q.z)) + 1.5; const n = performance.now(), dt = Math.min(.1, (n - (T.n ?? n)) / 1000); T.n = n; T.c.lerp(q, 1 - Math.exp(-dt * 8)); const c = Math.cos(T.el); cam.position.set(Math.sin(T.az) * c, Math.sin(T.el), -Math.cos(T.az) * c).multiplyScalar(T.d).add(T.c); ctl.target.copy(T.c); cam.lookAt(T.c);
    if (!ren.domElement.style.cursor && T.el < 1.45) { let m = false; for (const s of [0, 20, 40]) { const b = s ? surVoie(Math.min(LON, posS + s)) : T.c.clone(); if (s) b.y = Math.max(b.y, sol(b.x, b.z)) + 1.5; const o = cam.position.clone().sub(T.c).add(b); for (let i = 1; i < 24 && !m; i++) { const a = o.clone().lerp(b, i / 24); m = sol(a.x, a.z) > a.y; } } if (m) T.el += dt * 2; } // une bosse cache le point, ici ou 40 m plus loin : la caméra monte
    return; }
  const p = surVoie(posS), av = surVoie(Math.min(LON, posS + 45)), ar = surVoie(Math.max(0, posS - 16)); const q = ar.clone(); q.y = Math.max(ar.y, p.y, sol(ar.x, ar.z)) + 6.5;
  if (posS + 45 > LON) av.copy(p).add(p.clone().sub(ar).setY(0)); av.y += 1.5; const k = marche.k; marche.k = Math.min(1, k + .03); cam.position.lerp(q, k < 1 ? .12 : .1); ctl.target.lerp(av, k < 1 ? .12 : .07); cam.lookAt(ctl.target); }
$('#lire').onclick = () => { if (synchro()) { ytDit(yt.etat === 1 ? 'pauseVideo' : 'playVideo'); return; } if (pov) { if (posS >= LON - 5) povPose(0); pov.auto = !pov.auto; if (pov.auto) { pov.x = surVoie(posS).x; } $('#lire').textContent = pov.auto ? '❚❚' : '▶'; redessine(); return; } if (marche) { arretMarche(); return; } if (posS >= LON - 5) posS = 0; vol = null; marche = { k: 0, t: performance.now() }; ctl.enabled = false; $('#lire').textContent = '❚❚'; const p = surVoie(posS); cam.position.copy(surVoie(Math.max(0, posS - 16))).y = p.y + 9; ctl.target.copy(surVoie(Math.min(LON, posS + 45))); redessine(); };
ctl.avant = () => { vol = null; };
ren.domElement.addEventListener('wheel', e => { vol = null; if (marche) zoomMarche(Math.exp(clamp(e.deltaMode ? Math.sign(e.deltaY) * 100 : e.deltaY, -300, 300) * .0015)); }, { passive: true });

// ---------- profil ----------
const cp = $('#profil'), cx = cp.getContext('2d');
function profil() {
  const w = cp.clientWidth, h = cp.clientHeight, dp = devicePixelRatio; cp.width = w * dp; cp.height = h * dp; cx.scale(dp, dp);
  const x = s => s / LON * (w - 16) + 8, y = z => h - 14 - (z - 1700) / 3200 * (h - 28);
  cx.lineWidth = 1.5; cx.strokeStyle = '#14181d'; cx.beginPath(); PTS.forEach((p, i) => i % 3 || cx.lineTo(x(i * V.pas), y(p.y))); cx.stroke();
  PASSAGES.forEach((p, i) => { cx.fillStyle = p.danger === 3 ? '#e8380d' : '#fff'; cx.beginPath(); cx.arc(x(p.s), y(p.pos.y), i === courant ? 5.5 : 3.5, 0, 7); cx.fill(); cx.strokeStyle = p.danger === 3 ? '#e8380d' : '#14181d'; cx.stroke(); });
  const c = surVoie(posS); cx.strokeStyle = '#14181d'; cx.beginPath(); cx.moveTo(x(posS), 8); cx.lineTo(x(posS), h - 6); cx.stroke();
}
const penteMoy = s => { const a = surVoie(Math.max(0, s - 25)), b = surVoie(Math.min(LON, s + 25)); return Math.atan2(Math.abs(b.y - a.y), Math.hypot(b.x - a.x, b.z - a.z)) * 57.3; };
function majInfo() { const p = surVoie(posS); $('#info').textContent = `${Math.round(p.y)} m, pente ${Math.round(V.pts[Math.min(PTS.length - 1, Math.round(posS / V.pas))][3])}°`; $('#pnom').textContent = courant < 0 ? CONF.court : PASSAGES[courant].nom; profil(); redessine(); MISE.trame?.();
  if (marche) { let i = -1; PASSAGES.forEach((q, k) => { if (q.s <= posS + 60) i = k; }); if (i !== courant) { courant = i; $$('#liste button').forEach((b, k) => b.classList.toggle('on', k === i)); } } }
let tire = false; const glisse = e => { const r = cp.getBoundingClientRect(); sauter(clamp((e.clientX - r.left - 8) / (r.width - 16), 0, 1) * LON); }, sauter = x => { posS = clamp(x, 0, LON); vol = null; if (!pov) { courant = -1; PASSAGES.forEach((q, k) => { if (q.s <= posS + 60) courant = k; }); } if (pov) { prends(); povPose(posS); } else if (!marche) { const p = surVoie(posS), d = cam.position.clone().sub(ctl.target); if (d.length() > 1500) d.setLength(700); ctl.target.copy(p); cam.position.copy(p).add(d); } majInfo(); };
cp.addEventListener('pointerdown', e => { tire = true; cp.setPointerCapture(e.pointerId); glisse(e); }); cp.addEventListener('pointermove', e => tire && glisse(e)); cp.addEventListener('pointerup', () => tire = false);

// ---------- panneaux ----------
const mem = (k, d) => { try { return JSON.parse(localStorage.getItem('mb-' + k)) ?? d; } catch { return d; } }, garde = (k, x) => localStorage.setItem('mb-' + k, JSON.stringify(x));
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`); let ong = 'meteo';
function onglet(o) { ong = o; $$('#onglets [data-o]').forEach(b => b.setAttribute('aria-pressed', b.dataset.o === o)); document.body.classList.toggle('large', o === 'meteo'); fiche(); }
const duree = h => `${h | 0}h${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
const STAT_JANVIER = CONF.stat;
function temps(a, b, rythme) { let t = 0; const pas = 50, sens = a < b ? 1 : -1; for (let s = a; sens * (b - s) > 0; s += pas * sens) { const p = surVoie(s), q = surVoie(s + pas * sens), dz = q.y - p.y; t += (pas / 1000 + Math.abs(dz) / 100) / (rythme * (dz < 0 ? 1.7 : 1) * (p.y > 3800 ? .9 : 1) * (s > 8890 && s < 9640 ? .7 : 1)); } return t; }
const li = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
const blocAcc = id => ZONES.filter(z => z.id === id).map(z => `<h2>Accidents ici : ${z.titre}</h2><ul>${z.txt.map(x => `<li>${x}</li>`).join('')}</ul><p class="src">${z.src.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join(', ')}${z.n ? '. Étés seulement' : ''}</p>`).join('');
function plie() { $$('#corps > h2').forEach(t => { const d = document.createElement('details'), m = document.createElement('summary'); m.textContent = t.textContent; d.append(m); let n = t.nextSibling; t.before(d); t.remove(); while (n && n.nodeName !== 'H2') { const x = n.nextSibling; d.append(n); n = x; } }); }
function fiche() { if (!document.body.classList.contains('det')) return; remplit(); if (ong === 'infos') plie(); }
const allerA = i => { if (duo || pov) va(i); else aller(i); };
function remplit() {
  const c = $('#corps'); c.scrollTop = 0;
  if (ong === 'planning') horaire(c, { P: PASSAGES, LON, relief: temps, mem, garde, CHOIX, meteo: () => onglet('meteo') });
  else if (ong === 'corde') MISE.corde(c);
  else if (ong === 'meteo') { c.innerHTML = '<div></div><section id="histo"></section>'; autres(c.lastChild); const PL = { P: PASSAGES, LON, relief: temps, mem, garde, CHOIX }; meteo(c.children[0], { plan: () => programme(PL), pose: d => poseDate(PL, d), course: () => onglet('planning'), autres: () => $('#histo').scrollIntoView({ behavior: 'smooth' }), STAT: STAT_JANVIER, P: PASSAGES, PTS, pas: V.pas, va: allerA }); }
  else if (ong === 'matos') materiel(c, { jours: programme({ P: PASSAGES, LON, relief: temps, mem }).jours.length, M: MATOS, saison: window.SAISON, cle: `${window.MASSIF}-${window.VOIE}-${window.SAISON}`, mem, garde });
  else c.innerHTML = CONF.infos;
}
$('#liste').innerHTML = PASSAGES.map(p => `<button><i class="pt d${p.danger}"></i><span>${p.nom}</span><small>${Math.round(p.pos.y)} m</small></button>`).join('') + '<button id="tout"><i class="pt" style="visibility:hidden"></i>Toute la montagne</button>';
$$('#liste button').forEach((b, i) => b.onclick = () => { ouvre(0, '#liste', false); i < PASSAGES.length ? va(i) : ensemble(); });
$$('#onglets [data-o]').forEach(b => b.onclick = () => onglet(b.dataset.o));
const ouvre = (b, q, o = $(q).hidden) => { ['#liste', '#reglages'].forEach(k => $(k).hidden = k !== q || !o); $('#nom').setAttribute('aria-expanded', !$('#liste').hidden); $('#breg').setAttribute('aria-expanded', !$('#reglages').hidden); };
const details = o => { document.body.classList.toggle('det', o); $('#bdet').setAttribute('aria-pressed', o); if (o) fiche(); redessine(); };
$('#nom').onclick = () => ouvre(0, '#liste'); $('#breg').onclick = () => ouvre(0, '#reglages'); $('#ferme').onclick = () => details(false);
$('#bdet').onclick = () => { details(!document.body.classList.contains('det')); };
ren.domElement.addEventListener('pointerdown', () => ouvre(0, '#liste', false));
// en POV ou en vidéo on reste dedans, sinon on vole vers le passage
function va(i) { i = clamp(i, 0, PASSAGES.length - 1); main = 0; libre = false; if (pov) { arretAuto(); povPose(PASSAGES[i].s); courant = i; videoSuit(); majInfo(); } else aller(i); }
const ici = () => duo && clip ? PASSAGES.findIndex(p => p.id === clip.pass) : courant; $('#prec').onclick = () => va(ici() - 1); $('#suiv').onclick = () => va(ici() + 1);
$('#chiver').onchange = e => { U.hiver.value = +e.target.checked; redessine(); dispatchEvent(new Event('mode')); };
$('#bpente').onchange = e => { U.pentes.value = +e.target.checked; $('#leg').style.display = e.target.checked ? 'flex' : 'none'; redessine(); };
$('#bacc').onchange = $('#bfilm').onchange = () => { accid.value = +(!!ZONES.length && $('#bacc').checked); film360.value = +(!!FILME.length && $('#bfilm').checked); legende(); redessine(); };
function legende() { const s = (c, n) => `<span><i ${c}></i>${n}</span>`, a = accid.value ? `<b>Accidents mortels</b>${ZONES.some(z => z.n) ? s('style="background:#bd0061"', 'comptés') : ''}${ZONES.some(z => !z.n) ? s('style="background:#6b29f2"', 'total inconnu') : ''}` : '', f = film360.value ? `<b>Vidéo 360</b>${FILME.some(x => x[2]) ? s('class="vf"', FILME.some(x => !x[2]) ? 'position exacte' : 'portion filmée') : ''}${FILME.some(x => !x[2]) ? s('class="vf va"', 'position approximative') : ''}` : '';
  $('#lega').innerHTML = `${f ? `<div>${f}</div>` : ''}${a ? `<div>${a}</div>` : ''}`; $('#lega').classList.toggle('vu', !!(a || f)); }
legende();
$('#bnoms').onchange = e => { noms = e.target.checked; redessine(); };
$('#hh').oninput = e => soleil(+e.target.value);

// ---------- boucle : on ne dessine que si quelque chose bouge ----------
const taille = () => { const [w, h] = dims(); if (duo) cam.fov = enHaut() ? 48 : FOVV(); const pres = pov && !enHaut(); finesse = petit ? 1.3 : pres ? 3.6 : 2.3; if (pov) lift.value = pres ? -.75 : 0; ren.setPixelRatio(nettete(pres)); ren.setSize(w, h, false); Object.assign(ren.domElement.style, { width: w + 'px', height: h + 'px' }); if (MISE.rect) { const [x, y] = MISE.rect(duo); Object.assign(ren.domElement.style, { left: x + 'px', top: y + 'px' }); $('#etiq').style.transform = `translate(${x}px,${y}px)`; } cam.aspect = w / h;
  // décale le centre optique vers la zone libre entre les panneaux
  if (MISE.rect) cam.setViewOffset(w, h, MISE.dx, MISE.dy, w, h); else if (pov) cam.setViewOffset(w, h, 0, duo && petit ? 0 : 40, w, h); else if (petit) cam.setViewOffset(w, h, 0, document.body.classList.contains('det') ? h * .28 : 50, w, h); else cam.setViewOffset(w, h, document.body.classList.contains('det') ? 175 : 0, 38, w, h);
  cam.updateProjectionMatrix(); ecran.value.set(w, h); if (duo) agrandi(); profil(); redessine(); }; addEventListener('resize', taille);
ctl.surDouble = p => { const d = cam.position.clone().sub(p), l = d.length(); if (l < 4) return; d.setLength(Math.min(l * .5, Math.max(25, l * .06))); const q = p.clone().add(d); q.y = Math.max(q.y, sol(q.x, q.z) + 4); voler(q, p, 1400); };

// ---------- POV à gauche, vidéo 360 à droite, seulement là où il y en a une ----------
// voulu = le visiteur a demandé la vidéo ; duo = elle est affichée en ce moment
let voulu = false, clip = null, yt = { id: null, t: 0, ts: 0, etat: -1, k: -1 }, main = 0, cherche0 = 0, libre = false; // libre : on marche, vidéo figée, la POV n'est pas ramenée ; main = dernier geste
const synchro = () => duo && P360[yt.id], ytTemps = () => VL?.v.readyState ? VL.v.currentTime : yt.t + (yt.etat === 1 ? Math.min(1.5, (performance.now() - yt.ts) / 1000) * Math.min(VT, vtMax()) : 0);
function vtMet() { const v = Math.min(VT, vtMax()); if (VL) VL.v.defaultPlaybackRate = VL.v.playbackRate = v; else if (yt.id) ytDit('setPlaybackRate', v); }
// lecteur k fois plus grand que son cadre puis réduit : YouTube choisit la qualité d'après sa taille
function agrandi() { const c = $('#vcadre'); c.style.setProperty('--k', clamp(Math.sqrt((petit ? 2.4e6 : 5.4e6) / Math.max(1, c.clientWidth * c.clientHeight)), 1, 5).toFixed(3)); };
let son = false; const mettreSon = v => { son = v; ytDit(v ? 'unMute' : 'mute'); if (v) ytDit('setVolume', 80); };
// version locale : les vidéos téléchargées (site/vloc, jamais en ligne) sont lues dans une sphère, avec les mêmes commandes que le lecteur YouTube
const LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname); let VL = null;
// la liste du dossier (servie par lancer.py) : une seule requête, pas d'erreur 404 quand une vidéo manque
let vlocL = null; async function vloc(id) { if (!LOCAL) return null; vlocL ??= fetch('vloc/').then(r => r.ok ? r.text() : '').catch(() => ''); const l = await vlocL, f = ['mp4', 'webm'].map(x => `${id}.${x}`).find(f => l.includes(`href="${f}"`)); return f ? 'vloc/' + f : null; }
function vlStop() { if (!VL) return; const o = VL; VL = null; o.v.pause(); o.v.removeAttribute('src'); o.v.load(); o.tx.dispose(); o.r.dispose(); o.r.forceContextLoss(); }
function vlMonte(u, t) { vlStop(); const c = $('#vcadre'), v = document.createElement('video'); c.innerHTML = ''; Object.assign(v, { src: u, muted: true, playsInline: true, preload: 'auto' });
  const r = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none'; c.appendChild(r.domElement);
  const sc = new THREE.Scene(), g = new THREE.SphereGeometry(500, 96, 48), tx = new THREE.VideoTexture(v); g.scale(-1, 1, 1); tx.colorSpace = THREE.SRGBColorSpace; const boule = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tx })), droit = new THREE.Group(); boule.rotation.y = -Math.PI / 2; droit.add(boule); sc.add(droit);
  const cm = new THREE.PerspectiveCamera(70, 1, .1, 1000); cm.rotation.order = 'YXZ'; const o = VL = { v, r, tx, yaw: 0, pitch: 0, fov: 90, droit };
  const etat = () => { if (VL !== o) return; yt.t = v.currentTime; yt.ts = performance.now(); yt.etat = v.ended ? 0 : v.paused ? 2 : 1; if (yt.etat === 1 && performance.now() - main > 800) libre = false; redessine(); };
  ['play', 'playing', 'pause', 'seeked', 'ended'].forEach(n => v.addEventListener(n, etat));
  v.addEventListener('timeupdate', () => { if (VL === o && performance.now() > (yt.saut || 0)) { yt.t = v.currentTime; yt.ts = performance.now(); } });
  v.addEventListener('loadedmetadata', () => { v.currentTime = t; yt.vu = true; vtMet(); v.play().catch(() => { }); }, { once: true });
  // champ de YouTube = mesuré sur le grand côté
  const dessine = () => { if (VL !== o) return; requestAnimationFrame(dessine); const w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; if (r.domElement.width !== Math.round(w * r.getPixelRatio())) r.setSize(w, h, false);
    const a = w / h, f = o.fov * RAD; cm.aspect = a; cm.fov = (a >= 1 ? 2 * Math.atan(Math.tan(f / 2) / a) : f) / RAD; cm.rotation.y = o.yaw * RAD; cm.rotation.x = o.pitch * RAD; cm.updateProjectionMatrix(); r.render(sc, cm); }; dessine(); }
function vlDit(f, a) { const v = VL.v; if (f === 'playVideo') v.play().catch(() => { }); else if (f === 'pauseVideo') v.pause(); else if (f === 'seekTo') v.currentTime = a[0]; else if (f === 'mute') v.muted = true; else if (f === 'unMute') v.muted = false; else if (f === 'setVolume') v.volume = a[0] / 100; else if (f === 'setSphericalProperties') { Object.assign(VL, { yaw: a[0].monde.yaw, pitch: a[0].monde.pitch, fov: a[0].fov }); VL.droit.quaternion.copy(a[0].monde.T).invert(); } }
const ytDit = (func, ...args) => VL ? vlDit(func, args) : (args[0]?.monde && (args = [{ ...args[0], monde: undefined }]), $('#vcadre iframe')?.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'));
addEventListener('message', e => { const f = $('#vcadre iframe'); if (!f || e.source !== f.contentWindow || typeof e.data !== 'string') return; let d; try { d = JSON.parse(e.data); } catch { return; } const n = d.info; if (!n || typeof n !== 'object') return; yt.vu = true; if (n.duration > 1) yt.duree = n.duration;
  if (n.playerState !== undefined) { yt.t = ytTemps(); yt.ts = performance.now(); yt.etat = n.playerState; if (yt.etat > 0) $('#vbloc')?.remove(); if (yt.etat === 1) vtMet(); if (yt.etat === 1 && performance.now() - main > 800) libre = false; } if (n.currentTime !== undefined && performance.now() > (yt.saut || 0)) { yt.t = n.currentTime; yt.ts = performance.now(); } redessine(); });
setInterval(() => { if (duo && yt.id && !yt.vu) $('#vcadre iframe')?.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); }, 250);
function lance(id, t) { if (yt.id === id && yt.vu) { ytSaute(t); ytDit('playVideo'); return; } yt = { id, t, ts: performance.now(), etat: -1, k: -1 }; vise.a = null; son = false; if (pov) pov.regarde = false; agrandi();
  vlStop(); vloc(id).then(u => { if (yt.id !== id) return; if (u) { vlMonte(u, t); return; }
  $('#vcadre').innerHTML = `<iframe title="Vidéo 360" src="https://www.youtube-nocookie.com/embed/${id}?start=${t | 0}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&rel=0&playsinline=1&hl=fr&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  // rien ne démarre au bout de 8 s : réseau coupé, ou YouTube demande une vérification
  const o = yt; setTimeout(() => { if (yt === o && yt.etat === -1 && duo) $('#vcadre').insertAdjacentHTML('beforeend', `<div id="vbloc"><b>La vidéo ne démarre pas</b><p>YouTube demande peut-être une vérification, ou la connexion est coupée.</p><a href="https://www.youtube.com/watch?v=${id}&t=${t | 0}s" target="_blank" rel="noopener">Ouvrir sur YouTube</a></div>`), ['pointerdown', 'pointerup', 'click'].forEach(n => $('#vbloc').addEventListener(n, e => e.stopPropagation())); }, 8000); }); }
function ytSaute(t) { yt.t = t; yt.ts = performance.now(); yt.saut = yt.ts + 500; yt.k = -1; ytDit('seekTo', t, true); }
// ---------- vidéos 360 : la caméra de la vidéo tourne avec la POV (dans le lecteur YouTube, glisser à la souris ne tourne rien : ça met en pause) ----------
const vise = { a: null, t: 0 }, RAD = Math.PI / 180, court = a => Math.atan2(Math.sin(a), Math.cos(a));
const plan360 = (id, t) => { const L = P360[id]; let k = 0; while (k + 1 < L.length && L[k + 1].d <= t) k++; return k; };
function a360(id, t) { const p = P360[id][plan360(id, t)], K = p.k; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)], u = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0; return { p, s: Math.min(LON, a[1] + (b[1] - a[1]) * u), az: (a[2] + (b[2] - a[2]) * u) * RAD, pi: ((a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * u) * RAD, ro: ((a[4] || 0) + ((b[4] || 0) - (a[4] || 0)) * u) * RAD }; }
// après un clic dans la vidéo, le clavier reste chez YouTube : on le reprend dès que la souris revient sur la page
addEventListener('pointermove', () => { if (document.activeElement?.tagName === 'IFRAME' && !document.fullscreenElement) { document.activeElement.blur(); $('#bvid').focus({ preventScroll: true }); } });
const champVideo = () => { const c = $('#vcadre'); return clamp(2 * Math.atan(Math.tan((enHaut() ? FOVV() : cam.fov) * RAD / 2) * Math.max(c.clientWidth, c.clientHeight) / Math.max(1, ren.domElement.clientHeight)) / RAD, 30, 120); };
// envoie au lecteur la direction de la POV ; même largeur de champ des deux côtés pour comparer
function tourne(t) { if (!yt.vu) return; const n = performance.now(); if (n - vise.t < 45) return; const A3 = a360(yt.id, t), yaw = -court(pov.lacet - A3.az) / RAD, pitch = clamp(pov.tang / RAD, -89, 89), c = $('#vcadre'), fov = champVideo(), T = new THREE.Quaternion().setFromEuler(new THREE.Euler(A3.pi, 0, A3.ro, 'XYZ')), q = new THREE.Euler().setFromQuaternion(T.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * RAD, yaw * RAD, 0, 'YXZ'))), 'YXZ'), cle = [q.y / RAD, q.x / RAD, q.z / RAD, fov].map(v => v.toFixed(1)).join();
  if (cle === vise.a && n - vise.t < 1500) return; vise.a = cle; vise.t = n; ytDit('setSphericalProperties', { yaw: (q.y / RAD + 360) % 360, pitch: q.x / RAD, roll: q.z / RAD, fov, enableOrientationSensor: false, monde: { yaw, pitch, T } }); }
// la vidéo mène : la POV avance avec elle et regarde dans le sens de la marche tant qu'on ne tourne pas la vue
// vrai lieu de tournage quand il s'écarte du tracé de la voie (scripts/calage360/lieu.py)
function lieu360(id, p, t) { const L = P3.XY360?.[id]?.[p.d]; if (!L?.length) return null; let i = 0; while (i < L.length - 2 && L[i + 1][0] <= t) i++; const a = L[i], b = L[Math.min(i + 1, L.length - 1)], u = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0; return { x: a[1] + (b[1] - a[1]) * u, z: a[2] + (b[2] - a[2]) * u, y: a[3] === undefined ? undefined : a[3] + ((b[3] ?? a[3]) - a[3]) * u }; }
function suis360(dt) { const t = ytTemps(), L = P360[yt.id], k = plan360(yt.id, t), { p, s } = a360(yt.id, t), n = L[k + 1], neuf = k !== yt.k;
  if (yt.etat === 1 && t >= p.f - .5 && yt.fin !== k && (!n || Math.abs(n.k[0][1] - s) > 300)) { yt.fin = k; ytDit('pauseVideo'); return; } // la suite est filmée loin d'ici : on s'arrête, ▶ continue
  if (neuf) { yt.k = k; vise.a = null; etatPlan(p.sur); }
  posS = s; const q = lieu360(yt.id, p, t) || surVoie(s), a = surVoie(Math.min(LON, s + 20)), b = surVoie(Math.max(0, s - 20)), sens = p.sens < 0 ? -1 : 1, dir = Math.atan2((a.x - b.x) * sens, -(a.z - b.z) * sens), loin = Math.hypot(q.x - pov.x, q.z - pov.z), f = 1 - Math.exp(-dt * 5);
  pov.fixe = q.x !== undefined && lieu360(yt.id, p, t)?.y; if (pov.fixe === undefined) pov.fixe = null;
  if (neuf && pov.fixe !== null && loin > 2) { pov.x = q.x; pov.z = q.z; pov.y = pov.fixe; if (!pov.regarde) { pov.lacet = dir; pov.tang = 0; } } else if (loin > 90) { pov.x = q.x; pov.z = q.z; pov.y = null; if (!pov.regarde) { pov.lacet = dir; pov.tang = 0; } } else { pov.x += (q.x - pov.x) * f; pov.z += (q.z - pov.z) * f; }
  if (!pov.regarde) { pov.lacet += court(dir - pov.lacet) * (1 - Math.exp(-dt * 1.5)); pov.tang += (0 - pov.tang) * f; } tourne(t);
  let i = 0; PASSAGES.forEach((q, j) => { if (q.s <= posS + 60) i = j; }); courant = i; panneau(); majInfo(); }
// ---------- le tracé dessiné sur la vidéo : même caméra que la 3D, seulement ce que le relief ne cache pas ----------
const TRACE_VIDEO = false; // coupé le 26/12 à la demande de Noé : pas assez juste, voir PLAN_RACCORD.md
const VU360 = P3.VU360 || {}, tv = document.createElement('canvas'), cv = new THREE.PerspectiveCamera(70, 1, .5, 5000); tv.id = 'trace'; $('#video').append(tv);
const vraiPlan = (id, t) => { const p = P360[id]?.[plan360(id, t)]; return p && VU360[id]?.[p.d] ? p : null; };
function traceVideo() {
  const t = ytTemps(), p = TRACE_VIDEO && duo && yt.vu && yt.etat !== -1 && yt.etat !== 3 && !$('#vbloc') && vraiPlan(yt.id, t), g = tv.getContext('2d'); if (!p || !pov) { if (tv.width) tv.width = 0; return; }
  const c = $('#vcadre'), w = c.clientWidth, h = c.clientHeight, dp = Math.min(2, devicePixelRatio), o = lieu360(yt.id, p, t); if (tv.width !== Math.round(w * dp) || tv.height !== Math.round(h * dp)) { tv.width = w * dp; tv.height = h * dp; tv.style.width = w + 'px'; tv.style.height = h + 'px'; } tv.style.left = c.offsetLeft + 'px'; tv.style.top = c.offsetTop + 'px';
  g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, w, h); const L = champVideo(), ta = Math.tan(L * RAD / 2), a = w / h, C = Math.cos(pov.tang);
  cv.aspect = a; cv.fov = 2 * Math.atan(a >= 1 ? ta / a : ta) / RAD; cv.position.set(o.x, o.y, o.z); cv.lookAt(o.x + Math.sin(pov.lacet) * C, o.y + Math.sin(pov.tang), o.z - Math.cos(pov.lacet) * C); cv.updateProjectionMatrix(); cv.updateMatrixWorld();
  const V3 = VU360[yt.id][p.d]; let k = 0; while (k + 1 < V3.length && V3[k + 1][0] <= t) k++; const B = V3[k], q = new THREE.Vector3(), px = s => { q.copy(surVoie(s)); q.y += .5; const d = q.distanceTo(cv.position); q.applyMatrix4(cv.matrixWorldInverse); if (q.z > -.6) return null; q.applyMatrix4(cv.projectionMatrix); return [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h, d]; };
  g.lineCap = g.lineJoin = 'round'; g.setLineDash(p.sur ? [] : [3, 11]);
  for (const [ep, col] of [[7, 'rgba(11,36,54,.55)'], [4, '#ff4d1f']]) { g.lineWidth = ep; g.strokeStyle = col; g.beginPath(); for (let i = 1; i < B.length; i += 2) { let lie = false; for (let s = B[i]; s <= B[i + 1]; s += 2.5) { const u = px(s); if (!u || u[2] < 1.2) { lie = false; continue; } lie ? g.lineTo(u[0], u[1]) : g.moveTo(u[0], u[1]); lie = true; } } g.stroke(); }
  g.setLineDash([]); // prochaine étape : sur son point si on la voit, sinon au bord avec une flèche
  const n = PASSAGES.find(x => x.s > posS + 25); if (!n) return; const u = px(n.s), vu = B.some((_, i) => i % 2 && B[i] - 8 <= n.s && B[i + 1] + 8 >= n.s), D = Math.round((n.s - posS) / 5) * 5, tx = `${n.nom}, ${D} m`, dans = u && u[0] > 0 && u[0] < w && u[1] > 0 && u[1] < h; g.font = `600 ${w < 500 ? 12 : 13}px Manrope,sans-serif`; const l = g.measureText(tx).width + 24;
  let x, y, fl = ''; if (dans) { x = clamp(u[0], l / 2 + 8, w - l / 2 - 8); y = clamp(u[1] - 34, 24, h - 24); g.lineWidth = 2; g.strokeStyle = '#fff'; g.setLineDash(vu ? [] : [3, 4]); g.beginPath(); g.moveTo(u[0], u[1]); g.lineTo(x, y); g.stroke(); g.setLineDash([]); g.fillStyle = vu ? '#ff4d1f' : 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(u[0], u[1], 6, 0, 7); g.fill(); g.stroke(); }
  else { const e = court(Math.atan2(n.pos.x - o.x, -(n.pos.z - o.z)) - pov.lacet), dr = e > 0; x = dr ? w - l / 2 - 14 : l / 2 + 14; y = h / 2; fl = dr ? ' ›' : '‹ '; if (Math.abs(e) < ta * .8) { x = w / 2; y = n.pos.y > o.y ? 26 : h - 26; fl = ''; } }
  const T2 = fl.startsWith('‹') ? fl + tx : tx + fl, l2 = g.measureText(T2).width + 24; x = clamp(x, l2 / 2 + 8, w - l2 / 2 - 8); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - l2 / 2, y - 14, l2, 28, 14); g.fill(); g.fillStyle = '#13222c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(T2, x, y + 1);
}
// la 360 filmée le plus près d'un point de la voie, à moins de max mètres
function proche(s, max) { let m = 1e9, o = null; for (const id in P360) for (const p of P360[id]) for (let t = p.d; t < p.f - 2; t += 2) { const e = Math.abs(a360(id, t).s - s); if (e > max) continue; const c = e + (id === yt.id ? Math.min(15, Math.abs(t - yt.t) * .1) : 60) + (p.sens < 0 ? 40 : 0) + (p.sur ? 0 : 15) + (id === 'GUH-u1XiuMU' && id !== yt.id ? 40 : 0); if (c < m) { m = c; o = { id, t, p }; } } return o; }
// le visiteur mène (marche, profil) : la vidéo apparaît, saute ou disparaît selon l'endroit
function prends(marche) { main = performance.now(); if (marche && duo) { libre = true; if (yt.etat === 1) ytDit('pauseVideo'); } if (!voulu || main - cherche0 < 300) return; cherche0 = main; const o = proche(posS, 50); if (!o) { cache360(); return; }
  if (!duo || o.id !== yt.id) { arretAuto(); montre(o.id, o.t); } else if (Math.abs(o.t - ytTemps()) > 3) { ytSaute(o.t); ytDit('pauseVideo'); etatPlan(o.p.sur); } panneau(); }
function etatPlan(sur) { const e = $('#vsync'); if (e) e.textContent = sur ? 'Même endroit que la 3D · ' : ''; document.body.classList.toggle('approx', !sur); cone.material.color.set(sur ? 0xb3166b : 0xe06a00); redessine(); } // position approximative : pastille et cône orange sur la 3D
const CLIPS = Object.entries(VIDEOS).flatMap(([pass, l]) => l.map(c => ({ pass, id: c[0], d: c[1], f: c[2], titre: c[3], qui: c[4] })));
function panneau() { const t = ytTemps(), dans = c => c.id === yt.id && t >= c.d - 1 && t < c.f, id = PASSAGES[Math.max(0, courant)].id; if (!clip || !dans(clip)) clip = CLIPS.find(c => dans(c) && c.pass === id) || CLIPS.find(dans); if (!clip || panneau.c === clip) return; panneau.c = clip; const l = CLIPS.filter(c => c.pass === clip.pass);
  $('#vtxt').innerHTML = `<span id="vsync"></span><a title="${clip.titre.replace(/"/g, '&quot;')}. ${clip.qui}" href="https://www.youtube.com/watch?v=${yt.id}&t=${t | 0}s" target="_blank" rel="noopener">YouTube</a>`; etatPlan(P360[yt.id][plan360(yt.id, t)].sur);
  $('#vclips').innerHTML = l.length > 1 ? l.map((c, i) => `<button data-i="${i}" aria-pressed="${c === clip}" title="${c.titre.replace(/"/g, '&quot;')}">${i + 1}</button>`).join('') : ''; $$('#vclips button').forEach(b => b.onclick = () => joue(l[+b.dataset.i])); }
// curseur sous les deux images : toute la vidéo, avec un repère au début de chaque passage
const nomPass = id => PASSAGES.find(p => p.id === id)?.nom || '';
const film = () => !duo || !yt.id ? null : { id: yt.id, t: ytTemps(), d: VL?.v.duration || yt.duree || Math.max(...(P360[yt.id] || []).map(p => p.f), ...CLIPS.filter(c => c.id === yt.id).map(c => c.f)), reperes: CLIPS.filter(c => c.id === yt.id).map(c => ({ t: c.d, nom: nomPass(c.pass) })) };
function filmVa(t) { main = 0; libre = false; yt.fin = null; if (pov) pov.regarde = false; ytSaute(t); redessine(); }
function joue(c) { main = 0; libre = false; clip = c; arretAuto(); montre(c.id, c.d); panneau(); }
function montre(id, t) { libre = false; if (!duo) { duo = true; document.body.classList.add('duo'); $('#bvid').setAttribute('aria-pressed', true); taille(); } $('#lire').textContent = '▶'; lance(id, t); }
function cache360() { if (!duo) return; duo = false; vlStop(); clip = panneau.c = null; $('#vcadre').innerHTML = $('#vclips').innerHTML = $('#vtxt').innerHTML = ''; yt = { id: null, t: 0, ts: 0, etat: -1, k: -1 }; libre = false; cam.fov = pov ? 66 : 48; document.body.classList.remove('duo'); $('#bvid').setAttribute('aria-pressed', false); taille(); }
function arretAuto() { if (pov?.auto) { pov.auto = false; $('#lire').textContent = '▶'; } }
// changement de passage par la liste ou les flèches
function videoSuit() { if (!voulu || performance.now() - main < 1000) return; const id = PASSAGES[courant].id, c = CLIPS.find(c => c.pass === id); if (c) { if (clip?.pass !== id) joue(c); return; } const o = proche(posS, 50); if (!o) return cache360(); if (o.id === yt.id && Math.abs(o.t - ytTemps()) < 3) return; main = 0; montre(o.id, o.t); panneau(); }
// bouton Vidéo : la 360 d'ici, sinon la plus proche sur la voie
function duoOn(id) { arretMarche(); if (!duo) haut = {}; voulu = true; main = performance.now(); if (id) posS = PASSAGES.find(p => p.id === id).s; posS = clamp(posS, 0, LON); if (!pov) povOn(); const c = id && CLIPS.find(c => c.pass === id); if (c) { joue(c); return; }
  const pres = Math.abs(posS - Math.min(LON, PASSAGES[Math.max(0, courant)].s)) < 80 && CLIPS.find(c => c.pass === PASSAGES[Math.max(0, courant)].id), o = proche(posS, 50); if (!pres && o) { main = 0; montre(o.id, o.t); panneau(); return; }
  const l = proche(posS, 1e5); joue(pres || CLIPS.find(c => c.id === l.id && l.t >= c.d && l.t < c.f)); }
function duoOff() { cache360(); voulu = false; }
$('#bvid').onclick = () => duo ? povOff() : duoOn(courant < 0 ? (PASSAGES.find(p => p.id === 'couloir') || PASSAGES.find(p => CLIPS.some(c => c.pass === p.id)))?.id : 0);
let tAv = performance.now();
function boucle(t) {
  requestAnimationFrame(boucle); for (let k = tours.length > 60 ? 4 : 2; k-- && tours.length;) tours.shift()(); const dt = Math.min(.1, (t - tAv) / 1000); tAv = t;
  if (vol) { const k = clamp((t - vol.t0) / vol.t, 0, 1), e = smooth(smooth(k)); cam.position.lerpVectors(vol.a, vol.b, e); cam.position.y += Math.sin(Math.PI * e) * vol.arc; ctl.target.lerpVectors(vol.ca, vol.cb, e); if (k >= 1) vol = null; redessine(); }
  if (marche) { posS += dt * 28 * VT; if (posS >= LON) { posS = LON; poseMarche(); arretMarche(); } else poseMarche(); majInfo(); } else if (pov) { const dh = enHaut(), o = cam.position.clone(), oq = cam.quaternion.clone(); if (ctl.enabled !== dh) { ctl.enabled = dh; ctl.doigts.clear(); ctl.mode = null; ctl.reste = 0; ren.domElement.style.cursor = ''; } if (duo && !dh) cam.fov = FOVV(); povPas(dt); if (dh) { cam.position.copy(o); cam.quaternion.copy(oq); camHaut(dt); } } else if (!vol) ctl.update(dt, touches); else cam.lookAt(ctl.target);
  if (touches.size && pov || pov?.auto) redessine();
  if (sale <= 0 && !file.length && !actifs) return; sale--;
  const g = sol(cam.position.x, cam.position.z) + (marche ? 3 : 2); if ((!pov || enHaut()) && cam.position.y < g) { cam.position.y = g; cam.lookAt(ctl.target); }
  cam.near = pov && !enHaut() ? .3 : clamp(ctl.proche() * .3, .3, 60); cam.updateProjectionMatrix(); ciel.position.copy(cam.position);
  const dh = cone.visible = enHaut(), p = dh ? new THREE.Vector3(pov.x, pov.y, pov.z) : surVoie(posS); grimpeur.position.copy(p); grimpeur.position.y += 1.5; grimpeur.scale.setScalar(Math.max(.8, cam.position.distanceTo(p) * (dh ? .011 : .006))); grimpeur.visible = marche ? !!marche.tour : !pov || dh;
  majTuiles(); majParois(); ombresNettes(cam.position.y - sol(cam.position.x, cam.position.z), scene.children.filter(o => o.renderOrder || o === grimpeur)); ren.render(scene, cam); majEtiq(); traceVideo(); MISE.trame?.();
}
MISE.accueil = true; { const [q, c] = cadrage(); cam.position.copy(q); ctl.target.copy(c); cam.lookAt(c); }
const ete = window.SAISON === 'ete', h0 = CONF.h0 ?? 480, h1 = CONF.h1 ?? 1050; $('#hh').min = h0; $('#hh').max = h1; $('#hh').value = CONF.hInit ?? 930;
$('#hh').previousElementSibling.firstChild.textContent = `Soleil ${CONF.date} `; if (ete) { $('#chiver').checked = false; U.hiver.value = 0; }
taille(); soleil(+$('#hh').value); majInfo(); requestAnimationFrame(boucle);
const att = setInterval(() => { if (cache.get('0_0_0')?.etat === 2) { clearInterval(att); $('#charge').style.opacity = 0; setTimeout(() => $('#charge').remove(), 500); const id = location.hash.slice(1); if (VIDEOS[id]) duoOn(id); // lien direct : #couloir, #bosses…
  } }, 60);
// contrôle des trous (scripts/test_trous.py) : distance vue par pixel, 96 x 64
let paroiTest = true; function profondeur(w = 96, h = 64) { const t = new THREE.WebGLRenderTarget(w, h), b = new Uint8Array(w * h * 4), cache = scene.children.filter(o => o.visible && (o.renderOrder || o === grimpeur || o === bati)), fond = scene.background; cache.forEach(o => { o.visible = false; });
  const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `precision highp float;varying vec3 vP;varying float vA;uniform sampler2D masque;uniform vec4 masqueR;uniform float paroiOn[16];${TROU}void main(){if(trou())discard;float d=min(distance(cameraPosition,vP)/4.,255.);gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);}`, side: THREE.DoubleSide });
  scene.background = null; scene.overrideMaterial = m; ren.setRenderTarget(t); ren.setClearColor(0xffffff, 1); ren.clear(); ren.render(scene, cam); ren.readRenderTargetPixels(t, 0, 0, w, h, b); ren.setRenderTarget(null); scene.overrideMaterial = null; scene.background = fond; cache.forEach(o => { o.visible = true; }); t.dispose(); m.dispose(); const o = []; for (let i = 0; i < w * h; i++) o.push((b[4 * i] + b[4 * i + 1] / 255) * 4); return o; }
window.__mb = { FILME, profondeur, paroi: v => { paroiTest = !!v; },  ecran: ecranDe, cadre: v => { CONF.vue = v; const [q, c] = cadrage(); vol = null; cam.position.copy(q); ctl.target.copy(c); cam.lookAt(c); cam.updateMatrixWorld(); redessine(); return cam.position.distanceTo(c); }, P: PASSAGES, sauter, redessine, az360: () => P360[yt.id] ? a360(yt.id, ytTemps()).az : NaN, dit: ytDit, lance360: (id, t) => { if (!duo) duoOn(); main = 0; libre = false; pov.regarde = false; lance(id, t); }, yt: () => ({ ...yt, tt: ytTemps() }), posS: () => posS, voie: s => surVoie(s), cam, ctl, cache, aller, ren, sol, vol: () => vol, pov: () => pov, etat: () => ({ file: file.length, actifs, vis: [...cache.values()].filter(t => t.mesh?.visible).length, max: Math.max(...[...cache.values()].filter(t => t.mesh?.visible).map(t => t.l)) }), va: s => { posS = s; majInfo(); } };

// Pavé tactile et Moonlight : le clic droit arrive comme un tapotement, jamais maintenu. Il attrape alors la vue ; elle suit la souris jusqu'à un arrêt ou un clic
{ let d = null, tient = null, fin = 0; const ev = (t, e, el) => el.dispatchEvent(new PointerEvent(t, { pointerId: e.pointerId, pointerType: 'mouse', isPrimary: true, button: 2, buttons: t === 'pointerup' ? 0 : 2, clientX: e.clientX, clientY: e.clientY }));
  const lache = () => { if (!tient) return; const t = tient; tient = null; clearTimeout(fin); document.body.classList.remove('tient'); ev('pointerup', t.e, t.el); }, attend = () => { clearTimeout(fin); fin = setTimeout(lache, 1200); };
  for (const el of [ren.domElement, $('#vcadre'), $('#etiq')]) { el.addEventListener('pointerdown', e => { if (e.isTrusted) d = e.button === 2 && e.pointerType === 'mouse' ? [e.clientX, e.clientY, performance.now()] : null; });
    el.addEventListener('pointerup', e => { if (!e.isTrusted || !d || e.button !== 2) return; const court = Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 5 && performance.now() - d[2] < 350; d = null; if (!court) return; tient = { e, el: el.id === 'etiq' ? ren.domElement : el }; document.body.classList.add('tient'); ev('pointerdown', e, tient.el); attend(); }); }
  addEventListener('pointerdown', e => e.isTrusted && lache(), true); addEventListener('pointermove', e => { if (!tient || !e.isTrusted) return; if (e.target !== tient.el) return lache(); tient.e = e; attend(); }, true); addEventListener('blur', lache); addEventListener('keydown', e => e.key === 'Escape' && lache()); }
// ---------- interface (ui/topo.js) ----------
{ let r = 0; RESTE[PTS.length - 1] = 0; for (let i = PTS.length - 2; i >= 0; i--) RESTE[i] = r += Math.max(0, PTS[i + 1].y - PTS[i].y); }
// le sommet ou la vallée le plus au centre du regard, sinon rien
function regarde() { let m = .3, o = null; for (const L of LIEUX) { const dx = L.p.x - (pov?.x ?? 0), dz = L.p.z - (pov?.z ?? 0); if (dx * dx + dz * dz < 9e4) continue; const e = Math.abs(court(Math.atan2(dx, -dz) - (pov?.lacet ?? 0))); if (e < m) { m = e; o = L.nom; } } return o; }
// même règle que videoSuit : une vidéo choisie pour ce passage, ou une 360 filmée à moins de 50 m
const AVEC360 = PASSAGES.map(p => CLIPS.some(c => c.pass === p.id) || !!proche(p.s, 50));
// choix du sommet, de la voie et de la saison (recharge la page : chaque voie a ses données)
const CHOIX = (() => { const L = window.LISTE, S = window.SAISONS || L[window.MASSIF].s, NS = { ete: 'Été', hiver: 'Hiver', printemps: 'Printemps' };
  return { liste: Object.entries(L).map(([m, d]) => ({ nom: d.nom, voies: Object.entries(d.v).map(([v, nom]) => ({ m, v, nom, ici: m === window.MASSIF && v === window.VOIE })) })), saisons: S.map(x => ({ s: x, nom: NS[x] || x, ici: x === window.SAISON })),
    // deux modes, été et hiver : la neige change tout de suite ; si la voie est documentée pour cette saison (printemps = mode hiver), ses données suivent
    mode: () => $('#chiver').checked ? 'hiver' : 'ete', donnees: x => x === 'ete' ? S.find(s => s === 'ete') : S.find(s => s === 'hiver') || S.find(s => s === 'printemps'),
    saison(x) { const c = $('#chiver'); if (c.checked !== (x === 'hiver')) c.click(); const d = this.donnees(x); if (d && d !== window.SAISON && !(x === 'hiver' && window.SAISON !== 'ete')) { if (document.body.classList.contains('det')) sessionStorage.setItem('course', ong); setTimeout(() => this.aller(window.MASSIF, window.VOIE, d), 350); } },
    aller(m, v, s = window.SAISON) { const q = new URLSearchParams({ m, v }); if (((L[m].vs && L[m].vs[v]) || L[m].s).includes(s)) q.set('s', s); if (new URLSearchParams(location.search).has('demo')) q.set('demo', 1); location.search = q.toString(); } }; })();
if (!ZONES.length) $('#bacc').parentElement.hidden = true; if (!FILME.length) $('#bfilm').parentElement.hidden = true;
document.title = `${window.LISTE[window.MASSIF].nom}, ${CONF.court.toLowerCase()}`; $('#cred').textContent = CONF.cred || $('#cred').textContent;
// le point de la voie à l'écran, et s'il est caché par le relief
function ecranDe(i) { const p = PASSAGES[i].pos, [w, h] = dims(); let libre = true; v.copy(p); v.y += 12; const d = v.distanceTo(cam.position); for (let k = 1; k < 30 && libre; k++) { const t = k / 30, x = cam.position.x + (v.x - cam.position.x) * t, z = cam.position.z + (v.z - cam.position.z) * t; if (sol(x, z) > cam.position.y + (v.y - cam.position.y) * t + 6 + d * .004) libre = false; } v.copy(p).project(cam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h, v.z < 1, libre]; }
// arrivée et départ du soleil au passage, pour la date de CONF
const soleilA = i => { const e = V.ensoleille[Math.min(V.ensoleille.length - 1, Math.round(PASSAGES[i].s / 100))].filter(h => h <= CONF.fin); return e.length ? [hm(e[0] * 60), hm(e.at(-1) * 60)] : null; };
topo({ CHOIX, CONF, ecran: ecranDe, soleilA, blocAcc, TECH, SRCT, mem, garde, esc, arretMarche, cadre: (x, y) => { MISE.dx = x; MISE.dy = y; const [w, h] = dims(); cam.setViewOffset(w, h, x, y, w, h); cam.updateProjectionMatrix(); redessine(); }, recadre: () => { const [q, c] = cadrage.base = cadrage(); vol = null; cam.position.copy(q); ctl.target.copy(c); cam.lookAt(c); redessine(); }, loin: () => { const [q] = courant >= 0 ? [poseVue(PASSAGES[courant])] : cadrage.base ||= cadrage(); return !vol && cam.position.distanceTo(q) > 60; }, pres, recentrer, ecrit, programme: () => programme({ P: PASSAGES, LON, relief: temps, mem }), avec360: AVEC360, hautMet, vitesse, vtMax, film, filmVa, pentes: V.pts.map(p => p[3]), MISE, son: mettreSon, P: PASSAGES, PTS, LON, pas: V.pas, temps, duree, va, ensemble, sauter, taille, redessine, onglet, details, duoOn, duoOff, povOn, videos: VIDEOS, vite: d => povVitesse(pov.v + d),

  fini: () => !$('#charge') || $('#charge').style.opacity === '0',
  etat: () => { const d = pov ? pov.lacet : Math.atan2(ctl.target.x - cam.position.x, -(ctl.target.z - cam.position.z)); return { i: courant, s: posS, alt: surVoie(posS).y, pente: V.pts[Math.min(PTS.length - 1, Math.round(posS / V.pas))][3], pov: !!pov, haut: !!haut, reste: RESTE[Math.min(PTS.length - 1, Math.round(posS / V.pas))], restant: LON - posS, vers: duo ? regarde() : null, duo, marche: !!marche, auto: !!(marche || pov?.auto || duo && yt.etat === 1), az: ((d * 180 / Math.PI) % 360 + 360) % 360, kmh: pov ? VIT[pov.v] * 3.6 | 0 : 0, clip, son }; } });

