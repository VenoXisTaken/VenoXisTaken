import {
  WebGLRenderer, PerspectiveCamera, Scene, Mesh, PlaneGeometry, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute,
  ShaderMaterial, CanvasTexture, Vector2, Vector3, Color, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, DoubleSide, Vector4,
} from 'three';
import G from './graf.json';

const $ = (s) => document.querySelector(s), kanvas = $('#sahne'), panel = $('#panel'), icerik = $('#icerik'), ipucu = $('#ipucu');
const soru = new URLSearchParams(location.search), KAYIT = soru.has('kayit');           // kayit: GIF için elle ilerletilen kareler
const SAKIN = !KAYIT && (soru.has('sakin') || matchMedia('(prefers-reduced-motion: reduce)').matches);
const { min, max, abs, sin, cos, hypot, exp, PI } = Math, sikis = (v, a = 0, b = 1) => min(b, max(a, v)), yum = (t) => { t = sikis(t); return t * t * (3 - 2 * t); };

let cizici;
try { cizici = new WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: KAYIT }); } catch {
  kanvas.remove(); ipucu.remove(); const y = $('#yedek'); y.src = innerWidth / innerHeight < .8 ? 'assets/graf-dar.svg' : 'assets/graf.svg'; y.style.display = 'block'; throw new Error('WebGL yok');
}
cizici.setClearColor(0x141519); cizici.sortObjects = true;
const sahne = new Scene(), kam = new PerspectiveCamera(32, 1, 10, 9000), tanF = Math.tan(16 * PI / 180);
const ortak = { uT: { value: 0 }, uEkran: { value: new Vector2(1, 1) }, uOran: { value: 1 }, uAcilis: { value: 0 }, uKam: { value: new Vector3() }, uHiz: { value: new Vector2() }, uGren: { value: KAYIT ? 0 : 1 } };

// ---- düğümler
const D = G.dugum.map((d, i) => ({ ...d, i, daire: d.tur === 'daire', p: new Vector3(), v: new Vector3(), ev: new Vector3(), z: d.tur === 'daire' ? 0 : G.kume.includes(d.id) ? 6 : ((i * 37) % 25) - 12, faz: i * 1.7, belir: 0, isik: 1, uzer: 0 }));
const bul = Object.fromEntries(D.map((d) => [d.id, d])), cocuk = (id) => D.filter((d) => d.ust === id), soy = (id) => cocuk(id).flatMap((c) => [c, ...soy(c.id)]), kumeler = G.kume.map((k) => bul[k]);
let yer = 'genis', B = G.boy.genis;

const doku = (w, h, ciz) => {   // kırmızı: beyaz yazı ve simge, yeşil: renkli rozet, mavi: gri alt satır
  const S = 4, c = document.createElement('canvas'); c.width = Math.ceil(w * S); c.height = Math.ceil(h * S); const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'lighter'; x.scale(S, S); ciz(x);
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; return t;
};
const simge = (x, s, X, Y, boy) => { x.save(); x.translate(X, Y); x.scale(boy / 24, boy / 24); const p = new Path2D(s.d); if (s.dolu) { x.fillStyle = '#f00'; x.fill(p); } else { x.strokeStyle = '#f00'; x.lineWidth = 1.7; x.lineCap = x.lineJoin = 'round'; x.stroke(p); } x.restore(); };
const yaz = (x, y, X, Y, r = '#f00') => { x.save(); x.translate(X, Y); x.fillStyle = r; x.fill(new Path2D(y[0])); x.restore(); };

