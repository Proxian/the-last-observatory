import{aN as O0,aO as ne,v as S,Y as p0,aP as H0,Q as dt,aC as Y0,aQ as Xt,K as h0,J as ut,R as _e,s as Te,n as Ce,r as m0}from"./game-CQ72z2-5.js";import{t as pt,u as Ft,i as zt,H as g0,a7 as Zt,P as Kt,a6 as Bt,l as v0,aB as X0,y as Ee,e as q,p as H,S as U,M as fe,aM as Z0,aG as K0,r as Nt,ay as J0,J as ht,aH as eo,a9 as ve,o as $e,O as ce,f as te,v as y0,R as Qt,G as Y,ac as mt,ad as b0,an as Vt,Q as Pe,x as x0,q as gt,w as Le,ag as to,ah as oo,a as Ue,B as w0,c as Ge,a8 as no,aA as M0,s as k0,C as ge,V as Tt,D as ao,L as S0,n as so,g as z0,z as io,Z as T0,a5 as ro,N as C0,ar as Jt,K as Ct,aJ as lo,aK as co,aN as fo,ao as uo,a3 as po,aO as ho,m as mo,ai as go,af as vo}from"./three-C5pLxRI_.js";import{t as D,c as Oe,g as F,i as Pt,a as A,h as O,I as ee,b as W,p as Gt,W as qt,o as $t,J as e0,d as oe,K as yo,L as bo,M as Fe,N as Lt,w as vt}from"./architecture-DE5yCSZr.js";import{f as xo,Y as le,w as wo,t as J,q as P0}from"./moth-CSBxHsVC.js";import{S as Ut,c as Be,r as at,f as t0,d as Mo}from"./terrain-kzC6Lauy.js";import{b as ko,a as So,f as zo}from"./ferry-BEwofR6r.js";const it=fe.smoothstep,o0=10.2;function n0(e,t,n){const o=it(t,ne,1.68);return{time:e,age:t,lit:o,glow:it(t,1.8,5.8),reduced:n}}function To(e,t,n){const o=new Ft,s=new Bt(4,4,{type:n?v0:X0,samples:t===2&&n?2:0}),a=new Ee,f=new q(new H(2,2),new U({uniforms:{vista:{value:s.texture}},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 screen;
        void main() {screen=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 screen;uniform sampler2D vista;
        void main(){
          gl_FragColor = vec4(texture2D(vista,screen).rgb,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));f.frustumCulled=!1,f.renderOrder=-1e3;function d(r,l,c){const i=r.getRenderTarget(),u=r.shadowMap.enabled;r.getDrawingBufferSize(a);const p=Math.min([.76,.88,1][t],[1008,1440,2176][t]/a.x);s.setSize(Math.max(8,Math.ceil(a.x*p)),Math.max(8,Math.ceil(a.y*p))),o.copy(c),o.near=.12,o.far=2e3,o.updateProjectionMatrix(),o.updateMatrixWorld(),e.update(l,o),o.updateMatrixWorld(),r.shadowMap.enabled=!1;try{e.prepare?.(r,o),r.setRenderTarget(s),r.render(e.scene,o)}finally{r.setRenderTarget(i),r.shadowMap.enabled=u}}return{surface:f,draw:d,warm(r){const l=r.getRenderTarget(),c=r.shadowMap.enabled;r.shadowMap.enabled=!1;try{return r.setRenderTarget(s),r.compileAsync(e.scene,o)}finally{r.shadowMap.enabled=c,r.setRenderTarget(l)}},dispose(){s.dispose(),e.dispose?.()}}}function Co(e){const t=new Set,n=s=>{s instanceof eo&&!s.isRenderTargetTexture&&t.add(s)},o=s=>{t.has(s)||(t.add(s),Object.values(s).forEach(n),s instanceof U&&Object.values(s.uniforms).forEach(a=>n(a.value)))};for(const s of e)n(s.environment),n(s.background),s.traverse(a=>{a instanceof Z0&&a.shadow&&t.add(a.shadow),(a instanceof q||a instanceof K0||a instanceof Nt||a instanceof J0)&&(t.add(a.geometry),a instanceof ht&&t.add(a),Array.isArray(a.material)?a.material.forEach(o):o(a.material))});t.forEach(s=>s.dispose())}function Po(e,t,n,o,s){const a=new pt,f=new Ft(56,1,.012,25),d=s(e),r=To(d,e,n.capable);a.add(r.surface),a.environment=O0();const l=new zt(t?16765596:10012671,t?3.75:1.05),c=new g0(t?16772049:8497134,t?13005913:8808807,1),i=new Zt(16753226,0,2.3,2),u=new Zt(t?16757090:16758133,0,2.65,2);i.position.set(-.42,.162,-.38),u.position.set(.52,.71,.2),l.position.set(t?-.61:-1.27,t?1:1.3,-3.72),l.target.position.set(0,.07,-.08),l.castShadow=!0;const p=[768,1024,2048][e];l.shadow.mapSize.set(p,p),Object.assign(l.shadow.camera,{left:-1.55,right:1.55,bottom:-1.21,top:1.89,near:.2,far:6.4}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.0016,l.shadow.bias=-16e-5,l.shadow.radius=1,a.add(l,l.target,c,i,u);const m=o.map(g=>g(e,t));for(const g of m)a.add(g.group);const h=t?1.35:.81;let x=1.03;function M(g,w=0,k=0,z=0){const{time:T,age:C,lit:L,glow:_,reduced:P}=g,I=t?_:L,j=P?0:.018*Math.sin(13*T)+.024*Math.cos(T*6.6);u.intensity=t?.36:.099+I*.14,i.intensity=t?.061:(.455+j)*L,c.intensity=h+I*.32,a.environmentIntensity=t?1:.49+.31*L,x=t?1.025:1.125-.09*_;const E=P?0:it(C,1.83,5.85),R=P?0:Math.sin(T*.77),Q=innerWidth/innerHeight;f.aspect=Q,f.fov=56+8*(1-it(Q,1,1.52)),f.position.set(.15*w,.43+R*.0021-.033*z,.6-.062*z),f.rotation.set(-.216+k+.112*E+R*.0013,-w,0,"YXZ"),f.updateProjectionMatrix(),f.updateMatrixWorld();for(const N of m)N.update(g),N.place?.(g,f)}function y(g,w){const k=g.shadowMap.autoUpdate,z=g.shadowMap.needsUpdate,T=g.shadowMap.type;try{r.draw(g,w,f),g.shadowMap.type=Kt,g.shadowMap.autoUpdate=!0,n.draw(a,f,e,w.time,0,x,l,void 0,!1,w.reduced,!0)}finally{g.shadowMap.type=T,g.shadowMap.autoUpdate=k,g.shadowMap.needsUpdate=z}}let b;function v(){m.forEach(g=>g.dispose?.()),r.dispose(),Co([a,d.scene])}return{scene:a,camera:f,view:d,pose:M,draw:y,warm(g){if(b)return b;const w=g.shadowMap.type;try{return g.shadowMap.type=Kt,b=Promise.all([r.warm(g),n.warm(a,f,e)]).catch(()=>{}).finally(()=>{b=void 0}),b}finally{g.shadowMap.type=w}},dispose(){b?b.then(v):v()}}}const G={doily:[0,0,1024,1024],curtain:[1024,0,1024,2048],page:[0,1024,604,840],fare:[616,1024,400,192],back:[616,1224,400,192],plaque:[616,1432,384,132],initial:[[616,1926,96,96],[722,1926,96,96]],seal:[616,1580,328,328],series:[[0,1872,288,68],[0,1950,288,68],[307,1872,288,68]]};function Lo(e,t){const n=document.createElement("canvas");n.width=n.height=t?1024:2048;const o=n.getContext("2d");t&&o.scale(.5,.5);const s=Oe(91),a="#fcf3dc",f="#e6aa5f",d="#16414b",r="#ba462b",l="#26415b";o.textAlign="center",o.textBaseline="middle",o.lineCap=o.lineJoin="round";function c(y,b,v){o.save(),o.translate(y[0],y[1]),o.beginPath(),o.rect(0,0,y[2],y[3]),o.clip(),o.fillStyle=b,o.fillRect(0,0,y[2],y[3]),v(y[2],y[3]),o.restore()}function i(y,b,v,g,w,k=0,z=0){o.beginPath(),o.ellipse(y,b,v,g,z,0,D),k?(o.strokeStyle=w,o.lineWidth=k,o.stroke()):(o.fillStyle=w,o.fill())}function u(y,b,v,g,w,k=3){o.lineWidth=k,o.strokeStyle=w,o.beginPath(),o.moveTo(y,b),o.lineTo(v,g),o.stroke()}function p(y,b,v,g,w){o.strokeStyle=g,o.lineWidth=w,o.strokeRect(v,v,y-v*2,b-v*2)}function m(y,b,v,g,w,k=!1){o.fillStyle=w,o.font=(k?"italic ":"")+g+"px Georgia,serif",o.fillText(y,b,v)}function h(y,b,v,g){o.beginPath();for(let w=0;w<8;w++){const k=D*w/8,z=w%2?.31:1;o.lineTo(y+Math.cos(k)*v*z*.88,b+Math.sin(k)*v*z)}o.closePath(),o.fillStyle=g,o.fill()}function x(y,b,v,g){o.save(),o.translate(y,b),o.scale(v,v),o.rotate(-.09);const w=[[-89,-9],[-44,28],[35,31],[88,-12],[5,5],[-87,-9],[-43,-2],[12,-52],[52,-6],[4,4],[12,-52]];o.beginPath();for(const[k,z]of w)o.lineTo(k,z);o.lineWidth=3.8,o.strokeStyle=g,o.stroke();for(const[k,z]of w.slice(0,5))i(k,z,5,5,g);for(let k=0;k<7;k++)u(-72+16*k,42+k%2*8,-37+16*k,43+k%2*8,g,2);o.restore()}c(G.doily,"transparent",()=>{o.translate(512,512);const y=e?"#fff0c8":"#ebc291",b=e?"#c89660":"#ae6843";i(0,0,319,319,y);for(const[v,g]of[[318,9],[339,7],[350,5],[402,7],[419,6],[432,5]])i(0,0,v,v,y,g);i(0,0,298,298,b,7),i(0,0,280,280,b,3);for(let v=0;v<36;v++)o.rotate(D/36),i(453,0,38,37,y,7),i(450,0,30,24,y,6),i(447,0,18,11,y,6),i(492,0,8,8,y,5),i(484,24,6,6,y,4),i(484,-24,6,6,y,4),u(329,0,424,0,y,5),i(376,0,35,14,y,5,.66),i(376,0,35,14,y,5,-.66),i(316,0,14,22,y,7),o.rotate(D/72),i(343,0,32,16,y,6),u(361,0,406,0,y,5),h(386,0,13,y),o.rotate(-D/72)}),c(G.curtain,e?"#e8c387":"#973e34",(y,b)=>{const v=e?"#b85b39":"#ffcd82",g=e?"#326657":"#421f26";for(let w=0;w<7;w++)for(let k=-1;k<13;k++){const z=w*143+72,T=k*169+71+w%2*79;h(z,T,16,v),i(z,T,26,29,v,2),i(z,T+48,4,6,v)}for(const w of[1,-1]){o.save(),w<0&&(o.translate(y,0),o.scale(-1,1)),u(64,0,64,b,g,103);for(const k of[31,92,110,132])u(k,0,k,b,v,k===110?10:4);for(let k=0;k<44;k++){const z=26+k*46;u(33,z,91,z+23,v,4),u(91,z+23,33,z+46,v,4),h(62,z+23,11,v)}o.restore()}o.fillStyle=g,o.fillRect(0,1845,y,176);for(const w of[1815,1831,1857,1870,1995,2009,2034])u(0,w,y,w,v,6);for(let w=0;w<11;w++){const k=51+w*94;h(k,1933,42,v),i(k,1933,40,47,v,5),h(k,1933,15,g)}for(let w=0;w<2048;w+=3)u(0,w,y,w,"#6b2a1a25",1);for(let w=0;w<y;w+=4)u(w,0,w,b,"#ffffd621",2)}),c(G.page,"#f9e7be",(y,b)=>{const v=o.createLinearGradient(0,0,0,b);v.addColorStop(0,"#b89a6355"),v.addColorStop(.46,"#fff7e408"),v.addColorStop(.498,"#69512e39"),v.addColorStop(.5,"#fffff3ca"),v.addColorStop(.51,"#fff5c635"),v.addColorStop(1,"#9d602414"),o.fillStyle=v,o.fillRect(0,0,y,b);for(let g=0;g<5400;g++)o.fillStyle=g%3?"#6a431818":"#fffcf47a",o.fillRect(s()*y,s()*b,1+s()*2,s()*4);p(y,b,17,"#a87348",2);for(let g=0;g<11;g++)u(21,104+g*69,584,104+g*69,"#23626948",2);if(u(87,23,87,b-20,"#a038304c",2),!e)i(496,115,63,61,r,3),i(496,115,54,53,r,3),h(496,115,46,r),h(496,115,21,a),m("Dear Tavi,",211,181,62,l,!0),m("I left a light on.",298,313,61,l,!0),m("Leth",422,521,64,l,!0),o.strokeStyle=l,o.lineWidth=3,o.beginPath(),o.moveTo(339,562),o.bezierCurveTo(386,538,514,592,521,535),o.stroke(),x(167,650,1.05,l),h(74,575,15,l),h(158,524,10,l),h(268,590,8,l);else{m("To the market",274,132,48,d,!0),x(317,557,2.16,d);for(const[g,w,k]of[[115,484,16],[221,399,18],[452,394,11],[507,468,18]])h(g,w,k,r);m("the long way.",331,743,55,d,!0)}});for(const y of[!0,!1])c(y?G.fare:G.back,y?"#f8c078":"#80b5af",(b,v)=>{const g=y?"#862e1b":d;p(b,v,11,g,4),p(b,v,19,g,2),m("Q U A Y    T H R E E",161,72,27,g),u(48,104,265,104,g,2),m("R I V E R    F E R R Y",157,137,16,g);for(let w=0;w<10;w++)u(298,14+w*17,298,21+w*17,g);m(y?"L":"T",343,72,46,g,!0),h(341,135,20,g)});for(const[y,b]of G.series.entries())c(b,[d,"#54362e","#152739"][y],(v,g)=>{p(v,g,4,f,3),m((e?["D E L T A","M A R K E T","R I V E R"]:["V E S P E R","A S T E R","P E L A G O S"])[y],v/2,g/2,29,f)});c(G.plaque,d,(y,b)=>{p(y,b,7,f,5),m(e?"III  •  QUAY":"M E R I D I A N",y/2,b/2,41,f)});for(const[y,b]of G.initial.entries())c(b,d,()=>{i(48,48,44,44,f,5),m(y?"T":"L",48,53,58,a,!0)});c(G.seal,d,(y,b)=>{o.translate(y/2,b/2);for(const v of[149,139,98])i(0,0,v,v,f,5);for(let v=0;v<12;v++)o.rotate(D/12),h(0,119,14,a);h(0,0,91,f),h(0,0,47,a)});const M=new ve(n);return M.colorSpace=$e,M.anisotropy=4,M}function rt(e,t=e){const n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}function Ao(){const n=rt(1536,768),o=Oe(4098);n.fillStyle="#dcd4c8",n.fillRect(0,0,1536,768);const s=[];for(let f=0;f<12;f++)s.push([1536*(.12+o()*.76),768*(.08+.84*o()),o()*.72+.45]);for(let f=-38;f<806;f+=.69){n.beginPath();const d=o()*D;for(let r=0;r<=116;r++){const l=r/116,c=1536*l;let i=f+Math.cos(l*D+f*.012)*7.1+Math.sin(2*D*l+f*.019)*4.3+Math.sin(3*D*l+f*.031)*3+Math.cos(7*D*l+f*.042)*1.4+Math.cos(l*D*21+d)*.7;for(const[u,p,m]of s){const h=(c-u)/m,x=(f-p)/m,M=h*h*12e-5+x*x*.0012;M<6&&(i+=Math.sign(f-p)*8*m*Math.exp(-M))}n.lineTo(c,i)}n.strokeStyle=o()>.59?"rgba(255,248,240,"+o()*.63+")":"rgba(85,43,23,"+o()**2*.44+")",n.lineWidth=.54+o()**2*2.2,n.stroke()}for(const[f,d,r]of s){n.save(),n.translate(f,d),n.rotate(o()*.08-.04);for(let l=0;l<8;l++){n.beginPath();const c=(12+l*6)*r,i=(1.8+l*1.6)*r;n.moveTo(-c*1.1,-.17*i),n.bezierCurveTo(-.28*c,-.66*i,-.24*c,-1.83*i,c*.98,.06*i),n.bezierCurveTo(.3*c,.5*i,-.11*c,1.88*i,-c*1.1,-.17*i),n.strokeStyle="rgba(80,38,21,"+(.208-.023*l)+")",n.lineWidth=1.6,n.stroke()}n.restore()}for(let f=0;f<5500;f++)n.fillStyle=f%2?"#ffebc347":"#4b281327",n.fillRect(o()*1536,o()*768,1+o()**6*144,.4+o()**4);for(let f=0;f<800;f++){const d=o()*1536,r=o()*768;n.strokeStyle=f%4?"#fae3cb64":"#59423238",n.lineWidth=o()*1.4,n.beginPath(),n.moveTo(d,r),n.lineTo(d+o()**2*53,r+(o()-.5)*24),n.stroke()}const a=new ve(n.canvas);return a.wrapS=a.wrapT=Qt,a.anisotropy=4,a}function Io(){const e=rt(512),t=Oe(57);e.fillStyle="#fdfdfd",e.fillRect(0,0,512,512);for(const o of[8,24,64,256,512]){const s=rt(o),a=s.createImageData(o,o);for(let f=0;f<a.data.length;f+=4)a.data[f]=a.data[f+1]=a.data[f+2]=t()*255,a.data[f+3]=255;s.putImageData(a,0,0),e.globalAlpha=o>24?.15:.24,e.drawImage(s.canvas,0,0,512,512)}e.globalAlpha=1;for(let o=0;o<700;o++){const s=t()*512,a=t()*512;e.strokeStyle=o%2?"#fff5e953":"#69534453",e.lineWidth=.3+t()*.7,e.beginPath(),e.moveTo(s,a),e.lineTo(s+t()**3*39,a+(t()-.5)*16),e.stroke()}const n=new ve(e.canvas);return n.wrapS=n.wrapT=Qt,n.anisotropy=2,n}function Ro(e,t){const n=Lo(t,e===0),o=Ao(),s=Io(),a=new ce({vertexColors:!0,map:n,roughness:.88,metalness:0,alphaTest:.42,side:te}),f=rt(128),d=f.createRadialGradient(64,64,0,64,64,64);for(const[h,x]of[[0,.95],[.35,.76],[.68,.27],[1,0]])d.addColorStop(h,"rgba(255,255,255,"+x+")");f.fillStyle=d,f.fillRect(0,0,128,128);const r=new y0({vertexColors:!0,map:new ve(f.canvas),transparent:!0,depthWrite:!1}),l={value:0},c={value:0},i={value:t?1:0};function u(h,x,M,y){const b=h==="wood",v=h==="enamel",g=b?o:s,w=new ce({map:g,vertexColors:!0,metalness:x,roughness:M,bumpMap:e>0&&y>0?g:null,bumpScale:y});return w.customProgramCacheKey=()=>"quay-room-"+h,w.onBeforeCompile=k=>{Object.assign(k.uniforms,{uLit:c,uDay:i}),k.vertexShader=`attribute vec4 wear; varying vec4 vEdges; varying vec3 vRoom;
`+k.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vEdges=wear*8.;
        vRoom=(modelMatrix*vec4(position,1.)).xyz;
        `),k.fragmentShader=`uniform float uLit,uDay; varying vec4 vEdges; varying vec3 vRoom;
`+k.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float grain=sampledDiffuseColor.g;
        vec2 margins=min(vEdges.xy,vEdges.zw);
        float edge=min(margins.x,margins.y);
        float aa=.0002+fwidth(edge);
        float nick=(1.-smoothstep(.0004,.0018+aa,edge))*.0038/(aa+.0038);
        float plane=1.-step(.0001,abs(vRoom.y));
        nick*=1.-.93*plane;
        roughnessFactor=clamp(roughnessFactor*(1.45-.57*grain)-nick*.07,.145,.97);
        diffuseColor.rgb*=.72+.77*grain;
        diffuseColor.rgb+=nick*(.46*diffuseColor.rgb+vec3(.047,.023,.009))*grain;
        ${b?`
          diffuseColor.rgb*=smoothstep(.24,1.02,grain)*.61+.53;
          float ring=length(vRoom.xz-vec2(.124,-.203));
          float stain=(1.-smoothstep(.001,.0036,abs(ring-.037)))*smoothstep(.7,.92,grain);
          diffuseColor.rgb*=1.-.32*stain;
          // Average a narrow joint over a pixel footprint. A real gap here
          // becomes a row of pinholes at low internal render resolutions.
          float seam=(1.-smoothstep(.0001,.0013+aa,edge))*.003/(.003+aa);
          diffuseColor.rgb*=1.-.47*seam*plane;
          roughnessFactor+=.09*stain;
        `:v?`
          diffuseColor.rgb*=1.34;
          diffuseColor.rgb=mix(vec3(.13,.078,.033),diffuseColor.rgb,smoothstep(.26,.49,grain));
        `:h==="brass"?`
          float verdigris=1.-smoothstep(.36,.53,grain);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.21,.19),.75*verdigris);
          roughnessFactor+=verdigris*.19;
        `:""}
        `),h!=="clay"&&(k.fragmentShader=k.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
        vec3 hit=vRoom+ray*((.80+vRoom.z)/max(.00001,-ray.z));
        float width=.028+.24*roughnessFactor;
        float arch=1.34-.54*pow(min(1.,abs(hit.x*.96)),2.);
        float sky=(1.-smoothstep(1.-width,1.06+width,abs(hit.x)))*smoothstep(-width,.102,hit.y)
            *(1.-smoothstep(arch-width,arch+width,hit.y))*step(ray.z,-.035);
        float fresnel=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        float slit=(1.-smoothstep(.06,.16,abs(ray.x+.75)))*smoothstep(-.3,.35,ray.y);
        vec3 dawn=mix(vec3(.37,.59,.98),vec3(1.69,1.12,.62),uDay);
        vec3 lamp=vec3(2.4,1.09,.25)*uLit*pow(max(0.,dot(ray,normalize(vec3(-.42,.162,-.38)-vRoom))),19.);
        vec3 probe=dawn*(sky+.43*slit+.08*smoothstep(-.25,.2,ray.y))+lamp;
        reflectedLight.indirectSpecular+=probe*(material.specularColor+.17*fresnel)*(.58+.39*grain)*(1.04-.69*roughnessFactor);
        `))},w}const p=new ce({map:n,vertexColors:!0,roughness:.81,metalness:.01}),m={cedar:u("wood",.035,.52,44e-5),stone:u("clay",.015,.76,19e-5),iron:u("iron",.42,.37,25e-5),gilt:u("brass",.58,.275,12e-5),patina:u("enamel",.09,.21,84e-6),ink:p,linen:a,contact:r,glow:p,pane:p};return a.onBeforeCompile=h=>{h.uniforms.uTime=l,h.vertexShader=`uniform float uTime;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      if(abs(position.x)>.94 && position.y>.01){
        float tail=1.-smoothstep(.06,.65,position.y);
        transformed.z+=.013*tail*sin(position.x*11.+uTime*1.24);
        transformed.x+=.008*tail*cos(position.x*5.+uTime*1.38);
      }
      `)},{mats:m,time:l,lit:c,day:i}}const _o=2446939,L0=3241590,At=2695202,A0=16758357,Eo=5974300;function I0(e,t){return new Vt(e.map(([n,o])=>new Ee(n*.001,o*.001)),t)}function Z(e,t,n,o,s=40){e.add(I0(t,e.quality?s:Math.ceil(s*.7)),o,n,[0,0,0],[1,1,1],0,[1,.73])}function pe(e,t,n,o=1.5,s=F){e.ring([0,n*.001,0],t*.001,o*.001,s,"gilt",void 0,e.quality?36:24)}function jo(e){const t={value:0},n={value:0},o=I0([[47,103],[55,107],[62,115],[68,126],[71,137],[72,149],[71,161],[67,181],[60,210],[54,236],[54,254]],52),s=new q(o,new U({transparent:!0,depthWrite:!1,uniforms:{lit:t,seconds:n},vertexShader:`
      varying vec3 vFacing,vPoint;
      void main(){
        vFacing=normal; vPoint=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vFacing,vPoint;
      uniform float lit,seconds;
      void main(){
        vec3 n=normalize(vFacing),v=normalize(cameraPosition-vec3(-.42,0.,-.38)-vPoint);
        float fresnel=pow(1.-clamp(dot(n,v),0.,1.),2.8);
        vec3 r=reflect(-v,n);
        float upper=smoothstep(-.23,.18,r.y);
        float glint=pow(max(0.,1.-abs(r.x-.84)),19.)*smoothstep(-.86,.15,r.z)*upper;
        float side=pow(max(0.,1.-abs(r.x+.8)),12.);
        float rim=fresnel*(.24+.62*upper);
        float soot=smoothstep(.197,.265,vPoint.y)+1.-smoothstep(.096,.126,vPoint.y);
        float heat=lit*(1.+.056*sin(seconds*13.)+.038*sin(seconds*8.3));
        float rolloff=1.-smoothstep(.157,.274,vPoint.y);
        vec3 color=vec3(.17,.285,.39)*(.18+rim)+vec3(.77,.862,1.1)*(glint+.22*side+.16*rim);
        color+=vec3(.99,.371,.052)*heat*rolloff*(.62+side*.89+1.65*rim);
        float opacity=.068+.63*rim+.68*glint+.33*side+.28*soot+heat*.22*rolloff;
        gl_FragColor=vec4(color*(1.-.78*soot),min(.91,opacity));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));s.name="Smoke on the lamp glass",s.renderOrder=7,e.add(s);const a=new q(new H(.16,.19),new U({transparent:!0,depthWrite:!1,uniforms:{lit:t,seconds:n},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 v;
      uniform float lit,seconds;
      void main(){
        vec2 p=(v-.5)*vec2(.16,.19)+vec2(0.,.029);
        float t=seconds;
        float h=.064*(.97+.043*sin(t*13.)+.063*cos(t*6.6))*(.38+.62*lit);
        float y=clamp(p.y/h,0.,1.);
        float x=p.x+y*y*(.006*sin(7.*t-3.*y)+.004*cos(3.2*t+4.*y))+.001*sin(32.*y-18.*t)*y;
        float radius=.014*pow(max(0.,sin(3.1415926*pow(y,.59))),.72)*(1.11-.75*y);
        float d=length(vec2(x,max(-p.y,p.y-h)*step(y*(1.-y),0.)));
        float flame=(1.-smoothstep(radius-.0018,radius+.0015,d))*smoothstep(-.001,.003,p.y);
        vec2 a=vec2(x,p.y-.023)*vec2(1.4,.82);
        float aura=exp(-dot(a,a)*482.);
        vec3 body=mix(vec3(3.1,.55,.014),vec3(9.6,6.1,1.51),1.-smoothstep(.08,.92,d/max(.001,radius)));
        body=mix(vec3(.21,.58,3.88),body,smoothstep(.004,.013,p.y));
        vec3 color=mix(vec3(3.3,1.055,.043),body,flame);
        gl_FragColor=vec4(color,min(1.,flame+.41*aura)*lit);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return a.position.y=.164,a.rotation.y=.4,a.renderOrder=6,a.name="The last light",e.add(a),f=>{t.value=Math.sqrt(f.lit),n.value=f.reduced?0:f.time,a.visible=t.value>.002}}function Wo(e,t){const n=new qt(e.quality,e.mats);n.cyl([0,0,0],.021,.008,A,"gilt",30,[O,0,0]),n.cyl([0,0,.004],.0165,.003,8465696,"patina",28,[O,0,0]);for(let a=0;a<16;a++){const f=a*D/16;n.box([.021*Math.sin(f),.021*Math.cos(f),0],[.003,.005,.009],W,"gilt",[0,0,-f])}n.ball([0,0,.006],[.005,.005,.003],F,"gilt"),n.box([0,.011,.006],[.002,.011,.0015],F,"gilt"),n.rod([0,.011,.007],[0,.011,.024],.0035,F,"gilt",8),n.ball([0,.011,.025],.005,A0,"gilt");const o=n.finish("Two short knocks");o.position.set(0,.079,.082),t.add(o);const s=fe.smoothstep;return a=>{o.rotation.z=-.97-.73*s(a.age,.146,.22)-.73*s(a.age,.46,.52)-1.8*s(a.age,.797,ne)+.49*s(a.age,ne,1.285)}}function Do(e,t){const n=jo(t),o=new Y;o.rotation.y=.4,t.add(o);const s=Wo(e,o);return e.with([0,0,0],.4,()=>{Z(e,[[0,1.95],[91,1.95],[94,4],[94,9],[87,15],[81,25],[70,27],[0,27]],W,"gilt"),Z(e,[[80,14],[83,21],[83,48],[81,55],[73,64],[49,72],[0,72]],_o,"patina");for(const[a,f,d]of[[93,8,2],[84,18,3],[83,27,1],[83,48,1.4],[81,54,2],[60,69,1.5]])pe(e,a,f,d);for(let a=0;a<22;a++)e.with([0,0,0],a*D/22,()=>{e.ball([0,.0375,.083],[.002,.005,.0015],A,"gilt")});e.with([-.039,.065,.042],[-.36,-.65,0],()=>{e.cyl([0,.003,0],.017,.016,W,"gilt",24),e.cyl([0,.014,0],.02,.01,A,"gilt",24),e.ring([0,.016,0],.016,.002,F,"gilt",void 0,20)}),e.rod([0,.079,.023],[0,.079,.079],.011,W,"gilt",12),e.rod([0,.079,.052],[0,.079,.076],.015,At,"iron",12),Z(e,[[0,67],[42,67],[38,86],[47,96],[56,98],[60,102],[60,107],[44,110],[32,111],[25,119],[23,122],[0,122]],A,"gilt");for(const[a,f,d]of[[42,75,2],[42,90,2],[58,102,2.3],[46,109,1.2],[29,116,1.4]])pe(e,a,f,d);e.cyl([0,.127,0],.013,.013,At,"iron",20),e.box([0,.133,0],[.018,.004,.007],3482148,"stone");for(const a of[-1,1]){e.cord([[a*.058,.051,0],[a*.087,.076,0],[a*.095,.121,0],[a*.095,.213,0],[a*.084,.274,0],[a*.049,.292,0]],.0125,A,"gilt",26);for(const f of[.102,.112,.208,.221])e.ring([a*.094,f,0],.013,.0018,W,"gilt",void 0,16);e.rod([a*.094,.237,-.018],[a*.094,.237,.018],.012,W,"gilt",16),e.ball([a*.094,.237,.017],[.009,.009,.005],F,"gilt"),e.cord([[a*.093,.139,-.01],[a*.07,.148,.042],[a*.046,.184,.061],[a*.03,.227,.056],[a*.022,.254,.046]],.0022,W,"gilt",14),e.cord([[a*.094,.184,0],[a*.07,.169,.042],[a*.05,.131,.056],[a*.014,.105,.057]],.0018,W,"gilt",12)}Z(e,[[0,249],[56,249],[67,252],[72,256],[70,261],[61,266],[57,274],[53,280],[38,284],[38,313],[0,313]],W,"gilt"),Z(e,[[0,308],[54,308],[57,311],[56,314],[42,322],[31,328],[13,332],[0,332]],A,"gilt");for(const[a,f,d]of[[71,257,2],[62,266,1.6],[50,281,1.7],[40,285,2.4],[40,305,2.4],[55,312,1.8],[15,331,2]])pe(e,a,f,d);for(let a=0;a<14;a++)e.with([0,0,0],D*a/14,()=>{e.ball([0,.295,.0378],[.005,.008,.001],Gt,"iron")});e.with([0,.236,0],[-.35,0,0],()=>{e.cord([[-.094,0,-.01],[-.111,.012,-.01],[-.1,.117,-.01],[-.061,.166,-.01],[0,.181,-.01],[.061,.166,-.01],[.1,.117,-.01],[.111,.012,-.01],[.094,0,-.01]],.003,W,"gilt",40)}),e.ring([0,.344,0],.014,.0032,F,"gilt",0,20)}),a=>{n(a),s(a)}}function Fo(e,t){const n={value:0},o=new q(new H(.295,.348),new U({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 p;
      uniform float time;
      void main(){
        float y=p.y,t=time;
        float curl=sin(y*11.-t*2.46+sin(y*16.-t)*.4);
        float plume=0.;
        for(int k=0;k<5;k++){
          float i=float(k)-2.;
          float walk=.17*sin(y*6.-t*.83+i*.28)+.16*curl*sin(y*11.-t*3.+i*.46);
          float center=.5+.09*(1.-exp(-y*9.))+(walk+i*.066)*y+.054*curl*sin(y*5.1);
          float x=(p.x-center+.011*sin(y*41.-t*6.+i*2.)*y)/(.025+y*.056+.006*i);
          float wave=.51+.27*sin(y*19.-t*4.5+i)+.21*sin(y*39.-t*5.8-i);
          plume+=exp(-x*x)*wave;
        }
        float alpha=min(.713,plume*.328)*smoothstep(0.,.031,y)*(1.-smoothstep(.15,1.,y));
        alpha*=smoothstep(.0,.11,p.x)*(1.-smoothstep(.88,1.,p.x));
        gl_FragColor=vec4(vec3(1.55,1.41,1.16),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return o.name="The kettle sings",o.position.copy(S(...t)),o.position.y+=.172,o.rotation.y=.2,o.renderOrder=7,e.add(o),s=>{n.value=s.reduced?0:s.time}}function Bo(e){const t=new mt([[.091,.077,0],[.144,.103,0],[.163,.164,0],[.177,.209,0],[.196,.24,0]].map(([f,d])=>S(f,d,0))),n=new b0(t,22,1,20),o=n.attributes.position,s=S(),a=S();for(let f=0;f<=22;f++){const d=f/22,r=.019+.039*(1-d)**3+.005*d**10;t.getPointAt(d,s);for(let l=0;l<=20;l++){const c=f*21+l;a.fromBufferAttribute(o,c).sub(s).multiplyScalar(r).add(s),o.setXYZ(c,a.x,a.y,a.z)}}n.computeVertexNormals(),e.add(n,"patina",L0),e.with([.196,.24,0],[0,0,-.68],()=>{e.cyl([0,.003,0],.024,.018,A,"gilt",28,0,.027),pe(e,26,11,2),e.cyl([0,.013,0],.022,.005,At,"iron",28),e.cyl([0,.016,0],.014,.006,F,"gilt",24),e.cyl([0,.019,0],.008,.002,Gt,"iron",24),e.rod([0,.011,.025],[-.02,.011,.025],.0035,A0,"gilt",8),e.ball([-.022,.011,.025],.006,W,"gilt")})}function No(e,t){const o=Fo(t,[.208*Math.cos(.23),.254,-.208*Math.sin(.23)]);return e.with([0,0,0],.23,()=>{Z(e,[[0,2],[101,2],[106,6],[111,19],[115,24],[113,27],[0,27]],W,"gilt"),Z(e,[[0,21],[109,21],[119,27],[126,36],[132,49],[137,67],[138,85],[137,98],[133,117],[124,134],[110,148],[95,158],[85,162],[81,169],[76,173],[0,173]],L0,"patina",52);for(const[s,a,f]of[[105,5,2],[114,23,3],[121,29,1.7],[135,59,1.5],[137,99,1.7],[136,104,.95],[82,164,2],[84,171,3]])pe(e,s,a,f);for(let s=0;s<32;s++)e.with([0,0,0],D*s/32,()=>{e.ball([0,.078,.138],[.005,.009,.001],s%2?Pt:A,"gilt"),e.ball([0,.091,.138],[.0018,.0018,.001],A,"gilt")});for(const s of[.18,2.98])e.with([0,0,0],s,()=>{e.cyl([0,.085,.137],.038,.008,A,"gilt",32,[O,0,0]),e.disc([0,.085,.1412],[0,0,1],.034,ee(16777215,1.68),"ink",G.seal),e.ring([0,.085,.14],.035,.0021,F,"gilt",0,28)});Z(e,[[0,174],[81,174],[81,177],[72,180],[65,187],[54,193],[32,197],[0,198]],A,"gilt"),pe(e,77,178),pe(e,28,197),e.cyl([0,.207,0],.011,.021,W,"gilt",16),Z(e,[[0,211],[19,211],[24,216],[25,224],[21,231],[14,235],[0,235]],Eo,"cedar",24),pe(e,24,224,1),Bo(e),e.with([0,0,0],.57,()=>{for(const s of[-1,1])e.ball([s*.111,.139,0],[.018,.024,.027],A,"gilt"),e.rod([s*.127,.149,0],[s*.143,.149,0],.012,W,"gilt",16),e.ball([s*.141,.149,0],.009,F,"gilt"),e.cord([[s*.127,.149,0],[s*.137,.199,0],[s*.113,.267,0],[s*.064,.306,0]],.0085,A,"gilt",18),e.rod([s*.072,.301,0],[s*.053,.31,0],.015,W,"gilt",16);for(let s=-8;s<=8;s++){const a=s*.071;e.cyl([Math.sin(a)*.115,.21+.115*Math.cos(a),0],.015,.0088,s%2?6369564:4466208,"cedar",14,[0,0,O-a])}})}),o}function Qo(e,t){const n=new Y;n.position.set(-.42,0,-.38),n.name=t?"Quay Three · Whistling kettle":"Meridian · Hurricane lamp";let o;return e.with([-.42,0,-.38],0,()=>{o=(t?No:Do)(e,n)}),{group:n,update:o}}function a0(e){const t=new H(1,1,2,5),n=t.attributes.position;for(let o=0;o<n.count;o++){const s=t.attributes.uv.getY(o),a=t.attributes.uv.getX(o)*2-1,f=Math.sin(s*Math.PI),d=e?.021+.97*f**.69:.095+.92*Math.sin(s*s*Math.PI)**.41,r=e?.17*f-.115*s*s-.069*d*Math.abs(a):.24*s*s+.12*Math.abs(a)*d;n.setXYZ(o,a*d,s,r)}return t.computeVertexNormals(),t}function Vo(e,t){const n=Oe(8107),o=a0(!1),s=a0(!0);e.mats.stone.side=te;const a=[4815439,6328672,9809752,4484949,4745786,2578519],f=7243083;function d(c,i,u=1){const p=S(...i),m=p.length(),h=new Pe().setFromUnitVectors(S(0,1,0),p.normalize());h.multiply(new Pe().setFromAxisAngle(S(0,1,0),(n()-.5)*1.77));const x=a[Math.floor(n()*a.length)];e.add(s,"stone",ee(x,1.04+n()*.73),c,[m*.217*u,m,m],h)}function r(c,i,u,p,m,h=!1){const x=[-.25-n()*.74,-.57+c*4.2+(n()-.5)*.62,n()*D];e.with([c,i,u],x,()=>{const M=h?6:10;for(let y=0;y<M;y++){const b=D*y/M,v=p*(.92+n()*.19),g=new Pe().setFromEuler(new x0((y%2?.08:.23)+n()*.15,.1,b,"ZXY"));e.add(o,"stone",ee(m,1.52+n()*.75),[0,0,0],[v*(h?.665:.286),v,v],g)}if(e.ball([0,0,.18*p],[p*.312,p*.312,.206*p],h?6367784:15697953,"stone"),e.ball([0,0,.322*p],[p*.204,p*.204,.139*p],h?5057827:16763976,"stone"),e.quality>0&&p>.032)for(let y=0;y<8;y++){const b=D*y/8;e.ball([p*.234*Math.cos(b),p*.234*Math.sin(b),p*.327],p*.055,F,"stone")}})}function l(c,i,u,p,m,h=!1){const x=[c*.47,i*.47+.096,u*.52];e.cord([[0,.18,0],x,[c,i,u]],.0026,f,"stone",7),d(x,[c*.39+(c<0?-.046:.046),.053,u*.34+.015]),r(c,i,u,p,m,h)}e.with([.85,0,-.561],-.05,()=>{e.shadow([0,6e-4,0],.318,.289),Z(e,[[0,.2],[65,.2],[69,5],[71,15],[74,21],[89,37],[101,74],[100,106],[91,132],[71,148],[47,165],[47,185],[52,189],[53,197],[44,199],[41,196],[38,176],[0,176]],t?13192748:4488323,"patina",32);for(const[p,m,h]of[[69,12,4],[79,26,3],[96,64,9],[100,77,2],[101,105,3],[99,111,1.3],[51,192,4]])e.ring([0,m*.001,0],p*.001,h*.001,h>5?Pt:A,"gilt",void 0,30);for(let p=0;p<22;p++)e.with([0,0,0],D*p/22,()=>{e.ball([0,.091,.1],[.0038,.009,.002],Pt,"patina")});for(const p of[-1,1])e.cord([[p*.048,.174,0],[p*.104,.175,0],[p*.117,.146,0],[p*.092,.11,0]],.008,t?9385758:2643297,"patina",10);for(let p=0;p<22;p++){const m=D*p/22,h=.083+n()*.139,x=[h*Math.cos(m),.213+n()*.117,h*Math.sin(m)*.68],M=[x[0]*.43,.207+n()*.069,x[2]*.52];e.rod([0,.183,0],M,.0026,f,"stone",6),d(M,[x[0]-M[0],x[1]-M[1],x[2]-M[2]])}for(const p of[-1,1]){const m=[p*.173,p>0?.614:.497,-.04];e.rod([0,.183,0],m,.0023,f,"stone",6,9e-4);for(let h=0;h<11;h++){const x=.46+h*.051;d([m[0]*x,.183+(m[1]-.183)*x,m[2]*x],[(h%2?-.052:.052)*(1.42-x),.044,.009])}}const c=16773033,i=t?16727840:15884855,u=t?16758057:12816637;l(-.011,.533,-.072,.047,c),l(.099,.494,-.032,.049,i,!0),l(-.128,.433,-.039,.043,u),l(-.071,.452,.041,.049,i,!0),l(.054,.407,.084,.05,c),l(.148,.371,-.006,.039,u),l(-.172,.355,.018,.034,c),l(-.049,.342,.103,.042,u),l(.094,.313,.123,.033,i,!0),l(.008,.315,.145,.02,c);for(let p=0;p<8;p++){const m=p*D/8,h=[.145*Math.cos(m),.308+n()*.179,.123*Math.sin(m)];e.rod([0,.175,0],h,.0017,f,"stone",5),e.ball(h,[.008,.017,.009],p%2?i:c,"stone",[0,0,-h[0]*3])}}),e.with([-.904,0,-.534],.29,()=>{e.shadow([0,5e-4,0],.325,.32),Z(e,[[0,.4],[88,.4],[100,6],[99,15],[93,24],[87,27],[95,110],[102,118],[102,138],[97,143],[91,143],[89,128],[0,128]],t?3762279:11883314,"stone",30),e.cyl([0,.13,0],.089,.005,3152916,"stone",22);for(const[c,i]of[[15,99],[28,89],[111,96],[118,102],[137,102]])e.ring([0,c*.001,0],i*.001,.0029,c===28?A:$t,"patina",void 0,28);e.box([0,.073,.093],[.094,.037,.01],A,"gilt"),e.panel([0,.073,.0983],.09,.033,G.plaque,0,ee(16777215,1.68));for(let c=0;c<24;c++){const i=c*2.3999,u=.068+n()*.089,p=.172+n()*.149,m=[u*Math.cos(i),p,u*Math.sin(i)];e.rod([.21*m[0],.132,.21*m[2]],m,.002,f,"stone",5);for(let h=0;h<4;h++){const x=.28+h*.21;d([m[0]*(.21+.79*x),.132+(p-.132)*x,m[2]*(.21+.79*x)],[(h%2?1:-1)*.034,.019+n()*.038,m[2]*.24])}c%5===1&&r(...m,.025,t?16038448:16768417)}});for(const[c,i,u]of[[.662,-.31,-.8],[.864,-.265,.54],[.72,-.442,.46],[-.673,-.43,1.13],[-.534,-.025,.46]]){const p=c<0?.022:.036,m=c<-.45&&c>-.6?.004:.0012;e.add(o,"stone",c<0?16767614:16741948,[c,m,i],[p*.59,p,p*.23],[-O,u,0]),e.shadow([c-Math.sin(u)*p*.5,m-9e-4,i-Math.cos(u)*p*.5],p*2,p*2.38,u)}}function Go(e,t){e.with([t?.113:-.194,.04725,-.752],t?-.33:.174,()=>{const n=(d,r)=>{const l=new gt().setFromPoints(d.map(c=>S(...c)));l.scale(.001,.001,.001),l.computeVertexNormals(),l.setAttribute("uv",new Le([0,0,1,0,.5,1],2)),e.add(l,"stone",ee(r,t?1.67:2.38))},o=[-84,47,0],s=[87,54,0],a=[8,91,-3],f=16511951;for(const d of[-1,1]){const r=[-54,0,16*d],l=[53,0,16*d],c=[0,27,32*d];n([r,l,c],f),n([o,r,c],d>0?15976054:f),n([c,l,s],d>0?15249246:15720639);const i=[1,27,15*d];n([o,c,i],12940614),n([s,c,i],9984300),n([[-49,28,2*d],a,i],16042888),n([i,a,[56,30,1*d]],16775140)}n([[-54,0,-16],[-54,0,16],o],14064490),n([[53,0,-16],[53,0,16],s],15641449),e.shadow([0,4e-4,0],.198,.086)})}function qo(e,t){const o=(s,a,f,d,r,l)=>{e.with([s,a,f],d,()=>{e.box([0,.021,0],[.227,.032,.114],15717530,"stone");for(const c of[.003,.039])e.box([0,c,0],[.24,.006,.126],l,"cedar");for(let c=0;c<3;c++)e.box([0,.009+.008*c,-.057],[.226,.001,.001],11306847,"cedar");e.box([0,.021,.06],[.24,.04,.012],l,"cedar");for(const c of[-1,1])for(const i of[.085,.094])e.box([c*i,.021,.066],[.003,.036,.002],A,"gilt");e.panel([0,.021,.0665],.101,.024,G.series[a===0?0:a<.06?1:2],0,ee(16777215,1.65)),e.disc([0,.0423,0],[0,1,0],.039,16777215,"ink",G.seal),e.ring([0,.0422,0],.039,.0012,F,"gilt",void 0,24)},[r,r,r])};e.shadow([-.799,6e-4,-.321],.414,.246,.11),o(-.799,0,-.321,.11,1.13,t?7810597:e0),o(-.817,.04746,-.315,-.098,1,t?e0:10636584),o(-.79,.08946,-.328,.16,.87,4797230)}function $o(e,t){Vo(e,t),Go(e,t),qo(e,t)}function Uo(e,t){const n=Oe(184),o=t?13935209:9786426,s=t?4420203:6567209;e.box([0,-.041,-.27],[2.8,.061,1.02],3481632);const a=7;for(let r=0;r<a;r++){const l=1.02/a,c=-.78+(r+.5)*l;e.box([0,-.019,c],[2.8,.038,l],ee(t?12088904:10705721,.84+n()*.26));for(const i of[1,-1]){const u=i*1.305;e.cyl([u,-.001,c],.008,.00225,oe,"cedar",12),e.cyl([u,24e-5,c],.004,32e-5,W,"gilt",12)}}e.box([0,-.296,-.81],[4,.68,.124],oe),e.box([0,.004,-.78],[2.36,.054,.149],s),e.box([0,.036,-.761],[2.36,.022,.162],o);const f=new H(1,1);e.add(f,"gilt",A,[0,.0175,-.67955],[2.25,.008,1]),e.box([0,.012,-.692],[2.3,.026,.024],oe);function d(r,l,c,i,u,p,m,h=!1){const x=new to;x.moveTo(-r,-.03),x.lineTo(-r,.8),x.absellipse(0,.8,r,l,Math.PI,0,!0,0),x.lineTo(r,-.03),h?(x.lineTo(2,-.03),x.lineTo(2,2),x.lineTo(-2,2),x.lineTo(-2,-.03)):(x.lineTo(r+i,-.03),x.lineTo(r+i,.8),x.absellipse(0,.8,r+i,l+i,0,Math.PI,!1,0),x.lineTo(-r-i,-.03)),x.closePath();const M=new oo(x,{depth:m,curveSegments:32,bevelEnabled:!h,bevelThickness:.002,bevelSize:.0017,bevelSegments:1});e.add(M,p,u,[0,0,c-m])}d(1.072,.566,-.764,0,s,"cedar",.086,!0),d(1.04,.54,-.776,.078,o,"cedar",.105),d(1.045,.546,-.757,.072,oe,"cedar",.032),d(1.051,.552,-.748,.026,$t,"cedar",.025),d(1.058,.559,-.742,.006,F,"gilt",.018),d(1.107,.604,-.743,.045,o,"cedar",.038);for(const r of[-1,1]){e.box([1.457*r,.66,-.26],[.11,2.32,1.42],s);for(let i=0;i<9;i++)e.box([1.39*r,.76,-.728+i*.14],[2.14,.036,.14],ee(s,.84+n()*.24),"cedar",[0,0,O]);for(const i of[.108,.66,1.22])e.box([1.355*r,i,-.26],[.08,.048,1.42],o),e.add(f,"gilt",W,[1.3145*r,i-.016,-.26],[1.42,.006,1],-r*O);e.box([1.265*r,.76,-.702],[.086,1.8,.098],oe),e.box([1.267*r,.755,-.647],[.059,1.8,.025],o);for(const i of[.184,.692,1.101]){e.box([1.123*r,i,-.737],[.115,.057,.021],W,"iron"),e.cyl([1.054*r,i,-.743],.015,.073,A,"gilt",12),e.ball([1.054*r,i+.038,-.743],.014,F,"gilt");for(const u of[1.091,1.137])e.ball([u*r,i,-.728],.007,A,"gilt")}const l=new H(1,1,e.quality?54:36,e.quality?31:19),c=l.attributes.position;for(let i=0;i<c.count;i++){const u=l.attributes.uv.getX(i),p=l.attributes.uv.getY(i),m=r>0?u:1-u,h=m*D*4.56+.18*Math.cos(.39+15*p),x=.064+p*1.255+(.012+.014*Math.sin(h))*(1-p),M=Math.exp(-((x-.414)**2)*21),y=.253+.309*fe.smoothstep(x,.763,1.348)-.123*M,b=1.297-(1-m)*y,v=-.618+.059*M+.005*Math.cos(1.3*h)+(.042-.028*M)*Math.cos(h);c.setXYZ(i,b*r,x,v)}l.computeVertexNormals(),e.add(l,"linen",ee(16777215,t?1.3:1.79),[0,0,0],[1,1,1],0,[1,1],G.curtain);for(let i=0;i<3;i++)e.cord([[1.364*r,.53+i*.014,-.689],[1.158*r,.44+i*.012,-.593],[1.162*r,.405+i*.011,-.541],[1.241*r,.399+i*.011,-.516],[1.307*r,.442+i*.011,-.541],[1.383*r,.518+i*.011,-.645]],.0072,i===1?12080942:F,"stone",18);for(let i=0;i<2;i++){const u=(1.128+i*.041)*r,p=.26-i*.062;e.cord([[1.204*r,.41,-.522],[u,.381,-.457],[u,p,-.477]],.005,A,"stone",10),e.ball([u,p,-.477],.016,F,"gilt"),e.cyl([u,p-.055,-.477],.024,.086,t?11161399:13402166,"stone",14,0,.01),e.ring([u,p-.026,-.477],.012,.0035,F,"gilt",void 0,14);for(let m=0;m<7;m++)e.rod([u,p-.029,-.467],[u+(m-3)*.006,p-.096-n()*.013,-.454],.0022,A,"stone",5)}}}function Oo(e,t){e.with([-1.371,.486,-.28],O,()=>{e.box([0,0,0],[.282,.094,.023],oe),e.box([0,0,.012],[.27,.08,.008],$t);for(const n of[-.034,.034])e.box([0,n,.016],[.256,.003,.002],A,"gilt");for(const n of[-1,1])e.with([n*.065,0,.019],0,()=>{e.cyl([0,0,0],.029,.008,W,"gilt",20,[O,0,0]),e.disc([0,0,.0044],[0,0,1],.025,16777215,"ink",G.initial[n<0?0:1]),e.rod([0,-.019,0],[0,-.018,.036],.0036,A,"gilt"),e.ball([0,-.018,.036],.006,F,"gilt"),!(!t&&n>0)&&(e.ring([0,-.038,.021],.017,.0028,F,"gilt",0,16),e.with([0,-.055,.022],[0,n*.39,n*.098],()=>{e.ring([0,-.019,0],.019,.004,A,"gilt",0,18),e.ring([0,-.021,0],.012,.0018,F,"gilt",0,14),e.cyl([0,-.091,0],.005,.111,A,"gilt",10);for(const o of[-.047,-.055,-.11])e.cyl([0,o,0],.007,.006,F,"gilt",10);e.box([.011,-.127,0],[.019,.019,.007],A,"gilt");for(const o of[-.134,-.124])e.box([.023,o,0],[.008,.006,.007],F,"gilt")}))})})}function Ho(e,t){e.with([-.453,0,-.049],-.21,()=>{if(e.shadow([0,3e-4,0],.29,.323),e.box([-.012,72e-5,-.015],[.179,.00144,.22],14137224,"stone",.124),e.box([0,.00217,0],[.168,.0016,.234],14861456,"stone"),e.panel([0,.00307,0],.168,.234,G.page,[-O,0,0],ee(16777215,1.23)),t)for(let n=0;n<2;n++)e.with([.004,.0031+n*.0017,-.054+n*.018],.19-n*.265,()=>{e.box([0,77e-5,0],[.127,.00154,.061],9589552,"stone"),e.panel([0,.00161,0],.127,.061,n?G.fare:G.back,[-O,0,0],ee(16777215,1.3))})}),t||e.with([-.596,0,-.084],-.28,()=>{e.shadow([0,5e-4,0],.034,.25),e.rod([0,.006,-.07],[0,.006,.064],.0057,13132585,"cedar",6),e.rod([0,.006,.064],[0,.006,.084],.0057,15778189,"cedar",6,.0012),e.rod([0,.006,.081],[0,.006,.086],.0018,Gt,"iron",6,36e-5),e.rod([0,.006,-.069],[0,.006,-.08],.0062,A,"gilt",12),e.rod([0,.006,-.08],[0,.006,-.089],.0056,10369073,"stone",12)}),e.add(new H(1,1),"linen",16777215,[-.42,.0017,-.38],[.304,.304,1],yo(-O,.025),[1,1],G.doily),e.shadow([-.42,.002,-.38],.298,.298),e.shadow([.404,4e-4,-.512],.514,.169,-.34)}const Yo=(e,t)=>{const{mats:n,time:o,lit:s,day:a}=Ro(e,t),f=new qt(e,n);Uo(f,t),Ho(f,t),$o(f,t),Oo(f,t);const d=Qo(f,t),r=f.finish("The breakfast table");return r.add(d.group),{group:r,update(l){d.update(l),o.value=l.reduced?0:l.time,s.value=t?0:l.lit,a.value=t?1:.056+.31*l.glow}}},{cos:$,sin:B,PI:ae,sqrt:Xo,abs:Ae,exp:s0}=Math,lt=1780290,ye=1054752,Re=3426664,De=1200218,Ke=3504005,R0=11755812,_0=15637292,E0=15901243,be=13150069,j0=16768942,He=16764546,Ne=12747070,Qe=16767603,Ve=7552036,ct=4335138;function Ot(e,t){const n=e.map(([a,f,d])=>S(a,f,d)),o=n.map((a,f)=>{const d=n[Math.min(n.length-1,f+1)].clone().sub(n[Math.max(0,f-1)]).normalize(),r=d.clone().cross(t).normalize();return{p:a,side:r,face:r.clone().cross(d)}}),s=a=>Math.sign(a)*Math.pow(Ae(a),.85);return(a,f,d=0)=>{const r=Math.min(Math.floor(a),e.length-2),l=c=>o[c].p.clone().addScaledVector(o[c].face,(e[c][4]+d)*s($(f))).addScaledVector(o[c].side,(e[c][3]+d)*s(B(f)));return l(r).lerp(l(r+1),a-r).toArray()}}function qe(e,t,n,o,s,a,f,d){const r=(l,c,i)=>t(o+(s-o)*c,a+l*f*(1-.31*Ae(2*c-1)**5),i);if(e.skin(n,11,7,(l,c)=>r(2*l-1,c,.00165-.00139*Math.max(Ae(2*l-1),Ae(2*c-1))**6),(l,c)=>.87+.13*B(l*ae)*B(c*ae)),!!d)for(const l of[-.76,.76])for(let c=0;c<5;c++){const i=.115+.162*c;e.rod(d,r(l,i,.00127),r(l,i+.091,.00127),53e-5,4,53e-5,!0)}}function Zo(e,t,n){const o=Ot([[.088,.057,-.008,.022,.018],[.098,.056,-.008,.037,.022],[.109,.055,-.006,.042,.029],[.12,.056,.001,.043,.031],[.131,.055,.007,.041,.031],[.143,.056,.014,.038,.03],[.15,.057,.019,.035,.029],[.161,.059,.022,.027,.022]],S(0,0,1));if(e.skin(n?Ve:lt,18,7,(s,a)=>o(a*7,(s-.5)*J),(s,a)=>.72+.24*B(ae*s)+.1*a),qe(e,o,n?9916459:Re,1.21,6.21,-.02,1.112,n?be:He),n)for(let s=0;s<3;s++)for(const a of[-1,1]){const f=3.41+s*.65;e.rod(De,o(f-.19,.246*a,.002),o(f+.19,-.246*a,.002),92e-5,5)}else{const s=S(...o(4.48,.467,.002)),a=S(...o(4.72,.467)).sub(S(...o(4.26,.467))).normalize(),f=S(...o(4.48,.387)).sub(S(...o(4.48,.547))).normalize(),d=a.clone().cross(f).normalize(),r=(l,c,i)=>s.clone().addScaledVector(a,l).addScaledVector(f,c).addScaledVector(d,i).toArray();t.rod(Ne,r(0,0,-.005),r(0,0,.0014),.0112,20),t.rod(ye,r(0,0,.0013),r(0,0,.0017),.0098,20);for(const l of[-1,1])t.rod(Qe,r(.0012*l,0,.002),r(.0067*l,.004,.002),.0017,6,.00136),t.rod(Ne,r(.0014*l,-.0027,.002),r(.004*l,-.004,.002),.0014,6);t.rod(Qe,r(0,-.004,.002),r(0,.004,.002),.001,5)}}function Ko(e,t,n){for(let o=0;o<4;o++){const s=[.0803,.0581,.0367,.0165][o],a=[.01095,.0109,.0102,.0088][o],f=o===3?.088:.072+o*.0011,d=o===3?.012:0,r=Ot([[.119,s+.003,-.012,a*.9,a*.94],[.105,s+.001,-.026,a*1.12,a],[.094,s,-.03,a*1.09,a*1.02],[f+.009,s-.001,-.026,a,a*.975],[f+.002,s-.002,-.02,a*1.06,a],[f,s-.002,-.012,a*.995,a*.95],[f,s-.002,0,a,a*.975],[f+.002,s-.002,.011,a*1.06,a],[f+.007,s-.002+d*.06,.018,a*.97,a*.937],[f+.013,s-.003+d*.33,.022,a*.91,a*.87],[f+.021,s-.004+d*.77,.021,a*.85,a*.802],[f+.026,s-.005+d*.94,.019,a*.526,a*.53],[f+.028,s-.005+d,.017,0,0]],p0);e.skin(t?9523502:lt,n?12:9,12,(l,c)=>r(12*c,(l-.5)*J),(l,c)=>.765+.155*B(l*ae)+.13*$(23*c)),qe(e,r,t?12285502:be,.76,4.46,.1,1.17),qe(e,r,t?11627837:j0,5.65,9.122,1.297,1.31),e.skin(t?ct:Re,10,3,(l,c)=>r(9.32+.51*c,(l-.5)*J,72e-5*B(c*ae))),e.path(t?He:R0,Array.from({length:7},(l,c)=>r(5.12+.512*c,1.38,.00159)),49e-5,8,4)}}const Je=S(.131,.068,.025);function Jo(e,t){const n=Ot([[.14,.055,.015,.012,.014],[.132,.064,.023,.018,.016],[.123,.077,.028,.018,.016],[.113,.089,.029,.016,.014],[.104,.101,.027,.0155,.0145],[.095,.109,.022,.0141,.0131],[.087,.112,.016,.013,.012],[.081,.115,.009,.0138,.0123],[.074,.116,.005,.0134,.0122],[.067,.116,.002,.012,.0116],[.062,.115,0,.008,.0085],[.059,.114,0,0,0]],S(0,.835,.551));e.skin(t?Ve:ye,16,11,(o,s)=>n(11*s,(o-.5)*J),(o,s)=>.769+.175*B(ae*o)+.12*B(ae*s)),qe(e,n,t?11954997:be,1.16,4.68,.067,1.15,t?He:ye),qe(e,n,t?12548422:j0,6.28,9.89,-.191,1.189,t?ct:R0);for(let o=0;o<3;o++)e.skin(t?6239519:Re,11,3,(s,a)=>n(4.83+o*.43+.312*a,s*3.01-1.49,.0011*B(a*ae)));e.path(t?be:E0,Array.from({length:9},(o,s)=>n(4.49,s*.477-1.8,.0014)),86e-5,10)}const It=.305;function e1(e,t,n){const o=n?[[-.068,.008,.44],[-.051,.048,.71],[-.016,.068,.84],[.012,.071,1.12],[.026,.069,.86],[.042,.067,.67],[.056,.061,.47],[.065,.066,.85],[.072,.071,1.12],[.088,.077,1.06],[.115,.079,1.19],[.142,.074,.84],[.167,.08,1.03],[.181,.082,1.12],[.185,.082,.48],[.189,.086,1.34],[.205,.086,1.08],[.267,.088,.96],[.341,.087,1.12],[.461,.093,1],[.67,.107,.9]]:[[.123,.058,.49],[.132,.061,.71],[.154,.062,.94],[.181,.065,1.09],[.197,.068,1.17],[.211,.067,.95],[.222,.065,.7],[.23,.061,.48],[.238,.066,.85],[.248,.069,1.16],[.256,.069,1.12],[.267,.064,.73],[.277,.062,.5],[.283,.064,.69],[.291,.067,.99],[It,.067,1.09],[.322,.064,.92],[.345,.054,.71],[.357,.032,.61],[.362,.01,.48]],s=(r,l,c=0)=>{const[i,u]=o[r],p=n?.9:fe.smoothstep(i,.132,.218),m=.6*B(3*l+18*i)+.46*$(5*l-13*i),h=.021*(B(4*l+23*i)+$(7*l-21*i)),x=u*(1+h+.021*p*m)+c;return[x*B(l),x*$(l),i+.0097*p*m]},a=o.length-1;if(e.skin(t?14520107:2833756,28,a,(r,l)=>s(Math.round(a*l),-r*J),(r,l)=>o[Math.round(a*l)][2]*(.96+.12*$(4*r*J+4*l))),n)return;const f=(r,l)=>new mt(o.slice(1,16).map((c,i)=>S(...s(i+1,r+.039*B(o[i+1][0]*35),l)))),d=t?-.619:.438;e.path(t?_0:Re,f(d,3e-4).getPoints(18).map(r=>r.toArray()),.0021,19,5);for(const r of[-.083,.083]){const l=f(d+r,21e-5);for(let c=0;c<20;c++){const i=(c+.22)/20;e.rod(t?He:be,l.getPointAt(i).toArray(),l.getPointAt(i+.024).toArray(),61e-5,4)}}}function t1(e,t,n,o){if(e1(e,n,o),o)return;const s=n?9586466:ye,a=n?_0:Re,f=[[-.038,.021,ye],[-.014,.035,n?ct:lt],[0,.037,n?De:Re],[.008,.043,n?Ke:be],[.021,.042,n?De:E0],[.03,.045,n?De:ye],[.049,.045,n?Ke:Ve],[.079,.046,n?De:Ve],[.084,.047,n?Ke:ye],[.093,.058,s],[.097,.062,a],[.114,.063,n?13993256:lt],[.12,.065,a],[.127,.06,s]];for(let d=1;d<f.length;d++)e.skin(f[d][2],24,1,(r,l)=>{const[c,i]=f[d-1+l],u=-r*J,p=c>.09?.022:.004,m=i*(1+p*(B(4*u+22*c)+$(7*u-12*c)));return[m*B(u),m*$(u),c+p*.117*$(4*u+c*81)]},(r,l)=>.822+.153*l+.105*$(4*r*J));if(n){for(let r=0;r<26;r++){const l=.165*r-2.08;e.path(r%3===0?Ke:2318698,Array.from({length:7},(c,i)=>{const u=.042+.001*i,p=l+.026*B(i*2.871);return[u*B(p),u*$(p),.006+.014*i]}),.00265,8,5)}e.skin(Ve,24,2,(r,l)=>[.067*B(-J*r),.067*$(J*r),.099+.029*l]);const d=(r,l,c)=>{const i=.267*r*(1-.41*l**12),u=.0698+c-.005*l**3;return[u*B(i),u*$(i),.084+.086*l]};e.skin(9982766,12,14,(r,l)=>d(1-2*r,l,-.0062*Math.max(Ae(2*r-1),Ae(2*l-1))**16),(r,l)=>.88+.12*B(l*ae)+.08*$(4*ae*r));for(const r of[-1,1]){for(let l=0;l<9;l++){const c=.075+l*.097;e.rod(He,d(r*.766,c,3e-4),d(r*.766,c+.054,3e-4),57e-5,5)}t.box(Ne,[r*.02,.069,.109],[.0034,.005,.031],.001),t.box(Qe,[0,.071,.109+r*.014],[.042,.005,.0037],.001)}for(const r of[.399,.49,.581])e.rod(ct,d(0,r,0),d(0,r,4e-4),.00186,8);t.rod(Ne,d(0,.797,-.001),d(0,.797,.003),.0065,16),t.box(Qe,[0,.074,.106],[.0033,.003,.027],.001)}else{for(const d of[.028,.084]){t.rod(Ne,[0,0,d-.003],[0,0,d+.004],.048,24,.048,!0);for(let r=-8;r<=8;r++){const l=.155*r;t.box(Qe,[.048*B(l),.048*$(l),d],[.002,.002,.004],0,[0,0,-l])}}for(const d of[-1,1])for(let r=-10;r<=10;r++){const l=.132*r;e.box(be,[.0457*B(l),.0457*$(l),.056+.021*d],[.0036,.0017,.0014],0,[0,0,-l])}}}function o1(e){const t=xo(),n=new ce({roughness:.457,metalness:.481,vertexColors:!0,side:te});return(o,s,a)=>{const f=new le,d=new le,r=new le,l=a?"Tavi":"Leth",c=a?1:-1;Zo(f,d,a),Ko(f,a,e),Jo(r,a),f.finish(s,l+" • glove",t),a||d.finish(s,l+" • brass",n);const i=r.finish(s,l+" • thumb",t);i.geometry.translate(-Je.x,-Je.y,-Je.z),i.position.copy(Je);const u=w=>{const k=new le,z=new le,T=new Y;return T.name=l+(w?" • shoulder":" • wrist"),t1(k,z,a,w),k.finish(T,l+" • coat",t),w||z.finish(T,l+" • binding",n),o.add(T),T},p=u(!1),m=u(!0);function h(){const w=new Y;return w.scale.setScalar(.569),w.position.z=.056,p.add(w),wo(w,S(0,0,.312),S(0,0,-.108),n,S(.48,.89,.6))}const x=a?void 0:h(),M=S(),y=S(),b=S(),v=new Ue;function g(w){b.crossVectors(p0,M).normalize(),y.crossVectors(M,b),w.quaternion.setFromRotationMatrix(v.makeBasis(b,y,M))}return(w,k)=>{const{age:z,time:T,reduced:C}=w,L=E=>z<0?0:s0(-(((z-E+.057)*19)**2));i.rotation.z=C?0:a?-.113*(L(.22)+L(.52)):-.023*s0(-(((z-.189)*12)**2)),x?.tick(T,C),s.updateWorldMatrix(!0,!1),p.position.set(.153,a?.0645:.061,.022).applyMatrix4(s.matrixWorld);const P=(.075+(C?0:.002*B(T*1.817+c))+.009*k-p.position.y)/It,I=Xo(1-P**2),j=a?.547+.187*k:1.284-.13*k;M.set(c*$(j)*I,P,B(j)*I),g(p),m.position.copy(p.position).addScaledVector(M,It),M.set(c*(a?.475:.183),.445,1).normalize(),g(m)}}}function n1(e,t=!1){const n=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},f={},d=e[0].morphTargetsRelative,r=new gt;let l=0;for(let c=0;c<e.length;++c){const i=e[c];let u=0;if(n!==(i.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in i.attributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(i.attributes[p]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(d!==i.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in i.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;f[p]===void 0&&(f[p]=[]),f[p].push(i.morphAttributes[p])}if(t){let p;if(n)p=i.index.count;else if(i.attributes.position!==void 0)p=i.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;r.addGroup(l,p,c),l+=p}}if(n){let c=0;const i=[];for(let u=0;u<e.length;++u){const p=e[u].index;for(let m=0;m<p.count;++m)i.push(p.getX(m)+c);c+=e[u].attributes.position.count}r.setIndex(i)}for(const c in a){const i=i0(a[c]);if(!i)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;r.setAttribute(c,i)}for(const c in f){const i=f[c][0].length;if(i===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[c]=[];for(let u=0;u<i;++u){const p=[];for(let h=0;h<f[c].length;++h)p.push(f[c][h][u]);const m=i0(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;r.morphAttributes[c].push(m)}}return r}function i0(e){let t,n,o,s=-1,a=0;for(let l=0;l<e.length;++l){const c=e[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=c.normalized),o!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*n}const f=new t(a),d=new w0(f,n,o);let r=0;for(let l=0;l<e.length;++l){const c=e[l];if(c.isInterleavedBufferAttribute){const i=r/n;for(let u=0,p=c.count;u<p;u++)for(let m=0;m<n;m++){const h=c.getComponent(u,m);d.setComponent(u+i,m,h)}}else f.set(c.array,r);r+=c.count*n}return s!==void 0&&(d.gpuType=s),d}const{sin:he,cos:W0,PI:D0,abs:Rt,exp:r0}=Math,ie=2*D0,ft=.056,Ht=.113,a1=.094,ke=.484,et=fe.smoothstep;function s1(e){const t=P0(1024,512);let n=e?4593:893;const o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;t.translate(0,512),t.scale(1,-1);const s=t.createLinearGradient(0,0,0,512),a=e?["#c48152","#254066","#212e7c","#244795","#1b2866","#213678"]:["#cd8e64","#c2a076","#e2c695","#fff0c9","#efdcab","#fceac2"];for(const[i,u]of[0,.056,.112,.48,.616,.663].entries())s.addColorStop(u,a[i]);s.addColorStop(.68,e?"#152053":"#227372"),s.addColorStop(.745,e?"#141739":"#12404a"),s.addColorStop(.754,"#fff1d5"),s.addColorStop(.85,"#efd6b8"),s.addColorStop(.932,"#b6632d"),s.addColorStop(1,"#5a2f21"),t.fillStyle=s,t.fillRect(0,0,1024,512);for(let i=0;i<1100;i++)t.fillStyle=i%3?"#fff8df06":"#47190708",t.fillRect(1024*o(),512*o(),o()*17,35+o()*102);const f=(i,u,p)=>{t.beginPath();for(let m=0;m<=1024;m+=4)t.lineTo(m,i+1.35*he(ie*m/256)+.4*he(ie*m/64));t.lineWidth=u,t.strokeStyle=p,t.stroke()},d="#e8b971";for(const i of[31,337,375])f(i,e?3:6,e?d:"#b45929");if(!e){for(const p of[53,290,303])f(p,p===290?13:6,"#166b72");for(const p of[67,277,313])f(p,3,"#ad542c");const i="#163954",u="#277e83";for(const p of[0,512]){t.save(),t.translate(p,177),t.fillStyle=i,t.beginPath(),t.arc(0,3,77,0,ie),t.fill();for(let m=0;m<36;m++)t.rotate(ie/36),t.fillStyle=m%3?u:"#b34e2d",t.fillRect(-1.5,80,3,m%3?5:11);t.rotate(.334),t.beginPath(),t.arc(0,7,39,0,ie),t.fillStyle="#d7783f",t.fill(),t.clip();for(let m=0;m<4;m++)t.fillStyle=m%2?"#ffca78":"#fff0aa",t.fillRect(-40,22-m*9,80,m%2?3:6);t.restore(),t.save(),t.translate(p,177),t.strokeStyle=d,t.lineWidth=5,t.beginPath(),t.ellipse(0,6,61,10,.334,0,ie),t.stroke(),t.beginPath(),t.moveTo(-51,-47);for(const[m,h]of[[-26,-29],[-18,-36],[10,-17],[54,-47],[0,-36]])t.lineTo(m,h);t.fillStyle="#78c6ac",t.fill(),t.strokeStyle="#f5e5be",t.lineWidth=4;for(const[m,h]of[[-43,27],[45,-16],[20,52],[53,8],[-12,-51]])t.beginPath(),t.moveTo(m-5,h),t.lineTo(m+5,h),t.moveTo(m,h-6),t.lineTo(m,h+6),t.stroke();t.restore()}for(let p=0;p<2;p++)for(let m=0;m<11;m++){const h=119+m*27+p*512;t.fillStyle=m%3===0?"#ad542c":u,t.beginPath(),t.arc(h,173+17*he(m*.681),m%3===0?6:3,0,ie),t.fill()}}for(let i=0;i<335;i++){let u=1024*o(),p=340*o();t.beginPath(),t.moveTo(u,p);for(let m=0;m<5;m++)u+=o()*10-3,p+=o()*12-7,t.lineTo(u,p);t.strokeStyle=e?"#e8d09f43":"#6a321b46",t.lineWidth=.75,t.stroke()}for(let i=0;i<(e?190:42);i++){const u=1024*o(),p=o()>.53?28+7*o():355+28*o();t.fillStyle=i%4?"#f2d2a4":"#3e2d21",t.beginPath(),t.ellipse(u,p,.4+o()*10,.6+o()*5,0,0,ie),t.fill()}if(e){t.translate(1024*ke,0),t.beginPath(),t.moveTo(-43,387);for(const[i,u]of[[-36,349],[-29,345],[-24,329],[-16,331],[-13,320],[-9,313],[-3,317],[2,311],[12,314],[16,326],[21,326],[22,341],[31,342],[36,382]])t.lineTo(i,u);t.strokeStyle="#542a1c",t.lineWidth=6,t.stroke(),t.fillStyle="#f4cfa1",t.fill(),t.beginPath(),t.moveTo(-4,316);for(const[i,u]of[[0,298],[-5,278],[0,255],[-3,245]])t.lineTo(i,u);t.strokeStyle="#080f26",t.lineWidth=2.4,t.stroke(),t.beginPath(),t.moveTo(-4,287);for(const[i,u]of[[-10,280],[-18,277],[-24,263]])t.lineTo(i,u);t.lineWidth=1.25,t.stroke();for(let i=0;i<44;i++){t.fillStyle=i%3?"#ead4bb":"#b27b45";const u=o()*62-31;t.fillRect(u,316+Rt(u)+o()*19-11,o()*6,o()*6)}t.translate(-1024*ke,0)}const r=t.getImageData(0,0,1024,512),l=r.data;for(let i=0;i<l.length;i+=4){const u=(o()-.5)*24+(o()>.998?e?92:-94:0);l[i]+=u,l[i+1]+=u,l[i+2]+=u}t.putImageData(r,0,0);const c=new ve(t.canvas);return c.wrapS=Qt,c.colorSpace=$e,c.anisotropy=4,c}function i1(e,t){const n=[[1e-4,.002,.012],[.033,.002,.014],[.0347,0,.022],[.04,0,.033],[.041,.003,.049],[.0406,.005,.061],[.043,.006,.07],[.046,.009,.087],[.048,.015,.119],[.0491,.022,.159],[.0504,.039,.248],[.0521,.066,.392],[.0528,.081,.472],[.0534,.093,.536],[.0536,.099,.57],[.0538,.104,.601],[.0541,.109,.64],[.0553,.1112,.659],[ft,Ht,.686],[.0557,.1146,.705],[.0546,.1157,.726],[.0532,.116,.745],[.0518,.1155,.767],[.0505,.114,.786],[.0499,.111,.808],[.0496,.105,.839],[.0493,.099,.874],[.049,.09,.925],[.048,.071,.949],[.042,.019,.985],[1e-4,.013,1]],o=[48,80,112][e],s=new Vt(n.map(([m,h])=>new Ee(m,h)),o,-D0),a=s.attributes.position,f=s.attributes.uv;for(let m=0;m<a.count;m++){const h=f.getX(m),x=Math.round(ke*o)/o,M=h+(t?(ke-x)*(1-et(Rt(h-x),0,.045)):0),y=ie*(M-.5),[b,v,g]=n[m%n.length],w=he(93*y+g*2.1)*16e-5+he(7*y)*19e-5,k=t?Math.max(0,1-Rt((M-ke)*(M<ke?27:36)))*(1+.19*he(59*y))*et(v,.096,.114):0,z=b+w*et(v,.009,.026)*(1-et(v,.093,.111))-.0014*k;a.setXYZ(m,z*he(y),v-.0097*k,z*W0(y)),f.setXY(m,M,g)}s.computeVertexNormals();const d=new mt([S(.051,.091,0),S(.067,.098,0),S(.088,.097,0),S(.099,.086,0),S(.101,.06,0),S(.096,.036,0),S(.084,.022,0),S(.064,.016,0),S(.044,.022,0)]),r=new b0(d,30,.0078,12),l=r.attributes.uv;for(let m=0;m<l.count;m++)l.setXY(m,.168+.045*l.getY(m),.6-.406*l.getX(m));const c=n1([s,r]);s.dispose(),r.dispose();const i=s1(t),u=new ce({map:i,bumpMap:e?i:null,bumpScale:22e-5,roughness:t?.247:.314,metalness:t?.074:.019,emissiveMap:i,emissive:16777215,emissiveIntensity:.065}),p=new q(c,u);return p.name=t?"The chipped cobalt cup":"Leth’s ivory cup",p.castShadow=p.receiveShadow=!0,p}function r1(e){const t=[[.0498,.0023],[.049,.0015],[.0479,4e-4],[.0466,0],[.043,0],[.038,0],[.033,0],[.028,0],[.023,0],[.018,0],[.013,0],[.008,0],[.004,0],[0,0]],n=new Vt(t.map(([f,d])=>new Ee(f,d)),e===0?32:56),o=new ce({color:8398099,metalness:.035,roughness:.144,emissive:3214853}),s={value:new Ge};o.onBeforeCompile=f=>{f.uniforms.stir=s,f.vertexShader=`uniform vec4 stir; varying vec2 pool;
`+f.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      pool=position.xz/.0496;
      float radial = length(position.xz);
      float angle = radial*267.-stir.z;
      objectNormal.xz-=(stir.xy+267.*stir.w*cos(angle)*position.xz/max(.001,radial))*normal.y;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y+=dot(position.xz,stir.xy)+stir.w*sin(angle);
    `),f.fragmentShader=`varying vec2 pool;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float sun=pow(max(0.,dot(r,normalize(vec3(-.36,.48,-1.)))),166.);
      float window=smoothstep(.08,.61,-r.z)*smoothstep(.08,.28,r.y);
      float lead=1.-smoothstep(.016,.037,abs(fract(r.x*3.1+.43)-.5));
      float brim=smoothstep(.76,1.,length(pool));
      vec3 amber=mix(vec3(.13,.028,.0021),vec3(.037,.005,.0003),brim);
      outgoingLight=outgoingLight*.28+amber;
      outgoingLight+=vec3(1.,.65,.31)*sun*.148+vec3(.074,.047,.028)*window*(.72-.37*lead);

      // A few tiny bubbles trapped against the glaze.
      vec2 cell=pool*16.;
      float seed=fract(sin(dot(floor(cell),vec2(38.27,16.23)))*3930.54);
      vec2 bubble=fract(cell)-.5;
      float radius=.395*seed;
      float aa=clamp(fwidth(cell.x)*.6,.02,.28);
      float glint=1.-smoothstep(radius*.1,radius*.14+aa,length(bubble+radius*vec2(.46,.45)));
      float wall=1.-smoothstep(.03,.041+aa,abs(length(bubble)-radius));
      float trapped=smoothstep(.817,.893,length(pool))*(1.-smoothstep(.93,.985,length(pool)));
      outgoingLight+=vec3(1.,.72,.34)*trapped*step(.62,seed)*(glint*.52+wall*.12);
      #include <opaque_fragment>
    `)};const a=new q(n,o);return a.position.y=a1,a.receiveShadow=!0,a.name="First infusion",{mesh:a,stir:s}}function l1(e,t){const n=r1(e),o=new Y;return o.add(i1(e,t),n.mesh),{group:o,roll(s,a,f,d){const r=s.age-ne,l=s.age-(d??0),c=s.reduced||!d||r<0?0:r0(-3.4*r)+.34*(l>=0?r0(-5*l):0),i=-Math.tan(a);n.stir.value.set(i*W0(f),-i*he(f),s.reduced?0:26*r,.00115*c)}}}const{sin:Me,cos:F0,PI:_t,exp:st}=Math,tt=fe.smoothstep,B0=S(0,.266,-.079),Et=.093,c1=B0.y-Ht*F0(Et)+ft*Me(Et);function f1(){const e=new U({transparent:!0,depthWrite:!1,side:te,uniforms:{time:{value:0},breeze:{value:0},sun:{value:0}},vertexShader:`
      uniform float time,breeze;
      varying vec3 trail;
      void main() {
        float v=uv.y, strand=instanceMatrix[3].z;
        float u=(uv.x-.5)*2.;
        float a=v*9.1-time*1.57+strand*1.91;
        float b=v*15.-time*2.06+strand*3.57;
        float w=.013+v*.031+.006*cos(a-v*2.91);
        float x=(.005+.018*v)*sin(a)+.005*sin(b)+v*v*(breeze+.012)+.012*(strand-1.);
        float y=.007+v*(.181+strand*.012);
        float z=.014*sin(b*.69)+v*.015*cos(a*.74)+.009*(strand-1.);
        trail=vec3(u,v,strand);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x+u*w,y,z,1.);
      }
    `,fragmentShader:`
      uniform float time,sun;
      varying vec3 trail;
      void main(){
        float lane=trail.x+.17*sin(trail.y*24.-time*3.5);
        float mist=.5+.5*sin(11.*trail.y-1.86*time+trail.z*4.6);
        float drift=mix(.019,.123,mist)*exp(-4.1*lane*lane);
        drift+=.026*exp(-55.*(lane-.34)*(lane-.34));
        float fade=smoothstep(.0,.095,trail.y)*(1.-smoothstep(.17,1.,trail.y));
        gl_FragColor=vec4(mix(vec3(.63,.74,.83),vec3(1.67,1.23,.86),sun),drift*fade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});e.forceSinglePass=!0;const t=new H(1,1,1,24),n=new ht(t,e,3);for(let o=0;o<3;o++)n.setMatrixAt(o,new Ue().makeTranslation(0,0,o));return n.frustumCulled=!1,n.name="Warm breath",{mesh:n,move(o,s,a){e.uniforms.time.value=o,e.uniforms.breeze.value=s,e.uniforms.sun.value=a}}}function d1(e){const t=P0(96,96),n=t.createRadialGradient(48,48,0,48,48,48);n.addColorStop(0,"#230d06"),n.addColorStop(.4,"#240b04ef"),n.addColorStop(.59,"#17090364"),n.addColorStop(1,"#13030200"),t.fillStyle=n,t.fillRect(0,0,96,96);const o=new ve(t.canvas);o.colorSpace=$e;const s=new H(1,1).rotateX(-_t/2);return(a,f=1)=>{const d=new y0({map:o,depthWrite:!1,transparent:!0}),r=new q(s,d);return r.name="Contact",e.add(r),(l,c,i,u=0)=>{r.position.set(l,42e-5,c),r.rotation.y=u,r.scale.set(2*a*f+1.09*i,1,2*a+1.09*i),d.opacity=.68*st(-33*i)}}}const u1=(e,t)=>{const n=new Y;n.name=t?"The good coat":"First light";const o=t?o1(e):void 0,s=d1(n);function a(r){const l=r>0&&t,c=l?.196:t?.144:.19,i=l?-.108:t?-.03:-.062,u=l?3.62:3.32,p=new Y,m=l1(e,l);m.group.scale.x=r,p.add(m.group);const h=f1();n.add(p,h.mesh);const x=o?.(n,m.group,l),M=s(.082),y=x?s(.1,l?1.88:1):void 0,b=S();return v=>{const{age:g,reduced:w}=v,k=w?2.3:v.time,z=l?.54:.27,T=t?g:-1,C=Math.max(0,(T-z)/(ne-z)),L=Math.max(0,T-ne),_=tt(T,u-1.47,u),P=tt(C,0,.92)*(1-_),I=tt(C,.084,1.12)/tt(1,.084,1.12),j=.213*(1-st(-4.122*L)),E=(L>0?1-j:I)*(1-_),R=w?0:Me(_t*P),Q=T<u||w?0:Me((T-u)*31)*st(-11*(T-u)),N=Et*E+.036*R,V=l?-.077:.526,de=l?.16954:.598,X=V+(_t/8-V)*E+_*(de-V),xe=w?0:P*st(-3*L)*Me(15*L),Ye=r*(ft*F0(N)+Ht*Me(N)+(c-ft)*(1-E)),Xe=c1*P+.014*R+.006*xe,Ze=i+(B0.z-i)*E+.022*R+.003*r*xe;p.position.set(Ye,Xe,Ze),p.rotation.z=r*N,m.group.rotation.y=-r*X,m.roll(v,N,X,t?u:void 0),x?.(v,P),M(Ye,Ze,Xe),l?(b.set(.144,.009,.019).applyMatrix4(m.group.matrixWorld),y?.(b.x,b.z,b.y,-X-.258)):y?.(Ye+r*.105,Ze+.056,Xe+.025),h.mesh.position.set(Ye-r*.097*Me(N),Xe+.092,Ze);const U0=r*(T<ne?.061*R:-.056*R)+.012*Q;h.move(k+r*1.67,U0,t?1:v.lit)}}const f=a(t?-1:1),d=t?a(1):void 0;return n.traverse(r=>{r instanceof q&&!r.material.transparent&&(r.castShadow=!0,r.receiveShadow=!0)}),{group:n,update(r){f(r),d?.(r)}}},yt={a:[10,"M7.4 8C3.5 4.1-1 12.3 1 15Q3 17.5 7.3 9.4Q6.3 18 10 14.4"],b:[10,"M1 15C1 7 2-1 4 .2S.2 16 1 14C3 9 6.8 5.4 8.2 8.4C10 12 5 18 2 15Q7 15.4 10 13.8"],c:[8,"M6.4 9C8 5.5 2.3 6 1 11.7S4 16.9 8 13.3"],d:[10,"M7.2 8C3.5 4.3-.8 12.6 1 15S6.7 12.6 7 9.1C8.8 6 10-.8 8 .1S5.4 19 10 14"],e:[9,"M0 13C9 10.1 7.4 5.7 4.5 7.1C.2 9.3-1.7 20 9 13.4"],f:[8,"M.5 13.4C6 9 8.6-.9 6.2 .1C2.1 1.6 4.5 22.1 2.2 22C-.6 21 1.6 13.1 8.1 12.5M.4 8.2L7.3 7.6"],g:[10,"M7.8 8.6C5 4.1-.5 10.5 1 14.7Q3.2 17.8 7.4 8C7.6 16.2 6.5 23 -.3 22C-4 20 .5 17.6 10 13.6"],h:[10,"M1 15.5Q.1 6.7 3.3 .7C5.5-1.2 4.6 5.1 1.1 10.1L1.3 15Q6.2 4.3 7.5 8.1C8.1 11.6 5.9 17.4 10 14"],i:[5,"M1.4 7.5Q-.1 18.2 5 13.8M2.2 3.7l.3-.6"],j:[6,"M3.6 7.4Q5 24-2 22C-5 20-.2 16.4 6 13.9M4.1 3l.4-.5"],k:[10,"M1.5 15Q.9 1.4 3.1 .4C4.7-.4 4.4 5.7 1.3 9.4M1 13C4.2 7.5 10 5 7 9L3 11.7Q6.4 17.3 10 14"],l:[6,"M-.5 13.4C4.4 7 6-.6 3.6 .1S-.8 19 6 13.8"],m:[15,"M.9 7.3Q1.1 17.9 1.9 14.5C6.3 3.3 7 6.7 6.8 15C8.3 10 12.3 3.5 12 10.2Q11 18 15 14"],n:[10,"M.7 7.3Q1.3 16.6 1.8 15C4.6 7 8.4 3.7 7.6 11Q6.2 17.4 10 14.1"],o:[10,"M6.5 7.2C.9 5.6-1.2 17.4 4 15.5C9 14.2 8.3 5.6 5.9 7.2Q4 11.6 10 10.4"],p:[10,"M.9 7.3L1 21M1 13Q6 3.9 8 8.1C10 11.5 5.5 16.5 2.7 15.1Q5.3 16 10 13.6"],q:[10,"M7.6 8C3.6 4.7-1.4 12.6 1.3 15.3Q4 17.6 7.7 8L7.2 21.3Q9 15.6 11 14"],r:[8,"M-.6 13C2 9.4 2.8 7.4 1.5 7C.9 8.4 2 14 2 15C2 9.6 4.7 5 7.2 8.1"],s:[8,"M-.1 12C5.7 8 6.4 6.4 4.9 6.7C2.4 8.3 10 12.6 4.5 15.4Q2 16.3 1 14.4L8 13.9"],t:[7,"M3 2Q-.8 20 7 14M-.3 8L6.4 7"],u:[10,"M1 7Q-.4 23 7.3 7.7Q6.6 18.8 10 13.7"],v:[9,"M.7 7Q1.3 12.7 3.2 15.5C6 12 8.6 6.3 6.4 7.1Q5 10.2 9 10"],w:[14,"M.7 7Q.8 23 6.4 8.3Q7.1 23 12.2 7.7Q11.1 10.7 14 10.2"],x:[10,"M.8 7.2L8.4 15.2M7.5 6.4L.8 15.1"],y:[10,"M1 7.3Q.2 22.4 7.6 7.1Q8.1 22.4-.6 22C-3 21 .5 17.4 10 13.5"],z:[8,"M1 8Q4 6.5 7 7.2L1 15.1Q6 12 8 14"],A:[14,"M-.5 16Q5 0 7 .2L12.2 15.4M.8 10.4L11.8 9.4"],B:[13,"M2.4 2L1 15.3M-1 4C5-2.5 18-.2 4.3 8C15.2 7.3 10.8 16.8 1.2 15.2"],C:[13,"M11.3 3.3C9-4 1 2.5 1 10.2C.6 17 7.6 16.5 12.2 12.6"],D:[14,"M2 1L1.4 15M-1 2C12-4.2 20.2 12.6.5 15.6"],E:[11,"M10 2.4C6-2 0 1.8 1.5 5.7Q3 8 8.4 7C-1.2 7.4-3.9 19 11 13.9"],F:[12,"M4 1L2 15.3M.2 2L11 .3M.4 8.6L9 7.8"],G:[15,"M12.6 3C8-6 .6 5.7 1 11C1.7 18 12 16 12.4 9.2L7.3 10.2M12.4 9.2L12.1 16"],H:[14,"M2 1L1 15M11 .2L10.5 15.5M.3 8.5L12.5 7.4"],I:[9,"M1 2Q5 0 9 .6M5 1.2L3.3 15M-.3 15.6L8.1 14.7"],J:[10,"M2 1L10 .3M7 .8Q7 20-2 14"],K:[13,"M2 .6L1.6 15M11 .4L1.4 10.2M4.4 7.5L12 15.3"],L:[11,"M-1 14C4.5 9.7 8.7.4 5.6.6S5 11.5 .1 15.2Q2.5 13.7 11 15.2"],M:[17,"M.6 15.2L3.3 .3L7.2 14L14 .5L14.8 15.6"],N:[15,"M1 15L1.7 .8L11.5 15L12.2 0"],O:[15,"M10 1C4-3-2 9 2 14C9 20 17 1 9 1Z"],P:[12,"M2.6 1.4L1.6 15M-.3 3C11-6.3 18 7 3 9"],Q:[15,"M10 1C4-3-2 9 2 14C9 20 17 1 9 1ZM6 11L14 17"],R:[13,"M2 .8L1 15M-.2 3C11-6 17 6.3 3.4 8L12 15.6"],S:[12,"M10.5 3.1C8-3.5-2 2.9 3 6.1C19.4 13 4 18.3 0 13.1"],T:[13,"M-.7 2Q8 .1 14 .8M7.8 1L5.6 15.5"],U:[14,"M2 .8Q-2 25 11 11.2L12 .5"],V:[14,"M0 .6L5 15L12.8 .2"],W:[19,"M0 .1L3.5 15L9.5 1L11 15.5L17 .3"],X:[12,"M1 1L11 15M11 0L.3 15"],Y:[12,"M0 1L5.5 8L11 0M5.5 8L4 15.6"],Z:[12,"M.1 2L11 .4L0 15L12 13.5"],"’":[4,"M1.5 2L.6 5"],".":[5,"M1.5 14.8l.2-.4"],",":[5,"M1.6 14.7Q2.5 15 0 18.3"],"?":[10,"M1 3C5-3 12 .2 6 6L4 8L3.9 10M4 14.5l.1.4"],"!":[5,"M2 .4L1 10.5M1.1 14.8l.2-.2"],"-":[10,"M.5 10L8.6 9.2"]," ":[6.4,""]};function bt(e,t,n,o,s,a){e.save();let f=0;for(const l of t)f+=(yt[l]?.[0]??6)+.75;e.translate(n,o);const d=s/16;e.scale(Math.min(a/f,d),d),e.transform(1,-.011,-.135,1,1.5,-16),e.lineCap=e.lineJoin="round";let r=0;for(const l of t){const[c,i]=yt[l]||yt[" "],u=r++*891.17+s*3.5;e.save(),e.translate(0,.31*Math.cos(u*1.85)+.28*Math.sin(r*.44)),e.scale(.995+.045*Math.sin(u),1+.041*Math.sin(u*5)),e.rotate(.025*Math.sin(u*.76)),e.lineWidth=1.08+.139*Math.sin(u*.92),e.stroke(new Path2D(i)),e.restore(),e.translate(c+.75,0)}e.restore()}const p1={Vesper:["I used to think I could draw","home with my eyes shut.","I got the light all wrong."],"The Hollow":["I heard the bells from here.","You still leave that little","gap after the first one."],Pelagos:["A little salt came through","with this one. I tasted it","to make sure."],Cinder:["I kept the glass you found","in the ashes. If you hold it","up, the river is still there."],Stillpoint:["All those years building it.","And the first thing I sent","was a knock on the window."],Sundial:["I set it for the two of us.","I never thought you would","get a picture of the clock."],"Deep space":["Somewhere between all those","stars, my little sister was","holding her breath."],"Moth 07":["Will you look at her.","Ma gave us the keys and we","could barely reach the pedals."],"Lantern whale":["When the youngest one sings","we hear the box turning","on the shelf."],"Silver shrimp":["Two notes came through.","I played the rest on the","rim of my cup."],"Paper fleet":["You found our boat!","That fold was an accident.","I can admit that now."],Redwing:["The tails are from my good","dress. I never told Ma.","I think she knew."],"The night parade":["I tied a bell to mine.","Did you hear it going by?","I made it out of a spoon."],"The eclipse":["We used to stand in that","little patch of dark to see","how bright the day was."],"Bell meadow":["I planted your seed in a","teacup. This morning the","cup began to ring."],"Reed warbler":["You could do the whistle","long before you could say","my name."],"Tea for two":["I felt the cup tip. The tea","went right down my sleeve.","Worth it."],"Quay Three":["We used to run the length","of the bank to beat the boat.","Ma let us win."],"Rain organ":["I was always too short","for that bench. You let me","stand on your boots."],"The rising river":["You know how Ma did it?","She played the last note","with her elbow."],"Ferry 03":["That is us on the back seat.","See the little hand pressed","against the glass?"],"Night orchard":["I tried to count the wings.","It took me all night to stop","and just look."],Aster:["Our old star. This is the","first time I have seen her","from here."],"The far spiral":["I was on the other end.","My finger was shaking so","hard I missed the switch."],"The unwritten sky":["You made a picture of a","place nobody has seen yet.","Can I come with you?"]};function N0(e,t){return(t&&p1[t.subject])??(e?["I had a very long speech","ready for this morning.","Then I saw you."]:["I told you the dark wrote back.","I never thought it would be","in your handwriting."])}function xt(e,t,n,o){e.beginPath();for(let s=0;s<8;s++){const a=s*Math.PI*.25,f=s%2===1?.24:1;e.lineTo(t+Math.cos(a)*f*o,n+Math.sin(a)*f*o)}e.fill()}function h1(e,t){const n=document.createElement("canvas");n.width=1536,n.height=1024;const o=n.getContext("2d");o.scale(1.5,1.5);const s=1024,a=n.height/1.5,f=dt(190),d=o.createRadialGradient(483,300,6,536,305,693);d.addColorStop(0,"#fff7de"),d.addColorStop(.77,"#f5dfb7"),d.addColorStop(1,"#c89457"),o.fillStyle=d,o.fillRect(0,0,s,a);for(let i=0;i<14390;i++)o.fillStyle="rgba(72,39,9,"+(.023+.072*f())+")",o.fillRect(s*f(),a*f(),.45+3*f(),.34+1.76*f());o.lineWidth=2,o.strokeStyle="#83553493",o.strokeRect(30,28,s-60,a-56),o.strokeStyle="#9a5b2c59",o.strokeRect(35,33,s-70,a-66),o.strokeStyle="rgba(57,92,113,.21)",o.lineWidth=1.5;for(let i=0;i<5;i++)o.beginPath(),o.moveTo(38,216+i*89),o.lineTo(s-39,216+i*89),o.stroke();o.fillStyle="#793e25",o.font='500 23px "IBM Plex Mono",monospace';const r=t?H0(t).toUpperCase():"LETH & TAVI    /    MERIDIAN HOUSE";o.fillText(r,74,92,674),o.strokeStyle="#16465a",bt(o,"Leth,",93,198,62,368);const l=N0(e,t);for(let i=0;i<l.length;i++)bt(o,l[i],115+i*3,289+i*89,57,810);bt(o,"Tavi",606,562,68,260),o.beginPath(),o.moveTo(545,569),o.bezierCurveTo(612,587,789,526,812,557),o.quadraticCurveTo(781,554,766,564),o.lineWidth=3.1,o.stroke(),o.save(),o.translate(869,122),o.rotate(-.18),o.strokeStyle=o.fillStyle="rgba(150,53,23,.69)",o.lineWidth=2.5;for(const i of[64,68,86])o.beginPath(),o.arc(0,0,i,0,Math.PI*2),o.stroke();for(let i=0;i<17;i++)o.rotate(Math.PI*2/17),o.fillRect(-1,72,2,8);o.beginPath(),o.ellipse(0,0,36,36,0,0,Math.PI*2),o.ellipse(0,0,62,13,-.3,0,Math.PI*2),o.stroke(),xt(o,-26,-25,21),xt(o,29,9,12),xt(o,9,-22,9);for(let i=0;i<3;i++){const u=-25+i*16;o.beginPath(),o.moveTo(-201,u-8),o.bezierCurveTo(-145,u-41,-112,u+16,-55,u-9),o.stroke()}o.restore();const c=new ve(n);return c.colorSpace=$e,c.anisotropy=4,c}const Ie=14787930,Se=10774066,Q0=5452842,jt=16176277,Wt=1326661,m1=1861731,V0=2497820;function G0(e,t,n){const o=e.finish(t,n,new ce({vertexColors:!0,roughness:.35,metalness:.405}));return o.receiveShadow=!0,o.castShadow=!0,o}function we(e,t,n,o,s,a,f){for(const d of[-1,1])e.box(f,[0,d*n,s],[2*t+o,o,a],Math.min(.0013,o*.18)),e.box(f,[d*t,0,s],[o,2*n-o,a],Math.min(.0013,o*.18))}function g1(){const e=new le,t=new Y;e.box(Q0,[0,0,0],[.352,.238,.022],.005),we(e,.17,.113,.012,0,.0226,V0);for(const n of[-1,1]){we(e,.171,.114,.006,n*.012,.004,Se),we(e,.162,.105,.014,n*.013,.004,Wt),we(e,.168,.111,.002,n*.015,.003,jt),we(e,.156,.099,.002,n*.015,.003,Ie),we(e,.1535,.0965,.003,n*.014,.003,Se);for(const o of[-1,1]){for(let s=0;s<2;s++){const a=(s?.162:.105)*o,f=s?.105:.162;for(let d=-5;d<=5;d++){const r=d*f/6,l=n*.016;e.box(d===0?m1:Se,s?[a,r,l]:[r,a,l],[.004,.004,.0019],3e-4,[0,0,Math.PI*.25])}}for(const s of[-1,1]){const a=o*.162,f=s*.105;e.disc(Ie,[a,f,n*.0152],.006,.0025,12),e.disc(Wt,[a,f,n*.0164],.0047,.0015,12),e.ball(jt,[a,f,n*.0176],[.003,.003,.0015])}}}for(const n of[-1,1]){e.rod(Ie,[n*.176,-.033,0],[n*.176,.033,0],.0035,12);for(const o of[-1,1])e.ball(Se,[n*.176,.025*o,0],[.004,.004,.004])}return G0(e,t,"Two sides of the same morning"),t}function v1(){const e=new le,t=new Y;e.box(Q0,[0,.006,0],[.324,.012,.074],.004),e.box(Se,[0,.013,0],[.311,.004,.064],.0016),e.box(V0,[0,.016,0],[.304,.004,.061],.0015),e.box(Se,[0,.018,0],[.29,.004,.048],.001);for(const n of[-1,1]){const o=.125*n;e.rod(Ie,[o,.018,-.02],[o,.066,-.028],.004),e.rod(Ie,[o,.018,.02],[o,.03,.02],.004),e.ball(jt,[o,.031,.02],[.005,.005,.005]),e.path(Ie,[[o,.024,-.021],[o+.006*n,.02,.013],[o,.028,.021]],.0025),e.box(Wt,[n*.151,.013,.008],[.011,.007,.058],.0012)}return G0(e,t,"Shoe of the hinged print"),t.rotation.y=-.34,t.position.set(.404,0,-.512),t}function y1(){const e=document.createElement("canvas");e.width=1280,e.height=816;const t=e.getContext("2d"),n=new ve(e);n.colorSpace=$e,n.anisotropy=4;function o(s){const a=e.width,f=e.height;if(t.fillStyle="#f1d9ae",t.fillRect(0,0,a,f),!s)return;const d=s.naturalWidth/s.naturalHeight,r=Math.min(1.9,Math.max(d,1.33)),l=Math.min((a-79)/r,f-76),c=l*r,i=l,u=(a-c)/2,p=(f-i)/2;t.save(),t.translate(u,p),t.lineWidth=5,t.strokeStyle="#77553c",t.strokeRect(-10,-10,c+20,i+20),t.lineWidth=2,t.strokeRect(-18,-18,c+36,i+36),t.save(),t.beginPath(),t.rect(0,0,c,i),t.clip();const m=Math.max(c/s.naturalWidth,i/s.naturalHeight),h=m*s.naturalWidth,x=m*s.naturalHeight;t.drawImage(s,(c-h)*.5,(i-x)*.42,h,x),t.restore();for(const M of[0,c])for(const y of[0,i])t.save(),t.translate(M,y),t.scale(M?-1:1,y?-1:1),t.fillStyle="#2c302c",t.beginPath(),t.moveTo(-14,-14),t.lineTo(64,-14),t.lineTo(-14,64),t.fill(),t.fillStyle="#c29155",t.fillRect(2,2,10,10),t.restore();t.restore(),n.needsUpdate=!0}return o(),{texture:n,print:o}}function l0(e){const t=new Image;return t.src=e,t.decode().then(()=>t)}function b1(e){return(t,n)=>{const o=new Y,s=g1(),a=v1();o.add(s,a),s.name="Inscription";const{texture:f,print:d}=y1();let r=!0;const l=(e?Y0(e.id):Promise.resolve(void 0)).then(b=>l0(b||Xt)).catch(()=>l0(Xt)).then(b=>{r&&d(b)}).catch(()=>{});o.userData.ready=l,o.name="The mounted plate";const c=(b,v)=>{const g=new ce({map:b,roughness:.76,metalness:.015,emissiveMap:b,emissive:16777215,emissiveIntensity:.46}),w=new q(new H(.304,.193),g);return w.position.z=v?-.01175:.01175,w.rotation.y=v?Math.PI:0,w.name=v?"Letter from the far side":"Our plate",s.add(w),g},i=c(f,!1),u=c(h1(n,e),!0),p=S(0,.139,0),m=a.position.clone().add(p),h=new Pe().setFromEuler(new x0(-.138,-.34,0,"YXZ")),x=S(0,1,0),M=new Pe,y=S();return{group:o,update(b){const v=b.inspect||0;i.emissiveIntensity=n?.32:.45,u.emissiveIntensity=n?.23:.58,i.emissiveIntensity+=.18*v},place(b,v){const g=b.inspect||0,w=b.turned||0;if(s.position.copy(m),s.quaternion.copy(h),!g)return;const k=Math.max(.242/.67,.354/(.81*v.aspect))*.5/Math.tan(v.fov*Math.PI/360);y.set(0,.012,-k).applyQuaternion(v.quaternion).add(v.position),s.position.lerp(y,g),s.position.y+=.08*Math.sin(Math.PI*g),s.quaternion.slerp(v.quaternion,g),s.rotateZ(.012*g),w&&s.quaternion.multiply(M.setFromAxisAngle(x,Math.PI*w))},dispose(){r=!1}}}}function x1(){return{uNoise:{value:h0().clone()},time:{value:0},age:{value:-1},glow:{value:0},lit:{value:0},pixels:{value:720}}}function w1(e,t){e.time.value=t.reduced?0:t.time,e.age.value=t.age,e.glow.value=t.glow,e.lit.value=t.lit}const me=-23,je=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,M1=`
${ut}
uniform float time,glow;
varying vec3 ray;
float bell(float v){return exp(-v*v);}
float field(vec2 x,float scale,float threshold) {
  vec2 p=x*scale;
  vec2 cell=floor(p);
  vec4 dust=textureLod(uNoise,(cell+.5)/256.,0.).rgba;
  vec2 delta=fract(p)-.24-.52*dust.xy;
  float bright=smoothstep(threshold,1.,dust.b);
  float width=mix(.018,.055,bright)+.335*length(fwidth(p));
  float spot=exp(-dot(delta,delta)/(width*width));
  float star=bright*.1*spot+.9*spot*bright*bright;
  return star*(.74+.46*dust.a+.17*sin(time*1.1+dust.a*53.));
}

// Streaks of cloud at different velocities, twisted about one of the
// blue planet's long-lived vortices. The light comes from below the limb.
vec3 gyres(vec3 axis,vec3 east,vec3 north,vec3 sun,vec3 N,float distanceToEdge) {
  float mu=dot(N,sun);
  vec2 p=vec2(dot(N,east),dot(N,north));
  vec2 storm=p-vec2(-.36,.148);
  storm*=vec2(1.,2.7);
  float d=length(storm),spin=exp(-d*3.65)*6.4+time*.047*exp(-d*6.);
  storm=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*storm;
  p=vec2(storm.x,storm.y/2.7)+vec2(-.36,.148);
  float eddy=fbm(p*6.+vec2(-.014*time,0.));
  float curve=p.y+.144*(eddy-.45)+.016*sin(p.x*16.+p.y*4.);
  vec2 bands=vec2(p.x*4.+.047*time,curve*38.);
  float silk=fbm(bands+eddy*3.57);
  float fine=n(bands*5.3);
  float white=smoothstep(.36,.86,silk+.28*(fine-.5)+.13*sin(curve*35.));
  vec3 ocean=mix(vec3(.021,.086,.19),vec3(.156,.498,.73),.35*eddy+.65*silk);
  ocean=mix(ocean,vec3(.9,1.07,1.06),white*.78+.16*smoothstep(.6,.88,eddy));
  float terminator=smoothstep(-.35,.26,mu);
  float rim=pow(max(0.,1.-abs(dot(axis,N))),2.78);
  vec3 col=ocean*(vec3(.24,.37,.59)+vec3(1.,.77,.59)*max(0.,mu))*mix(.26,.96,terminator);
  col+=vec3(.007,.024,.05)+vec3(.061,.141,.26)*rim;
  col+=vec3(1.31,.69,.28)*rim*terminator;
  col+=vec3(2.6,1.47,.66)*exp(-distanceToEdge*105.)*max(0.,mu);
  return col;
}

vec3 pelagos(vec3 sky,vec3 r) {
  vec3 axis=normalize(vec3(-.132,.186,-1.));
  vec3 east=normalize(cross(axis,vec3(-.292,.953,0.)));
  vec3 north=cross(east,axis);
  vec3 sun=normalize(vec3(-.87,-.21,-.255));
  float radius=.159;
  vec3 rayOffset=(r*dot(axis,r)-axis)/radius;
  float disc=length(rayOffset);
  float edge=1.-smoothstep(.995,1.003,disc);
  float z=sqrt(max(0.,1.-disc*disc));
  vec3 N=normalize(rayOffset-z*r);
  vec3 pole=normalize(-north+.112*axis);
  float ringD=dot(axis,pole)/max(.001,dot(r,pole));
  vec3 p=(ringD*r-axis)/radius;
  float ring=length(p);
  float w=max(.0001,fwidth(ring));
  vec3 planet=vec3(0.);
  float tint=.16+.84*smoothstep(-.5,.7,dot(N,sun));
  sky+=exp(-max(0.,disc-1.)*37.)*tint*vec3(.67,.44,.26);
  sky+=vec3(.023,.083,.15)*exp(-abs(disc-1.)*7.);
  if(disc<1.004) {
    planet=gyres(axis,east,north,sun,N,max(0.,1.-disc));
    float projection=-dot(N,pole)/dot(sun,pole);
    float shade=length(N+projection*sun);
    float shadow=step(.0,projection)*smoothstep(1.08,1.36,shade)*(1.-smoothstep(2.18,2.34,shade));
    planet*=1.-.36*shadow;
    sky=mix(sky,planet,edge);
  }
  float visible=ringD<dot(axis,r)-z*radius?1.:1.-edge;
  if(ring>1.097&&ring<2.55&&visible>.001) {
    float rim=smoothstep(1.13,1.36,ring)*(1.-smoothstep(2.34,2.46,ring));
    float gap=smoothstep(.026,.035+w,abs(ring-1.946));
    float braid=.5+.5*sin(ring*113.)*(1.-smoothstep(.014,.055,w));
    float groove=smoothstep(.002,.012+w,abs(ring-2.171));
    float fine=texture2D(uNoise,vec2(ring*.33,.357)).r;
    float shadow=step(dot(sun,p),0.)*(1.-smoothstep(.97,1.06,length(p-dot(sun,p)*sun)));
    float dust=mix(.28,1.,smoothstep(1.31,1.63,ring))*mix(.74,1.,gap);
    vec3 ringColor=mix(vec3(.27,.47,.68),vec3(1.17,.79,.43),.28+.22*sin(14.*ring)+.33*braid);
    ringColor*=dust*(.34+.65*fine+.33*braid)*mix(.73,1.38,smoothstep(1.5,1.74,ring)*gap);
    ringColor*=1.-.72*shadow;
    ringColor+=vec3(.59,.23,.05)*bell((ring-2.342)/(.01+w));
    sky=mix(sky,ringColor*.67,visible*rim*gap*groove*(.34+.25*braid+.13*fine));
  }
  return sky;
}

void main(){
  vec3 r=normalize(ray);
  float h=r.y;
  vec2 p=vec2(atan(r.x,-r.z),asin(clamp(h,-.999,.999)));
  vec3 sky=vec3(.0028,.0095,.025)+vec3(.009,.035,.085)*exp(-max(.0,h)*4.5);
  float dying=bell((p.x+.043)*2.45);
  if(h>-.023) {
    vec2 q=mat2(.92,-.392,.392,.92)*p;
    vec2 fog=vec2(fbm(q*9.),fbm(q*13.+7.37));
    float gas=fbm(q*vec2(21.,32.)+fog*3.8);
    float lane=bell((q.y-.498+(gas-.5)*.27)*7.4);
    float wisp=fbm(q*132.+fog*14.);
    float filaments=pow(max(0.,gas*.66+wisp*.53-.342),2.);
    vec3 dust=mix(vec3(.015,.167,.28),vec3(.61,.237,.076),smoothstep(.55,.84,fog.x));
    sky+=dust*(lane+.14)*filaments*(1.73+.31*glow);
    float stars=field(p,242.,.923)*.21+field(p+9.94,101.,.957)*.65+field(p+12.,36.,.979)*1.93;
    sky+=stars*(.23+lane*1.37)*vec3(.77,.89,1.)*smoothstep(.061,.187,h);
    sky=pelagos(sky,r);
    vec2 crescent=(p-vec2(-.434,.264))/.014;
    float bright=1.-smoothstep(.75,.96,length(crescent-vec2(.29,.075)));
    sky=mix(sky,vec3(.012,.036,.069)+bright*vec3(1.3,.59,.24),1.-smoothstep(.83,1.,length(crescent)));
  }
  float thin=exp(-max(-.025,h)*19.);
  sky*=1.-.77*min(thin,1.);
  sky+=vec3(.073,.113,.226)*thin+vec3(.91,.263,.062)*thin*(.078+.97*dying);
  sky+=vec3(.49,.176,.071)*bell((h-.034)*17.)*(.06+.29*dying);
  sky+=vec3(1.,.463,.139)*exp(-length((p-vec2(-.043,-.006))*vec2(5.,17.))*2.8);
  // The last sun threads the shelves of cloud before the storm clears.
  if(h<.365) {
    vec2 cloud=p*vec2(4.4,24.)+vec2(.014*time,0.);
    float broad=fbm(cloud);
    float border=fbm(cloud*3.5+broad*2.4);
    float thickness=broad*.7+border*.39-.6*max(.0,h);
    float tuft=smoothstep(.42,.64,thickness)*smoothstep(-.023,.041,h);
    float gold=exp(-abs(.483-thickness)*19.)*(.4+.64*border);
    vec3 shadow=mix(vec3(.034,.075,.14),vec3(.204,.122,.171),dying);
    vec3 cloudColor=shadow*(.73+.51*border)+vec3(.94,.37,.115)*(.17+.83*dying)*gold*exp(-max(.0,h)*9.);
    sky=mix(sky,cloudColor,tuft*(1.-smoothstep(.211,.36,h)));
    sky+=vec3(.86,.33,.11)*gold*bell((h-.039)*21.)*(.23+.77*dying);
  }
  sky+=glow*vec3(.12,.085,.031)*bell((h+.01)*11.)*(.13+.87*dying);
  gl_FragColor=vec4(sky,1.);
  ${je}
}
`,k1=`
${ut}
uniform float time,glow;
varying vec3 ray;
void main(){
  vec3 r=normalize(ray);
  float shore=clamp(-r.y*3.43,.0,1.);
  vec2 p=ray.xz;
  float tide=fbm(p*vec2(.027,.142)+vec2(.04*time,-.19*time));
  float crests=n(p*vec2(.42,1.64)+vec2(.08*time,1.49*time)+tide*3.);
  float ripples=n(p*vec2(.33,1.84)+vec2(.12*time,-.73*time));
  float swell=crests*.35+ripples*.35+tide*.3;
  float column=r.x+.086+.21*(tide-.5)+.164*(ripples-.5);
  float path=exp(-abs(column)*12.63);
  float sun=exp(-abs(column)*48.);
  float glints=smoothstep(.63,.78,swell+.047*path)*(.17+.71*crests);
  float haze=1.-smoothstep(.02,.118,-r.y);
  vec3 ocean=mix(vec3(.012,.056,.081),vec3(.109,.217,.324),tide*(1.-shore*.58));
  ocean+=vec3(.126,.062,.071)*haze;
  ocean*=.55+.91*swell;
  ocean+=vec3(1.,.47,.228)*(path*(.23+.87*glints)+sun*(.39+glints*4.29)+.165*glints)*(.36+.8*haze+.34*glow);
  ocean+=vec3(.27,.15,.13)*path*haze;
  vec2 curl=r.xy*vec2(24.,311.)+vec2(.08*time,1.24*time);
  float crest=n(curl+7.8*vec2(tide,swell));
  float fleck=smoothstep(.64,.91,crest)*(.22+.81*ripples);
  ocean+=vec3(2.16,.931,.312)*(.043+.69*path+sun*.97)*fleck;
  gl_FragColor=vec4(ocean,1.);
  ${je}
}
`;function S1(e,t){const n=`varying vec3 ray;
    void main(){
      ray=position-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,o=new q(new no(1750,1750,1750),new U({side:M0,uniforms:t,vertexShader:n,fragmentShader:M1,depthWrite:!1}));o.name="Pelagos over Meridian",o.renderOrder=10;const s=new q(new H(1710,815).rotateX(-Math.PI/2).translate(0,me,-402),new U({vertexShader:n,fragmentShader:k1,uniforms:t}));s.name="Bay of the evening watch",s.renderOrder=8,e.add(o,s)}class z1{points=[];power=[];random=new _e(271497);at([t,n,o],s,a,f,d=!1){this.points.push(t,n,o),this.power.push(d?-s:s,a,f,this.random.azimuth())}finish(t,n){const o=new gt;o.setAttribute("position",new Le(this.points,3)),o.setAttribute("watt",new Le(this.power,4));const s=new Nt(o,new U({transparent:!0,depthWrite:!1,blending:k0,uniforms:n,vertexShader:`
        attribute vec4 watt;
        uniform float pixels,age,time;
        varying vec3 brightness;
        void main(){
          vec3 p=position;
          float mirrored=step(watt.x,0.);
          if(mirrored>.5) {
            float waterline=(cameraPosition.y+23.)/(cameraPosition.y-p.y);
            p=mix(cameraPosition,p,waterline);
          }
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          float size=abs(watt.x)*pixels*projectionMatrix[1].y/gl_Position.w;
          float delay=watt.z;
          float response=smoothstep(delay-.2,delay+.34,age);
          float spark=exp(-abs(age-delay-.23)*3.84);
          float steady=delay<0.?1.:response;
          gl_PointSize=clamp(size*(1.+.42*spark),3.,189.);
          brightness=vec3(steady*(1.+1.87*spark)*watt.y*(.93+.07*sin(time*1.53+watt.w)),watt.w,mirrored);
          gl_Position.z-=.025/max(1.,gl_Position.w);
        }
      `,fragmentShader:`
        varying vec3 brightness;
        uniform float time;
        void main(){
          vec2 p=2.*(gl_PointCoord-.5);
          if(brightness.z>.5){
            p.x+=.055*sin(17.*p.y+time*3.31);
            float caustic=.5+.5*sin(34.*p.y+time*4.37+brightness.y);
            gl_FragColor=vec4(1.,.481,.174,brightness.x*caustic*exp(-abs(p.x)*9.33-abs(p.y)*3.1));
            return;
          }
          float d=length(p);
          float core=exp(-d*d*177.)*4.;
          float halo=.73*exp(-d*8.61)+.13*pow(max(0.,1.-d),3.);
          float streak=exp(-abs(p.x)*5.-abs(p.y)*63.)*.36;
          vec3 amber=mix(vec3(1.,.29,.066),vec3(1.,.69,.254),.46+.36*cos(brightness.y));
          gl_FragColor=vec4(amber,brightness.x*(core+halo+streak));
        }
      `}));s.name="A lamp lit for every watch";const a=new Ge;s.onBeforeRender=f=>{n.pixels.value=f.getCurrentViewport(a).w},t.add(s)}}const K=S(14.53,-4.25,-57.3),We=e=>Math.exp(-e*e),T1=(e,t)=>Math.hypot(e-K.x,(t-K.z)*.94);function ze(e,t){const n=Ce(e*.127,t*.15,3.63),o=Ce(e*.57,t*.63,-1.74),s=T1(e,t),a=K.y-.12-1.14*Te(7.8,11.9,s)-26.4*Te(11.83,22.8,s+1.46*n+.51*o),f=3.4-.012*(e-49)**2-.019*(t+43)**2,d=-6.11-.056*(e-21.8)**2-.061*(t+23)**2,r=-10.4-.016*(e-42)**2-.0062*(t+58)**2,l=-6.32-.043*(e+34)**2-.039*(t+48)**2;return Math.max(-26,Math.max(a,f,d,r,l)+(2.74*n+1.14*o)*Te(7.1,13,s))}const q0=`
  vec3 blueAir(vec3 c,vec3 p){
    float d=length(p.xz);
    float near=1.-exp(-max(0.,d-27.)*.00192);
    float away=smoothstep(76.,643.,d);
    float shore=exp(-max(0.,p.y+23.)*.103)*smoothstep(51.,241.,d);
    float warm=exp(-abs(p.x/d+.041)*4.17);
    vec3 haze=mix(vec3(.013,.047,.115),vec3(.121,.129,.186),away);
    haze+=vec3(.57,.183,.066)*warm*(.21+away*.78+glow*.17);
    c=mix(c,haze,near);
    c+=vec3(.236,.157,.188)*shore*(.34+.88*warm);
    return c;
  }
`;function C1(e){return new U({uniforms:{...e,stone:{value:m0().clone()}},vertexColors:!0,side:te,vertexShader:`
      varying vec3 positionOnHill,albedo;
      void main(){
        vec4 p=vec4(position,1.);
        albedo=color;
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          albedo*=instanceColor;
        #endif
        positionOnHill=p.xyz;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }
    `,fragmentShader:`
      uniform float glow,lit;
      uniform sampler2D stone;
      varying vec3 positionOnHill,albedo;
      ${q0}
      void main(){
        vec3 p=positionOnHill;
        vec3 N=normalize(cross(dFdx(p),dFdy(p)));
        vec2 uv=p.xz+vec2(.267,.91)*p.y;
        vec4 s=texture2D(stone,uv*vec2(.139,.058));
        vec4 grain=texture2D(stone,uv*.37);
        float tint=.33+.98*s.r+.54*grain.g-.34*(1.-smoothstep(.018,.089,s.b));
        float light=max(0.,dot(N,normalize(vec3(-.76,.29,-.62))));
        float sky=max(0.,N.y);
        float grass=smoothstep(.57,.88,sky+.24*(s.g-.46));
        float d=length(p.xz);
        float snow=smoothstep(.028,.118,p.y/d+.042*(s.g-.5));
        vec3 surface=mix(albedo,vec3(.113,.106,.039),grass*(1.-smoothstep(59.,135.,d)));
        surface=mix(surface,vec3(.39,.42,.56),snow*sky);
        float wash=exp(-.24*abs(length(p.xz-vec2(14.53,-57.3))-7.));
        float warmth=exp(-abs(p.x/d+.06)*2.87);
        vec3 bounce=vec3(.029,.061,.102)*(.48+.48*sky);
        vec3 sun=vec3(.562,.241,.096)*(.6+.42*warmth)*pow(light,1.42);
        vec3 c=(surface*(vec3(.157,.288,.462)*(.18+.98*sky)+sun*1.39)+.19*bounce)*tint;
        c+=vec3(.064,.035,.028)*sun;
        vec4 cliff=texture2D(stone,vec2(uv.x*.028,p.y*.023));
        float fold=sin(p.y*4.1+uv.x*.67+s.r*3.1);
        float gravel=(1.-smoothstep(.017,.157,cliff.b))+.19*fold;
        c*=.71+.59*cliff.a-.24*gravel;
        c+=vec3(.054,.067,.082)*cliff.r*sky;
        c+=vec3(.363,.124,.022)*lit*wash*(.26+.49*sky)*tint;
        float valleyFog=exp(-max(0.,p.y+21.)*.071)*smoothstep(77.,337.,d);
        float banks=smoothstep(.41,.76,cliff.r*.7+grain.a*.15+s.r*.21);
        c=blueAir(c,p)+vec3(.172,.146,.177)*valleyFog*(.13+banks);
        gl_FragColor=vec4(c,1.);
        ${je}
      }
    `})}function P1(e,t,n){const o=[620,386,214,132][n],s=e+.067*t,a=Ce(s*16,t*1.64,2.33*n),f=Ce(e*39,t*3.66,6.71*n),d=Ce(e*131,t*7.07,-2.57*n),r=We((t+.15+.25*a+.13*f)*1.63),l=We((s+.382)*8)+.64*We((s+.63)*9),c=.69*We((s-.476)*6)+.83*We((s-.913)*6),i=Te(.029,.29+n*.075,Math.abs(e+.032-.022*n+.039*f)),u=(.041+.074*l+.055*c)*(.45+.55*i),p=o*(u*(.63+.52*Math.abs(a))+.021*f+.009*d),m=me+1.45+(p+21)*[1,.86,.62,.53][n]*(.045+.93*i),h=me-4.41+(m-me+4)*r+d*.86-4.74*(1-Te(.033,.17,Math.abs(e+.069))),x=o*(1-t*.29+a*.04);return S(x*Math.sin(e),h,-x*Math.cos(e))}function L1(e,t,n,o){const s=new _e(39),a=new Ut,f=new ge,d=[],r=S(),l=[151,223,280][o],c=[10,15,19][o];for(let y=0;y<4;y++){const b=a.p.length/3;for(let g=0;g<=c;g++){const w=(g/c-.5)*2.42;for(let k=0;k<=l;k++){const z=(k/l-.5)*2.46;r.copy(P1(z,w,y)),f.set([3490144,3229025,2573395,2045755][y]),f.multiplyScalar(.56+.39*s.unit()+Te(0,48,r.y)*.37);const T=a.vertex(r,f);k&&g&&a.quad(T-l-2,T-1,T,T-l-1)}}if(y<1)continue;const v=(g,w)=>{const k=(g/2.46+.5)*l,z=(w/2.42+.5)*c,T=Math.floor(k),C=Math.floor(z),L=k-T,_=z-C,P=b+C*(l+1)+T,I=P+1,j=P+l+1,E=j+1,R=L+_<=1?P:E,Q=S().fromArray(a.p,3*R),N=S().fromArray(a.p,3*I).sub(Q),V=S().fromArray(a.p,3*j).sub(Q);return Q.addScaledVector(N,R===P?L:1-_).addScaledVector(V,R===P?_:1-L)};for(let g=0;g<130*y;g++){const w=s.between(-.87,.87),k=s.between(-.06,.57);r.copy(v(w,k)),!(r.y<me+.05||y===1)&&d.push({root:r.clone().add(S(0,-.42,0)),height:s.between(1.57,4.48)})}for(let g=0;g<21;g++){const w=s.between(-.688,.688),k=s.between(3,14);for(let z=0;z<k;z++){const T=w+s.between(-.028,.028),C=s.between(.13,.59);if(r.copy(v(T,C)),r.y<me+.16||r.y>12)continue;const L=r.x,_=r.z,P=s.between(.79,2.32)*Math.abs(_)*.00641,I=4.44-y*.329+Math.abs(T-.167)*2.6+s.between(-.15,.37);n.at([L,r.y+.82,_],P,s.between(.56,1.42),I),r.y<me+10.2&&n.at([L,2*me-r.y-.82,_],P*1.26,.42,I,!0)}}}const i=[91,126,158][o],u=Math.ceil(i*.62);for(let y=0;y<=u;y++)for(let b=0;b<=i;b++){const v=-62+b/i*130,g=-85+y/u*77,w=ze(v,g),k=a.vertex(r.set(v,w,g),f.set(4539210).multiplyScalar(.61+.084*Math.max(-2,w+10)+s.unit()*.4));y&&b&&a.quad(k-i-2,k-1,k,k-i-1)}const p=C1(t),m=new q(a.geometry,p);m.name="The headlands below Meridian",e.add(m);const h=new Be,x=new Be,M=S();for(let y=0;y<147;y++){const b=s.between(-1.1,1.73),v=s.between(11.5,18.6),g=y%3===0,w=K.x-Math.cos(b)*v,k=K.z+Math.sin(b)*v,z=ze(w,k)+s.between(.54,2.45),T=g?s.between(1.6,3.6):s.between(4,11.3),C=s.between(.76,2.19);f.set(s.choose([4996418,3881026,4344151,6247497])),(g?x:h).put(r.set(w,z-T,k),at(s.azimuth(),s.between(-.084,.23),s.between(-.142,.24)),M.set(C,T,C*s.between(.68,1.43)),f)}return h.add(e,"The basalt organ",t0(157,!0),p,!1),x.add(e,"Broken capstones",t0(59),p,!1),d}function A1(e){const t=m0().clone(),n=f=>new U({vertexColors:!0,side:te,uniforms:{...e,kind:{value:f},paint:{value:t}},vertexShader:`
      varying vec3 site,N,albedo;
      void main(){
        site=position;
        N=mat3(modelMatrix)*normal;
        albedo=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 site,N,albedo;
      uniform float kind,time,age,lit,glow;
      uniform sampler2D paint;
      void main(){
        vec3 n=normalize(N);
        vec3 light=normalize(vec3(-.64,.27,-.72));
        float key=max(0.,dot(n,light));
        float fill=max(0.,n.y+.12);
        float rim=1.-clamp(dot(n,vec3(-.24,.0,.97)),0.,1.);
        float windows=smoothstep(1.47,2.14,age+.088*site.z);
        float lantern=smoothstep(1.27,1.86,age);
        vec2 p=vec2(site.x+.97*site.z,site.y);
        float ledge=1.-smoothstep(4.84,5.31,site.y);
        vec4 patina=texture2D(paint,.208*p);
        vec4 grain=texture2D(paint,p*vec2(.74,.183));
        float veil=.53+.55*patina.r+.45*grain.g;
        vec3 base=albedo*veil;
        float gutter=exp(-abs(site.y-5.)*1.16);
        float chimney=exp(-length((site-vec3(0.,12.58,0.))*vec3(.77,.5,.77)));
        if(kind>1.5) {
          float pane=1.-smoothstep(2.5,3.5,kind);
          float live=mix(lantern,windows,pane);
          vec3 glass=mix(vec3(.013,.021,.042),vec3(.069,.164,.225),patina.r)*pane;
          vec3 hot=mix(vec3(2.63,.741,.093),vec3(4.37,1.83,.73),.38*grain.r+.21*patina.g);
          float lightLevel=1.56-.55*pane;
          float cloth=smoothstep(1.35,2.3,site.y)*(1.-smoothstep(3.2,4.6,site.y));
          float shade=mix(1.,.36+.59*cloth,pane);
          base=mix(glass,hot*shade*veil*lightLevel,live);
        }else{
          float weather=1.-smoothstep(.039,.083,patina.b);
          base*=.88-.37*weather;
          base*=vec3(.25,.388,.615)*(.44+.74*fill)+vec3(1.48,.71,.277)*key;
          base+=vec3(.032,.088,.132)*rim*(.44+.46*grain.g);
          base+=vec3(1.08,.43,.102)*key*key*(.71*rim+.12*patina.a);
          base*=1.-gutter*.21;
          base+=vec3(.621,.156,.025)*windows*veil*(ledge*.16+gutter*.08);
          base+=vec3(1.7,.42,.067)*lantern*chimney;
          if(kind>.5){
            vec3 halfVector=normalize(light+vec3(-.25,.09,.968));
            float shine=pow(max(.0,dot(n,halfVector)),16.);
            base+=vec3(.86,.58,.29)*(shine*.94+.052)*grain.r;
            base+=albedo*vec3(.26,.188,.187)*(.63+.46*patina.r+.28*grain.r);
            float runs=smoothstep(.45,.73,grain.r+.23*patina.a);
            base*=.82+.33*runs;
          }
        }
        gl_FragColor=vec4(base+.013*vec3(.49,.77,1.),1.);
        ${je}
      }
    `}),o=n(0),s=n(1);return{cedar:o,iron:o,linen:o,contact:o,ink:o,stone:o,patina:s,gilt:s,pane:n(2),glow:n(4)}}function I1(e){const t=n=>[0,6.99+n*.481,-3.9-n*.877];e.cyl([0,2.79,-3.9],.91,5.58,Fe,"iron",12,0,.55),e.rod([-.97,6.94,-3.9],[.97,6.94,-3.9],.53,W,"gilt",12),e.rod(t(-3.22),t(9.73),.77,10511928,"gilt",24,.96),e.rod(t(1.14),t(2.52),.867,3432541,"patina",18,.89),e.rod(t(1.17),t(1.28),.91,F,"gilt",18),e.rod(t(7.16),t(7.28),1.026,F,"gilt",18);for(const[n,o,s]of[[-1,.86,.29],[.58,1.04,.32],[2.61,.962,.17],[6.42,1,.18],[8.63,1.09,.24],[9.31,1.167,.91],[9.84,1.21,.19]])e.rod(t(n-s*.5),t(n+s*.5),o,Fe,"iron",16),e.rod(t(n+s*.5),t(n+s*.5+.098),o+.05,F,"gilt",16);e.rod(t(9.96),t(10.061),.99,1656931,"iron",18),e.rod(t(10.061),t(10.07),.57,13010232,"glow",18);for(const n of[-1,1]){const o=n*1.06;e.beam([o,6.9,-3.9],[o,3.51,-3.88],.41,.46,Lt,"patina"),e.ring([o,6.94,-3.9],.87,.101,A,"gilt",[0,O,0],16)}}function R1(e){const t=D/24;for(let n=13;n<21;n++){const o=t*(n+.5),s=[7.09*Math.sin(o),0,-7.09*Math.cos(o)];e.with(s,-o,()=>{if(n>16){for(const a of[-.77,0,.77])e.box([a,2.75,-.067],[.088,3.23,.14],oe);for(const a of[1.63,3.47,4.17])e.box([0,a,-.063],[1.92,.073,.13],W,"gilt");e.ring([0,3.39,-.14],.733,.067,A,"gilt",0,12,Math.PI)}e.box([0,-.79,0],[2.13,1.59,.81],9599337,"stone"),e.box([0,.018,-.67],[2.174,.307,1.87],vt),e.box([0,1.08,-1.39],[2.24,.108,.14],A,"gilt");for(const a of[-.96,-.49,0,.49])e.box([a,.593,-1.39],[.082,1.02,.094],Fe,"iron");e.beam([-.8,-1.581,-.11],[-.8,.017,-1.44],.247,.213,W),e.box([-.97,2.43,-.108],[.22,5.1,.36],W,"iron"),e.box([-.97,4.197,-.117],[.41,.116,.48],F,"gilt"),e.box([-.97,.35,-.117],[.39,.67,.51],oe)})}e.ring([0,5,-5.24],4.91,.165,A,"gilt",0,30,Math.PI);for(const n of[-1,1])e.box([n*5.09,2.47,-5.14],[.62,4.96,.56],vt);for(let n=1;n<12;n++){const o=n*Math.PI/12,s=[];for(let a=0;a<=11;a++){const f=-Math.PI/4+a*(3*Math.PI/44);s.push([7.327*Math.cos(f)*Math.cos(o),5+7.327*Math.cos(f)*Math.sin(o),7.274*Math.sin(f)])}e.cord(s,.057,7954506,"iron",13)}for(let n=0;n<12;n++){const o=n*D/12;e.rod([1.48*Math.cos(o),12.01,1.48*Math.sin(o)],[1.48*Math.cos(o),13.16,1.48*Math.sin(o)],.067,Fe,"iron",6)}for(const n of[11.98,13.09])e.ring([0,n,0],1.56,.122,W,"gilt",[O,0,0],18);for(let n=13;n<21;n++){const o=(n+.5)*t;e.with([8.21*Math.sin(o),0,-8.21*Math.cos(o)],-o,()=>{e.box([0,5,.46],[2.261,.24,1.344],oe),e.box([0,5.075,-.177],[2.261,.112,.231],Lt,"patina");for(const s of[-.73,.23,.88])e.rod([s,5.12,0],[s,6.06,0],.066,W,"iron",5);n%2===0&&(e.cyl([.23,6.22,0],.135,.32,vt,"glow",6),e.cyl([.23,6.42,0],.171,.109,Fe,"iron",6,0,.041)),e.box([0,5.52,0],[2.23,.062,.094],W,"gilt"),e.box([0,.426,-.22],[2.19,.087,.107],W,"iron")})}e.with([8.21*Math.sin(3.5*t),0,-8.21*Math.cos(3.5*t)],-3.5*t,()=>{e.box([0,5,.46],[2.261,.24,1.344],oe),e.box([0,5.075,-.177],[2.261,.112,.231],Lt,"patina")}),e.rod([0,13.94,0],[0,17,0],.053,A,"gilt",6),e.ring([0,15.41,0],.787,.084,A,"gilt",[0,O,0],24),e.box([0,15.41,0],[.104,.12,2.846],A,"gilt"),e.cyl([0,16.91,0],.147,.232,A,"gilt",6),e.ring([0,11.77,0],2.69,.156,A,"gilt",[O,0,0],24)}function _1(e){const t=new H(1,1,16,3),n=new U({side:te,uniforms:e,vertexShader:`
      uniform float time;
      varying vec2 stitch;
      void main(){
        float t=uv.x;
        float fold=sin(t*10.-time*3.91);
        float w=.64+.22*fold;
        float notch=smoothstep(.54,.91,t)*(1.-abs(uv.y-.5)*2.);
        vec3 p=vec3(.33*fold*t,16.69+uv.y*.73-.54*t+.241*fold*t,4.19*t-.99*notch);
        stitch=vec2(w,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec2 stitch;
      uniform float lit;
      void main(){
        vec3 red=vec3(.65,.104,.043)+vec3(.63,.276,.044)*smoothstep(.81,.96,stitch.y);
        gl_FragColor=vec4(red*stitch.x*(.86+.48*lit),1.);
        ${je}
      }
    `}),o=new q(t,n);return o.name="The night pennant",o.frustumCulled=!1,o}function E1(e,t,n,o){const s=new qt(o,A1(t));I1(s),R1(s);const a=bo(s);a.name="Meridian after the last watch";for(const d of a.children){const r=d.geometry,l=r.index,c=r.attributes.position,i=[];for(let u=0;u<l.count;u+=3){const p=l.getX(u),m=l.getX(u+1),h=l.getX(u+2);c.getY(p)<1.6&&c.getY(m)<1.6&&c.getY(h)<1.6&&(c.getZ(p)+c.getZ(m)+c.getZ(h))/3<-7.22||i.push(p,m,h)}r.setIndex(i)}a.add(_1(t)),a.position.copy(K),a.rotation.y=1.873,e.add(a);const f=(d,r,l,c)=>{const i=a.localToWorld(new Tt(...d));n.at(i.toArray(),r,l,c)};f([-.99,12.67,-.73],4.6,1.11,1.68),f([-.1,11.87,-12.87],3.47,.99,1.92),f([-.034,16.92,.01],1.36,1.06,1.58);for(let d=17;d<=20;d++){const r=(d+.5)*D/24;f([7.32*Math.sin(r),2.92,-7.32*Math.cos(r)],3.15,.629,1.8+.053*(21-d))}for(let d=14;d<21;d+=2){const r=(d+.5)*D/24;f([8.31*Math.sin(r),6.22,-8.31*Math.cos(r)],1.51,.62,2.19+(20-d)*.05)}}function c0(e){const t=new _e(48331),n=128,o=e?256:128,s=new Uint8Array(n*o*4),a=(d,r,l,c,i,u)=>{const p=Math.max(1,Math.hypot(l,c)),m=l/p,h=c/p,x=i+p*.25;for(let M=Math.max(0,Math.floor(r+Math.min(0,c)-x));M<=Math.min(o-1,r+Math.max(0,c)+x);M++)for(let y=Math.max(0,Math.floor(d+Math.min(0,l)-x));y<=Math.min(n-1,d+Math.max(0,l)+x);y++){const b=((y-d)*m+(M-r)*h)/p-.5,v=(-(y-d)*h+(M-r)*m)/i;if(b*b*2.39+v*v>1)continue;const g=(M*n+y)*4,w=u*(.93+.17*b-.15*v);s[g]=Math.min(255,w*1.023),s[g+1]=Math.min(255,w*.941),s[g+2]=Math.min(255,w*.94),s[g+3]=255}};if(e){for(let d=0;d<o;d+=9)a(64,d,0,11,4-3.2*d/o,99);for(let d=0;d<79;d++){const r=d/78,l=d%2?1:-1,c=42+r*201+t.between(-4,4),i=l*t.between(34,59)*(1-r*.93),u=(-22+35*r+t.between(-15,17))*(1-r*.61);a(64,c,i,u,2.64,113);for(let p=0;p<14;p++){const m=p/14,h=t.between(-4,12)+m*6,x=(1-r*.74)*t.between(3.8,9),M=t.between(81,168)+m*36+r*17;a(64+i*m,c+u*m,l*x,h,t.between(1.61,3.33),M)}}}else{a(64,7,0,64,3.22,98);for(let d=0;d<14;d++){const r=t.between(-1.44,1.44),l=64+Math.sin(r)*t.between(24,41),c=53+Math.cos(r)*t.between(23,49);a(64,25,l-64,c-25,2,110);for(let i=0;i<33;i++){const u=t.azimuth(),p=Math.sqrt(t.unit())*21.3,m=l+Math.cos(u)*p,h=c+Math.sin(u)*p,x=u*1.37+.29;a(m,h,7.83*Math.cos(x),9.34*Math.sin(x),t.between(1.87,4.81),t.between(93,196)+.46*(h-37))}}}const f=new ao(s,n,o);return f.magFilter=S0,f.minFilter=so,f.generateMipmaps=!0,f.needsUpdate=!0,f}function f0(e){const t=new Ut,n=new _e(359),o=new ge,s=e?4:2,a=e?4:2;for(let f=0;f<s;f++){const d=f*Math.PI/s,r=.307*n.between(.72,1.14),l=n.between(-.035,.081);for(let c=0;c<=a;c++){const i=c/a;for(let u=0;u<=1;u++){const p=r*(u*2-1)*(1-.87*i*i),m=S(p*Math.cos(d)+.057*i*i,i+l*(1-i)+.022*u*(1-i),-p*Math.sin(d)),h=.53+.61*i+.16*u,x=t.vertex(m,o.setRGB(h*.91,h,h*.94),u,i);c&&u&&t.quad(x-3,x-2,x,x-1)}}}return t.geometry}const re=new ge,ot=S(),wt=S(),j1=S();function Mt(e,t){return new U({vertexColors:!0,side:te,uniforms:t?{...e,spray:{value:t}}:e,defines:t?{NEEDLES:1}:{},vertexShader:`
      uniform float time;
      varying vec3 plant,world;
      varying vec2 art;
      void main(){
        vec4 p=vec4(position,1.);
        plant=color;
        art=uv;
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          plant*=instanceColor;
          float breeze=sin(.47*p.x+.18*p.z-1.74*time);
          float sway=sin(.36*p.y-.1*p.x-time*2.43);
          p.x+=(breeze*.042+sway*.024)*uv.y;
          p.y+=sway*.036*uv.y;
        #endif
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,fragmentShader:`
      varying vec3 plant,world;
      varying vec2 art;
      uniform float lit,glow,age;
      #ifdef NEEDLES
      uniform sampler2D spray;
      #endif
      ${q0}
      void main(){
        vec3 c=plant;
        #ifdef NEEDLES
          vec4 leaf=texture2D(spray,art);
          if(leaf.a<.375)discard;
          c*=leaf.rgb/max(.63,leaf.a)*1.47;
        #endif
        float sun=smoothstep(.27,1.08,art.y);
        float wake=exp(-abs(world.x-14.)*.063)*exp(-abs(world.z+57.)*.047);
        float near=1.-smoothstep(57.,130.,length(world.xz));
        c*=vec3(.29,.399,.68)+vec3(.61,.309,.048)*sun*near;
        c+=vec3(.004,.009,.014);
        c+=vec3(.48,.19,.043)*lit*wake*(.053+.27*sun);
        c+=vec3(.062,.028,.012)*glow*sun*.28;
        if(art.x>2.)c+=vec3(.211,.081,.016)*smoothstep(art.x-.14,art.x+.26,age)*art.y;
        gl_FragColor=vec4(blueAir(c,world),1.);
        ${je}
      }
    `})}function W1(e,t){const n=new _e(3972),o=[S(11.94,-4.34,-49.06),S(9.4,-5.39,-43.58),S(7.29,-6.72,-41.36),S(4.78,-7.95,-42.38),S(2.58,-9.07,-43.91),S(.98,-10.37,-45.27),S(-.63,-11.27,-47.93),S(-.74,-12.43,-53)],s=new mt(o),a=48,f=[],d=new ge(11302232),r=new ge(5715760);for(let l=0;l<=a;l++){const c=l/a,i=2.36+1.41*c,u=s.getPoint(c),p=s.getTangent(c);p.y=0,p.normalize();const m=S(p.z,0,-p.x),h=l%6===0,x=u.clone().addScaledVector(m,.69),M=u.clone().addScaledVector(m,-.69),y=re.setScalar(n.between(.51,.94));y.g*=.42,y.b*=.21;const b=(I,j,E)=>{const R=I.clone().addScaledVector(p,j);return R.y-=E===0?.246:0,e.vertex(R,y.clone().multiplyScalar(.36+.64*E),i,E)},v=b(x,-.37,.68),g=b(x,.36,1),w=b(M,.36,1),k=b(M,-.37,.68),z=b(x,.36,0),T=b(M,.36,0);if(e.quad(v,g,w,k),e.quad(g,z,T,w),e.quad(v,b(x,-.37,0),z,g),l%3)continue;const C=x.clone();C.y+=h?1.39:.87;const L=x.clone();L.y-=.43,e.tube([L,C],[.096,.072],4,r,n);const _=M.clone().add(S(1.3,-2.68,-5));e.tube([L,_],[.144,.19],4,r,n);const P=x.clone();P.y+=.76,f.push(P),h&&l>0&&l<a&&(e.tube([C,C.clone().add(S(0,.214,0))],[.173,.148],5,d,n),t.at(C.clone().add(S(0,.142,.145)).toArray(),1.29,.96,i))}e.tube(f,f.map(()=>.059),4,d,n)}function D1(e,t,n,o,s){const a=new Ut,f=new Be,d=new Be,r=new Be,l=new _e(6077),c=[2310720,1192506,1849398,1780019,1061687],i=[13332772,14259251,12082218,15174197,8470579],u=[9272374,5994799,5461554,9864253],p=(b,v,g,w)=>{const k=ze(b,v);k<-20||r.put(ot.set(b,k-.34,v),at(l.azimuth(),0,l.between(-.077,.076)),wt.set(w,g,w),re.set(l.choose(c)).multiplyScalar(l.between(.55,1.21)))};for(const b of s){const v=b.height;d.put(b.root,at(l.azimuth()),wt.set(v*.782,v,v*.782),re.set(l.choose(c)).multiplyScalar(l.between(.35,.79)))}for(let b=0;b<415;b++){const v=l.unit()<.62?l.between(18,50):l.between(-43,-13),g=l.between(-67,-26),w=l.between(1.03,5.89);v>0&&v<22&&g<-42&&g>-66||Math.abs(v/g)>.88||p(v,g,w,w*l.between(.41,1.06))}for(let b=0;b<78;b++){const v=l.between(-72,-39),g=l.between(-4,8);if(Math.abs(v-K.z)<8&&g>4.2)continue;const w=l.between(1.43,4.34);p(g,v,w,w*l.between(.49,.81))}for(const[b,v,g,w]of[[23.5,-57,10.4,6],[25.1,-58.1,7.82,4.64],[25.35,-51.4,8.91,5.36],[30.5,-56.3,12.7,6.84],[6.48,-69.3,7.43,4.13],[-26.1,-47.7,8.74,4.2],[-24.6,-47.93,7.9,3.66],[-23.6,-43,5.2,2.89],[-19.8,-50,7.79,3.4],[-35,-52,12.54,7.91]])p(b,v,g,w);function m(b,v,g,w,k=.88){for(let z=0;z<g*(t===0?1.32:1.81);z++){const T=l.azimuth(),C=v*l.between(.179,.491),L=v*Math.sqrt(l.unit())*.96;ot.copy(b).add(j1.set(Math.sin(T)*L,v*l.between(-.33,.41),Math.cos(T)*L));const _=.49+.29*Math.sin(T+2.9)+.69*(ot.y-b.y)/v+l.between(-.19,.39);re.set(l.choose(w)).multiplyScalar(Math.max(.076,_)*k),f.put(ot,at(T,l.between(-.13,1.94),l.between(-1.09,.73)),wt.set(C*1.72,C*1.64,C*1.13),re)}}function h(b,v,g,w,k){const z=S(b,ze(b,v)-.33,v),T=6437419,C=[z.clone(),z.clone().add(S(-.134*w,g*.29,0)),z.clone().add(S(.23*w,g*.67,.29)),z.clone().add(S(w,g*.94,-.15))];a.tube(C,[.039,.032,.021,.008].map(L=>L*g),6,re.set(T),l),m(C[3],g*.182,26,k,1.47);for(let L=0;L<11;L++){const _=L/11,P=L*2.39+.32,I=.36+.49*_,j=C[I<.67?1:2].clone().lerp(C[I<.67?2:3],I<.67?(I-.29)/.38:(I-.67)/.27),E=g*l.between(.181,.34)*(1-.39*_),R=j.clone().add(S(Math.cos(P)*E+w*.43,.043*g,Math.sin(P)*E)),Q=j.clone().lerp(R,.68).add(S(0,-.049*g,0)),N=R.clone().add(S(.071*w,.094*g,0));a.tube([j,Q,R,N],[.013,.01,.008,.003].map(X=>g*X),4,re.set(T),l);const V=g*l.between(.114,.187),de=R.clone().add(S(-.64*V,V*.26,V*.6));a.tube([Q,de],[.008*g,.004*g],3,re.set(T),l),m(N,V,t?17:13,k,.75+.53*_),m(de,V*.59,t?7:5,k,.49+.59*_)}}h(2.24,-52.49,5.19,-1.88,u),h(4.74,-48.61,5.62,-1.44,i),h(22.9,-50.02,6.5,1.58,i),h(-27.87,-44.61,11.46,3.69,i),h(-18.3,-47.81,6.73,1.5,u),h(28.45,-43.35,12.57,-3.36,c),h(19.63,-31.54,8.3,-2.66,i);const x=S();for(let b=0;b<153;b++){const v=l.between(-1.61,1.91),g=l.between(8.7,18.1),w=K.x-Math.cos(v)*g,k=K.z+Math.sin(v)*g,z=l.between(.46,1.46),T=ze(w,k);if(T<-18)continue;x.set(w,T+.49*z,k);const C=Ce(w*.17,k*.24,-1.19);m(x,z,9,C>.23?i:u,.63)}for(let b=0;b<26;b++){const v=b/25,g=K.x-10.77*Math.sin(.34+v*3.7),w=K.z+9.91*Math.cos(.34+v*3.7),k=ze(g,w),z=l.between(.89,1.47);a.tube([S(g,k-.57,w),S(g,k+z,w)],[.119,.073],4,re.set(4797491),l),o.at([g,k+z,w],l.between(.86,1.44),1.22,2.29+1.19*v)}W1(a,o);const M=new q(a.geometry,Mt(n));M.name="Wind-shaped cedar and willow",e.add(M);const y=Mt(n,c0(!0));d.add(e,"The dark treeline",f0(!1),y,!1),r.add(e,"Fir and larch",f0(!0),y,!1),f.add(e,"Autumn copper",Mo(0,!0),Mt(n,c0(!1)),!1)}const F1=e=>{const t=new pt,n=x1(),o=new z1,s=new Y;t.add(s),S1(t,n);const a=L1(s,n,o,e);return E1(t,n,o,e),D1(s,e,n,o,a),o.finish(t,n),{scene:t,update(f){w1(n,f)}}},ue=fe.smoothstep,{sin:se,cos:d0,PI:u0}=Math;function B1(e,t){const{lens:n,material:o,life:s,time:a}=ko(t,!0),f=S(-.05752246,.2522826,-.079),d=S(.196,.094,-.108),r=S(.012,.339,.06);n.name="The world between the cups",e.add(n);const l=new ht(new z0(1,12,8),new ce({color:13732679,roughness:.09,metalness:.39,emissive:6501401}),11);l.instanceMatrix.setUsage(io),l.frustumCulled=!1,e.add(l);const c=new T0;return i=>{const u=i.age-ne;if(n.visible=l.visible=u>=0&&u<5.77,!n.visible)return;a.value=i.reduced?0:u;const p=ue(u,-.158,1.69),m=ue(u,3.41,5.71),h=p*(1-ue(u,3.79,5.51)),x=i.reduced?0:h;n.position.copy(f).lerp(r,p).lerp(d,m),n.position.y+=.041*se(p*u0)+.069*se(m*u0)+x*.007*se(2.72*u),n.position.x+=.009*x*se(2.14*u),n.position.z+=.012*x*se(1.51*u),n.scale.setScalar(.005*(1-ue(u,5.53,5.71))+.059*h),o.uniforms.swell.value=i.reduced?0:(.008+.068*Math.exp(-1.81*u))*se(13.3*u),s.value=ue(u,.27,1.45)*(1-ue(u,3.97,5.13));for(let M=0;M<l.count;M++){const y=(M+.5)/l.count,b=2.399963*M+(i.reduced?0:u*(.43+.38*y)),v=ue(u,.075*y,.98+y*.54)*(1-ue(u,4.24-.7*y,5.56-.92*y)),g=v*(.079+.052*y);c.position.copy(n.position),c.position.x+=g*d0(b),c.position.y+=g*(se(b)*.47+d0(b)*.23)+.017*v*se(b*2.3),c.position.z+=g*se(b)*.73,c.scale.setScalar(1e-5+v*(.0014+.0038*y*y)),c.updateMatrix(),l.setMatrixAt(M,c.matrix)}l.instanceMatrix.needsUpdate=!0}}function $0(e,t,n=!1){const o=dt(n?442:89),s=n?[1850,3170,5280][e]:[210,370,606][e],a=new Float32Array(s*3);for(let c=0;c<a.length;c++)a[c]=o();const f=new gt;f.setAttribute("position",new w0(a,3));const d={exposure:{value:0},seconds:{value:0},lit:{value:0},height:{value:1},motion:{value:1}},r=new Nt(f,new U({uniforms:d,defines:{...n?{VAULT:1}:{},...t?{SISTERS:1}:{}},transparent:!0,depthTest:!0,depthWrite:!1,blending:k0,vertexShader:`
      uniform float seconds, exposure, lit, height, motion;
      varying vec4 light;
      varying float focus;
      void main(){
        vec3 k=position;
        vec3 p;
        float t=seconds;
        float size;
        float elapsed=exposure;
        #ifdef VAULT
          // The same inclined spiral as the one behind the star. The
          // returning dust takes up its shape one orbit at a time.
          float spin=step(.38,k.y);
          float tail=fract(k.x*12.);
          float s=fract(k.x*71.3+k.y*285.4+k.z*499.17);
          float born=2.52+.81*k.y+2.21*tail;
          float age=elapsed-born;
          float elapsedLight=max(age,0.);
          float y=mix(.048+.26*k.z,-.08+(.074+.068*k.z)*elapsedLight,motion);
          float x=(k.x-.5)*1.64+.101*sin(1.33*elapsedLight+k.x*19.)+.053*s;
          float r=101.+55.*s;
          float dr=pow(k.z,1.14)*.173;
          float angle=3.141592*step(.693,k.y)+2.53*log(.024+dr)+.072*t+(k.x-.5)*(.58+.57*tail);
          vec2 spiral=dr*vec2(cos(angle),.54*sin(angle));
          float cold=smoothstep(.01,.11,dr);
          spiral=mat2(.956,.295,-.295,.956)*spiral;
          spiral+=vec2(-.477,.21)+.01*vec2(s-.5,tail-.5);
          float turn=mix(1.,smoothstep(2.1,3.21+tail*.48,elapsedLight),motion)*spin;
          vec2 pos=mix(vec2(x,y),spiral,turn);
          pos.y+=.12*motion*sin(3.14159*turn);
          p=vec3(pos,-1.)*r;
          float reveal=smoothstep(0.,.74,age);
          float fading=1.-smoothstep(2.44,5.01,age);
          float hot=pow(s,4.);
          vec3 tint=mix(vec3(.69,.86,1.34),vec3(1.49,.92,.32),smoothstep(.16,.67,tail));
          tint=mix(tint,mix(vec3(1.68,.99,.47),vec3(.45,.85,1.62),cold),turn*.92);
          float brightness=mix(fading*(.16+.66*hot),(.061+.14*hot)*(.54+.55*cold),turn);
          light=vec4(tint,reveal*brightness*(.8+.2*sin(s*6.283+t*2.)));
          size=mix(4.+hot*6.,3.2+hot*4.1,turn);
          focus=mix(84.,41.,turn);
        #else
          float seed=k.x*230.12;
          float z=mix(-.78,.32,k.y);
          p=vec3((k.x-.5)*2.48,fract(k.z+t*(.009+.007*k.y))*.94,z);
          p.x+=.04*sin(t*.36+k.z*22.);
          p.y+=.012*sin(t*.47+seed);
          float glow=exp(-length(p-vec3(-.42,.162,-.38))*2.51);
          #ifdef SISTERS
            float beam=exp(-abs(dot(p,vec3(.54,.72,.34))-.06)*10.);
            light=vec4(1.3,.92,.55,(.062+.38*beam)*(.65+.35*k.z));
          #else
            light=vec4(mix(vec3(.63,.95,1.3),vec3(2.3,1.35,.54),lit*.86),(.032+.51*glow*lit)*(.65+.35*k.z));
          #endif
          float nearBlur=1.-smoothstep(.16,.63,-z+.37);
          size=5.+nearBlur*12.+1.8*sin(t*.38+seed);
          focus=24.-14.*nearBlur;
          #ifndef SISTERS
            if(k.y<.145){
              float age=(elapsed-1.16-k.x*.106);
              float rise=max(0.,age);
              p=vec3(-.42,.135,-.38);
              p+=vec3(sin(seed),k.z*6.19+2.1,cos(seed))*rise*.039;
              p.y-=.265*rise*rise;
              float flare=smoothstep(-.006,.005,age)*(1.-smoothstep(.14,.45,age));
              light=vec4(2.,.99,.29,flare*(.37+.57*k.z)*motion);
              focus=55.;
              size=5.+7.*k.x;
            }
          #endif
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(size*height/765.,2.5,26.);
      }`,fragmentShader:`
      varying vec4 light;
      varying float focus;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float r=dot(uv,uv);
        float falloff=(.89*exp(-focus*r)+.19*exp(-14.*r))*(1.-smoothstep(.17,.25,r));
        gl_FragColor=vec4(light.rgb,light.a*falloff);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),l=new Ge;return r.name=n?"Distant lamps":"Motes in the light",r.frustumCulled=!1,r.renderOrder=32,r.onBeforeRender=c=>{d.height.value=c.getCurrentViewport(l).w},{dust:r,update(c){d.seconds.value=c.reduced?0:c.time,d.exposure.value=c.age,d.lit.value=c.lit,d.motion.value=c.reduced?0:1,r.visible=!n||c.age>2.5}}}const N1=(e,t)=>{const n=new Y,o=$0(e,t);n.add(o.dust);const s=t?B1(n,e):null;return{group:n,update(a){o.update(a),s?.(a)}}};function Q1(e,t){const n=$0(t,!1,!0);return e.add(n.dust),n.update}const Yt=S(-.091,.111,-1).normalize(),V1=`
varying vec3 site;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  site=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}
`,G1=`
varying vec3 site;
uniform vec3 sun;
uniform float time,blush;
${ut}

// The familiar ringed moon is still overhead. The sun has moved around to
// its left. Compose the far ring before the moon and the near ring after it.
vec3 sisters(vec3 sky,vec3 d,vec3 center,float radius,vec3 tint,bool rings){
  vec3 right=normalize(cross(center,vec3(0.,1.,0.)));
  vec3 up=cross(right,center);
  vec2 q=vec2(dot(d,right),dot(d,up))/radius;
  float r=length(q);
  if(dot(d,center)<.1 || r>2.5)return sky;
  vec2 axis=mat2(.94,-.341,.341,.94)*q;
  float u=length(axis*vec2(1.,4.09));
  float density=0.;
  if(rings){
    float grooves=.37+.24*sin(u*71.)+.16*sin(u*138.);
    density=smoothstep(1.18,1.34,u)*(1.-smoothstep(1.79,2.,u))*grooves;
    density+=.41*exp(-abs(u-2.08)*83.)+.56*exp(-abs(u-1.67)*114.);
    density*=1.-.85*exp(-abs(u-1.56)*95.);
  }
  float mask=1.-smoothstep(.986,1.008,r);
  if(mask>0.){
    vec3 normal=vec3(q,sqrt(max(.0,1.-r*r)));
    float stone=fbm(q*2.31+normal.z*1.17+time*.0021);
    float scar=n(q*34.+stone*6.9);
    float lit=dot(normal,normalize(vec3(-.89,-.31,-.39)))+.039*(scar-.5);
    vec3 rock=tint*(.28+.81*stone+.14*scar);
    float seam=axis.y*69.+stone*4.+normal.z*7.;
    rock+=vec3(.076,.059,.055)*scar*(.5+.5*sin(seam));
    rock+=vec3(2.14,1.01,.37)*smoothstep(-.03,.21,lit)*(.72+.43*stone+.16*scar);
    float edge=pow(1.-normal.z,2.6);
    rock+=vec3(1.,.68,.38)*edge*(1.26+lit);
    sky=mix(sky,rock+.04*sky,mask*.98);
  }
  vec3 halo=vec3(1.,.46,.25)*exp(-abs(r-.995)*15.)*.22;
  return sky+halo+density*vec3(1.,.66,.33)*(axis.y<0.?1.:1.-mask);
}
void main(){
  vec3 d=normalize(site-cameraPosition);
  float h=max(d.y,0.);
  float r=distance(d,sun);
  float dawn=exp(-h*10.88);
  vec3 sky=mix(vec3(.008,.117,.276),vec3(.383,.379,.491),exp(-h*7.58));
  sky=mix(sky,vec3(1.66,.63,.244),dawn);
  sky+=vec3(.33,.072,.033)*exp(-h*7.);
  sky=sisters(sky,d,normalize(vec3(.128,.229,-1.)),.119,vec3(.102,.141,.318),true);
  sky=sisters(sky,d,normalize(vec3(-.366,.182,-1.)),.039,vec3(.47,.255,.32),false);
  // Two thin layers of wind-combed cloud. The edges scatter the first light.
  vec2 p=d.xz/(.074+h)+vec2(time*.0036,0.);
  float cloud=fbm(p*vec2(1.28,2.43));
  #if DETAIL>0
    float lace=fbm(p*vec2(2.43,6.83)+cloud*.92);
  #else
    float lace=n(p*5.);
  #endif
  float vapour=cloud+.262*(lace-.5);
  float mask=smoothstep(.49,.763,vapour)*(1.-smoothstep(.4,.84,h));
  vec3 bank=mix(vec3(.153,.167,.287),vec3(.81,.34,.154),smoothstep(.41,.68,vapour));
  bank+=vec3(1.28,.623,.31)*(.28+.72*dawn)*(1.-smoothstep(.46,.72,vapour));
  sky=mix(sky,bank,.84*mask);
  float flare=1.+.34*blush;
  vec2 a=d.xy-sun.xy;
  float spokes=pow(.5+.5*cos(atan(a.y,a.x)*12.),16.)*.24;
  sky+=vec3(1.,.413,.127)*flare*(1.87+spokes)/(1.+185.*r*r);
  sky+=vec3(1.,.64,.25)*(3.63+spokes*18.)*exp(-r*25.);
  sky+=vec3(6.2,5.21,3.33)*(1.-smoothstep(.026,.029,r));
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,q1=`
varying vec3 site;
uniform float time,blush,motion;
uniform vec3 sun,boat,heading;
uniform mat4 reflected;
uniform sampler2D city;
${ut}
void main(){
  vec3 V=normalize(cameraPosition-site);
  float range=distance(site,cameraPosition);
  vec2 p=site.xz;
  vec2 q=p*vec2(.97,2.21);
  float a=fbm(q+time*vec2(.15,-.47));
  #if DETAIL>0
    float b=fbm(q*2.74+time*vec2(-1.06,.66)+a*2.62);
  #else
    float b=n(q*2.74+time*vec2(-1.06,.66)+a*2.62);
  #endif
  float wind=sin(q.y*3.14+1.54*q.x+a*2.92+time*1.66)+.51*sin(q.y*4.88-time*2.31+b);
  vec2 offset=p-boat.xz;
  vec2 hull=vec2(dot(offset,heading.xz),abs(dot(offset,vec2(-heading.z,heading.x))));
  float contact=length(hull*vec2(.37,1.));
  float stern=length(hull+vec2(2.06,-.87));
  float track=abs(hull.y-.87+.271*(hull.x+1.33));
  float tail=(1.-smoothstep(-2.53,.21,hull.x))*smoothstep(-10.,-2.,hull.x);
  float wake=exp(-track*1.9)*tail*motion;
  float churn=exp(-stern*1.3)*(.18+motion);
  float swell=sin(stern*17.-time*7.21)*churn+sin(track*9.23-time*3.85)*wake;
  swell+=.46*sin(contact*11.-time*3.)*exp(-abs(contact-1.1)*1.7);
  float ripple=wind*(a+.18)+swell;
  vec3 N=normalize(vec3(.183*(a-.5)+.094*(b-.5),1.,.063*ripple+.113*(b-.5)));
  float fresnel=.23+.76*pow(1.-max(.0,dot(N,V)),3.84);
  vec4 clip=reflected*vec4(site,1.);
  vec2 uv=.5+.5*clip.xy/clip.w;
  vec2 drift=N.xz*vec2(.104,.27)*min(1.,18./range);
  vec3 light=texture2D(city,uv+drift).rgb;
  #if DETAIL>0
    vec2 blur=drift*vec2(.24,.42);
    light=light*.6+.2*texture2D(city,uv+drift+blur).rgb+.2*texture2D(city,uv+drift-blur).rgb;
  #endif
  vec3 base=mix(vec3(.002,.058,.104),vec3(.013,.249,.273),.83*a+.26*ripple);
  vec3 sea=mix(base,light,.12+.89*fresnel);
  float shadow=1.-smoothstep(.35,1.68,contact);
  float shore=1.-smoothstep(8.6,9.7,abs(p.x));
  float solar=dot(reflect(-V,N),sun);
  float glitter=exp2(198.*(solar-1.));
  sea+=vec3(1.,.484,.139)*glitter*(.53+glitter*glitter*glitter*5.7)*(1.+.48*blush)*shore;
  sea*=1.-.71*shadow;
  sea+=vec3(.71,.83,.77)*(churn+.38*wake)*smoothstep(.34,.69,b+.21*ripple);
  sea+=vec3(.73,.22,.047)*exp(-abs(contact-1.34)*1.72)*smoothstep(.4,.79,a+.17*wind);
  float mist=1.-exp(-.00024*range*range);
  gl_FragColor=vec4(mix(sea,vec3(.446,.298,.294),mist),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function $1(e,t){const n=[320,576,784][t],o=new Bt(n,n*9/16),s={time:{value:0},blush:{value:0},sun:{value:Yt},motion:{value:0},boat:{value:S()},heading:{value:S()},uNoise:{value:h0().clone()},city:{value:o.texture},reflected:{value:new Ue}},a={vertexShader:V1,uniforms:s,defines:{DETAIL:t}},f=new q(new z0(750,36,18),new U({...a,fragmentShader:G1,side:M0,depthWrite:!1}));f.name="Daybreak over the paired moons",f.frustumCulled=!1,f.renderOrder=30;const d=new q(new H(176,160),new U({...a,fragmentShader:q1}));d.rotation.x=-Math.PI/2,d.position.z=-32,d.name="The packet boat’s wake",e.add(f,d);const r=new Ft,l=S(),c=new ro,i=new Ge,u=new Ge,p=new Ee,m=S(),h=new Pe;let x=-1/0,M=0;function y(v,g,w){M=v.reduced?Math.max(0,v.age):v.time,s.time.value=v.reduced?0:v.time,s.blush.value=v.glow,s.boat.value.copy(g.position),s.heading.value.set(1,0,0).applyQuaternion(g.quaternion),s.motion.value=w}function b(v,g){const w=M-x,k=g.projectionMatrix.elements,z=t===0?.105:t===1?.056:.035;if(w>=0&&w<z&&p.x===k[0]&&p.y===k[5]&&m.distanceToSquared(g.position)<2e-4&&h.angleTo(g.quaternion)<.009)return;!Number.isFinite(x)&&t>0&&v.extensions.has("EXT_color_buffer_float")&&(o.texture.type=v0),p.set(k[0],k[5]),m.copy(g.position),h.copy(g.quaternion),x=M,r.position.copy(g.position),r.position.y*=-1,g.getWorldDirection(l),l.y*=-1,r.up.set(0,-1,0).applyQuaternion(g.quaternion),r.up.y*=-1,r.lookAt(l.add(r.position)),r.updateMatrixWorld();const T=r.projectionMatrix.copy(g.projectionMatrix);s.reflected.value.multiplyMatrices(T,r.matrixWorldInverse),c.normal.set(0,1,0),c.constant=.005,c.applyMatrix4(r.matrixWorldInverse),i.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const C=T.elements;u.set((Math.sign(i.x)+C[8])/C[0],(Math.sign(i.y)+C[9])/C[5],-1,(1+C[10])/C[14]),i.multiplyScalar(2/i.dot(u)),C[2]=i.x,C[6]=i.y,C[10]=i.z+1,C[14]=i.w,r.projectionMatrixInverse.copy(T).invert();const L=v.getRenderTarget();try{d.visible=!1,v.setRenderTarget(o),v.autoClear||v.clear(),v.render(e,r)}finally{d.visible=!0,v.setRenderTarget(L)}}return{update:y,prepare:b,dispose:()=>o.dispose()}}function U1(e,t){const n=dt(27188),o=new le,s=5384739,a=12473153,f=16693072,d=[1460036,2711634,4612152,9278778],r=[10301756,14898240,16219235,16759436,16768954];function l(M,y,b){const g=.722+1.79*b;o.rod(a,[M,.722,y],[M,g,y],b*.716,9,b);for(const w of[.19,.7,.91])o.rod(f,[M,.722+w*b*1.79,y],[M,.722+w*b*1.79+.11*b,y],b*(.746+.29*w),9);return g}const c=-9.868,i=-5.75,u=l(c,i,.35);o.path(s,[[c,u-.1,i],[c+.133,1.96,i],[c-.07,2.33,i],[c+.14,2.91,i-.08],[c+.42,3.86,i-.26]],.087);function p(M,y,b){for(let v=0;v<b;v++){const g=n()*J,w=n()-.5,k=y*(.17+.83*n()),z=Math.cos(g)*k,T=Math.sin(g)*k,C=n()>.431,L=C?r[Math.floor(4.99*n())]:d[Math.floor(3.99*n())],[_,P,I]=[M[0]+z,M[1]+w*y*.96+(C?.124:-.062),M[2]+T],j=(.07+n()*.083)*Math.min(1,2.64*y),E=Math.cos(g),R=Math.sin(g);o.skin(L,2,1,(Q,N)=>{const V=Q*2-1,de=N*2-1,X=V*j*(C?.84:.53),xe=de*j*(C?1-.56*Math.abs(V):1.59-1.41*Math.abs(V));return[_+E*X-R*xe,P+R*X+E*xe,I+xe*.33-Math.abs(X)*.53]},(Q,N)=>C?.81+.53*N+.36*(Q===.5?1:0):.54+.64*N)}}for(let M=0;M<10;M++){const y=M*.73,b=.84+.4*Math.sin(M*7.4),v=[c+.052*M,2.65+.122*M,i-.028*M],g=[v[0]+.432+.31*Math.sin(y),v[1]+b*.42,v[2]+.577*Math.cos(y)],w=[v[0]+.683+.49*Math.sin(y+.18),v[1]+b,v[2]+1.27*Math.cos(y)];o.path(s,[v,g,w],.034,5,4);for(let k=0;k<3;k++){const z=[w[0]+.34*Math.sin(M+k),w[1]+.46*(k-.25),w[2]+.45*Math.cos(M+k)];o.rod(s,w,z,.019,4,.006),p(z,.42,t===0?10:17)}}o.box(8273715,[c,1,-7.22],[.646,.56,1.464]);for(const M of[.87,1.19])o.box(13140816,[c,M,-7.22],[.684,.083,1.49]);for(let M=0;M<3;M++){const y=-6.768-M*.465;o.rod(4812398,[c,1.28,y],[c,1.582,y],.119,7,.194),p([c,1.674,y],.251,20)}const m=new C0({vertexColors:!0,side:te}),h={value:0},x={value:0};return m.onBeforeCompile=M=>{Object.assign(M.uniforms,{time:h,gust:x}),M.vertexShader=`uniform float time,gust;
`+M.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float b=smoothstep(2.3,5.1,position.y);
      float wind=.066*sin(1.93*time+position.z)+gust*(.246+.09*sin(time*5.12+position.y));
      transformed.x+=wind*b;
      transformed.y-=b*.49*wind;
    `),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=diffuseColor.rgb*.13;
      #include <opaque_fragment>
    `)},o.finish(e,"Quince flowers for the tea shop",m),M=>{h.value=M.reduced?0:M.time;const y=M.age-ne;x.value=M.reduced||y<0?0:Math.sin(Math.min(1,y/3.2)*Math.PI)}}function O1(e){const a=new le;a.rod(65280,[0,.49,0],[0,1.15,.02],.227,8,.171),a.rod(4072496,[0,.85,0],[0,.916,0],.212,8,.207),a.rod(16759909,[0,1.108,.02],[0,1.194,.02],.196,8,.141),a.ball(12084546,[0,1.29,.033],[.143,.17,.14],6),a.ball(4072496,[0,1.355,-.016],[.16,.148,.139],6),a.rod(65280,[0,1.39,.036],[0,1.446,.036],.23,9,.222),a.rod(65280,[0,1.439,0],[0,1.533,0],.157,8,.117),a.rod(16759909,[0,1.446,0],[0,1.484,0],.159,8,.146);for(const x of[-1,1])a.rod(4072496,[x*.109,.073,0],[x*.102,.594,0],.079,5,.1),a.ball(4072496,[x*.11,.06,.04],[.084,.068,.153],5),a.rod(65280,[x*.221,.773,.064],[x*.184,1.105,0],.065,5,.088),a.ball(12084546,[x*.229,.733,.064],[.058,.072,.071],5);const f=new C0({vertexColors:!0}),d=a.finish(new Y,"Apprentice",f),r=[[-9.03,-18.91,-1.86,.97],[-10.1,-18.63,-2.39,1.03],[7.35,-18.91,2.19,1.02],[7.69,-18.41,2.62,.64],[9.96,-8.79,1.34,.96],[9.84,-9.57,1.64,1.06],[-9.95,-9.98,-1.13,1.04],[-9.87,-13.79,.91,1.1],[10.18,-14.41,-2.97,.91],[9.37,-18.05,-1.74,.92],[-9.88,-8.39,.177,.824]],l=6,c=l+r.length,i=new ht(d.geometry,f,c),u=new Ct(new Float32Array(c*4),4),p=[4343928,10698796,1397857,15374386,11092034,2643817],m={value:0};for(let x=0;x<c;x++){const M=new ge(p[x%p.length]);u.setXYZW(x,M.r,M.g,M.b,x<l?.84+x%2*.19:0)}i.geometry.setAttribute("weave",u),f.onBeforeCompile=x=>{x.uniforms.stroll=m,x.vertexShader=`attribute vec4 weave; uniform float stroll;
`+x.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
if(color.g>.98&&color.r<.02)vColor.xyz=weave.rgb;`).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float id=float(gl_InstanceID);
        float stride=sin(stroll*6.14*weave.w+id*4.35);
        float sway=sin(stroll*1.74+id);
        if(position.y<.48){
          transformed.z+=stride*sign(position.x)*(.53-position.y)*.4;
          transformed.y+=abs(stride)*.021;
        } else {
          transformed.z+=.051*sway*(position.y-.5);
          transformed.x+=.023*stride;
          if(abs(position.x)>.172 && position.y<1.1)
            transformed.z-=stride*sign(position.x)*(1.1-position.y)*.36;
        }
      `)},i.name="Morning customers",i.frustumCulled=!1,e.add(i);const h=new T0;return x=>{m.value=x;for(let M=0;M<c;M++){if(M<l){const y=M%2===0?1:-1,b=y*((x*u.getW(M)+Math.floor(M/2)*4.733+(y>0?1.64:3.45))%14.2-7.1),v=.772+2.01*Math.pow(Math.max(0,1-(b/5.472)**2),.79);h.position.set(b,v,-29.35+y*.51),h.rotation.y=y*Math.PI*.5,h.scale.setScalar(M===2?.68:M===5?.82:1+.06*Math.sin(M*1.3))}else{const[y,b,v,g]=r[M-l];h.position.set(y,.72,b),h.rotation.y=v+.275*Math.sin(x*.97+3.77*M),h.scale.setScalar(g)}h.updateMatrix(),i.setMatrixAt(M,h.matrix)}i.instanceMatrix.needsUpdate=!0}}const H1=`
attribute vec4 flock;
attribute vec3 color;
uniform float time,age,still;
varying vec3 tint;
void main(){
  vec3 p=position;
  bool high=flock.w<0.;
  float seed=flock.z;
  float delay=seed*.92;
  float u=max(.0,age-delay)*(1.-.29*still);
  float launch=high?1.:smoothstep(0.,.41,u);
  float stride=u*(1.-exp(-u*2.4));
  float t=time*.55+u*(.45+.55*still);
  float cycle=t*(16.9+4.73*flock.y)+seed*37.;
  float floatTime=high?.56:.5+.5*cos(t*2.84+seed*17.);
  float flap=launch*mix(1.,.17,floatTime*smoothstep(.9,2.56,stride));
  float bank=.23*sin(1.68*t+19.*seed);
  float yaw=.27*sin(1.95*t+24.*seed);
  vec3 center;
  if(high){
    float a=t*.18+seed*6.28;
    center=vec3(sin(a)*15.+flock.x*7.-4.,11.41+flock.y*3.5+.73*cos(a*2.),-51.+4.*cos(a));
    yaw=1.15*cos(a);
    bank=.35*sin(a);
  }else{
    float rise=smoothstep(.0,3.47,u);
    float split=max(.0,stride-2.53);
    float x=(flock.x-.5)*9.26;
    float z=-12.1-flock.y*5.85;
    float y=.094+.017*cos(3.*time+seed*72.);
    x=mix(x,-1.95+x*.71,rise)+.27*sin(2.27*stride+seed*47.)*launch;
    x+=split*(.43+split*.51)*(seed-.49);
    float climb=(1.59+.67*flock.y+.21*sin(29.9*seed))*stride-.086*stride*stride;
    // Clear the flowering branches as the flock splits over the quays.
    float lift=max(0.,stride-4.36);
    y+=climb+.171*lift*lift+(.24*sin(seed*39.+stride)+.35*sin(1.65*stride+seed*5.))*rise;
    z+=smoothstep(0.,7.91,u)*(5.62+3.13*seed);
    yaw+=split*(seed-.46)*.72;
    center=vec3(x,y,z);
  }
  // Hinged inner and outer wings. Fold both alongside the tail at rest.
  if(abs(p.x)>.068){
    float upper=min(.24,max(0.,abs(p.x)-.07));
    float lower=max(.0,abs(p.x)-.31);
    float arm=.344+sin(cycle)*.807*flap;
    float tip=.012+sin(cycle-1.02)*1.03*flap;
    float span=upper*cos(arm)+lower*cos(tip);
    p.x=sign(p.x)*(.026+mix(span*.112,span,launch));
    p.y+=mix(.014,upper*sin(arm)+lower*sin(tip),launch);
    p.z-=(1.-launch)*span*.35;
    p.y+=p.z*(.214+.227*flap*(.5+.5*cos(cycle)))*launch;
  }
  p.xy=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.xy;
  p.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
  center.y+=.037*flap*sin(cycle-.67);
  gl_Position=projectionMatrix*viewMatrix*vec4(center+p*abs(flock.w),1.);
  float back=mix(1.,.044,launch);
  tint=color*back+mix(vec3(.025,.015,.023),vec3(.19,.124,.117),float(high));
}
`,Y1=`
attribute vec4 trail;
uniform float time,age,still;
varying vec3 tint;
void main(){
  float seed=trail.w;
  float u=max(0.,age-trail.x*2.28)*(1.-still*.32);
  float wind=1.-exp(-u*1.5);
  float depth=5.95+8.55*trail.y;
  float turn=time*(1.-still)+seed*44.7;
  vec3 p=position;
  float a=turn*2.56;
  p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
  a=.66+seed*3.+sin(time*4.+seed*11.);
  p.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.yz;
  float x=-.74*depth+wind*(u*(1.79+1.37*trail.z)+.53*sin(u*2.38+turn));
  float y=3.93+1.96*trail.z+.71*sin(1.37*u+turn)-u*(.321+.257*seed);
  vec3 center=vec3(x,y,9.3-depth+wind*.76*cos(u*1.54+seed*12.4));
  float size=(.025+.049*seed)*smoothstep(0.,.37,u)*(1.-smoothstep(4.8,6.74,u));
  gl_Position=projectionMatrix*viewMatrix*vec4(center+p*size,1.);
  tint=mix(vec3(1.28,.091,.089),vec3(2.25,1.31,.59),seed)*(.52+.48*abs(cos(a)));
}
`;function X1(e,t){const n=O1(e),o=U1(e,t),s=dt(9146),a={time:{value:0},age:{value:0},still:{value:0}};function f(h,x,M){const y=new U({uniforms:a,side:te,vertexShader:M,fragmentShader:`
      varying vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),b=new q(h,y);return b.name=x,b.frustumCulled=!1,e.add(b),b}const d=new Jt,r=[],l=[];function c(h,...x){const M=new ge(h);for(let y=2;y<x.length;y++)for(const b of[x[0],x[y-1],x[y]])r.push(...b),l.push(M.r,M.g,M.b)}for(const h of[-1,1])c(16768930,[.07*h,.014,.084],[.31*h,.042,.103],[.31*h,-.019,-.11],[.07*h,.003,-.089]),c(14212335,[.31*h,.042,.103],[.474*h,.036,.029],[.46*h,-.011,-.121],[.31*h,-.019,-.11]),c(6510968,[.474*h,.036,.029],[.652*h,.007,-.163],[.46*h,-.011,-.121]),c(16774609,[0,.042,.155],[.067*h,0,.025],[0,.048,-.16]),c(13026744,[0,-.054,.115],[.067*h,0,.025],[0,-.05,-.119]),c(14538171,[0,.042,.155],[0,-.054,.115],[.067*h,0,.025]),c(14660215,[0,.041,.154],[.046*h,.028,.126],[0,.036,.218]),c(16772563,[0,0,-.09],[.066*h,.035,-.236],[0,.03,-.19]);d.setAttribute("position",new Le(r,3)),d.setAttribute("color",new Le(l,3));const i=[20,27,34][t],u=[];for(let h=0;h<i;h++)u.push((h%6+.19+.61*s())/6,(Math.floor(h/6)+.11+.75*s())/Math.ceil(i/6),s(),.67+.45*s());for(let h=0;h<9;h++)u.push(s(),s(),s(),-1.21);d.setAttribute("flock",new Ct(new Float32Array(u),4)),d.instanceCount=u.length/4,f(d,"Sand martins",H1);const p=new Jt;p.setAttribute("position",new Le([0,-.83,.11,-.49,.21,.12,-.33,.66,.27,.04,.49,.21,.24,.78,.24,.55,.25,.16,0,.09,-.14],3)),p.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),p.instanceCount=[65,114,163][t],p.setAttribute("trail",new Ct(Float32Array.from({length:4*p.instanceCount},s),4));const m=f(p,"Windfall",Y1);return h=>{a.time.value=h.reduced?0:h.time,a.age.value=Math.max(0,h.age-ne),a.still.value=Number(h.reduced),m.visible=a.age.value>0&&!h.reduced,n(a.time.value),o(h)}}const Z1=`
uniform highp sampler2DShadow roofline;
uniform mat4 lightSpace;
uniform vec3 sunrise;
uniform float warmth,pixel;

float clearSky(vec3 p) {
  if(max(abs(p.x-.5),abs(p.y-.5))>.498)return 1.;
  return texture(roofline,p);
}
vec3 pierLight(vec3 site, vec3 normal) {
  vec3 w=(lightSpace*vec4(site,1.)).xyz*.5+.5;
  vec3 q=w+mat3(lightSpace)*normal*.019;
  q.z-=.00046;
  float clear=clearSky(q);
  #if DETAIL>0
    vec3 d=vec3(.804*pixel,.32*pixel,0.);
    clear=(clear*1.5+clearSky(q+d)+clearSky(q-d)+clearSky(q+vec3(-d.y,d.x,0.))+
      clearSky(q+vec3(d.y,-d.x,0.)))/5.5;
  #endif
  vec3 soft=mix(vec3(.26,.36,.54),vec3(1.,1.,1.),clear);
  return soft;
}
vec3 morningMist(vec3 site) {
  vec3 ray=site-cameraPosition;
  float dist=length(ray);
  float angle=distance(ray/dist,sunrise);
  float scatter=1./(1.+35.*angle*angle);
  float reach=smoothstep(7.,47.,dist);
  // Accumulate transmitted light through a few metres of low vapour.
  float light=.51;
  #if DETAIL>0
    vec3 farSide=(lightSpace*vec4(site,1.)).xyz*.5+.5;
    vec3 stepToEye=mat3(lightSpace)*ray*.5;
    light=0.;
    for(int i=0;i<6;i++){
      light+=clearSky(farSide-stepToEye*(.073+.154*float(i)))/6.;
    }
  #endif
  vec3 fog=vec3(.91,.339,.095)*scatter*reach;
  return fog*(.071+.46*light)*(.73+.61*warmth);
}
`;function K1(e,t,n){const o=t.getObjectByName("Lime, brick and verdigris"),s=[512,896,1280][e],a=new lo(s,s,co);a.minFilter=a.magFilter=S0,a.compareFunction=fo;const f=new Bt(s,s,{depthTexture:a}),d=new uo(-18,18,15,-15,.3,128),r=S(0,3.9,-19);d.position.copy(n.position).normalize().multiplyScalar(63).add(r),d.lookAt(r),d.updateMatrixWorld();const l=new Ue().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),c=new pt,i=new po({side:te,colorWrite:!1});c.add(new q(o.geometry,i));const u=o.material,p={value:0},m=u.onBeforeCompile;u.customProgramCacheKey=()=>"quay-at-dawn-"+e,u.onBeforeCompile=(x,M)=>{m.call(u,x,M),Object.assign(x.uniforms,{warmth:p,roofline:{value:a},lightSpace:{value:l},pixel:{value:1/s},sunrise:{value:Yt}}),x.fragmentShader="#define DETAIL "+e+`
`+Z1+x.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec3 sunlit=pierLight(vPort,inverseTransformDirection(normal,viewMatrix));
        reflectedLight.directDiffuse*=sunlit;
        reflectedLight.indirectDiffuse*=.76+.24*sunlit;
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=morningMist(vPort);
        #include <opaque_fragment>
      `)};let h=!1;return{update(x){p.value=x},prepare(x){if(h)return;const M=x.getRenderTarget();try{x.setRenderTarget(f),x.autoClear||x.clear(),x.render(c,d),h=!0}finally{x.setRenderTarget(M)}},dispose(){f.dispose(),i.dispose()}}}const{smoothstep:J1}=fe,en=S(0,2.97,8.7),tn=e=>{const t=new pt;t.name="The first crossing",t.background=new ge(16763026),t.fog=new ho(15181431,13,84);const n=So(e),o=zo(e),s=$1(t,e),a=new g0(12244479,11167590,1.19),f=new zt(16761731,4.18);f.position.copy(Yt).add(S(-.093,.152,0));const d=new zt(16765612,.61);d.position.set(.76,.28,.94),t.add(n.group,o.group,f,a,d);const r=K1(e,n.group,f),l=X1(t,e),c={time:0,age:0,lights:0,reduced:!1,eye:S()};return{scene:t,update(i,u){u.position.add(en);const p=Math.max(0,i.age),m=(p>1.1?p-.55:p*p/2.2)*(i.reduced?.48:.79),h=Math.max(0,m-3.08);o.group.position.set(-1.43+m,0,-6.68-.18*h*h),o.group.rotation.y=Math.atan(.36*h),c.time=i.time,c.age=16+m*.96,c.lights=.08+.19*i.lit+.11*i.glow,c.eye.copy(u.position),c.reduced=i.reduced,o.update(c),n.update(c),f.intensity=4.67+1.42*i.glow,d.intensity=.4+.16*i.lit,a.intensity=1.19+.28*i.glow,r.update(i.glow),l(i),s.update(i,o.group,J1(p,0,1.55))},prepare(i,u){r.prepare(i),s.prepare(i,u)},dispose(){s.dispose(),r.dispose()}}},{clamp:Dt,damp:kt,smoothstep:nt}=fe,St=(e,t,n)=>e+Dt(t-e,-n,n);function*fn(e,t,n,o){const s=[];for(const d of[b1(o),Yo,u1,N1]){const r=d(e,t);s.push(()=>r),yield}const a=(t?tn:F1)(e);if(!t){const d=Q1(a.scene,e),r=a.update;a.update=(l,c)=>{r(l,c),d(l)}}yield;const f=Po(e,t,n,s,()=>a);return on(f,t,o)}function on(e,t,n){let o=0,s=-1,a=!1,f=!1,d=0,r=0,l=!1,c=0,i=0,u=0,p=0,m=0,h=n0(0,-1,!1);const x=new mo,M=new go,y=new Ue,b=new Ee,v=(P,I,j,E,R,Q)=>new vo().setFromCenterAndSize(new Tt(P,I,j),new Tt(E,R,Q)),g=v(0,0,0,.361,.248,.038),w=t?[v(-.144,.059,-.03,.18,.147,.16),v(.196,.059,-.108,.18,.147,.16)]:[v(-.42,.19,-.38,.259,.455,.26)],k=e.scene.getObjectByName("Inscription");function z(P,I){a||s>=0||l||(u=Dt(u+P,-.33,.33),p=Dt(p-I,-.21,.21))}function T(P,I){if(s>=0||l)return;x.setFromCamera(b.set(P/innerWidth*2-1,1-I/innerHeight*2),e.camera),k.updateWorldMatrix(!0,!1),M.copy(x.ray).applyMatrix4(y.copy(k.matrixWorld).invert());const j=M.intersectsBox(g);if(a)return j?"gesture":"inspect";if(w.some(E=>x.ray.intersectsBox(E)))return"gesture";if(j)return"inspect"}function C(P){s>=0||l||(P==="inspect"?(a=!a,f=!1):P==="gesture"&&(a?f=!f:(d>0?l=!0:s=0,u=p=0)))}function L(P,I){const{keys:j,reduced:E}=I;o+=P,s>=0&&(s+=P);const R=(de,X)=>Number(j.has(de))-Number(j.has(X));z(I.dx+P*.69*(R("ArrowRight","ArrowLeft")+R("KeyD","KeyA")),I.dy+P*.59*R("ArrowDown","ArrowUp")),(j.has("Home")||j.has("KeyX"))&&(u=p=0);const Q=a||s>=0||l,N=E?50:s>=0?8:14;c=kt(c,Q?0:u,N,P),i=kt(i,Q?0:p,N,P),m=kt(m,Q?0:R("KeyW","KeyS"),N,P);const V=E?1:P*1.66;return(!a||!f)&&(r=St(r,0,V*1.47)),(a||!r)&&(d=St(d,a?1:0,V)),a&&f&&d===1&&(r=St(r,1,V*1.47)),l&&!d&&(l=!1,s=0),h=n0(o,s,E),h.inspect=nt(d,0,1),h.turned=nt(r,0,1),I.dx=I.dy=0,e.pose(h,c,i,m),{veil:Math.max(1-nt(o,0,E?.26:1.24),nt(s,8.91,o0)),done:s>=o0}}let _;return{tick:L,nudge:z,intent:T,invoke:C,room:e,warm(P){e.pose(h),_??=e.warm(P)},get ready(){return _},draw(P){e.draw(P,h)},dispose:e.dispose,get state(){return h},get gesture(){return s>=0||l},get looking(){return a},get flipped(){return f},get inscription(){return N0(t,n).join(" ")}}}export{fn as daybreak};
