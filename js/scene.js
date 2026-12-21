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
mesh(rough(lathe([[0,0],[1.05,0],[1.12,.04],[1,.08],[0,.09]]),.035),mat(0xe8892f,.25),layer(.4));
let g=layer(.52),lg=new T.RingGeometry(.01,1.34,120,10),p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),a=Math.atan2(y,x);p.setZ(i,(Math.sin(a*14)*.09+Math.sin(a*29)*.04)*r*r*.7)}lg.rotateX(-Math.PI/2);lg.computeVertexNormals();mesh(lg,mat(0x5d9e22,.5),g);
g=layer(.6);[[-.42,.2],[.45,-.15]].forEach(([x,z])=>mesh(new T.CylinderGeometry(.62,.62,.11,48),mat(0,.3,tex("#c52a17",["#ff7a55","#8c1208","#ffb08a"],500)),g).position.set(x,.05,z));
mesh(rough(lathe([[0,0],[1.02,0],[1.17,.08],[1.18,.22],[1.04,.31],[0,.32]]),.022),mat(0,.75,tex("#4a2412",["#1c0b04","#7b3f1c","#2b1107"])),layer(.72));
g=layer(1.08);let cg=new T.PlaneGeometry(2.1,2.1,48,48);cg.rotateX(-Math.PI/2);p=cg.attributes.position;for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getZ(i)),d=Math.max(0,r-1.08);p.setY(i,-Math.min(d*1.1,.42));if(d){const k=(1.08+d*.35)/r;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}}cg.computeVertexNormals();mesh(cg,mat(0xffa90a,.3),g);
g=layer(1.14);[-.45,.4].forEach((z,j)=>{const b=new T.BoxGeometry(2.35,.055,.5,60,1,4),a=b.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+Math.sin(a.getX(i)*7+j)*.065);b.computeVertexNormals();mesh(b,mat(0,.4,tex("#8e2616",["#f0b184","#5c1208"],700)),g).position.set(0,.04,z)});
g=layer(1.23);const white=mesh(rough(lathe([[0,0],[.82,0],[.86,.03],[.6,.08],[0,.09]]),.06),mat(0xfff8e8,.3),g);const yolk=mesh(new T.SphereGeometry(.3,32,16),mat(0xffa200,.15),g);yolk.scale.y=.55;yolk.position.set(.15,.1,.1);
g=layer(1.38);[[-.5,.3,.42],[.35,-.35,.5],[.55,.45,.3]].forEach(([x,z,r])=>{const o=mesh(new T.TorusGeometry(r,.038,10,48),mat(0xa4477f,.35),g);o.rotation.x=Math.PI/2;o.position.set(x,0,z)});
g=layer(1.44);mesh(lathe([[0,0],[1.08,0],[1.2,.14],[1.14,.4],[.9,.65],[.5,.82],[0,.88]]),mat(0,.42,bun),g);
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
for(let i=0;i<55;i++){const h=1+Math.random()*.55,m=fry(h,box),x=(Math.random()-.5)*.85,z=(Math.random()-.5)*.44;m.position.set(x,.45+h/2+Math.random()*.15,z);m.rotation.set(z*.5,Math.random()*3,-x*.45)}
const fries=[];for(let i=0;i<14;i++){const f=fry(.65+Math.random()*.35,G);f.userData={a:i/14*6.283,r:1.9+Math.random()*.7,y:.4+Math.random()*2,s:Math.random()*6};fries.push(f)}
const floor=mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.45}),S);floor.rotation.x=-Math.PI/2;floor.position.y=-.02;floor.castShadow=false;
const caps=[...document.querySelectorAll(".cap")];let cur=0,W=0,H=0,mx=0;
const size=()=>{W=gl.parentNode.clientWidth;H=gl.parentNode.clientHeight;if(!W)return;R.setSize(W,H);C.aspect=W/H;C.updateProjectionMatrix()};addEventListener("resize",size);size();if(/carte|contact/.test(location.hash))document.getElementById(location.hash.slice(1)).scrollIntoView();
addEventListener("pointermove",e=>mx=e.clientX/innerWidth-.5);
const ease=x=>{x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3)};
let last=0;(function loop(ms){requestAnimationFrame(loop);if(!W||scrollY>film.offsetHeight)return;
const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;const goal=still?1:Math.min(1,Math.max(0,scrollY/(film.offsetHeight-H||1)));cur+=(goal-cur)*(1-Math.exp(-dt*5));const t=still?0:ms/1000;
L.forEach((l,i)=>{const e=still||!i?1:ease((cur*1.25-i*.075)*6);l.visible=e>0;l.position.y=l.userData.y+(1-e)*(4+i*.3)+Math.sin(t*1.3+i*.5)*.006;l.rotation.y=(1-e)*3});
const fe=ease((cur-.7)*4);fries.forEach(f=>{const u=f.userData,a=u.a+t*.12;f.visible=fe>0;f.position.set(Math.cos(a)*u.r,u.y-(1-fe)*5,Math.sin(a)*u.r-.6);f.rotation.set(Math.sin(t*.5+u.s)*.6,a,u.s+t*.2)});
const wide=C.aspect>1,dist=(wide?8.4:11.5)-Math.sin(cur*Math.PI)*1.6,an=cur*4.2+mx*.5-.5;
turn.rotation.y=an;box.position.set(wide?2:.95,0,wide?.2:-1.7);box.rotation.y=-.25+Math.sin(t*.6)*.08;
C.position.set(Math.sin(an)*dist,2+Math.sin(cur*3.14)*2.2,Math.cos(an)*dist);C.lookAt(0,1.05,0);
if(wide)C.setViewOffset(W,H,-W*.17,0,W,H);else C.setViewOffset(W,H,0,H*.08,W,H);
const c=cur<.12?0:cur<.45?1:cur<.82?2:3;caps.forEach((e,i)=>e.classList.toggle("on",i===c));
R.render(S,C)})(0);
}catch(e){film.style.height="100vh";const c=document.querySelectorAll(".cap");c[0].classList.remove("on");c[3].classList.add("on")}