const KOSE = 'varying vec2 vP;uniform vec2 uBoy;uniform float uBuyu;void main(){vP=(uv-.5)*uBoy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy*uBoy*uBuyu,0.,1.);}', KN = kumeler.length;
const BAS = `precision highp float;varying vec2 vP;uniform vec2 uBoy;uniform float uT,uIsik,uBelir,uUzer,uFaz;uniform vec3 uR1,uR2;uniform sampler2D uDoku;
float cizgi(float d,float w){float a=fwidth(d);return 1.-smoothstep(w*.5,w*.5+a*1.2,abs(d));}
float dolu(float d){float a=fwidth(d);return 1.-smoothstep(-a*.6,a*.6,d);}
vec3 ton(float k){return mix(uR2,uR1,.5+.5*sin(k));}
void ust(inout vec4 c,vec3 r,float a){float o=a+c.a*(1.-a);c.rgb=o>0.?(r*a+c.rgb*c.a*(1.-a))/o:r;c.a=o;}`;
const SON = 'c.a*=mix(.24,1.,uIsik)*uBelir;gl_FragColor=vec4(c.rgb*mix(.75,1.,uIsik),c.a);}';
const KART = `${BAS}uniform float uKume;void main(){vec4 c=vec4(0.);vec2 k=uBoy*.5-14.;vec2 q=abs(vP)-k+15.;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-15.;
vec2 g=abs(vP+vec2(0.,4.))-k+15.;float s=length(max(g,0.))+min(max(g.x,g.y),0.)-15.;ust(c,vec3(0.),(1.-smoothstep(-5.,9.,s))*.42);ust(c,uR1,(1.-smoothstep(0.,13.,abs(d)))*.16*uUzer);
ust(c,mix(vec3(.088,.092,.108),vec3(.143,.15,.174),vP.y/(2.*k.y)+.5),dolu(d));ust(c,uR1,dolu(d)*(.06+.065*uKume+.09*uUzer));
float f=vP.x*.018+vP.y*.03-uT*.6+uFaz;ust(c,ton(f),cizgi(d+.6,.5)*(.26+.26*uKume+.42*uUzer));
float r=length(vP-vec2(-k.x+${11 + G.rs}.,0.));ust(c,uR1,exp(-pow((r-${G.rs}.)/4.6,2.))*(.3+.08*sin(uT*.9+uFaz)+.2*uUzer));ust(c,uR1,dolu(r-${G.rs}.)*.2);ust(c,ton(f+1.2),cizgi(r-${G.rs}.,1.7));
vec3 t=texture2D(uDoku,vP/uBoy+.5).rgb;ust(c,mix(uR1,vec3(1.),.14),t.g);ust(c,vec3(.665,.69,.73),t.b);ust(c,vec3(1.),t.r);${SON}`;
const DAIRE = `${BAS}uniform vec3 uYay[${KN}];uniform float uR,uCok;void main(){vec4 c=vec4(0.);float r=length(vP),a=atan(vP.y,vP.x),n=.5+.5*sin(uT*.6+uFaz);float w=fract((1.5707963-a+uT*.16)/6.2831853);
vec3 h=mix(mix(uR1,vec3(1.,.604,.239),smoothstep(0.,.5,abs(fract(w+.1)*2.-1.))),uR2,smoothstep(.5,1.,abs(fract(w+.1)*2.-1.)));float ara=1.;
if(uCok>.5){float s=w*${KN}.;int j=int(floor(s));for(int i=0;i<${KN};i++)if(i==j)h=uYay[i];float e=min(fract(s),1.-fract(s))*6.2831853/${KN}.*uR;ara=smoothstep(3.,4.5,e);}
ust(c,h,exp(-pow((r-uR)/13.,2.))*(.24+.06*n+.12*uUzer));ust(c,h,exp(-pow((r-uR)/34.,2.))*.075);ust(c,vec3(1.),cizgi(r-uR-13.,.5)*.1);
ust(c,mix(vec3(.088,.092,.108),vec3(.15,.157,.18),vP.y/(2.*uR)+.5),dolu(r-uR));ust(c,h,cizgi(r-uR,3.4)*ara);ust(c,vec3(1.),texture2D(uDoku,vP/uBoy+.5).r);${SON}`;

