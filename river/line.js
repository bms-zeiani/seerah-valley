(()=>{'use strict';
const T=THREE,$=i=>document.getElementById(i),W=$('w'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(hs(i,j),hs(i+1,j),u),lerp(hs(i,j+1),hs(i+1,j+1),u),v)},fb=(x,y,o)=>{let a=.5,s=0;for(let k=0;k<o;k++){s+=a*vn(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s};

/* ---------- layout: one long bending line, with families branching off it ---------- */
const N=PEOPLE.map(p=>({...p,tx:p.x,e_:p.e||[]}));
N.push({n:'Muhammad ﷺ',b:'Muhammad ﷺ',ar:'محمد ﷺ',tx:['The last of the prophets, and the reason for this map. The whole river leads up to him, and his own family begins here.'],e_:[["Qur’an 33:40",'https://quran.com/33/40'],['Bukhari, before 3851','https://sunnah.com/bukhari:3851']],sub:'The Messenger of Allah'});
{const q=N.find(p=>p.b=='Abdullah');q.tx=[q.tx[0],'He died before his son was born.']}
for(const[id,n,ar,fa,cat,o={}]of KIN){const big=cat!='N'||o.big||o.hid;N.push({id,n,b:n.replace(/ \((AS|RA)\)/,''),ar,fa,cat,f:o.f,m:o.m,w:o.w,hid:o.hid,mi:big?0:1,tx:o.x?[o.x]:[],e_:o.e||[],sub:o.s||'',o:o.o,sd:o.sd,own:o.own,g:o.g,rt:o.rt,dot:o.dot,nw:1})}
const by=n=>N.find(p=>p.id==n)||N.find(p=>!p.nw&&(p.n==n||p.b==n));
const main=N.filter(p=>!p.nw&&p.side===undefined&&p.arm===undefined);for(const p of main)p.cat='L';
for(const n in FIX){const p=by(n),[fa,c,m]=FIX[n];p.fa=fa;p.cat=c=='P0'?'P0':c;p.m=m}for(const n in SDO)[by(n).sd,by(n).o]=SDO[n];for(const n in ORDR)by(n).o=ORDR[n];
for(const n of['Aminah','Barrah','Khadijah (RA)','Fatimah bint Amr','Sarah (AS)','Hajar (AS)','Ismail’s first wife','Ismail’s second wife'])by(n).f=1;
for(const p of N){if(!p.cat)p.cat='N';if(p.side!==undefined&&!p.fa)p.fa=p.father}for(let i=1;i<main.length;i++)if(!main[i].gap&&!main[i-1].gap)main[i].fa=main[i-1].n;
for(const p of N){p.pa=p.fa?by(p.fa):null;p.mo=p.m?by(p.m):null;p.hu=p.w?by(p.w):null;p.gp=p.g?by(p.g):null}
const TEN=['Abu Bakr (RA)','Umar (RA)','Uthman (RA)','Ali (RA)','Talhah (RA)','Al-Zubayr (RA)','Abd al-Rahman ibn Awf (RA)','Sa’d (RA)','Sa’id ibn Zayd (RA)','Abu Ubaydah (RA)'];for(const n of TEN)by(n).ten=1;
const CLAN={'Al-Ansar':'The Ansar of Madinah','Al-Harith ibn Fihr':'Banu al-Harith','Adiyy':'Banu Adiyy','Taym':'Banu Taym','Makhzum':'Banu Makhzum','Zuhrah':'Banu Zuhrah','Abd al-Dar':'Banu Abd al-Dar','Abd al-Uzza':'Banu Asad','Abd Shams':'Banu Abd Shams','Al-Muttalib':'Banu al-Muttalib','Nawfal':'Banu Nawfal','Abu Talib':'Family of Abu Talib','Al-Abbas (RA)':'Family of al-Abbas','Asad Kh':'Asad ibn Khuzaymah','Amir L':'Banu Amir','Jumah':'Banu Jumah','Sahm':'Banu Sahm','Al-Harith':'Family of al-Harith','Abu Lahab':'Family of Abu Lahab','Al-Zubayr AM':'Family of al-Zubayr','Banu Sa’d':'Banu Sa’d'};
// ---- a tidy place for everyone. u runs outward from the river, v across. Small families sit along both banks, big ones get a stream of their own
const kidsOf=p=>N.filter(q=>(q.pa==p||q.hu==p||q.gp==p)&&!q.main&&q.arm===undefined&&!q.fan).map((q,i)=>[q,i]).sort((a,b)=>(a[0].w?-20:0)+(a[0].o||5)-(b[0].w?-20:0)-(b[0].o||5)||a[1]-b[1]).map(a=>a[0]);
const plan=p=>{const K=kidsOf(p),lf=K.filter(q=>!kidsOf(q).length),bg=K.filter(q=>kidsOf(q).length).map(plan);const four=lf.length>5,st=four?3.3:4.7,row=four?[-1,1,-2,2]:[-1,1],solo=lf.length==1&&!bg.length&&!lf[0].w&&!lf[0].dot;
 const L=solo?[{p:lf[0],u:7,v:0,up:3.4,dn:3.6,solo:1}]:lf.map((q,i)=>({p:q,u:6.2+i*st,v:row[i%row.length]*5.8,leaf:1}));const z=solo||!lf.length?0:4.6+lf.length*st;let up=3.4,dn=3.6;for(const l of L)if(l.leaf){up=Math.max(up,-l.v+3);dn=Math.max(dn,l.v+4)}
 const H=bg.reduce((a,b)=>a+b.up+b.dn+.8,0);let v=bg.length==1?-bg[0].up:-H/2;for(const b of bg){b.v=v+b.up;v+=b.up+b.dn+.8;b.u=(b.p.mi?4.1:7)+z+(bg.length>1?3.2:0)+(p.hid?0:0);up=Math.max(up,b.up-b.v);dn=Math.max(dn,b.v+b.dn)}
 return{p,L,bg,z,up,dn}};
const sides=[],lagS={'1':0,'-1':0};for(const m of N.filter(p=>!p.nw&&p.side===undefined&&p.arm===undefined)){m.main=1}
for(const m of main)for(const q of kidsOf(m)){const s0=q.side!==undefined?SIDE[q.side].s:0,pl=plan(q);sides.push({p:[q],m,pl,h:pl.up+pl.dn+1.2,s:q.sd||s0||1})}
let z=0;const low={'1':-99,'-1':-99};for(const m of main){m.pz=z;const S=sides.filter(s=>s.m==m),T0={'1':0,'-1':0};for(const s of S)T0[s.s]+=s.h;
 const w=Math.max(T0[1]?T0[1]+Math.max(0,low[1]-z-4):0,T0[-1]?T0[-1]+Math.max(0,low[-1]-z-4):0),gp=m.b=='Ibrahim'?27:m.b=='Ismail'?37:m.gap?21:Math.max(8.2,w?w+4:0);const last={'1':z+2,'-1':z+3.4};
 for(const s of S){s.row=Math.max(z+4,low[s.s])+s.pl.up;low[s.s]=s.row+s.pl.dn+1.2;s.z=clamp(s.row-4,last[s.s],z+gp-2.5);last[s.s]=s.z+2.2}z+=gp}
const ANS=by('Al-Ansar'),ansP=plan(ANS);const deep=Math.max(...sides.filter(s=>s.s<0&&(s.pl.bg.length||s.pl.L.length)).map(s=>s.row+s.pl.dn));ANS.y0=Math.max(deep+8,by('Muhammad ﷺ').pz-70)+ansP.up;const END=Math.max(z+44,ANS.y0+ansP.dn+16),mx=y=>15*Math.sin(y*.036+.5)+4*Math.sin(y*.083+1.2)-10*Math.exp(-((y/22)**2)),gapA=by('Ismail').pz+24,gapB=by('Adnan').pz-9;
const CV=[];// every stream: points [x,z], half-width, main?
const line=(f,n)=>[...Array(n+1).keys()].map(i=>f(i/n));
const MA=line(t=>{const y=lerp(-9,END,t);return[mx(y),y]},Math.round(END/.6));
const wM=y=>y<gapA+4?lerp(3.5,4.1,ss(14,24,y))*Math.sqrt(ss(-9.5,-1,y))*(1-ss(gapA-12,gapA,y)):1.9*ss(gapB,gapB+9,y)+.8*ss(by('Qusayy').pz,END,y);
CV.push({p:MA,w:(t,q)=>wM(q[1]),m:1});
for(const m of main){m.x=mx(m.pz);m.y=m.pz}
const bez=(a,b)=>{const n=Math.max(5,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.6)),c=a[0]+(b[0]-a[0])*.5;return line(t=>{const u=1-t,x=u*u*u*a[0]+3*u*u*t*c+3*u*t*t*c+t*t*t*b[0],y=u*u*u*a[1]+3*u*u*t*a[1]+3*u*t*t*b[1]+t*t*t*b[1];return[x,y+.3*Math.sin(x*.55+b[1])*Math.sin(Math.PI*t)]},n)};
const small=[];const pool=(x,y,r=.8)=>CV.push({p:[[x-.5,y],[x,y+.05],[x+.5,y]],w:()=>r,s:1});
const lay=(P,x,y,s,head,W)=>{const p=P.p,wl=P.bg.length?Math.max(...P.bg.map(b=>b.W||0),.7):.7;Object.assign(p,{x,y,head,meet:head.pa||head.hu||head.gp,jz:head.jz});if(!p.mi&&!p.hid)pool(x,y,Math.max(.95,W*.95));const last=P.L.filter(l=>l.leaf);
 // the trunk that small families sit along
 let tx=x;if(last.length){const u1=P.bg.length?P.z+2:Math.max(...last.map(l=>l.u))-1.6;tx=x+s*u1;const T=line(t=>[lerp(x,tx,t),y+.25*Math.sin((x+u1*t)*.6)*Math.sin(Math.PI*t)],Math.max(6,Math.round(u1/.6)));P.T=T;CV.push({p:T,w:t=>P.bg.length?W*.92:lerp(W*.9,.4,t)})}
 for(const l of P.L){const q=l.p,X=x+s*l.u,Y=y+l.v;Object.assign(q,{x:X,y:Y,head,meet:head.pa||head.hu||head.gp,jz:head.jz});if(l.solo){q.up=bez([x,y],[X,Y]);CV.push({p:q.up,w:t=>lerp(W*.9,.6,t)});pool(X,Y);continue}
  const b=x+s*Math.max(.4,l.u-3.4),k=P.T?Math.min(P.T.length-1,Math.round(Math.abs(b-x)/Math.abs(tx-x)*(P.T.length-1))):0,a=P.T[k],c=line(t=>{const u=1-t;return[u*u*a[0]+2*u*t*(a[0]+s*(q.w?.6:1.6))+t*t*X,u*u*a[1]+2*u*t*(a[1]+l.v*.62)+t*t*Y]},16);
  if(q.w||q.dot){q.wd=1;for(let i=3;i<16;i+=3)CV.push({p:[[c[i][0]-.05,c[i][1]],[c[i][0],c[i][1]+.02],[c[i][0]+.05,c[i][1]]],w:()=>.30,s:1})}else CV.push({p:c,w:t=>lerp(.52,.46,t)});pool(X,Y,.85);q.up=P.T.slice(0,k+1).concat(c)}
 for(const b of P.bg){const X=x+s*b.u,Y=y+b.v,w=Math.max(.62,W*(P.bg.length>1?.8:.96)),c=bez([tx,y],[X,Y]);b.p.up=(P.T||[]).concat(c);CV.push({p:c,w:()=>w});lay(b,X,Y,s,head,w)}};
for(const s of sides){const q=s.p[0],a=[mx(s.z),s.z];let x=mx(s.row)+s.s*12.5;for(let y=s.z;y<=s.row+s.pl.dn;y+=1)x=s.s>0?Math.max(x,mx(y)+8.5):Math.min(x,mx(y)-8.5);q.jz=s.z;
 const n=Math.round((Math.abs(x-a[0])+Math.abs(s.row-s.z))/.6),c1=[a[0]+s.s*2.5,a[1]+(s.row-s.z)*.35+1.5],c2=[x-s.s*6,s.row];q.up=line(t=>{const u=1-t;return[u*u*u*a[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*x,u*u*u*a[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*s.row]},n);
 if(q.w){q.wd=1;for(let i=3;i<q.up.length;i+=3)CV.push({p:[[q.up[i][0]-.05,q.up[i][1]],[q.up[i][0],q.up[i][1]+.02],[q.up[i][0]+.05,q.up[i][1]]],w:()=>.36,s:1})}else CV.push({p:q.up,w:t=>lerp(1,s.pl.L.length||s.pl.bg.length?1:.7,t)});lay(s.pl,x,s.row,s.s,q,q.mi?.9:1)}
{const x=Math.min(...line(t=>mx(lerp(ANS.y0-ansP.up,ANS.y0+ansP.dn,t)),40))-46;ANS.jz=null;lay(ansP,x,ANS.y0,-1,ANS,1.35);
 const y0=by('Muhammad ﷺ').pz+21,R_=N.filter(p=>p.rt),x0=Math.max(...line(t=>mx(lerp(y0,END,t)),40))+44;let y=y0;for(const p of R_.slice(0,2)){const pl=plan(p);p.jz=null;lay(pl,x0+(p==R_[0]?0:36),y+4,1,p,.9)}y+=26;R_.slice(2).forEach((p,i)=>{p.jz=null;lay(plan(p),x0+(i%4)*17+(i>>2)%2*6,y+(i>>2)*13+(i%2)*3.4,1,p,.8)})}
// where the streams of Ali and Fatimah (RA) meet, their children begin
{const f=by('Fatimah'),j=by('J'),c=line(t=>{const u=1-t,A=[f.x,f.y],B=[j.x-6,f.y+1],D=[j.x-1.5,j.y+9],E=[j.x,j.y];return[0,1].map(i=>u*u*u*A[i]+3*u*u*t*B[i]+3*u*t*t*D[i]+t*t*t*E[i])},Math.round(Math.hypot(j.x-f.x,j.y-f.y)/.5));f.toJ=c;CV.push({p:c,w:()=>.8})}
// the line of Ishaq (AS), and the springs that join
{const x0=mx(3),c=line(t=>[x0-t*50,3+7*ss(0,.5,t)-4*ss(.5,1,t)+1.6*Math.sin(t*7)],84);CV.push({p:c,w:t=>lerp(2.5,1.3,t)*(1-ss(.94,1,t)*.7)});const at=(n,t)=>{const q=by(n),k=Math.round(t*84);Object.assign(q,{x:c[k][0],y:c[k][1],c,k,meet:by('Ibrahim'),jz:3,holy:1})};at('Ishaq',.28);at('Yaqub',.55);at('Yusuf',.93);
 const f=c[56],tw=by('The twelve tribes');for(let i=0;i<11;i++){const a=(i-5)/5*1.25,l=12+3*Math.cos(i*2.1),g=Math.sign(i-5.01)*.16+a;const p=line(t=>[f[0]-Math.cos(g)*l*t,f[1]+Math.sin(g)*l*t*(1+.25*t)],22);CV.push({p,w:t=>.40*(1-t*.75)});if(i==9)Object.assign(tw,{x:p[17][0],y:p[17][1],c:[...c.slice(0,57),...p],k:74,meet:by('Ibrahim'),jz:3})}
 const trib=(n,x,y,X,Y,w,out)=>{const q=by(n),p=line(t=>{const e=t*t*(3-2*t);return[lerp(x,X,t)+2.2*Math.sin(t*5)*(1-t),lerp(y,Y,e)]},34);CV.push({p,w:t=>out?w*(1-ss(.4,1,t)):w*ss(-.1,.35,t)});Object.assign(q,out?{x:p[20][0],y:p[20][1]}:{x:p[7][0],y:p[7][1],c:p,k:7,trib:1,jz:Y});return p};
 const h=c[Math.round(.12*84)];const sp=trib('Sarah',h[0]-7,-15,h[0],h[1],.75);by('Sarah').to=c;trib('Hajar',mx(16)+26,2,mx(16),16.5,2);trib('Second wife',mx(41)-22,32,mx(41),41.5,.6);
 const o=by('First wife');trib('First wife',mx(33),33,mx(33)+22,39,.6,1)}
for(let i=0;i<6;i++){const y=lerp(gapA+3,gapB-1,i/5),x=mx(y)+(rnd()-.5)*2;CV.push({p:[[x-.3,y],[x,y+.2],[x+.3,y+.4]],w:()=>.34,s:1})}
const X=p=>p.x,Y=p=>p.y;const mode='R';
const XM=Math.max(...N.filter(p=>p.x!==undefined&&!Array.isArray(p.x)).map(p=>Math.abs(p.x)))+16,X0=-XM,X1=XM,Z0=-46,Z1=END+4,CE=.45,gw=Math.round((X1-X0)/CE),gh=Math.round((Z1-Z0)/CE);

/* ---------- fields: how far from the water, and which way it runs ---------- */
const F=new Float32Array(gw*gh*4);for(let i=0;i<gw*gh;i++){F[i*4]=18;F[i*4+3]=30}
const near=(x,z,r,f)=>{const a=(x-X0)/CE-.5,b=(z-Z0)/CE-.5,R=r/CE;for(let j=Math.max(0,Math.ceil(b-R));j<=Math.min(gh-1,b+R);j++)for(let i=Math.max(0,Math.ceil(a-R));i<=Math.min(gw-1,a+R);i++){const d=Math.hypot(i-a,j-b)*CE;if(d<r)f((j*gw+i),d)}};
const wt=new Float32Array(gw*gh);
for(const c of CV)for(let i=0;i<c.p.length-1;i++)for(let j=0;j<3;j++){const a=c.p[i],b=c.p[i+1],q=[lerp(a[0],b[0],j/3),lerp(a[1],b[1],j/3)],w=c.w((i+j/3)/(c.p.length-1),q);if(w>.03)near(q[0],q[1],w+2.4,(k,d)=>{if(d-w<F[k*4])F[k*4]=d-w})}
for(const c of CV){const n=c.p.length;for(let i=0;i<n;i+=2){const q=c.p[i],w=c.w(i/(n-1),q),a=c.p[Math.max(0,i-1)],b=c.p[Math.min(n-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(w>.03)near(q[0],q[1],c.s?6:19,(k,d)=>{const v=d-w;if(v<F[k*4])F[k*4]=v;if(d<w+2){const g=Math.exp(-d*1.6)*w;F[k*4+1]+=dx*g;F[k*4+2]+=dz*g;wt[k]+=g}});if(c.m&&i%6==0)near(q[0],q[1],30,(k,d)=>{if(d<F[k*4+3])F[k*4+3]=d})}}
for(let k=0;k<gw*gh;k++)if(wt[k]){const l=Math.hypot(F[k*4+1],F[k*4+2])||1;F[k*4+1]/=l;F[k*4+2]/=l}
const tx=(d,ty,f=T.LinearFilter)=>{const t=new T.DataTexture(d,gw,gh,T.RGBAFormat,ty);t.magFilter=t.minFilter=f;t.needsUpdate=true;return t};
const hf=new Uint16Array(F.length);for(let i=0;i<F.length;i++)hf[i]=T.DataUtils.toHalfFloat(F[i]);
const fT=tx(hf,T.HalfFloatType),gD=new Uint8Array(gw*gh*4),gT=tx(gD,T.UnsignedByteType);
const sdf=(x,z)=>{const i=clamp(Math.round((x-X0)/CE-.5),0,gw-1),j=clamp(Math.round((z-Z0)/CE-.5),0,gh-1),o=Math.max(0,X0-x,x-X1,Z0-z,z-Z1);return F[(j*gw+i)*4]+o};

/* ---------- drawing ---------- */
let R;try{R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('tip').textContent='This view needs 3D graphics, which this browser can’t show.';$('veil').style.opacity=0;return}
R.setClearColor(0xb98a5c);W.prepend(R.domElement);const cam=new T.PerspectiveCamera(40,1,.5,4000),SR=new T.Scene();
const U={t:{value:0},fT:{value:fT},gT:{value:gT},g0:{value:new T.Vector2(X0,Z0)},g1:{value:new T.Vector2(X1-X0,Z1-Z0)},rv:{value:0},go:{value:0},px:{value:1},eye:{value:new T.Vector3()},sn:{value:null},rn:{value:null},gr:{value:null}};
const NZ=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int k=0;k<5;k++){s+=a*n2(p);p=p*2.03+17.;a*=.5;}return s;}
uniform sampler2D fT,gT;uniform vec2 g0,g1;uniform float t,rv,go,px;uniform vec3 eye;
vec2 guv(vec2 p){return (p-g0)/g1;}
vec4 fld(vec2 p){vec2 u=guv(p);vec4 f=texture2D(fT,clamp(u,.002,.998));vec2 o=max(max(-u,u-1.),0.)*g1;f.r+=length(o);return f;}
vec2 glow(vec2 p){vec4 g=texture2D(gT,guv(p));float a=g.r*smoothstep(g.g-.03,g.g+.004,rv*1.04),b=g.b*smoothstep(g.a-.03,g.a+.004,rv*1.04-.0);return vec2(a,b)*go;}`;
// land
const L=new T.TextureLoader(),tex=n=>{const t=L.load('tex/'+n+'.webp',()=>{dirty=9});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t};let dirty=9;
U.sn.value=tex('sandn');U.rn.value=tex('rockn');U.gr.value=tex('gravel');
const gx0=-XM-190,gx1=XM+190,gz0=-240,gz1=END+190,nx=Math.round((gx1-gx0)/2.4),nz=Math.round((gz1-gz0)/2.4),HT=new Float32Array((nx+1)*(nz+1)),sun=new T.Vector3(.62,.55,.45).normalize();
{const g=new T.BufferGeometry(),P=new Float32Array(HT.length*3),sh=new Float32Array(HT.length),I=[];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=lerp(gx0,gx1,i/nx),z=lerp(gz0,gz1,j/nz),d0=Math.min(18,sdf(x,z)),d=d0+12*ss(13,18,d0)*ss(0,85,Math.max(Math.abs(x)-XM+45,Z0+30-z,z-Z1+45)+(fb(x*.017+70,z*.017,3)-.47)*190),k=j*(nx+1)+i,r=1-Math.abs(2*fb(x*.021+40,z*.021+9,5)-1),m=ss(6,30,d+10*(fb(x*.05,z*.05,2)-.4));HT[k]=ss(1.5,9,d)*(fb(x*.07,z*.07,3)*2.6)+m*Math.pow(r,2.4)*30*(.35+fb(x*.012+3,z*.012,2));P[k*3]=x;P[k*3+1]=HT[k];P[k*3+2]=z}
 const at=(x,z)=>{const u=clamp((x-gx0)/(gx1-gx0)*nx,0,nx-1.01),v=clamp((z-gz0)/(gz1-gz0)*nz,0,nz-1.01),i=u|0,j=v|0,a=u-i,b=v-j,k=j*(nx+1)+i;return lerp(lerp(HT[k],HT[k+1],a),lerp(HT[k+nx+1],HT[k+nx+2],a),b)};
 for(let k=0;k<HT.length;k++){let s=1;for(let q=1;q<20;q++){const l=q*1.7;const d=P[k*3+1]+sun.y*l+.25-at(P[k*3]+sun.x*l,P[k*3+2]+sun.z*l);s=Math.min(s,clamp(.5+d*.9/Math.sqrt(q),0,1))}sh[k]=s}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('sh',new T.BufferAttribute(sh,1));g.setIndex(new T.BufferAttribute(new Uint32Array(I),1));g.computeVertexNormals();
 const TN=256,TC=3,TL=TN*TC,TH=new Float32Array(TN*TN),TD=new Uint8Array(TN*TN*4);
 {const h=(x,z)=>{const r=1-Math.abs(2*fb(x*.021+90,z*.021+31,5)-1);return fb(x*.07,z*.07,3)*2.6+Math.pow(r,2.4)*30*(.35+fb(x*.012+3,z*.012,2))},bw=90;
 for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const x=i*TC,z=j*TC,a=ss(TL-bw,TL,x),b=ss(TL-bw,TL,z);let v=0;if(a<1&&b<1)v+=(1-a)*(1-b)*h(x,z);if(a&&b<1)v+=a*(1-b)*h(x-TL,z);if(b&&a<1)v+=(1-a)*b*h(x,z-TL);if(a&&b)v+=a*b*h(x-TL,z-TL);TH[j*TN+i]=v}
 const W_=k=>(k%TN+TN)%TN,ta=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j,p=W_(j)*TN,q=W_(j+1)*TN,u=W_(i),v=W_(i+1);return lerp(lerp(TH[p+u],TH[p+v],a),lerp(TH[q+u],TH[q+v],a),b)};
 for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const k=j*TN+i,n=new T.Vector3((ta(i-1,j)-ta(i+1,j))/(2*TC),1,(ta(i,j-1)-ta(i,j+1))/(2*TC)).normalize();let s=1;for(let q=1;q<20;q++){const l=q*1.7;s=Math.min(s,clamp(.5+(TH[k]+sun.y*l+.25-ta(i+sun.x*l/TC,j+sun.z*l/TC))*.9/Math.sqrt(q),0,1))}TD.set([n.x*127.5+127.5,n.y*127.5+127.5,n.z*127.5+127.5,s*255],k*4)}}
 const tT=new T.DataTexture(TD,TN,TN,T.RGBAFormat);tT.wrapS=tT.wrapT=T.RepeatWrapping;tT.magFilter=T.LinearFilter;tT.minFilter=T.LinearMipmapLinearFilter;tT.generateMipmaps=true;tT.needsUpdate=true;
 const m=new T.ShaderMaterial({uniforms:{...U,sun:{value:sun},far:{value:tT}},vertexShader:'attribute float sh;varying vec3 P,N;varying float S;void main(){P=position;N=normal;S=sh;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:NZ+`uniform sampler2D sn,rn,gr,far;uniform vec3 sun;varying vec3 P,N;varying float S;
 vec3 wv(vec2 p,vec2 d,float k){float e=.05;vec2 a=p*k;float h=fb(a),x=fb(a+vec2(e,0.))-h,y=fb(a+vec2(0.,e))-h;return vec3(x/e*.9,y/e*.9,h);}
 void main(){vec2 p=P.xz;vec4 f=fld(p);float dist=length(eye-P),fine=1.-smoothstep(50.,170.,dist);vec3 V=normalize(eye-P);
  float e=f.r+(fb(p*.9)-.47)*.55+(n2(p*4.)-.5)*.10*fine;float aa=max(fwidth(e),.02),land=smoothstep(-aa,aa,e);
  vec3 n=normalize(N);float So=S;
  {vec2 lo=vec2(${gx0.toFixed(1)},${gz0.toFixed(1)}),hi=vec2(${gx1.toFixed(1)},${gz1.toFixed(1)}),q=min(p-lo,hi-p);float ed=min(q.x,q.y),k=1.-smoothstep(4.,75.,ed+(n2(p*.035)-.5)*70.*step(4.,ed));
  vec4 a=texture2D(far,p/${TL.toFixed(1)}),b=texture2D(far,p.yx/${(TL*1.27).toFixed(1)}+.37);b.xz=b.zx;vec4 w=mix(a,b,smoothstep(.42,.58,fb(p*.0045+11.)));n=normalize(mix(n,w.xyz*2.-1.,k));So=mix(S,w.a,k);}
  float sl=1.-n.y;
  // land
  vec2 s1=texture2D(sn,p*.11).xy*2.-1.,s2=texture2D(sn,p*.031+.3).xy*2.-1.,r1=texture2D(rn,p*.075).xy*2.-1.;float rk=smoothstep(.10,.32,sl+(fb(p*.3)-.45)*.18);
  vec2 bk=vec2(fld(p+vec2(.5,0.)).r-f.r,fld(p+vec2(0.,.5)).r-f.r)*2.;float lip=smoothstep(2.4,.6,e)*smoothstep(-.1,.3,e);
  vec3 nn=normalize(n+vec3(mix(s1.x*.35*fine+s2.x*.35,r1.x*1.1,rk),0.,mix(s1.y*.35*fine+s2.y*.35,r1.y*1.1,rk))+vec3(-bk.x,0.,-bk.y)*lip*.55);
  float v=fb(p*.055),g3=texture2D(gr,p*.09).g;vec3 col=mix(vec3(.44,.285,.165),vec3(.60,.42,.265),v*1.3);col=mix(col,vec3(.27,.175,.125)*(.6+.9*fb(p*vec2(.5,.35))),rk*.85);col*=.82+.36*mix(.5,g3,.5+.5*fine);
  float wet=smoothstep(1.5,.0,e);col=mix(col,vec3(.21,.145,.085),wet*.75);
  float gn=smoothstep(4.6,1.2,e+(fb(p*.42)-.46)*7.)*smoothstep(.12,.7,e)*(1.-rk);float tf=n2(p*3.1)*.6+n2(p*7.7)*.4;col=mix(col,mix(vec3(.10,.15,.045),vec3(.30,.34,.11),tf),gn*smoothstep(.28,.52,tf+.12*(1.-fine))*.92);
  float li=max(dot(nn,sun),0.)*So;vec3 lc=col*(vec3(1.55,1.18,.82)*li*1.35+vec3(.22,.29,.40)*(.55+.45*nn.y));
  // water
  vec3 wc;{vec2 d=normalize(f.gb+vec2(1e-4,1e-4));float mid=smoothstep(0.,-1.5,e),sp=.55+.5*mid,T=t*.55,a=fract(T),b=fract(T+.5);float zk=mix(.9,1.7,fine),big=smoothstep(.35,1.3,-e);vec3 w1=wv(p-d*sp*(a-.5)*3.2,d,zk),w2=wv(p-d*sp*(b-.5)*3.2+7.3,d,zk);vec3 w=mix(w1,w2,abs(a*2.-1.));
   vec3 wn=normalize(vec3(-w.x*.24,1.,-w.y*.24));float fr=pow(1.-max(dot(wn,V),0.),4.);vec3 R_=reflect(-V,wn);vec3 sk=mix(vec3(.95,.72,.50),vec3(.30,.50,.66),clamp(R_.y,0.,1.));
   vec3 dp=mix(vec3(.18,.30,.26),vec3(.010,.105,.135),smoothstep(0.,.75,-e));wc=mix(dp*(.75+.5*w.z),sk,.10+.7*fr);wc+=vec3(1.,.86,.62)*(pow(max(dot(R_,sun),0.),90.)*1.6+pow(max(dot(R_,sun),0.),12.)*.18);
   float st=smoothstep(.58,.80,w.z+.06*mid);wc+=vec3(.42,.55,.55)*st*(.10+.22*fine)*big;wc=mix(wc,vec3(.86,.90,.85),smoothstep(-.20,-.01,e)*smoothstep(.45,.70,w.z+.1)*.40);}
  vec3 c=mix(wc,lc,land);
  vec2 g=glow(p);float pu=.80+.20*sin(t*2.2-dot(p,normalize(f.gb+1e-4))*.9);c=mix(c,vec3(1.45,.74,.12)*(.95+.5*pu),g.x*(1.-land)*.9);c+=vec3(1.,.42,.08)*g.x*g.x*land*.35;c=mix(c,vec3(.80,.95,.95),g.y*(1.-land)*.42);
  // the river runs on, into light
  float en=smoothstep(${(END-24).toFixed(1)},${(END+2).toFixed(1)},p.y);c=mix(c,vec3(1.35,1.12,.80),en*exp(-max(f.a-1.,0.)*.11-max(p.y-${END.toFixed(1)},0.)*.03)*.92);
  c=c/(1.+c*.32)*1.16;gl_FragColor=vec4(pow(max(c,0.),vec3(.4545*1.12)),1.);}`,extensions:{derivatives:true}});const q=new T.Mesh(g,m);q.frustumCulled=false;SR.add(q);
 {const G=new T.BufferGeometry(),a=gx0-2600,b=gx1+2600,c=gz0-2600,d=gz1+2600,V=[],J=[],xs=[a,gx0+3,gx1-3,b],zs=[c,gz0+3,gz1-3,d];for(const z of zs)for(const x of xs)V.push(x,0,z);for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(i!=1||j!=1){const k=j*4+i;J.push(k,k+4,k+1,k+1,k+4,k+5)}
 G.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));G.setAttribute('normal',new T.BufferAttribute(new Float32Array(V.map((_,i)=>i%3==1?1:0)),3));G.setAttribute('sh',new T.BufferAttribute(new Float32Array(16).fill(1),1));G.setIndex(J);const o=new T.Mesh(G,m);o.frustumCulled=false;SR.add(o)}
 // shrubs on the banks
 const bg=new T.IcosahedronGeometry(1,3),bp=bg.attributes.position;const bn=bg.attributes.normal;for(let i=0;i<bp.count;i++){const x=bp.getX(i),y=bp.getY(i),z=bp.getZ(i),q=vn(x*2.6+9,z*2.6+y*2.1),r=vn(x*7+3,z*7+y*6),k=.62+.55*q+.22*r;bp.setXYZ(i,x*k,y*k*.8,z*k);const l=vn(x*2.6+9.5,z*2.6+y*2.1)-q,m=vn(x*2.6+9,z*2.6+y*2.1+.5)-q,v=new T.Vector3(x-l*1.8,y,z-m*1.8).normalize();bn.setXYZ(i,v.x,v.y,v.z)}
 const B=[];for(let i=0;i<160000&&B.length<5200;i++){const x=lerp(X0+4,X1-4,rnd()),z=lerp(Z0+4,Z1-8,rnd()),d=sdf(x,z);if(d>.55&&d<4.2&&fb(x*.16+5,z*.16,2)+rnd()*.25>.52)B.push([x,z,(.10+rnd()**2*.30)*(d<1?.7:1)])}
 const im=new T.InstancedMesh(bg,new T.ShaderMaterial({uniforms:{sun:{value:sun}},vertexShader:'attribute vec3 tn;varying vec3 N,C;varying float h;void main(){N=normal;C=tn;h=position.y;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 N,C;varying float h;uniform vec3 sun;void main(){vec3 c=C*(max(dot(normalize(N),sun),0.)*vec3(1.9,1.6,1.1)+vec3(.24,.32,.30))*(.55+.6*h);gl_FragColor=vec4(pow(c,vec3(.45)),1.);}'}),B.length),tn=new Float32Array(B.length*3),o=new T.Object3D();B.forEach(([x,z,s],i)=>{o.position.set(x,at(x,z)+s*.35,z);o.rotation.y=rnd()*6;o.scale.set(s*(1+rnd()*.5),s,s);o.updateMatrix();im.setMatrixAt(i,o.matrix);const k=rnd();tn.set([.10+.12*k,.17+.10*k,.045],i*3)});bg.setAttribute('tn',new T.InstancedBufferAttribute(tn,3));im.frustumCulled=false;SR.add(im)}
const dots=(D,sc,near)=>{const g=new T.BufferGeometry(),A=(n,k,f)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(D.flatMap(f)),k));A('position',3,d=>[d.x,d.y,d.z]);A('c',3,d=>d.c);A('s',2,d=>[d.s,rnd()*6]);const m=new T.ShaderMaterial({uniforms:{...U,pr:U.pr,near:{value:near}},transparent:true,depthTest:false,depthWrite:false,blending:T.NormalBlending,vertexShader:'attribute vec3 c;attribute vec2 s;uniform float t,pr,near;varying vec3 C;varying float K;void main(){vec4 q=viewMatrix*vec4(position,1.);float z=-q.z;C=c;K=near;float w=s.x*(.16+44./(z+18.));gl_PointSize=w*pr;gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 C;varying float K;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),w=max(fwidth(r),.02);if(r>1.)discard;float d=1.-smoothstep(.50-w,.50+w,r),o=1.-smoothstep(.66-w,.66+w,r),g=pow(1.-r,2.)*.55;vec3 c=mix(vec3(.05,.04,.03),C*(.86+.3*smoothstep(.45,.0,length(p-vec2(-.13,-.15)))),d);float a=max(o*.95,g);gl_FragColor=vec4(mix(C,c,o),a*clamp(max(C.r,max(C.g,C.b))*1.4,0.,1.));}',extensions:{derivatives:true}});const p=new T.Points(g,m);p.frustumCulled=false;p.renderOrder=3;sc.add(p);return p};
U.pr={value:1};
const COL={P:[1,.80,.30],P0:[1,.80,.30],L:[1,.97,.88],H:[1,.42,.66],C:[.36,1,.48],T:[.45,.78,1],O:[1,.30,.18],K:[.55,.90,.88],N:[.82,.78,.68]};
const KEY=['Muhammad ﷺ','Ibrahim','Ismail','Ishaq','Yusuf','Adnan','Fihr','Qusayy','Hashim','Abd al-Muttalib','Abdullah','Abu Bakr','Umar','Uthman','Ali','Khadijah','Aminah','Hajar'];
const PV=N.filter(p=>!p.hid&&typeof p.x=='number'),DP=dots(PV.map(p=>({x:p.x,y:.4,z:p.y,s:p.b=='Muhammad ﷺ'?58:p.n=='Ibrahim (AS)'?50:p.mi?10:/^(P|P0|L)$/.test(p.cat)?28:p.cat=='N'?15:p.cat=='T'?20:25,c:COL[p.cat].map(v=>v*(p.gap?.35:p.mi?.7:1.15))})),SR,1);PV.forEach((p,i)=>p.di=i);
const DC=DP.geometry.attributes.c,DC0=DC.array.slice(),tint=()=>{PV.forEach((p,i)=>{const k=!flt||flt.has(p.cat)?1:.10;for(let j=0;j<3;j++)DC.array[i*3+j]=DC0[i*3+j]*k});DC.needsUpdate=true};let flt=null;


/* ---------- the glowing path ---------- */
const PRO=by('Muhammad ﷺ');const paths=p=>{if(p==PRO)return[[],[]];const mn=(a,b)=>MA.filter(q=>q[1]>=a&&q[1]<=b&&(q[1]<gapA-3||q[1]>gapB+3));
 if(p.main)return[mn(p.pz,PRO.pz),[]];if(p.b=='First wife')return[[],[]];
 if(p.trib){let A=p.c.slice(p.k);if(p.b!='Sarah')return[A,mn(p.jz,PRO.pz)];return[A.concat(p.to.slice(10,p.to.length*.28|0)),[]]}
 let A=[];if(p.up){for(let q=p;q&&!q.main;q=q.pa||q.hu||q.gp)if(q.up)A=A.concat([...q.up].reverse())}else if(p.c)A=p.c.slice(0,p.k+1).reverse();
 if(!p.meet||!p.meet.main)return[A,[]];return[A.concat(MA.filter(q=>q[1]>=p.meet.pz&&q[1]<=p.jz).reverse()),mn(p.jz,PRO.pz)]};
const light=p=>{gD.fill(0);const sky=false,[A,B]=paths(p);[[A,0],[B,2]].forEach(([Q,c])=>{const D=[0];for(let i=1;i<Q.length;i++)D.push(D[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const L=D[D.length-1]||1,r=3.4;for(let i=0;i<Q.length-1;i++){const l=D[i+1]-D[i],n=Math.max(1,Math.ceil(l/.35));if(!sky&&l>9)continue;for(let j=0;j<n;j++){const u=j/n,x=lerp(Q[i][0],Q[i+1][0],u),z=lerp(Q[i][1],Q[i+1][1],u),pr=c?(L?.5+.5*(D[i]+l*u)/L:0):(B.length?.5:1)*(D[i]+l*u)/L;const r_=Math.abs(x-mx(z))<.4?Math.max(r,wM(z)*1.35):r;near(x,z,r_,(k,d)=>{const v=Math.max(0,1-d/r_),a=255*(sky?v:Math.min(1,v*2.2))|0;if(a>gD[k*4+c]){gD[k*4+c]=a;gD[k*4+c+1]=pr*250}})}}});gT.needsUpdate=true;U.rv.value=0;goT=1};
let goT=0;

const LC=[];
/* ---------- names ---------- */
for(const p of N){if(p.hid||typeof p.x!='number')continue;p.key=!p.id&&KEY.includes(p.b)||['Fatimah','Al-Hasan','Al-Husayn','Aishah'].includes(p.id);const e=document.createElement('button');e.className='n c'+p.cat+(p.mi?' mi':p.key?' k':'')+(p.ten?' ten':'')+(p.n=='Ibrahim (AS)'?' ib':'');e.innerHTML=`<i lang="ar">${p.ar}</i><span>${p.gap?'The names we don’t have':p.b+(p.n.match(/ \((AS|RA)\)/)||[''])[0]}</span><small></small>`;e.tabIndex=-1;e.onclick=()=>pick(p);$('ns').append(e);p.e=e;if(p.cat=='K')p.key=1;const K=p.id?-1:KEY.indexOf(p.b);p.r=p.mi?70:p.key&&K<0?14:K<0?(p.main?30:p.cat=='H'||p.cat=='C'?40:50)+(p.gap?-12:0):K}
for(const n in CLAN){const q=by(n),e=document.createElement('button');e.className='n cl';e.textContent=CLAN[n];e.tabIndex=-1;e.onclick=()=>pick(q);$('ns').append(e);const g=N.filter(p=>{for(let r=p;r;r=r.pa||r.hu||r.gp)if(r==q)return true}).filter(p=>typeof p.x=='number'),x0=Math.min(...g.map(p=>p.x)),x1=Math.max(...g.map(p=>p.x));LC.push({e,cl:1,n:CLAN[n],b:CLAN[n],q,x:(x0+x1)/2,y:q.y+1.2,r:9.5})}
{const e=document.createElement('button'),q=by('Salman'),g=N.filter(p=>p.rt);e.className='n cl';e.textContent='From other lands';e.tabIndex=-1;e.onclick=()=>pick(q);$('ns').append(e);LC.push({e,cl:1,n:'From other lands',b:'From other lands',q,x:g.reduce((a,p)=>a+p.x,0)/g.length,y:g.reduce((a,p)=>a+p.y,0)/g.length,r:9.4})}
const ORD=[...N.filter(p=>p.e),...LC].sort((a,b)=>a.r-b.r),pv=new T.Vector3();
const rk=p=>p==sel?-2:flt&&!p.cl&&!p.mi&&flt.has(p.cat)?-1.8+p.r*.001:sel&&p.pt?(p.mi?-1:-1.5):sel&&p.rl&&!p.cl?p.r*.1+3:p.r;
let LS=ORD;const resort=()=>{LS=ORD.slice().sort((a,b)=>rk(a)-rk(b));for(const p of ORD)p.w=p.e.offsetWidth};
const labels=()=>{const U_=[],hr=sel?ch*(cw<820?.52:1):ch;for(const p of LS){pv.set(X(p),0,Y(p)).project(cam);const x=(pv.x+1)/2*cw,y=(1-pv.y)/2*ch;p.sx=x;p.sy=y;const cap=C.d<116||p==sel,far=C.d>165,on=p==sel;const w=on?120:(p.w=p.w||0)||80;let ok=pv.z<1&&x>w/2-(on?14:-2)&&x<cw-w/2+(on?14:-2)&&y>98&&y<hr-46&&(on||flt&&!p.cl&&!p.mi&&flt.has(p.cat)&&C.d<430||(p.cat=='K'?C.d<330:p.cl?!flt&&C.d>105:p.mi?C.d<72||sel&&p.pt:(C.d<250||p.r<9)&&(C.d<165||p.r<31)&&(C.d<118||p.main||p.holy)));ok=!!ok;const yy=y+(p.cl?-10:p.mi?5:9);const h=p.cl?18:p.mi?30:far?20:cap&&p.rl?60:46;if(ok&&!on)for(const u of U_)if(Math.abs(u[0]-x)<(u[2]+w)/2+6&&yy<u[1]+u[3]+3&&u[1]<yy+h+3){ok=false;break}
  if(ok){U_.push([x,yy,w,on?60:h]);p.e.style.transform=`translate(${x.toFixed(1)}px,${(y+(p.cl?-10:p.mi?5:9)).toFixed(1)}px) translateX(-50%)`}
  if(ok!=p.v||on!=p.o||far!=p.fr||cap!=p.cp){p.v=ok;p.o=on;p.fr=far;p.cp=cap;p.e.classList.toggle('cp',!!cap);p.e.classList.toggle('v',ok);p.e.classList.toggle('on',on);p.e.classList.toggle('f',far&&!on);p.e.tabIndex=ok?0:-1;if(ok)p.w=p.e.offsetWidth}}};

/* ---------- moving ---------- */
let cw=1,ch=1,sel=null,prev=null,fly=null;const C={x:0,z:END/2,d:420,y:0},Q={x:0,z:0,m:0,y:0};
const fit=()=>{const a=cw/ch,h=(END+34)/2/Math.tan(cam.fov*Math.PI/360),w=60/Math.tan(cam.fov*Math.PI/360)/a;return Math.max(h*1.08,w)},home=()=>({x:0,z:END/2-52,d:fit()*1.03,y:0}),begin=()=>({x:mx(0)-2,z:15,d:122,y:0});
const pit=()=>{const k=ss(35,230,C.d);return mode=='R'?lerp(.80,1.40,k):lerp(1.22,1.5,k)};
const size=()=>{cw=W.clientWidth||1;ch=W.clientHeight||1;const p=Math.min(devicePixelRatio||1,cw>820?1.5:2);R.setPixelRatio(p);R.setSize(cw,ch,false);U.pr.value=p;cam.aspect=cw/ch;cam.updateProjectionMatrix();for(const p of ORD)p.w=p.e.offsetWidth;dirty=9};
const to=(v,s=2.4)=>{Q.x=Q.z=Q.m=Q.y=0;const y=v.y===undefined?C.y:v.y+Math.round((C.y-v.y)/6.2832)*6.2832,b={...v,y};if(calm||!s)Object.assign(C,b);else fly={a:{...C},b,t:0,s}};
const nm=p=>p.own?`${p.own}, known as ${p.b}`:p.b+(p.mi?'':(p.n.match(/ \((AS|RA)\)/)||[''])[0]),lo=t=>t.replace(/^Al-/,'al-');
const Fa=p=>{let q=p&&p.pa;while(q&&q.hid)q=q.pa;return q||null},Mo=p=>p&&p.mo||null,uq=a=>[...new Set(a.filter(Boolean))];
const WM=new Map(),wed=(a,b)=>{for(const[x,y]of[[a,b],[b,a]]){if(!WM.has(x))WM.set(x,new Set());WM.get(x).add(y)}};for(const[a,b]of WEDS)wed(by(a),by(b));for(const p of N){if(p.hu)wed(p,p.hu);if(p.mo&&Fa(p))wed(p.mo,Fa(p))}
const Sp=p=>[...(WM.get(p)||[])],REAL=N.filter(p=>!p.hid),Ch=p=>REAL.filter(q=>Fa(q)==p||Mo(q)==p);
const sisOf=p=>SIS.filter(s=>s.includes(p.id)).map(s=>by(s.find(n=>n!=p.id)));
const Sb=p=>uq([...REAL.filter(q=>q!=p&&(Fa(p)&&Fa(q)==Fa(p)||Mo(p)&&Mo(q)==Mo(p))&&q.b!='The twelve tribes'&&p.b!='The twelve tribes'),...sisOf(p)]);
const half=(a,b)=>Fa(a)!=Fa(b)&&Mo(a)==Mo(b)&&Mo(a)||Fa(a)==Fa(b)&&Mo(a)&&Mo(b)&&Mo(a)!=Mo(b);
// what each person is to the one you chose
const relMap=a=>{const M=new Map();if(a==PRO)for(const n in MILK)M.set(by(n),[MILK[n]]);const put=(p,t)=>{if(!p||p==a||p.gap)return;const o=M.get(p);if(!o)M.set(p,[t]);else if(o.length<2&&!o.includes(t))/^foster/.test(o[0])?o.unshift(t):o.push(t)},g=(p,m,f)=>p&&p.f?f:m;
 for(const p of Sp(a))put(p,g(p,'husband','wife'));if(Fa(a))put(Fa(a),'father');if(Mo(a))put(Mo(a),'mother');for(const p of Ch(a)){put(p,g(p,'son','daughter'));for(const q of Ch(p)){put(q,g(q,'grandson','granddaughter'));for(const r of Ch(q))put(r,g(r,'great-grandson','great-granddaughter'))}}
 for(const p of Sb(a))put(p,(half(a,p)?'half-':'')+g(p,'brother','sister'));
 for(const p of[Fa(a),Mo(a)])if(p){for(const q of[Fa(p),Mo(p)])if(q){put(q,g(q,'grandfather','grandmother'));for(const r of[Fa(q),Mo(q)])put(r,g(r,'great-grandfather','great-grandmother'))}for(const q of Sb(p)){put(q,g(q,'uncle','aunt'));for(const r of Ch(q))put(r,'cousin')}}
 for(const p of Sb(a))for(const q of Ch(p))put(q,g(q,'nephew','niece'));
 for(const p of Sp(a)){for(const[q,t]of[[Fa(p),'father-in-law'],[Mo(p),'mother-in-law']])put(q,t);for(const q of Sb(p))put(q,g(q,'brother-in-law','sister-in-law'));for(const q of Ch(p))if(Fa(q)!=a&&Mo(q)!=a)put(q,g(q,'stepson','stepdaughter'))}
 for(const p of Ch(a))for(const q of Sp(p))put(q,g(q,'son-in-law','daughter-in-law'));
 for(let q=Fa(a),i=0;q;q=Fa(q),i++)if(i>2)put(q,'forefather');
 for(const[p,l]of M){if(l.length<2)continue;const il=l.filter(t=>/in-law|step/.test(t)),bl=l.filter(t=>!/in-law|step/.test(t));let k=l;if(/^(wife|husband)$/.test(l[0]))k=l.filter(t=>!/in-law/.test(t));else if(bl.length&&il.length)k=bl.concat(il.filter(t=>/^(father|son)-in-law$|^step/.test(t)));else if(il.length>1)k=[il.find(t=>/brother|sister/.test(t))||il[0]];M.set(p,k)}return M};
let relTo=null;const relate=a=>{relTo=a;const M=relMap(a),w=a==PRO?'his ﷺ ':a.f?'her ':'his ';for(const p of N){if(!p.e)continue;const t=M.get(p);p.rl=t?w+t.join(' and '):'';p.e.lastElementChild.textContent=p.rl}$('rt').textContent=a==PRO?'How everyone is related to the Prophet ﷺ':'How everyone is related to '+lo(nm(a))};
const relWord=(M,p)=>(M.get(p)||[]).join(' and ');
const kin=p=>{if(p.gap)return'';const row=(t,l)=>l.length?`<div class="kr"><span>${t}</span>${l.map(q=>`<button class="c${q.cat}" data-p="${N.indexOf(q)}">${q.b=='The twelve tribes'?q.b:q.b+(q.mi?'':(q.n.match(/ \((AS|RA)\)/)||[''])[0])}</button>`).join('')}</div>`:'';
 const sib=Sb(p),f=sib.filter(q=>!half(p,q)),hf=sib.filter(q=>half(p,q));let ch='';const C_=Ch(p),oth=uq(C_.map(q=>Fa(q)==p?Mo(q):Fa(q)));for(const o of oth)ch+=row('Children with '+lo(nm(o)),C_.filter(q=>(Fa(q)==p?Mo(q):Fa(q))==o));ch+=row(oth.length?'Other children':C_.length>1?'Children':'Child',C_.filter(q=>!(Fa(q)==p?Mo(q):Fa(q))));
 return row('Father',Fa(p)?[Fa(p)]:[])+row('Mother',Mo(p)?[Mo(p)]:[])+row('Clan',p.gp&&p.gp.cat=='K'?[p.gp]:[])+(p.cat=='K'?row(p.b=='Al-Ansar'?'The two tribes':'On the map',N.filter(q=>q.gp==p)):'')+row(p.f?'Married to':Sp(p).length>1?'Wives':'Wife',Sp(p))+ch+row('Brothers and sisters',f)+row('Half-brothers and sisters',hf)};
const CATN={P:'Prophet',P0:'Family of Ibrahim (AS)',L:'The Prophet’s ﷺ forefathers',H:'The Prophet’s ﷺ household',C:'Companion',T:'The next generation',O:'Opposed the Prophet ﷺ',K:'A tribe or clan',N:'Before Islam, or didn’t become Muslim'};
const pick=p=>{if(p.cl)p=p.q;if(!sel)prev={...C};if(p.hid)return;sel=p;for(const q of N)q.pt=false;if(p.up)for(let q=p;q;q=q.main?null:Fa(q)||q.hu||q.gp)q.pt=true;light(p);const e=p.meet&&p.meet.main&&!p.main?p.meet:null,ex=e?(p.up?mx(p.jz):e.x):0,ez=e?e.pz:0;
 // frame the person and the place where the two families meet
 const cx=e?lerp(p.x,ex,.5):p.x,cz=e?lerp(p.y,ez,.5):p.y-4,wd=(e?Math.abs(p.x-ex):0)+(cw<820?22:30),hd=(e?Math.abs(p.y-ez):0)+16,tn=Math.tan(cam.fov*Math.PI/360),dd0=Math.max(wd/2/tn/(cw/ch),hd/2/tn/(cw<820?.44:.8)),big=dd0>150,dd=big?74:clamp(dd0,46,150);to({x:big?p.x:cx,z:(big?p.y:cz)-dd*(cw<820?.19:0),d:dd,y:0},2.6);
 relate(p.gap?PRO:p);resort();const PM=relMap(PRO),pr=relWord(PM,p);let g='';if(p.hu)g=`Her own family isn’t on this river. The dotted water shows her marriage to ${lo(nm(p.hu))}.`;else if(p.cat=='K'||p.rt)g='';else if(p.gp)g=p.gp.cat=='K'?`${nm(p)} was from ${p.gp.b}. We’ve left out the names in between.`:'';else if(p.up){const L=[];let top=null;for(let q=Fa(p);q;q=Fa(q)){L.push(lo(nm(q)));if(q.main){top=q;break}}g=!top?(L.length?`${nm(p)}, ${p.f?'daughter':'son'} of ${L.join(', son of ')}.`:''):top==PRO?`${nm(p)}, ${p.f?'daughter':'son'} of ${L.join(', son of ')}.`:`${nm(p)}, ${p.f?'daughter':'son'} of ${L.join(', son of ')}. That’s where ${p.f?'her':'his'} father’s line meets the Prophet’s ﷺ.`}
 else if(!p.gap&&p.b!='First wife'&&p!=PRO)g=p.b=='Sarah'?'Follow the gold water. Hers joins Ishaq’s (AS).':p.trib?'Follow the gold water. Hers joins the main river here, and runs on to the Prophet ﷺ.':p.main?`Follow the gold water from ${nm(p)} up to the Prophet ﷺ.`:'Follow the gold water back to Ibrahim (AS), where the two lines meet.';
 const x=p.gap?['The line carries on here, but nobody can name the people in it with certainty.',...p.tx.slice(1)]:p.tx;
 const sb=p.sub||(Fa(p)?`${p.f?'Daughter':'Son'} of ${lo(nm(Fa(p)))}`:'');
 $('cb').innerHTML=`<h1>${p.n} <b lang="ar">${p.ar}</b></h1><p class="tg c${p.cat}"><span>${CATN[p.cat]}${p.ten?'. One of the ten promised Paradise':''}</span></p><p class="s">${sb}</p>${pr&&p!=PRO&&p.cat!='P0'?`<p>To the Prophet ﷺ: <b class="w">his ${pr}</b></p>`:''}${kin(p)}${g?`<p class="g">${g}</p>`:''}${x.map(q=>`<p>${q}</p>`).join('')}${/^(Umar|Sa’id ibn Zayd) \(RA\)$/.test(p.n)&&!p.id?'<p class="s">Some sources leave out Abdullah, between Riyah and Qurt.</p>':''}${p.nw&&!p.mi&&!p.e_.length?'<p class="s">We still need to add a source for this one.</p>':''}${p.e_.map(q=>`<a href="${q[1]}" target="_blank" rel="noopener">${q[0]}</a>`).join('')}`;$('card').scrollTop=0;$('card').classList.add('v');$('tip').style.opacity=0};
$('cb').onclick=e=>{const b=e.target.closest('[data-p]');if(b)pick(N[+b.dataset.p])};
// find someone
const GR=[['The Prophet’s ﷺ household',p=>p.cat=='H'||p==PRO],['The ten promised Paradise',p=>p.ten],['The Ansar',p=>p.cat=='C'&&(()=>{for(let r=p;r;r=r.pa||r.hu||r.gp)if(r==ANS)return 1})()],['Companions from other lands',p=>p.cat=='C'&&(p.rt||(p.pa||p.hu||p.gp||{}).rt)],['Companions from Makkah and beyond',p=>p.cat=='C'],['Prophets, and the family of Ibrahim (AS)',p=>p.cat[0]=='P'],['The Prophet’s ﷺ forefathers',p=>p.cat=='L'],['The next generation',p=>p.cat=='T'],['Before Islam, or didn’t become Muslim',p=>p.cat=='N'&&!p.mi],['Opposed the Prophet ﷺ',p=>p.cat=='O'],['Tribes and clans',p=>p.cat=='K'],['Names in between',p=>p.mi]];
{const left=new Set(N.filter(p=>p.e));let H='';for(const[t,f]of GR){const l=N.filter(p=>left.has(p)&&f(p));l.forEach(p=>left.delete(p));H+=`<section><h2>${t}</h2>${l.map(p=>`<button class="c${p.cat}" data-p="${N.indexOf(p)}"><span>${p.n}</span>${p.nw?` <small>${p.hu?'wife of '+lo(p.hu.b):Fa(p)?(p.f?'daughter':'son')+' of '+lo(Fa(p).b):p.gp?(p.gp.cat=='K'?'of ':'child of ')+p.gp.b:''}</small>`:''} <b lang="ar">${p.ar}</b></button>`).join('')}</section>`}$('fl').innerHTML=H}
const KY=[['H','His ﷺ household','wives, children, grandchildren'],['C','Companions','a ring marks the ten promised Paradise'],['L','His ﷺ forefathers',''],['P','Prophets',''],['T','The next generation','children of the Companions'],['N','Before Islam','or didn’t become Muslim'],['O','Opposed him ﷺ','']];
$('kl').innerHTML=KY.map(([c,t,x])=>`<button class="c${c}" data-c="${c}" aria-pressed="false"><span>${t}</span>${x?`<small>${x}</small>`:''}</button>`).join('');const keyO=o=>{$('key').classList.toggle('v',o);$('kb').setAttribute('aria-expanded',o)};$('kb').onclick=()=>keyO(!$('key').classList.contains('v'));
$('kl').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c,o=b.getAttribute('aria-pressed')=='true';for(const x of $('kl').children)x.setAttribute('aria-pressed',x==b&&!o);flt=o?null:new Set(c=='P'?['P','P0']:[c]);tint();resort();for(const p of N)if(p.e)p.e.classList.toggle('dimd',!!flt&&!flt.has(p.cat)&&p!=PRO);$('kb').textContent=o?'Colours':b.firstElementChild.textContent};
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652’'`ʿ-]/g,'').replace(/[أإآ]/g,'ا');
const find=o=>{$('find').classList.toggle('v',o);$('fb').setAttribute('aria-expanded',o);if(o){$('q').value='';$('q').oninput();if(cw>820)$('q').focus()}else $('q').blur()};$('fb').onclick=()=>find(true);$('fx').onclick=()=>find(false);
$('q').oninput=()=>{const v=plain($('q').value.trim());let any=0;for(const s of $('fl').children){let k=0;for(const b of s.querySelectorAll('button')){const o=!v||plain(b.textContent).includes(v);b.hidden=!o;k+=o}s.hidden=!k;any+=k}$('no').hidden=!!any};
$('fl').onclick=e=>{const b=e.target.closest('[data-p]');if(b){find(false);pick(N[+b.dataset.p])}};
const shut=(b=1)=>{if(!sel)return;sel=null;relate(PRO);resort();goT=0;$('card').classList.remove('v');if(b&&prev)to(prev,2.4)};$('x').onclick=()=>shut();
const pts=new Map();let pz=null,mv=0,tap=null;const cv=R.domElement;
const mpp=()=>2*Math.tan(cam.fov*Math.PI/360)*C.d/ch;
const slide=(dx,dy)=>{const s=mpp();Q.x+=dx*s;Q.z+=dy*s/Math.sin(pit())};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);if(!pts.size){mv=0;for(const k in Q)Q[k]*=.25}fly=null;keyO(false);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,vx:0,vy:0,n:performance.now()});pz=null;$('tip').style.opacity=0};
cv.onpointermove=e=>{const q=pts.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y,n=performance.now(),w=Math.max(8,n-q.n);q.x=e.clientX;q.y=e.clientY;q.n=n;mv+=Math.abs(dx)+Math.abs(dy);if(pts.size==1){if(mv>5){q.vx=lerp(q.vx,dx/w,.35);q.vy=lerp(q.vy,dy/w,.35);slide(dx,dy)}}else if(pts.size==2)pq=1};let pq=0;
const pinch=()=>{pq=0;if(pts.size!=2)return;const[a,b]=[...pts.values()],d=Math.max(30,Math.hypot(a.x-b.x,a.y-b.y)),t=Math.atan2(b.y-a.y,b.x-a.x),x=(a.x+b.x)/2,y=(a.y+b.y)/2;if(pz){const k=clamp(Math.log(pz.d/d),-1,1);Q.m+=k;const s=mpp();Q.x-=(x-cw/2)*s*(1-Math.exp(k));Q.z-=(y-ch/2)*s*(1-Math.exp(k))/Math.sin(pit());slide(x-pz.x,y-pz.y);const g=t-pz.t;Q.y+=Math.atan2(Math.sin(g),Math.cos(g))}pz={d,t,x,y}};
cv.onpointerup=cv.onpointercancel=e=>{const q=pts.get(e.pointerId);if(!q)return;if(pq)pinch();pts.delete(e.pointerId);const two=!!pz;pz=null;if(pts.size||e.type!='pointerup')return;if(mv<8){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=1e9,h=null;for(const p of ORD){if(p.mi&&!p.v||p.cl&&!p.v)continue;const dx=Math.abs(p.sx-x),dy=p.v&&y>p.sy?Math.max(0,y-p.sy-(p.fr?26:48)):Math.abs(p.sy-y),d=p.v?Math.max(0,dx-(p.w||60)/2+12)+dy:Math.hypot(dx,dy)+(C.d>150?14:4);if(d<b){b=d;h=p}}if(b<26)pick(h);else if(sel)shut();else{const n=performance.now();if(tap&&n-tap<330){const s=mpp();to({x:C.x-(x-cw/2)*s,z:C.z-(y-ch/2)*s,d:Math.max(34,C.d*.45)},1.6);tap=0}else tap=n}}else if(!two&&performance.now()-q.n<70&&!calm)slide(clamp(q.vx,-2,2)*130,clamp(q.vy,-2,2)*130)};
cv.addEventListener('wheel',e=>{e.preventDefault();fly=null;const k=clamp(e.deltaY,-90,90)*.0022,s=mpp();Q.m+=k;Q.x-=(e.clientX-cw/2)*s*(1-Math.exp(k));Q.z-=(e.clientY-ch/2)*s*(1-Math.exp(k))},{passive:false});
addEventListener('keydown',e=>{if(e.key=='Escape')return $('find').classList.contains('v')?find(false):shut();if(e.target==$('q'))return;const k={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[e.key];if(k&&!e.target.closest('#card'))fly=null,slide(...k);else if(e.key=='+'||e.key=='=')Q.m-=.4;else if(e.key=='-')Q.m+=.4});
const look=new T.Vector3();
function frame(dt){U.t.value+=calm?0:dt;if(pq||pts.size==2&&!pz)pinch();
 if(fly){const f=fly;f.t=Math.min(1,f.t+dt/f.s);const k=f.t*f.t*f.t*(f.t*(f.t*6-15)+10);C.x=lerp(f.a.x,f.b.x,k);C.z=lerp(f.a.z,f.b.z,k);C.y=lerp(f.a.y,f.b.y,k);C.d=Math.exp(lerp(Math.log(f.a.d),Math.log(f.b.d),k))*(1+.22*Math.sin(Math.PI*k)*Math.min(1,Math.hypot(f.b.x-f.a.x,f.b.z-f.a.z)/90));if(f.t==1)fly=null}
 else{const k=1-Math.exp(-dt*6),c=-Math.cos(C.y),s=-Math.sin(C.y),X=Q.x*k,Z=Q.z*k;C.x-=X*c+Z*s;C.z-=Z*c-X*s;C.d*=Math.exp(Q.m*k);C.y+=Q.y*k;for(const n in Q)Q[n]*=1-k;const M=fit()*1.08;if(C.d>M)C.d+=(M-C.d)*k;if(C.d<24)C.d+=(24-C.d)*k;C.x+=(clamp(C.x,14-XM,XM-14)-C.x)*k;C.z+=(clamp(C.z,-22,END-4)-C.z)*k}
 const e=pit();cam.position.set(C.x-Math.sin(C.y)*Math.cos(e)*C.d,Math.sin(e)*C.d,C.z-Math.cos(C.y)*Math.cos(e)*C.d);look.set(C.x,0,C.z);cam.up.set(Math.sin(C.y),.001,Math.cos(C.y));cam.lookAt(look);cam.near=C.d*.08;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 U.eye.value.copy(cam.position);U.px.value=2*Math.tan(cam.fov*Math.PI/360)/ch;U.go.value+=(goT-U.go.value)*(1-Math.exp(-dt*3));if(goT)U.rv.value=Math.min(1,U.rv.value+dt/(calm?.01:4.2));labels();R.render(SR,cam)}
new ResizeObserver(()=>{size();if(!sel&&!fly)C.d=Math.min(C.d,fit());frame(0)}).observe(W);size();
{const w=/^#in-/.test(location.hash)&&N.find(p=>!p.nw&&p.b.replace(/[^A-Za-z]/g,'')==location.hash.slice(4));Object.assign(C,begin());if(w){Object.assign(C,{x:w.x,z:w.y-26,d:150});prev=null;setTimeout(()=>pick(w),700)}}
let lt=0;const loop=n=>{requestAnimationFrame(loop);if(document.hidden)return;const dt=Math.min(.05,(n-lt)/1000||.016);lt=n;frame(dt)};
relate(PRO);resort();frame(0);requestAnimationFrame(loop);(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{for(const p of ORD)p.w=p.e.offsetWidth;setTimeout(()=>$('veil').style.opacity=0,250)});
window.__f={relMap,Ch,Sp,Sb,Fa,PRO,ORD,frame,begin,pick,find,sides,C,N,shut,by,END,to,home,Q,R,get sel(){return sel}};
})();
