try{
const T=THREE,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;gl.append(R.domElement);
const S=new T.Scene,C=new T.PerspectiveCamera(32,1,.1,60),G=new T.Group;S.add(G);
S.add(new T.HemisphereLight(0xfff0dd,0x301208,.55));
const key=new T.DirectionalLight(0xffe2bd,1.5);key.position.set(3,6,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=4;S.add(key);
const rim=new T.PointLight(0xff4a1c,2,14);rim.position.set(-4,2,-3);S.add(rim);
const tex=(base,dots,n=2600)=>{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle=base;x.fillRect(0,0,256,256);for(let i=0;i<n;i++){x.fillStyle=dots[i%dots.length];x.globalAlpha=Math.random()*.45;x.beginPath();x.arc(Math.random()*256,Math.random()*256,Math.random()*5,0,7);x.fill()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
const mat=(c,r=.6,m)=>new T.MeshStandardMaterial({color:m?0xffffff:c,roughness:r,map:m||null,bumpMap:m||null,bumpScale:.035,side:T.DoubleSide});
const mesh=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const lathe=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),96);
const rough=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*(Math.sin(x*11+z*7)+Math.sin(z*13-y*17));p.setXYZ(i,x*k,y*(1+a*Math.sin(x*9+z*9)*2),z*k)}g.computeVertexNormals();return g};
const L=[],layer=y=>{const g=new T.Group;g.userData.y=y;G.add(g);L.push(g);return g};
const bun=tex("#c9751f",["#8a4510","#e9a043","#a85a14"]);
mesh(lathe([[0,0],[1,0],[1.16,.08],[1.18,.24],[1.08,.38],[0,.4]]),mat(0,.55,bun),layer(0));
// Empilement : chaque ingrédient a sa propre tranche de hauteur pour qu'aucun ne traverse son voisin
const paint=(draw)=>{const c=document.createElement("canvas");c.width=c.height=512;draw(c.getContext("2d"));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const skin=(map,r)=>new T.MeshStandardMaterial({map,roughness:r,side:T.DoubleSide});
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// sauce : nappe irrégulière et coulures qui suivent le pain
const sm=mat(0xf0672a,.18);let g=layer(.4);
const sg=lathe([[0,0],[.98,0],[1.02,.025],[.9,.045],[0,.05]]),sp=sg.attributes.position;for(let i=0;i<sp.count;i++){const x=sp.getX(i),z=sp.getZ(i),a=Math.atan2(z,x),k=1+.045*Math.sin(a*7)+.03*Math.sin(a*13);sp.setXYZ(i,x*k,sp.getY(i),z*k)}sg.computeVertexNormals();mesh(sg,sm,g);
[.3,1.5,2.4,3.6,4.5,5.6].forEach((a,i)=>{const end=i%2?.2:.27,v=(r,y)=>new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);mesh(new T.TubeGeometry(new T.CatmullRomCurve3([v(.95,.025),v(1.12,0),v(1.2,-.1),v(1.21,end-.4)]),24,.032,8),sm,g);mesh(new T.SphereGeometry(.048,12,8),sm,g).position.copy(v(1.21,end-.4))});
// salade : feuille nervurée, plate sous la tomate et frisée seulement sur le bord
const leaf=paint(x=>{const q=x.createRadialGradient(256,256,30,256,256,256);q.addColorStop(0,"#d9ee9a");q.addColorStop(.65,"#7cbc32");q.addColorStop(1,"#3f8a1c");x.fillStyle=q;x.fillRect(0,0,512,512);x.strokeStyle="#e8f5bd";x.lineCap="round";for(let i=0;i<22;i++){const a=i/22*6.283;for(const [d,l,w] of [[0,250,6],[.14,215,2.5],[-.14,215,2.5]]){x.lineWidth=w;x.beginPath();x.moveTo(256+Math.cos(a)*(d?110:20)*1,256+Math.sin(a)*(d?110:20));x.lineTo(256+Math.cos(a+d)*l,256+Math.sin(a+d)*l);x.stroke()}}});
g=layer(.48);const lg=new T.RingGeometry(.001,1.4,180,24),p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),a=Math.atan2(y,x),e=smooth(1.16,1.38,r),k=1+e*(.05*Math.sin(a*9)+.025*Math.sin(a*31));p.setXYZ(i,x*k,y*k,e*(.062*Math.sin(a*13)+.03*Math.sin(a*27))+.008*Math.sin(x*9)*Math.sin(y*9))}lg.rotateX(-Math.PI/2);lg.computeVertexNormals();mesh(lg,skin(leaf,.55),g);
// tomate : trois rondelles côte à côte avec loges et pépins
const slice=paint(x=>{const disc=(c,r,px=256,py=256)=>{x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,7);x.fill()};disc("#b91c0c",256);disc("#ec4a2c",236);for(let i=0;i<5;i++){const a=i/5*6.283;x.save();x.translate(256+Math.cos(a)*122,256+Math.sin(a)*122);x.rotate(a);x.fillStyle="#b72410";x.beginPath();x.ellipse(0,0,70,58,0,0,7);x.fill();x.fillStyle="#ffdf8a";for(let j=0;j<9;j++){x.beginPath();x.ellipse(Math.cos(j*2.4)*(12+j*4),Math.sin(j*2.4)*(10+j*3.5),10,6,j,0,7);x.fill()}x.restore()}disc("#ff9a78",48)});
g=layer(.5);const tm=[mat(0xc4200e,.3),skin(slice,.25),skin(slice,.25)];for(let i=0;i<3;i++){const a=i/3*6.283+.5,o=mesh(new T.CylinderGeometry(.52,.52,.12,64),tm,g);o.position.set(Math.cos(a)*.62,.06,Math.sin(a)*.62);o.rotation.y=i*1.9}
mesh(rough(lathe([[0,0],[1.02,0],[1.17,.08],[1.18,.22],[1.04,.31],[0,.32]]),.022),mat(0,.75,tex("#4a2412",["#1c0b04","#7b3f1c","#2b1107"])),layer(.63));
// cheddar : reste à plat jusqu'au bord du steak, seuls les coins retombent à l'extérieur
g=layer(.98);const cg=new T.PlaneGeometry(2.1,2.1,72,72);cg.rotateX(-Math.PI/2);const cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const x=cp.getX(i),z=cp.getZ(i),r=Math.hypot(x,z),d=r-1.25;if(d>0){const k=(1.25+.09*(1-Math.exp(-d/.07)))/r;cp.setXYZ(i,x*k,-d*1.5,z*k)}}cg.computeVertexNormals();mesh(cg,mat(0xffa90a,.3),g);
g=layer(1.05);[-.45,.4].forEach((z,j)=>{const b=new T.BoxGeometry(2.3,.055,.5,60,1,4),a=b.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+Math.sin(a.getX(i)*7+j)*.03);b.computeVertexNormals();mesh(b,mat(0,.4,tex("#8e2616",["#f0b184","#5c1208"],700)),g).position.set(0,0,z)});
// oignons rouges : anneaux concentriques, sans se croiser
g=layer(1.146);const om=mat(0x8e2f72,.3),oi=mat(0xf1dbea,.3);[[-.57,.43,.38],[.55,-.46,.42],[.53,.54,.3],[-.48,-.5,.34]].forEach(([x,z,r])=>[[r,om],[r-.068,oi],[r-.17,om],[r-.228,oi]].forEach(([q,m])=>{if(q<.05)return;const o=mesh(new T.TorusGeometry(q,.033,10,64),m,g);o.rotation.x=Math.PI/2;o.position.set(x,0,z)}));
// œuf : blanc posé sur les oignons, jaune en dôme posé sur le blanc
g=layer(1.185);mesh(rough(lathe([[0,0],[.82,0],[.86,.03],[.6,.08],[0,.09]]),.06),mat(0xfff8e8,.3),g);const yolk=mesh(new T.SphereGeometry(.3,32,16,0,Math.PI*2,0,Math.PI/2),mat(0xffa200,.15),g);yolk.scale.y=.3;yolk.position.set(.15,.05,.1);g.children[0].scale.set(1.14,1,1.14);
g=layer(1.33);mesh(lathe([[0,0],[1.08,0],[1.2,.14],[1.14,.4],[.9,.65],[.5,.82],[0,.88]]),mat(0,.42,bun),g);
const curve=[[1.14,.4],[.9,.65],[.5,.82],[.05,.88]],seed=mat(0xffedbf,.5);for(let i=0;i<130;i++){const t=Math.random()*2.9,k=Math.floor(t),f=t-k,a=Math.random()*7,r=curve[k][0]+(curve[k+1][0]-curve[k][0])*f,y=curve[k][1]+(curve[k+1][1]-curve[k][1])*f,s=mesh(new T.SphereGeometry(.035,8,6),seed,g);s.scale.set(1,.4,.65);s.position.set(Math.cos(a)*r,y+.012,Math.sin(a)*r);s.lookAt(Math.cos(a)*r*2,y*2+1,Math.sin(a)*r*2);s.rotateX(Math.PI/2)}
const fm=new T.MeshStandardMaterial({vertexColors:true,roughness:.65,emissive:0x2a1600});
const fry=(h,p)=>{const g=new T.BoxGeometry(.11,h,.11,1,10,1),a=g.attributes.position,col=[],bend=(Math.random()-.5)*.16,c=new T.Color;
for(let i=0;i<a.count;i++){const n=a.getY(i)/h*2;a.setX(i,a.getX(i)+bend*n*n);c.set(Math.abs(n)>.75?0xd98a1c:0xffd257).offsetHSL(0,0,(Math.random()-.5)*.07).convertSRGBToLinear();col.push(c.r,c.g,c.b)}
g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return mesh(g,fm,p)};
const box=new T.Group,turn=new T.Group;turn.add(box);S.add(turn);
const lc=document.createElement("canvas");lc.width=1024;lc.height=256;const x2=lc.getContext("2d");x2.fillStyle="#d8391f";x2.fillRect(0,0,1024,256);x2.fillStyle="#ffb21c";x2.fillRect(0,190,1024,20);x2.fillStyle="#f4e9d2";x2.font="900 90px Impact,sans-serif";x2.textAlign="center";x2.fillText("MY FOOD",0,140);x2.fillText("MY FOOD",1024,140);const lt=new T.CanvasTexture(lc);lt.encoding=T.sRGBEncoding;
const cup=new T.CylinderGeometry(.68,.46,1.15,64,8,true),ca=cup.attributes.position;
for(let i=0;i<ca.count;i++){const y=ca.getY(i),z=ca.getZ(i),h=(y+.575)/1.15;ca.setY(i,y+h*(-z/.68)*.24);ca.setZ(i,z*.62)}cup.computeVertexNormals();
mesh(cup,new T.MeshStandardMaterial({map:lt,roughness:.45,side:T.DoubleSide}),box).position.y=.58;
// frites volantes autour du burger, à la fin, quand le burger est fermé
const fries=[];for(let i=0;i<14;i++){const f=fry(.65+Math.random()*.35,G);f.visible=false;f.userData={a:i/14*6.283,r:Math.random(),y:.4+Math.random()*2,s:Math.random()*6};fries.push(f)}
// toutes les frites restent dans le cornet : on rejette toute position qui dépasserait ses bords
const fits=m=>{m.updateMatrix();const a=m.geometry.attributes.position,v=new T.Vector3;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m.matrix);const r=.46+.22*Math.min(1,Math.max(0,v.y/1.155));if(v.y<.08||(v.x/r)**2+(v.z/(r*.62))**2>.9)return false}return true};
for(let i=0;i<70;i++){const h=1+Math.random()*.55,m=fry(h,box);for(let n=0;n<80;n++){const k=1-n/80,x=(Math.random()-.5)*1.05*k,z=(Math.random()-.5)*.6*k;m.position.set(x,.12+h/2+Math.random()*.4,z);m.rotation.set(z*.35*k,Math.random()*3,-x*.3*k);if(fits(m))break}if(!fits(m))box.remove(m)}
const floor=mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.45}),S);floor.rotation.x=-Math.PI/2;floor.position.y=-.02;floor.castShadow=false;
const caps=[...document.querySelectorAll(".cap")];let cur=0,W=0,H=0,mx=0;
const size=()=>{W=gl.parentNode.clientWidth;H=gl.parentNode.clientHeight;if(!W)return;R.setSize(W,H);C.aspect=W/H;C.updateProjectionMatrix()};addEventListener("resize",size);size();if(/carte|contact/.test(location.hash))document.getElementById(location.hash.slice(1)).scrollIntoView();
addEventListener("pointermove",e=>mx=e.clientX/innerWidth-.5);
const ease=x=>{x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3)};
let last=0,pd=0,po=0;(function loop(ms){requestAnimationFrame(loop);if(!W||scrollY>film.offsetHeight)return;
const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;const goal=still?1:Math.min(1,Math.max(0,scrollY/(film.offsetHeight-H||1)));cur+=(goal-cur)*(1-Math.exp(-dt*5));const t=still?0:ms/1000;
L.forEach((l,i)=>{const e=still||!i?1:ease((cur*1.25-i*.075)*6);l.visible=e>0;l.position.y=l.userData.y+(1-e)*(4+i*.3)+Math.sin(t*1.3)*.006;l.rotation.y=(1-e)*3});
const fe=ease((cur-.7)*4);fries.forEach(f=>{const u=f.userData,a=u.a+t*.12;f.visible=fe>0;const w=C.aspect>1,r=w?1.9+u.r*.7:1.6+u.r*.6;f.position.set(Math.cos(a)*r,u.y-(1-fe)*(w?5:1.5),Math.sin(a)*r-.6);f.rotation.set(Math.sin(t*.5+u.s)*.6,a,u.s+t*.2)});
const c=cur<.12?0:cur<.45?1:cur<.82?2:3;
// en portrait, le burger est cadré dans la place libre au-dessus du texte
const wide=C.aspect>1,free=Math.max(150,caps[c].offsetTop-64),wd=wide?Math.max(8.4-Math.sin(cur*Math.PI)*1.6,2.95*H/(.189*W)):Math.max(4.3*H/(W*.5735),2.5*H/(free*.5735)),wo=wide?0:H/2-(56+free/2);
if(!pd){pd=wd;po=wo}pd+=(wd-pd)*(1-Math.exp(-dt*4));po+=(wo-po)*(1-Math.exp(-dt*4));const dist=pd,an=cur*4.2+mx*.5-.5;
turn.rotation.y=an;box.position.set(wide?1.9:1.85,0,wide?.2:-.3);box.scale.setScalar(wide?1:.85);box.rotation.y=-.25+Math.sin(t*.6)*.08;
C.position.set(Math.sin(an)*dist,2+Math.sin(cur*3.14)*2.2,Math.cos(an)*dist);C.lookAt(0,1.05,0);
if(wide)C.setViewOffset(W,H,-W*.17,0,W,H);else C.setViewOffset(W,H,W*.13,po,W,H);
caps.forEach((e,i)=>e.classList.toggle("on",i===c));
R.render(S,C)})(0);
}catch(e){film.style.height="100vh";const c=document.querySelectorAll(".cap");c[0].classList.remove("on");c[3].classList.add("on")}