const kare = new PlaneGeometry(1, 1), renk = (h) => { const c = new Color(); c.setStyle(h, NoColorSpace); return new Vector3(c.r, c.g, c.b); };
for (const d of D) {
  let w, h, ciz; d.yw = d.daire ? d.r + 14 : d.w / 2; d.yust = d.yalt = d.daire ? d.r + 14 : G.h / 2;
  if (d.daire) { w = h = (d.r + 70) * 2; ciz = (x) => { if (d.alt) { yaz(x, d.yazi, (w - d.yazi[1]) / 2, h / 2 - 3); yaz(x, d.alt, (w - d.alt[1]) / 2, h / 2 + 27); } else yaz(x, d.yazi, (w - d.yazi[1]) / 2, h / 2 + 10.5); }; }
  else { w = d.w + 28; h = G.h + 28; ciz = (x) => { const X = 14, m = h / 2, t = X + 22 + G.rs * 2; simge(x, d.simge, X + 11 + G.rs - 9, m - 9, 18); yaz(x, d.yazi, t, m - 2.6); yaz(x, d.alt, t, m + 15.4, '#00f');
    if (d.rozet) { const g = d.rozet[1] + 18, R = X + d.w - g - 11; x.beginPath(); x.roundRect(R, m - 12.5, g, 25, 7.5); x.fillStyle = 'rgb(0,40,0)'; x.fill(); x.lineWidth = 1; x.strokeStyle = 'rgb(0,60,0)'; x.stroke(); yaz(x, d.rozet, R + 9, m + 4.5, '#0f0'); } }; }
  d.u = { uT: ortak.uT, uBoy: { value: new Vector2(w, h) }, uBuyu: { value: 1 }, uIsik: { value: 1 }, uBelir: { value: 0 }, uUzer: { value: 0 }, uFaz: { value: d.faz }, uR1: { value: renk(d.renk[0]) }, uR2: { value: renk(d.renk[1]) }, uDoku: { value: doku(w, h, ciz) } };
  if (d.daire) Object.assign(d.u, { uYay: { value: kumeler.map((k) => renk(k.renk[0])) }, uR: { value: d.r }, uCok: { value: d.id === 'd' ? 1 : 0 } }); else d.u.uKume = { value: d.kume === d.id ? 1 : 0 };
  d.m = new Mesh(kare, new ShaderMaterial({ uniforms: d.u, vertexShader: KOSE, fragmentShader: d.daire ? DAIRE : KART, transparent: true, depthTest: false, depthWrite: false })); d.m.renderOrder = 10 + d.i; d.m.frustumCulled = false; sahne.add(d.m);
}

// ---- bağlar: kavis köşe gölgelendiricide hesaplanır, kalınlık ekran pikselinde sabittir
const ADIM = 56, bagG = new BufferGeometry(), kose = new Float32Array((ADIM + 1) * 6), dizin = [];
for (let i = 0; i <= ADIM; i++) { kose.set([i / ADIM, -1, 0, i / ADIM, 1, 0], i * 6); if (i < ADIM) { const a = i * 2; dizin.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
bagG.setAttribute('position', new BufferAttribute(kose, 3)); bagG.setIndex(dizin);
const BAGV = `uniform vec3 uA,uB,uC,uE;uniform vec2 uEkran;uniform float uOran;varying float vK,vS;varying vec3 vW;
vec3 bz(float t){float u=1.-t;return u*u*u*uA+3.*u*u*t*uC+3.*u*t*t*uE+t*t*t*uB;}void main(){float t=position.x;vec3 w=bz(t);vW=w;vK=t;vS=position.y;mat4 m=projectionMatrix*viewMatrix;vec4 a=m*vec4(w,1.),b=m*vec4(bz(t+.01),1.),z=m*vec4(bz(t-.01),1.);
vec2 d=normalize((b.xy/b.w-z.xy/z.w)*uEkran+1e-5);a.xy+=vec2(-d.y,d.x)*position.y*9.*uOran/uEkran*2.*a.w;gl_Position=a;}`;
const BAGF = `precision highp float;varying float vK,vS;varying vec3 vW;uniform vec3 uA,uB,uR1,uR2;uniform vec4 uKa,uKb;uniform float uT,uCiz,uIsik,uVur,uFaz,uHizi,uAkis,uKesik,uBoyu;
bool ic(vec3 m,vec4 k){vec2 q=abs(vW.xy-m.xy);return k.z>.5?length(q)<k.x:max(q.x-k.x,q.y-k.y)<0.;}
void main(){if(vK>uCiz||ic(uA,uKa)||ic(uB,uKb))discard;float s=abs(vS)*9.,c=1.-smoothstep(.5,1.35,s);
if(uKesik>.5){gl_FragColor=vec4(uR1,c*.4*step(.42,fract(vK*uBoyu/12.))*uAkis*mix(.2,1.,uIsik));return;}
float f=fract(uT*uHizi+uFaz)*1.7-.1,b=(f-vK)*uBoyu,q=exp(-(b*b+s*s*7.)*.011),o=exp(-(b*b*.5+s*s)*.16),z=b>0.?exp(-b*.022)*c:0.;q*=uAkis;o*=uAkis;z*=uAkis;
float uc=exp(-abs(uCiz-vK)*40.)*step(uCiz,.999)*c;float a=c*(.56+.4*uVur)+q*.42+o+z*.6+uc;gl_FragColor=vec4(mix(mix(uR1,uR2,vK*.3),vec3(1.),clamp(o*1.1+uc*.6+z*.25,0.,1.)),min(a,1.)*mix(.18,1.,uIsik));}`;
const kut = (d) => new Vector4(d.daire ? d.r + 1 : d.w / 2 - 1, d.daire ? 0 : G.h / 2 - 1, d.daire ? 1 : 0, 0);
const baglar = G.bag.map((g, i) => {
  const b = bul[g.b], u = { uT: ortak.uT, uEkran: ortak.uEkran, uOran: ortak.uOran, uA: { value: new Vector3() }, uB: { value: b.p }, uC: { value: new Vector3() }, uE: { value: new Vector3() }, uR1: b.u.uR1, uR2: b.u.uR2, uKa: { value: new Vector4() }, uKb: { value: kut(b) }, uCiz: { value: 0 }, uIsik: { value: 1 }, uVur: { value: 0 }, uAkis: { value: 0 }, uFaz: { value: (i * .618) % 1 }, uHizi: { value: .11 + (i * 7 % 5) * .014 }, uKesik: { value: g.kesik ? 1 : 0 }, uBoyu: { value: 100 } };
  const m = new Mesh(bagG, new ShaderMaterial({ uniforms: u, vertexShader: BAGV, fragmentShader: BAGF, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide })); m.frustumCulled = false; m.renderOrder = 5; sahne.add(m); return { g, a: b, b, u, m };
});
const bagla = () => { for (const b of baglar) { const a = bul[b.g.a[yer]]; b.m.visible = !!a; if (a) { b.a = a; b.yon = b.g.yon[yer]; b.u.uA.value = a.p; b.u.uKa.value = kut(a); } } };

// ---- arka plan: duman, noktalı zemin, gren
{ const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: ortak, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vN;void main(){vN=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `precision highp float;varying vec2 vN;uniform float uT,uAcilis,uOran,uGren;uniform vec2 uEkran;uniform vec3 uKam;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
void main(){float o=uEkran.x/uEkran.y;vec2 w=uKam.xy+vN*vec2(o,1.)*${tanF.toFixed(5)}*(uKam.z+140.);vec2 q=(uKam.xy*.55+vN*vec2(o,1.)*(420.+uKam.z*.09))*.0021;float t=uT*.012;
vec2 e=vec2(fbm(q+vec2(t,0.)),fbm(q+vec2(4.2,-t*1.3)));float d=fbm(q*1.15+e*1.7+vec2(-t,t*.6));d=smoothstep(.34,.86,d);
vec3 c=vec3(.074,.078,.089)+vec3(.115,.119,.13)*d*(.55+.45*e.x)*uGren;c*=1.-.3*uGren*dot(vN*vec2(.75,.85),vN*vec2(.75,.85));
float a=64.,px=2.*${tanF.toFixed(5)}*(uKam.z+140.)/uEkran.y;vec2 g=abs((fract(w/a)-.5)*a);float k=max(max(g.x-2.6,g.y-.1),0.),l=max(max(g.y-2.6,g.x-.1),0.);c+=vec3(.8,.83,.88)*(1.-smoothstep(0.,px*1.3,min(k,l)))*.3*smoothstep(5.,1.6,px*uOran);
c+=(h(gl_FragCoord.xy+fract(uT)*71.)-.5)*.018*uGren;gl_FragColor=vec4(max(c,0.)*uAcilis,1.);}` })); m.frustumCulled = false; m.renderOrder = 0; sahne.add(m); }

// ---- toz: kamera hızlanınca hareket yönünde hafifçe uzar
{ const N = 110, g = new InstancedBufferGeometry(); g.index = kare.index; g.setAttribute('position', kare.attributes.position); const y = new Float32Array(N * 4); let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) y.set([(r() - .5) * 1900, (r() - .5) * 1500, r() * 520 - 200, r()], i * 4); g.setAttribute('aY', new InstancedBufferAttribute(y, 4)); g.instanceCount = N;
  const m = new Mesh(g, new ShaderMaterial({ uniforms: ortak, transparent: true, depthTest: false, depthWrite: false, vertexShader: `attribute vec4 aY;uniform float uT,uOran;uniform vec2 uEkran,uHiz;varying vec2 vP;varying float vA;
void main(){vec3 w=aY.xyz+vec3(sin(uT*.07+aY.w*40.),cos(uT*.06+aY.w*70.),0.)*26.;vec4 c=projectionMatrix*viewMatrix*vec4(w,1.);float b=(1.6+aY.w*1.8)*uOran;float z=length(uHiz);vec2 y=z>.01?uHiz/z:vec2(1.,0.);float u=min(z*.35,16.)*uOran;
vP=position.xy*2.;vec2 k=y*position.x*(b+u)+vec2(-y.y,y.x)*position.y*b;c.xy+=k/uEkran*2.*c.w;gl_Position=c;vA=(.12+.3*aY.w)*(.6+.4*sin(uT*.5+aY.w*60.))*b/(b+u*.5);}`,
    fragmentShader: 'precision highp float;varying vec2 vP;varying float vA;uniform float uAcilis;void main(){float d=length(vP);gl_FragColor=vec4(.78,.82,.87,(1.-smoothstep(.2,1.,d))*vA*uAcilis);}' })); m.frustumCulled = false; m.renderOrder = 2; if (!KAYIT) sahne.add(m); }

// ---- kamera
const bak = { x: 0, y: 0, z: 1600 }, kh = { x: 0, y: 0, z: 1600 }, kv = { x: 0, y: 0, z: 0 }; let genelZ = 1600, W = 1, H = 1, sert = 1;
const evler = () => { const [w, h] = B, m = orta0(); for (const d of D) { const p = d[yer]; d.ev.set(p[0] - m[0], m[1] - p[1], d.z); } bagla(); orta.x = w / 2 - m[0]; orta.y = m[1] - h / 2; };
const orta0 = () => bul.d[yer];
const orta = { x: 0, y: 0 }, genel = () => ({ x: orta.x, y: yer === 'dar' ? orta.y + B[1] / 2 - genelZ * tanF : orta.y, z: genelZ });
function boyutla() {
  W = innerWidth; H = innerHeight; const o = min(devicePixelRatio || 1, 2); cizici.setPixelRatio(o); cizici.setSize(W, H, false); ortak.uOran.value = o; ortak.uEkran.value.set(W * o, H * o); kam.aspect = W / H; kam.updateProjectionMatrix();
  const y = W / H < .8 ? 'dar' : 'genis', ilk = !boyutla.oldu; if (y !== yer || ilk) { yer = y; B = G.boy[y]; evler(); for (const d of D) d.p.copy(d.ev); }
  genelZ = yer === 'dar' ? B[0] / 2 / (tanF * kam.aspect) * 1.02 : max(B[1] / 2 / tanF, B[0] / 2 / (tanF * kam.aspect)) * 1.03; if (!secili && durum !== 'acilis' && !ilk) git(genel()); boyutla.oldu = true;
}
const git = (k, s = 1) => { bak.x = k.x; bak.y = k.y; bak.z = k.z; sert = s; };
const odak = (d, yakin) => {   // düğümü ve çevresini, panelden boş kalan alana sığdırıp ortalar
  const p = panel.classList.contains('acik') ? panel.getBoundingClientRect() : null, alt = p && p.width > W * .7, gw = p && !alt ? W - (W - p.left) : W, gh = alt ? p.top : H, L = d.id === 'v' || (d.id === 'd' && yer === 'dar') ? [d] : [d, ...cocuk(d.id)];
  const x0 = min(...L.map((n) => n.ev.x - n.yw)), x1 = max(...L.map((n) => n.ev.x + n.yw)), y0 = min(...L.map((n) => n.ev.y - n.yalt)), y1 = max(...L.map((n) => n.ev.y + n.yust));
  const z = max(genelZ * yakin, max((x1 - x0 + 44) / gw, (y1 - y0 + 60) / gh) * H / 2 / tanF), b = z * tanF / (H / 2); return { x: (x0 + x1) / 2 + (W - gw) / 2 * b, y: (y0 + y1) / 2 - (H - gh) / 2 * b, z };
};

// ---- seçim ve panel
let secili = null, uzerinde = null, tur = -1, durum = 'acilis', bosta = 0;
const kac = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
function sec(d, kaynak) {
  secili = d; tur = -1; bosta = 0; ipucu.classList.remove('acik'); if (durum === 'acilis') acilisBitir();
  if (!d) { panel.classList.remove('acik'); git(genel()); return; }
  const y = cocuk(d.id); panel.style.setProperty('--r1', d.renk[0]);
  icerik.innerHTML = `<h1>${kac(d.ad)}</h1><p>${kac(d.detay)}</p>${y.length ? `<ul>${y.map((c) => `<li><button data-git="${c.id}"><b>${kac(c.ad)}</b>${kac(c.detay)}</button></li>`).join('')}</ul>` : ''}${d.adres || d.ust ? `<div class="alt">${d.adres ? `<a href="${d.adres}" target="_blank" rel="noopener">GitHub’da aç</a>` : ''}${d.ust ? `<button data-git="${d.ust}">${kac(bul[d.ust].ad)}</button>` : ''}</div>` : ''}`;
  panel.scrollTop = 0; panel.classList.add('acik'); git(odak(d, d.id === 'v' || d.id === 'd' ? .8 : G.kume.includes(d.id) ? .6 : .46)); if (kaynak === 'klavye') $('#kapat').focus({ preventScroll: true });
}
panel.addEventListener('click', (e) => { const b = e.target.closest('[data-git]'); if (b) sec(bul[b.dataset.git], e.detail === 0 ? 'klavye' : ''); });
let donus = null; const kapat = () => { const k = panel.contains(document.activeElement); sec(null); if (k) donus?.focus({ preventScroll: true }); }; $('#kapat').onclick = kapat;
addEventListener('keydown', (e) => { if (e.key === 'Escape' && secili) kapat(); });
for (const d of D) { const b = document.createElement('button'); b.textContent = d.ad; b.onfocus = () => { uzerinde = d; }; b.onblur = () => { uzerinde = null; }; b.onclick = () => { donus = b; sec(d, 'klavye'); }; $('#liste').append(b); }

// ---- fare ve dokunma
const dunya = (x, y, z = 0) => { const b = (kam.position.z - z) * tanF; return { x: kam.position.x + (x / W * 2 - 1) * b * kam.aspect, y: kam.position.y - (y / H * 2 - 1) * b }; };
const altinda = (x, y) => { let s = null; for (const d of D) { if (d.belir < .6) continue; const q = dunya(x, y, d.p.z), dx = q.x - d.p.x, dy = q.y - d.p.y; if (d.daire ? hypot(dx, dy) < d.yw : abs(dx) < d.yw + 3 && dy < d.yust + 3 && dy > -d.yalt - 3) s = d; } return s; };
const P = new Map(); let tut = null, bas = null, kis = 0;
const el = () => { bosta = 0; if (durum === 'acilis') acilisBitir(); if (tur >= 0) { tur = -1; git({ ...kh, z: kh.z }); } };
kanvas.addEventListener('pointerdown', (e) => { kanvas.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); el(); if (P.size === 1) { const d = altinda(e.clientX, e.clientY); bas = { x: e.clientX, y: e.clientY, t: performance.now(), d, oynadi: false }; if (d) { const q = dunya(e.clientX, e.clientY, d.p.z); tut = { d, dx: d.p.x - q.x, dy: d.p.y - q.y, x: d.p.x, y: d.p.y }; } } else { tut = null; bas = null; const [a, b] = [...P.values()]; kis = hypot(a.x - b.x, a.y - b.y); } });
kanvas.addEventListener('pointermove', (e) => {
  const o = P.get(e.pointerId); if (!o) { if (e.pointerType !== 'touch') { uzerinde = altinda(e.clientX, e.clientY); kanvas.classList.toggle('uzer', !!uzerinde); } return; }
  const dx = e.clientX - o.x, dy = e.clientY - o.y, eski = [...P.values()].map((p) => ({ ...p })); o.x = e.clientX; o.y = e.clientY; bosta = 0; if (bas && hypot(e.clientX - bas.x, e.clientY - bas.y) > 5 && !bas.oynadi) { bas.oynadi = true; kanvas.classList.add('tut'); ipucu.classList.remove('acik'); }
  const b = kam.position.z * tanF / (H / 2);
  if (P.size === 2) { const [p, q] = [...P.values()], u = hypot(p.x - q.x, p.y - q.y), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2; bak.x -= (mx - (eski[0].x + eski[1].x) / 2) * b; bak.y += (my - (eski[0].y + eski[1].y) / 2) * b; if (kis) yakinlas(kis / u, mx, my); kis = u; sert = 5; ipucu.classList.remove('acik'); }
  else if (tut) { if (bas?.oynadi) { const q = dunya(e.clientX, e.clientY, tut.d.p.z); tut.x = q.x + tut.dx; tut.y = q.y + tut.dy; } }
  else if (bas?.oynadi) { bak.x = sikis(bak.x - dx * b, -B[0] * .75, B[0] * .75); bak.y = sikis(bak.y + dy * b, -B[1] * .75, B[1] * .75); sert = 5; }
});
const birak = (e) => { if (!P.delete(e.pointerId)) return; kanvas.classList.remove('tut'); kis = 0; if (bas && !bas.oynadi && e.type === 'pointerup') { if (bas.d) sec(bas.d); else if (secili) sec(null); } tut = null; bas = null; if (e.pointerType === 'touch') uzerinde = null; };
kanvas.addEventListener('pointerup', birak); kanvas.addEventListener('pointercancel', birak); kanvas.addEventListener('pointerleave', () => { if (!P.size) uzerinde = null; });
function yakinlas(k, x, y) { const z = sikis(bak.z * k, genelZ * .22, genelZ * 1.7), g = z / bak.z, ux = (x / W * 2 - 1) * tanF * kam.aspect, uy = -(y / H * 2 - 1) * tanF; bak.x += ux * bak.z * (1 - g); bak.y += uy * bak.z * (1 - g); bak.z = z; }
kanvas.addEventListener('wheel', (e) => { e.preventDefault(); el(); ipucu.classList.remove('acik'); yakinlas(exp(sikis(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * .0016), e.clientX, e.clientY); sert = 2.4; }, { passive: false });

// ---- zaman akışı
let T = 0, tA = 0;
const acilisBitir = () => { durum = 'serbest'; tA = 99; ortak.uAcilis.value = 1; git(genel()); };
function akis(dt) {
  if (durum === 'acilis') {
    tA += dt; ortak.uAcilis.value = yum(tA / 2.2);
    if (tA > 1.9) git(genel(), .55); if (tA > 6) { durum = 'serbest'; bosta = KAYIT ? 99 : 22; if (!KAYIT) ipucu.classList.add('acik'); }
  } else if (!secili && !SAKIN) {
    bosta += dt;   // kimse dokunmuyorsa kümeleri bir kez yavaşça gezer, sonra genel görünüme döner
    if (tur < 0 && bosta > 30) { tur = 0; bosta = 0; git(odak(kumeler[0], .62), .4); }
    else if (tur >= 0 && bosta > (KAYIT ? 1.9 : 5.5)) { bosta = 0; if (++tur >= kumeler.length) { tur = -1; git(genel(), .4); bosta = -15; } else git(odak(kumeler[tur], .62), .4); }
  }
}
const zaman = (d) => d.id === 'v' ? .5 : d.kume === d.id && !G.kume.includes(d.id) ? 2.1 : G.kume.includes(d.id) ? 2.7 + G.kume.indexOf(d.id) * .12 : 3.3 + G.kume.indexOf(d.kume) * .12 + (+d.id.slice(-1)) * .09;
const yay = (o, h, hedef, w, dt) => { const f = 1 + 2 * dt * w, a = 1 / (f + dt * dt * w * w); const x = (f * o + dt * h + dt * dt * w * w * hedef) * a; return [x, (h + dt * w * w * (hedef - o)) * a]; };
function adim(dt) {
  T += dt; ortak.uT.value = T; akis(dt);
  const w = 2.1 * Math.sqrt(sert) * 1.5, ox = kh.x, oy = kh.y; for (const k of ['x', 'y', 'z']) [kh[k], kv[k]] = SAKIN ? [bak[k], 0] : yay(kh[k], kv[k], bak[k], w, dt);
  kam.position.set(kh.x + (SAKIN || KAYIT ? 0 : sin(T * .11) * 5), kh.y + (SAKIN || KAYIT ? 0 : cos(T * .09) * 4), kh.z); ortak.uKam.value.copy(kam.position); const pb = kh.z * tanF / (H / 2); ortak.uHiz.value.set((ox - kh.x) / pb, (oy - kh.y) / pb).multiplyScalar(dt ? 1 / 60 / dt : 0);
  // aktif düğüm ve çevresi
  const e = secili || (durum !== 'acilis' && uzerinde) || (tur >= 0 ? kumeler[tur] : null), L = e && e.id !== 'v' ? new Set([e.id, e.ust, bul[e.ust]?.ust, 'v', ...soy(e.id).map((c) => c.id)]) : null, kY = 1 - exp(-dt * 5);
  for (const d of D) {
    d.isik += ((L && !L.has(d.id) ? 0 : 1) - d.isik) * kY; d.uzer += ((d === uzerinde || d === secili ? 1 : 0) - d.uzer) * (1 - exp(-dt * 10));
    const s = zaman(d), t = sikis((tA - s) / .9); d.belir = yum(t * 1.4);
    const b = t >= 1 ? 1 : 1 - .16 * exp(-5 * t) * cos(9 * t); d.u.uBuyu.value = b * (1 + .025 * d.uzer); d.u.uBelir.value = d.belir; d.u.uIsik.value = d.isik; d.u.uUzer.value = d.uzer;
    // yaylı hareket: her düğüm evine, evi de bağlı olduğu düğüme bağlı
    const a = bul[d.ust], o = a ? (a.daire ? .3 : .85) : 0, y = SAKIN ? 0 : 1, hx = d.ev.x + (a ? (a.p.x - a.ev.x) * o : 0) + sin(T * .55 + d.faz) * 1.6 * y, hy = d.ev.y + (a ? (a.p.y - a.ev.y) * o : 0) + cos(T * .47 + d.faz * 1.3) * 2 * y;
    if (tut?.d === d && bas?.oynadi) { d.v.x = (tut.x - d.p.x) * 14; d.v.y = (tut.y - d.p.y) * 14; } else { d.v.x += ((hx - d.p.x) * 46 - d.v.x * 8.5) * dt; d.v.y += ((hy - d.p.y) * 46 - d.v.y * 8.5) * dt; }
  }
  for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) {   // düğümler birbirinin üstüne binmesin
    const a = D[i], b = D[j], ax = a.p.x, ay = a.p.y + (a.yust - a.yalt) / 2, bx = b.p.x, by = b.p.y + (b.yust - b.yalt) / 2, gx = a.yw + b.yw + 5 - abs(ax - bx), gy = (a.yust + a.yalt + b.yust + b.yalt) / 2 + 5 - abs(ay - by); if (gx <= 0 || gy <= 0) continue;
    const fa = tut?.d === a ? 0 : 1, fb = tut?.d === b ? 0 : 1; if (gx < gy) { const f = Math.sign(ax - bx || 1) * gx * 120 * dt; a.v.x += f * fa; b.v.x -= f * fb; } else { const f = Math.sign(ay - by || 1) * gy * 120 * dt; a.v.y += f * fa; b.v.y -= f * fb; }
  }
  for (const d of D) { d.p.x += d.v.x * dt; d.p.y += d.v.y * dt; d.p.z = d.ev.z; d.m.position.set(d.p.x, d.p.y, d.p.z); }
  for (const { a, b, u, yon, g, m } of baglar) {
    if (!m.visible) continue; const s = zaman(b) - .8, p = a.p, q = b.p, x = (p.x + q.x) / 2, y = (p.y + q.y) / 2; u.uCiz.value = g.kesik ? 1 : yum((tA - s) / 1.1); u.uAkis.value = yum((tA - s - 1.4) / 1.4) * (SAKIN && !g.kesik ? 0 : 1); u.uBoyu.value = hypot(p.x - q.x, p.y - q.y) * 1.08;
    if (yon === 'x') { u.uC.value.set(x, p.y, p.z); u.uE.value.set(x, q.y, q.z); } else if (yon === 'y') { u.uC.value.set(p.x, y, p.z); u.uE.value.set(q.x, y, q.z); } else { u.uC.value.set(p.x, q.y, p.z); u.uE.value.set(p.x, q.y, q.z); }
    const l = min(a.isik, b.isik); u.uIsik.value = l; const v = L && L.has(a.id) && L.has(b.id) ? 1 : 0; u.uVur.value += (v - u.uVur.value) * kY;
  }
  cizici.render(sahne, kam);
}
addEventListener('resize', boyutla); boyutla();
if (SAKIN) { Object.assign(kh, genel()); acilisBitir(); ipucu.classList.add('acik'); } else { Object.assign(kh, { x: bul.v.ev.x, y: bul.v.ev.y, z: genelZ * 1.9 }); git({ x: bul.v.ev.x, y: bul.v.ev.y, z: genelZ * (yer === 'dar' ? .8 : .42) }, .75); }
if (KAYIT) globalThis.graf = { adim, D, get tur() { return tur; }, get T() { return T; } };
else { let o = 0; const don = (t) => { const dt = min((t - (o || t)) / 1000, .1); o = t; const n = Math.ceil(dt / .02) || 1; if (n > 1) { for (let i = 1; i < n; i++) adimSessiz(dt / n); } adim(dt / n); requestAnimationFrame(don); }; requestAnimationFrame(don); }
function adimSessiz(dt) { const r = cizici.render; cizici.render = () => {}; try { adim(dt); } finally { cizici.render = r; } }
if (soru.has('dene')) globalThis.graf = { D, sec, bul, kam, get tur() { return tur; }, get secili() { return secili; }, get durum() { return durum; }, ekran: (d) => { const v = d.p.clone().project(kam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; } };
