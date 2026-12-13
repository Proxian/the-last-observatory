import{v as b,R as I0,t as Wt,r as ji,s as Rt,N as kd,O as xc,P as Bs,Q as Ht,w as Na,Y,c as A1,j as ie,i as $t,S as dh,T as xe,U as Qa,V as zd,W as Sd,X as Ad,b as _1,x as M0,$ as _d,e as uh,a0 as fh,a1 as bi,A as Xa,K as ei,a2 as ms,J as $i,a3 as k0,a4 as K1,a5 as ph,a6 as wr,a7 as Ki,a8 as Ya,a9 as Ha,z as Cd,aa as n0,ab as Ga,ac as Mr,h as E0,ad as Td,ae as Pd,af as Xo,a as Fd,o as Rd,ag as za,k as at,m as Vd,ah as a0,ai as jt,aj as ls,ak as xn,al as Zt,q as Ge,l as Bd,Z as C1,u as kr,am as Yo,an as jd,ao as $d,ap as Id,aq as Qs,ar as bc,as as Ed,C as mh,y as Dd,at as jr,au as Ld,av as wc,aw as Wd,ax as $r,ay as Ir,az as O0,aA as Ud,aB as qd,aC as Od,aD as Nd,aE as Qd,aF as Xd,aG as Yd,aH as Hd,aI as Gd,aJ as Zd,E as Kd,aK as Jd,aL as t2,aM as e2,d as s2}from"./game-CQ72z2-5.js";import{M as L,Q as K,G as ot,e as O,D as zr,n as J1,L as So,O as It,f as tt,q as Ct,as as i2,at as r0,c as gs,S as Z,s as ue,r as si,w as it,K as ke,z as Yt,J as vs,U as tc,d as ec,ar as ii,a as Gt,N as o2,C as J,h as Es,au as Sr,x as D0,ac as xs,a8 as sc,a0 as gh,V as Mt,B as We,a7 as De,R as Mo,b as yh,v as Et,av as Mc,aw as n2,am as a2,ax as kc,ag as Za,ah as r2,aq as vh,Z as ic,X as c2,ay as bn,az as xh,a9 as ys,o as ti,p as js,I as Ar,y as ze,g as Ao,aA as oc,t as L0,F as l2,i as go,H as nc,a6 as Fi,l as wn,aB as bh,u as ko,ab as h2,ad as d2,aa as wh,aC as u2,aD as f2,aE as zc,ae as z0,aF as Mh,_ as kh,ak as p2,Y as m2,aG as zh,aH as Ka,aI as N0,af as Er,aJ as g2,aK as y2,ao as v2,m as x2,al as b2,aL as w2,P as M2}from"./three-C5pLxRI_.js";import{S as Zs,p as k2,o as ac,e as Sh,s as z2,a as S2,b as A2,t as _2}from"./terrain-kzC6Lauy.js";import{f as _r,c as C2,d as Ps,Y as st,R as T2,t as H,w as Ah,s as P2,o as ln,e as S0,h as Mn,g as _h,i as F2,j as R2,O as V2,r as c0,k as Sa,S as B2,l as j2,m as $2,n as I2,F as ho,C as q,T as Ri,P as E2,q as Ja,H as Ji}from"./moth-CSBxHsVC.js";import{W as D2,p as Aa,b as Ie,g as ft,d as Sc,a as Jt,w as rc,o as Ac,h as cc,i as A0,t as de,c as L2,s as Fs,e as Xs,f as wi,j as oi,k as T1,l as hn,m as Kt,n as _a,q as l0,T as be,v as h0,r as Ch,u as W0,x as U0,y as lc,z as W2,A as U2,B as q2,C as O2,D as _c,E as Cc,F as N2,G as Q2,H as X2}from"./architecture-DE5yCSZr.js";import{f as Th,t as Y2,a as H2}from"./ferry-BEwofR6r.js";const G2=[[-4,.38],[-3.43,.51],[-2.69,.74],[-1.86,.98],[-1.01,1.21],[-.14,1.42],[.85,1.61],[1.83,1.59],[2.74,1.44],[3.5,1.2],[4.12,.98],[4.55,.67]],Dt=b(),ts=b(),Q0=b(),ws=b(),Nt=b(),Dr=b(),pi=b(),Tc=b();function Po(e,t,s){Q0.subVectors(t,e),ws.subVectors(Nt,e);const i=Q0.lengthSq();i>1e-6&&ws.addScaledVector(Q0,-L.clamp(Q0.dot(ws)/i,0,1));const o=s+.28;if(ws.lengthSq()>=o*o)return;const n=ws.length();n<1e-5?ws.set(0,1,0):ws.multiplyScalar(1/n),Nt.addScaledVector(ws,o-n),pi.addScaledVector(ws,Math.max(0,-pi.dot(ws)))}function Cn(e,t,s,i){const o=L.clamp(-e.z,0,4.16),n=o/4.16,r=i*n*n,a=s-.54*o,c=.54*r*Math.cos(a)-.481*i*n*Math.sin(a),l=Math.cos(c),h=Math.sin(c),u=e.y,d=e.z+o;e.x+=.142*n*n*Math.sin(t*.81-.64*o),e.y=r*Math.sin(a)+l*u+h*d,e.z=-o+.13*n*r*i-h*u+l*d}function Lr(e,t,s=!1){const i=e*1.324+.21*Math.sin(e*.47),o=.27+.58*t;for(const[n,r]of G2)Dt.set(0,n>3?.1:0,n),n<0&&Cn(Dt,e,i,o),Po(Dt,Dt,r);if(!s){Dt.set(0,.76,-3.41),ts.set(0,1.41,-1.81),Cn(Dt,e,i,o),Cn(ts,e,i,o),Po(Dt,ts,.402);for(const n of[-1,1])if(!(n*Nt.x<-.65)){if(Nt.z<-2.94)for(let r=0;r<=9;r++){const a=r/9,c=n*2.03*a,l=Math.sin(a*Math.PI),h=-3.925-2.446*a**1.61,u=(1.257+.54*l**.62-.45*a)*Math.sqrt(1-a**2.48);Dt.set(c,.14*a-.18*l,h),ts.copy(Dt).z-=u,Cn(Dt,e,i,o),Cn(ts,e,i,o),Po(Dt,ts,.29-.105*a)}else if(Nt.z>-2.45&&Nt.z<2.8)for(let r=0;r<=10;r++){const a=r/10,c=Math.sin(Math.PI*a),l=n*(.16+.174*t)*Math.sin(.73*i+.21*n-1.67*a),h=Math.cos(l),u=Math.sin(l),d=n*(-.09+2.23*(1-(1-a)**1.55)),f=.063-.43*a-.237*c;Dt.set(n*1.17+h*d-u*f,-.428+u*d+h*f,2.079-3.25*a**1.61+.026*c),ts.copy(Dt).z-=(1.53+.87*c)*Math.sqrt(1-a**1.66),Po(Dt,ts,.4-.24*a)}Nt.z>1.77&&Nt.y<.62&&(Dt.set(n*.46,-.24,4.21),ts.set(n*1.39,-1.24,3.52),Po(Dt,ts,.39),Dt.set(n*1.36,-1.38,2.56),Po(Dt,ts,.46))}}}function Z2(e,t,s,i,o,n){if(s.lengthSq()>58)return;const r=Math.cos(i),a=Math.sin(i);Nt.set(r*s.x-a*s.z,s.y,a*s.x+r*s.z),pi.set(r*t.x-a*t.z,t.y,a*t.x+r*t.z),Dr.copy(Nt),Lr(o,n),!Nt.equals(Dr)&&(Lr(o,n),Lr(o,n,!0),Nt.sub(Dr),Tc.set(r*Nt.x+a*Nt.z,Nt.y,-a*Nt.x+r*Nt.z),e.add(Tc),t.set(r*pi.x+a*pi.z,pi.y,-a*pi.x+r*pi.z))}const{smoothstep:tn,clamp:K2,euclideanModulo:Wr}=L,Ur=Math.PI*2,ni=.193,qr=-.552,J2=[[2.8,3.74,5.31,6.95,.42],[8.9,10.1,11.84,13.43,.68],[15.35,16.28,20.28,21.62,1],[22.18,23.11,25.58,26.85,.91],[27.98,29.52,31.73,33.68,1],[36.1,37.45,39.21,41.8,.52]];function tu(e,t){let s=0;for(const[o,n,r,a,c]of J2)e>=o&&e<=a&&(s=c*tn(e,o,n)*(1-tn(e,r,a)));const i=tn(t,.51,1.96)*(1-tn(t,3.41,5.63));return Math.min(1,s+i*(1-.55*s))}const Tn=b(),X0=b(),eu=new K;class su{constructor(t){this.w=t,this.reset()}w;clock=0;start=1.3;call=-1;response=-1;position=b();eye=b();heading=0;effort=0;glow=0;facing=!1;voice={bearing:0,distance:0,call:-1};state(){return{time:this.clock,angle:this.start,call:this.call,response:this.response}}reset(t){const s=t&&Number.isFinite(t.time)&&Number.isFinite(t.angle)&&Number.isFinite(t.call)&&Number.isFinite(t.response);this.clock=s?t.time:0,this.start=s?t.angle:1.3,this.call=s?t.call:-1,this.response=s?t.response:-1,this.advance(0)}ring(){return this.call>=0?!1:(this.call=0,this.response=-1,!0)}get close(){return this.call>=14.75&&this.call<=34.5}get time(){return this.clock}get photograph(){return this.facing&&this.call>=0}get offer(){return this.facing&&this.close&&this.response<0}advance(t){this.clock+=t,this.response>=0&&(this.response+=t),this.call>=0&&(this.call+=t),this.call>=46?(this.start=Wr(qr+6*ni+(this.call-46)*ni,Ur),this.call=this.response=-1):this.call<0&&(this.start=Wr(this.start+t*ni,Ur));let s=this.start,i=ni;const o=this.call;if(o>=0&&o<=15){const l=Wr(qr-this.start-1.7,Ur)+1.7,h=o/15;s+=l*h*h*(3-2*h)+15*ni*h*(1-h)*(1-h),i=l*6*h*(1-h)/15+ni*(1-h)*(1-3*h)}else if(o>15){const l=Math.max(0,o-34);s=qr+ni*l*l/24,i=ni*l/12}const n=tn(o,7,15)*(1-tn(o,34,44)),r=Math.sin(this.clock*1.766),a=Math.cos(s),c=Math.sin(s);this.position.set(24-9*a-1.2*n,-7.41+.42*a+.21*r-2.04*n,-11+10*c+.23*n*Math.sin(this.clock*.56)),this.heading=Math.atan2(9*c,10*a)-n*(.07+.044*Math.sin(.87*this.clock)),this.effort=K2(.087+i*1.65,0,1),this.glow=tu(o,this.response),this.point(-1.18,.16,3.18,this.eye)}point(t,s,i,o){const n=Math.sin(this.heading),r=Math.cos(this.heading);return o.set(t*r+i*n,s,-t*n+i*r).add(this.position)}sound(t,s){if(this.facing=!1,s.near!==this.w||!s.wet||s.inside)return;Tn.copy(this.eye).add(this.w.center).add(this.w.site.position).sub(t.camera.position);const i=Tn.length();if(!(i>65))return X0.copy(Tn).applyQuaternion(eu.copy(t.camera.quaternion).invert()),this.facing=i<11.5&&-X0.z/Math.max(i,.01)>.914,this.voice.distance=i,this.voice.bearing=Math.atan2(X0.x,-X0.z),this.voice.call=this.call,this.voice}flow(t,s,i){Tn.copy(i).sub(this.w.center).sub(this.w.site.position).sub(this.position),Z2(t,s,Tn,this.heading,this.clock,this.effort)}}const io=[[-4.56,0,.013,.013],[-4.34,.29,.18,-.13],[-4.03,.278,.236,-.19],[-3.61,.256,.302,-.312],[-2.85,.435,.533,-.552],[-1.95,.686,.764,-.779],[-.6,1.13,1.155,-1.115],[.34,1.37,1.382,-1.34],[1.18,1.475,1.477,-1.416],[1.95,1.45,1.413,-1.355],[2.52,1.37,1.298,-1.187],[3.18,1.18,1.08,-.9],[3.94,.937,.713,-.506],[4.43,.7,.429,-.224],[4.72,.402,.263,-.05],[4.819,.184,.17,.048],[4.84,0,.102,.102]];function Or(e,t,s){const i=io[t],o=io[t+1],n=(d,f)=>(f[s]-d[s])/(f[0]-d[0]),r=n(i,o),a=d=>d*r>0?2*d*r/(d+r):0,c=t?a(n(io[t-1],i)):r,l=t+2<io.length?a(n(o,io[t+2])):r,h=o[0]-i[0],u=(e-i[0])/h;return i[s]+u*h*(c+u*(3*r-2*c-l+u*(c+l-2*r)))}function Ph(e,t,s){let i=0;for(;i<io.length-2&&io[i+1][0]<e;)i++;const o=Or(e,i,1),n=Or(e,i,2),r=Or(e,i,3),a=Math.sin(t),c=Math.cos(t),l=Math.abs(t),u=Rt(1.94,2.28,l)*Rt(-1.9,.27,e)*(1-Rt(3.51,4.81,e))*.018*Math.cos(34*t),d=Rt(2.46,3.84,e);return s.set(a*(o*(1+.11*c*c*d)+u),(n+r)*.5+c*((n-r)*.5+u),e)}class iu{points=[];chart=[];parts=[];indices=[];seams=[];loft(t,s,i,o,n){const r=b();for(let a=0;a<=s;a++){const c=a/s;this.seams.push(this.parts.length,this.parts.length+i);for(let l=0;l<=i;l++){const h=this.parts.length,u=l/i;if(n(c,u,r),this.points.push(r.x,r.y,r.z),this.parts.push(t),this.chart.push(c,u),!a||!l)continue;const d=h-1,f=h-i-1,p=f-1;o?this.indices.push(p,f,d,f,h,d):this.indices.push(p,d,f,f,d,h)}}}geometry(){const t=new Ct;t.setAttribute("position",new it(this.points,3)),t.setAttribute("uv",new it(this.chart,2)),t.setAttribute("organ",new it(this.parts,1)),t.setIndex(this.indices),t.computeVertexNormals();const s=t.attributes.normal,i=b(),o=b();for(let n=0;n<this.seams.length;n+=2){const r=this.seams[n],a=this.seams[n+1];i.fromBufferAttribute(s,r).add(o.fromBufferAttribute(s,a)).normalize(),s.setXYZ(r,i.x,i.y,i.z),s.setXYZ(a,i.x,i.y,i.z)}return t.computeBoundingBox(),t.computeBoundingSphere(),t.boundingSphere.radius+=1.8,t}}function ou(e){const t=new iu,s=[8,12,16][e];t.loft(0,7*s,6*s,!1,(i,o,n)=>{Ph(.14-4.7*Math.cos(Math.PI*i),Wt*(o-.5),n)});for(const i of[-1,1]){t.loft(1,2*s,s,i<0,(o,n,r)=>{const a=n*Wt,c=(1-Math.cos(a))*.5,l=Math.sin(o*Math.PI),h=(1.53+l*.87)*Math.sqrt(1-o**1.66),u=2.079-3.25*o**1.61+.051*l*(.51+.49*Math.cos(13*Math.PI*o)),d=1.08+2.23*(1-(1-o)**1.55)+.11*l*(1-2*c),f=.261*(1-o)**.78*(1-.63*c),p=-.365-.43*o-.237*l+.16*(c-.45)*l+f*Math.sin(a);r.set(i*d,p,u-h*c)}),t.loft(2,2*s,s,i<0,(o,n,r)=>{const a=n*Wt,c=(1-Math.cos(a))*.5,l=2.03*o,h=-3.925-2.446*o**1.61,u=(1.257+.54*Math.sin(o*Math.PI)**.62-.45*o)*Math.sqrt(1-o**2.48),d=.14*o-.18*Math.sin(Math.PI*o)+.19*(1-o)**.85*Math.sin(a)*(.91-.32*c);r.set(i*l,d,h-u*c+.042*Math.sin(Wt*o*4)*c)});for(let o=0;o<2;o++)t.loft(4+o,2*s,6,!1,(n,r,a)=>{const c=Math.exp(-(((n-.94)/.041)**2)),l=(.008+.021*(1-n)**2+.048*c)*Rt(1,.94,n),h=4.52-.27*o-(1.86-.16*o)*n,u=.28+.153*o+(.92+.28*o)*Math.sin(n*1.91),d=-.068-.088*o-(1.36-.21*o)*Math.sin(n*1.68);a.set(i*(u+.082*Math.sin(n*5.7+o)),d+l*Math.sin(Wt*r),h),a.x+=l*Math.cos(Wt*r)});t.loft(6,s,4*s,i>0,(o,n,r)=>{const a=Wt*n,c=.309*o*Math.cos(a),l=.222*o*Math.sin(a),h=.092-o*o*.15+.036*Math.exp(-(((o-.72)/.12)**2));r.set(i*(1.179+.942*h-.336*c),.16+l-.042*c,3.18+.942*c+.336*h)})}for(let i=0;i<3;i++){const o=-.91-.86*i,n=[.77,.682,.351][i],r=[.79,.45,.43][i];t.loft(3,s,8,!0,(a,c,l)=>{const h=c*Wt,u=(1-Math.cos(h))*.5,d=(i===0?1.26:.73)*(1-a)**1.39;l.set(.17*(1-a)*Math.sin(h),n+a*r-.27*u*(1-a),o-(i===0?1.18:.79)*a**1.69-d*u)})}return t.geometry()}const Nr=e=>1.401+.103*Math.sin(e*1.76+.58)-.363*Math.exp(-.4*(e-1.32)**2)+.039*Math.cos(e*3.3);function nu(e){const t=[768,1024,1536][e],s=t/2,i=new Uint8Array(4*t*s),o=new I0(24781),n=[],r=(l,h,u,d,f,p=1,m=.48)=>{const y=(l+4.56)/9.4*t,g=h/Math.PI*s,v=u*p*t/9.4,x=u*s/(Math.PI*Math.max(.31,1.46-.079*(l-.98)**2)),w=Math.max(0,Math.floor(y-v)),M=Math.min(t-1,y+v);for(let k=Math.max(0,Math.floor(g-x));k<=Math.min(s-1,g+x);k++)for(let C=w;C<=M;C++){const _=((C+.5-y)/v)**2+((k+.5-g)/x)**2;if(_>1)continue;const A=(k*t+C)*4+d,V=Math.min(1,f*(1-Rt(m,1,_)));i[A]=Math.max(i[A],255*V)}},a=(l,h,u,d)=>{if(r(l,h,u*3.46,3,.37*d,1.1,0),r(l,h,u*1.17,0,d,1.13,.14),r(l,h,u*.72,1,d,1.08,.41),u>.047){const f=b();for(const p of[-1,1])Ph(l,h*p,f),n.push(f.x+p*Math.sin(h)*.031,f.y+Math.cos(h)*.031,l,u)}};for(let l=0;l<=520;l++){const h=-4.31+l*.01361,u=Nr(h),d=.56+.24*Math.sin(h*18)+.15*Math.sin(h*31);r(h,u,.023,0,d,.91,.22),r(h,u,.081,3,.17,.81,.07)}for(let l=-4.24;l<=2.86;){const h=Rt(-4.3,-.36,l),u=o.between(.041,.084)*(.58+.62*h),d=Nr(l);a(l,d,u,1);for(let f=0;f<o.between(2,6);f++){const p=l+o.between(-.17,.24);a(p,Nr(p)+o.sign()*o.between(.09,.29),o.between(.012,.034),o.between(.51,.93))}l+=o.between(.173,.327)*(.57+.58*h)}for(let l=0;l<690;l++){const h=o.between(-3.86,4.5),u=o.between(.032,1.79);if(h>2.8&&h<3.6&&u>1.22)continue;const d=o.between(.011,.04);l%8===0?a(h,u,d,o.between(.3,.8)):r(h,u,d*(1+.61*Math.sin(h*4.8+u*2.44)),2,o.between(.2,.86),o.between(.62,1.9))}for(let l=0;l<19;l++){const h=l/18,u=3.15+.83*h,d=1.235-.14*Math.sin(h*3.1),f=.017+.041*Math.sin(Math.PI*h);l%3===0?a(u,d,f,1):r(u,d,f*.46,2,.77)}for(let l=0;l<29;l++){const h=o.between(3.76,4.64);a(h,o.between(1.57,1.77),o.between(.012,.026),.58)}for(const[l,h,u]of[[3.86,.92,.18],[2.13,1.51,-.31],[.21,.64,-.29],[-1.68,.95,.24]])for(let d=0;d<3;d++)for(let f=0;f<48;f++){const p=f/47,m=h+p*(.12+d*.046)+d*.014,y=l+u*p*(1-.11*d)+.049*d+.023*Math.sin(2.71*p);r(y,m,.009+.005*Math.sin(p*Math.PI),2,Math.sin(Math.PI*p)*o.between(.21,.53),1.1)}const c=new zr(i,t,s);return c.generateMipmaps=!0,c.minFilter=J1,c.magFilter=So,c.needsUpdate=!0,{map:c,flares:n}}const Fh=`
uniform float tideTime, effort, reply;
vec3 bend(vec3 p, inout vec3 n, float part, vec2 panel){
  float cycle=1.324*tideTime+.21*sin(.47*tideTime);
  float side=sign(p.x);
  if(part<.5 || (part>1.5&&part<3.5)){
    float s=clamp(-p.z,0.,4.16);
    float u=s/4.16;
    float phase=cycle-.54*s;
    float amp=.27+.58*effort;
    float lift=amp*u*u*sin(phase);
    float pitch=amp*(.54*u*u*cos(phase)-.481*u*sin(phase));
    float ca=cos(pitch),sa=sin(pitch);
    mat2 rot=mat2(ca,-sa,sa,ca);
    p.yz=vec2(lift,-s+.13*u*u*u*amp*amp)+rot*vec2(p.y,p.z+s);
    n.yz=rot*n.yz;
    p.x+=.142*u*u*sin(tideTime*.81-.64*s);
    // A small expansion of the throat accompanies the answering call.
    float throat=smoothstep(.0,1.4,-p.y)*smoothstep(-.2,1.,p.z);
    p.y-=throat*(.023*sin(.69*tideTime)+.073*reply);
  }else if(part<1.5){
    float u=panel.x;
    float turn=side*(.16+.174*effort)*sin(.73*cycle+.21*side-1.67*u);
    float c=cos(turn),s=sin(turn);
    mat2 rot=mat2(c,s,-s,c);
    vec2 pivot=vec2(side*1.17,-.428);
    p.xy=pivot+rot*(p.xy-pivot);
    n.xy=rot*n.xy;
    p.y+=.09*u*(1.-u*u)*cos(6.283185*panel.y)*cos(cycle-u);
  }else if(part<5.5){
    float u=panel.x;
    p.x+=u*(.088+.064*effort)*sin(1.38*tideTime+part*2.73-5.*u);
    p.y+=u*.139*cos(1.66*tideTime+part*1.38-4.1*u);
    p.z+=u*.072*sin(tideTime-3.3*u);
  }
  return p;
}
`,Pc=`
varying vec3 livingSkin, restPoint;
`,au=`
  #include <color_fragment>
  float z=restPoint.z;
  float species=livingSkin.z;
  vec2 uvWhale=livingSkin.xy;
  vec2 patchWhale=vec2(z+.36*restPoint.x,restPoint.y+.49*restPoint.x);
  vec4 stain=texture2D(pores,patchWhale*.216);
  vec4 grit=texture2D(pores,patchWhale*1.48+.027*stain.rg);
  float grain=(stain.r*.6+grit.g*.4)-.5;
  float tide=smoothstep(.6,.97,sin(tideTime*2.2+z*1.18-.25));
  float response=reply*(.62+.72*tide);
  vec3 warm=vec3(1.,.438,.119);
  vec3 milk=vec3(.746,.704,.523);
  vec3 ink=vec3(.013,.012,.088);
  vec3 jade=vec3(.014,.194,.178);
  vec3 skin;
  float wetness=.47+grain*.19;
  float bump=grain*.004;
  float velvet=.044;
  if(species<.5){
    float phi=abs(uvWhale.y-.5)*6.283185;
    vec2 st=vec2((z+4.56)/9.4,phi/3.141593);
    vec4 speck=texture2D(starmap,st+.0017*(grit.rg-.5));
    float pigment=phi+.142*grain+.092*sin(1.41*z+phi);
    vec3 mantle=mix(ink,jade,smoothstep(.26,1.31,pigment)*(.87+.56*grain));
    mantle=mix(mantle,vec3(.008,.035,.073),smoothstep(1.27,1.85,pigment));
    // Mottled blue-black saddle and the pale wandering waterline.
    float bar=abs(pigment-1.52-.12*sin(1.2*z));
    mantle+=vec3(.018,.074,.085)*(1.-smoothstep(.01,.27,bar));
    float jaw=1.818+.129*sin((z-2.93)*1.81)-.067*smoothstep(4.3,4.8,z);
    float head=smoothstep(2.69,3.18,z);
    float line=mix(2.016+.084*sin(z*2.21)+.22*grain,jaw,head);
    float underside=smoothstep(line-.031,line+.041,phi);
    float fold=.5+.5*cos(34.*phi);
    float throat=smoothstep(-2.,.4,z)*(1.-smoothstep(3.47,4.7,z))*underside;
    skin=mix(mantle,milk*(.64+.22*grit.r+.18*stain.g),underside);
    skin*=1.-.48*throat*pow(1.-fold,3.);
    bump+=.021*throat*fold;
    float lips=abs(phi-jaw);
    float cleft=head*(1.-smoothstep(.009,.032,lips));
    skin=mix(skin,vec3(.007,.009,.022),cleft);
    bump-=cleft*.019;
    skin+=milk*.46*head*(1.-smoothstep(.008,.049,abs(lips-.054)));
    float socket=length(vec2((z-3.18)*2.29,(phi-1.499)*3.47));
    skin*=.42+.58*smoothstep(.45,1.13,socket);
    float brow=1.-smoothstep(.021,.135,abs(socket-.805));
    skin+=vec3(.058,.113,.074)*brow;
    bump+=.012*brow;
    // Fine skin folds fan out from the orbit and meet the jaw.
    vec4 creases=texture2D(pores,vec2(z*.58,phi*3.16+.21*stain.r+.21*socket));
    float leather=(.44*creases.r+.63*creases.g+.22*grit.g-.62)*(1.-smoothstep(1.5,4.,socket));
    float rings=smoothstep(.97,1.28,socket)*(1.-smoothstep(1.4,2.31,socket));
    float wrinkle=pow(.5+.5*sin(socket*38.+9.6*creases.r),3.)*rings;
    skin*=1.+.53*leather-.28*wrinkle;
    bump+=.007*leather-.002*wrinkle;
    vec2 blow=vec2((abs(restPoint.x)-.109)*22.,(z-2.23)*8.7);
    float vent=(1.-smoothstep(.57,1.,length(blow)))*(1.-smoothstep(.1,.4,phi));
    bump-=.026*vent;
    skin*=1.-.92*vent;
    float age=length(vec2((z-1.26+.25*phi)*47.,(phi-.674)*5.76));
    skin+=milk*.38*(1.-smoothstep(.41,1.,age));
    skin=mix(skin,milk,.72*speck.b);
    skin=mix(skin,vec3(.67,.34,.073),speck.r);
    skin*=1.+grain*.91;
    float lantern=speck.r*.52+speck.g*2.41+speck.a*.54;
    totalEmissiveRadiance+=warm*lantern*(.75+response*2.82+.11*sin(tideTime*1.76+z*3.17));
    totalEmissiveRadiance+=vec3(.19,.52,.44)*speck.b*(.44+.51*response);
    totalEmissiveRadiance+=vec3(.11,.157,.198)*underside*(.71+.26*fold);
    totalEmissiveRadiance+=vec3(.018,.049,.064)*smoothstep(.2,1.14,pigment)*(1.-underside);
    totalEmissiveRadiance+=warm*head*(1.-smoothstep(.002,.024,abs(phi-jaw-.053)))*(.13+.61*response);
  } else if(species<3.5){
    float u=uvWhale.x;
    float t=.5-.5*cos(uvWhale.y*6.283185);
    float face=smoothstep(.49,.517,uvWhale.y);
    float rib=sin(u*81.+t*5.9+.36*grit.r);
    float pale=smoothstep(.784,.963,u+.19*grain);
    float edge=1.-smoothstep(.008,.047,min(t,1.-t));
    float ivory=species>2.5?.0:face*.73;
    skin=mix(ink,jade,t*.6+.21+grain*.4);
    skin=mix(skin,milk,clamp(ivory+pale*.54+edge*.37,0.,1.));
    skin*=.85+.149*rib*smoothstep(.16,.9,t)+grain*.59;
    bump+=rib*.004*t;
    float band=smoothstep(.69,.99,u);
    vec4 spots=texture2D(starmap,vec2(.18+.611*u,.427+.245*t));
    totalEmissiveRadiance+=warm*(.1+response*.67)*band*edge;
    totalEmissiveRadiance+=warm*(.41+response)*spots.g;
    totalEmissiveRadiance+=vec3(.026,.082,.112)*(.12+spots.b+band+.8*ivory);
  } else if(species<5.5){
    float bead=smoothstep(.882,.93,uvWhale.x);
    skin=mix(jade,milk,uvWhale.x);
    totalEmissiveRadiance+=mix(vec3(.021,.096,.129),warm*1.67,bead)*(.86+2.42*response);
  } else {
    // Naturally moving lids. A warm, striated iris is seen through the
    // convex cornea, with tiny reflections of the surface above it.
    float theta=uvWhale.y*6.283185;
    vec2 pt=uvWhale.x*vec2(cos(theta),sin(theta));
    float blink=pow(max(0.,cos(tideTime*.477+1.74)),432.);
    float lids=.431*(1.-blink)*pow(max(.0,1.-2.27*pt.x*pt.x),.73);
    float gap=abs(pt.y+.088*pt.x+.059*pt.x*pt.x)-lids;
    float openEye=(1.-smoothstep(-.011,.016,gap))*(1.-smoothstep(.638,.679,abs(pt.x)));
    float lid=(1.-smoothstep(.015,.102,abs(gap-.093)))*(1.-smoothstep(.46,.71,abs(pt.x)));
    vec2 sight=vec2((pt.x-.094-.051*sin(tideTime*.79))*1.394,pt.y+.023*cos(tideTime*.5)+.005);
    float r=length(sight),a=atan(sight.y,sight.x);
    float glint=1.-smoothstep(.043,.062,length(sight-vec2(.086,.151)));
    glint+=.79*(1.-smoothstep(.013,.024,length(sight-vec2(.173,.097))));
    float pore=sin(51.*a+7.*r)+.63*cos(79.*a-16.*r)+.37*sin(161.*a);
    float iris=smoothstep(.226,.249,r)*(1.-smoothstep(.343,.402,r));
    vec3 amber=mix(vec3(.91,.337,.051),vec3(.76,.59,.21),smoothstep(.255,.38,r));
    amber*=.74+.219*pore-.41*sin(a);
    vec3 sclera=mix(vec3(.001,.004,.014),vec3(.011,.032,.041),smoothstep(.21,.67,r));
    vec3 eye=mix(sclera,amber,iris);
    float skyGleam=smoothstep(.094,.39,sight.y+.43*sight.x*sight.x);
    float glancing=1.-smoothstep(.012,.064,abs(sight.y+.5*sight.x*sight.x-.221+.036*grit.r));
    vec3 cornea=vec3(.032,.113,.172)*(skyGleam+.43*glancing)+glint*vec3(2.,2.5,2.7);
    skin=mix(ink,jade,.35+.37*lid+grain*.49);
    skin=mix(skin,eye,openEye);
    totalEmissiveRadiance+=(cornea+amber*iris*(.55+response*.86))*openEye;
    bump+=.012*lid;
    wetness=mix(.49,.189,openEye);
    velvet=.012;
  }
  diffuseColor.rgb=skin;
  // Soft refraction of the rippled sea. The caustic field crosses the
  // body, fins and head without a texture seam at the shoulder.
  vec2 lightUV=vec2(restPoint.z,restPoint.x+restPoint.y*.49);
  float net=texture2D(pores,lightUV*.126+vec2(.028,-.014)*tideTime).b;
  float beam=1.-smoothstep(.009,.089,net+.06*grain);
  float skyWeight=smoothstep(-.51,1.17,restPoint.y);
  totalEmissiveRadiance+=vec3(.023,.16,.21)*skyWeight*beam*(.43+grit.r)*step(species,3.5);
  totalEmissiveRadiance+=vec3(.082,.17,.278)*skyWeight*skyWeight*.28;
`;function ru(e,t){const s=Object.assign(new It({roughness:.47,side:tt}),{photophores:t});return s.onBeforeCompile=i=>{Object.assign(i.uniforms,e,{starmap:{value:t},pores:{value:ji()}}),i.vertexShader=Pc+Fh+`attribute float organ;
`+i.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec3 flexed=bend(position,objectNormal,organ,uv);
        livingSkin=vec3(uv,organ);
        restPoint=position;
      `).replace("#include <begin_vertex>","vec3 transformed=flexed;"),i.fragmentShader=Pc+`
      uniform float tideTime,reply;
      uniform sampler2D starmap,pores;
    `+i.fragmentShader.replace("#include <color_fragment>",au).replace("#include <roughnessmap_fragment>","float roughnessFactor=wetness;").replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 dxSkin=dFdx(vViewPosition), dySkin=dFdy(vViewPosition);
        vec3 sx=cross(dySkin,normal), sy=cross(normal,dxSkin);
        float jacobian=dot(dxSkin,sx);
        vec3 relief=sign(jacobian)*(dFdx(bump)*sx+dFdy(bump)*sy);
        normal=normalize(max(abs(jacobian),1e-8)*normal+relief);
      `).replace("#include <opaque_fragment>",`
        float edgeLight=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
        outgoingLight+=vec3(.46,1.72,2.63)*velvet*edgeLight;
        #include <opaque_fragment>
      `)},s}function cu(e,t){const s=new Ct,i=new i2(new Float32Array(t),4);s.setAttribute("position",new r0(i,3,0)),s.setAttribute("bead",new r0(i,1,3)),s.computeBoundingSphere(),s.boundingSphere.radius+=1.2;const o=new gs,n={value:480},r=new Z({transparent:!0,depthWrite:!1,blending:ue,uniforms:{...e,pixels:n},vertexShader:Fh+`
      attribute float bead;
      uniform float pixels;
      varying float light;
      void main(){
        vec3 n=vec3(0.,1.,0.);
        vec3 p=bend(position,n,0.,vec2(0.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        float d=max(.01,gl_Position.w);
        gl_PointSize=clamp(4.3*bead*projectionMatrix[1].y*pixels/d,1.,142.);
        float flash=smoothstep(.4,.97,sin(tideTime*2.2+position.z*1.18-.25));
        light=(.16+reply*(.29+.48*flash))*exp(-.004*d*d);
      }
    `,fragmentShader:`
      varying float light;
      void main(){
        float g=pow(max(0.,1.-length(gl_PointCoord-.5)*2.),3.);
        gl_FragColor=vec4(1.,.482,.141,light*g);
      }
    `}),a=new si(s,r);return a.name="Light in the water",a.onBeforeRender=c=>{n.value=c.getCurrentViewport(o).w},a}function lu(e){const t=new ot;t.name="The lantern whale";const s={tideTime:{value:0},effort:{value:0},reply:{value:0}},{map:i,flares:o}=nu(e),n=new O(ou(e),ru(s,i));n.name="Indigo hide",n.receiveShadow=!0,t.add(n,cu(s,o));function r(a,c,l){s.tideTime.value=a,s.effort.value=c,s.reply.value=l}return{group:t,pose:r}}function hu(e,t,s){const i=new su(e),o=b();let n;e.current=(a,c,l)=>i.flow(a,c,l);function r(a,c){const l=o.copy(c.camera.position).sub(e.center).sub(e.site.position),u=l.length()<85&&a.near===e&&l.y<16;return u&&!n&&(n=lu(t),e.site.add(n.group),s(n.group)),n&&(n.group.visible=u,u&&(n.group.position.copy(i.position),n.group.rotation.y=i.heading,n.pose(i.time,i.effort,i.glow))),c.call=i.call,c.singer=u?i:void 0,i.sound(c,a)}return{path:i,update:r}}const oo=b(),Fc=b(),du=new K;function uu(e,t){return e.id!=="tide"?!1:(oo.subVectors(t,e.center).setLength(e.radius),Bs(e,Fc).sub(e.center).setLength(e.radius),oo.distanceToSquared(Fc)>=3025)}function fu(e){const{smoothstep:t}=L,s=L.euclideanModulo(e,4.8),i=(o,n)=>t(s,o,o+.095)*(1-t(s,o+n-.16,o+n));return Math.max(i(.4,.32),i(1.06,.32),i(1.72,1.18))}class pu{watch;song={clock:0,calling:!1,reply:-1,strength:0,pan:0,step:0,age:0};firstReply=!1;get state(){return this.watch?{...this.watch}:void 0}restore(t,s,i){this.firstReply=!1,this.song.calling=!1,this.watch=kd(t,s,i)}shade(t){const s=this.watch;!s||!this.song.calling||(t?s.dark>=0&&(s.dark<xc&&(s.step=s.step===2?1:s.step+1,s.age=0),s.dark=-1):s.dark=0)}update(t,s,i,o){if(this.firstReply=!1,t.landed?.id!=="tide"||!uu(t.landed,t.pos)){this.watch=void 0;return}const n=this.watch??={muster:0,step:0,age:0,dark:-1,reply:-1},r=s.phase===3&&!o;n.muster=Math.min(16,n.muster+i),n.age=Math.min(90,n.age+i),n.reply>=0?n.reply=Math.min(90,n.reply+i):!t.seated||!r?(n.step=0,n.dark=-1):n.dark>=0?(n.dark+=i,n.dark>=xc&&(n.dark=-1,n.step===2?(n.reply=0,this.firstReply=!0,n.step=3):n.step=0,n.age=0)):n.age>7&&(n.step=0);const a=this.song;return a.clock=Math.max(0,s.time%80-60),a.calling=r&&n.reply<0,a.reply=n.reply,a.step=n.step,a.age=n.age,oo.set(-2.2,.8,-8.8).applyQuaternion(t.rot).add(t.pos).sub(s.camera.position),a.strength=L.smoothstep(n.muster,.1,2.4)*(1-L.smoothstep(oo.length(),14,57)),oo.applyQuaternion(du.copy(s.camera.quaternion).invert()),a.pan=L.clamp(oo.x/Math.max(2.5,oo.length()),-1,1),a}get muster(){return this.watch?.muster??0}}const{sin:Ft,cos:Fe,pow:Fo,PI:Ds}=Math;function mu(e){const t=new Ct,s=[],i=[],o=[],n=[];function r(c,l,h,u,d){for(let f=0;f<=l;f++)for(let p=0;p<=c;p++){const m=p/c,y=f/l,g=s.length/3;s.push(...d(m,y,0)),i.push(...d(m,y,1)),o.push(m,y,h,u),p&&f&&n.push(g-c-2,g-c-1,g,g-c-2,g,g-1)}}r(16+4*e,10,0,0,(c,l,h)=>{const u=2*Ds*c+.5*l,d=(.43+.024*Fe(u*8))*Fo(Ft(Ds*l),.66)*(1.18-l*.62+h*.14);return[Fe(u)*d,-.83+2.39*l,.84*d*Ft(u)]});const a=8;for(let c=0;c<a;c++){const l=2*Ds*c/a,h=.91+.09*Fe(c*3.1+.1);r(4+e*2,9+e,1,c,(u,d,f)=>{const p=.56*Ft(d*2.5-.54),m=Fo(Ft(Ds*d),.48),y=l+p+(u-.5)*(.42+.44*m)*(1-f*d*.31),g=.043*(.6+.4*Fe(Ds*4*u))*m,v=1-Math.abs(u-.5)*.64,x=.22+m*(.55-.14*d)+g+f*Fo(d,1.4)*(.64+.47*h),w=-.26+2.45*(.71+.29*v)*d*h-f*(.49+.33*Fe(c*3.1))*d*d*d;return[Math.cos(y)*x,w,Math.sin(y)*x]}),r(2,24+e*6,2,c,(u,d,f)=>{const p=4.33+1.67*Fe(c*1.9)+.91*Ft(c)+f*2.41,m=l+.96*Ft(d*3+c)+Ft(d*6+c)*.29,y=(.021+.084*(1-d)**4+.022*Ft(Ds*d)**2+.098*Fo(Math.max(0,Ft(Ds*Fo(d,10))),1.6))*(1-d**29),g=.22+.67*d+f*.55*d+.216*Ft(d*10+c),v=(u-.5)*y;return[Fe(m)*g-Ft(m)*v+d*d*.92,-.27-d*p,Ft(m)*g+v*Fe(m)+.47*Ft(4*d)*d]}),c%2!==0&&r(4,18,3,c,(u,d,f)=>{const p=l-.26+d*1.29+.19*Ft(d*9),m=(u-.5)*(.94*Ft(d*Ds)+.105),y=.28+(.81+f*.52)*Fo(d,.8)+.15*Ft(6*d)+.091*Ft(Ds*d)*Fe(12.566*u);return[Fe(p)*y+Ft(p)*m,-.31-d*(2.81+.73*Fe(c*2)+.34*u),Ft(p)*y-Fe(p)*m]})}return t.setAttribute("position",new it(s,3)),t.setAttribute("openSail",new it(i,3)),t.setAttribute("tuft",new it(o,4)),t.setIndex(n),t}const gu=`
  #include <fog_pars_vertex>
  attribute vec3 openSail;
  attribute vec4 tuft;
  attribute vec4 energy;
  uniform float clock;
  varying vec3 view;
  varying vec4 fabric;
  varying vec4 glow;
  void main(){
    float below=step(1.9,tuft.z);
    float phase=clock+energy.z+tuft.w*.14;
    float press=sin(phase*1.4+tuft.y*1.23);
    float ready=energy.y*(.98-.017*press);
    vec3 q=mix(position,openSail,ready);
    q.xz*=1.+press*(.044+.014*ready)*tuft.y;
    q.y+=.046*tuft.y*cos(phase*1.35);
    q.x+=.095*cos(phase*.84)*q.y;
    if(below>.5){
      float sway=tuft.y*(tuft.y+.15);
      q.y*=.88+.25*energy.w+.088*sin(energy.z*9.+tuft.w);
      q.x+=.3*sway*cos(phase*1.04-tuft.y*7.);
      q.z+=.42*sway*sin(phase*.81-tuft.y*4.);
      q.x+=.074*q.y*sin(phase*.49+tuft.y*13.);
      q.z+=.053*q.y*cos(phase*.62+tuft.y*14.);
    }
    vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(q,1.);
    view=mvPosition.xyz;
    glow=energy;
    fabric=tuft;
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }
`,yu=`
  #include <fog_pars_fragment>
  varying vec4 fabric;
  varying vec4 glow;
  varying vec3 view;
  uniform float clock;
  uniform float alpha;
  // Anti-aliased brush and the little papillae on each edge.
  float stroke(float d,float width,float aa){
    return 1.-smoothstep(max(0.,width-aa*.45),width+aa*.66,d);
  }
  float row(float phase,float on){
    return 1.-smoothstep(on,on+.075+fwidth(phase)*.29,abs(fract(phase)-.5));
  }
  void main(){
    // MSAA extrapolates past the tips of a subpixel ribbon. Bound the
    // material coordinates before evaluating powers on the thin edges.
    vec2 st=clamp(fabric.xy,0.,1.);
    float tissue=fabric.z;
    float fold=glow.y;
    float light=glow.x;
    float up=st.y;
    vec3 N=cross(dFdx(view),dFdy(view));
    N*=inversesqrt(max(1.e-20,dot(N,N)));
    float grazing=1.-min(1.,abs(dot(N,normalize(view))));
    float fresnel=grazing*grazing;
    float filament=sin(clock*1.11+glow.z+fabric.w*.39-up*5.)*.5+.5;
    // Blue opal in the lamplight, saffron and a hot silver edge in reply.
    vec3 blue=mix(vec3(.013,.34,.85),vec3(.06,.94,.88),glow.w);
    vec3 ember=mix(vec3(1.,.128,.041),vec3(1.,.492,.069),glow.w);
    vec3 base=mix(blue,ember,fold);
    vec3 pearl=mix(vec3(.41,.96,1.),vec3(1.,.76,.39),fold);
    vec3 body=vec3(.006,.026,.095)+base*(.065+.2*light);
    float ink=1.;
    vec3 c=body;
    float edge=abs(st.x-.5)*2.;
    float aa=min(.33,fwidth(edge));
    float gold=0.;
    if(tissue<.5){
      float band=sin(st.x*50.265+up*2.);
      float heart=smoothstep(.3,1.,.5+band*.5);
      float hot=pow(max(0.,sin(up*3.14159)),2.);
      c+=base*(.56+light*2.5)*hot*(.54+.44*heart);
      c+=pearl*(.23+light*1.86)*(heart*.216+.34*hot*hot);
      gold=.27*row(st.x*8.,.047);
    }else if(tissue<1.5){
      float fan=abs(fract(st.x*4.+.5)-.5);
      float pleat=.5+.5*cos(st.x*25.132);
      float side=stroke(1.-edge,.027,aa);
      float seam=stroke(edge,.016,aa);
      float curve=up*27.-edge*(2.1+.4*sin(8.*up+fabric.w));
      float fibres=row(curve,.026)*(1.-smoothstep(.07,1.6,fwidth(curve)));
      float sparks=row(up*15.+.63*fabric.w,.075)*stroke(1.-edge,.119,aa);
      float vein=stroke(fan,.021,2.*aa);
      float baseLight=.52*vein+.64*fresnel+side+.76*seam+sparks*1.6+.48*fibres;
      gold=(.48*side+.34*seam+sparks+vein*.11)*(.59+filament*.63);
      body=mix(body,base*.47,pleat*.37);
      c=body+base*(.09+.24*filament+.81*baseLight)*(.23+.87*light);
      c+=pearl*fresnel*(.12+.3*light);
      ink=min(.97,.17+.18*pleat+.43*fresnel+baseLight*.46);
    }else{
      float node=row(up*14.+glow.z-clock*.23,.061);
      float flash=pow(max(0.,cos(up*11.+glow.z*.35-clock*.86)),8.);
      gold=node*filament*.24+.37*pow(up,9.)+.31*flash;
      vec3 thread=mix(vec3(.004,.54,1.),vec3(.082,.16,1.),.46+.46*sin(fabric.w+glow.z));
      vec3 band=mix(base,thread,smoothstep(.06,.79,up+sin(fabric.w)*.23));
      c=band*(.13+light*.82)*(.39+.63*filament);
      c+=vec3(.058,.71,1.)*.324*flash;
      c+=pearl*node*(.053+light*.23);
      ink=.52+node*.13+flash*.19+.11*(1.-edge);
      if(tissue>2.5){
        float rib=row(st.x*10.+.53*sin(9.*up),.046);
        float fringe=smoothstep(.83,.985,edge);
        gold=gold*(.21+rib*.43)+.12*fringe;
        ink=.23+rib*.24+fringe*.38;
        c*=.78+rib*.49;
      }
    }
    c+=gold*(.42+1.72*light)*pearl;
    gl_FragColor=vec4(min(c,vec3(10.)),ink*alpha*smoothstep(.012,.21,length(view)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function vu(e,t,s,i){const o=mu(t),n=new ke(new Float32Array(e*4),4).setUsage(Yt);o.setAttribute("energy",n);const r=new vs(o,new Z({vertexShader:gu,fragmentShader:yu,uniforms:{...tc.clone(ec.fog),clock:s,alpha:i},side:tt,forceSinglePass:!0,transparent:!0,depthWrite:!1,fog:!0}),e);r.name="Nacre and silk",r.instanceMatrix.setUsage(Yt),r.frustumCulled=r.castShadow=r.receiveShadow=!1,r.renderOrder=1;const a={value:0},c={value:0},l={value:0},h={value:0},u=xu(t,r,n,{clock:s,alpha:i,wet:a,code:c,age:l,still:h});return{mesh:r,energy:n,lights:u,wet:a,code:c,age:l,still:h}}function xu(e,t,s,i){const o=new ii,n=[],r=[],a=Ht(74125);n.push(0,.81,0),r.push(0,0,4.61,1);for(let d=0;d<125+94*e;d++){const f=a()*6.28,p=.31+a()**1.47*1.63,m=a();n.push(Fe(f)*p,m,Ft(f)*p);const y=d%19===0;r.push(a(),a(),y?1.4+a()*2.9:.025+.073*a()**2,y?.115:.41+a())}o.setAttribute("position",new it(n,3)),o.setAttribute("seed",new it(r,4)),o.setAttribute("animal",t.instanceMatrix),o.setAttribute("energy",s),o.instanceCount=t.count;const c={value:1},l=new gs,h=new Z({transparent:!0,depthWrite:!1,blending:ue,uniforms:{...i,pixels:c},vertexShader:`
      uniform float clock,alpha,wet,pixels,code,age,still;
      attribute mat4 animal;
      attribute vec4 energy;
      attribute vec4 seed;
      varying vec3 pigment;
      varying float strength;
      void main(){
        vec3 p=position;
        float rise=fract(p.y+clock*.043+energy.z);
        float angle=clock*.43+.51*energy.z+seed.y*1.93+rise*5.;
        float beat=.73+.27*sin(angle*3.+p.z*2.-.36*clock);
        float deep=1.-rise;
        float hot=energy.x;
        float gain=alpha*seed.w;
        if(seed.z>4.){
          pigment=mix(vec3(.044,.53,.94),vec3(1.,.26,.019),energy.y);
          gain*=.064+hot*.239;
        }else if(float(gl_InstanceID)<code && code<3. && seed.z<1. && seed.x<.36){
          // Each of the first two animals holds its own light above
          // the crests until the next knock, even when the helm dips.
          float seen=code-float(gl_InstanceID)<1.5?smoothstep(0.,.51,age):1.;
          p.xz*=.45+.09*beat;
          p.y=1.41+seen*(1.63*seed.y+seed.x*2.+.27)+.24*beat;
          pigment=vec3(1.,.49+.23*seed.y,.062);
          gain*=beat*seen*mix(.31,1.,smoothstep(.07,.61,seed.y));
          if(still>.5)p.y=2.+.88*seed.y;
        }else{
          float spiral=angle+.56*deep;
          p.xz=mat2(cos(spiral),sin(spiral),-sin(spiral),cos(spiral))*p.xz;
          p.xz+=deep*vec2(.49+.54*sin(angle),.22+.38*cos(angle));
          p.y=-.38-(5.14+energy.y*4.+.86*seed.y)*deep;
          p.xz*=.73+deep*.79;
          pigment=mix(vec3(.023,.74,1.),vec3(1.,.61,.15),smoothstep(.19,.91,rise+seed.x*.34)*energy.y);
          gain*=(.12+.88*wet)*smoothstep(0.,.14,rise)*(1.-smoothstep(.8,1.,rise));
          gain*=beat*beat*(.41+hot*.64);
        }
        vec4 point=modelViewMatrix*animal*vec4(p,1.);
        float d=max(.01,-point.z);
        float size=seed.z*pixels*projectionMatrix[1].y*length(animal[0].xyz)/d*.5;
        gl_PointSize=clamp(size,1.35,216.);
        strength=gain*min(1.,size)*exp(-.0062*d*d*wet)*smoothstep(.36,1.91,d);
        gl_Position=projectionMatrix*point;
        if(strength<.003)gl_Position=vec4(2.,2.,2.,1.);
      }
    `,fragmentShader:`
      varying vec3 pigment;
      varying float strength;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float r=dot(p,p);
        float halo=exp2(-4.9*r)*(1.-smoothstep(.59,1.,r));
        gl_FragColor=vec4(pigment,strength*halo);
      }
    `}),u=new si(o,h);return u.name="A light in the plankton",u.frustumCulled=!1,u.onBeforeRender=d=>{c.value=d.getCurrentViewport(l).w},u}const Ms=[1,.51,.077],Ro=[1,.85,.52],Vo=[.066,.7,1],bu=[.018,.29,.78],Qr=[.48,.94,1];function wu(e,t){const s=[],i=[],o=[],n=[],r=Ht(710),a=()=>r()-.5,c=[.82,1,1.25][t],l=[5.17,6.7,8.51,10.9,13.11];function h(z,P,R,B,$=0,D=-1,E=0){const Q=D===-1?Math.floor(r()**1.37*5):D,N=r()<.71,W=e[N?(Q+2*Math.floor(r()*2))%4:Math.floor(r()*e.length)],I=l[Q]+(E?0:r()*1.84)-.38,X=E?E-I:2.46+r()*1.34,et=a(),dt=a(),ct=R/c;s.push(z.x,z.y,z.z),i.push(W.x+et*W.radius,.94+W.radius*r(),W.z+dt*W.radius),o.push(I,X,r(),$),n.push(ct*P[0],ct*P[1],ct*P[2],B)}const u=b();function d(z,P,R=1,B=0){for(let $=1;$<z.length;$++){const D=z[$-1],E=z[$],Q=Math.ceil(D.distanceTo(E)*15*c);for(let N=0;N<Q;N++){const W=(N+.3*r())/Q;u.lerpVectors(D,E,W),u.y+=W*(1-W)*4*B;const I=r(),X=I<.29,et=X?.49:.038;u.x+=et*a(),u.y+=et*a(),u.z+=et*a(),h(u,P,(X?.29:1.05)*(r()**2+.21)*R,X?.098:.154,1),I>.966&&h(u,P,.31*R,.82,2)}}}function f(z,P,R,B,$,D=0){const E=b().subVectors(P,z).cross(b().subVectors(R,z)).length()*.5,Q=Math.round(E*c*24);for(let N=0;N<Q;N++){const W=Math.sqrt(r()),I=r(),X=1-W,et=W*I,dt=W-et;u.copy(z).multiplyScalar(X).addScaledVector(P,et).addScaledVector(R,dt),u.z+=D*27*X*et*dt;const ct=Math.cos(39*X+.85*dt),nt=r()<.19,Tt=$*(.46+r()*.58+.23*ct);nt?h(u,B,.083*Tt,.84+r()*.62,2):h(u,B,.76*Tt*(1.4-et),.095+.094*r(),0)}}function p(z,P,R,B=0){const $=B?4:Math.floor(r()*3);h(z,P,2.1,R,3,$,B),h(z,P,.29,R*1.19,2,$,B)}const m=b(-13,8.4,-32),y=b(-7.85,4.49,-30.1),g=b(9.4,9.06,-32.6),v=b(3.81,4.78,-30.33),x=b(-1.48,7.21,-29.8),w=b(-.62,4.63,-30.2),M=b(-2.61,15.03,-32.6),k=b(-1.42,7.64,-31.5),C=b(-9.19,8.48,-32.08),_=b(6.32,9.36,-33.18),A=b(-5.95,10.6,-31.5),V=b(1.38,11.48,-31.8),F=b(-7.02,15.27,-33.15),j=b(-4.44,14.41,-32.86),T=b(-2.47,14.08,-32.62);f(m,y,x,Ms,.77),f(x,y,w,Ro,.34),f(w,x,v,Ms,.72),f(v,x,g,Ms,1.22),d([m,y,w,v,g,x,m],Ms,1.69),d([y,x,v],Ro,.84),d([m,x,g],Ro,.61,-.19),f(M,A,k,bu,.62,1.51),f(A,k,C,Vo,.84,1.03),f(M,V,k,Vo,.89,.96),f(k,V,_,Qr,.49,.78),f(M,j,F,Ms,.81),f(M,T,j,Ro,.76),d([C,A,M,V,_,k,C],Qr,1.38),d([A,k,V],Vo,.84),d([M,k,x],Ro,1.42),d([M,F,j,T],Ms,1.11),d([m,C,k,_,g],Vo,.52);for(const z of[m,y,x,g,v])p(z,Ms,1.17+.94*r());for(const z of[M,_,C,A,k,V])p(z,Qr,1.37+1.18*r());p(b(2.64,9.09,-31.07),Ms,3.04,16.53),p(b(4.16,9.33,-31.28),Ro,2.42,17.56);for(let z=0;z<6;z++){const P=r(),R=z%2?-1:1,B=b(-15-6*P,4.24+.6*P,-34+R*4),$=b(-11.61,4.1+1.03*P,-33+R*3.1),D=b(4*P,4.22+a()*.4,-31+R*1.66);d([B,$,D],z%3===0?Vo:Ms,.21+.3*P,a()*.45)}for(let z=0;z<1093*c;z++){const P=r(),R=r(),B=r()<.38;u.set(P*37-22,B?4-2.98*R:3.64+r()*12.88,-31+a()*11);const $=r()**3;h(u,B||R<.61?Ms:Vo,.142+.49*$,.084+.139*$)}const S=new Ct;return S.setAttribute("position",new it(s,3)),S.setAttribute("launch",new it(i,3)),S.setAttribute("seed",new it(o,4)),S.setAttribute("hue",new it(n,4)),S}const Mu=`
  attribute vec3 launch;
  attribute vec4 seed;
  attribute vec4 hue;
  uniform float pixels,clock,reply,reduced,alpha;
  varying vec4 energy;
  varying float kind;
  void main(){
    float age=reply-seed.x;
    float u=clamp(age/seed.y,0.,1.);
    float progress=smoothstep(0.,1.,u);
    float haze=step(1.5,seed.w);
    float phase=6.28*seed.z;
    float life=alpha*smoothstep(.01,.66,age);
    vec3 target=position;
    target.y=5.+(target.y-4.5)*.885;
    // A slow rise and a common swell for the hull. The little points
    // stay in formation after the last note, even while a swimmer moves.
    target.y+=.18*sin(.64*clock+.103*position.x);
    target.x+=.41*cos(.47*clock);
    target.z+=.38*cos(.61*clock+target.y*.17);
    float flutter=step(seed.w,.5);
    target+=flutter*vec3(.104*sin(.86*clock+phase),.08*cos(1.37*clock-phase),.13*cos(.58*clock+phase));
    vec3 q=target;
    if(reduced<.5){
      float roll=phase+u*7.38;
      float spring=sin(u*3.14159);
      vec3 drift=vec3(1.64*cos(roll),1.23*sin(roll),cos(roll*.82)*.85);
      float side=sign(launch.x);
      drift.x+=side*(1.18+.068*abs(launch.x))+sin(phase)*1.44;
      drift.y+=3.24+sin(phase-.7)*1.95-1.2*progress;
      q=mix(launch,target,progress)+drift*spring;
      life*=mix(1.,smoothstep(.54,1.,progress),haze);
    }else{
      life*=smoothstep(.48,1.,progress);
    }
    vec4 eye=modelViewMatrix*vec4(q,1.);
    float d=max(.01,-eye.z);
    float size=.5*hue.w*pixels*projectionMatrix[1].y/d;
    float att=clamp(size,0.,1.);
    float wave=.76+.24*sin(clock*1.77+phase+q.x*.34+q.y*.86);
    float shimmer=mix(1.,wave*wave,1.-reduced);
    float intensity=mix(.51+.86*shimmer,1.13+.13*shimmer,step(2.5,seed.w));
    float flux=mix(.085+.19*shimmer,intensity,smoothstep(.15,1.,progress));
    life*=smoothstep(.52,3.,d)*(1.-smoothstep(47.,89.,d));
    vec3 color=mix(vec3(.94,.48,.14),hue.rgb,smoothstep(.08,.81,progress));
    energy=vec4(color,life*flux*att);
    kind=seed.w;
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(size,1.47,212.);
    if(life<.005)gl_Position=vec4(3.,3.,3.,1.);
  }
`,ku=`
  varying vec4 energy;
  varying float kind;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    float glow=exp2(-2.33*r)*(1.-smoothstep(.39,1.,r));
    if(kind>1.5)glow=exp2(-5.81*r)*(1.-smoothstep(.57,1.,r));
    if(kind>2.5){
      vec2 q=abs(p);
      float spike=exp2(-97.*min(q.x*1.3,q.y))*(1.-smoothstep(.01,.92,sqrt(r)));
      glow=exp2(-362.*r)*7.+exp2(-35.*r)+spike*1.36;
    }
    gl_FragColor=vec4(energy.rgb,energy.a*glow);
  }
`;function zu(e,t,s,i){const o={value:1},n={value:-1},r={value:0},a=new gs,c=new Z({depthWrite:!1,transparent:!0,blending:ue,vertexShader:Mu,fragmentShader:ku,uniforms:{pixels:o,clock:s,reply:n,reduced:r,alpha:i}}),l=new si(wu(e,t),c);l.name="The sky they carried",l.renderOrder=1,l.frustumCulled=l.visible=!1,l.onBeforeRender=d=>{o.value=d.getCurrentViewport(a).w};const h=b();function u(d,f,p,m,y,g,v){return l.visible=d>4.73,l.visible?(n.value=d,r.value=f?1:0,l.position.copy(p),l.quaternion.copy(m),h.set(-1.25,9.34,-31.71).applyQuaternion(m).add(p).sub(y),d>=8&&h.normalize().dot(g)>v):!1}return{mesh:l,update:u}}const{sin:to,cos:Ca}=Math,{smoothstep:Pn}=L,Rc=2.399963;function Su(e){const t=Ht(417),s=[[-2.2,-8.8,1.24],[4.7,-8.42,.965],[-5.66,-12.88,.67],[.35,-14.7,.69],[7.86,-4.51,.56],[-8.77,-1.2,.73],[-4.38,8.49,.93],[3.72,10.42,1.05],[8.19,1.91,.68],[9.93,6.18,.54],[-8.27,3.75,.87],[-10.2,-7.9,.96],[-1.51,13.94,1.09],[5.92,16.46,.88],[1.49,18.62,.755],[-6.17,17.9,.949]];return Array.from({length:e},(i,o)=>{const n=13.4+17.6*Math.pow(Math.max(0,(o-10)/(e-10)),.78),[r,a,c]=s[o]??[to(o*Rc)*n,Ca(o*Rc)*n,.37+t()**1.2*.68];return{x:r,z:a,radius:c,delay:Math.hypot(r+2.2,a+8.8)*.099+o*.014,seed:t()*6.28,tint:t()}})}function Au(e,t,s){const i=[21,32,43][t],o=Su(i),n={value:0},r={value:0},a=vu(i,t,n,r),c=new ot;c.name="Paper fleet";const l=zu(o,t,n,r);c.add(a.mesh,a.lights,l.mesh),e.group.add(c);const h=b(),u=b(),d=b(),f=b(),p=b(),m=b(),y=new Gt,g=new K,v=b(),x=b(),w=s.sails.value.length;let M=0,k=-1,C=0,_=0,A=!1,V=0,F=0;function j(R,B,$,D){$?(M=1,k=$.reply,C=$.age,_=$.step,A=$.calling,V=$.clock,F=D,f.subVectors(R.pos,e.center).setLength(e.radius),u.copy(f).normalize(),p.set(1,0,0).applyQuaternion(R.rot).projectOnPlane(u).normalize(),m.crossVectors(u,p).normalize()):M=B.dt?Math.max(0,M-B.dt*.5):0;const E=d.subVectors(B.camera.position,e.center).distanceTo(f);if(c.visible=M>0&&E<74&&R.near===e,s.sailCount.value=c.visible?w:0,!c.visible)return!1;const Q=B.reduced?18:B.elapsed??B.time;n.value=Q,a.mesh.renderOrder=R.wet?3:1,a.lights.renderOrder=R.wet?4:1,a.wet.value=R.wet?1:0,a.code.value=_,a.age.value=C,a.still.value=B.reduced?1:0,r.value=Pn(M,0,.8)*(1-Pn(E,43,74));const N=A?fu(V):0,W=_===3,I=S.setFromRotationMatrix(y.makeBasis(p,u,P.copy(m).negate()));B.camera.getWorldDirection(x);const X=Math.atan(.81/B.camera.projectionMatrix.elements[5]),et=Ca(X);let dt=l.update(k,B.reduced,f,I,d,x,et);for(let ct=0;ct<i;ct++){const nt=o[ct],Tt=Q*.36+nt.seed,fe=W?Pn(k-nt.delay,-.2,1.7):0,Ut=_>ct?1:0,Je=W?.77+.19*Ca(Q*1.84+nt.seed):.094+.11*to(Tt)**2+.78*N,_o=_===1+ct?1-Pn(C,.04,.61):0,Sn=W?.65*Je+fe*.44:Ut?.74+.43*_o:Je*(ct<4?1:.55),Se=W?fe:Ut*.53+.063*N,Br=B.reduced?.024:.061*to(2.5*Tt),Co=nt.x+.32*to(1.2*Tt),An=nt.z+.27*Ca(Tt*.86);d.copy(f).addScaledVector(p,Co).addScaledVector(m,-An),h.copy(d).normalize();const To=Pn(F,.36+nt.delay,2.85+nt.delay),bt=Na(h,B.time);if(d.copy(h).multiplyScalar(e.radius+bt+Br+nt.radius*(.42*fe-.24*(1-fe)+.17*Ut+.12*N-2.23*(1-To))),ct<w){const bs=P.copy(d).addScaledVector(h,nt.radius*.78);s.sails.value[ct].set(bs.x,bs.y,bs.z,nt.radius*(.88+.48*Se));const _n=r.value*To*(.034+Sn*(.48+.32*Sn));s.sailColor.value[ct].set(.048+.952*Se,(.68+.31*nt.tint)*(1-Se)+(.22+.19*nt.tint)*Se,1-.94*Se,0).multiplyScalar(_n)}if(g.copy(I),g.premultiply(T.setFromUnitVectors(u,h)),g.multiply(T.setFromAxisAngle(Y,Math.atan2(-Co,-An)+.1*to(1.47*Tt))),g.multiply(T.setFromAxisAngle(z,.037*to(Tt*2.3))),v.setScalar(nt.radius*(1+.047*to(Tt*2.9))),y.compose(d,g,v),a.mesh.setMatrixAt(ct,y),a.energy.setXYZW(ct,Sn,Se,nt.seed,nt.tint),!dt&&To>.74){const bs=P.copy(d).addScaledVector(h,nt.radius*.57).add(e.center).sub(B.camera.position);dt=bs.length()<nt.radius*25&&bs.normalize().dot(x)>et}}return a.mesh.instanceMatrix.needsUpdate=a.energy.needsUpdate=!0,dt}const T=new K,S=new K,z=b(1,0,0),P=b();return{root:c,update:j}}function _u(e,t,s){let i,o=!1;return{update(n,r,a,c){a&&!i&&(i=Au(e,t,s)),o=i?.update(n,r,a,c)??!1},get framed(){return o}}}const es=1059123,ai=2515298,Xr=4692874,Y0=16032574,Yr=13358013,H0=16773074,Hr=16775389,Vc=1381155,Cu=0,Gr=1,Bc=2,Ii=3,Tu=4,jc=5,G0=6,Ta=.113;function Pu(e){const t=new Zs,s=b(),i=new J;function o(a,c,l,h,u,d=1){return t.vertex(s.set(a,c,l),i.set(u).multiplyScalar(d),h)}function n(a,c,l,h,u,d,f=1){const p=o(...a,u,d,f*.74);o(...c,u,d,f),o(...l,u,d,f*1.15),o(...h,u,d,f),t.quad(p,p+1,p+2,p+3)}function r(a,c,l){const h=e===0?12:16,u=t.p.length/3;for(let d=0;d<c.length;d++){const[f,p,m,y]=c[d];for(let g=0;g<h;g++){const v=Wt*g/h,x=Math.cos(v),w=o(m*Math.sin(v),p+y*x,f,a,l(d,x),.91+.09*x);if(d){const M=u+(d-1)*h+(g+1)%h;t.quad(w-h,w,M+h,M)}}}}r(Cu,[[-.121,.006,.004,.003],[-.099,.003,.029,.022],[-.067,-.003,.048,.043],[-.034,-.006,.063,.057],[.006,-.003,.07,.064],[.039,.002,.065,.061],[.065,.016,.053,.049],[.083,.022,.029,.036],[.091,.038,.005,.006]],(a,c)=>c>.12?a<4?ai:es:a>=5?Y0:c>-.64?Yr:H0),r(Ii,[[.017,.051,.016,.018],[.028,.058,.041,.041],[.046,.064,.054,.053],[.07,.065,.058,.056],[.091,.064,.054,.051],[.106,.062,.045,.043],[.12,.057,.031,.026],[.127,.056,.011,.009]],(a,c)=>c>.68?ai:c>.285?a>1&&a<6?Hr:Xr:c>-.3?es:c<-.82?Y0:H0);for(const a of[-1,1]){const c=[-.017,.057,.115],l=[.017,.057,.115],h=[0,.058,.173],u=[0,.057+a*.014,.116],d=o(...c,a>0?Ii:G0,es);o(...u,a>0?Ii:G0,a>0?9396291:Y0),o(...l,a>0?Ii:G0,es),o(...h,a>0?Ii:G0,Vc),t.idx.push(d,d+1,d+3,d+1,d+2,d+3,d+2,d,d+3)}for(const a of[-1,1]){let c=function(m,y,g){const v=b(...y).sub(b(...m)).normalize(),x=b(1,0,0).cross(v).normalize().multiplyScalar(g),w=b().crossVectors(x,v),M=t.p.length/3;for(let k=0;k<3;k++){const C=Wt*k/3,_=x.clone().multiplyScalar(Math.sin(C)).addScaledVector(w,Math.cos(C));for(const F of[m,y])o(F[0]+_.x,F[1]+_.y,F[2]+_.z,Tu,8864553);const A=M+k*2,V=M+(k+1)%3*2;t.quad(A,A+1,V+1,V)}};const l=[[-.004,.0165,10446116],[.001,.015,Y0],[.003,.014,Vc],[.007,.01,592148],[.009,4e-4,es]],h=t.p.length/3,u=e===0?7:10,d=(m,y,g)=>[a*(.046+.888*g-.46*m),.071+y,.097+.46*g+.888*m];for(let m=0;m<l.length;m++){const[y,g,v]=l[m];for(let x=0;x<u;x++){const w=Wt*x/u,M=o(...d(Math.cos(w)*g,Math.sin(w)*g,y),jc,v);if(m){const k=h+(m-1)*u+(x+1)%u;t.quad(M-u,M,k+u,k)}}}n(d(.001,.005,.009),d(.005,.009,.009),d(.009,.005,.009),d(.005,.001,.009),jc,Hr,3.1),n([a*.012,.102,.088],[a*.005,.109,.047],[a*.009,.145+.006*a,-.001],[a*.028,.117,.064],Ii,ai),n([a*.033,.088,.049],[a*.042,.096,.028],[a*.028,.104,-.012],[a*.019,.09,.036],Ii,Xr);const f=[[.036,.029,.053,-.052],[.086,.035,.063,-.087],[.134,.044,.075,-.096],[.177,.052,.067,-.085],[.213,.056,.058,-.069],[.248,.058,.036,-.066],[.303,.05,-.019,-.061],[.339,.038,-.064,-.072]];for(let m=0;m<f.length;m++){const[y,g,v,x]=f[m],w=m>4;for(let M=0;M<7;M++){const[k,C,_]=[[0,0,w?es:ai],[.23,.016,w?es:Xr],[.56,.019,w?ai:H0],[.84,.004,w?es:Yr],[1,-.003,es],[.51,-.008,w?ai:Hr],[.17,-.006,w?es:Yr]][M],A=o(y*a,g+C*(1-m*.117),v+(x-v)*k,Gr,_);if(m){const V=M===6?A-6:A+1;t.quad(A-7,A,V,V-7)}}}for(let m=0;m<10;m++){const y=m/9,g=.052+.209*y,v=.03+.024*Math.sin(1.9*y),x=g+.034+.06*y*y,w=-.109-.045*Math.sin(3.14*y)+.038*y,M=v-.026-.011*y*y,k=m<3?ai:m%2?1126970:2511188;for(const[C,_,A]of[[0,0,.023],[1,.55,.022],[2,.89,.016],[3,1,.003]]){const V=g+(x-g)*_,F=v+(M-v)*_*_,j=-.01+(w+.01)*_,T=o(a*(V-A),F-.002,j-.008,Gr,k,.69);o(a*(V+A),F,j+.005,Gr,k,1.1),C&&t.quad(T-2,T-1,T+1,T)}}for(let m=0;m<4;m++){const y=m*.017,g=m===3?es:m===2?H0:ai,v=-.176-.022*m;n([a*y*.154,.014,-.069],[a*(y+.018)*.28,.009,-.071],[a*(y+.018),-.009,v+.029],[a*y*.826,-.013,v+.034],Bc,g),n([a*y*.826,-.013,v+.034],[a*(y+.018),-.009,v+.029],[a*(y+.021),-.017,v+.006],[a*(y+.012),-.019,v],Bc,g)}const p=[.028*a,-Ta+.004,.009];c([.028*a,-.04,-.012],[a*.027,-.071,-.032],.006),c([a*.027,-.071,-.032],p,.005);for(const m of[-1,0,1])c(p,[.028*a+m*.017,-Ta+.003,.056-.008*Math.abs(m)],.0031);c(p,[.032*a,-Ta+.003,-.032],.003)}return t.geometry}const Fu=`
  attribute vec4 stroke, look;
  mat2 joint(float a){
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
  }
  void bird(inout vec3 p,inout vec3 n){
    float part=uv.x;
    float rest=stroke.z;
    if(part<.5)return;
    if(part<1.5){
      float side=sign(p.x);
      float span=abs(p.x);
      float wrist=smoothstep(.144,.227,span);
      // The wrist trails the shoulder on the upstroke. A separate rest
      // shape lays all the folded primaries along the bird's back.
      vec3 folded=vec3(side*(.061+.52*(p.y-.04)+.004*sin(span*13.)-.032*smoothstep(.117,.357,span)),
                       .032-p.z*.305-.247*span,.055-.49*span+.775*p.z);
      vec3 upright=normalize(vec3(side*1.06*n.y,-side*1.26*n.x-.79*n.z,-side*.5*n.x+.4*n.z));
      mat2 flex=joint(side*stroke.y*wrist);
      mat2 flap=joint(side*stroke.x);
      vec2 elbow=vec2(.178*side,.046),root=vec2(.044*side,.027);
      p.xy=elbow+flex*(p.xy-elbow);
      p.xy=root+flap*(p.xy-root);
      p.xy=mix(p.xy,folded.xy,rest);
      p.z=mix(p.z,folded.z,rest);
      n.xy=flap*flex*n.xy;
      n=normalize(mix(n,upright,rest));
    }else if(part<2.5){
      mat2 tilt=joint(stroke.w);
      vec2 root=vec2(0.,-.075);
      p.yz=root+tilt*(p.yz-root);
      n.yz=tilt*n.yz;
      p.x*=1.12-.41*rest;
    }else if(part>3.5&&part<4.5){
      mat2 tuck=joint(2.32*(1.-smoothstep(.08,.8,rest)));
      vec2 root=vec2(-.043,-.012);
      p.yz=root+tuck*(p.yz-root);
      n.yz=tuck*n.yz;
    }else{
      if(part>5.5){
        mat2 open=joint(look.z);
        vec2 hinge=vec2(.057,.114);
        p.yz=hinge+open*(p.yz-hinge);
        n.yz=open*n.yz;
      }else if(part>4.5){
        p.y=.071+(p.y-.071)*(1.-.96*look.w);
      }
      vec3 root=vec3(0.,.049,.061);
      mat2 nod=joint(look.y),turn=joint(-look.x);
      p-=root;
      p.yz=nod*p.yz;
      p.xz=turn*p.xz;
      p+=root;
      n.yz=nod*n.yz;
      n.xz=turn*n.xz;
    }
  }
`;function Ru(e,t){const s=Pu(t),i=new o2({side:tt,vertexColors:!0});i.onBeforeCompile=c=>{c.vertexShader=Fu+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec3 plumagePosition=position; bird(plumagePosition,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=plumagePosition;"),c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 totalEmissiveRadiance+=.085*diffuseColor.rgb;`)};const o=()=>new ke(new Float32Array(e*4),4).setUsage(Yt),n=o(),r=o();s.setAttribute("stroke",n),s.setAttribute("look",r);const a=new vs(s,i,e);return a.instanceMatrix.setUsage(Yt),a.name="Reed warblers",{flock:a,stroke:n,look:r}}const{cos:Z0,sin:oe}=Math,{lerp:Vu,euclideanModulo:P1}=L,ut=(e,t,s)=>b(.55*e+.8352*t,s,-.8352*e+.55*t),uo=ut(45.795,-3.264,.17+.69+.013+.0225+Ta),Cr=ut(49.04,-5.28,3.92),Bu=new xs([b(4.21,1.26,-10.42),b(6.44,2.39,-13.35),b(7.65,4.15,-18.94),b(10.21,5.79,-23.71),b(16.85,5.14,-29.23),b(22.82,3.62,-31.67),b(28.85,3.38,-32.74),b(31.23,2.39,-35.48),ut(49.73,3.41,1.29),ut(50.33,.12,.49),ut(49.35,-5.26,.79),ut(47.04,-6.77,1.36),ut(44.71,-7.294,2.55),b(18.07,4.34,-36.22),b(13.73,5.43,-31.19),b(10.67,4.91,-27.2),b(9.07,3.33,-22.44),b(6.16,2.77,-17.99),b(3.32,2.14,-14.85),b(2.64,1.66,-11.74)],!0),ju=new xs([ut(35,-14,16.46),ut(45,-15,17.94),ut(54,-9,21.6),ut(58,1,22.94),ut(55,11,21.33),ut(47,13,18.08),ut(40,6,15.81),ut(32,1,16.13),ut(23,1,18.32),ut(20,-5,20.41),ut(26,-10,19.77)],!0),$u=new xs([Cr,ut(46.57,-3.86,3.46),ut(44.32,.41,4.27),ut(44.7,4.41,5.57),ut(47.95,4.6,6.74),ut(50.34,1.31,6.62),ut(50.72,-2.98,5.03)],!0),Iu=new Sr(Cr,ut(47.69,-4.86,2.97),ut(46.12,-4.15,.998),uo),Bo=new Sr(uo,ut(46.3,-6.38,4.16),ut(51.13,-6.46,5.18),Cr),Fn={sailing:4.91,landing:1.38,rest:17.18,leaving:2.11};function Eu(){let e="sailing",t=1.21,s=0;const i=new Sr(Bo.v0.clone(),Bo.v1.clone(),Bo.v2,Cr);function o(r,a){const c=r/Fn[e];switch(e){case"sailing":return $u.getPoint(P1(c,1),a);case"landing":return Iu.getPoint(A1(1-Math.max(0,1-c)**1.36),a);case"rest":return a.copy(uo);case"leaving":return i.getPoint(A1(.36*c+.64*c*c),a)}}function n(r,a,c,l){const h=a.distanceTo(uo),u=l.distanceTo(uo)>11.4;s=u&&h>1.48&&h<10.37&&c<.45?s+r:0,t+=r;const d=h<1.17||h>12.16||h<4.19&&c>1.44||!u;if((e==="landing"||e==="rest")&&d&&(o(Math.min(t,Fn[e]),i.v0),i.v1.copy(Bo.v1),i.v1.y=Math.max(i.v0.y+1.13,Bo.v1.y),t=0,e="leaving",s=0),t>=Fn[e])switch(t-=Fn[e],e){case"sailing":s>.86&&(e="landing");break;case"landing":e="rest";break;case"rest":e="leaving",i.v0.copy(uo),i.v1.copy(Bo.v1);break;case"leaving":e="sailing";break}}return{advance:n,sample:(r,a)=>o(t+r,a),get folded(){return e==="rest"?1:e==="landing"?Rt(.79,1,t/Fn.landing):e==="leaving"?(1-Rt(0,.178,t))*Rt(1.32,1.08,i.v0.y):0},get flying(){return e==="leaving"||e==="landing"}}}function Du(e,t){const{flock:s,stroke:i,look:o}=Ru(6,t),n=Eu(),r={position:b(),rest:0,singing:0,time:0};s.boundingSphere=new Es(b(21,13,-31),42),e.site.add(s);const a=b(),c=b(),l=b(),h=b(),u=b(),d=b(),f=b(),p=new D0(0,0,0,"YXZ"),m=new K,y=new Gt,g=[1,.81,.754,.911,.886,.822],v=g.map(()=>new K);let x=!1,w=0;function M(C,_,A,V){const F=w+_;if(C===0)n.sample(_,A);else if(C<3)Bu.getPoint(P1((F-.7*(C-1))/17.43+.258,1),A),C===2&&(A.x+=.493+.19*oe(1.17*F),A.z+=.314*Z0(1.42*F),A.y+=.417+.26*Z0(.87*F));else{const P=C===3?0:C===4?-1:1;ju.getPoint(P1((F-Math.abs(P)*.948)/19.45+.31,1),A),A.x+=P*(1.42+.3*oe(.413*F)),A.z+=P*.95,A.y+=P*1.29+.711*oe(.73*F+C*2.14)}const T=(C===0?Rt(1.52,4.16,A.distanceTo(uo)):1)*(1-Rt(.7,4.62,A.distanceTo(a))),S=1-Rt(1.7,8.32,A.distanceTo(l)),z=Math.max(0,a.y+1.91-A.y)*T+6.22*S;if(A.y+=z*(1-V),C===1||C===2){const P=r.position,R=A.x-P.x,B=A.z-P.z,$=Rt(4.81,.74,R*R+B*B);A.y-=$*Math.max(0,A.y-P.y+.83)}return A}function k(C,_){if(a.subVectors(C.camera.position,e.center).sub(e.site.position),!e.site.visible||a.distanceToSquared(s.boundingSphere.center)>11025){s.visible=!1,r.rest=r.singing=0,x=!1;return}const A=Math.min(.12,Math.max(0,C.dt)),V=x&&A>0?c.distanceTo(a)/A:0;c.copy(a);const F=x?1-Math.exp(-A*13):1;x=!0,l.subVectors(_,e.center).sub(e.site.position);const j=C.reduced?.69:1;w+=A*j,r.time=w,n.advance(A*j,a,V,l),s.visible=!0;for(let T=0;T<s.count;T++){const S=T===0?n.folded:0;M(T,0,h,S),M(T,-.086,u,S),M(T,.086,d,S);const z=f.subVectors(d,u).normalize(),P=(h.x-u.x)*(d.z-h.z)-(h.z-u.z)*(d.x-h.x),R=Math.atan2(P*23,1),B=oe(w*.79+T*1.71),$=Rt(-.42,.63,oe(w*1.713+T*2.31)+.26*B),D=(T===0&&n.flying?1:Math.max(1-$,.85*z.y,Rt(5,2.32,h.distanceTo(a))))*(1-S),E=Wt*(w*(3.81+.1*T)+T*.24)+.21*B,Q=.129+.043*B+.814*oe(E)*D,N=-.24+(.44*oe(E-1.18)-.14*oe(E))*D,W=.047*oe(.64*E)*D+S*(-.13+.19*oe(w*3.6)+.12*B);i.setXYZW(T,Q,N,S,W);const I=S*(.54*Math.tanh(4*B)+.29*oe(3.5*w)),X=S*A1(3.2*oe(w*1.21)-1.85)*(.5+.5*oe(23.7*w));o.setXYZW(T,I+.084*B,S*(.16*oe(w*4.71)-.22*X),X*.27,Rt(.992,1,Z0(w*2.38+T*3.14)));const et=Vu(Math.atan2(z.x,z.z),.435,S),dt=C.reduced?.56:1;p.set((-Math.asin(L.clamp(z.y,-.92,.92))-.029+.058*D*Z0(E))*(1-S),et,(R*.68+.051*B)*dt*(1-S)),v[T].slerp(m.setFromEuler(p),F);const ct=h.distanceTo(a),nt=Rt(5.46,6.77,h.distanceTo(l))*Rt(.57,1.12,ct)*(1-Rt(79,103,ct));h.y+=.019*oe(E-.41)*D*dt,T===0&&(r.position.copy(h),r.rest=S*nt,r.singing=X*nt),y.compose(h,v[T],f.setScalar(g[T]*Math.max(1e-4,nt))),s.setMatrixAt(T,y)}s.instanceMatrix.needsUpdate=i.needsUpdate=o.needsUpdate=!0}return Object.assign(k,{visitor:r})}const Zr={vale:b(0,-185,0),tide:b(218,335,-850),rift:b(-452,217,-544),ember:b(-1350,300,-1040),relay:b(638,175,262),solar:ie.clone().add(b(-3.7,-275.7,852))},$c=b(.18,1,.14).normalize(),Lu={vale:0,tide:110,rift:90,ember:182,relay:175,solar:0},Wu={vale:0,tide:.003,rift:.006,ember:.004,relay:.005,solar:0};function Ic(e,t,s){if(e==="solar"){const n=t*.0175;return s.copy(Zr.solar).addScaledVector($c,4*Math.sin(n)).setX(Zr.solar.x+7*Math.sin(2*n))}const i=Lu[e],o=t*Wu[e];return s.copy(Zr[e]),s.x+=i*Math.sin(o),s.z+=i*(Math.cos(o)-1),s.y+=i*.38*Math.sin(2*o),s.sub(ie).applyAxisAngle($c,-t*136e-6).add(ie)}function Rh(e,t){Ic(e.id,t,e.center),Ic(e.id,t+.01,e.velocity).sub(e.center).multiplyScalar(100),e.group.position.copy(e.center)}const G=1583416,mt=3691623,rt=1120803,Mi=3156521,$s=7618857,q0=14928024,F1=16773325,_t=14138251,Qt=16772549,fo=16775391,we=15830312,hc=14309152,_0=11680288,Me=12806697,ht=15576146,Ue=16767874,ee=10327945,Vi=5636063,tr=16754215,K0=[218,5,0,255],jo=[97,24,0,0],Kr=[82,170,0,0],Uu=[176,9,0,0],Ec=[42,0,235,0],qu=new Map([[mt,K0],[G,K0],[_t,K0],[q0,K0],[F1,[153,22,5,240]],[fo,jo],[Qt,jo],[we,jo],[hc,jo],[_0,jo],[Me,jo],[ht,Kr],[Ue,Kr],[ee,Kr],[Vi,Ec],[tr,Ec]]);function Ou(e,t){const s=e?_r():new It({vertexColors:!0,side:tt,emissive:920071}),i=s.onBeforeCompile;return s.customProgramCacheKey=()=>e?"pressure-suit":"pressure-suit-low",s.onBeforeCompile=(o,n)=>{e&&i.call(s,o,n),o.uniforms.reserve={value:t},o.vertexShader=`attribute vec4 finish; varying vec4 vSuit; uniform vec4 reserve;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vSuit=finish;
        if(finish.b>.9 && finish.a>0.){
          vSuit.a=0.;
          float level=finish.a<.5?reserve.r:finish.a<.85?reserve.g:reserve.b;
          float low=finish.a<.5?reserve.a:0.;
          vec3 lit=mix(vColor.rgb,vec3(.98,.47,.077),smoothstep(.0,.62,low));
          lit=mix(lit, vec3(.95,.105,.02),smoothstep(.62,1.,low));
          vec3 dark=vec3(.017,.026,.035)+low*vec3(.115,.006,0.);
          vColor.rgb=mix(dark,lit,sqrt(level));
          vSuit.b=mix(.19*low,finish.b,level);
          transformed.z+=.0025*(1.-level);
        }
      `),o.fragmentShader=`varying vec4 vSuit;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 enamel = diffuseColor.rgb;`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=mix(enamel,diffuseColor.rgb,vSuit.w);
#include <alphamap_fragment>`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = vSuit.r;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor = vSuit.g;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += 2.7 * diffuseColor.rgb * vSuit.b;`)},s}const Nu=new sc,$o=b(),J0=b(),ta=new K,ea=new J,{sin:Ei,cos:Io}=Math,t0=2*Math.PI,Dc=[0,0,0];class Vh{points=[];tones=[];indices=[];response=[];lamps(t,s,i,o=Dc){for(let n=-1;n<=1;n++){const r=this.response.length;this.block(n===-1?Vi:tr,[n*i,t,s],[.022,.011,.009],0,o);for(let a=r+3;a<this.response.length;a+=4)this.response[a]=85*(n+2)}}vertex(t,[s,i,o],n){ea.setHex(t);const r=n*(.959+.071*Ei(577*s+177*i)*Io(437*o-711*s));this.points.push(s,i,o),this.tones.push(ea.r*r,ea.g*r,ea.b*r),this.response.push(...qu.get(t)??Uu)}sheet(t,s,i=!0,o){const n=s[0].length;for(let r=0;r<s.length;r++){const a=this.points.length/3;for(let c=0;c<n;c++){if(this.vertex(t,s[r][c],o?o(c,r):1),!r||!c&&!i)continue;const l=a+(c||n)-1,h=a+c;this.indices.push(l-n,h-n,h,l-n,h,l)}}}cap(t,s,i,o=!0){const n=this.points.length/3;this.vertex(t,i,1);for(let r=0;r<s.length;r++){const a=n+1+r,c=n+1+(r+1)%s.length;this.vertex(t,s[r],.94),this.indices.push(n,o?c:a,o?a:c)}}gather(t,s){const i=s.map(([o,n,r,,a=0,c=0],l)=>Array.from({length:t},(h,u)=>{const d=t0*u/t,f=3*d+.7*l+a,p=c*(.69*Ei(f)+.31*Io(2*d-l));return[(n+.47*p)*Ei(d),o+p,a-(r-.61*p)*Io(d)]}));for(let o=1;o<s.length;o++)this.sheet(s[o][3],[i[o-1],i[o]],!0,(n,r)=>r?.84:1.056);return i}block(t,s,i,o=0,n=Dc){const r=o?C2(i,o):Nu,a=r.attributes.position,c=r.index,l=this.points.length/3;ta.setFromEuler(new D0(...n));for(let h=0;h<a.count;h++)$o.fromBufferAttribute(a,h),o||$o.multiply(J0.fromArray(i)),$o.applyQuaternion(ta).add(J0.fromArray(s)),this.vertex(t,$o.toArray(),o&&h>=24?1.28:1);for(let h=0;h<c.count;h++)this.indices.push(l+c.getX(h))}rod(t,s,i,o,n=6,r=o,a=!1){ta.setFromUnitVectors(Y,$o.fromArray(i).sub(J0.fromArray(s)).normalize());const c=(u,d)=>Array.from({length:n},(f,p)=>$o.set(Ei(t0*p/n)*d,0,-Io(t0*p/n)*d).applyQuaternion(ta).add(J0.fromArray(u)).toArray()),l=c(i,r),h=c(s,o);this.sheet(t,[l,h]),a||(this.cap(t,l,i),this.cap(t,h,s,!1))}ball(t,[s,i,o],[n,r,a],c,l=Math.max(3,c>>1)){const h=Array.from({length:l-1},(u,d)=>{const f=Math.PI*(d+1)/l;return Array.from({length:c},(p,m)=>{const y=t0*m/c;return[s+n*Ei(f)*Ei(y),i+r*Io(f),o-a*Ei(f)*Io(y)]})});this.sheet(t,h),this.cap(t,h[0],[s,i+r,o]),this.cap(t,h[h.length-1],[s,i-r,o],!1)}finish(t,s,i){const o=new Ct;o.setIndex(this.indices),o.setAttribute("position",new it(this.points,3)),o.setAttribute("color",new it(this.tones,3)),o.setAttribute("finish",new gh(this.response,4,!0)),o.computeVertexNormals();const n=new O(o,i);return n.name=s,t.add(n),n}}function Qu(e,t){const s=[12,18,24][t],i=e.gather(s,[[.537,.194,.116,mt,.175],[.418,.26,.15,we,.137,.002],[.367,.246,.146,Qt,.116,.003],[.333,.232,.141,_t,.097,.003],[.282,.222,.141,Qt,.08,.005],[.241,.214,.145,Qt,.071,.003],[.223,.212,.145,_t,.068,.005],[.208,.207,.146,G,.062,.003],[.176,.211,.149,mt,.048,.006],[.157,.207,.145,G,.048,.002],[.142,.201,.142,mt,.036,.004],[.119,.193,.129,G,.027]]);e.cap(G,i[0],[0,.562,.163]);function o(r,a,c,l){const h=.112+.317*a,u=.049+.145*a+.014*Math.sin(a*Math.PI)+c,d=u/(.181+.145*h),f=.326*h-.158+.149*(1-Math.sqrt(Math.max(.005,1-d*d)));return[u*r,h,f-l]}for(const r of[-1,1]){const a=t?10:6;for(const[l,h,u,d]of[[G,0,.069,.002],[we,-.026,.009,.006],[_t,.026,.005,.006]])e.sheet(l,Array.from({length:a+1},(f,p)=>[o(r,p/a,h-u*.5,d),o(r,p/a,h+u*.5,d)]),!1);const c=[.367,-r*.492,-r*.44];if(e.block(ht,o(r,.414,0,.013),[.083,.056,.014],t?.005:0,c),e.block(rt,o(r,.414,0,.022),[.063,.038,.011],0,c),e.block(ee,o(r,.414,0,.031),[.073,.008,.008],0,c),t){for(let l=0;l<7;l++)e.block(q0,o(r,.062+l*.036,.012,.009),[.014,.004,.005],0,c);for(const l of[-1,1])e.rod(Ue,o(r,.415,l*.035,.008),o(r,.415,l*.035,.031),.005,6)}}const n=[.34,0,0];e.block(rt,[0,.295,-.063],[.169,.162,.055],.012,n),e.block(mt,[0,.304,-.087],[.153,.141,.026],.009,n),e.block(ee,[0,.27,-.11],[.129,.037,.016],t?.005:0,n);for(let r=-2;r<=2;r++)e.block(rt,[.021*r,.273,-.118],[.013,.026,.009],0,n);e.block(rt,[0,.311,-.1],[.128,.022,.008],0,n),e.lamps(.313,-.104,.035,n);for(const r of[-1,1])if(e.block(Ue,[r*.026,.357,-.086],[.049,.014,.011],t?.004:0,[.34,0,r*.34]),e.block(ht,[r*.019,.342,-.092],[.033,.007,.008],0,[.34,0,r*.33]),t)for(const a of[.247,.363]){const c=.353*a-.209;e.rod(Ue,[r*.068,a,c+.018],[r*.068,a+.006,c],.006,7)}e.block(ht,[0,.346,-.096],[.011,.037,.01],0,n)}const{sin:e0,cos:Ho,sqrt:dc,abs:R1}=Math,er=(e,t)=>Math.sign(e)*Math.pow(R1(e),t),V1=.73;function Lc(e,t,s){const i=.192*er(Ho(e),V1)*t,o=.129*er(e0(e),V1)*t+.36*i*i,n=-.224*dc(Math.max(.003,1-(i/.222)**2-(o/.228)**2));return[i,o,n-s]}function Xu(e){const{position:t,normal:s}=e.attributes,i=2/V1,o=new Mt;for(let n=0;n<t.count;n++){const r=t.getX(n),a=t.getY(n),c=r/.192,l=(a-.36*r*r)/.129,h=.224/dc(1-(r/.222)**2-(a/.228)**2),u=R1(c)**i+R1(l)**i,d=u?.056/.924**2*u**(2/i-1):0,f=d*er(c,i-1)/.192,p=d*er(l,i-1)/.129;o.set(h*r/.222**2+f-.72*r*p,h*a/.228**2+p,-1).normalize(),s.setXYZ(n,o.x,o.y,o.z)}}function Yu(){const e=new It({color:8278307,roughness:.116,metalness:.88,side:tt});return e.customProgramCacheKey=()=>"Leth-gold-visor",e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 gleam=reflect(-geometryViewDir,normal);
      float visorEdge=dot(gleam,viewMatrix[1].xyz);
      float frost=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
      float edge=exp(-42.*abs(visorEdge+.014));
      float flare=exp(-9.*abs(visorEdge+.132));
      outgoingLight += vec3(.006,.017,.022)
        + vec3(.05,.24,.32)*smoothstep(.06,.91,visorEdge)
        + vec3(.89,.39,.068)*(frost+.37*flare)
        + vec3(.9,.55,.22)*edge;
      #include <opaque_fragment>
    `)},e}function Hu(e,t,s){const i=[16,24,36][s],o=[8,11,16][s];e.ball(fo,[0,0,0],[.222,.228,.224],i,o);const n=Math.max(o,12);for(const[u,d,f]of[[0,.068,we],[-.043,.009,G],[.043,.009,_0]]){const p=[];for(let m=0;m<=n;m++){const y=.61+3.6*m/n,g=[];for(const v of[-1,0,1]){const x=u-v*d*.5,w=dc(1-(x/.222)**2);g.push([x,.232*w*e0(y),-.229*w*Ho(y)])}p.push(g)}e.sheet(f,p,!1)}const r=(u,d)=>Array.from({length:i},(f,p)=>Lc(t0*p/i,u,d));let a=r(.917,.034);for(const[u,d,f]of[[rt,.944,.043],[Ue,.981,.044],[ht,1.012,.037],[G,1.056,.025],[_t,1.092,.007]]){const p=r(d,f);e.sheet(u,[a,p]),a=p}const c=new Vh,l=[4,7,10][s],h=Array.from({length:l},(u,d)=>{const f=(d+1)/l;return r(f*.924,.064-f*f*.028)});c.sheet(fo,h),c.cap(fo,h[0],Lc(0,0,.064)),Xu(c.finish(t,"Leth · gold visor",Yu()).geometry),s&&(e.block(G,[0,-.02,.237],[.111,.079,.057],.011),e.block(ht,[0,-.02,.267],[.076,.054,.009],.004),e.block(rt,[0,-.019,.272],[.062,.033,.009]),e.block(tr,[0,-.018,.277],[.039,.009,.004]));for(const u of[-1,1]){const d=p=>[u*p,-.018,.009],f=s?12:8;if(e.rod(G,d(.19),d(.228),.106,f,.099,!0),e.rod(ht,d(.228),d(.237),.099,f,.096),e.rod(fo,d(.237),d(.246),.092,f,.079),e.rod(rt,d(.247),d(.254),.062,f,.057),e.rod(Me,d(.254),d(.261),.042,f,.039),e.rod(Vi,[u*.226,-.048,-.092],[u*.236,-.051,-.093],.012,6),s){e.rod(Ue,d(.261),d(.265),.021,f),e.rod(rt,[u*.034,-.02,.238],[u*.135,-.036,.191],.026,8),e.rod(rt,[u*.123,-.036,.203],[u*.214,-.013,.088],.026,8),e.rod(G,[u*.204,.018,-.108],[u*.233,.045,-.061],.015,6),e.rod(ht,[u*.211,.023,-.105],[u*.234,.031,-.106],.022,8,.016);for(let p=0;p<3;p++){const m=u*(.96+p*.094),y=g=>[.225*e0(m)*Ho(g),.23*e0(g),-.229*Ho(m)*Ho(g)];e.rod(rt,y(.435),y(.607),.006,5)}for(let p=0;p<4;p++){const m=.8+p*Math.PI*.5,y=d(.25);y[1]+=.07*e0(m),y[2]+=.07*Ho(m),e.ball(ee,y,[.009,.008,.008],6)}}}e.block(G,[0,-.155,-.166],[.154,.066,.052],.013,[-.68,0,0]);for(let u=-3;u<=3;u++)e.block(u%2?ee:ht,[u*.017,-.169,-.188],[.009,.035,.011],0,[-.68,0,0]);e.rod(ht,[.209,.041,.033],[.243,.193,.032],.009,6,.006),e.ball(tr,[.243,.193,.032],[.017,.02,.017],s?8:6)}const d0=[-1,1],{sin:Bh,cos:jh}=Math;function Gu(e,t){const s=[12,16,20][t],i=e.gather(s,[[.169,.173,.092,G,.027,.003],[.148,.19,.117,G,.021,.008],[.129,.201,.13,mt,.017,.003],[.119,.211,.137,$s,.016],[.103,.213,.139,Me,.014],[.071,.212,.139,G,.014],[.061,.21,.138,_t,.014],[.051,.201,.128,rt,.013],[-.003,.212,.129,mt,.011,.009],[-.053,.205,.124,G,.012,.011],[-.099,.135,.098,G,.014,.006],[-.127,.073,.073,rt,.017]]);e.cap(G,i[0],[0,.162,.044]),e.cap(rt,i[i.length-1],[0,-.135,.018],!1),e.rod(ht,[0,.091,-.116],[0,.091,-.138],.052,s,.049),e.rod(rt,[0,.091,-.137],[0,.091,-.141],.041,s),e.block(Ue,[0,.091,-.147],[.054,.013,.01],t?.003:0);for(const o of d0){const n=[0,-o*.42,o*.13];if(e.block(_t,[o*.122,.093,-.1],[.025,.07,.018],0,n),e.block(rt,[o*.126,.09,-.11],[.015,.073,.009],0,n),e.block($s,[o*.195,.073,-.017],[.062,.1,.091],.008),e.block(Me,[o*.226,.099,-.017],[.011,.023,.074]),t){e.rod(ht,[o*.22,.066,-.021],[o*.239,.066,-.021],.013,7),e.block(ee,[o*.092,.084,-.119],[.027,.021,.009],.004,n);for(let r=0;r<8;r++){const a=o*(.24+.076*r);e.block(q0,[.215*Bh(a),.109,-.143*jh(a)+.013],[.008,.004,.005],0,[0,-a,0])}e.block(mt,[.115*o,.063,.128],[.151,.082,.053],.012,[0,.53*o,0])}}}function Zu(e,t){const s=[12,16,20][t];e.gather(s,[[.514,.13,.109,rt,-.034],[.483,.156,.136,Mi,-.034],[.469,.169,.157,rt,-.03],[.46,.174,.161,ht,-.029],[.445,.172,.161,Ue,-.026],[.433,.161,.15,G,-.025],[.409,.214,.148,we,-.02,.005],[.386,.227,.148,_t,-.018,.005],[.348,.22,.154,Qt,-.015,.007],[.292,.21,.151,Qt,-.013,.005],[.225,.197,.146,_t,-.012,.006],[.199,.19,.138,G,-.008,.004],[.167,.198,.143,mt,-.006,.008],[.14,.199,.129,G,0,.002],[.121,.183,.115,G,.006]]);for(const o of d0){const n=[[.071,.123,-.132],[.096,.191,-.146],[.119,.273,-.157],[.14,.355,-.148],[.164,.41,-.118],[.181,.431,-.035],[.181,.416,.085],[.145,.367,.135]];for(const[a,c,l,h]of[[G,0,.062,0],[we,-.023,.008,.004],[_t,.022,.005,.004]])e.sheet(a,n.map(([u,d,f])=>[-1,1].map(p=>[o*(u+c+.5*p*l),d+h,f-h])),!1);const r=[.045,-o*.315,-o*.254];if(e.block(ht,[o*.122,.288,-.162],[.081,.062,.019],t?.006:0,r),e.block(rt,[o*.125,.288,-.174],[.061,.039,.011],0,r),e.block(ee,[o*.127,.284,-.182],[.068,.008,.007],0,r),t)for(let a=0;a<6;a++)e.block(q0,[o*(.107+.0035*a),.181+.011*a,-.155-.001*a],[.018,.004,.004],0,r)}e.block(mt,[0,.316,-.186],[.146,.141,.055],.013),e.block(ee,[0,.274,-.216],[.121,.038,.018],t?.005:0);for(let o=-2;o<=2;o++)e.block(rt,[.021*o,.274,-.227],[.011,.025,.006]);e.lamps(.313,-.216,.036);for(const o of d0)e.block(Ue,[o*.023,.355,-.216],[.042,.017,.011],t?.004:0,[0,0,o*.3]),e.block(ht,[o*.018,.341,-.216],[.032,.006,.009],0,[0,0,o*.3]);e.block(ht,[0,.347,-.22],[.011,.034,.011]);const i=[[-.101,.421,-.143],[-.149,.399,-.183],[-.173,.324,-.16],[-.18,.231,-.119],[-.156,.174,-.118],[-.117,.155,-.135]];e.rod(ht,[-.091,.429,-.102],[-.107,.418,-.148],.035,8,.031),e.rod(ee,[-.104,.42,-.141],[-.113,.416,-.154],.029,8,.027);for(let o=1;o<i.length;o++)if(e.rod(rt,i[o-1],i[o],.022,t?8:5,.022,!0),t){e.ball(G,i[o],[.023,.023,.023],8);for(const n of[0,.5]){const r=a=>i[o].map((c,l)=>a*c+(1-a)*i[o-1][l]);e.rod(o%2?ee:ht,r(n),r(n+.129),.024,8)}}else e.ball(G,i[o],[.023,.023,.023],5);e.rod(ht,[-.117,.155,-.101],[-.117,.155,-.151],.033,9),e.block(rt,[0,.271,.186],[.325,.398,.137],.029),e.block(mt,[0,.266,.247],[.277,.341,.081],.02),e.block(we,[0,.35,.293],[.226,.039,.021]);for(let o=-2;o<=2;o++)e.block(ee,[0,.223+o*.024,.296],[.184,.011,.028]);for(const o of d0){const n=r=>[o*.168,r,.204];if(e.rod(Qt,n(.082),n(.402),.058,t?12:7),e.rod(Me,n(.116),n(.153),.061,t?12:7,.061,!0),e.rod($s,n(.356),n(.38),.061,t?12:7,.061,!0),e.rod(ht,n(.391),n(.438),.04,t?9:6,.022),t){e.block(Mi,[o*.176,.08,.197],[.081,.041,.094],.006),e.block(Ue,[o*.105,.211,.29],[.014,.144,.025],.003),e.block(o===1?_0:Vi,[o*.097,.115,.28],[.036,.026,.014],.005);const r=a=>[o*.145,a,.154];e.rod(rt,r(.046),r(.021),.045,10,.058),e.rod(ht,r(.025),r(.014),.058,10,.06),e.rod(Mi,r(.016),r(.011),.049,10)}}}function Ku(e,t,s){const i=[8,12,14][s],o=e.gather(i,[[.084,.043,.046,Qt,.001],[.062,.081,.089,Qt],[.021,.1,.105,fo],[-.037,.107,.113,Qt,0,.002],[-.061,.108,.108,we],[-.074,.105,.106,hc],[-.099,.092,.091,G,0,.004],[-.123,.094,.102,_t,0,.004],[-.17,.087,.094,Qt,.005,.006],[-.195,.081,.082,_t,.008,.003],[-.216,.084,.087,Qt,.012,.008],[-.244,.074,.078,_t,.014,.005],[-.26,.08,.079,G,.012,.005],[-.297,.073,.073,mt,.004]]);e.cap(Qt,o[0],[0,.095,0]);const n=r=>[t*r,-.002,-.007];if(e.rod(G,n(.089),n(.109),.047,i),e.rod(t===-1?ht:ee,n(.109),n(.114),.035,i),e.block(t===-1?_0:Vi,[t*.116,0,-.007],[.006,.035,.016]),s){e.block(t===-1?_0:Vi,[t*.117,-.003,-.007],[.006,.012,.047]);for(const r of d0)e.block(mt,[t*.085,-.149,r*.024],[.012,.056,.032],.004);e.rod(ht,[t*.081,-.152,0],[t*.097,-.152,0],.013,7)}}function Ju(e,t,s){const i=[8,12,14][s];if(e.ball(G,[0,0,0],[.077,.076,.084],s?10:7),e.gather(i,[[-.005,.069,.072,rt,0,.003],[-.041,.078,.079,G],[-.051,.079,.081,Me],[-.067,.078,.08,we],[-.107,.079,.078,Qt,.003,.006],[-.133,.071,.073,_t,.004,.004],[-.157,.068,.07,Qt,.002,.004],[-.181,.065,.066,G],[-.195,.069,.067,ee],[-.21,.068,.066,ht],[-.218,.062,.065,rt],[-.244,.055,.055,mt,0,.004],[-.261,.051,.053,G]]),t===1){const o=n=>[n,-.146,0];if(e.rod(rt,o(.052),o(.071),.056,i),e.rod(ht,o(.07),o(.081),.05,i),e.rod(G,o(.081),o(.083),.04,i),e.block(Ue,[.085,-.14,-.009],[.005,.035,.005],0,[-.74,0,0]),s)for(let n=0;n<12;n++){const r=n*Math.PI/6;e.block(n%3?_t:Vi,[.085,-.146+.033*jh(r),.033*Bh(r)],[.003,.009,.004],0,[r,0,0])}}else e.block(mt,[-.071,-.128,.001],[.026,.093,.076],s?.011:0),e.block(Me,[-.086,-.116,.001],[.007,.014,.055]),e.block(Vi,[-.086,-.148,-.017],[.007,.01,.016]);e.ball(G,[0,-.303,0],[.045,.081,.059],s?10:7),e.block(_t,[.033*t,-.308,-.003],[.02,.063,.085],s?.009:0),e.rod($s,[-t*.016,-.277,-.037],[-t*.044,-.351,-.064],.025,6,.019);for(let o=-1;o<3;o++){const n=(o-.5)*.026,r=.076-.01*Math.abs(o)-.006*Math.max(0,o),a=[t*.012,-.338,n],c=[0,-.337-r*.53,n],l=[-t*.018,-.337-r,n];e.rod(mt,a,c,.015,s?7:4,.014,!0),e.rod(o===-1?Me:$s,c,l,.014,s?7:4,.011),s&&(e.ball(G,l,[.012,.012,.012],6),e.rod(ht,[t*.013,-.342,n],[t*.022,-.342,n],.008,6))}}const Rn=[[-.244,.028,-.031,-.071],[-.235,.052,-.013,-.084],[-.216,.069,.003,-.098],[-.193,.077,.011,-.105],[-.175,.0805,.013,-.108],[-.159,.08,.016,-.108],[-.132,.078,.028,-.106],[-.113,.076,.043,-.102],[-.091,.072,.058,-.097],[-.07,.068,.07,-.094],[-.029,.067,.094,-.092],[.001,.072,.103,-.103],[.024,.074,.092,-.108],[.066,.072,.068,-.108],[.088,.057,.045,-.105],[.096,.027,.014,-.097]];function Pa(e,t){return t*(.004*Math.exp(-(((e+.056)/.047)**2))-.009*Math.max(0,(-.177-e)/.067))}function Wc(e,t,s){const[i,o,n,r]=e;return[Pa(i,t)+o*.941*s,r+.033+(n-r-.033)*Math.pow(Math.max(0,1-Math.abs(s)**2.7),.52),i]}function t3(e,t,s){const i=[6,8,12][s],o=s?Rn:Rn.filter((y,g)=>![5,7,11,12].includes(g)),n=o.map(([y,g,,v])=>[Pa(y,t)+g,v,y]);for(const[y,g,,v]of[...o].reverse())n.push([Pa(y,t)-g,v,y]);const r=(y,g)=>n.map(([v,x,w])=>[v*y,x+g,w]),a=r(.936,0),c=r(1,.01),l=r(1,.026),h=r(.941,.033);e.cap(Mi,a,[0,-.104,-.074],!1),e.sheet(Mi,[c,a]),e.sheet(rt,[l,c]),e.sheet(Me,[h,l]);const u=o.map(y=>Array.from({length:i+1},(g,v)=>Wc(y,t,v*2/i-1)));for(let y=1;y<u.length;y++){const g=o[y][0],v=g<=-.193?mt:g<=-.175?Qt:g<-.113?G:g<.024?rt:$s;e.sheet(v,[u[y-1],u[y]],!1,x=>.76+.26*Math.sin(Math.PI*x/i))}e.cap(mt,u[0],[Pa(o[0][0],t),-.036,-.244],!1),e.cap($s,u[u.length-1],[0,-.049,.096]);const d=(y,g,v=0)=>{const x=Rn.findIndex(_=>_[0]>=y),w=Rn[x-1],M=Rn[x],k=(y-w[0])/(M[0]-w[0]),C=Wc([y,w[1]+(M[1]-w[1])*k,w[2]+(M[2]-w[2])*k,w[3]+(M[3]-w[3])*k],t,g);return C[1]+=v,C};((y,g,v,x)=>e.sheet(y,[-.5,.5].map(w=>Array.from({length:i+1},(M,k)=>d(g+v*w,1.82*k/i-.91,x))),!1))(we,-.208,.011,.004);const p=s===0?2:4,m=.084/p;for(let y=0;y<=p;y++)for(const g of[-1,1]){const v=-.162+m*y,x=g*.53,w=d(v,x,.008);if(e.rod(Ue,d(v,x,-.005),w,.009,s?7:4),y===p)continue;const M=d(v+m,-x,.008),k=d(v+m/2,0,g>0?.018:.01);e.rod(F1,w,k,.005,s?6:4,.005,!0),e.rod(F1,k,M,.005,s?6:4,.005,!0)}if(e.gather(s?12:8,[[.122,.07,.069,G],[.096,.078,.081,mt],[.081,.079,.081,ht],[.063,.075,.079,rt],[.027,.074,.077,Mi]]),e.block(ee,[t*.071,.013,-.004],[.014,.052,.082],s?.006:0),e.block(ht,[t*.077,.017,-.01],[.006,.024,.041]),s){e.rod(ht,[t*.072,.027,.026],[t*.0805,.027,.026],.012,6);for(const y of[-1,1])for(let g=0;g<3;g++)e.block(g===1?Me:rt,[y*.036,-.1,.024+.016*g],[.053,.015,.011],0,[0,y*.23,0]),e.block(Mi,[y*.036,-.1+g*.001,-.159+.018*g],[.064,.016,.012],0,[0,-y*.27,0])}}function e3(e,t,s){const i=[8,12,16][s],o=e.gather(i,[[.068,.075,.088,G,0,.006],[.005,.108,.101,G,.003,.004],[-.054,.113,.119,G,.005,.009],[-.112,.109,.116,mt,.003,.004],[-.162,.113,.121,G,0,.011],[-.221,.103,.113,G,0,.009],[-.239,.11,.119,_t,0,.004],[-.256,.111,.118,Me,0,.003],[-.279,.108,.114,we,0,.003],[-.29,.106,.11,_t],[-.321,.097,.101,G,0,.009],[-.358,.091,.099,mt,0,.007],[-.386,.089,.091,G,0,.008],[-.432,.08,.082,rt]]);e.cap(G,o[0],[0,.085,0]);const n=[0,t*.13,-t*.035];e.block(rt,[t*.092,-.127,-.012],[.058,.169,.134],.013,n),e.block(mt,[t*.115,-.128,-.016],[.026,.148,.124],.012,n),e.block(Me,[t*.128,-.087,-.014],[.012,.029,.108],0,n),e.rod(ht,[t*.117,-.111,-.021],[t*.141,-.111,-.023],.014,7);const r=.058*t,a=[[r,.006,-.089],[r,-.068,-.099],[r,-.152,-.107],[r,-.227,-.094]];for(let c=1;c<a.length;c++)e.rod(_t,a[c-1],a[c],.0045,5,.0045,!0);if(s){for(let c=0;c<6;c++){const l=-.074-c*.019;e.block(q0,[t*.073,l,-.09],[.009,.009,.005],0,[0,-.58*t,0])}e.block($s,[t*.1,-.181,-.082],[.021,.043,.048],.005,n)}}function s3(e,t,s){const i=[8,12,16][s];e.gather(i,[[.063,.066,.064,rt],[.029,.093,.087,mt],[-.021,.096,.093,G],[-.051,.085,.088,rt],[-.107,.092,.094,G,.007,.004],[-.139,.094,.096,_t,.01,.005],[-.205,.087,.088,Qt,.011,.008],[-.248,.081,.084,_t,.009,.003],[-.26,.076,.082,G,.007],[-.284,.079,.078,we,.004,.003],[-.294,.076,.077,hc,.004],[-.319,.069,.074,Mi,0,.004],[-.372,.069,.068,mt],[-.405,.061,.066,rt]]),e.ball(rt,[0,0,0],[.096,.094,.091],s?10:8);const o=(l,h)=>[[-.068,.066,l],[-.082,.026,l],[-.065,-.058,l],[-.043,-.082,l],[.043,-.082,l],[.065,-.058,l],[.082,.026,l],[.068,.066,l],[0,.081,l]].map(([u,d,f])=>[u*h,d*h,f+.016*(u/.082)**2]),n=o(-.047,1.06),r=o(-.086,1.03),a=o(-.099,.875),c=o(-.103,.69);e.sheet(rt,[r,n]),e.sheet(Me,[a,r]),e.sheet(we,[c,a]),e.cap(Me,c,[0,0,-.106]),e.block(fo,[0,.043,-.103],[.072,.019,.008],s?.003:0,[-.18,0,0]);for(let l=0;l<3;l++){const h=.013-.019*l;e.block($s,[0,h,-.104],[.1-l*.011,.009,.007])}e.rod($s,[t*.075,0,0],[t*.098,0,0],.048,8),e.rod(ht,[t*.097,0,0],[t*.101,0,0],.029,8),s&&(e.rod(ee,[t*.096,0,0],[t*.104,0,0],.016,6),e.block(mt,[t*.084,-.183,-.021],[.016,.083,.06],.005),e.block(Ue,[t*.094,-.166,-.021],[.005,.008,.038]),e.block(we,[t*.093,-.183,-.021],[.005,.007,.022]),e.rod(ee,[.034*t,-.109,-.082],[.034*t,-.236,-.069],.006,5))}function i3(e){const t=new ot;t.name="Leth · excursion suit";const s=new gs(1,1,1,0),i=Ou(e,s);function o(r,a){const c=new Vh,l=new ot;return l.name="Leth · "+r,t.add(l),a(c,l),c.finish(l,l.name,i),l}function n(r,a){return[o("left "+r,c=>a(c,-1,e)),o("right "+r,c=>a(c,1,e))]}return{root:t,gauge(r){const{smoothstep:a}=L,c=Number.isFinite(r)?r:1;s.set(a(c,0,1/3),a(c,1/3,2/3),a(c,2/3,1),1-a(c,0,.25))},jacket:o("pressure jacket",r=>Zu(r,e)),waist:o("lap belt",r=>Gu(r,e)),bib:o("close harness",r=>Qu(r,e)),helmet:o("helm",(r,a)=>Hu(r,a,e)),sleeves:n("sleeve",Ku),cuffs:n("gauntlet",Ju),thighs:n("trouser",e3),shins:n("kneepad",s3),boots:n("boot",t3)}}const yi=.165,{clamp:Fa}=L,Uc=b(1,0,0),qc=b(),Vn=new K,sa=b(),o3=[[.096,.097],[.088,.105],[.066,.108],[-.175,.108],[-.193,.105],[-.216,.098],[-.235,.084],[-.244,.071]],n3=[[.066,.108,.068],[-.175,.108,.076],[-.216,.098,.065],[.088,.105,.055]];function Oc(e,t){const s=e*e+t*t;if(s<7.26**2){const o=e-.8,n=t-2.765,r=Math.abs(o*.9732+n*.22993),a=Math.abs(n*.9732-o*.22993);return r<1.61&&a<2.18?.084:Math.abs(s-23)<1.1?.072:.0645}if(Math.abs(e)<1.61&&t<-6.8&&t>-16.93)return .059;const i=e*e+(t+24)**2;return i<7.36**2?i>6.46**2?.065:.045:0}class a3{ground;ramp=!1;pier=!1;trim=0;origin=b();right=b();back=b();up=b();sample=b();read(t,s,i){if(this.ground=void 0,this.ramp=!1,this.pier=!1,this.trim=0,!!i){if(t.hatch&&(t.landed||t.eva)&&t.feet.distanceToSquared(t.pos)<40){Vn.copy(t.rot).invert();const o=this.origin.subVectors(t.feet,t.pos).applyQuaternion(Vn);if(Math.abs(o.x)<1.05&&o.z>2.64&&o.z<6.05&&Math.abs(o.y-this.deck(o.z))<.115){this.ramp=!0,this.frame(Vn.multiply(s));return}}t.inside||t.eva||$t(t.near.id)||(this.origin.subVectors(t.feet,t.near.center),this.frame(s),this.ground=t.near,Math.abs(this.height(0,-yi))>.026&&(this.ground=void 0),this.ground?.id==="vale"&&Math.abs(this.origin.y-this.ground.radius)<.027&&this.ground.site.position.y>this.ground.radius-1&&Math.abs(this.origin.x)<8&&Math.abs(this.origin.z)<32&&(this.pier=!0,this.trim=Oc(this.origin.x,this.origin.z)))}}frame(t){this.right.copy(Uc).applyQuaternion(t),this.back.set(0,0,1).applyQuaternion(t),this.up.copy(Y).applyQuaternion(t)}deck(t){const s=Fa(Math.min(t-3.25,5.65-t)/.12,0,1);return .86*Fa((5.65-t)/2.4,0,1)+.016*s}height(t,s){if(!this.ramp&&!this.ground)return 0;const i=this.sample.copy(this.origin).addScaledVector(this.right,t).addScaledVector(this.back,s+yi);if(this.ramp)return(this.deck(i.z)-i.y)/Math.max(.8,this.up.y);const o=this.ground;if(this.pier){const r=Oc(i.x,i.z);if(r)return o.radius+r-i.y}const n=i.length();return i.multiplyScalar(1/Math.max(n,1e-6)),(o.radius+o.height(i)-n)/Math.max(.8,i.dot(this.up))}place(t,s,i,o,n,r){const{ankle:a,boot:c}=t;let l=0;if(this.ground||this.ramp){const p=(this.height(s+.12,i)-this.height(s-.12,i))/.24,m=(this.height(s,i+.12)-this.height(s,i-.12))/.24,y=.62/Math.max(.62,Math.hypot(p,m));qc.set(-p*y,1,-m*y).normalize(),l=Fa(this.height(s,i),-.108,.205),c.setFromUnitVectors(Y,qc)}else c.identity();c.multiply(Vn.setFromAxisAngle(Y,o));const h=Math.cos(n),u=Math.sin(n);let d=0;for(const[p,m]of o3)d=Math.max(d,h*m+u*p);const f=n<0?-.175:.066;a.set(0,d,.108*u+f*(1-h)).applyQuaternion(c),a.x+=s,a.y+=l+r,a.z+=i,c.multiply(Vn.setFromAxisAngle(Uc,n)),this.clear(t)}clear({ankle:t,boot:s}){if(!this.ramp&&!this.ground)return;let i=0;for(const[o,n,r]of n3)for(let a=-1;a<=1;a+=2)sa.set(a*r,-n,o).applyQuaternion(s).add(t),i=Math.max(i,this.height(sa.x,sa.z)-sa.y);t.y+=Math.min(.18,i)}}const B1=.425,$h=.411,j1=B1+$h-.001,ia=new Mt,Nc=new Mt;function r3(e){const{hip:t,ankle:s}=e;return s.y+Math.sqrt(Math.max(0,j1**2-(s.x-t.x)**2-(s.z-t.z)**2))}function c3(e,t,s,i){const{hip:o,knee:n,ankle:r}=e,a=Math.hypot(r.x-o.x,r.z-o.z);r.y=Fa(r.y,o.y-j1+.002,o.y-.19);const c=Math.sqrt(Math.max(0,j1**2-(r.y-o.y)**2));a>c&&(r.x=o.x+(r.x-o.x)*c/a,r.z=o.z+(r.z-o.z)*c/a,i.clear(e),r.y=Math.min(r.y,o.y-.19));const l=ia.subVectors(r,o).length();ia.multiplyScalar(1/l);const h=(B1**2-$h**2+l*l)/(2*l),u=Math.sqrt(Math.max(0,B1**2-h**2));Nc.set(t*.24,0,-1).applyAxisAngle(Y,s).projectOnPlane(ia).normalize(),n.copy(o).addScaledVector(ia,h).addScaledVector(Nc,u)}const{clamp:Be,damp:ye,smoothstep:Qe}=L,Qc=Math.PI*2,oa=.933,Go=.015,na=.135,Jr=.084;class Xc{constructor(t){this.side=t,this.reset()}side;step={hip:b(),knee:b(),ankle:b(),boot:new K,swing:0};x=0;z=Go;yaw=0;lift=0;pitch=0;planted=!0;rest=1;start=b();toe=0;bearing=0;reset(){this.x=this.side*na,this.z=Go,this.yaw=-this.side*Jr,this.lift=this.pitch=this.step.swing=0,this.rest=1,this.planted=!0}anchor(t,s,i){const o=Math.cos(i),n=Math.sin(i),r=this.x;this.x=r*o+(this.z+yi)*n-t,this.z=(this.z+yi)*o-r*n-s-yi,this.yaw+=i}settle(t,s){if(this.rest>=1)return;this.rest<0&&(this.start.set(this.x,this.lift,this.z),this.toe=this.pitch,this.bearing=this.yaw,this.rest=0),this.rest=Math.min(1,this.rest+t*3);const i=Qe(this.rest,s?0:.4,s?.6:1),o=this.side*na-this.start.x,n=Go-this.start.z;this.x=this.start.x+o*i,this.z=this.start.z+n*i,this.yaw=this.bearing*(1-i)-this.side*Jr*i,this.pitch=this.toe*(1-i),this.lift=this.start.y*(1-i)+Math.min(.047,.31*Math.hypot(o,n))*Math.sin(Math.PI*i),this.planted=this.rest>=1,this.planted&&this.reset()}stride(t,s,i,o,n,r,a,c,l,h,u){this.rest=-1;const d=s<i,f=d?s/i:(s-i)/(1-i),p=Math.min(.84,(1-i)/i),m=d?.46-f:(1+p)*Qe(f,0,1)-p*f-.54,y=-.7*r-.3*(r*Math.cos(a)+n*Math.sin(a)),g=(.18+.085*l)*y,v=-(.37+.21*l)*y,x=Math.sin(Math.PI*f);let w,M;if(d?(w=g*(1-Qe(f,0,.24))+v*Qe(f,.69,1),M=0):(w=v+(g-v)*Qe(f,.22,.84)-.15*x,M=(.082+.071*l)*x*x*(1.2-.44*f)),!d||!this.planted){const k=a+c*(d?f/.44-1:(1-Qe(f,0,1))/.44-1),C=na+.049*Math.abs(n)+.058*Math.abs(c/.43),_=Go+yi,A=_*Math.sin(k-a)+this.side*C*Math.cos(k)+n*o*m,V=_*Math.cos(k-a)-yi-this.side*C*Math.sin(k)+r*o*m,F=Math.hypot(A-this.x,V-this.z),j=F<1e-6?1:Math.min(1,t*(6.8+2.7*l)/F);this.x+=(A-this.x)*j,this.z+=(V-this.z)*j,this.yaw+=Be(k-this.side*Jr-this.yaw,-7*t,7*t)}this.planted=d,this.pitch+=Be(w*h-this.pitch,-12*t,12*t),this.lift+=Be(M*h*(u?.68:1)-this.lift,-1.8*t,1.8*t)}float(t,s,i,o,n,r,a){const c=Math.sin(s)*this.side*(a?.43:1),l=Qe(i,-4,5),h=n||o?0:Qe(i,4.5,8.5),u=o?.32:n?.14:.095,d=o?.135:n?.048:.08*l,f=r*u+d*c+h*(.1+this.side*.025),p=o?.077:n?.044:.079*l;this.x=ye(this.x,this.side*(na+.04+.014*c),10,t),this.z=ye(this.z,Go+f,11,t),this.yaw=ye(this.yaw,-this.side*.19,8,t),this.pitch=ye(this.pitch,o?-.79+.24*c:n?-.29+.09*c:-.44*l-.1*h,10,t),this.lift=ye(this.lift,p*(.83+.54*c),12,t),this.rest=-1,this.planted=!1}}class l3{feet=[new Xc(-1),new Xc(1)];pose={levels:[this.feet[0].step,this.feet[1].step],pelvis:b(0,oa,.09),pace:0};footing=new a3;shoeHeight(t,s){return this.footing.height(t,s)}world;last=b();cabin=b();facing=new K;cabinFacing=new K;inverse=new K;current=b();deck=b();delta=b();axis=b();velocity=b();heading=new K;aboard=!1;planted=!0;striding=!1;first=-1;elapsed=0;phase=.25;floatPhase=0;pace=0;waist=oa;angle=0;turn=0;forward=!0;previousRise=0;landing=0;strikes=0;get taps(){return this.strikes}reset(){this.world=void 0,this.phase=.25,this.floatPhase=this.pace=this.angle=this.turn=this.previousRise=this.landing=0,this.waist=oa,this.planted=this.forward=!0,this.striding=!1,this.first=-1,this.velocity.setScalar(0);for(const t of this.feet)t.reset()}separate(){const[t,s]=this.feet,i=Math.cos(this.angle),o=Math.sin(this.angle),n=s.x-t.x,r=s.z-t.z,a=Math.abs(n*o+r*i),l=.196-.096*Qe(a,.17,.5)-(n*i-r*o);if(l<=0)return;const h=t.planted===s.planted?.5:t.planted?0:1;t.x-=i*l*h,t.z+=o*l*h,s.x+=i*l*(1-h),s.z-=o*l*(1-h)}advance(t,s,i,o,n,r,a,c,l){const h=s/t,u=i/t,d=Math.hypot(h,u);this.velocity.x=ye(this.velocity.x,h,20,t),this.velocity.z=ye(this.velocity.z,u,20,t),this.turn=ye(this.turn,Be(o/t,-4,4),18,t);const f=n&&(d>.048||Math.abs(o)>.16*t),p=Math.hypot(this.velocity.x,this.velocity.z),m=Math.max(p,.39*Math.abs(this.turn));if(this.pace=ye(this.pace,Be(m/5.8,0,1),12,t),this.landing*=Math.exp(-13*t),n)if(this.planted||(this.landing=Be(-this.previousRise/12,0,1)),f){this.striding||(this.phase=h<-.08||o<-.001?.74:.24);const y=this.velocity.x/Math.max(.15,m),g=this.velocity.z/Math.max(.15,m);Math.abs(g)>.25&&(this.forward=g<0);const v=Math.asin(Be(-y,-1,1))*(this.forward?1:-1),x=ye(this.angle,Be(v,-1.16,1.16),13,t);this.angle+=Be(x-this.angle,-9*t,9*t);const w=Qe(p,2.15,6.2),M=.57+.575*Math.sqrt(m)+.072*m,k=Math.abs(this.turn),C=Math.min(2.4,Math.max(M,.74+.53*k)),_=m/C,A=.69+.133*w-.17*Math.abs(y)-.05*Math.max(0,g),V=Be(A/Math.max(.01,_),.24,Math.min(.59,.78*C/Math.max(.1,k))),F=_*V,j=Be(m*.88,0,1),T=this.phase;this.phase=(T+t*C)%1;const S=d>.35&&p>.28||k>1.3,z=T<.5!=this.phase<.5;S&&z&&this.strikes++;const P=Be(.44*this.turn*V/C,-.43,.43);for(let R=0;R<2;R++){const B=this.feet[R];B.planted&&B.anchor(s,i,o),B.stride(t,(this.phase+R*.5)%1,V,F,y,g,this.angle,P,w,j,l)}}else{(this.striding||!this.planted)&&(this.first=this.feet[0].lift>this.feet[1].lift?-1:1),this.angle=ye(this.angle,0,12,t);for(const y of this.feet)y.settle(t,y.side===this.first)}else{this.floatPhase+=t*(c?6.3+p:a?2.2:1.3),this.angle=ye(this.angle,0,9,t);for(const y of this.feet)y.float(t,this.floatPhase,r,c,a,Math.min(1,p/4),l)}this.planted=n,this.striding=f,this.previousRise=r,n&&this.separate();for(const y of this.feet){const g=(Go-y.z)*Math.cos(this.angle)-y.x*Math.sin(this.angle),v=Be(g*2.75,-1,1);y.step.swing=ye(y.step.swing,v,20,t)}}sample(t,s,i,o,n,r){const a=this.inverse.copy(t.rot).invert(),c=this.current.subVectors(t.feet,t.near.center),l=this.deck.subVectors(t.feet,t.pos).applyQuaternion(a),h=this.heading.copy(a).multiply(s),u=t.inside||t.eva||t.hatch&&Math.abs(l.x)<1&&l.z>3&&l.z<5.72,d=u&&this.aboard;a.copy(d?h:s).invert();const f=this.delta.subVectors(d?l:c,d?this.cabin:this.last).applyQuaternion(a),p=this.axis.set(0,0,1).applyQuaternion(d?this.cabinFacing:this.facing).applyQuaternion(a),m=Math.atan2(p.x,p.z),y=this.world!==t.near||o<0||o>.38||n<this.elapsed||n-this.elapsed>Math.max(o+.15,.38)||f.length()>Math.max(.45,o*25)||Math.abs(m)>1.85;if(y)this.reset();else if(o===0&&f.lengthSq()<1e-9&&Math.abs(m)<1e-6)return this.pose;this.world=t.near,this.elapsed=n,this.last.copy(c),this.cabin.copy(l),this.aboard=u,this.facing.copy(s),this.cabinFacing.copy(h);const g=t.swimming??t.wet;i=i&&!g;const v=y?0:o,x=this.axis.copy(t.velocity).applyQuaternion(a.copy(s).invert()).y;if(v>0){i&&t.velocity.lengthSq()<.0025&&f.lengthSq()<(v*.55)**2&&f.setScalar(0);const w=Math.ceil(v*90);for(let M=0;M<w;M++){const k=(M+1-w)*m/w,C=Math.cos(k),_=Math.sin(k);this.advance(v/w,(f.x*C+f.z*_)/w,(f.z*C-f.x*_)/w,m/w,i,x,t.zero,g,r)}}return this.footing.read(t,s,i),this.solve(v,i,r)}solve(t,s,i){const{pelvis:o,levels:n}=this.pose,r=this.pose.pace=this.pace,a=i?.34:1,c=.55*this.angle+.092*(n[1].swing-n[0].swing),l=.018*r*a*Math.sin(Qc*this.phase),h=.09-(s?.03*r:0),u=h+.026*(1-Qe(r,0,.4)),d=s?a*.016*r*Math.cos(Qc*2*(this.phase+.04)):0;let f=oa+.51*this.footing.trim-.063*r-d-.052*a*this.landing;const p=.048*Qe(r,0,.42);for(const m of this.feet){const y=m.step;this.footing.place(y,m.x,m.z,m.yaw,m.pitch,m.lift),y.hip.set(l+m.side*.119*Math.cos(c),0,u-m.side*.119*Math.sin(c));const g=r3(y)-.006*r,v=Math.max(0,p-Math.abs(f-g));f=Math.min(f,g)-.25*v*v/Math.max(p,.001)}f=Math.max(.815,f),this.waist=t?Math.min(f,ye(this.waist,f,24,t)):f,o.set(l,this.waist,h);for(const m of this.feet)m.step.hip.y=this.waist,c3(m.step,m.side,this.angle*.94,this.footing);return this.pose}}function h3(){return new l3}function d3(e,t){const s=new Ct,i=new We(new Float32Array(48),3).setUsage(Yt),o=new We(new Float32Array(48),3).setUsage(Yt);s.setAttribute("position",i),s.setAttribute("shape",o);const n=[];for(let h=0;h<16;h+=4)n.push(h,h+2,h+1,h+1,h+2,h+3);s.setIndex(n),s.boundingSphere=new Es(b(),.94);const r=new Z({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 shape;
      varying vec3 shade;
      void main(){
        shade=shape;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 shade;
      void main() {
        float r=dot(shade.xy,shade.xy);
        float ao=(1.-smoothstep(.0,.96,r))*.34+(.52-.52*smoothstep(.06,.26,r));
        gl_FragColor=vec4(.006,.002,.002,ao*shade.z);
      }
    `}),a=new O(s,r);a.name="Under the soles",e.add(a);const c=b(),l=b();return(h,u)=>{if(a.visible=u,!u)return;let d=0;for(const f of h.levels){l.set(1,0,0).applyQuaternion(f.boot).setY(0).normalize();for(const p of[.017,-.134]){c.set(0,-.108,p).applyQuaternion(f.boot).add(f.ankle);const m=t.shoeHeight(c.x,c.z),y=L.clamp(c.y-m,0,.22),g=1-L.smoothstep(y,0,.171),v=.222+y*.44,x=v+.046;for(const w of[-1,1])for(const M of[-1,1]){const k=c.x+M*v*l.x-w*x*l.z,C=c.z+M*v*l.z+w*x*l.x,_=L.clamp(t.shoeHeight(k,C)-m,-.136,.136);i.setXYZ(d,k,m+.008+_,C),o.setXYZ(d,M,w,g),d++}}}i.needsUpdate=o.needsUpdate=!0}}function u3(e,t){const s=[e.jacket,e.helmet,...e.sleeves,...e.cuffs];e.root.traverse(i=>{i instanceof O&&(i.receiveShadow=i.castShadow=!0,i.userData.skipBake=!0)}),e.bib&&s.push(e.bib);for(const i of s)i.traverse(o=>{if(!(o instanceof O))return;const{start:n,count:r}=o.geometry.drawRange,a=i===e.bib;a&&(o.castShadow=!1),o.onBeforeRender=(c,l,h)=>{h===t!==a&&o.geometry.setDrawRange(0,0)},o.onAfterRender=()=>o.geometry.setDrawRange(n,r)})}const f3=b(0,-1,0);function Yc(e,t,s,i,o){e.position.copy(t);const n=o.subVectors(s,t).length();n>1e-5&&e.quaternion.setFromUnitVectors(f3,o.multiplyScalar(1/n)),e.scale.y=n/i}function p3(e){const t=b(),s=b(),i=b();let o=0,n=0,r=0;return(a,c,l,h,u,d,f)=>{const p=l.zero||l.swimming;e.gauge?.(l.jet);const m=!l.grounded&&!p,{levels:y,pelvis:g,pace:v}=a,x=(y[1].swing-y[0].swing)*.5,w=f||!u?1:1-Math.exp(-u*14),M=d==="camera";o+=(Number(M)-o)*w,n+=(Number(d==="radio"||d==="kite"||d==="watch"||M)-n)*w,r+=(Number(M)-r)*w;const k=f?0:Math.sin(h*1.86)*.0042,C=p?-.1:-.083*v+.058*c,_=e.jacket;_.position.copy(g),_.position.y-=.029,_.position.z+=.035,_.rotation.set(C,-.135*x,-.045*x+k,"YXZ"),e.waist.position.copy(_.position),e.waist.quaternion.copy(_.quaternion),e.bib?.position.copy(_.position),e.bib?.quaternion.copy(_.quaternion),e.helmet.position.set(0,.67+k,-.066).applyQuaternion(_.quaternion).add(_.position),e.helmet.rotation.set(L.clamp(c,-.94,.74),-.03*x,-.032*x,"YXZ");for(let A=0;A<2;A++){const V=A===0?-1:1,F=y[A],j=A===0?o:n;Yc(e.thighs[A],F.hip,F.knee,.425,t),Yc(e.shins[A],F.knee,F.ankle,.411,t),e.boots[A].position.copy(F.ankle),e.boots[A].quaternion.copy(F.boot);const T=e.sleeves[A],S=e.cuffs[A];i.set(V*.242,.399+k,-.015).applyQuaternion(_.quaternion).add(_.position),T.position.copy(i);const z=(p?.21:m?-.08:-.108)-F.swing*.56+V*.67*k,P=.56+.25*r+.23*c,R=L.lerp(z,P,j),B=L.lerp((p?.42:m?.65:.135)+.12*v,.197,j);T.rotation.set(R,-.04*V,B*V,"YXZ"),s.set(0,-.295,0).applyQuaternion(T.quaternion).add(i),S.position.copy(s);const $=z+.326+.44*v+(m?.27:0),D=2.12+.48*r+.47*c;S.rotation.set(L.lerp($,D,j),V*(.12+j*(A===0?.67:.26)),-V*.057,"YXZ")}}}function m3(e,t){const s=i3(e);u3(s,t);const{root:i}=s,o=p3(s),n=h3(),r=d3(i,n),a=b(),c=b(),l=b(),h=b(),u=new Gt;i.visible=!1;function d(f,p,m,y,g=!1){const v=c.subVectors(t.position,f.feet).length(),x=1-Math.abs(t.quaternion.dot(f.view));if(f.seated||g||p.scope||v<1.12||v>2.1||x>.022){i.visible&&n.reset(),i.visible=!1;return}i.visible=!0,c.divideScalar(v),a.set(1,0,0).applyQuaternion(t.quaternion),l.crossVectors(a,c).normalize(),a.crossVectors(c,l),i.position.copy(f.feet).addScaledVector(l,yi),i.quaternion.setFromRotationMatrix(u.makeBasis(a,c,l));const w=Math.asin(L.clamp(t.getWorldDirection(h).dot(c),-1,1)),M=p.elapsed??p.time,k=n.taps,C=n.sample(f,i.quaternion,!!f.grounded,y,M,!!p.reduced);return r(C,!!f.grounded&&!f.swimming),o(C,w,f,M,y,m,!!p.reduced),n.taps>k}return{root:i,update:d}}const aa=b(),t1=b(),Di=b(),g3=new K;class y3{flying=!1;onApproach=!1;slant=!1;beaconVisible=!1;closing=0;climb=0;drift=0;dx=0;dy=0;read(t){if(this.flying=!t.landed,!this.flying){this.onApproach=this.slant=this.beaconVisible=!1,this.closing=this.climb=this.drift=this.dx=this.dy=0;return}const s=$t(t.near.id);this.onApproach=t.altitude<58&&(!s||Ps(t.near,t.pos,13)),this.slant=s&&!Ps(t.near,t.pos),dh(t,aa).sub(t.pos),this.beaconVisible=aa.lengthSq()>=30**2||$t(t.target.id)&&(t.near.id!==t.target.id||!this.onApproach),aa.normalize(),this.closing=Di.copy(t.vel).addScaledVector(t.target.velocity,t.corona?-1.6423529411764706:-1).dot(aa),xe(t.near,t.pos,t1),this.climb=Di.subVectors(t.vel,t.near.velocity).dot(t1),Di.addScaledVector(t1,-this.climb),this.drift=Di.length(),Di.applyQuaternion(g3.copy(t.rot).invert()),this.dx=Di.x,this.dy=Di.z}}const s0=de*10.5/24,Hc=7.15*Math.cos(de/48)-.699,v3=[Hc*Math.sin(s0)-.264*Math.cos(s0),.766,-Hc*Math.cos(s0)-.264*Math.sin(s0)],Gc=-s0+.324,fs=1319237,x3=1586295,uc=new J(3.278,1.85,.529),Ih=new J(.543,2.05,2.43),U="gilt",C0="glow",Xt=[cc,0,0],b3=[0,.218,-.135],ra=[0,.399,.024],w3=[0,.25,.041],sr=[.448,.838,1.238,1.648,2.448],Eh=[0,1,2,3,2];function M3(e){const t=L2(4191),s=128,i=new Uint8Array(s*s*4);for(let c=0;c<s;c++)for(let l=0;l<s;l++){const h=l/s,u=c/s,f=208+Math.sin(de*(u*24+Math.sin(h*de+Math.cos(u*de*4))*.253))*28+42*t()-18*Math.sin(de*(u*5+.12*Math.sin(h*de)));i.set([f,f*.926,f*.872,255],(l+c*s)*4)}const o=new zr(i,s,s);o.wrapS=o.wrapT=Mo,o.magFilter=So,o.minFilter=yh,o.generateMipmaps=o.needsUpdate=!0;const n=new It({vertexColors:!0,map:o,roughness:.481,metalness:.05}),r=new It({vertexColors:!0,roughness:.254,metalness:.39,side:tt});r.color.setScalar(e?1.31:1.4);const a=new Et({vertexColors:!0,side:tt});return{cedar:n,stone:n,linen:n,iron:r,gilt:r,patina:r,pane:r,contact:r,ink:r,glow:a}}class k3{constructor(t){this.w=t}w;root=new Mc;bones=[this.root];spans=[];moving(t,s,i,o=this.root){const n=this.w,r=new Mc,a=this.bones.length,c=new Map;for(const[l,h]of n.batch)c.set(l,h.pos.length/3);this.bones.push(r),r.name=t,o.add(r),r.position.set(...s).sub(o.position),n.with(s,0,i);for(const[l,h]of n.batch){const u=h.pos.length/3,d=c.get(l)??0;u>d&&this.spans.push({finish:l,start:d,end:u,joint:a})}return r}finish(){const t=this.w.finish("Nightjar");t.add(this.root),t.updateMatrixWorld();const s=new n2(this.bones);for(const i of[...t.children]){if(!(i instanceof O))continue;const o=i.geometry,n=o.getAttribute("position").count,r=this.spans.filter(h=>i.material===this.w.mats[h.finish]);if(!r.length)continue;const a=new Uint16Array(n*4),c=new Uint8Array(n*4);for(let h=0;h<n;h++)c[h*4]=255;for(const{start:h,end:u,joint:d}of r)for(let f=h;f<u;f++)a[f*4]=d;o.setAttribute("skinIndex",new a2(a,4)),o.setAttribute("skinWeight",new gh(c,4,!0));const l=new kc(o,i.material);l.bind(s),l.name=i.name,l.castShadow=i.castShadow,l.receiveShadow=i.receiveShadow,l.boundingSphere=new Es(b(0,.279,0),.51),t.remove(i),t.add(l)}return t.children.find(i=>i instanceof kc)?.geometry.addEventListener("dispose",()=>s.dispose()),t}}function z3(e){e.box([0,.009,0],[.255,.019,.193],Aa);for(const t of[-1,1])for(const s of[-1,1])e.cyl([t*.097,.008,s*.086],.027,.052,Ie,U,9,0,.021),e.cyl([t*.097,.027,s*.086],.027,.011,ft,U,9);e.box([0,.046,0],[.451,.034,.31],Sc),e.box([0,.066,0],[.448,.009,.305],Jt,U),e.box([0,.136,0],[.421,.137,.278],rc),e.box([0,.206,0],[.45,.015,.309],Jt,U),e.box([0,.215,0],[.43,.008,.29],fs,U),e.box([0,.135,.141],[.361,.119,.008],fs,U);for(const t of[-1,1]){e.box([0,.137+t*.051,.147],[.365,.004,.004],ft,U),e.box([.191*t,.134,.137],[.024,.13,.022],Ac);for(const s of[-1,1]){e.cyl([.193*t,.14,.132*s],.013,.131,Ie,U,8);for(const i of[.087,.184])e.cyl([.193*t,i,.132*s],.018,.021,ft,U,8)}e.box([.213*t,.132,0],[.007,.092,.203],Sc);for(let s=-2;s<=2;s++)e.box([.218*t,.132,.036*s],[.006,.025,.025],s%2===0?Jt:Ac,U,[.7854,0,0]);e.rod([.104*t,.219,-.132],[.202*t,.219,-.132],.015,Ie,U,10)}for(let t=-8;t<=8;t++)e.box([t*.019,.171,.148],[.009,.009,.002],t%3===0?ft:Jt,U,[0,0,.7854]);e.box([.017,.125,.149],[.08,.041,.006],Ie,U),e.box([.017,.125,.153],[.075,.036,.003],fs,U);for(let t=0;t<3;t++)e.box([.013+.011*t,.125,.155],[.003,.021,.0017],ft,U);for(const t of[-1,1])e.box([-.004+t*.004,.125,.155],[.003,.023,.0017],ft,U,[0,0,-.35*t]),e.cyl([.017+t*.033,.125,.156],.0024,.003,ft,U,6,Xt),e.box([t*.191,.218,.017],[.004,.001,.199],Jt,U);e.cyl([0,.27,-.038],.012,.06,Ie,U,10),e.rod([0,.293,-.038],[0,.344,.024],.01,ft,U,9),e.cyl([0,.373,.024],.006,.065,Jt,U,10),e.cyl([0,.346,.024],.014,.014,Ie,U,10),e.cyl([0,.241,-.038],.036,.046,Jt,U,12,0,.019)}function S3(e){const t=new Za;t.moveTo(-.215,0),t.lineTo(.215,0),t.lineTo(.215,.154),t.absarc(0,.154,.215,0,Math.PI,!1),t.closePath();const s=new r2(t,{depth:.018,curveSegments:14,bevelThickness:.004,bevelSize:.004,bevelSegments:1});e.add(s,"cedar",rc,[0,0,-.024]),s.dispose(),e.box([0,.081,.001],[.418,.167,.009],fs,U);const i=[0,.159,.005];e.cyl(i,.206,.006,fs,U,42,Xt),e.ring([0,.159,.012],.203,.005,Jt,U,0,34,Math.PI);for(const o of[-1,1])e.rod([.203*o,.01,.012],[.203*o,.159,.012],.005,Jt,U);e.ring([0,.159,.011],.182,.0024,ft,U,0,41),e.ring([0,.159,.011],.155,.0019,Jt,U,0,36);for(let o=0;o<28;o++){const n=de*o/28;Math.cos(n)<-.82||e.with([.169*Math.sin(n),.159+.169*Math.cos(n),.011],0,()=>{const r=o%7===0?.014:.007;e.box([0,0,0],[r,r,.003],o%7===0?uc:ft,o%7===0?C0:U,[0,0,.7854])})}for(const o of[-1,1])e.cyl([o*.136,.067,.011],.028,.006,ft,U,18,Xt),e.cyl([o*.146,.071,.015],.027,.005,fs,U,18,Xt);e.with([0,.046,.018],[0,0,-.053],()=>{e.box([0,0,0],[.126,.049,.005],A0,U),e.box([-.006,-.004,.003],[.114,.04,.002],16177822,U),e.cord([[-.032,-.012,.005],[-.021,.012,.005],[-.019,-.003,.005],[-.004,.01,.005],[-.006,-.012,.005],[.003,-.004,.005]],.0012,Aa,U,15),e.cord([[.016,.001,.005],[.01,.003,.005],[.001,-.009,.005],[.008,-.011,.005],[.017,.001,.005],[.016,-.01,.005],[.027,-.006,.005]],.0012,Aa,U,15),e.cord([[-.029,-.018,.005],[.002,-.016,.005],[.036,-.014,.005]],8e-4,Aa,U,6),e.cyl([.049,.009,.006],.008,.006,10696484,U,9,Xt)})}function Zc(e,t){const s=new Za;s.moveTo(.005,.013),s.bezierCurveTo(.038,.065,.123,.124,.159,.116),s.bezierCurveTo(.18,.115,.15,.051,.142,.038),s.bezierCurveTo(.125,.006,.089,-.031,.051,-.018),s.quadraticCurveTo(.025,-.015,.005,.013);const i=new Za;i.moveTo(.007,.013),i.bezierCurveTo(.042,.033,.117,.008,.119,-.021),i.bezierCurveTo(.125,-.038,.1,-.06,.103,-.082),i.quadraticCurveTo(.104,-.094,.113,-.125),i.bezierCurveTo(.099,-.113,.078,-.093,.059,-.081),i.bezierCurveTo(.031,-.071,.017,-.025,.007,.013);for(const o of[i,s]){const n=new vh(o,7);if(t<0&&n.index){const l=n.index.array;for(let h=0;h<l.length;h+=3){const u=l[h];l[h]=l[h+1],l[h+1]=u}}const r=o===s?.041:-.03,a=.076,c=o===s?.003:0;e.add(n,U,ft,[0,0,c],[t,1,1]);for(const l of[-1,1])e.add(n,U,o===s?x3:1206646,[a*t*(1-.93),r*(1-.93),c+l*.0015],[t*.93,.93,1]),e.add(n,U,o===s?1677735:fs,[a*t*.196,r*.186,c+l*.002],[t*.742,.746,1]);n.dispose()}for(const o of[.006,-.005])e.cord([[.009*t,.011,o],[.046*t,.039,o],[.121*t,.096,o],[.159*t,.114,o]],.0019,ft,U,6),e.cord([[.011*t,.006,o],[.067*t,.008,o],[.107*t,.007,o],[.146*t,.04,o]],.0021,Jt,U,6),e.cord([[.014*t,.003,o],[.055*t,-.032,o],[.08*t,-.081,o],[.108*t,-.119,o]],.0021,ft,U,7);for(let o=0;o<5;o++){const n=.065+o*.016;e.cyl([n*t,-.008+o*o*.00194,0],.0028,.016,A0,U,7,Xt)}for(const[o,n,r]of[[.103,.048,.024],[.071,-.042,.016]])e.cyl([o*t,n,0],r,.014,ft,U,20,Xt),e.cyl([o*t,n,0],r*.868,.015,fs,U,20,Xt),e.box([o*t,n,0],[r*.69,r*.69,.017],o>.1?uc:Ih,C0,[0,0,de/8]),e.box([o*t,n,0],[r*.103,r*1.44,.018],A0,C0)}function A3(e){e.ball([0,.012,0],[.019,.036,.017],Ie,U),e.ball([0,.052,0],[.017,.019,.015],ft,U),e.cyl([0,-.033,0],.007,.058,Jt,U,9,0,.017);for(let t=0;t<4;t++)e.cyl([0,-.051+.011*t,0],.0095+t*.0022,.004,fs,U,9);e.ball([0,.018,.013],[.012,.022,.009],Ih,C0);for(const t of[-1,1])e.ball([t*.011,.057,.009],.006,fs,U),e.cord([[0,.056,0],[t*.018,.082,.007],[t*.042,.091,.005],[t*.048,.091,.004]],.0019,ft,U,7),e.ball([t*.048,.091,.004],.0049,uc,C0)}function _3(e){e.cyl([0,0,.015],.026,.026,Ie,U,16,Xt),e.cyl([0,0,.026],.018,.019,ft,U,12,Xt),e.box([.029,0,.039],[.072,.014,.01],Jt,U),e.cyl([.063,0,.041],.013,.017,ft,U,10,Xt),e.cyl([.063,0,.064],.008,.043,Ie,U,9,Xt),e.cyl([.063,0,.08],.013,.036,rc,"cedar",12,Xt,.018),e.cyl([.063,0,.101],.012,.008,ft,U,9,Xt)}function Kc(e,t,s){e.ring([0,0,0],t-.005,.0045,Jt,U,0,s);for(let i=0;i<s;i++){const o=de*i/s;e.box([Math.sin(o)*t,Math.cos(o)*t,0],[.006,.009,.008],ft,U,[0,0,-o])}for(let i=0;i<3;i++)e.box([0,0,0],[.004,t*2-.006,.005],ft,U,[0,0,de*i/6]);e.cyl([0,0,0],.007,.017,Ie,U,9,Xt),e.cyl([0,0,.009],.004,.004,ft,U,7,Xt)}const Dh=e=>de*Math.max(0,Math.min(1,(e-.35)/(3.328-.35))),Lh=[-.079,-.026,.027,.08];function C3(e){const t=[0,0,cc];e.cyl([0,0,0],.035,.251,Jt,U,20,t);for(let s=0;s<5;s++)e.cyl([-.132+s*.066,0,0],.036,.003,ft,U,20,t);for(let s=0;s<sr.length;s++)e.with([Lh[Eh[s]],0,0],[-Dh(sr[s]),0,0],()=>{e.cyl([0,0,.04],.004,.012,A0,U,7,Xt)});for(const s of[-1,1]){e.cyl([s*.131,0,0],.042,.013,Ie,U,16,t),e.cyl([s*.146,0,0],.023,.023,ft,U,16,t);for(let i=0;i<10;i++){const o=de*i/10;e.box([s*.132,Math.sin(o)*.041,Math.cos(o)*.041],[.014,.009,.011],ft,U,[-o,0,0])}}}function T3(e){const t=e.w;t.box([0,.226,.117],[.252,.018,.033],Ie,U);for(const s of[-1,1])t.box([s*.154,.232,.041],[.023,.039,.069],Ie,U),t.cyl([s*.154,.25,.041],.033,.024,Jt,U,12,[0,0,cc]);return Lh.map((s,i)=>e.moving("Reed "+["G","B","D","E"][i],[s,.238,.12],()=>{const o=.044-i*.0015;t.box([0,0,-o*.5],[.026,.004,o],A0,U),t.box([0,.002,-o+.007],[.028,.006,.013],ft,U),t.cyl([0,.004,0],.006,.005,fs,U,8),t.cyl([0,.007,0],.003,.002,ft,U,7)}))}function P3(e,t){const s=new D2(t,M3(t)),i=new k3(s);z3(s);const o=i.moving("Star chart",b3,()=>S3(s)),n=i.moving("Moth",ra,()=>A3(s)),r=i.moving("West wing",ra,()=>Zc(s,-1),n),a=i.moving("East wing",ra,()=>Zc(s,1),n),c=i.moving("Winding key",[.102,.126,.154],()=>_3(s)),l=i.moving("Pinion",[-.061,.125,.157],()=>Kc(s,.021,10)),h=i.moving("Escapement",[-.12,.125,.157],()=>Kc(s,.036,17)),u=i.moving("Pinned cylinder",w3,()=>C3(s)),d=T3(i),f=i.finish(),p=new De(16760445,.274,1.09,2);p.position.set(.292,.523,.396),f.add(p),f.position.set(...v3),f.rotation.y=Gc;const m=b(0,.301,.068).applyAxisAngle(b(0,1,0),Gc).add(f.position),y=b(),g=b();function v(x,w,M=!1){const k=Math.max(0,x),C=L.smoothstep(k,.02,.42),_=C*(1-L.smoothstep(k,2.92,3.328)),A=Dh(k),V=M?0:Math.sin(w*1.71);o.rotation.x=-.076-.251*C,c.rotation.z=1.152-de*L.smoothstep(k,0,.35),l.rotation.z=-A*1.7,h.rotation.z=A,u.rotation.x=A,n.position.y=ra[1]+.037*C,n.rotation.y=(M?0:de*L.smoothstep(k,.448,3.18))+.153+.126*V*C,n.rotation.x=-.217;const F=(M?0:.116*V*C)+.224*_*(1+Math.cos(k*9.52));r.rotation.y=.479-.24*C+F,a.rotation.y=-r.rotation.y;for(let j=0;j<d.length;j++){let T=0;for(let S=0;S<sr.length;S++){if(Eh[S]!==j)continue;const z=k-sr[S];z>=0&&z<.375&&(T+=Math.exp(-10*z)*Math.cos(58*z)*(1-L.smoothstep(z,.22,.375))),z<0&&z>-.081&&(T+=1+z/.081)}d[j].rotation.x=.304+.281*T}}return v(0,0),{group:f,solids:[],points:[{id:"crank",label:"Wind the music box",pos:m.toArray(),range:3.2}],update(x){f.getWorldPosition(y).sub(x.camera.position),y.y+=.279;const w=y.length();if(f.visible=w<(x.quality===0?13:21)&&y.dot(x.camera.getWorldDirection(g))>-.55,p.visible=f.visible&&w<4.5,p.intensity=.274*(1-L.smoothstep(w,2.8,4.5)),!f.visible)return;const M=x.flags.crank===1?x.flags.tines??6:0;v(M,x.time,!!x.reduced)}}}const F3=`
uniform float time,life,flutter;
varying vec2 st;
varying float soft;
varying vec3 tint;
void main(){
  st=uv;
  tint=color;
  vec3 p=position;
  float r=abs(position.x)/2.64;
  float wing=sin(time*3.35-.8*r-.26*p.y);
  float angle=mix(1.16,.19+.41*wing,life)+.056*r;
  float flap=mix(.19,angle,flutter);
  p.z+=r*2.64*sin(flap);
  p.x*=cos(flap);
  p.y+=r*r*.16*wing*flutter;
  soft=.8-.27*sin(flap);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`,R3=`
uniform float life;
varying vec2 st;
varying float soft;
varying vec3 tint;
float spiral(vec2 p,vec2 at,vec2 scale){return length((p-at)*scale);}
float band(float d,float r,float w){
  return 1.-smoothstep(w*.36,w,abs(d-r));
}
void main(){
  bool tail=st.y>1.;
  vec2 q=vec2(st.x,st.y-(tail?2.:0.));
  float s=q.x, t=q.y;
  float grain=fract(sin(dot(floor(q*950.),vec2(12.9898,78.233)))*43758.54);
  float dust=.92+grain*.13;
  float flutes=(t+.033*sin(s*6.+q.y*3.))*(tail?8.:12.);
  float fan=abs(fract(flutes)-.5);
  float vein=smoothstep(.44,.5,fan);
  float rim=smoothstep(.79,.93,s+.013*sin(t*87.));
  float edge=(1.-smoothstep(.018,.047,min(t,1.-t)))+smoothstep(.983,.998,s);
  float fleck=band(s,.911+.027*sin(flutes*6.283),.015)*smoothstep(.15,.37,1.-fan);
  float stria=band(s,.637+.26*t+.067*sin(t*5.9),.018);
  float cell=spiral(q,tail?vec2(.641,.41):vec2(.56,.49),tail?vec2(1.,.98):vec2(1.65,1.));
  vec3 aureate=mix(vec3(.78,.18,.021),vec3(1.93,.95,.162),smoothstep(.0,.9,s));
  vec3 amber=mix(aureate,vec3(2.3,1.26,.385),.17+.39*fan+.32*stria);
  amber=mix(amber,vec3(.038,.009,.014),.996*rim);
  amber*=1.-(.69*vein+.095*sin(q.x*72.+.8*sin(t*48.)));
  amber+=vec3(2.05,1.33,.43)*min(1.,edge+fleck+.53*band(s,.827+.024*cos(t*38.),.009));
  vec3 eye=vec3(.012,.033,.07)+vec3(.04,.71,1.)*band(cell,.096,.021);
  eye+=vec3(3.2,1.35,.179)*(band(cell,.159,.021)+band(cell,.056,.006));
  eye+=vec3(2.42,2.7,2.59)*(1.-smoothstep(.009,.026,cell));
  amber=mix(amber,eye,1.-smoothstep(.166,.182,cell));
  vec3 c=amber*mix(.26,1.2,life)*dust*soft*tint;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function V3(){const e=new Zs;for(const t of[-1,1])for(const s of[!0,!1])for(let n=0;n<=48;n++){const r=n/48,a=Math.pow(Math.sin(r*Math.PI),.56),c=s?Math.exp(-Math.pow((r-.725)/.056,2)):0,l=(s?.69+.91*a:.74+1.21*a+.55*(1-r))+.03*Math.sin(r*14*Math.PI),h=s?.07+r*1.42:-.73+r*.92;for(let u=0;u<=12;u++){const d=u/12,f=.024+l*d*Math.cos(h)+.49*c*d*d+(s?0:.21*Math.pow(1-r,4)*d),p=(s?-.035:.159)-l*d*Math.sin(h)-1.08*c*d*d+.096*(1-d),m=(s?-.014:.035)+.14*d*d+.026*Math.sin(r*23)*d,y=e.vertex(b(t*f,p,m),new J(s?16768970:16774879),d,r+(s?2:0));u&&n&&e.quad(y-12-2,y-1,y,y-12-1)}}return e.geometry}function B3(e){const t=new ot,s=new Zs,i=new I0(816),o=new J(7352606),n=new J(16763734).multiplyScalar(1.9);for(let h=0;h<=11;h++){const u=.41-h*.095,d=h<4?.11:(1-h/15)*.14;s.tube([b(0,u,0),b(0,u-.06,0),b(0,u-.108,0)],[d*.74,d,d*.86],9,o,i),s.tube([b(0,u-.04,.001),b(0,u-.061,.001)],[d+.011,d+.011],8,n,i)}for(const h of[-1,1]){const u=new xs([b(.035*h,.35,.02),b(.139*h,.61,.082),b(.39*h,.798,.074),b(.54*h,.805,.064)]);s.tube(u.getPoints(10),Array.from({length:11},(d,f)=>.018-f*88e-5),6,n,i);for(let d=1;d<12;d++){const f=u.getPoint(d/12);s.tube([f.clone(),f.add(b(.082*h,.094*Math.sin(d*.23),.012))],[.012,.004],3,n,i)}for(let d=0;d<3;d++)s.tube([b(0,.27-.13*d,.04),b(.19*h,.23-.21*d,.12),b(.28*h,.14-.27*d,.07)],[.022,.015,.006],4,o,i)}const r={time:{value:0},life:{value:0},flutter:{value:1}};t.add(new O(V3(),new Z({uniforms:r,vertexShader:F3,fragmentShader:R3,vertexColors:!0,side:tt})),new O(s.geometry,new Et({vertexColors:!0,side:tt}))),e.add(t);const a=new Zs;for(const h of[-1,1])for(const u of[!1,!0]){const d=a.vertex(b(),n);for(let f=0;f<=8;f++){const p=f/8,m=1.06-.47*p+.19*Math.sin(p*3.14),y=a.vertex(b(m*h,u?-.92*p:-.18+p*.75,(u?.06:.12)*p),f<2?n:new J(16767634));f&&a.idx.push(d,y-1,y)}}const c=new vs(a.geometry,new Z({vertexColors:!0,side:tt,uniforms:r,vertexShader:`
    varying vec3 ink;
    uniform float time,life,flutter;
    void main(){
      float n=float(gl_InstanceID);
      vec3 p=position;
      float t=time*(.48+.22*sin(n))+n;
      float flap=sin(t*17.2)*flutter;
      p.z+=abs(p.x)*flap;
      p.x*=cos(flap*1.26);
      p.xy=mat2(cos(t),-sin(t),sin(t),cos(t))*p.xy;
      p=(instanceMatrix*vec4(p,1.)).xyz;
      p+=vec3(sin(t)*1.5,.4*sin(t*1.8),cos(t)*1.5)*flutter;
      p.y=mix(p.y*.62,p.y,life);
      ink=color*mix(vec3(.09,.28,.29),vec3(1.2,1.5,1.6),life);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec3 ink;
    void main(){
      gl_FragColor=vec4(ink,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),64),l=new ic;for(let h=0;h<c.count;h++){const u=Wt*i.unit(),d=i.between(2,14),f=1.9+(14-d)*.46;l.position.set(Math.cos(u)*f,d,Math.sin(u)*f),l.scale.setScalar(i.between(.061,.17)),l.rotation.y=u,l.updateMatrix(),c.setMatrixAt(h,l.matrix)}return c.frustumCulled=!1,e.add(c),h=>{const u=Qa(h.time);r.time.value=h.time,r.life.value=u,r.flutter.value=h.reduced?.08:1,zd(h,t.position),t.rotation.set(-.21+.14*Math.sin(h.time)*r.flutter.value,.21*Math.cos(h.time*.5),Math.sin(h.time*.45)*.11)}}function j3(e){const t=new Zs,s=new Zs,i=new I0(88),o=new J(10840626),n=new J(3499114),r=new J(15114841);for(const y of[-1,1]){const g=[b(y*.106,-.9,0),b(y*.087,.26,0),b(y*.05,1.3,0),b(y*.18,1.58,0),b(y*.323,1.83,0)];t.tube(g,[.05,.052,.034,.031,.016],7,n,i);const v=[];for(let x=0;x<=18;x++){const w=Math.PI*x/18;v.push(b(.38*y*Math.sin(w),2.05-.53*Math.cos(w),0))}t.tube(v,v.map((x,w)=>.017+.011*Math.cos(w*.7)),6,o,i);for(const x of[!0,!1]){const w=new J(16772559),M=s.vertex(b(y*.036,2.06,.028),r),k=[];for(let C=0;C<=14;C++){const _=C/14,A=x?.25:.196,V=x?.21+.94*_:-.18-1.1*_,F=A*(.64+.58*Math.sin(_*2.7)),j=b(y*(.02+F*Math.cos(V)),2.06+Math.sin(V)*F,.028+.048*Math.sin(_*2.4));k.push(j);const T=s.vertex(j,w);C&&s.idx.push(M,T-1,T)}t.tube(k,k.map(()=>.009),4,o,i)}}t.tube([b(0,.034,0),b(0,.16,0),b(0,.28,0),b(0,.34,0)],[.22,.168,.183,.136],10,o,i),t.tube([b(0,.52,0),b(0,.59,0),b(0,.62,0)],[.132,.143,.123],8,r,i),t.tube([b(0,1.19,0),b(0,1.36,0),b(0,1.39,0)],[.101,.088,.121],10,r,i),t.tube([b(0,1.62,.013),b(0,2.05,.015),b(0,2.6,.015),b(0,2.86,.015)],[.005,.019,.026,.001],6,r,i);const a=new ot,c=new O(t.geometry,new It({roughness:.46,metalness:.6,vertexColors:!0,side:tt})),l=new O(s.geometry,e),h=new O(new c2(.081),e),u=new Float32Array(h.geometry.attributes.position.count*3);u.fill(1),h.geometry.setAttribute("color",new We(u,3)),h.position.set(0,2.067,.03),h.scale.y=2.5;const d=document.createElement("canvas");d.width=d.height=96;const f=d.getContext("2d"),p=f.createRadialGradient(48,48,.2,48,48,48);p.addColorStop(0,"#fff4d7"),p.addColorStop(.1,"rgba(255,177,84,.76)"),p.addColorStop(.34,"rgba(255,153,51,.22)"),p.addColorStop(.67,"rgba(238,131,45,.05)"),p.addColorStop(1,"rgba(248,132,23,0)"),f.fillStyle=p,f.fillRect(0,0,96,96);const m=new bn(new xh({map:new ys(d),blending:ue,depthWrite:!1,fog:!1}));return m.scale.setScalar(2.8),m.position.set(0,2.07,.072),a.add(c,l,h,m),{body:a,halo:m}}function $3(e){const t=new Et({color:16760681,vertexColors:!0,side:tt}),{body:s,halo:i}=j3(t),o=[],n=[45,63,86,107,127,145,166,183,203,222],r=b(),a=new De(16757600,0,8.2,1.85);e.group.add(a);for(const[l,h]of n.entries()){const u=h/e.radius;if(u>Sd)continue;const d=Ad(u).addScaledVector(_1,(l%2?-1:1)*1.53/e.radius).normalize(),f=l?s.clone():s,p=b().crossVectors(_1,d).normalize();f.quaternion.setFromRotationMatrix(new Gt().makeBasis(b().crossVectors(d,p),d,p)),f.position.copy(d).multiplyScalar(e.radius+e.height(d)-.067),f.name="Brass moth "+(l+1),e.group.add(f),o.push(f)}let c=0;return l=>{const h=l.flags.crank||l.phase===3;c=L.damp(c,h?1:.13,1.9,l.dt||1),i.material.opacity=c,t.color.setRGB(1,.55,.21).multiplyScalar(.4+2.6*c);let u=100;a.intensity=0,r.subVectors(l.camera.position,e.center);for(const[d,f]of o.entries()){const p=f.position.distanceToSquared(r);f.visible=p<7569,p<u&&(u=p,a.position.set(0,1.93,.12).applyQuaternion(f.quaternion).add(f.position),a.intensity=(6.7+.46*Math.sin(1.94*l.time+d*Wt*.33))*c)}}}function I3(){const e=document.createElement("canvas");e.width=768,e.height=472;const t=e.getContext("2d");t.fillStyle="#122a32",t.fillRect(0,0,768,472),t.strokeStyle="#e9b36c",t.lineWidth=5,t.strokeRect(12,12,744,448),t.strokeRect(23,23,722,426),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#f7d5a4",t.font="500 40px Cinzel,serif",t.fillText("✦",384,87),t.font="500 63px Cinzel,serif",t.fillText("Night orchard",384,174),t.fillRect(284,248,200,2),t.font="italic 48px serif",t.fillText("Tavi   ·   Leth   ·   Ma",384,331);for(const o of[47,721])for(const n of[47,425])t.beginPath(),t.arc(o,n,8,0,Wt),t.fill();const s=new ys(e);s.colorSpace=ti,s.anisotropy=4;const i=new O(new sc(.78,.48,.056),new Et({map:s}));return i.position.set(0,1.64,1.02),i.rotation.x=-.12,i}function E3(e,t,s){const i=new Zs,o=new Zs,n=new Zs,r=new I0(821254),a=new J(6504760),c=new J(14853458),l=new J(12806964),h=(F,j,T,S,z,P,R=7)=>{const B=new xs(j),$=Array.from({length:T+1},(D,E)=>L.lerp(S,z,E/T));return F.tube(B.getPoints(T),$,R,P,r),B},u=(F,j)=>{const T=M0(t).clone().addScaledVector(_1,F).addScaledVector(fh,j).normalize();return T.multiplyScalar(t.radius+t.height(T)).sub(M0(t)).dot(uh)};for(let F=0;F<15;F++){const j=Wt*F/15,T=[b(.1,1.5,0)];for(let S=1;S<=7;S++){const z=S*.62,P=j+.2*Math.sin(.61*S+F),R=z*Math.cos(P),B=z*Math.sin(P);T.push(b(R,u(R,B)+Math.max(0,.78-.42*S)+.039*Math.sin(S*2),B))}h(i,T,14,r.between(.23,.42),.014,a)}for(let F=0;F<4;F++){const j=[];for(let T=-2;T<=15;T++){const S=Wt*F/4+T*.279,z=.34+.08*Math.cos(T*.47)+.13*Math.max(0,T-8);j.push(b(Math.cos(S)*z+.16*Math.sin(T*.47),.439*T,Math.sin(S)*z))}h(i,j,24,.619,.257,a.clone().multiplyScalar(r.between(.76,1.26)),10)}for(let F=0;F<3;F++){const j=F===0?1.26:F===1?1.95:2.06,T=[];for(let S=0;S<=42;S++){const z=S*Wt/42;T.push(b(.946*Math.cos(z),j+.039*Math.sin(2*z),.969*Math.sin(z)))}o.tube(T,T.map(()=>.027),6,c,r);for(let S=0;S<42;S+=3){const z=T[S];o.tube([z.clone().multiply(b(.57,1,.57)),z],[.044,.033],5,l,r)}}for(const F of[-.24,.24])o.tube([b(F,1.95,.93),b(F,1.75,.98),b(F,1.28,.92)],[.014,.023,.018],6,l,r);const d=[],f=[];function p(F,j,T){d.push(F.x,F.y,F.z),f.push(j.r,j.g,j.b,T)}function m(F,j){const T=r.between(1.15,3.49),S=F.clone().add(b(.052,T*-1,.01)),z=R=>S.clone().add(b(.002*R,-R,0));o.tube([F,S],[.014,.014],4,l,r),o.tube([S,z(.1),z(.12),z(.34),z(.41),z(.43)],[.01,.117,.122,.151,.214,.19],12,c,r),o.tube([z(.12),z(.5),z(.62),z(.72)],[.012,.013,.055,.004],6,l,r),p(z(.46),new J(j%2?16746294:16764525),1.26);const P=[z(.7)];for(let R=1;R<=5;R++)P.push(z(.7+.075*R).add(b(R*.035,.012*R,.075*Math.sin(R*.7))));o.tube(P,[.035,.052,.045,.042,.032,.002],4,new J(13383717),r)}const y=(F,j,T,S)=>{const z=b(Math.cos(S),0,Math.sin(S)).multiplyScalar(j),P=b(z.z,0,-z.x).multiplyScalar(.33),R=F.clone().addScaledVector(z,.48).add(b(0,-j*.72,0)),B=F.clone().add(z).add(b(0,-j*1.24,0)),$=n.vertex(F,T.clone().multiplyScalar(.27)),D=T.clone().multiplyScalar(1.8);n.vertex(R.clone().add(P),T),n.vertex(B,D),n.vertex(R.clone().sub(P),T),n.quad($,$+1,$+2,$+3)};function g(F,j){const T=r.azimuth(),S=r.between(.12,.27),z=new J(r.choose([8758783,3730926,6145279,11180543,15586047,8781276]));z.multiplyScalar(r.between(.44,1.17));const P=Math.ceil((s===0?5.2:7)*j);let R=F;for(let B=0;B<P;B++){const $=B/P,D=T+B*2.39996,E=F.clone().add(b(Math.cos(D)*.058+.12*$,-$*j,Math.sin(D)*.058+.18*$*$));y(E,S*(1.17-.73*$),z,D),R=E}p(R,z,r.between(.23,.51))}for(let F=0;F<18;F++){const j=F*2.399963,T=r.between(5.7,8.55)*(1-.52*F/17),S=4.26+F*.222,z=b(Math.cos(j)*T,S+r.between(.82,2.01),Math.sin(j)*T*.8-.48),P=[b(.2*Math.sin(j),2.19+F*.134,.21*Math.cos(j))];for(let B=1;B<=6;B++){const $=B/6,D=z.clone().multiplyScalar($);D.y=S-1.36+$*3.52+Math.sin($*4.42)*.65+r.between(-.39,.39),D.x+=Math.sin($*5+F)*.68,D.z+=Math.cos($*6+F)*.74,P.push(D)}const R=h(i,P,18,.319-.072*F/18,.038,a,8);F%2===0&&m(R.getPoint(.66+.11*Math.sin(F)),F);for(let B=0;B<6;B++){const $=.45+.5*B/6,D=R.getPoint($),E=j+(B%2===0?-1:1)*r.between(.42,1.68),Q=r.between(.98,2.01),N=D.clone().add(b(Q*Math.cos(E),r.between(.21,1.66),Q*Math.sin(E))),W=D.clone().lerp(N,.59).add(b(-.074,.41,.16)),I=h(i,[D,W,N],5,.106,.019,a,5);B===1&&F%2===1&&m(N,F);for(let X=0;X<5;X++){const et=I.getPoint(.19+.81*X/4),dt=r.between(.61,3.36);g(et,Math.max(.5,Math.min(dt,et.y-1.8)))}}}const v=new It({vertexColors:!0,roughness:.81,side:tt});v.onBeforeCompile=F=>{F.vertexShader=`varying vec3 vein;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vein=position;`),F.fragmentShader=`varying vec3 vein;
`+F.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float flute=sin(vein.z*45.+sin(vein.y*5.)*3.+vein.x*19.+sin(vein.y*8.+vein.z*6.));
    diffuseColor.rgb*=.82+.13*flute+.07*cos(vein.x*105.+5.*flute);
    float castWood=1.-smoothstep(.1,2.5,abs(vein.y-5.));
    totalEmissiveRadiance+=vec3(.095,.042,.008)*pow(abs(flute),37.)*castWood;`)};const x=new O(i.geometry,v),w=new O(o.geometry,new It({vertexColors:!0,metalness:.56,roughness:.41,emissive:5710085,emissiveIntensity:.46,side:tt})),M={value:0},k={value:0},C=new O(n.geometry,new Z({uniforms:{time:M,shineAmount:k},vertexColors:!0,side:tt,vertexShader:`
    varying vec3 hue;
    uniform float time,shineAmount;
    void main(){
      vec3 p=position;
      float s=sin(.93*time+.59*p.x+.36*p.z);
      float f=(1.-smoothstep(3.,10.,p.y));
      p.x+=s*(.06+.12*f)+.015*cos(3.26*time-2.*p.y);
      float twinkle=.6+.29*sin(p.y*1.83+time*1.5+3.*p.z)+.11*sin(time*2.32+p.x*2.);
      hue=color*(.32+twinkle)*(.24+.46*shineAmount)*(.61+.56*f);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec3 hue;
    void main(){
      gl_FragColor=vec4(hue,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})),_=new Ct;_.setAttribute("position",new it(d,3)),_.setAttribute("ink",new it(f,4));const A=new si(_,new Z({uniforms:{time:M,shineAmount:k},blending:ue,depthWrite:!1,transparent:!0,vertexShader:`
      uniform float time,shineAmount;
      attribute vec4 ink; varying vec3 chroma;
      void main(){
        vec3 p=position;
        float s=sin(.93*time+.59*p.x+.36*p.z);
        if(ink.w<1.)p.x+=s*(.06+.12*(1.-smoothstep(3.,10.,p.y)));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        chroma=ink.rgb*(.78+.17*cos(time+p.z*2.));
        if(ink.w<1.)chroma*=.46+shineAmount;
        else chroma*=1.79;
        gl_PointSize=clamp(1.5+ink.w*810./max(.1,gl_Position.w),1.4,121.);
      }`,fragmentShader:`
      varying vec3 chroma;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(chroma, (1.-smoothstep(.0,.123,d))*.89+.23*pow(max(.0,1.-d),3.));
      }`}));e.add(x,C,A,w,I3());const V=B3(e);return F=>{M.value=F.reduced?.06*F.time:F.time,k.value=F.flags.orchard?.54+.46*Qa(F.time):Qa(F.time),V(F)}}function D3(e,t,s){const i=new ot,o=b();i.position.copy(M0(e)),i.quaternion.copy(_d),i.name="Night orchard",i.visible=!1,e.group.add(i);const n=new De(16757878,0,12,1.86),r=new De(7981567,0,20,1.91);n.position.set(.29,3.2,2.56),r.position.set(-1.2,5.7,-1.93),i.add(n,r);let a;const c=$3(e);return e.building.points.push({id:"willow",label:"Read the copper leaf",range:4.8,pos:M0(e).clone().addScaledVector(uh,1.64).addScaledVector(fh,1.02).sub(e.site.position).toArray()}),l=>{c(l);const h=o.subVectors(l.camera.position,e.center).distanceTo(i.position);i.visible=h<135,i.visible?(a||(a=E3(i,e,t),s(i)),a(l),n.intensity=21+3*Math.sin(l.time*1.13),r.intensity=48+40*Qa(l.time)):r.intensity=n.intensity=0}}function L3(e){const t=new ot,s=new st,i=new st;t.name=bi[e]+" • distant architecture",W3(s,i,e==="tide"),e==="tide"&&U3(s,i),e==="rift"&&O3(s,i),e==="ember"&&N3(s,i);const o=new It({vertexColors:!0,roughness:.78,metalness:.24}),n=new Et({vertexColors:!0,side:tt});return n.color.setScalar(2.1),s.finish(t,"Masonry and fittings",o).geometry.computeBoundingSphere(),i.finish(t,"Running lights",n).geometry.computeBoundingSphere(),t}function yo(e,t=[0,0,0],s="XYZ"){const i=new K().setFromEuler(new D0(...t,s)),o=b(...e);return(n,r,a)=>b(n,r,a).applyQuaternion(i).add(o).toArray()}function ir(e,t,s,i,o,n,r=Math.PI){e.skin(t,n,4,(a,c)=>{const l=i+o*Math.cos(be*c);return s(Math.cos(a*r)*l,Math.sin(a*r)*l,o*Math.sin(be*c))})}function Wh(e,t,s,i,o,n){e.skin(t,24,1,(r,a)=>[Math.cos(be*r)*(o+n*a),s,i+Math.sin(be*r)*(o+n*a)])}function W3(e,t,s){const i=s?1.5:0;s?e.box(5859182,[0,1.1,12],[14,.8,14]):e.rod(6645365,[0,-.85,12],[0,0,12],6.96,24,6.69),Wh(e,s?T1:l0,i+.045,12,4.72,.23);for(const o of Fs)for(const n of[7,10,14,17])e.box(Xs,[o*6.4,i+.04,n],[.34,.13,1.98]),t.box(wi,[o*6.4,i+.18,n],[.17,.17,1.51])}function U3(e,t){e.box(10897447,[0,.34,2.55],[15.86,1.05,4.53]),e.box(2376787,[0,1.14,2.55],[16,.72,4.9]),e.box(4611678,[0,-.03,-1.69],[2.94,.16,4.81],0,[-.67,0,0]);for(const r of Fs){e.rod(oi,[1.48*r,2.41,.29],[1.48*r,-1.29,-4.41],.09,4),e.box(oi,[7.96*r,1.24,2.55],[.23,.52,4.9]),e.box(10897447,[r*6.89,.44,12],[.64,.97,13.67]);for(const a of[1,4.38,8.91,15.87,18.13]){const c=r*(a<5?7.05:6.25);e.rod(2376787,[c,-3,a],[c,1,a],.48,6,.43,!0)}for(const a of[2.89,4.48,7.55])e.rod(Xs,[r*a,1.5,.52],[r*a,2.34,.52],.16,5),t.box(wi,[r*a,2.4,.52],[.28,.4,.28]);e.box(10897447,[4.53*r,2.1,3.34],[1.18,1.25,1],0,[0,.22*r,0])}for(const[r,a,c]of[[-6.35,1.7,8.3],[6.06,1.21,5.18]]){for(const l of Fs)for(const h of Fs){const u=r+.71*l,d=a+.71*h;e.box(10897447,[u,1.5+c*.5,d],[.21,c,.21]);for(let f=0;f<4;f++){const p=1.5+f*c*.25;e.rod(oi,[u,p,d],[2*r-u,p+c*.25,d],.084,3,.084,!0),e.rod(oi,[u,p,d],[u,p+c*.25,2*a-d],.084,3,.084,!0)}}for(let l=0;l<=4;l++)e.box(l%2?2376787:oi,[r,1.5+l*c*.25,a],[1.71,.2,1.71])}e.box(Xs,[-6.35,10.1,1.7],[3.14,.67,3.65]),e.box(oi,[-6.35,10.89,1.7],[2.88,.93,4.33]),e.box(5274231,[-5.65,12.04,2],[1.4,2.04,2.24]),t.box(16757317,[-5.65,12.25,2],[1.45,1,2.3]),e.box(T1,[-5.65,13.1,2],[1.58,.21,2.54]),e.rod(Xs,[-6.35,11,2],[-6.35,16.86,2.42],.19,5),t.box(16730401,[-6.35,16.99,2.42],[.4,.4,.4]);for(const r of Fs){const a=-7+.46*r,c=(l,h)=>[a,11.37+l*5.27/12+h*.92,2.1-l*10.85/12];for(const l of[0,1])e.rod(oi,c(0,l),c(12,l),.15,4);for(let l=0;l<12;l++)e.rod(10897447,c(l,l%2),c(l+1,1-l%2),.103,3,.103,!0);e.rod(hn,c(12,0),[-6.35,16.86,2.42],.08,3),e.rod(hn,c(12,0),[-7+r,2.5,-8.64],.084,3),e.box(oi,[-7+r,1.17,-8.64],[.22,3,.31])}for(const r of[2.5,-.15])e.box(Xs,[-7,r,-8.64],[2.32,.28,1.52]);t.box(wi,[-7,2.27,-7.83],[1.82,.16,.12]),e.rod(Xs,[6.06,6.68,1.21],[6.06,9.41,1.21],.84,7,.21);const o=yo([6.06,9.44,1.21],[.61,.61,0],"YXZ");e.rod(14606531,o(0,-.36,0),o(0,.54,0),.28,16,2.16,!0),e.rod(Xs,o(0,-.4,0),o(0,-.12,0),.29,8),e.skin(T1,16,3,(r,a)=>{const c=.23+1.93*a;return o(c*Math.cos(r*be),-.24+.174*c*c,c*Math.sin(r*be))});for(let r=0;r<4;r++){const a=r*be/4;e.rod(Kt,o(2.1*Math.sin(a),.54,2.1*Math.cos(a)),o(0,1.81,0),.073,3)}t.rod(wi,o(0,1.67,0),o(0,2.18,0),.22,5);const n=r=>[5.86*r,5.15+1.45*r*r,1.17+.55*r*r];for(let r=-6;r<6;r++)e.rod(hn,n(r/6),n((r+1)/6),.068,3,.068,!0),r&&r!==-6&&t.box(wi,n(r/6),[.2,.26,.2])}const As=4738152,en=12370116,$1=9557499;function q3(e,t,s){const i=[s*.16,.47*s+.35,s%2?.54:-.21],o=yo([[-19,17,-12][s],[13.3,17.2,20][s],[-13,-16,-28][s]],i);e.rod(As,o(0,-2.67,0),o(0,2.68,0),.38,7,4.14),e.rod(Kt,o(0,2.65,0),o(0,2.97,0),4.22,7);for(let n=0;n<8;n++){const r=n*be/8,a=Math.sin(r)*2.78,c=Math.cos(r)*2.78;e.rod(n%3?As:7496620,o(a,2.58,c),o(a*.87,-.5-Math.cos(r*3+s),c),1.07,4,0,!0)}for(const n of Fs)e.rod(en,o(2.11*n,2.9,0),o(2.11*n,8.66,0),.62,5,.42,!0),e.rod(en,o(2.11*n,9.23,0),o(2.11*n,10.77,0),.71,4,0,!0),t.rod(_a,o(2.11*n,8.2,0),o(2.11*n,8.49,0),.51,5);e.box(As,o(0,8.94,0),[5.44,.82,1.08],0,i),e.box(Kt,o(0,9.31,0),[5.68,.3,1.24],0,i),ir(e,As,(n,r,a)=>o(n,6.24+r,a),2.1,.34,10),t.rod($1,o(0,5.23,0),o(0,6.92,0),.21,4),t.rod($1,o(-.67,6.07,0),o(.67,6.07,0),.18,4)}function O3(e,t){e.rod(8618645,[0,-.39,-6.2],[0,.32,-6.2],6.98,18,6.7),Wh(t,_a,.38,-6.2,6.21,.17),e.box(en,[0,-.09,2.45],[3.37,.42,5.71]);for(const s of Fs){for(const[i,o,n,r]of[[7.58,-7.3,s>0?13.29:10.7,1.18],[9.53,-9.6,s>0?8.71:14.73,1.03],[4.81,1.02,s>0?4.88:6.15,.62],[3.57,1.68,4.05,.51],[6.77,-17.71,s>0?13.04:9.53,.66]])e.rod(As,[s*i,-.72,o],[s*i,n*.82,o],r*1.13,6,r*.68),e.rod(Kt,[s*i,n*.73,o],[s*i,n*.8,o],r*.84,6,r*.84,!0),e.rod(en,[s*i,n*.78,o],[s*i,n,o],r*.9,6,.06),t.rod(_a,[s*i,n-.09,o],[s*i,n+.67,o],.19,4,0);e.rod(As,[s*5.5,-.77,-14],[s*5.5,4,-14],1.37,7,1.24)}e.box(3488088,[-19.05,1.07,-3.86],[8.42,8.61,13.62]);for(const[s,i]of[5.51,5.39,5.22,5.66,4.6,5.07,5.34].entries()){const o=1.5-s*2.01;e.rod(As,[-14.5,-.7,o],[-14.27,i,o+.45],1.72,6,1.31),e.rod(As,[-9.75,i,o],[-15.55,i,o],1.81,6,1.28),e.rod(4410731,[-23.49,i-.49,o],[-15.53,i-.47,o],1.81,5,1.42)}for(const[s,[i,o]]of[[11.02,1.76],[11.37,2.27],[13.42,1.9],[11.48,2.1],[11.26,1.9]].entries()){const n=5-s*3;e.rod(s%2?As:7496620,[i-o*.26,-.5,n],[i+o*.43,2.98*o,n],o,5,0)}for(const[s,i]of[-3.84,0,3.84].entries()){const o=s===1?-5.54:-6.26;e.rod(hn,[i,.31,o],[i,.69,o],1.07,6,.77);for(const n of Fs)e.rod(Kt,[i+n*1.16,.3,o],[i+n*1.16,2.84,o],.15,4,.11,!0);ir(e,l0,yo([i,2.81,o]),1.2,.14,7),e.box(Xs,[i,2.79,o],[2.6,.23,.24]),e.rod(Kt,[i,1.27,o],[i,2.79,o],.67-.095*s,6,.17),t.box(wi,[i,3.35,o],[.41,.44,.23])}for(let s=0;s<26;s++){if(s===3||s===13||s>=18&&s<=21)continue;const i=s*be/26,o=6.37+({2:2.06,4:.47,12:.61,14:1.23,17:.66}[s]??0),n=r=>[Math.cos(i)*r,6.8+Math.sin(i)*r,-14];e.box(s%3?As:en,n(o),[1.4,1.37,1.71],0,[0,0,i]),e.box(Kt,n(o-.63),[.23,1.32,1.84],0,[0,0,i]),s%4===0&&e.rod(en,n(o+.45),n(o+2.7),.68,4,0)}ir(e,Kt,yo([0,6.8,-14]),5.31,.19,22,be),t.band(_a,[0,6.8,-13.9],4.51,.17,24,be*.84,.64),t.band($1,[0,6.8,-14.1],1.98,.44,18),e.ball(397351,[0,6.8,-14],[1.61,1.61,1.61],8);for(let s=0;s<3;s++)q3(e,t,s)}function N3(e,t){e.box(5848377,[0,-.16,-6.04],[19.5,.7,16.5]),e.box(13603941,[0,-.12,3.54],[4.4,.5,3.1]);for(const a of Fs){const c=a<0,l=c?20.61:16.74,h=a*Math.atan2(4.16,l);e.box(4537673,[a*3.62,l*.5,-15.75],[2.85,Math.hypot(l,4.16)+.31,3.61],0,[0,0,h]),e.box(13603941,[a*3.62,l*.5,-13.91],[2.91,l+.54,.27],0,[0,0,h]),t.box(16755762,[a*3.52,l*.5,-13.62],[.21,l,.32],0,[0,0,h]),e.rod(Kt,[a*1.54,l-.17,-15.75],[a*.86,l+3.06,-15.75],1.83,4,0);for(const y of[0,3,6,7]){const g=(y+.68)/8;e.box(y===7?7422261:Kt,[a*(5.7-4.16*g),l*g,-15.75],[3.15,.39,3.91],0,[0,0,h])}const u=c?[13.59,9.9,9.49,8.64,5.87]:[12.04,12.09,9.08,8.52,6.65];for(const[y,g]of u.entries()){const v=a*(7.43+1.77*y),x=-14.73+y%2*.81;e.box(y%2?3221298:7422261,[v,g*.5-.35,x],[1.63,g+.7,2.16]),e.box(4537673,[v,.8,x],[1.91,3.14,2.61]),e.box(13603941,[v,g,x],[1.82,.29,2.31]),t.box(16736556,[v,g-.38,x+1.14],[1.49,.19,.14])}const d=c?[2.6,6.76,2.9,2.79]:[3.95,6.61,3.39,3.84];for(const[y,g]of d.entries()){const v=a*(3.91+y*1.81),x=2.49-y*.57;e.rod(y%2?7422261:Kt,[v,-.5,x],[v-a*.12,g+.72,x],.93,5,.14),t.rod(16755762,[v-a*.12,g+.67,x],[v-a*.12,g+1.26,x],.18,4,0)}const f=12.79*a,p=-5.84;e.rod(4537673,[f,-.7,p],[f,1.07,p],1.93,6,1.48),e.rod(Kt,[f,.99,p],[f,6.47,p],.57,6,.25);for(const y of Fs)e.rod(4537673,[f,.65,p+y],[f,6.81,p+.56*y],.26,4,.2,!0);e.rod(9653031,[f,6.12,p],[f,7.46,p],.44,12,2.26),t.rod(16755762,[f,7.46,p],[f,7.64,p],2.27,12);for(let y=0;y<8;y++){const g=y*be/8,v=(x,w)=>[f+x*Math.sin(g),w,p+x*Math.cos(g)];e.rod(13603941,v(2.23,7.58),v(3,8.75),.44,4,.63),e.rod(l0,v(2.16,7.7),[f,9.64,p],.09,3,.09,!0)}t.rod(wi,[f,9.3,p],[f,10.41,p],.4,4,0),e.rod(Kt,[f+a,2.63,p],[f-a*.71,2.63,p],.91,7,.66),t.rod(16755762,[f-a*.74,2.63,p],[a*5.18,2.63,p],.064,3),e.rod(4537673,[a*5.18,.18,p],[a*5.18,1.58,p],1.31,7,.37);const m=yo([a*5.18,2.63,p],[c?.24:-.34,c?-1.21:-2.72,0],"YXZ");e.rod(Kt,m(0,0,-.11),m(0,0,.11),1.42,10),e.rod(12179946,m(0,0,-.16),m(0,0,.16),1.13,10)}e.box(4537673,[0,2.41,-14.62],[2.63,5.21,1.46]),e.disc(hn,[0,7.66,-14.58],3.96,.64,22),e.band(l0,[0,7.66,-14.14],3.94,.42,22),t.band(wi,[0,7.66,-14.07],2.44,.24,20),e.ball(l0,[0,7.66,-14.28],[1.76,1.76,.69],9),t.disc(16768916,[0,7.66,-13.61],.72,.14,8);for(let a=0;a<17;a++){const c=a*be/17,l=h=>[Math.cos(c)*h,7.66+Math.sin(c)*h,-14.58];e.rod(Kt,l(3.8),l(5.37),.31,4,0)}e.rod(7422261,[0,.17,-11.62],[0,1.62,-11.62],1.57,8,.88),e.ball(7846596,[0,2.63,-11.62],[.72,.72,.72],6),ir(e,Kt,yo([0,2.63,-11.93]),1.17,.16,12,be);const r=yo(Ch,[0,h0,0]);e.box(4537673,r(0,-1.14,.03),[6.13,3.44,4.88],0,[0,h0,0]),e.rod(4665410,r(0,.63,-2.39),r(0,.63,2.28),3.08,12),e.rod(13603941,r(0,.63,2.14),r(0,.63,2.55),3.16,12),e.rod(hn,r(0,.63,2.54),r(0,.63,2.63),2.4,12),e.box(Xs,r(0,-.53,4.85),[1.78,1.08,5.44],0,[0,h0,0])}const Q3=[[11,15,-46,-6,29,4],[24,-39,-28,7,25,-9],[38,-16,-51,-7,28,4],[54,41,14,2,24,6]],{smoothstep:ca}=L;function X3(e){const t=Ht(93711),s=[],i=[],o=[],n=[];function r(m,y,g,v,x=0){const w=[m];function M(_,A,V){if(!V){w.push(A);return}const F=_.clone().lerp(A,.38+t()*.24),j=Math.pow(_.distanceTo(A),.803);F.x+=(t()-.5)*j*.56,F.z+=(t()-.5)*j*.59,F.y+=(t()-.5)*j*.21,M(_,F,V-1),M(F,A,V-1)}M(m,y,g);const k=b(),C=w.length-1;for(let _=0;_<=C;_++){const A=s.length/3;k.subVectors(w[Math.min(C,_+1)],w[Math.max(0,_-1)]).normalize();const V=v*(v===1?1:.38+.62*(1-_/C));for(const F of[-1,1])s.push(...w[_].toArray()),i.push(...k.toArray()),o.push(F,V,x+(1-x)*_/C);_<C&&n.push(A,A+1,A+2,A+1,A+3,A+2)}if(g>=5)for(let _=0;_<(g===7?11:2);_++){const A=.045+t()*.72,V=w[Math.floor(C*A)],F=t()*Math.PI*2,j=(.15+t()*.36)*V.distanceTo(y),T=V.clone().add(b(Math.cos(F)*j,-j*(.15+.79*t()),Math.sin(F)*j));r(V,T,g-2,v*.47,x+(1-x)*A)}}const a=Q3.map(([m,y,g,v,x,w])=>{const M=b(y,Math.sqrt((e.radius-1)**2-y*y-g*g),g),k=M.clone().normalize().multiplyScalar(e.radius+x).add(b(v,0,w)),C=n.length;return r(k,M,7,1),{time:m,foot:M,top:k,start:C,count:n.length-C,intensity:0}}),c=new Ct;c.setAttribute("position",new it(s,3)),c.setAttribute("channel",new it(i,3)),c.setAttribute("bands",new it(o,3)),c.setIndex(n);const l={value:0},h={value:0},u=new Z({uniforms:{age:l,power:h},transparent:!0,side:tt,forceSinglePass:!0,depthWrite:!1,blending:ue,vertexShader:`
      attribute vec3 channel, bands;
      varying vec3 a;
      void main(){
        vec4 center=modelViewMatrix*vec4(position,1.);
        vec3 along=mat3(modelViewMatrix)*channel;
        vec3 across=cross(along,center.xyz);
        across/=max(.00001,length(across));
        center.xyz+=across*bands.x*(.28+.66*bands.y);
        gl_Position=projectionMatrix*center;
        a=bands;
      }
    `,fragmentShader:`
      varying vec3 a;
      uniform float age, power;
      void main(){
        float elapsed=age-.122*a.z;
        float life=smoothstep(.0,.049,elapsed)*(1.-smoothstep(.073,.39+.33*a.y,elapsed));
        float core=max(.027,fwidth(a.x)*.58);
        float x=abs(a.x);
        vec3 color=vec3(.071,.256,.91)*(exp(-x*4.7)+.78*exp(-x*11.2));
        color+=vec3(2.16,3.91,5.7)*(1.-smoothstep(.0,core*1.64,x))*(.66+.34*a.y);
        gl_FragColor=vec4(color,life*a.y*power);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),d=new O(c,u);d.name="Pelagos · squall line",d.renderOrder=4,d.visible=!1,e.group.add(d);const f=b(),p={age:0,pan:0,strength:0,strike:0,delay:0};return function(y,g,v,x){if(y.discharge=void 0,d.visible=!1,g!==e||v>130)return;const w=y.time%Xa,M=a.findIndex(V=>w>=V.time&&w<V.time+5);if(M<0)return;const k=a[M],C=w-k.time;f.copy(k.foot).lerp(k.top,.65).add(e.center).sub(y.camera.position);const _=f.length();if(_>=240)return;const A=(1-ca(_,34,240))*(1-ca(v,35,130));return!x&&!y.reduced&&C<1.65&&(l.value=C,h.value=A,c.setDrawRange(k.start,k.count),d.visible=C<.85,k.intensity=ca(C,0,.19)*(1-ca(C,.19,1.65))*A,y.discharge=k),p.age=C,p.strike=Math.floor(y.time/Xa)*a.length+M,p.pan=L.clamp(f.transformDirection(y.camera.matrixWorldInverse).x,-.94,.94),p.strength=A,p.delay=.24+_/285,p}}function Y3(e,t){const s=[-1,1].map(()=>{const M=new De(8050687,0,5.5,2);return e.add(M),M}),i=[105,210,285][t],o=new ke(new Float32Array(i*4),4).setUsage(Yt),n=new ke(new Float32Array(i*4),4).setUsage(Yt),r=new js(1,1),a=new ii;a.setIndex(r.index),a.setAttribute("position",r.attributes.position),a.setAttribute("emission",o),a.setAttribute("flow",n),a.instanceCount=0;const c=b(),l=b(),h=b(),u=b(),d=b(),f=Ht(87412),p={tick:{value:0},up:{value:l},dust:{value:new J},spray:{value:0},tex:{value:ei()},glow:{value:0}},m=new Z({uniforms:p,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 emission, flow;
      uniform float tick,spray;
      uniform vec3 up;
      varying vec2 plane;
      varying float seed,alpha,grainSize;
      void main(){
        float age=clamp((tick-emission.w)*(.69+.46*flow.w),0.,1.);
        seed=flow.w;
        grainSize=step(.68,flow.w);
        // The rapidly expanding sheet curls up and thins, while heavier
        // material follows a shorter ballistic arc through it.
        vec3 at=emission.xyz+flow.xyz*(1.-exp(-age*2.3));
        float arc=mix(age*(.74+seed)*1.65,age*(1.-age)*4.1,grainSize);
        at+=up*(.024+arc*(.8+spray*.63));
        float scale=mix(.72+age*(2.7+2.*seed),.042+seed*.124,grainSize);
        vec4 p=modelViewMatrix*vec4(at,1.);
        float fade=1.-smoothstep(.14,1.,age);
        alpha=fade*smoothstep(.41,1.55,-p.z);
        float a=seed*62.+age*(1.-seed*2.);
        plane=position.xy;
        p.xy+=scale*mat2(cos(a),sin(a),-sin(a),cos(a))*plane;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform vec3 dust;
      uniform float glow;
      uniform sampler2D tex;
      varying vec2 plane;
      varying float seed,alpha,grainSize;
      void main(){
        float radius=length(plane);
        vec2 p=seed+.015*plane;
        float density=texture2D(tex,p).r*.68+texture2D(tex,p*3.2).g*.32;
        float falloff=1.-smoothstep(.045,.49,radius);
        float soft=(.017+.184*density)*falloff;
        float fleck=(1.-smoothstep(.035,.36,length(plane*vec2(1.2,2.67))))*.8;
        vec3 c=dust*(glow+.35*density+.8*grainSize);
        gl_FragColor=vec4(c,alpha*mix(soft,fleck,grainSize));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),y=new O(a,m);y.name="Moth · downwash",y.frustumCulled=!1,y.visible=!1,y.renderOrder=2,e.add(y);let g=0,v=0,x=-1,w="";return(M,k,C)=>{const _=M.near,A=k.time,V=M.power&&M.seated&&!M.landed?M.jets.y:0,F=M.power&&M.seated&&!M.landed?-M.jets.z:0;for(let T=0;T<2;T++){const S=s[T],z=2*T-1,P=C?Math.max(0,V,F):0;S.intensity=P*(V>F?12:5.1),S.intensity>0&&(V>F?S.position.set(z*2.789,.111,.574):S.position.set(z*2.789,1.718,3.36),S.position.applyQuaternion(M.rot).add(M.pos))}if(y.visible=!1,(w!==_.id||A<x||A-x>1.5||k.reduced)&&(w=_.id,x=-1,v=g=a.instanceCount=0),k.reduced||$t(_.id))return;const j=V>.02?V*(1-L.smoothstep(M.altitude,1.9,9.5)):0;if(j>0&&k.dt>0&&(xe(_,M.pos,l),h.copy(Y).applyQuaternion(M.rot),h.dot(l)>.67)){Ps(_,M.pos)&&l.copy(Y);const z=_.id==="tide",P=v+i*2.18*j*Math.min(.25,k.dt),R=Math.floor(P);v=P-R,u.copy(ms).applyQuaternion(M.rot),u.addScaledVector(l,-u.dot(l)).normalize(),d.crossVectors(u,l);for(let B=0;B<R;B++){const $=g%2?1:-1,D=f()*Math.PI*2,E=(z?5.2:4.4)+f()*6.51;c.set($*2.789,0,.574).applyQuaternion(M.rot),c.addScaledVector(h,-(M.altitude+c.dot(l))/h.dot(l)).add(M.pos).sub(_.center),o.setXYZW(g,c.x,c.y,c.z,A-f()*k.dt),c.copy(u).multiplyScalar(Math.sin(D)*E+$*.68).addScaledVector(d,Math.cos(D)*E),n.setXYZW(g,c.x,c.y,c.z,f()),g=(g+1)%i,a.instanceCount=Math.min(i,a.instanceCount+1)}R&&(x=A,o.needsUpdate=n.needsUpdate=!0,p.spray.value=z?1:0,p.dust.value.setHex(z?10406618:_.id==="ember"?16293733:_.id==="rift"?9811176:14464134))}a.instanceCount&&(y.position.copy(_.center),y.visible=!0,p.tick.value=A,p.glow.value=.55+k.pulse*.46)}}function H3(e,t,s,i){const o=new Gt,n=new Es,r=new Ar,a=new Mt,c=[],l=[],h={enabled:!0,skipped:0},u=i===0?1.64:.46;function d(p){if(!p.castShadow||!(p instanceof O)||!p.frustumCulled)return;const m=p instanceof vs?p.boundingSphere:p.geometry.boundingSphere;if(m){n.copy(m).applyMatrix4(p.matrixWorld);for(const y of c)if(y.distanceToPoint(n.center)<-n.radius-u){l.push(p),p.castShadow=!1;return}}}let f=-1;return e.onBeforeRender=(p,m,y)=>{const g=p.info.render;if(g.frame===f&&g.frame++,f=p.shadowMap.autoUpdate||p.shadowMap.needsUpdate?g.frame+1:-1,h.skipped=0,!(!h.enabled||y!==t||!p.shadowMap.autoUpdate&&!p.shadowMap.needsUpdate)){if(o.copy(t.projectionMatrix),i===0)for(const v of[0,5]){const x=o.elements[v];o.elements[v]=Math.max(.001,1/Math.tan(Math.min(1.569,Math.atan(1/x)+.284)))}r.setFromProjectionMatrix(o.multiply(t.matrixWorldInverse)),a.subVectors(s.position,s.target.position).normalize(),c.length=0;for(const v of r.planes)v.normal.dot(a)>=.001&&c.push(v);e.traverseVisible(d),h.skipped=l.length}},e.onAfterRender=()=>{for(const p of l)p.castShadow=!0;l.length=0},h}const G3=b(...Ch).add(b(...U2).applyAxisAngle(Y,h0)),u0=W2+h0,Uh=2.56,Jc=W0*lc*.5,tl=U0*lc*.5,e1=.057,el=240,Li=new gs,sl=new gs;function il(e,t,s=!1){const{x:i,y:o,z:n}=t,r=e1/n,a=(Uh-o)*(s?-1:1);e.position.set(i,s?-o:o,n),e.near=e1,e.far=el;const c=e.projectionMatrix;if(c.makePerspective((-Jc-i)*r,(Jc-i)*r,(a+tl)*r,(a-tl)*r,e1,el),e.projectionMatrixInverse.copy(c).invert(),s){Li.set(0,1,0,-o-.004),sl.set(1,1,1,1).applyMatrix4(e.projectionMatrixInverse);const l=Li.dot(sl);if(l>.01){Li.multiplyScalar(2/l);const h=c.elements;h[2]=Li.x,h[6]=Li.y,h[10]=Li.z+1,h[14]=Li.w,e.projectionMatrixInverse.copy(c).invert()}}e.updateMatrixWorld()}const ol=new Ar,Z3=new Gt,s1=b(),la=new Es(b(),Math.hypot(W0,U0)*.5),ha=b(),Eo=b(),K3=new K;class J3{constructor(t){this.world=t}world;center=G3.clone();eye=b();pan=0;proximity=0;visible=!1;aimed=!1;locate(t){const{camera:s}=t;la.center.copy(this.world.center).add(this.world.site.position).add(this.center);const i=s1.subVectors(s.position,la.center).length();if(this.visible=this.aimed=!1,this.proximity=0,i>7.25)return;this.eye.copy(s1).applyAxisAngle(Y,-u0);const o=this.eye.z;o<.018||(ha.copy(s1).negate().applyQuaternion(K3.copy(s.quaternion).invert()),this.pan=Math.atan2(ha.x,-ha.z),this.proximity=1-L.smoothstep(i,1.81,7.23),!(ha.z>la.radius)&&(ol.setFromProjectionMatrix(Z3.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),this.visible=ol.intersectsSphere(la),this.visible&&i<3.19&&(s.getWorldDirection(Eo).applyAxisAngle(Y,-u0),Eo.z<-.05&&(Eo.multiplyScalar(-o/Eo.z).add(this.eye),this.aimed=Math.abs(Eo.x)<W0*.5&&Math.abs(Eo.y)<U0*.5)),this.eye.multiplyScalar(lc),this.eye.y+=Uh))}}const{smoothstep:i1}=L,tf=[[-5.15,-11.65],[-4.31,-9.85],[-2.63,-7.61],[-1.64,-5.98],[-1.25,-4.82],[-.623,-4.03],[-.27,-3.8],[1.16,-3.68],[3.59,-4.1],[5.68,-5.95],[6.1,-8.73],[4.36,-11.92],[1.06,-13.52],[-2.07,-13.85],[-4.365,-13.18]].map(([e,t])=>b(e,0,t)),po=new xs(tf,!0,"centripetal");po.arcLengthDivisions=1024;const nl=po.getLengths(),o1=nl[Math.round(6/po.points.length*1024)]/nl[1024];class ef{point=b();heading=b();berth=b();velocity=b();earlier=b();later=b();wake=0;yaw=0;sample(t,s){const i=t<14,o=i?i1(t,1.35,12):i1(t,16,31.72),n=i?o1*o:o1+(1-o1)*o,r=po.getUtoTmapping(n,0);return po.getPoint(r,s),r}set(t){const s=this.sample(t,this.point);return this.sample(t-.04,this.earlier),this.sample(t+.04,this.later),this.velocity.subVectors(this.later,this.earlier).multiplyScalar(12.5),this.wake=i1(this.velocity.length(),.02,1.16),po.getPoint((s-.044+1)%1,this.earlier),po.getPoint((s+.044)%1,this.later),this.heading.subVectors(this.later,this.earlier).normalize(),this.yaw=Math.atan2(-this.heading.z,this.heading.x),this.berth.copy(this.point).addScaledVector(this.heading,-2.8),this}}const sf=`
uniform float clock,moving,lamps;
uniform vec2 viewport;
uniform vec3 heading,origin;
uniform sampler2D reflection;
varying vec3 site;
${$i}
void main(){
  vec2 p=site.xz;
  float depth=distance(cameraPosition,site);
  float t=clock;
  vec2 delta=p-origin.xz;
  float along=dot(heading.xz,delta);
  float across=dot(vec2(-heading.z,heading.x),delta);
  float d=length(vec2(along*.36,across));
  vec2 q=p*vec2(1.1,2.7);
  float high=fbm(q+vec2(t*.19,-t*.6));
  float broken=fbm(q*3.14+vec2(-1.74*t,.83*t)+high*3.61);
  vec2 h=q+vec2(high,broken)*.8;
  float cap=sin(h.y*3.57+h.x*1.474+1.5*t)+.56*sin(h.y*5.4-t*2.35);
  // The paddle wheel stirs two quick wave trains on opposite sides.
  float roller=length(vec2(along+2.,abs(across)-.88));
  float motor=moving*(.7+.3*sin(t*7.));
  float foam=exp(-roller*1.9)*(.18+motor);
  float wake=(1.-smoothstep(-2.41,.52,along))*smoothstep(-9.,-2.4,along);
  float leader=abs(abs(across)-(.78-.31*(along+1.4)));
  wake*=exp(-leader*1.77)*moving;
  float tide=sin(16.*roller-t*7.6)*exp(-roller*.81)*(.28+.84*moving);
  float banks=sin(12.*d-3.*t)*exp(-abs(d-1.19)*1.63)*.46;
  float chop=(.3+high)*cap+tide+wake*sin(leader*8.-4.*t)+banks;
  vec3 n=normalize(vec3((high-.5)*.221+(broken-.5)*.141,1.,.066*chop+(broken-.5)*.14));
  vec3 toEye=normalize(cameraPosition-site);
  float facing=max(.0,dot(toEye,n));
  float fresnel=.26+.71*pow(1.-facing,3.);
  vec2 uv=gl_FragCoord.xy/viewport;
  uv.y=1.-uv.y;
  vec2 run=n.xz*vec2(.08,.256)+vec2(0.,tide*.008);
  run*=min(1.,14./depth)*smoothstep(.0,.073,min(uv.y,1.-uv.y));
  // Faint, vertically broken tails to the lamps in the chop.
  vec2 curl=run*vec2(.2,.41);
  vec3 lights=texture2D(reflection,uv+run).rgb*.52;
  lights+=texture2D(reflection,uv+run+curl).rgb*.24;
  lights+=texture2D(reflection,uv+run-curl).rgb*.24;
  float shadow=(1.-smoothstep(.41,1.56,d))*.68;
  float sky=max(0.,.19+dot(n,vec3(-.37,-.172,-.82)));
  vec3 c=mix(vec3(.002,.029,.073),vec3(.004,.198,.193),high*.51+.2*chop+sky);
  c=mix(c,lights*vec3(.93,1.,1.16),.14+.8*fresnel);
  c*=1.-shadow;
  c+=max(.0,pow(max(0.,chop*.49+.02),8.))*vec3(.077,.145,.141);
  c+=vec3(.34,.85,.94)*(foam+wake*.39)*smoothstep(.31,.77,broken);
  // Point lights from the saloon cast warm streaks below the rail.
  float lamp=exp(-abs(d-1.28)*1.62);
  c+=vec3(.66,.17,.017)*lamp*(.37+.55*lamps)*smoothstep(.35,.81,high+.16*chop);
  float silver=smoothstep(.78,.98,broken+.174*cap);
  c+=vec3(.19,.36,.49)*silver;
  float mist=1.-exp(-.00025*depth*depth);
  gl_FragColor=vec4(mix(c,vec3(.166,.208,.342),mist),1.);
}
`,of=`
uniform float clock,lamps;
varying vec3 site;
${$i}
void main(){
  vec3 d=normalize(site-cameraPosition);
  float h=clamp(d.y,0.,1.);
  vec3 ink=vec3(.006,.012,.051);
  vec3 horizon=vec3(.55,.186,.115);
  vec3 sky=mix(ink,vec3(.026,.131,.244),exp(-h*4.91));
  sky=mix(sky,horizon,exp(-h*13.1));
  vec3 S=normalize(vec3(.024,.197,-1.));
  float a=length(S-d);
  float r=a/.114;
  float fringe=exp(-abs(r-.988)*74.);
  float crown=exp(-abs(r-.981)*9.);
  float day=.34+.21*lamps;
  sky+=vec3(.97,.304,.123)*day*exp(-a*5.6);
  float rim=1.-smoothstep(.99,1.003,r);
  vec2 tile=vec2(d.x,d.y)*8.;
  float tw=clock*.005;
  float stone=fbm(tile*3.3+tw);
  float scar=fbm(tile*13.1+.81*stone);
  vec3 moon=mix(vec3(.045,.019,.124),vec3(.144,.106,.25),stone+.38*scar);
  float limb=dot(normalize(vec3((d.xy-S.xy)/.114,sqrt(max(0.,1.-r*r)))),normalize(vec3(-.87,.25,-.34)));
  moon+=vec3(3.31,1.23,.17)*smoothstep(.09,.41,limb)*(.34+.72*stone+.41*scar);
  sky=mix(sky,moon+vec3(.31,.112,.026)*crown,rim);
  sky+=vec3(.795,.372,.123)*(.239*crown+.97*fringe);
  vec2 q=d.xy-S.xy;
  float line=length(vec2(.8*q.x+.6*q.y,(-.6*q.x+.8*q.y)*3.31))/.114;
  sky+=vec3(.82,.54,.21)*(.26*exp(-abs(line-1.49)*69.)+.12*exp(-abs(line-1.57)*88.))*step(.0,line)*mix(1.,smoothstep(.03,.04,-q.x+q.y),rim);
  vec2 p=(d.xz+vec2(clock*.00062,0.))/(.067+h);
  float wind=fbm(p*1.363);
  float mist=fbm(p*2.47+wind*2.);
  float alpha=smoothstep(.42,.77,wind+.26*(mist-.4))*(1.-smoothstep(.09,.421,h));
  sky=mix(sky,vec3(.39,.175,.156)+vec3(.62,.231,.082)*mist,.73*alpha);
  gl_FragColor=vec4(sky,1.);
}
`,al=`
varying vec3 site;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  site=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;function nf(e){const t={reflection:{value:e},viewport:{value:new ze},uNoise:{value:ei()},clock:{value:0},moving:{value:0},lamps:{value:0},origin:{value:b()},heading:{value:b()}},s=new O(new js(176,120),new Z({vertexShader:al,fragmentShader:sf,uniforms:t}));s.rotation.x=-Math.PI/2,s.position.z=-28,s.name="Tidemark";const i=new O(new Ao(177,34,18),new Z({vertexShader:al,fragmentShader:of,side:oc,depthWrite:!1,uniforms:t}));i.renderOrder=4,i.frustumCulled=!1,i.name="The low moon";const o=new ot;o.add(s,i);const n=Ht(6805),r=new Ct,a=new Float32Array(2400*3);for(let l=0;l<a.length;l++)a[l]=n();r.setAttribute("position",new We(a,3));const c=new si(r,new Z({transparent:!0,depthWrite:!1,uniforms:t,blending:ue,vertexShader:`
      uniform float clock,lamps;
      uniform vec2 viewport;
      varying vec4 radiance;
      void main(){
        vec3 p=position;
        bool lantern=p.z>.922;
        float t=clock;
        vec3 a;
        if(lantern){
          float lift=fract(p.x+t*(.004+.014*p.y));
          a=vec3((p.y-.5)*52.+.48*sin(41.*p.z+clock*.4),lift*13.+1.4,-14.-(p.z-.922)*317.);
          float l=sin(lift*3.1416)*(.36+.64*lamps);
          radiance=vec4(1.,.39,.072,l*1.23);
        }else{
          a=normalize(vec3((p.x-.5)*3.,p.y*1.11,-1.))*112.;
          float l=1.+.36*sin(clock*1.807+p.x*617.);
          radiance=vec4(.69,.81,1.,p.z*p.z*l*.85);
          float q=distance(normalize(a-cameraPosition),normalize(vec3(.024,.197,-1.)));
          radiance.a*=smoothstep(.115,.121,q);
        }
        vec4 v=viewMatrix*vec4(a,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=max(.9,viewport.y*(lantern?.014+.013*p.x:.002+.003*p.z));
      }`,fragmentShader:`
      varying vec4 radiance;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float r=dot(q,q);
        gl_FragColor=vec4(radiance.rgb,radiance.a*(2.7*exp(-174.*r)+.31*exp(-19.*r)));
      }`}));return c.frustumCulled=!1,o.add(c),{group:o,water:s,update(l,h,u,d){t.clock.value=l.time,t.lamps.value=l.lights,t.moving.value=h.wake,t.origin.value.copy(h.point),t.heading.value.copy(h.heading),t.viewport.value.set(u,d)}}}const{smoothstep:rl}=L,af=`
uniform sampler2D uNoise,image;
uniform float awake,lights;
uniform vec2 texel;
varying vec2 place;
varying vec3 ray,N;
float fine(vec2 uv){
  return texture2D(uNoise,uv).x;
}
vec3 negative(vec2 v){
  // The surviving silver of the dormant glass shows a few roofs and a
  // hand-scribed waterline. The upper half of a whorl is its call sign.
  vec2 p=(v-.5)*vec2(1.69,1.);
  float k=p.x*17.;
  float h=.034+fine(vec2((floor(k)+.5)/256.,.713))*.115;
  float roof=smoothstep(.32,.5,abs(fract(k)-.5));
  float d=abs(abs(p.y+.063)-(.026+h-.027*roof));
  float cut=1.-smoothstep(.0001,.0018,d);
  float line=exp(-abs(p.y+.063)*325.);
  float glint=(.29+.35*smoothstep(-.26,-.04,p.y))*cut+.64*line;
  float r=length((p-vec2(.0,-.063)));
  glint+=.57*exp(-abs(r-.318)*381.);
  glint+=.72*exp(-abs(r-.274)*214.);
  glint+=.52*exp(-abs(r-.286)*444.);
  float needle=length((abs(p-vec2(.0,.225)))*vec2(1.,.31));
  glint+=1.56*exp(-needle*67.);
  return vec3(.002,.012,.021)*(1.+fine(v*.11)*2.)+vec3(.52,.278,.102)*glint;
}
void main(){
  vec2 p=place;
  float dust=fine(p*vec2(2.6,1.62));
  float score=fine(p*vec2(1.91,.056));
  vec2 edge=min(p,1.-p);
  float k=min(edge.x*1.69,edge.y);
  vec3 c=negative(p);
  float gate=awake*smoothstep(-.014,.014,awake-1.+min(1.,k*3.86)+dust*.013);
  if(gate>.001){
    vec2 q=vec2(.61,1.)*(p-.5);
    vec2 uv=p+vec2(.00069*(score-.4),.00049*(dust-.5));
    vec3 col=texture2D(image,uv).rgb;
    vec3 glow=vec3(0.);
    // The phosphor scatters the highlights in the image itself, even
    // when the whole game uses direct output without a post pass.
    for(int i=0;i<7;i++){
      float j=float(i)+.5;
      vec2 delta=vec2(sin(j*2.4),cos(j*2.4))*texel*(2.+j*1.74);
      vec3 sampleColor=texture2D(image,uv+delta).rgb;
      glow+=max(vec3(0.),sampleColor-.57);
    }
    float silver=exp(-max(0.,k)*28.)*.44;
    col=(col+.031*glow)*(1.-.43*dot(q,q))*(1.22-.22*silver);
    col+=vec3(.12,.21,.23)*silver*(.52+score);
    c=mix(c,col,gate);
  }
  vec3 d=reflect(normalize(ray),normalize(N));
  float f=pow(1.-abs(dot(normalize(ray),normalize(N))),3.);
  float lamp=.041*pow(max(0.,d.y),4.);
  float strip=exp(-abs(d.y-.61)*99.)*smoothstep(-.04,.07,d.x);
  c+=vec3(.64,.33,.16)*(lamp+.08*strip);
  c+=vec3(.13,.28,.37)*(.63*f+pow(dust,19.)*.28);
  c+=vec3(.36,.214,.094)*pow(score,19.)*.14;
  c+=vec3(.41,.138,.008)*exp(-k*120.)*(1.+.72*lights);
  c*=.85+.28*dust;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function rf(e,t,s,i){const o=new L0;o.name="The city under the furnace",o.fog=new l2(8487328,.018),o.background=new J(3285837);const n=new go(16764065,2.2);n.position.set(-15,10,-8),o.add(n,new nc(11918078,11892584,1.46));const r=[416,704,1088][e],a=Math.round(r*U0/W0),c={type:i?wn:bh,depthBuffer:!0},l=new Fi(r,a,{...c,samples:e&&i?2:0}),h=new Fi(r/2,Math.ceil(a*.5),c),u=new ko,d=new ko,f=t(e),p=s(e),m=nf(h.texture),y=new ef;return o.add(f.group,p.group,m.group),{draw:(v,x)=>{const w=m.water;y.set(x.age),p.group.position.copy(y.point),p.group.rotation.y=y.yaw,p.update(x),f.update(x),il(u,x.eye),m.update(x,y,r,a);const M=v.getRenderTarget(),k=v.shadowMap.enabled;v.shadowMap.enabled=!1;try{il(d,x.eye,!0),w.visible=!1,v.setRenderTarget(h),v.render(o,d),w.visible=!0,v.setRenderTarget(l),v.render(o,u)}finally{w.visible=!0,v.setRenderTarget(M),v.shadowMap.enabled=k}},scene:o,port:l,image:h,original:u,reflected:d}}function cf(e,t,s,i){const o=e.building.points.find(m=>m.id==="ferry")?.enabled,n=new J3(e),r={uNoise:{value:ei()},image:{value:null},texel:{value:new ze},awake:{value:0},lights:{value:0}},a=new O(new js(W0,U0),new Z({uniforms:r,vertexShader:`
    varying vec2 place;
    varying vec3 ray,N;
    void main(){
      place=uv;
      vec4 w=modelMatrix*vec4(position,1.);
      ray=w.xyz-cameraPosition;
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:af}));a.name="Quay Three     /     Negative 09",a.position.copy(n.center),a.rotation.y=u0,e.site.add(a);let c;const l={age:-1,time:0,lights:0,reduced:!1,eye:n.eye},h=new De(6998778,0,2.59);h.position.copy(n.center).add(b(Math.sin(u0)*.41,0,Math.cos(u0)*.41)),e.site.add(h);const u=m=>{if(n.locate(m),n.aimed&&o?.()===!1&&(n.aimed=!1),a.visible=n.visible,h.visible=!!n.proximity,!h.visible)return;const y=m.flags.voyage??-1;l.age=y,l.reduced=!!m.reduced,l.reduced||(l.time+=m.dt),l.lights=r.lights.value=rl(y,.13,9.68)*(1-rl(y,26,31.6)),r.awake.value=m.flags.emberLog?Math.min(1,r.awake.value+(m.reduced?1:m.dt*.91)):0,h.intensity=(.54+1.2*l.lights)*r.awake.value,h.color.set(6998778).lerp(d,.64*l.lights)},d=new J(16756575);function f(m){!n.visible||r.awake.value<=.001||(c||(c=rf(t,s,i,t>0&&m.extensions.has("EXT_color_buffer_float")),r.image.value=c.port.texture,r.texel.value.set(1/c.port.width,1/c.port.height)),c.draw(m,l))}function p(){if(c)return c.image.dispose(),c.port.dispose(),r.image.value=null,c.scene}return{sight:n,draw:f,update:u,release:p,glass:a,get channel(){return c}}}const cl=Math.PI/2,Bn=[0,0,0],lf=0,kt=.18,Wi=.43,Ls=.73,Ae=1.15,jn=2;function hf(){const e={age:{value:0},gain:{value:0},flicker:{value:1}},t=new Z({transparent:!0,depthWrite:!0,uniforms:e,vertexShader:`
    attribute float light;
    varying float band;
    varying vec3 n,eye,p;
    void main(){
      band=light;
      n=normalMatrix*normal;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      p=position;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform float age,gain,flicker;
    varying float band;
    varying vec3 n,eye,p;
    float hash(vec3 p){
      p=fract(p*vec3(.1031,.11369,.13787));
      p+=dot(p,p.yzx+19.19);
      return fract((p.x+p.y)*p.z);
    }
    void main(){
      vec3 N=normalize(n),V=normalize(eye);
      float facing=max(0.,dot(N,V));
      float rim=pow(1.-facing,2.4);
      float key=.52+.42*dot(N,normalize(vec3(-.5,1.,.65)));
      // Flecks stay on the shell when the observer turns.
      float grain=hash(floor(p*93.));
      float spark=smoothstep(.956,1.,grain);
      float phase=sin(12.1*p.y+3.4*age+2.7*p.x);
      float thread=1.-smoothstep(.0,.058,abs(phase));
      float dust=(.63+.23*sin(age*2.+grain*63.))*spark;
      vec3 light=vec3(.16,1.18,1.84);
      vec3 ink=mix(vec3(.018,.052,.185),vec3(.13,.59,.86),band*key);
      ink+=light*pow(band,4.)*.066;
      ink+=light*(rim*1.08+(.15+grain*.085)*band+thread*.27*flicker+dust*.71);
      if(band<.04){
        vec3 R=reflect(-V,N);
        float horizon=exp(-10.*abs(R.y+.18+.21*R.x));
        float sun=pow(max(dot(R,normalize(vec3(-.36,.5,1.))),0.),54.);
        ink=vec3(.007,.024,.062)+light*(.46*rim+.25*horizon+.63*dust)+sun*vec3(2.3,2.,1.4);
      }
      gl_FragColor=vec4(ink, gain*(band<.04?.92:clamp(.57+band*.13+rim*.24+dust*.3,.54,.95)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),s=new ot;s.name="Leth  /  six seconds ago";function i(x,w,M){o=[],n=[],r=[],M();const k=new Ct;k.setAttribute("position",new it(o,3)),k.setAttribute("normal",new it(n,3)),k.setAttribute("light",new it(r,1));const C=new O(k,t),_=new ot;return x.add(_),_.position.set(...w),_.add(C),_}let o=[],n=[],r=[];function a(x,w,M,k=Bn){const C=x.index?x.toNonIndexed():x;C.rotateX(k[0]).rotateY(k[1]).rotateZ(k[2]).translate(...M);const _=C.getAttribute("position"),A=C.getAttribute("normal");for(let V=0;V<_.count;V++)o.push(_.getX(V),_.getY(V),_.getZ(V)),n.push(A.getX(V),A.getY(V),A.getZ(V)),r.push(w);C.dispose(),C!==x&&x.dispose()}function c(x,w,M,k){a(new Ao(1,18,12).scale(...M),x,w,k)}function l(x,w,M,k){a(new T2(...M,1,Math.min(.027,...M.map(C=>C*.28))),x,w,k)}function h(x,w,M,k,C=1,_=Bn){a(new h2(M,k,6,28).scale(1,C,1).rotateX(cl),x,w,_)}function u(x,w,M){const k=new xs(M.map(C=>b(...C)));a(new d2(k,20,w,6,!1),x,Bn)}const d=i(s,[0,.855,0],()=>{c(Wi,[0,.205,0],[.215,.31,.142]),c(kt,[0,.026,.004],[.206,.162,.151]),c(Ls,[0,.384,0],[.262,.179,.155]),h(Ae,[0,.51,0],.166,.02,.9),h(kt,[0,.534,0],.172,.014,.91),h(Ae,[0,.083,0],.205,.017,.725),h(kt,[0,.112,0],.198,.019,.71),l(Ls,[0,.345,-.159],[.206,.159,.055]),l(kt,[0,.362,-.193],[.154,.073,.019]),l(jn,[-.032,.375,-.204],[.059,.009,.009]);for(let x=0;x<4;x++)c(x===2?jn:kt,[(x-1.5)*.032,.297,-.189],[.009,.009,.007]);l(kt,[0,.292,.18],[.358,.453,.175]),l(Wi,[0,.302,.26],[.296,.369,.074]),l(kt,[0,.332,.296],[.196,.216,.024]);for(let x=0;x<6;x++)l(Ls,[0,.287+.021*x,.31],[.131,.009,.011]);l(Ae,[0,.183,.298],[.172,.013,.01]);for(const x of[-1,1])l(kt,[x*.143,.314,-.115],[.039,.309,.029],[.08,0,-x*.13]),c(Ls,[x*.177,.291,.18],[.055,.221,.078]),u(Ae,.011,[[x*.11,.311,-.152],[x*.21,.165,-.142],[x*.235,.124,.038],[x*.15,.168,.196]]),l(Ls,[x*.193,.071,-.035],[.095,.104,.113]);u(Ae,.005,[[-.163,.454,.159],[-.165,.614,.182],[-.192,.88,.197]]),c(jn,[-.192,.88,.197],[.01,.012,.01])}),f=i(d,[0,.72,0],()=>{c(Ls,[0,0,.008],[.225,.227,.217]),c(Ae,[0,.003,-.09],[.213,.164,.151]),c(lf,[0,.003,-.108],[.209,.15,.151]);for(const x of[-1,1])c(kt,[x*.208,-.009,.008],[.046,.088,.091]),h(Ae,[x*.245,-.009,.008],.051,.006,1,[0,0,cl]),c(Ae,[x*.25,-.009,.008],[.013,.032,.031]);u(Ae,.005,[[-.158,.096,-.175],[-.092,.121,-.184],[0,.136,-.184],[.096,.121,-.184]]),l(kt,[.165,.131,-.083],[.075,.061,.074]),c(jn,[.165,.131,-.126],[.022,.022,.013])}),p=[-1,1].map(x=>{const w=i(d,[x*.248,.403,0],()=>{c(Ls,[x*.016,-.021,0],[.107,.111,.12]),c(Wi,[x*.034,-.151,0],[.089,.179,.087]),h(kt,[x*.032,-.092,0],.096,.012),h(Ae,[x*.033,-.116,0],.091,.006),l(kt,[x*.111,-.061,.006],[.017,.078,.092]),c(jn,[x*.122,-.06,0],[.005,.021,.021])}),M=i(w,[x*.035,-.277,0],()=>{c(kt,Bn,[.075,.081,.082]),c(Ls,[0,-.118,0],[.069,.142,.078]),h(kt,[0,-.192,0],.066,.013),h(Ae,[0,-.218,0],.065,.006),c(Wi,[-x*.008,-.29,-.003],[.052,.088,.069]),c(kt,[-x*.042,-.28,-.045],[.028,.05,.024])}),k=i(s,[x*.112,.847,0],()=>{c(Wi,[-x*.003,-.167,0],[.114,.226,.137]),l(kt,[x*.092,-.16,.006],[.061,.14,.152]),h(kt,[0,-.271,0],.099,.015,1.19)}),C=i(k,[0,-.378,0],()=>{c(kt,Bn,[.094,.105,.097]),c(Ls,[0,-.006,-.067],[.089,.099,.063]),c(Wi,[0,-.191,0],[.092,.196,.104]),h(kt,[0,-.22,0],.093,.016,1.1),h(Ae,[0,-.258,0],.085,.008,1.1),l(kt,[0,-.347,0],[.168,.155,.186]),l(Wi,[0,-.39,-.05],[.179,.124,.303]),l(kt,[0,-.451,-.054],[.19,.032,.312]),l(Ae,[0,-.409,-.199],[.117,.012,.011])});return{s:x,arm:w,hand:M,thigh:k,shin:C}}),m=new Ct,y=[];for(let x=0;x<138;x++){const w=2.399964*x,M=.235+.285*(x*.46%1);y.push(M*Math.sin(w),x/138,M*Math.cos(w))}m.setAttribute("position",new it(y,3));const g=new si(m,new Z({uniforms:e,depthWrite:!1,transparent:!0,blending:ue,vertexShader:`
      uniform float age,flicker;
      varying float spark;
      void main(){
        float h=fract(position.y+age*.205*flicker);
        spark=sin(h*3.14159);
        vec3 v=vec3(position.x*(1.+h*h),h*2.4,position.z);
        vec4 mv=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(1.+21.*spark/max(.1,-mv.z),1.,10.);
      }`,fragmentShader:`
      uniform float gain;
      varying float spark;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.18,.92,1.52,gain*spark*exp(-8.*d));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));g.frustumCulled=!1,s.add(g);function v(x,w){e.age.value=w.time,e.flicker.value=w.reduced?0:1,e.gain.value=x.gain,s.position.copy(x.position),s.rotation.y=x.yaw;const M=x.distance*3.84,k=Math.max(0,x.position.y-.3),C=Math.min(k,.65),_=w.reduced?0:Math.sin(w.time*2.25)*.004;d.position.y=.855+_+.018*(Math.cos(M*2)+1)*x.walk,d.rotation.x=-.126*x.forward+.07*x.pitch,d.rotation.y=-.14*x.walk*Math.sin(M),f.rotation.x=L.clamp(x.pitch,-.59,.68),f.rotation.y=-d.rotation.y;for(const{s:A,arm:V,hand:F,thigh:j,shin:T}of p){const S=A*Math.sin(M),z=Math.max(0,A*Math.cos(M))*.45*x.walk;j.rotation.x=.075*x.walk+.48*S*x.forward+z*.54+C*(A>0?.92:.28),j.rotation.z=A*.021+S*.3*x.side,T.rotation.x=-z-.72*C,V.rotation.x=-.4*S*x.forward-.081,V.rotation.z=A*(.105+.34*C)-S*.15*x.side,F.rotation.x=.233+.35*x.walk+.55*C}}return{root:s,place:v}}function df(e){let t;return(s,i)=>{if(s.gain<.003){t&&(t.root.visible=!1);return}t||(t=hf(),e.site.add(t.root)),t.root.visible=!0,t.place(s,i)}}const qh=Math.PI*2,or="#19242b",Oh="#ffedc4";function Nh(e,t,s,i,o,n){e.save(),e.translate(s,i),e.scale(o,o),e.strokeStyle=e.fillStyle=n,e.lineWidth=.114,e.lineCap="round",e.lineJoin="round";const r=c=>e.stroke(new Path2D(c)),a=(c,l,h)=>{e.beginPath(),e.arc(c,l,h,0,qh),e.fill()};if(t===0)r("M-.95 .51 Q-.34 .51 0 -.86 Q.34 .51 .95 .51 M-.76 .78 H.76"),a(0,.21,.134);else if(t===1)r("M0 .81 V-.72 M-.77 -.1 Q-.61 .73 0 .75 Q.61 .73 .77 -.1 M-.39 -.29 H.39"),a(0,-.76,.19);else if(t===2)r("M-.86 .42 A.86 .86 0 1 1 .86 .42 M-.98 .45 H.98 M-.55 .77 H.55"),a(0,-.08,.23);else if(t===3)r("M0 -1 C-.18 -.39 -1.15 .08 -.47 .72 Q0 1.1 .47 .72 C1.15 .08 .18 -.39 0 -1 M-.36 .18 Q-.42 .41 -.18 .52");else if(t===4)r("M-.8 -.58 Q0 -.29 .8 -.58 C.73 .13 .46 .79 0 .85 C-.46 .79 -.73 .13 -.8 -.58 M-.46 -.16 Q0 0 .46 -.16"),a(0,.33,.13);else if(t===5)r("M-.93 -.29 L0 -.82 L.93 -.29 L0 .29 Z M-.93 .22 L0 .81 L.93 .22");else if(t===6)r("M0 -1 L.244 -.25 L.91 0 L.244 .25 L0 1 L-.244 .25 L-.91 0 L-.244 -.25Z");else for(const c of[-.26,.24])r("M-.92 "+c+"q.44 -.56 .92 0 t.92 0");e.restore()}function ll(e,t,s){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=e,i.height=t,s(i.getContext("2d"));const o=new ys(i);return o.colorSpace=ti,o.anisotropy=4,o}function uf(e){const t=e.createLinearGradient(0,0,0,288);t.addColorStop(0,"#8f532a"),t.addColorStop(.22,"#ead399"),t.addColorStop(.52,Oh),t.addColorStop(.84,"#eed394"),t.addColorStop(1,"#b47241"),e.fillStyle=t,e.fillRect(0,0,1536,288),e.strokeStyle="#955831",e.lineWidth=3,e.strokeRect(6,9,1524,270);for(let s=0;s<39;s++){e.fillStyle=or;for(const i of[22,265])e.fillRect(14+39.3*s,i-6,13,12)}e.textAlign="center",e.fillStyle="#87311d",e.font="bold 33px Georgia,serif",e.letterSpacing="6px",e.fillText("A   T U N E   F O R   D R Y   W E A T H E R",768,79),e.strokeStyle="#904d35",e.lineWidth=4;for(const s of[-1,1])e.save(),e.translate(768+s*600,169),e.scale(-s,1),e.beginPath(),e.moveTo(-56,-47),e.lineTo(43,0),e.lineTo(-56,47),e.stroke(),e.beginPath(),e.moveTo(-50,0),e.lineTo(42,0),e.stroke(),e.restore();Ki.forEach((s,i)=>{const o=768+(i-2)*199;e.lineWidth=3,e.beginPath(),e.arc(o,170,72,0,qh),e.stroke(),Nh(e,s,o,170,52,or)})}function ff(e){for(let t=0;t<8;t++){const s=t*176,i=e.createLinearGradient(s,0,s+176,0);i.addColorStop(0,"#bd945d"),i.addColorStop(.11,"#ebc789"),i.addColorStop(.34,"#fff2c9"),i.addColorStop(.86,"#ffe2a4"),i.addColorStop(1,"#997047"),e.fillStyle=i,e.fillRect(s,0,176,896),e.strokeStyle="#af703b",e.lineWidth=5,e.strokeRect(s+10,11,156,875),e.fillStyle=or,e.fillRect(s+22,36,132,134),Nh(e,t,s+88,101,50,Oh),e.fillStyle=or,e.textAlign="center",e.font="bold 117px Georgia,serif",e.fillText(String(t+1),s+88,302),e.fillStyle="#9e4a22";for(const o of[343,360,828])e.fillRect(s+28,o,120,6)}}function pf(e){const t=new Et({map:ll(1408,896,ff),color:16772040}),s=new js(.0503,.257),i=new vs(s,t,8);t.customProgramCacheKey=()=>"enamel-keys",t.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      #ifdef USE_MAP
        vMapUv.x=(vMapUv.x*.997+.0015+float(gl_InstanceID))*.125;
      #endif`)},i.name="Porcelain keytops",e.add(i);const o=new O(new js(.445,.08344),new Et({map:ll(1536,288,uf)}));o.position.set(0,.952,-.164),o.rotation.x=-.34,o.name="The fifth punch card",e.add(o);const n=new J(1.53,.951,.64),r=new J(.88,.903,1),a=r.clone(),c=new Gt().makeRotationX(-Math.PI/2);function l(h,u,d){c.setPosition(k0(h),K1+ph-u*wr,-.0162),i.setMatrixAt(h,c),i.setColorAt(h,a.copy(r).lerp(n,d)),h===7&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}for(let h=0;h<8;h++)l(h,0,0);return l}const n1=9324846,mf=3415080,$n=7287590,Ui=1123376,qt=14123840,_e=16762212,a1=16768917,Do=6895408,r1=2445671,hl=1336947,dl=6616287,gf=16760408;function ul(e=!1){const t=new It({side:tt,vertexColors:!0,roughness:e?.29:.52,metalness:e?.57:.19,emissive:525320});return t.customProgramCacheKey=()=>"cache-of-the-river",t.onBeforeCompile=s=>{s.uniforms.pore={value:ji()},s.vertexShader=`varying vec3 cabinet;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cabinet=position;`),s.fragmentShader=`varying vec3 cabinet; uniform sampler2D pore;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 line=vec2(cabinet.x+.21*cabinet.z,cabinet.y+.86*cabinet.z);
    vec4 scuff=texture2D(pore,line*1.38);
    vec4 pits=texture2D(pore,line*4.27);
    float grain=.36*scuff.r+.64*pits.a;
    float scratch=(1.-smoothstep(.027,.086,pits.b))*smoothstep(.48,.76,pits.r+.13*scuff.r);
    diffuseColor.rgb*=.67+.52*grain;
    diffuseColor.rgb+=vec3(.092,.057,.021)*scratch;
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.036,.019,.022);
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.17*(scuff.g-.56)+.072*scratch,.15,.93);
  `)},t}const Qh=[.34,.266,.207,.152,.137,.183,.231,.284];function yf(e){const t=new ot;t.name="Westering Works  /  Rain organ";const s=new st,i=new st,o=new st,n=[10,16,24][e];s.box(mf,[0,.36,-.19],[.747,.69,.467],.042),s.box(Ui,[0,.58,-.183],[.746,.226,.49],.021),s.box($n,[0,.114,-.191],[.832,.16,.54],.037),i.box(qt,[0,.044,-.19],[.853,.061,.553],.013);for(let g=-6;g<=6;g++)s.box(g%2?$n:n1,[g*.053,.394,-.432],[.049,.478,.04],.009);for(let g=-3;g<=3;g++)s.box(r1,[g*.076,.369,.044],[.072,.343,.014],.006);for(const g of[-1,1]){const v=g*.363;s.box(n1,[v,.383,-.172],[.1,.74,.535],.023);for(const M of[-.362,.05]){i.rod(Do,[v,0,M],[v,.726,M],.054,n),i.rod(_e,[v,.112,M],[v,.662,M],.042,n);for(const k of[.084,.167,.588,.664])i.rod(k>.2?qt:_e,[v,k,M],[v,k+.038,M],.062,n,.057)}for(let M=0;M<5;M++){const k=.086-M*.011;i.path(M%2?qt:Do,[[g*(.122+M*.044),.742,-.462],[g*(.122+M*.044),.411,-.483],[g*(.14+M*.067),.284,-.496],[g*(.327+M*.079),.21,-.5],[g*(.485+M*.08),.165,-.472],[g*(.548+M*.076),-.029,-.422]],k*.343,e?15:8,e?8:5)}const x=-.18;i.rod(Ui,[g*.429,.242,x],[g*.429,.599,x],.081,n);for(let M=0;M<10;M++)i.rod(M%2?qt:Do,[g*.429,.274+M*.031,x],[g*.429,.29+M*.031,x],.085,n);i.path(qt,[[g*.423,.569,-.185],[g*.541,.757,-.188],[g*.552,1.229,-.219],[g*.485,1.409,-.26],[g*.368,1.443,-.269],[g*.313,1.359,-.28]],.019,e?28:14,7),i.path(_e,[[g*.427,.804,-.255],[g*.52,.925,-.26],[g*.514,1.224,-.26],[g*.461,1.365,-.26],[g*.39,1.391,-.261],[g*.362,1.334,-.271]],.007,e?18:10,5);const w=g*.347;i.rod(Do,[w,.874,-.273],[w,1.295,-.273],.027,n),i.rod(r1,[w,1.304,-.273],[w,1.366,-.273],.089,n,.021),i.rod(_e,[w,1.296,-.273],[w,1.308,-.273],.09,n),o.ball(gf,[w,1.279,-.273],[.069,.038,.069],n),i.rod(qt,[w,1.359,-.273],[w,1.417,-.273],.026,n,.009);for(let M=0;M<7;M++){const k=1.071+M*.023;i.rod(M===0?a1:qt,[w,k,-.273],[w,k+.01,-.273],.032,n)}for(const[M,k,C,_]of[[.124,.026,.057,Ui],[.113,.037,.073,qt],[.102,.023,.086,hl],[.055,.028,.091,_e],[.041,.033,.096,Ui],[.027,.033,.101,a1]])i.disc(_,[g*.142,.386,C],M,k,n*2);for(let M=0;M<12;M++){const k=M*H/12;i.disc(_e,[g*.142+.083*Math.cos(k),.386+.083*Math.sin(k),.102],M%3?.006:.011,.011,7)}}for(const[g,v,x,w,M]of[[.679,.57,.863,.061,Do],[.722,.59,.907,.041,qt],[.763,.615,.943,.066,n1],[.797,.583,.934,.017,_e],[.812,.597,.938,.023,Ui]])s.box(M,[0,g,-.132],[x,w,v],.009);s.box(Ui,[0,.821,-.01],[.482,.016,.33],.006);for(const g of[-1,1]){const v=g*.342;s.box($n,[v,.851,-.118],[.219,.088,.526],.024),s.box(hl,[v,.874,-.084],[.196,.042,.307],.013),i.box(qt,[v,.893,-.084],[.179,.009,.294],.004),s.box(Ui,[v,.898,-.084],[.169,.01,.284],.004);for(let x=0;x<8;x++)i.box(x===2||x===5?_e:qt,[v,.907,-.109+x*.022],[.14,.014,.012],.003);for(let x=0;x<3;x++)for(const w of[-1,1])i.rod(_e,[v+.076*w,.898,-.206+x*.124],[v+.076*w,.912,-.206+x*.124],.0067,7);i.rod(qt,[v,.903,-.18],[v,.915,-.18],.049,n,.037),i.rod(_e,[v,.915,-.18],[v,.935,-.18],.039,n,.022),o.ball(dl,[v,.939,-.18],[.016,.012,.016],10),i.rod(qt,[g*.24,.86,-.18],[g*.24,1.051,-.239],.019,12),i.ball(_e,[g*.24,1.049,-.239],[.027,.027,.027],12)}for(const[g,v,x,w]of[[.86,.87,-.264,$n],[.839,.913,-.267,qt],[.815,.923,-.27,r1]])s.box(w,[0,v,x],[g,.088,.186],.012);i.box(qt,[0,.953,-.187],[.469,.119,.038],.009,[-.34,0,0]);for(const g of[.901,1.003]){const v=-.162-(g-.95)*.36;i.rod(_e,[-.24,g,v],[.24,g,v],.009,n)}for(let g=0;g<8;g++){const v=k0(g),x=.984+Qh[g];for(const w of[.963,.981,x,x+.018])i.rod(w===x?a1:qt,[v,w,-.296],[v,w+.014,-.296],.025,n,.024);i.rod(Do,[v,x+.026,-.296],[v,x+.058,-.296],.021,n,.014),i.path(qt,[[v,x+.045,-.296],[v,x+.051,-.344],[v,x+.016,-.388],[v,.922,-.4],[v,.872,-.366]],.009,11,6),o.ball(dl,[v,x+.061,-.296],[.009,.013,.009],8)}const r=ul(),a=ul(!0),c=s.finish(t,"Fittings  /  ironwood and turquoise",r),l=i.finish(t,"Pipes, flywheels and tuning collars",a);c.receiveShadow=l.receiveShadow=!0,c.castShadow=l.castShadow=!0,o.finish(t,"Two practical lamps",new Et({vertexColors:!0,color:new J(2.36,2.42,2.19)}));const h=new st;h.box($n,[0,-.015,-.016],[.052,.03,.265],.005),h.box(_e,[0,-.007,.116],[.052,.008,.004],.002);const u=h.finish(t,"Carved manual",r);t.remove(u);const d=new vs(u.geometry,r,8);d.name="The eight winds",t.add(d);const f=pf(t),p=new Gt,m=vf(t,e);function y(g,v){for(let x=0;x<8;x++){const w=g.depth[x];d.setMatrixAt(x,p.makeTranslation(k0(x),K1-wr*w,0)),f(x,w,g.ring[x])}d.instanceMatrix.needsUpdate=!0,m(g,v)}return{group:t,play:y}}function vf(e,t){const s={value:0},i={value:new Float32Array(8)},o=new Z({uniforms:{tick:s,strike:i},vertexShader:`
    uniform float strike[8];
    varying float beat;
    varying vec2 v;
    varying vec3 sight, axis;
    void main(){
       beat=strike[gl_InstanceID];
       v=uv;
       vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
       axis=mat3(modelViewMatrix)*normal;
       sight=-p.xyz;
       gl_Position=projectionMatrix*p;
    }
  `,fragmentShader:`
    uniform float tick;
    varying float beat;
    varying vec2 v;
    varying vec3 sight,axis;
    void main(){
       vec3 n=normalize(axis),eye=normalize(sight);
       float rim=pow(1.-max(0.,dot(n,eye)),2.);
       vec3 ref=reflect(-eye,n);
       float spark=smoothstep(.85,.984,dot(ref,normalize(vec3(.6,.36,.94))));
       float line=pow(max(0.,dot(ref,normalize(vec3(-.61,.18,.9)))),24.);
       float ring=clamp(.12+.83*beat,.0,1.);
       float meniscus=v.y-ring-.017*sin(v.x*6.283+3.*tick);
       vec3 c=vec3(.019,.076,.089)+vec3(.61,.83,.98)*(rim+.18*abs(n.y));
       c+=vec3(.09,.58,.48)*(.48+.53*sin(v.y*5.+.2));
       c+=mix(vec3(.09,1.,.84),vec3(.96,.51,.092),beat)*(1.-smoothstep(-.033,.02,meniscus));
       float droplet=1.-smoothstep(.009,.04,abs(fract(v.y-.33*tick+v.x*.11)-.82));
       c+=droplet*vec3(.91,.64,.25)*beat;
       c+=vec3(2.6,1.32,.55)*(spark+.36*line);
       c+=vec3(1.5,1.08,.52)*exp(-abs(meniscus)*72.);
       c+=vec3(.95,.73,.27)*beat;
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
    }
  `}),n=new vs(new wh(.021,.021,1,t?20:10,1,!0),o,8);n.name="Water columns";const r=new Gt;return Qh.forEach((a,c)=>n.setMatrixAt(c,r.makeScale(1,a,1).setPosition(k0(c),.986+a*.5,-.296))),e.add(n),(a,c)=>{s.value=c,i.value=a.ring}}const Tr=1056557,Pr=2176842,T0=4284017,Fr=5647900,Si=14203012,P0=16772549,vo=11688738,dn=13272380,un=16767879,Rr=16225580,{sin:ps,cos:nr,abs:f0,PI:Rs}=Math,te=.001;function fc(e,t,s=.875){const i=e.map(([n,r,a])=>b(n,r,a)),o=i.map((n,r)=>{const a=i[Math.min(r+1,e.length-1)].clone().sub(i[Math.max(0,r-1)]).normalize(),c=a.clone().cross(t).normalize();return{across:c,above:c.clone().cross(a),p:n,w:e[r][3],h:e[r][4]}});return Xh(o,s)}function Xh(e,t){const s=i=>t===1?i:Math.sign(i)*f0(i)**t;return(i,o,n=0)=>{const r=Math.min(Math.floor(i),e.length-2),a=s(ps(o)),c=s(nr(o)),l=h=>e[h].p.clone().addScaledVector(e[h].across,a*(e[h].w+n)).addScaledVector(e[h].above,c*(e[h].h+n));return l(r).lerp(l(r+1),i-r).toArray()}}function Ai(e,t,s,i,o,n,r,a,c,l){const h=(u,d,f)=>t(i+d*(o-i),n+u*r*(1-.206*f0(2*d-1)**5),f);if(e.skin(s,c?10:7,c?7:5,(u,d)=>{const f=Math.max(f0(2*d-1),f0(2*u-1));return h(2*u-1,d,a*(1-1.19*f**5))},(u,d)=>.76+.28*ps(u*Rs)*ps(d*Rs)),l&&c)for(const u of[-.77,.77])for(let d=0;d<6;d++){const f=.094+.144*d;e.rod(l,h(u,f,a*.814),h(u,f+.089,a*.814),.535,4,.535,!0)}}function xf(e,t){const s=fc([[97,57,186,14,12],[89,55,174,23,18],[76,53,165,24,20],[65,51,153,21,19],[54,47,142,17,16],[50,45,137,16,15],[45,43,132,17,15],[39,40,127,15,14],[33,36,122,14,13],[30,33,118,14,12],[28,30,115,13.3,11.6],[26,27,112,11,9.6],[24,24,110,7,6],[23,23,109,0,0]],b(0,1,-.28));e.skin(Pr,t?16:10,13,(i,o)=>s(o*13,(i-.5)*H),(i,o)=>.78+.18*ps(Rs*i)+.066*nr(o*Rs*7)),Ai(e,s,Si,1.28,4.59,-.11,1.28,1.8,t,Fr),Ai(e,s,P0,6.49,10.2,-.16,1.27,1.98,t,vo);for(const i of[4.89,5.58])e.skin(T0,10,3,(o,n)=>s(i+.62*n+.18*ps(Rs*o),(o-.5)*3.12,.97*ps(Rs*n)));e.skin(Rr,12,3,(i,o)=>s(3.1+o*.74,(i-.5)*H,2.4-2.6*f0(o*2-1)**4)),e.path(vo,Array.from({length:9},(i,o)=>s(3+o,-1.57,.7)),.91,10,4)}function bf(e,t,s){const o=fc([[132,66,225,40,34],[126,65,209,44,31],[120,64,196,47,29],[115,63,180,54,28],[111,62,165,58,27],[109,61,148,58,26],[109,60,135,59,24],[109,60,127,58,21],[109,60,118,55,17],[109,59,114,48,12],[109,58,111,29,6],[109,57,109,0,0]],b(0,1,0),.71);e.skin(Pr,s?24:14,11,(a,c)=>o(c*11,(a-.5)*H),(a,c)=>.82+.19*ps(a*Rs)+.042*ps(c*35)),Ai(e,o,T0,1.65,6.54,0,1.153,2.35,s,Si),Ai(e,o,Si,2.43,5.8,-.01,.641,4.24,s);for(let a=0;a<4;a++){const c=[-1.03,-.32,.27,.96][a];Ai(e,o,a===3?vo:P0,5.45,8.15,c,.307,3.2,s)}e.path(Rr,Array.from({length:13},(a,c)=>o(5.61+.46*ps(Rs*c/12),-1.38+.23*c,3.22)),1.1,16,5);const n=b(...o(4.14,0,5.05)),r=(a,c,l)=>[n.x+a,n.y+c-.08*l,n.z-l];t.rod(Fr,r(0,-7,0),r(0,.8,0),14,24),t.rod(un,r(0,.8,0),r(0,1.92,0),13,24),t.rod(Tr,r(0,1.92,0),r(0,2.17,0),11.3,24);for(const a of[-1,1])t.rod(un,r(1.2*a,2.4,0),r(7*a,2.4,4.9),2.3,7,1.75),t.rod(dn,r(1.7*a,2.4,-2),r(5*a,2.4,-4.4),2.18,7,1.58);t.rod(un,r(0,2.8,-5.6),r(0,2.8,5.7),1.22,7),xf(e,s)}function wf(e,t,s){const o=fc([[243,32,448,83,78],[232,36,408,79,78],[219,38,373,76,74],[212,43,354,71,69],[202,46,336,75,71],[194,48,324,72,68],[188,49,313,70,68],[181,50,302,68,63],[174,51,292,64,61],[165,54,278,63,59],[157,56,264,62,59],[151,58,251,61,58],[142,61,235,59,56],[136,63,223,55,52],[132,64,215,54,51],[129,64,208,54,50],[127,63,201,49,45],[124,63,193,43,37],[121,63,188,44,36],[119,62,182,41,31],[118,62,177,39,28]],b(0,1,0),.947),n=(r,a,c,l,h,u,d)=>{r.skin(a,s?24:14,d,(f,p)=>{const m=(f-.5)*H,y=h*(ps(m*6+p*.6)+.84*nr(3*m+p));return o(c+(l-c)*p,m,u+y)},(f,p)=>.81+.18*ps(f*Rs)+.052*nr(p*Rs*4))};if(n(e,Pr,0,20,1.41,0,20),n(e,T0,3.46,6.86,.73,1.4,4),n(e,P0,4.55,5.44,.36,2.24,2),n(e,Rr,5.44,6.3,.38,2.68,2),n(e,Si,6.3,7.09,.22,2.63,2),n(e,Fr,8.58,12.94,.23,2.27,6),n(t,dn,8.24,8.74,0,3.2,1),n(t,dn,12.84,13.43,0,3.3,1),n(e,Tr,13.47,16.42,.2,2.45,4),n(t,un,14.11,14.46,0,3.23,1),n(e,vo,14.55,15.79,.11,3.2,2),n(e,P0,15.51,15.91,.22,4,1),n(e,T0,16.91,17.78,.24,1.96,1),s)for(let r=-8;r<=8;r++){const a=r*.153;for(const c of[9.18,12.44])e.rod(Si,o(c,a,2.7),o(c,a+.088,2.7),.767,4,.767,!0);t.rod(dn,o(14.55,a,3.29),o(15.05,a,3.4),1.07,5,1,!0)}return o}function Mf(e,t,s,i){const o=new st,n=(a,c)=>s(9.44+2.78*a,-.8+.55*c,6.2),r=[n(.09,0),n(.91,0),n(1,.1),n(1,.5),n(1,.9),n(.91,1),n(.09,1),n(0,.9),n(0,.5),n(0,.1),n(.09,0)];o.path(dn,r,2.38,i?24:15,7),o.rod(un,n(0,.82),n(1,.82),2.26,7),o.rod(un,n(.5,.82),s(10.82,-.856,8.36),1.72,7),o.rod(Fr,s(10.82,-.847,8.36),s(10.82,-.883,3),1.72,7);for(const a of[-1.24,-1.062,-.52,-.14,.05,.24,.43])o.rod(dn,s(10.82,a,1.4),s(10.82,a,3.36),2.54,7),o.rod(Tr,s(10.82,a,3.38),s(10.82,a,3.71),1.73,7);o.finish(e,"Glove • keeper",t).geometry.scale(te,te,te)}function kf(e,t,s,i){const o=new st,n=new st;bf(o,n,i);const r=wf(o,n,i);return o.finish(e,"Glove • cuff",t).geometry.scale(te,te,te),n.finish(e,"Glove • wings",s).geometry.scale(te,te,te),r}const{sin:Ke,cos:Cs,sqrt:fl,hypot:pl,PI:sn}=Math,I1=K1+ph,Yh=[[68,61,117,7,-8,13.1,.645],[97,64,115,3,-21,13.4,.683],[125,61,119,-3,-10,12.9,.689],[151,53,126,-8,10,11.5,.617]];function zf(e,t){const[s,i,o,n,r,a,c]=Yh[e],l=a*.841,h=z=>{const P=.471+.291*Cs(z)+.238*Cs(1.55*z),R=.291*Ke(z)+.238*Ke(1.55*z);return{slope:Math.atan2(R,P),reach:pl(P,R)}},u=k0(e+4)/te+n-s,d=pl(u,i-l,o-(Ya/te+r))/h(c).reach,f=c+t*.062,{slope:p,reach:m}=h(f),y=i-l+wr/te*t,g=u*(1-t*.083),v=fl((d*m)**2-y**2),x=b(g/v,0,-fl(1-(g/v)**2)),w=Math.atan2(y,v)-p,M=b(-x.z,0,x.x),k=z=>x.clone().multiplyScalar(Cs(z)).setY(-Ke(z)),C=b(s,i,o),_=C.clone().addScaledVector(k(w),.471*d),A=_.clone().addScaledVector(k(w+f),.291*d),V=w+f*1.55,F=A.clone().addScaledVector(k(V),.238*d),T=[[-.26,1.08,0],[0,1.08,0],[.174,1.12,0],[.313,1.025,0],[.544,.998,0],[.707,.967,.026],[.85,1.015,.23],[1,1.001,.53],[1.165,.943,.82],[1.325,.921,.991],[1.633,.94,1],[1.822,.898,1.084],[2,.936,1.272],[2.209,.893,1.48],[2.43,.88,1.55],[2.68,.86,1.55],[3,.841,1.55]].map(([z,P,R])=>{const B=z<1?C.clone().lerp(_,z):z<2?_.clone().lerp(A,z-1):A.clone().lerp(F,z-2),$=M.clone().cross(k(w+R*f));return{p:B,across:M,above:$,w:a*P,h:a*P*(z<2.3?.968:1)}}),S=M.clone().cross(k(V));for(const z of[V*.33,V*.668,V,sn*.5]){const P=F.clone().addScaledVector(k(V),l*Ke(z));T.push({p:P,across:M,above:S,w:l*Cs(z),h:l*Cs(z)})}return{p:Xh(T,1),tip:F}}function ml(e,t,s,i,o){const{p:n,tip:r}=zf(t,o),a=new st;a.skin(Tr,e===2?14:e?12:8,20,(l,h)=>n(h*20,(l-.5)*H),(l,h)=>.78+.16*Ke(sn*l)+.12*Cs(h*sn*6)),Ai(a,n,t===3?Si:P0,1.18,6.58,.02,1.363,1.97,e,vo),Ai(a,n,t===0?Rr:Si,7.81,11.84,.04,1.302,1.84,0),Ai(a,n,T0,12.7,16.42,.05,1.37,1.12,0);for(const l of[6.46,11.58])a.skin(l===6.46?vo:Pr,e?12:8,4,(h,u)=>n(l+u*1.08,(h-.5)*4.63,1.3*Ke(u*sn)));for(const l of[-1,1]){const h=t===3?.6:.31;a.skin(l===1?vo:Si,e?4:2,e?16:10,(u,d)=>n(h+d*16.17,l*1.535+(u-.5)*.135,.18+1.21*Ke(u*sn)))}const c=a.finish(s,"Glove • finger "+t,i);return c.geometry.scale(te,te,te),{mesh:c,tip:r.multiplyScalar(te)}}function Sf(e,t,s){return Yh.map((i,o)=>{const{mesh:n,tip:r}=ml(t,o,e,s,0),a=[.5,1].map(l=>ml(t,o,new ot,s,l)),c=n.geometry;return c.morphAttributes.position=a.map(l=>l.mesh.geometry.attributes.position),c.morphAttributes.normal=a.map(l=>l.mesh.geometry.attributes.normal),n.updateMorphTargets(),{mesh:n,pad:[r,a[0].tip,a[1].tip]}})}function Af(e){const i=new Float32Array(600),o=[],n=[];for(let u=0;u<8;u++){const d=u*25;o.push(0,0,0,.64);for(let f=0;f<12;f++){const p=d+1+2*f,m=d+1+2*((f+1)%12);n.push(d,p,m,p,p+1,m,m,p+1,m+1),o.push(0,0,0,.36,0,0,0,0);const y=f*H/12;for(const g of[p,p+1]){const v=g===p?.54:1;i[g*3]=Cs(y)*.014*v,i[g*3+2]=-Ke(y)*.025*v}}}const r=new Ct,a=new We(i.slice(),3).setUsage(Yt);r.setAttribute("position",a),r.setAttribute("color",new it(o,4)),r.setIndex(n),r.boundingSphere=new Es(b(0,I1,Ya),.24);const c=new Et({transparent:!0,depthWrite:!1,vertexColors:!0}),l=new O(r,c);l.name="Contact • fingertip pads",e.add(l);let h=!1;return{move(u,d,f,p){const m=u*25;if(!(Math.abs(a.getY(m)-f-21e-5)<1e-7)){h=!0;for(let y=m;y<=m+24;y++)a.setXYZ(y,d+i[y*3],f+21e-5,p+i[y*3+2])}},fade(u){c.opacity=L.smoothstep(u,.979,1),l.visible=c.opacity>0,h&&(a.needsUpdate=!0,h=!1)}}}function _f(e){const t=new ot;t.name="Leth • at the rain organ",t.visible=!1;const s=_r(),i=new It({vertexColors:!0,side:tt,metalness:.49,roughness:.36}),o=new ot,n=kf(o,s,i,e),r=Sf(o,e,s),a=o.clone(),c=[a,o];a.scale.x=-1,Mf(a,i,n,e);const l=new ot;l.scale.setScalar(.708),l.position.set(.152,.058,.251),o.add(l);const h=typeof document>"u"?void 0:Ah(l,b(.24,-.044,.423),b(-.083,.015,-.146),i,b(-.19,.414,.3));t.add(a,o),t.traverse(p=>{p instanceof O&&(p.castShadow=!0,p.receiveShadow=!0)});const u=Af(t),d=c.map((p,m)=>(p.name=m?"Treble glove":"Bass glove",r.map(({mesh:y,pad:g},v)=>{const x=p.getObjectByName(y.name),w=m?4+v:3-v;return x.name="Leth • key "+(w+1),{note:w,morph:x.morphTargetInfluences,finger:x,pad:g}})));function f(p,m,y,g){if(t.visible=m>0,!t.visible)return;const v=L.smoothstep(m,.27,1),x=1-v;for(let w=0;w<2;w++){const M=c[w],k=w?1:-1,C=p[d[w][0].note],_=p[d[w][1].note],A=p[d[w][2].note],V=p[d[w][3].note],F=Math.max(C,_,A,V),j=Math.max(C,.41*_)-Math.max(.41*A,V),T=g?0:.0053*Ke(1.873*y+.54*w)+.024*F,S=g?0:.029*j,z=Ke(T),P=Ke(S)*Cs(T),R=Cs(S)*Cs(T);for(const{note:B,morph:$,finger:D,pad:E}of d[w]){const Q=L.clamp(p[B],0,1);$[0]=1-Math.abs(1-2*Q),$[1]=Math.max(2*Q-1,0);const N=E[0].x*(1-$[0]-$[1])+E[1].x*$[0]+E[2].x*$[1],W=E[0].z*(1-$[0]-$[1])+E[1].z*$[0]+E[2].z*$[1],I=-wr*Q;D.position.y=((W-Ya)*z-(N-.11)*P+I*(1-R))/R,u.move(B,k*N,I1+I,W)}M.position.set(k*.065*x,I1+Ya*z-.11*P-.21*x+.172*Ke(sn*v),.46*x),M.rotation.set(T+x*.31,k*.192*x,k*S)}u.fade(v),h?.tick(y,g)}return{root:t,pose:f}}const Cf=[10.38,12.91,10.07,6.86,5.76,8.85,11.26,8.24],Tf=[5.31,6.52,6.33,4.43],Pf=[.56,-4.08,-9.59,-14.74],Is=Cf.map((e,t)=>{const s=t<4?-1:1,i=t<4?t:7-t;return{x:s*Tf[i],z:Pf[i],h:e,s,j:i,k:t}}),F0=Array.from({length:13},(e,t)=>{const s=(t-6)*.225;return{i:t,a:s,x:Math.sin(s)*11.33,z:Math.cos(s)*11.33+.88}}),_i=[{center:[0,.39,-.15],size:[.945,.915,.552]},{center:[0,.997,-.276],size:[.807,.34,.216]}];for(const{x:e,z:t,h:s,s:i}of Is)_i.push({center:[e,s*.5,t],size:[1.334,s+.23,1.361]}),_i.push({center:[e,.629,t],size:[2.045,1.31,2.102]}),_i.push({center:[e+i*.81,1.762,t],size:[.68,2.69,1.18]});for(const e of[-1,1]){for(const t of[-2.38,-7.19,-11.99,-16.79])_i.push({center:[e*10.19,1.618,t],size:[1.43,3.46,1.55]});for(const[t,s]of[[2.33,-1.68],[4.18,-6.94],[3.9,-11.73],[2.8,-17.98],[2.97,4.26]])_i.push({center:[t*e,.612,s],size:[.38,1.35,.38]})}for(const{x:e,z:t,a:s,i}of F0)if(i!==6&&(_i.push({center:[e,i%3===1?.8:.349,t],size:[.66,i%3===1?1.67:.74,.68],yaw:s}),F0[i+1]&&![2,5,6,9].includes(i))){const o=s+.1125;_i.push({center:[11.26*Math.sin(o),.42,11.26*Math.cos(o)+.88],size:[2.29,.736,.721],yaw:o})}Is.map(({x:e,z:t,h:s})=>b(e,s,t));const pc=Array.from({length:2},(e,t)=>[[2.33,-1.68],[4.18,-6.94],[3.9,-11.73],[2.8,-17.98],[2.97,4.26]].map(([s,i])=>b(s*(t?-1:1),1.291,i))).flat(),{sin:qi,cos:In}=Math,Ff=10130046,c1=4608091,gl=4536647,l1=1779768,Rf=16233022,ks=15645554,ss=12682292,En=1266275,Vf=2718584,pe=2570310,yl=1054240,Bf=6631717,is=10114350,jf=16769696;function $f(e,t,s,i){const o=i?14:9;for(const{x:n,z:r,h:a,s:c,j:l,k:h}of Is){const u=a-.66;for(const p of[0,1,2]){const m=p===0?1.91:p===2?u:2.034+(u-2)*(.31+.093*qi(h)),y=p===1?En:pe;e.rod(y,[n,m-.092,r],[n,m+.122,r],.641,o,.648,!0);for(const g of[m-.093,m+.122])e.rod(ss,[n,g,r],[n,g+.045,r],.669,o,.671,!0);for(let g=0;g<8;g++){const v=g*H/8,x=[n+.652*qi(v),m+.024,r+.652*In(v)];e.box(g%2===1?ks:is,x,[.076,.144,.07],0,[0,v,0])}if(p===1)for(const g of[-.103,.116]){const v=[n+c*.59,1.81,r+g];e.rod(is,v,[n+c*.59,u,r+g],.068,6,.068,!0)}}for(const p of[-1,1]){const m=n+.722*p;e.rod(pe,[m,1.355,r],[m,a-.32,r],.078,6,.07,!0);const y=.619*p;e.rod(is,[n-.284*c,1.477,r+y],[n-.284*c,a-.493,r+y],.044,6,.033,!0)}const d=Math.floor((u-2.305)/.221);for(let p=0;p<d;p++){const m=2.163+.221*p;h===5&&p>8||h===1&&p>=27&&p<=30||e.box(p%5?is:ks,[n-.669*c,m,r+.084],[.062,.026,p%5?.124:.281])}for(let p=0;p<(h===4?4:5);p++){const m=p*H/5,y=(g,v)=>[n+g*qi(m),a+v,r+g*In(m)];e.path(is,[y(.823,-.364),y(.931,-.142),y(.854,.142),y(.616,.27)],.046,6,4),e.rod(ks,y(.887,-.289),y(.948,-.287),.067,6)}for(const p of[-1,1]){e.box(pe,[n,.624,r+p*1.116],[1.685,.374,.049],.024);for(let y=-5;y<=5;y++){const g=y%3?Vf:ss;e.box(g,[n+y*.132,.624,r+p*1.157],[.058,.344,.084])}const m=n-c*1.12;e.box(is,[m,.702,r+.768*p],[.14,1.04,.073],.017),e.box(ks,[m,.712,r+.772*p],[.154,.871,.027])}e.box(yl,[n-c*1.11,.669,r],[.075,.448,1.24],.017);for(let p=-3;p<=3;p++){const m=.661+.051*p;e.box(p===2?ks:c1,[n-c*1.176,m,r],[.055,.03,1.12],0,[0,0,-c*.11])}const f=n-c*1.331;e.rod(ks,[f,2.269,r],[f,2.299,r],.329,o,.328),e.rod(ss,[f,2.379,r],[f,2.414,r],.363,o,.365,!0);for(const p of[-1,1])e.path(is,[[n-c*.811,1.234,r+p*.474],[n-c*.872,1.397,r+p*.471],[n-c*1.302,1.738,r+p*.375],[f,1.879,r]],.042,6);if(e.rod(pe,[f,.218,r],[f,2.116,r],.071,7),e.rod(ss,[f,1.56,r],[f,1.811,r],.13,o,.086),l>0){const p=Is.find(g=>g.s===c&&g.j===l-1),m=[p.x,1.04,p.z-.82],y=[n,1.04,r+.83];e.path(En,[m,[p.x+c*.49,.593,p.z-1.33],[(p.x+n)*.5+c*1.297,.096,(r+p.z)*.5],[n+c*.466,.674,r+1.39],y],.115,10,6);for(const g of[-1,1])e.path(g===1?is:ss,[[m[0]+g*.29,m[1],m[2]],[p.x+c*.48+g*.27,.45,p.z-1.42],[(p.x+n)*.5+c*1.31+g*.184,.087,(r+p.z)*.5],[n+c*.453+g*.27,.481,r+1.497],[n+g*.29,y[1],y[2]]],.036,10,5)}}for(const{x:n,z:r}of pc){for(let a=0;a<6;a++){const c=a*H/6,l=(h,u)=>[n+qi(c)*h,u,r+In(c)*h];e.rod(ss,l(.167,1.16),l(.212,1.494),.014,5),e.rod(pe,l(.139,.348),l(.119,.993),.024,4,.015),e.rod(pe,l(.182,1.484),l(.079,1.653),.018,5),a%2===0&&e.rod(ks,l(.192,1.325),l(.196,1.362),.028,5)}for(const[a,c]of[[1.167,.204],[1.479,.229],[.377,.179],[.714,.169],[.903,.149]])e.rod(a<.5?En:ks,[n,a,r],[n,a+.019,r],c,o)}for(const n of F0){const r=F0[n.i+1];if(!r||[2,5,6,9].includes(n.i))continue;const a=(c,l,h)=>{const u=n.a+(r.a-n.a)*c;return[l*qi(u),h,.88+l*In(u)]};for(const c of[.273,.554,.635]){const l=c<.4?11.58:11.27;e.rod(c<.6?pe:ss,a(0,l,c),a(1,l,c),c<.4?.099:.043,7)}for(let c=0;c<7;c++){const l=.16+.113*c;e.box(c%2?Bf:is,a(l,11.265,.674),[.276,.083,.624],.014,[0,n.a+l*.225,0]);for(const h of[11.047,11.453])e.rod(ss,a(l,h,.704),a(l,h,.727),.025,6)}n.i!==8&&(e.rod(pe,a(.12,11.633,.592),a(.12,11.633,1.07),.05,6),e.rod(pe,a(.88,11.633,.592),a(.88,11.633,1.07),.05,6),e.box(l1,a(.5,11.58,.969),[2.096,.243,.067],.029,[0,n.a+.1125,0]),e.box(is,a(.5,11.54,1.057),[2.19,.069,.081],.019,[0,n.a+.1125,0]))}for(const n of[-1,1]){for(const[r,a]of[-2.38,-7.19,-11.99,-16.79].entries()){const c=10.19*n,l=r===2&&n<0?.93:.28;t.box(l1,[c,.119,a],[1.821,.37,1.86],.054),t.box(n===1?gl:c1,[c,3.32+l*.5,a],[1.448,l,1.51],.057),t.box(Ff,[c,1.835,a],[1.51,.136,1.602],.033),e.box(ss,[c,1.902,a],[1.532,.047,1.613],.011);for(const h of[-1,1])e.rod(pe,[c-.724*n,.23,a+.694*h],[c-.724*n,3.157,a+.694*h],.081,6),e.rod(ss,[c-.724*n,.285,a+.694*h],[c-.724*n,.903,a+.694*h],.126,8,.116);for(let h=-2;h<=2;h++)e.box(h%2?l1:En,[c-n*.739,.888,a+.196*h],[.047,.914,.103]);e.box(pe,[c-.753*n,2.318,a],[.05,.796,1.018],.024);for(let h=-2;h<=2;h++)e.box(h===0?is:ss,[c-.797*n,2.36,a+.155*h],[.058,.403-.058*Math.abs(h),.066]);if(r>0&&(n===1||r===2)){for(let u=-4;u<=4;u++){const d=.242*u;t.box(u%2===0?c1:gl,[c,2.77+1.475*In(d),a+2.408+2.402*qi(d)],[1.012,.61,.423],.052,[n*d*.69,0,0])}const h=a+2.405;e.rod(ks,[c,3.655,h],[c,4.217,h],.071,7),e.rod(pe,[c,3.773,h],[c,3.926,h],.303,o,.097),e.rod(pe,[c,3.289,h],[c,3.391,h],.074,7,.215),e.rod(ks,[c,3.337,h],[c,3.356,h],.106,8)}}for(let r=0;r<3;r++){if(n<0&&r===0)continue;const a=n*9.623,c=(l,h=0)=>[a-.181*n*qi(Math.PI*l),3.18-.847*4*l*(1-l)+h,-2.38-4.805*(l+r)];e.path(yl,[c(0),c(.33),c(.66),c(1)],.029,10,5);for(let l=0;l<7;l++){const h=(l+1)/8;e.rod(pe,c(h,.023),c(h,-.108),.041,6,.063);const u=(13*r+7*l+(n+1)*3)%5>0;(u?s:e).ball(u?l%2?jf:Rf:En,c(h,-.147),[.062,.086,.062],6)}}}}const h1=4148314,Lo=1777713,If=7699586,vl=4799056,os=15047500,da=9651763,Dn=2715764,Ws=12740405,d1=1853011,xl=16766077,bl=16748600,Ef=4561054,{sin:Df,cos:Lf}=Math;function wl(e){const t=new It({vertexColors:!0,side:tt,metalness:e?.53:.21,roughness:e?.39:.66});return t.customProgramCacheKey=()=>"sluice-"+Number(e),t.onBeforeCompile=s=>{s.uniforms.metalSalt={value:ji()},s.vertexShader=`varying vec3 fitting;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fitting=position;`),s.fragmentShader=`varying vec3 fitting; uniform sampler2D metalSalt;
`+s.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 wall=vec2(fitting.x+fitting.z*.726,fitting.y+fitting.z*.134);
     vec4 oxide=texture2D(metalSalt,wall*vec2(.57,.13));
     vec4 glass=texture2D(metalSalt,wall*.51+fitting.xz*.435);
     vec4 pock=texture2D(metalSalt,wall*1.98+fitting.xz*.96);
     float seam=(.22+oxide.g*.78)*smoothstep(.52,.97,pock.r);
     float wear=smoothstep(.4,.81,.61*oxide.r+.39*glass.r);
     float pit=1.-smoothstep(.04,.158,pock.g);
     diffuseColor.rgb*=.37+.65*glass.a+.41*pock.r+.34*oxide.r;
     `+(e?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.16,.116),.68*wear);
       diffuseColor.rgb+=seam*vec3(.114,.054,.027);`:`diffuseColor.rgb+=seam*vec3(.09,.071,.069);
       diffuseColor.rgb*=.81+.41*wear;`)+`
     diffuseColor.rgb*=1.-.57*pit;
     float near=1./(1.+.17*abs(fitting.y-1.23)*abs(fitting.y-1.23));
     float bank=1.-smoothstep(4.,10.,abs(fitting.x));
     vec3 wash=mix(vec3(.018,.043,.12),vec3(.037,.27,.38),bank);
     wash+=vec3(.82,.28,.056)*near;
     totalEmissiveRadiance+=diffuseColor.rgb*wash*(.14+.83*smoothstep(.0,.436,fitting.y));
   `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+.26*(glass.r-.5)+.27*pit,.18,.9);
   `)},t}function Wf(e,t){const s={value:0},i={value:new Float32Array(8)},o={value:0},n=new wh(.514,.514,1,t===0?12:22,1,!0),r=new Z({uniforms:{tick:s,tune:i,rain:o,patina:{value:ji()}},fog:!0,vertexShader:`
     uniform float tune[8];
     varying float energy,stem;
     varying vec2 v;
     varying vec3 sight,dir;
     #include <fog_pars_vertex>
     void main(){
       v=uv;
       stem=float(gl_InstanceID);
       energy=tune[gl_InstanceID];
       vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
       dir=normalMatrix*normal;
       sight=-mvPosition.xyz;
       gl_Position=projectionMatrix*mvPosition;
       #include <fog_vertex>
     }
   `,fragmentShader:`
     varying float energy,stem;
     varying vec2 v;
     varying vec3 sight,dir;
     uniform float tick,rain;
     uniform sampler2D patina;
     #include <fog_pars_fragment>
     void main(){
       vec4 t=texture2D(patina,vec2(2.*v.x,v.y*3.1+stem));
       vec4 q=texture2D(patina,vec2(v.x+.091*t.a,v.y-.035*tick));
       float edge=pow(max(0.,1.-dot(normalize(dir),normalize(sight))),2.);
       float panel=abs(fract(v.x*9.)-.5);
       float rib=smoothstep(.443,.499,panel);
       float shine=exp(-abs(panel-.248)*19.);
       float head=.092+.042*sin(.58*tick+stem*.28)+.29*rain+.71*energy;
       float line=v.y-head-.044*(q.r-.51)-.01*sin(v.x*12.56+tick*1.17);
       float stripe=.24+.56*t.r+.31*q.r;
       float bubble=1.-smoothstep(.0,.027,abs(fract(.7*q.a+v.y-.16*tick)-.36));
       vec3 c=vec3(.016,.05,.085)*stripe;
       vec3 hue=mix(vec3(.017,.319,.431),vec3(1.9,.648,.115),energy);
       c+=hue*stripe*(.14+.48*shine+.37*rain+.23*edge);
       c+=vec3(.146,.348,.49)*edge;
       c+=hue*(1.-smoothstep(-.03,.03,line))*(.48+.49*stripe);
       c+=vec3(2.,.86,.23)*(exp(-abs(line)*56.)+.67*bubble*(energy+rain*.46));
       c=mix(c,vec3(.089,.061,.05),rib*.88);
       c+=hue*energy*(.55+.84*shine);
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
       #include <fog_fragment>
     }
   `});Object.assign(r.uniforms,tc.clone(ec.fog));const a=new vs(n,r,Is.length);a.name="The eight rain stops";const c=new Gt;for(const{x:l,z:h,h:u,k:d}of Is)a.setMatrixAt(d,c.makeScale(1,u-2.21,1).setPosition(l,(u+1.37)*.5,h));return e.add(a),(l,h,u)=>{s.value=h,i.value=l.ring,o.value=u}}function Uf(e){return new Et({vertexColors:!0,side:tt,color:new J(e,e,e)})}function qf(e){const t=new ot;t.name="Quay Three  /  spillway";const s=new st,i=new st,o=new st,n=[8,12,16][e];for(const{x:d,z:f,h:p,s:m,j:y}of Is){for(let g=0;g<4;g++){const v=2.47-.163*g;s.box(g===3?vl:h1,[d,.025+.366*g,f],[v,.401,v],.052,[0,(g-2)*.021,0])}s.box(Lo,[d,.7,f],[1.58,1.67,1.53],.105);for(const[g,v,x]of[[.149,2.42,Lo],[.937,2.207,Ws],[1.315,2.041,os]])i.box(x,[d,g,f],[v,.056,v],.018);for(const[g,v,x,w,M]of[[1.34,.18,1.047,.87,da],[1.5,.183,.869,.654,Dn],[1.68,.173,.687,.64,os],[p-.65,.183,.683,.726,Ws],[p-.492,.237,.71,.901,Dn],[p-.287,.084,.932,.925,os],[p-.211,.181,.86,.637,Lo],[p,.144,.731,.673,Ws]])i.rod(M,[d,g,f],[d,g+v,f],x,n,w);o.rod(bl,[d,p-.178,f],[d,p-.06,f],.672,n,.68,!0),i.rod(Lo,[d,p+.101,f],[d,p+.133,f],.591,n),i.rod(Ws,[d+m*.727,.232,f],[d+m*.727,2.751,f],.467,n,.373),i.rod(d1,[d+m*.727,2.34,f],[d+m*.727,p*.78,f],.362,n,.244),i.rod(os,[d+m*.727,p*.75,f],[d+m*.727,p*.78+.2,f],.334,n,.278);for(const g of[-1,1]){const v=g*.57;i.rod(da,[d,1.46,f+v],[d,p-.35,f+v],.07,7),i.rod(os,[d-m*.365,1.46,f+.393*g],[d-m*.365,p-.37,f+.393*g],.029,6)}i.path(Ws,[[d+m*.746,p*.69,f],[d+m*.933,p-.61,f],[d+m*.736,p+.614,f],[d+m*.17,p+.943,f],[d,p+.864,f]],.079,n),i.rod(os,[d,p+.569,f],[d,p+1.37,f],.055,7,.025),o.ball(xl,[d,p+.535,f],[.148,.196,.148],8);for(const g of[-1,1]){const v=g*.384;i.path(Dn,[[d,1.519,f+v],[d-m*.63,1.565,f+v],[d-m*1.137,1.923,f+v*.76],[d-m*1.316,2.221,f+v*.24]],.117,7,6)}if(i.rod(Ws,[d-m*1.331,2.08,f],[d-m*1.331,2.39,f],.211,9,.34),o.rod(Ef,[d-m*1.331,2.34,f],[d-m*1.331,2.398,f],.313,9),y>0){const g=Is.find(x=>x.s===m&&x.j===y-1),v=[(d+g.x)*.5+m*.47,Math.min(p,g.h)*.67,(f+g.z)*.5];i.path(da,[[d+m*.705,p*.77,f],v,[g.x+m*.705,g.h*.77,g.z]],.071,n),i.path(Ws,[[d+m*.714,p*.74,f],[v[0],v[1]-.394,v[2]],[g.x+m*.73,g.h*.74,g.z]],.033,n)}}for(const d of[-1,1]){let f=0;for(const[p,m]of[-2.38,-7.19,-11.99,-16.79].entries()){const y=d*10.19;if(s.box(h1,[y,1.49,m],[1.46,3.63,1.523],.113),s.box(Lo,[y,3.116,m],[1.758,.21,1.882],.053),s.box(If,[y,2.777,m],[1.541,.163,1.58],.028),i.box(os,[y,3.279,m],[1.857,.061,1.801],.013),p>0&&(d===1||p===2)){for(const g of[3.98,4.22]){const v=[];for(let x=0;x<=10;x++){const w=x*H/20;v.push([y,2.77+(g-2.77)*Df(w),m+(f-m)*.5*(1-Lf(w))])}i.path(g<4?d1:os,v,g<4?.218:.067,n)}o.ball(xl,[y,3.639,(m+f)*.5],[.152,.285,.15])}f=m}}for(const{i:d,x:f,z:p,a:m}of F0){if(d===6)continue;const y=d%3===1?1.615:.68;s.box(d%2?h1:vl,[f,y*.5-.05,p],[.682,y+.116,.685],.066,[0,m,0]),i.box(Dn,[f,y,p],[.763,.075,.74],.018,[0,m,0]),y>1&&(i.rod(os,[f,y,p],[f,y+.282,p],.225,8,.153),o.ball(bl,[f,y+.299,p],[.153,.171,.153]))}for(const{x:d,z:f}of pc){i.rod(d1,[d,.006,f],[d,.16,f],.301,n,.209),i.rod(Ws,[d,.121,f],[d,1.196,f],.161,n,.116),i.rod(Lo,[d,.309,f],[d,.995,f],.179,n,.129);for(const p of[.589,.634,.694,1.035])i.rod(p===.694?os:da,[d,p,f],[d,p+.034,f],.173,n);i.rod(Dn,[d,1.127,f],[d,1.18,f],.241,n),o.rod(16755781,[d,1.172,f],[d,1.494,f],.149,n,.187),i.rod(Ws,[d,1.487,f],[d,1.669,f],.256,n,.071),i.ball(os,[d,1.691,f],[.051,.084,.051])}const r=i.finish(t,"Siphons and copper mouths",wl(!0)),a=s.finish(t,"Weirs  /  cream datum",wl(!1));r.castShadow=r.receiveShadow=a.castShadow=a.receiveShadow=!0;const c=Uf(2.84);o.finish(t,"The high-water lamps",c);const l=Wf(t,e);let h;function u(){const d=new ot,f=new st,p=new st,m=new st;return $f(f,p,m,e),f.finish(d,"Seats, landing lamps and tide marks",r.material),p.finish(d,"Empty market stalls",a.material),m.finish(d,"Market bulbs",c),t.add(d),d}return{root:t,play(d,f,p,m){!h&&m<78&&(h=u()),h&&(h.visible=m<84),l(d,f,p),c.color.setRGB(2.84+.39*p,2.27+.68*p,2.07+1.25*p)}}}const Of=`
varying vec3 p;
#include <fog_pars_vertex>
void main(){
  p=position;
  vec4 mvPosition=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`,Nf=`
uniform float tick,rising;
uniform vec3 eye;
uniform sampler2D quarry;
uniform sampler2D glassImage;
uniform float glassWeight;
uniform mat4 glassProjection;
uniform vec2 lightPos[5];
uniform vec2 bank[4];
uniform float key[8];
varying vec3 p;
#include <fog_pars_fragment>

float stroke(float value,float w){
  float aa=clamp(fwidth(value)*.58,.0001,.124);
  return 1.-smoothstep(w-aa,w+aa,abs(value));
}
float one(float x){return abs(fract(x+.5)-.5);}
float noise(vec2 id){return fract(sin(dot(id,vec2(13.738,43.621)))*4327.736);}
void main(){
  vec2 xy=p.xz, side=vec2(abs(p.x),p.z);
  vec2 v=xy+vec2(0.,.09);
  float d=length(v), a=atan(v.x,v.y);
  vec3 view=normalize(eye-p);
  vec4 t=texture2D(quarry,xy*.182),b=texture2D(quarry,xy*.78),u=texture2D(quarry,xy*2.93);
  float flake=.26*t.r+.41*b.a+.33*u.r;
  float thin=.4*t.b+.6*b.g;
  vec2 grain=vec2(t.r+b.r+.5*u.g-1.25,t.a+b.g+.5*u.r-1.25);
  float shard=(1.-smoothstep(.016,.062,b.b))*smoothstep(.24,.81,t.r);
  vec2 blocks=xy*vec2(.83,1.84)+.014*grain;
  blocks.x+=.5*floor(blocks.y);
  vec2 cell=abs(fract(blocks)-.5);
  float gap=min((.5-cell.x)/.83,(.5-cell.y)/1.84);
  float tile=noise(floor(blocks));
  float grit=1.-stroke(gap,.013+.002*u.r);
  float shift=clamp(.68*flake+.4*t.r+.22*tile,.0,1.);
  vec3 c=mix(vec3(.015,.021,.043),vec3(.103,.126,.167),shift);
  c*=.29+.63*grit+.06*tile;
  c+=vec3(.014,.015,.018)*stroke(gap-.019,.004)*flake;
  // A river of blue glass runs through the old cart track.
  float width=3.92-.034*(xy.y+8.7)*(xy.y+8.7);
  float channel=max(side.x-max(.66,width),abs(xy.y+10.83)-8.43);
  float run=channel+.027*grain.x;
  float blue=1.-smoothstep(-.016,.017,run+.05);
  float ripple=1.-smoothstep(-.15,.13,run);
  float wind=tick*.71;
  float wet=clamp(rising*(1.-smoothstep(.0,5.4,channel))+.27*blue,0.,1.);
  float water=.5+.5*sin(xy.y*7.85+wind+b.r*4.4+sin(xy.x*2.66+t.a*2.44+wind));
  c=mix(c,mix(vec3(.004,.015,.025),vec3(.013,.077,.084),flake),blue);
  c+=vec3(.0,.043,.049)*blue*water*wet;
  float gold=stroke(run,.027)+stroke(run-.143,.015)+stroke(run-.272,.049);
  float fillet=stroke(abs(run-.21)-.037,.006);
  float white=stroke(run-.44,.072)*smoothstep(.114,.12,one(xy.y*.8));
  // The maker's dial, the evening star and one tick for each of the
  // eighty seconds. Broken inlays catch reflected light to different depths.
  float scale=stroke(d-1.486,.068)+stroke(d-1.986,.044)+stroke(d-2.309,.026);
  scale+=stroke(d-2.377,.008)+stroke(d-1.373,.011);
  scale+=stroke(d-3.331,.026)+stroke(d-3.412,.014);
  float face=one(a*1.2732395)*.785398;
  float inlay=smoothstep(.49,.56,d)*(1.-smoothstep(1.206,1.231,d*1.07+face*1.18));
  float sweep=stroke(one(a*12.732395)*.154,.012)*stroke(d-1.683,.107);
  sweep+=stroke(one(a*2.546479)*.73,.037)*stroke(d-1.724,.156);
  float emblem=stroke(d*1.07+face*1.18-1.2,.023)*smoothstep(.5,.67,d);
  emblem+=stroke(d-.653,.034)+stroke(d-.744,.011);
  float field=1.-smoothstep(2.357,2.411,d);
  c=mix(c,mix(vec3(.028,.066,.071),vec3(.105,.07,.032),inlay),field*.82);
  c*=.41+.77*flake;
  gold=clamp(gold*(1.-field)+scale+sweep+emblem+fillet,0.,1.);
  vec3 brass=mix(vec3(.097,.069,.044),vec3(.468,.233,.056),shift);
  c=mix(c,brass,gold*(1.-shard));
  c=mix(c,vec3(.324,.279,.204),.61*white*(1.-field));
  c*=1.-.61*shard;
  // Local spill. Keep the lamp stamp under each bollard and the deep
  // shadow under the cabinet even on Low, which uses an analytic glint.
  vec3 glow=vec3(.0);
  vec3 high=vec3(.0);
  float dom=.0;
  for(int i=0;i<5;i++){
     vec2 diff=side-lightPos[i];
     float x=dot(diff,diff);
     glow+=vec3(.61,.296,.058)/(1.+1.94*x);
     dom+=exp(-3.6*x);
     vec2 point=mix(xy,eye.xz,-1.31/max(eye.y,.01));
     point.x=abs(point.x);
     vec2 da=lightPos[i]-point;
     high+=vec3(2.63,1.14,.34)/(1.+5.4*dot(da,da));
  }
  for(int i=0;i<4;i++){
    vec2 diff=side-bank[i];
    float dc=length(diff);
    float hit=p.x<0.?key[i]:key[7-i];
    float phase=sin(3.416*dc-tick*5.1+flake*4.37);
    glow+=mix(vec3(.012,.133,.161),vec3(.61,.161,.025),hit)/(1.+.109*dc*dc);
    dom+=exp(-.36*dc*dc);
    glow+=vec3(.18,.33,.23)*hit*exp(-.226*dc)*(phase*.49+.5);
  }
  dom+=.99*exp(-2.71*d*d);
  glow+=vec3(.3,.136,.034)/(1.+2.68*d*d);
  c+=glow*(.09+.22*flake+.66*gold);
  c*=1.-.83*clamp(dom,.0,1.);
  vec3 mirror=vec3(.016,.038,.086)+.04*high;
  float incidence=clamp(view.y,.0,1.);
  float fresnel=pow(1.-incidence,3.);
  float glaze=clamp(.082+.47*fresnel+.16*blue+.41*wet,.04,.801);
  if(glassWeight>0.){
    vec4 coord=glassProjection*vec4(p,1.);
    vec2 uv=coord.xy/coord.w*.5+.5;
    vec2 flow=texture2D(quarry,xy*vec2(.34,.65)+vec2(.003,-.009)*tick).rg-.5;
    float rippling=water*wet+.03*t.r;
    vec2 off=(1.04-.64*wet)*vec2(.025,.042)*grain+flow*vec2(.015,.077)*rippling;
    float path=length(eye-p);
    float spread=(.28+.54*flake-.21*wet)*log2(1.+.27*path);
    vec2 keep=smoothstep(vec2(0.),vec2(.044),min(uv,1.-uv));
    vec3 born=textureLod(glassImage,uv+off,spread).rgb;
    mirror=mix(mirror,born*vec3(.66,.821,.912),glassWeight*keep.x*keep.y);
  }
  c=mix(c,mirror,glaze*(.73+.21*flake+.12*gold));
  c+=ripple*vec3(.004,.07,.13)*(.71+.32*water)*rising;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Qf(e,t,s){const i=b(),o={value:0},n={value:0},r={value:new Float32Array(8)},a=new Z({fog:!0,uniforms:{...tc.clone(ec.fog),tick:o,rising:n,eye:{value:i},key:r,quarry:{value:ji()},lightPos:{value:pc.slice(0,5).map(d=>new ze(d.x,d.z))},bank:{value:Is.slice(0,4).map(d=>new ze(-d.x,d.z))}},vertexShader:Of,fragmentShader:Nf}),c=new Za;c.moveTo(-11.54,-1.2),c.lineTo(-11.54,17.46),c.lineTo(-10.11,18.83),c.lineTo(-6.37,18.83),c.lineTo(-4.25,21.1),c.lineTo(4.25,21.1),c.lineTo(6.37,18.83),c.lineTo(10.11,18.83),c.lineTo(11.54,17.46),c.lineTo(11.54,-1.2),c.absarc(0,-1.2,11.54,0,-Math.PI,!0),c.closePath();const l=new vh(c,39);l.rotateX(-Math.PI/2);const h=new O(l,a);h.position.y=.011,h.name="Blue glass at the dry lock",e.add(h);const u=k2(h,t,Cd);return Object.assign(a.uniforms,u.uniforms),{draw:t>0?u.draw:void 0,polish(d,f,p,m){Ha(d,s,i),o.value=f,n.value=p,r.value=m.ring}}}const Hh=`
const float tau=6.2831853;
uniform vec4 spring[8]; // abscissa of spout, depth, zenith, onset
uniform float beat[8];
uniform float waterAge, passage, flood;
uniform float calm;
float wet(vec4 source){
  return smoothstep(.0,7.81,waterAge-source.w);
}
vec3 arc(vec4 source, float u){
   float hand=sign(source.x);
   float w=u*1.5707963;
   float rib=source.y*-.41;
   float top=sin(w);
   float ease=top*top;
   vec3 at;
   at.x=source.x*cos(w);
   at.x+=hand*sin(w*2.)*sin(w)*(1.33+sin(.62*rib)*.58);
   at.y=2.389+source.z*top;
   at.z=source.y+(-6.96+source.y*.62-source.y)*ease;
   at.z+=.533*sin(w*2.)*sin(w*2.)*sin(1.48*rib+.67*hand);
   // Swell travels along the channel and narrows towards the outlet.
   float wave=passage*1.83-9.94*u+rib;
   at.x+=.27*sin(wave)*sin(w*2.);
   at.y+=.113*cos(wave+.42)*top;
   at.z+=.195*sin(wave+1.7)*top;
   return at;
}
`,Gh=`
varying vec3 looking,normalV;
varying vec4 veil;
`,Xf=Hh+Gh+`
void main(){
   int i=gl_InstanceID%8;
   int jet=gl_InstanceID/8;
   vec4 source=spring[i];
   float size=wet(source);
   float u=uv.y, rank=float(i);
   float length=clamp(size*1.039+beat[i]*.104-.027*float(jet)*(1.-size),.001,1.);
   float reach=u*length;
   float a=uv.x*tau;
   float twist=14.*reach-2.07*passage+1.1*rank;
   vec3 centre=arc(source,reach);
   vec3 dir=normalize(arc(source,reach+.001)-centre);
   vec3 axis=normalize(cross(dir,vec3(.0,.0,1.)));
   vec3 right=cross(axis,dir);
   float swell=smoothstep(.0,.09,size+.19*beat[i]);
   float width=(.112+.011*size+.021*beat[i])*swell;
   width*=(1.+.096*sin(twist*3.+a*2.)+.064*sin(4.*twist-a*3.));
   float spread=sin(1.57*reach);
   width*=1.-.43*spread;
   float depth=width*(1.17+1.58*size*spread);
   if (jet!=0){
      float t=twist*.641+float(jet)*2.094;
      float d=(.174+.29*spread)*sin(3.14159*reach)*swell;
      centre+=(axis*cos(t)+right*sin(t))*(d+.086*swell);
      width*=.307;
      depth*=.356;
   }
   float v=sin(a+twist*.141);
   vec3 normal=axis*cos(a+twist*.141)+right*v;
   vec3 pt=centre+axis*width*cos(a+twist*.141)+right*depth*v;
   vec4 view=modelViewMatrix*vec4(pt,1.);
   looking=-view.xyz;
   normalV=normalMatrix*normal;
   float foam=1.-smoothstep(22.3,25.3,waterAge-.64*reach-.096*float(i));
   float fade=swell*(1.-smoothstep(.841,1.,u)*(1.-smoothstep(.89,1.,length)));
   veil=vec4(uv.x+twist*.022,reach,foam*fade,rank+float(jet)*.135);
   gl_Position=projectionMatrix*view;
}
`,Yf=Gh+`
uniform sampler2D ripple;
uniform float passage,flood;
void main(){
   float u=veil.y, rank=veil.w;
   vec2 uv=vec2(veil.x+.027*sin(22.*u+rank*2.13-6.*passage),u*1.92-passage*.73+rank*.327);
   vec4 a=texture2D(ripple,uv*vec2(1.,1.47));
   vec4 b=texture2D(ripple,(uv+vec2(a.r,a.a)*.118)*vec2(4.,3.16));
   vec3 n=normalize(normalV+(a.rgb-.48)*.22+(b.rgb-.51)*.131);
   vec3 eye=normalize(looking);
   float rim=pow(max(0.,1.-abs(dot(eye,n))),2.67);
   float curls=1.-smoothstep(.042,.14,b.b*.51+a.b*.36);
   float arc=abs(fract(veil.x*4.+.517*a.r)-.5)*2.;
   float glint=smoothstep(.931,.999,arc);
   float silver=smoothstep(.515,.791,(a.r+b.g)*.5+.187*rim);
   vec3 reflected=reflect(-eye,n);
   float bright=pow(max(0.,dot(reflected,normalize(vec3(.19,.71,.9)))),12.);
   float warm=smoothstep(.736,.976,a.a+.307*b.g);
   vec3 c=mix(vec3(.006,.093,.174),vec3(.017,.47,.61),a.g);
   c+=vec3(.11,.69,.81)*(glint*.76+rim*.76+silver*silver*.57);
   c+=vec3(.461,.74,.94)*(curls*.67+2.14*bright);
   c+=vec3(1.54,.75,.15)*warm*(.19+.88*rim+.24*glint);
   float alpha=veil.z*(.101+.227*rim+.113*silver+.236*glint+.241*curls+.23*bright);
   gl_FragColor=vec4(c,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
}
`;function Hf(e,t){const s=new Z({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:tt,uniforms:t,vertexShader:Xf,fragmentShader:Yf}),i=new js(1,1,[5,8,11][e],[38,70,108][e]),o=new ii;o.setIndex(i.index),o.setAttribute("position",i.getAttribute("position")),o.setAttribute("uv",i.getAttribute("uv")),o.instanceCount=e?32:16;const n=new O(o,s);return n.frustumCulled=!1,n.renderOrder=19,n.name="Water between the stops",n}const Gf=Hh+`
attribute vec4 grain;
attribute vec4 day;
varying vec4 tint;
varying vec2 place;
uniform float viewport;
void main(){
  vec3 p;
  float delay=grain.x, rate=grain.y;
  int i=int(grain.w);
  vec4 source=spring[i];
  float seed=grain.z;
  float phase=day.x;
  float bead=day.y;
  float scatter=day.z;
  float code=day.w;
  float wing=sign(source.x);
  vec3 blue=vec3(.249,.86,.987);
  vec3 orange=vec3(1.,.55,.124);
  vec3 hue=mix(blue,orange,smoothstep(.66,.76,seed));
  float show=.0;
  float streak=0.;
  float diameter=.019+.052*pow(bead,4.);
  float tailStart=26.91+.62*seed+phase*2.03;
  float home=max(.0,waterAge-tailStart);
  if(code<.25){
    // A fine spray escaping the pressure vessels.
    float amount=smoothstep(.0,6.74,waterAge-source.w);
    float breath=beat[i];
    float u=fract(phase+passage*(.184+rate*.126));
    float at=clamp(amount+breath*.153,.02,1.)*u;
    p=arc(source,at);
    float drift=sin(1.570796*at);
    float radius=(.147+1.27*drift)*(.24+1.06*scatter*scatter);
    float angle=delay*tau+at*8.-passage*.91;
    p+=radius*vec3(cos(angle),sin(angle)*.78,(seed-.5)*2.);
    show=smoothstep(.0,.08,amount+.37*breath)*smoothstep(.0,.093,u)*(1.-smoothstep(.814,1.,u)*.54);
    hue=mix(hue,orange,.39*breath);
  }else if(code<.53){
    // The lockbed empties upward. Look through the little gaps in the
    // curtains and the planets are still there.
    float t=fract(phase+passage*(.118+.084*rate));
    float depth=delay*15.4;
    float radius=.638+2.82*sin(delay*3.14);
    float height=smoothstep(.6,14.8,waterAge-depth*.223);
    float rise=t*(2.4+10.1*height);
    float spiral=rise*.51+phase*4.6;
    float breadth=sin(t*3.14159);
    p.z=-2.94-depth+.68*sin(spiral)*breadth;
    p.x=wing*(.82*radius+.861*scatter+1.303*breadth+.24*cos(spiral));
    p.y=.02+rise;
    show=smoothstep(.06,.84,waterAge-.83*seed-.198*depth)*(.49+.51*height);
    show*=smoothstep(.0,.036,t)*(1.-smoothstep(.75,1.,t));
    streak=(.74+.52*rate)*(.5+.49*flood)*calm;
    hue=mix(hue,blue,.27);
  }else if(code<.72){
    // First delicate wakes at eye level and the last drops over the keys.
    float at=fract(phase+passage*(.28+.21*rate));
    float breath=beat[i];
    float near=smoothstep(.22,3.71,waterAge-delay*2.96);
    float angle=seed*tau;
    p=vec3(cos(angle),.0,sin(angle))*(.824+3.1*delay);
    p.z-=1.24;
    float blend=max(.72*near,breath);
    p.y=.04+(1.76+2.33*rate)*at*blend;
    p.x+=.21*sin(passage*.86+delay*9.72)*at;
    show=(.493*near+.517*breath)*smoothstep(.0,.163,at)*(1.-smoothstep(.61,1.,at));
    diameter*=.53;
    hue=mix(hue,vec3(1.05,.72,.33),.524);
  }else{
    // A river suspended in the sky, with a current through the crest.
    float t=fract(phase+passage*(.04+.031*rate));
    float d=2.*t-1.;
    float side=sin(6.283*t+1.1*passage+seed);
    float width=(.22+1.72*scatter*scatter);
    float shape=cos(tau*3.*t+seed*2.+passage*.67);
    float flow=smoothstep(10.63,18.79,waterAge-1.016*delay);
    p=vec3(d*10.433,11.781+side*.39+width*shape-2.34*d*d,-10.56+2.31*sin(4.79*t)+width*1.28*sin(8.31*t+delay*tau));
    p.y-=.91*(1.-flow);
    show=flow*smoothstep(.01,.19,t)*(1.-smoothstep(.79,1.,t));
    diameter*=1.48;
    hue=mix(hue,vec3(1.,.83,.53),.251);
  }
  // Gravity resumes in little fronts across the surface. Preserve each
  // drop's location at the pause, then let it accelerate and hit the floor.
  float drop=2.747*home*home;
  float hit=p.y-drop;
  p.y=max(.017,hit);
  p.x+=home*.146;
  float collision=1.-smoothstep(.0,.33,abs(hit));
  diameter*=1.+.94*collision;
  show*=smoothstep(-.21,.018,hit);
  streak+=min(10.6,4.56*home);
  float signal=.564+.436*pow(sin(phase*84.+passage*1.17)*.5+.5,5.);
  vec4 view=modelViewMatrix*vec4(p,1.);
  float distance=-view.z;
  float width=max(diameter,1.44*distance/max(1.,projectionMatrix[1][1]*viewport));
  float energy=signal*show*smoothstep(.55,1.91,distance);
  float w=width*(1.+.21*scatter);
  vec2 offset=position.xy*w;
  vec2 up=mat3(modelViewMatrix)[1].xy;
  offset+=up*dot(offset,up)*streak*(1.-collision);
  vec3 last=mix(hue,vec3(.96,.62,.144),.46*collision);
  tint=vec4(last*(1.1+1.57*bead),energy);
  place=position.xy;
  view.xy+=offset;
  gl_Position=projectionMatrix*view;
}
`,Zf=`
varying vec4 tint;
varying vec2 place;
void main(){
   float d2=dot(place,place);
   float shine=.86*(1.-smoothstep(.022,.221,d2))+.173*exp(-3.9*d2)+.041*exp(-1.6*d2);
   gl_FragColor=vec4(tint.rgb,tint.a*shine);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
}
`;function Kf(e,t){const s=[3360,8064,13280][e],i=new js(3.2,3.2),o=new ii,n=new I0(31501),r=new Float32Array(s*4),a=new Float32Array(s*4);for(let u=0;u<s;u++)r.set([n.unit(),n.unit(),n.unit(),u%8],u*4),a.set([n.unit(),n.unit(),n.unit(),n.unit()],u*4);o.setIndex(i.index),o.setAttribute("position",i.getAttribute("position")),o.setAttribute("day",new ke(a,4)),o.setAttribute("grain",new ke(r,4)),o.instanceCount=s;const c=new Z({transparent:!0,depthWrite:!1,blending:ue,uniforms:t,vertexShader:Gf,fragmentShader:Zf}),l=new O(o,c);l.frustumCulled=!1,l.renderOrder=21,l.name="Every droplet remembers";const h=new ze;return l.onBeforeRender=u=>{const d=u.getRenderTarget();t.viewport.value=d?d.height:u.getDrawingBufferSize(h).y},l}function Jf(e){const t=new ot;t.name="When the river ran overhead";const i={spring:{value:Is.map(({x:n,z:r,s:a,j:c},l)=>new gs(n-1.331*a,r,[11.74,10.41,9.808,10.367][c],[6.32,4.64,2.83,.31,1.19,3.68,5.63,7.07][l]))},beat:{value:new Float32Array(8)},waterAge:{value:-1},passage:{value:0},flood:{value:0},calm:{value:1},ripple:{value:ji()},viewport:{value:540}};t.add(Hf(e,i),Kf(e,i));const{smoothstep:o}=L;return{root:t,play(n,r){const a=n.rain;if(t.visible=a>=0||n.ring.some(u=>u>.015),!t.visible)return;i.beat.value=n.ring,i.waterAge.value=a;const c=o(a,8,17);i.flood.value=c*(1-o(a,24.5,32));const l=Math.min(2,Math.max(0,a-22.55)),h=a<0?n.age:Math.min(22.55,a)+l-l*l*.25;i.passage.value=h*(r?.37:1),i.calm.value=(1-o(a,22.55,24.55))*(r?.42:1)}}}const{sin:tp,cos:ep}=Math,{smoothstep:Ml}=L;function E1(e,t){const s=L.clamp((e-19.14)/5.9,-1.08,1.08);return t.set(9.67*s,11.42-2.83*s*s+.122*tp(3*s),-11.66+1.06*ep(4*s+.15))}function sp(e){const t=Th(e),s=b(),i={fade:{value:0},frost:{value:ji()}},o=new Set;t.group.traverse(a=>{if(!(a instanceof O))return;const c=a.material;if(o.has(c)||(o.add(c),c instanceof Et&&c.transparent))return;const l=c instanceof u2;l&&(c.emissive.set(996161),c.shininess=69),c.customProgramCacheKey=()=>l?"quay-body":"quay-spark",c.onBeforeCompile=h=>{Object.assign(h.uniforms,i),h.vertexShader=`varying vec3 wet;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wet=position;`),h.fragmentShader=`varying vec3 wet; uniform sampler2D frost; uniform float fade;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
         vec2 st=wet.xy+.389*wet.z;
         vec4 fleck=texture2D(frost,st*1.41);
         vec4 droplet=texture2D(frost,st*4.58);
         float bound=.58*fleck.r+.32*droplet.a+.1*droplet.r;
         float mask=bound+fade-1.;
         if(mask<.0)discard;
         float frostLine=1.-smoothstep(.016,.077,mask);
         vec3 rime=vec3(.42,2.,2.76)*frostLine;
         `+(l?`
           float rim=pow(1.-abs(dot(geometryViewDir,normal)),1.76);
           outgoingLight=mix(outgoingLight*vec3(.81,1.12,1.36),vec3(.051,.209,.28),.21);
           outgoingLight+=vec3(.173,.712,.89)*rim*(.51+.52*fleck.b);
           outgoingLight+=vec3(.236,.509,.533)*smoothstep(.68,.89,droplet.a);
         `:`
           outgoingLight*=vec3(1.15,.87,.73);
         `)+`
         outgoingLight+=rime;
         #include <opaque_fragment>
      `)}}),t.group.name="Ferry 03  /  upstream",t.group.scale.setScalar(.781),t.group.visible=!1;const n={time:0,age:0,reduced:!1,lights:1,eye:s},r=b();return{root:t.group,play(a,c,l){if(t.group.visible=l>=12.98&&l<25.31,!t.group.visible)return;const h=l-12.98;Ha(a.camera.position,c,s),i.fade.value=Ml(h,0,2.63)*(1-Ml(h,9.94,12.24));const u=E1(l,t.group.position),d=E1(l+.02,r).sub(u);t.group.rotation.set(0,-Math.atan2(d.z,d.x),Math.atan2(d.y,Math.hypot(d.z,d.x)),"YXZ"),n.age=h*.866+1.438,n.time=a.time,n.reduced=!!a.reduced,t.update(n)}}}function ip(e,t){const s=new Float32Array(t.length*16),i=new Gt,o=new K,n=b(0,1,0),r=b(),a=b();t.forEach(({center:l,size:h,yaw:u},d)=>{a.fromArray(l).applyQuaternion(Ga).add(n0),o.setFromAxisAngle(n,u??0).premultiply(Ga),i.compose(a,o,r.fromArray(h)).toArray(s,d*16)});const c=new sc(1,1,1).toNonIndexed();e.outcrops.push({kind:"ledge",geometry:c,matrices:s})}function op(e,t,s){const i=new ot;i.name="The dry lock",i.position.copy(n0),i.quaternion.copy(Ga),e.group.add(i),i.visible=!1,ip(e,_i);let o,n,r,a,c,l;const h=new De(16766363,1.07,3.27),u=new De(9433852,1.56,6.1);h.position.set(-.214,1.349,.01),u.position.set(1,.8,1.02),i.add(h,u);const d=b();function f(m,y){const g=d.subVectors(m.camera.position,e.center).distanceTo(n0),v=g*ac(m.camera);i.visible=v<300&&!Sh(d,n0,26,123);const x=g<14;if(h.visible=u.visible=x,!i.visible)return;const w=y.rain,M=L.smoothstep(w,0,18)*(1-L.smoothstep(w,25,34));o||(o=qf(t),i.add(o.root),s(o.root)),o.play(y,m.time,M,v),n??=Qf(i,t,e.center),n.polish(m.camera.position,m.time,M,y),!r&&g<37&&(r=Jf(t),i.add(r.root)),r&&r.play(y,!!m.reduced),!a&&m.flags.ferry&&g<27&&w>=1&&(a=sp(t),i.add(a.root)),a&&a.play(m,e.center,m.flags.ferry?w:-1),!c&&g<46&&(c=yf(t),i.add(c.group),s(c.group)),c&&(c.group.visible=g<53,c.group.visible&&c.play(y,m.time)),!l&&g<9&&(l=_f(t),i.add(l.root),s(l.root)),l&&(l.root.visible=y.seated>0,l.root.visible&&l.pose(y.depth,L.smoothstep(y.seated,.13,.98),m.time,!!m.reduced))}function p(m,y,g){i.visible&&n?.draw?.(m,y,g)}return{root:i,update:f,draw:p}}function kn(e){return 1.4*Math.sin(-e*.34)}function R0(e,t){const s=Math.max(0,-t),i=Math.min(1,(e-kn(t))**2*.68);return Math.min(1,(Math.abs(e)+s)/2)*(.12*i+.052*Math.sin(e*2.7-t*.72)*Math.cos(t*1.3+e*.25)+.14*Math.sin(e*.82+s*.51+1.7)+.16*Math.sin(e*.32+s*.66-.73)+Math.min(1,s*.18)*(.62*Math.sin(e*.36+s*.2)+.15))-.039*Math.max(0,s-8.5)**2}function np(){return{uNoise:{value:ei()},time:{value:0},sun:{value:1},arch:{value:0}}}const ap=`
${$i}
uniform float time,sun,arch;
varying vec3 ray;
float starfield(vec2 p){
  vec2 u=floor(p);
  vec4 t=textureLod(uNoise,(u+.5)/256.,0.);
  float s=smoothstep(.956,1.,t.b);
  vec2 q=(fract(p)-.2-.6*t.rg)/(.029+.036*s+.43*length(fwidth(p)));
  return s*s*exp(-dot(q,q))*(.76+.24*sin(t.a*58.+1.1*time));
}
vec3 clouds(vec3 r,vec3 c){
  // Thin long streamers across the plain, above the sun. The contours
  // keep moving as the portal turns away from its observer.
  vec2 uv=r.xz/max(.08,.05+r.y);
  vec2 cell=uv*vec2(.8,1.8)+vec2(.018*time,8.3);
  float t=fbm(cell+fbm(cell*1.04));
  float body=smoothstep(.485,.77,t)*smoothstep(.03,.38,r.y);
  vec3 edge=mix(vec3(.02,.13,.20),vec3(1.57,.49,.19),sun);
  vec3 above=mix(vec3(.005,.024,.086),vec3(.32,.061,.18),sun);
  return mix(c,mix(edge,above,smoothstep(.49,.78,t)),.74*body);
}
vec3 eclipse(vec3 r,vec3 c,float sunDistance){
  // The still-unbroken far hemisphere of Pelagos catches the last sun.
  vec3 axis=normalize(vec3(-.34,.37,-1.));
  vec3 t=normalize(cross(axis,vec3(0.,1.,0.)));
  vec3 b=cross(t,axis);
  vec2 p=vec2(dot(r,t),dot(r,b))/.148;
  float d=length(p);
  if(dot(r,axis)<0.) return c;
  float aa=max(.001,fwidth(d));
  vec3 glint=mix(vec3(.28,.72,.89),vec3(1.16,.63,.49),sun);
  vec3 light=normalize(vec3(.72,-.39,.53));
  float wax=dot(normalize(p+.0001),normalize(light.xy));
  vec3 m=vec3(p,-sqrt(max(0.,1.-d*d)));
  float l=dot(m,light);
  vec2 uv=vec2(p.x*.9-p.y*.38,p.y+.34*p.x);
  float bands=fbm(uv*vec2(4.,28.)+2.8*fbm(5.*uv));
  vec3 dark=mix(vec3(.011,.018,.042),vec3(.20,.038,.109),sun);
  vec3 planet=mix(dark,mix(.42,1.,bands)*glint,smoothstep(-.318,.61,l));
  c=mix(planet,c,smoothstep(1.-aa,1.+aa,d));
  c+=glint*exp(-abs(d-1.)*21.)*(.056+.45*max(0.,wax));
  vec2 ring=vec2(uv.x,4.9*uv.y);
  float k=length(ring);
  float dust=(.53+.3*n(vec2(k*70.,38.))+.22*sin(k*49.))*
    (1.-smoothstep(1.47-aa,1.51+aa,k))*smoothstep(1.16-aa,1.23+aa,k);
  dust*=1.-.75*smoothstep(.002,.012,.023-abs(k-1.412));
  dust*=smoothstep(0.,.03,1.-d)*step(uv.y,0.)+smoothstep(1.-aa,1.+aa,d);
  c=mix(c,glint,.79*dust);
  return mix(c,mix(vec3(.013,.028,.059),vec3(.98,.39,.25),sun),.21*sun*exp(-sunDistance*.4));
}

void main(){
  vec3 r=normalize(ray);
  float h=max(0.,r.y);
  float lon=atan(r.x,-r.z);
  vec3 axis=normalize(vec3(.42,.23,-1.));
  float d=length(r-axis);
  vec3 near=mix(vec3(.18,.43,.47),vec3(1.48,.41,.141),sun);
  vec3 low=mix(vec3(.025,.11,.17),vec3(.59,.094,.19),sun);
  vec3 high=mix(vec3(.002,.006,.024),vec3(.035,.053,.154),sun);
  vec3 color=mix(near,low,smoothstep(-.045,.38,h));
  color=mix(color,high,smoothstep(.15,.68,h));
  vec2 field=vec2(lon,asin(clamp(h,0.,1.)));
  float stars=starfield(field*86.)+.78*starfield(field*32.+2.82);
  vec3 north=vec3(.035,.39,.31);
  float band=.368+.135*sin(2.7*lon+.061*time)+.048*sin(7.1*lon-.045*time)
    +.029*n(vec2(1.,11.*lon+.1*time));
  float veil=(.4+.6*fbm(vec2(lon*43.+time*.082,h*2.1)));
  float fold=exp(-abs(h-band)*7.9)*smoothstep(band-.052,band+.015,h);
  color+=(1.-sun)*(stars*vec3(1.51,1.86,2.5)+north*fold*veil);
  color=eclipse(r,color,d);
  float corona=.0015/(.00088+d*d);
  vec3 fire=mix(vec3(.43,1.27,1.5),vec3(3.9,1.42,.34),sun);
  color+=fire*(.54*corona+.61*sun*exp(-d*4.3));
  color=clouds(r,color);
  float disc=1.-smoothstep(.031,.032+1.4*fwidth(d),d);
  color+=fire*disc*1.82;

  // Serrated layers far behind the actual three-dimensional ridge.
  float spread=.043+.042*abs(sin(lon*3.+.12));
  for(int j=0;j<4;j++){
    float i=float(j);
    float x=lon+arch*.051;
    float a=7.4*x+5.4*i;
    float horizon=.002-i*.038+spread*sin(2.1*x+1.5*i)+.078*abs(sin(a))
      +.097*n(vec2(x*14.51+5.*i,3.*i))+.016*n(vec2(105.*x,7.*i));
    horizon+=.007*n(vec2(339.*x+5.*i,19.*i));
    float delta=horizon-r.y;
    vec3 base=mix(vec3(.033,.063,.132),vec3(.485,.081,.146),sun);
    vec3 rock=mix(base,mix(vec3(.003,.028,.058),vec3(.058,.018,.071),sun),i*.309);
    vec3 rim=near*exp(-max(0.,delta)*30.)*max(.09,.47-.111*i);
    vec3 haze=fire*exp(-3.6*d)*mix(.024,.266,sun)*(1.-.18*i);
    float stars=pow(n(vec2(x*236.+1.57*i,r.y*228.)),16.);
    vec3 village=stars*step(.005,delta)*mix(vec3(1.92,.51,.068),vec3(.15,.05,.005),sun);
    float limit=max(.001,fwidth(delta)*.63);
    color=mix(color,rock+rim+haze+village,smoothstep(-limit,limit,delta));
  }
  gl_FragColor=vec4(color,1.);
}`;function rp(e){const t=new Ao(90,32,15),s=new O(t,new Z({uniforms:e,side:oc,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
      }
    `,fragmentShader:ap}));return s.renderOrder=200,s.frustumCulled=!1,s.name="The open steppe",s}function cp(e,t){const s=t===0?184:274,i=new js(58,26,s,Math.floor(s*.65));i.rotateX(-Math.PI/2),i.translate(0,0,-13);const o=i.attributes.position;for(let r=0;r<o.count;r++)o.setY(r,R0(o.getX(r),o.getZ(r)));i.computeVertexNormals();const n=new O(i,new Z({uniforms:e,vertexShader:`
      varying vec3 nrm;
      varying vec3 point;
      void main(){
        nrm=normal;
        point=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }
    `,fragmentShader:`
      ${$i}
      uniform float sun,time;
      varying vec3 nrm;
      varying vec3 point;
      void main(){
        vec2 p=point.xz;
        vec3 normal=normalize(nrm);
        float soil=fbm(p*2.6+8.);
        float ruts=fbm(p*vec2(13.4,4.7)+soil*3.48);
        float grit=n(p*74.1);
        float q=abs(p.x+1.4*sin(.34*p.y));
        float edge=.36+.08*sin(-.83*p.y)+.05*grit;
        float lane=1.-smoothstep(edge+.2*soil-.135,edge+.16+soil*.29,q);
        float glow=smoothstep(-.26,.43,dot(normal,normalize(vec3(.42,.23,-1.))));
        vec3 road=mix(vec3(.017,.052,.072),vec3(.39,.125,.043),sun);
        vec3 bank=mix(vec3(.002,.008,.021),vec3(.046,.014,.011),sun);
        vec3 base=mix(bank,road,lane)*(.25+soil*.79+.25*grit+.39*ruts)*(.53+.76*glow);
        float slick=smoothstep(.54,.73,soil)*smoothstep(.17,.84,glow);
        vec3 hue=mix(vec3(.04,.21,.34),vec3(.91,.343,.039),sun);
        float lean=length((p-vec2(1.4,-8.8))*vec2(1.,.52));
        float grounding=smoothstep(.58,1.63,lean);
        float stripes=.5+.5*sin(5.*p.x+.83*p.y+soil*5.8+time*.39);
        base+=lane*hue*(.27*slick+.078*stripes)*(1.-smoothstep(.23,.42,q));
        base=mix(.4*base,base,grounding);
        vec2 pair=p-vec2(.806,-6.13);
        float shadow=1.-smoothstep(.081,.33,length(pair*vec2(1.,1.23)));
        pair-=vec2(.805,.1);
        shadow+=1.-smoothstep(.17,.44,length(pair*vec2(1.,1.13)));
        base*=1.-.69*shadow*sun;
        base*=1.-.41*smoothstep(.62,.81,ruts);
        gl_FragColor=vec4(base,1.);
      }`}));return n.name="The bell maker’s footpath",n}function Vr(e){return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function ar(e,t){const s=Math.abs(e-kn(t))-(.381-.015*t+.052*Math.sin(t*1.45));return Math.min(s,Math.hypot(e-1.4,t+8.8)-1.015)}function Zh(e,t,s,i){if(e<-.12||e>1.62||t>-1.77||t<-6.54)return i;const o=L.smoothstep,n=o(e,-.12,.406)*(1-o(e,1.12,1.62))*o(-t,1.77,2.64)*(1-o(-t,5.86,6.54)),r=Math.max(.21,1.253+.097*t-s);return i-Math.max(0,i-r)*n}function rr(e,t){return .5+.27*Math.sin(1.5*e-.61*t+1.8*Math.cos(.4*t))+.153*Math.cos(3.08*e+2.67*t)+.075*Math.sin(5.93*e-1.22*t)}function mc(){const e=[],t=[],s=[],i=[],o=(l,h,u,d,f,p,m,y)=>{e.push(l,h,u),s.push(d,f,p,m),y&&t.push(...y)},n=(l,h,u)=>{const d=e.length/3;for(let f=0;f<=l;f++)for(let p=0;p<=h;p++){if(u(f/l,p/h),f===l||p===h)continue;const m=d+f*(h+1)+p,y=m+h+1;i.push(m,y,y+1,m,y+1,m+1)}};function r(l){l.setAttribute("position",new it(e,3)),l.setAttribute("trace",new it(s,4)),t.length&&l.setAttribute("normal",new it(t,3)),l.setIndex(i)}function a(){const l=new Ct;return r(l),l}function c(l){const h=new ii;r(h);const u=new f2(new Float32Array(l),12);return h.setAttribute("roots",new r0(u,4,0)),h.setAttribute("bud",new r0(u,4,4)),h.setAttribute("way",new r0(u,4,8)),h.instanceCount=l.length/12,h.boundingSphere=new Es(new Mt(0,0,-9),25),h}return{patch:n,point:o,scatter:c,press:a}}const Kh=`
  attribute vec4 roots,bud,way,trace;
  uniform float seconds,daylight,drift;
  vec2 field(vec2 p,float phase){
    float breeze=sin(.79*p.x+.41*p.y-1.59*seconds);
    float gust=sin(.457*p.x-.134*p.y-1.13*seconds+1.68);
    float ripple=sin(2.71*p.x+.94*p.y-3.87*seconds+phase*.64);
    return drift*vec2(.061*breeze+.044*gust+.023*ripple,.031*gust+.017*ripple);
  }
  vec3 mist(vec3 dye,vec3 p){
    float bank=smoothstep(3.,20.,-p.z);
    vec3 sky=mix(vec3(.041,.094,.162),vec3(.91,.39,.234),daylight);
    return mix(dye,sky,bank*.363);
  }
`,eo=Math.PI*2;function lp(e,t){const s=mc(),{patch:i,point:o}=s,n=t===0,r=t===2,a=[0,0,1];if(r)i(e?9:6,e?3:2,(l,h)=>{const u=Math.cos(l*eo),d=Math.sin(l*eo),f=.047+.746*(1-(1-h)**2)+.141*h**3;o(u*f,h*(1.16+.114*Math.sin(22*l)),d*f,0,l,h,6,[u,-.44,d])});else{const l=n?e+1:e?1:0,h=l+2,u=[3,4,6,7][l];for(let d=0;d<6;d++)i(h,u,(f,p)=>{const m=2*f-1,y=Math.sin(d*42.63),g=d*eo/6+m*(.616-.139*p**5)+.109*p*p+.048*y,v=Math.cos(g),x=Math.sin(g),w=.036+.734*(1-(1-p)**2.8)+.293*p**5-.114*m*m*p+.064*(d%2)*p,M=p*(1.255+.103*y)-.193*m*m*Math.sqrt(p)+.041*p*Math.sin(13*f+d),k=1.79*(1-p)**1.8+1.46*p**4-.103*m*m,C=g+m*p*.42;o(v*w,M,x*w,0,f,p,d,[Math.cos(C),-.887*k,Math.sin(C)])});if(i(n?15:6,n?2:1,(d,f)=>{const p=Math.cos(d*eo),m=Math.sin(d*eo),y=.391*Math.sqrt(f);o(p*y,.914-.231*f,m*y,3,p*Math.sqrt(f),m*Math.sqrt(f),d,[p*f,1,m*f])}),n||e===2)for(let d=0;d<6;d++){const f=d*eo/6+.12,p=Math.cos(f),m=Math.sin(f),y=1.099+.071*Math.sin(d*1.91);i(1,1,(g,v)=>{const x=.235+.182*v,w=.018*(2*g-1);o(p*x-m*w,.741+(y-.74)*v,m*x+p*w,1,g,v,d,a)}),i(n&&e?2:1,2,(g,v)=>{const x=.42+.067*(1-Math.abs(v*2-1))*Math.cos(Math.PI*(g-.5)),w=(2*g-1)*(.056-.041*Math.abs(v*2-1));o(p*x-m*w,y+.161*(v-.5),m*x+p*w,2,g,v,d,a)})}}i(1,n?13:e?9:r?3:6,(l,h)=>o(2*l-1,h,0,4,l,h,0,a));const c=n?5:r?0:2;for(let l=0;l<c;l++){const h=(l+.75)/c;i(n&&e?2:1,n?e?11:7:2,(u,d)=>{const f=d*(1.392-.392*d);o(2*u-1,f,l*2.396,5,u,f,h*.396+.012,a)})}return s}const hp=`
 ${Kh}
 varying vec4 design;
 varying vec3 surface;
 varying vec3 look;
 varying vec4 pigment;
 varying vec4 veil;
 vec3 stalk(vec3 rise,vec3 neck,vec3 stem,float u){
   float a=1.-u;
   return rise*(3.*u*a*a)+neck*(3.*u*u*a)+stem*(u*u*u);
 }
 void main(){
   float h=roots.w,radius=bud.z,phase=way.z;
   vec2 breeze=field(roots.xz,phase);
   float yaw=bud.x+.58*breeze.y;
   float nod=bud.y-.11*(1.-daylight)+.921*(breeze.x*sin(yaw)+breeze.y*cos(yaw))+
     .043*sin(phase+seconds*3.37+roots.x*1.83)*drift;
   vec3 side=vec3(cos(yaw),0.,-sin(yaw));
   vec3 axis=vec3(sin(yaw)*sin(nod),cos(nod),cos(yaw)*sin(nod));
   vec3 back=cross(side,axis);
   vec3 rise=vec3(.13*way.x,h*.5,.13*way.y);
   vec2 shift=way.xy+breeze*h*h;
   vec3 stem=vec3(shift.x,h-dot(shift,shift)*.223,shift.y);
   vec3 neck=stem-1.56*radius*axis;
   vec3 p;
   surface=normal;
   float kind=trace.x;
   float tint=fract(phase*.821);
   float height=1.;
   if(kind<3.5){
     float roll=phase+.356*breeze.x;
     mat3 basis=mat3(side*cos(roll)+back*sin(roll),axis,back*cos(roll)-side*sin(roll));
     vec3 local=position;
     float opening=smoothstep(1.,2.94,nod);
     local.y*=.819+.347*opening;
     local.xz*=1.153-.411*opening;
     p=stem+radius*basis*local;
     surface=basis*normal;
   }else if(kind<4.5){
     float u=position.y;
     vec3 tangent=3.*(rise*(1.-u)*(1.-u)+2.*(neck-rise)*(1.-u)*u+(stem-neck)*u*u);
     vec3 across=normalize(vec3(tangent.y,-tangent.x,.001));
     float width=(.009+.035*radius+.008*smoothstep(3.,13.,-roots.z))*(1.27-.621*u+.441*smoothstep(.86,1.,u));
     p=stalk(rise,neck,stem,u)+across*width*position.x;
     height=u;
   }else{
     float u=position.x,v=position.y,t=trace.w;
     float a=position.z+phase;
     vec3 dir=vec3(cos(a),0.,sin(a));
     vec3 wing=vec3(-dir.z,0.,dir.x);
     float k=.214+.231*(1.-t);
     float along=(.439*v+.505*v*v)*(1.-.499*t);
     float lengthwise=sin(1.863*v)*(.818+.101*dir.z)+v*.018;
     float curve=sin(v*3.14159)*(.83+.171*cos(v*2.143));
     p=stalk(rise,neck,stem,t);
     p+=h*k*(dir*along+vec3(0.,lengthwise-.21*v*v,0.)+wing*u*.079*curve);
     p.y-=.011*abs(u)*curve;
     p.y+=.066*sin(phase+3.7*position.z)*v+.028*breeze.y*v*v;
     p.xz+=breeze*v*v*.47*h;
     surface=vec3(dir.x,.633,dir.z);
     height=t+.319*v;
   }
   p+=roots.xyz;
   p.z=min(p.z,-.051);
   vec3 eye=cameraPosition-p;
   look=eye;
   design=trace;
   float warmth=smoothstep(.27,1.26,h)*(.47+.53*way.w);
   pigment=vec4(bud.w,tint,warmth,height);
   veil=vec4(mist(vec3(0.),p),(.5+.5*sin(roots.x*.948+roots.z*.428-seconds*1.38+phase*.19))*drift);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`,dp=`
 varying vec4 design;
 varying vec3 surface;
 varying vec3 look;
 varying vec4 pigment;
 varying vec4 veil;
 uniform float daylight;
 void main(){
   float kind=design.x,u=design.y,v=design.z,index=design.w;
   float hue=pigment.x,seed=pigment.y,sun=pigment.z,t=pigment.w;
   vec3 axis=normalize(surface);
   vec3 view=normalize(look);
   vec3 from=normalize(vec3(.42,.23,-1.));
   float side=dot(axis,from);
   vec3 day,night;
   if(kind<.5){
     float j=abs(2.*u-1.);
     float rim=smoothstep(.839,1.,v);
     float lip=smoothstep(.951,1.,v);
     float fold=.64+.36*smoothstep(.018,.234,1.-j);
     // Light passes between the ribs. Fine purple checks follow the
     // swelling corolla, fading out as they approach the pixel grid.
     float ribs=.5+.5*cos(u*29.+1.41*sin(4.3*v+index)+.49*sin(26.*v));
     float tissue=.5+.5*cos(u*91.+1.74*sin(6.3*v+index));
     float detail=1.-smoothstep(.026,.187,fwidth(u)+fwidth(v));
     float checks=sin(17.*u+.96*v)*sin(23.*v+1.52*u);
     float spot=smoothstep(.41,.677,checks)*(1.-smoothstep(.46,.89,v))*detail;
     float channel=abs(sin(u*18.847+1.82*sin(3.8*v+index)*(.7-v)));
     float vein=(1.-smoothstep(.042,.149,channel))*detail;
     float density=(.208+.792*smoothstep(.136,.901,v))*fold;
     density*=1.+detail*(.16*ribs+.09*tissue-.61*spot);
     float scatter=.456+.499*abs(side)+.161*side+.269*max(0.,axis.y);
     float velvet=1.-smoothstep(.061,.36,abs(dot(view,axis)));
     float tip=rim*.201+.518*lip+.103*velvet;
     vec3 rose=mix(vec3(.596,.032,.057),vec3(1.27,.16,.046),smoothstep(.05,.73,hue));
     rose=mix(rose,vec3(1.381,.487,.122),smoothstep(.776,1.,hue));
     vec3 copper=mix(vec3(.088,.009,.028),rose,density);
     day=copper*(.44+1.136*sun)*scatter;
     day+=vec3(1.18,.574,.126)*tip*(.41+sun*.789);
     day+=vec3(.119,.024,.023)*velvet;
     day*=.31+.69*smoothstep(.159,.938,v);
     day+=vec3(.134,.017,.022)*density;
     day+=vec3(.127,.069,.038)*vein*(.272+.728*v);
     day+=vec3(.53,.19,.05)*(lip+.049*veil.a)*sun;
     day*=1.-.38*spot;
     night=mix(vec3(.037,.028,.091),vec3(.382,.086,.124),density*(.31+.69*seed));
     night+=vec3(.413,.528,.417)*(tip*.629+.089*density);
     night+=vec3(.016,.071,.127)*max(0.,axis.y);
     night=mix(night,night*vec3(.49,1.04,1.44),smoothstep(.24,.887,hue));
     night*=.68+.321*density;
     night+=vec3(.692,.37,.127)*(lip+vein*.176+.232*rim)*(.36+veil.a);
     night+=vec3(.089,.418,.31)*smoothstep(.79,.942,veil.a)*density;
     night*=1.-.51*spot;
   }else if(kind<2.5){
     float grain=step(1.5,kind);
     day=mix(vec3(.324,.085,.019),vec3(1.816,.781,.136),grain);
     day*=.643+sun*.553+.37*v;
     night=mix(vec3(.153,.068,.134),vec3(1.286,.692,.297),grain);
   }else if(kind<3.5){
     float d=length(design.yz);
     float theta=atan(design.z,design.y+.0001);
     float h=theta+4.8*d;
     float dents=cos(h*11.);
     float ring=1.-smoothstep(.026,.117,abs(d-.62-.034*sin(theta*7.)));
     float pupil=1.-smoothstep(.039,.187,d);
     float pollen=smoothstep(.236,.857,d)*(.127+.069*dents);
     pollen+=.854*ring*smoothstep(.021,.629,cos(theta*16.));
     pollen+=.341*(1.-smoothstep(.013,.039,abs(d-.387)))*smoothstep(.1,.91,cos(h*11.));
     day=vec3(.017,.012,.035)+vec3(.715,.205,.046)*pollen;
     day+=vec3(.027,.069,.139)*pupil;
     day+=vec3(.05,.011,.009)*(1.-d);
     night=vec3(.013,.018,.047)+vec3(.511,.798,.559)*pollen+vec3(.167,.426,.37)*pupil;
   }else{
     float line=smoothstep(.731,.99,abs(u*2.-1.));
     float root=smoothstep(.021,.524,t);
     float flare=(.1+.9*root)*(.146+.854*sun)*(.27+.73*t*t);
     if(kind<4.5) {
       day=mix(vec3(.007,.016,.038),vec3(.062,.086,.066),root);
       day+=vec3(.67,.31,.082)*(.151+.756*line)*flare;
     }else{
       float spoke=1.-smoothstep(.03,.17,abs(u*2.-1.));
       float sheen=.19+.526*abs(side)+.093*cos(u*11.);
       day=mix(vec3(.006,.017,.044),vec3(.036,.113,.094),root*sheen);
       day+=vec3(.871,.526,.114)*flare*sheen*(line*.53+.232*spoke+.297*v);
     }
     night=day*vec3(.046,.341,.678)+vec3(.004,.009,.02);
   }
   gl_FragColor=vec4(mix(night,day,daylight)+veil.rgb,1.);
 }
`;function up(e,t,s,i){const o=Vr(4377),n=new Z({uniforms:i,side:tt,vertexShader:hp,fragmentShader:dp,toneMapped:!1}),r=[[],[],[]];function a(c,l,h,u,d,f,p,m,y,g){const v=.25+.75*rr(l,h),x=s(l,h)-.046,w=l+d+.73*y*Math.sin(p)*Math.sin(m),M=Math.max(.318,Zh(w,h+f,x,u));r[c].push(l,x,h,M,p,m,y,g,d,f,o()*eo,v)}a(0,-.91,-.47,1.287,.037,-.014,.817,1.716,.159,.273),a(0,-.628,-1.14,1.059,.02,.032,-.793,2.035,.134,.941),a(0,-1.413,-.772,1.191,.092,-.076,1.283,2.53,.141,.172),a(0,1.248,-.641,1.307,-.149,-.082,-.068,1.313,.143,.696),a(0,1.598,-.327,.946,-.119,-.063,-1.08,2.34,.128,.255),a(0,1.861,-1.618,1.37,.022,.042,-1.265,1.894,.141,.63),a(0,-.124,-2.42,1.164,-.041,-.032,-.36,2.038,.143,.085);for(let c=0;c<3;c++){const l=r[c],h=[68,155,t===2?445:318][c],u=c===0;for(let f=0;f<7e3&&l.length<12*h;f++){const p=.26+(c===0?4.4:c===1?9.7:17.73)*o(),m=(o()*2-1)*Math.min(6.94+.82*p,u?2.98+.235*p:c===1?5.7+.319*p:30),y=-p,g=ar(m,y);if(g<.198||p<.811&&Math.abs(m)<1.71)continue;const v=Math.hypot(m*1.118,p);if(v<[0,4.44,10][c]||v>[4.44,10,29][c])continue;const x=rr(m,y);if(o()>.22+.78*x)continue;const w=m>kn(y)?-1:1,M=L.smoothstep(g,.156,.991),k=(.081+o()*.07)*(c===2?1.044:1),C=(.086+.19*o())*(o()<.44?1:-1),_=(o()-.612)*.317,A=o()<.241?1.045+.675*o():1.737+.961*o(),V=(o()-.5)*(A>1.72?4.26:1.64)+w*.4,F=(.55+.621*o()+.241*x)*(.63+.37*M);let j=!0;for(let T=0;T<l.length;T+=12){const S=m+C-l[T]-l[T+8],z=y+_-l[T+2]-l[T+9];if(S*S+z*z<(k+l[T+6]+.063)**2){j=!1;break}}j&&a(c,m,y,F,C,_,V,A,k,o())}for(let f=0;f<l.length;f+=12)l[f+6]*=.674+.326*L.smoothstep(l[f+3],.33,.67);const d=new O(lp(t,c).scatter(l),n);d.name=["Hollow · bells at the sill","Hollow · climbing the steppe","Hollow · far bells"][c],e.add(d)}}function fp(){const e=document.createElement("canvas");e.width=e.height=768;const t=e.getContext("2d"),s=Vr(707),i=(n,r,a)=>"rgb("+Math.round(n)+","+Math.round(r)+","+Math.round(a)+")";t.lineCap="round";for(let n=0;n<3;n++)for(let r=0;r<4;r++){t.save(),t.translate(r*192,n*256),t.beginPath(),t.rect(3,4,186,248),t.clip();const a=31*s()-15;for(let l=0;l<(n===1?18:26);l++){const h=96+(s()-.5)*86,u=h+a+(s()-.5)*94,d=(n===1?94:19)+s()*(n===1?135:186),f=(s()-.5)*46,p=1.89+s()*(n===0?6:3),m=.5+.5*s(),y=s()*83+n*74,g=t.createLinearGradient(h,253,h,d);g.addColorStop(0,i(13,y*.67,0)),g.addColorStop(.67,i(147*m,y,3)),g.addColorStop(1,i(244*m,y,27)),t.fillStyle=g,t.beginPath(),t.moveTo(h-p*.51,254);const v=(u+h)*.5+f,x=(d+253)*.5;t.quadraticCurveTo(v-p*.74,x-39,u,d),t.quadraticCurveTo(v+p*.74,x-39,h+p*.51,254),t.closePath(),t.fill(),t.strokeStyle=i(125*m,y,12),t.lineWidth=1.07,t.beginPath(),t.moveTo(h+p*.37,210),t.quadraticCurveTo(v+p*.41,x-41,u,d),t.stroke()}const c=n===0?2:n===1?8:4;for(let l=0;l<c;l++){t.save(),t.translate(96+(s()-.5)*85,252),t.rotate((s()-.5)*.54+a*.003);const h=113+s()*91,u=n===0?95:175+71*s(),d=148+97*s(),f=t.createLinearGradient(0,0,0,-h);f.addColorStop(0,i(12,u*.7,0)),f.addColorStop(1,i(d,u,31)),t.fillStyle=f,t.fillRect(-1.32,-h,2.64,h),t.translate(0,-h);for(let p=0;p<6;p++){const m=p%2?1:-1;t.fillStyle=i(d,u,p%3===1?139:63),t.beginPath(),t.ellipse(m*1.41,0,1.95,4.73,m*.49,0,Math.PI*2),t.fill(),t.strokeStyle=i(d,u,41),t.lineWidth=.93,t.beginPath(),t.moveTo(0,1),t.lineTo(7*m,-16),t.stroke(),t.translate(0,-4)}t.restore()}t.restore()}return new ys(e)}function pp(e,t){const s=mc(),{point:i,patch:o}=s;if(t===0&&o(1,e?4:3,(n,r)=>i(n-.5,r,0,0,n,r,0)),t===1){o(1,e?13:8,(r,a)=>i(r-.5,a,0,1,r,a,0));for(const r of[-1,1])o(1,3,(a,c)=>i(a-.5,c,r,2,a,c,0));const n=e?9:6;for(let r=0;r<n;r++){const a=r%2?1:-1,c=.792+.179*r/n;o(1,2,(l,h)=>i(l-.5,h,a,3,l,h,c)),(e||r%2===0)&&o(1,1,(l,h)=>i(l-.5,h,a,4,l,h,c))}}if(t===2)for(let n=0;n<5;n++)o(1,e?6:4,(r,a)=>i(r-.5,a,n,5,r,a,n/5));return s}const kl=`
 ${Kh}
 varying vec4 grass;
 varying vec4 soil;
 varying vec2 blade;
 vec3 bend(vec3 tip,float t){
   return vec3(tip.x*t*t,tip.y*t*(1.-.057*t*t),tip.z*t*t);
 }
 void main(){
   float kind=trace.x,u=position.x,t=position.y,signum=position.z;
   float h=roots.w,phase=way.z;
   vec2 wave=field(roots.xz,phase);
   vec3 tip=vec3(wave.x+way.x,1.,wave.y+way.y);
   float a=bud.x;
   vec3 dir=vec3(cos(a),0.,sin(a));
   vec3 p;
   float warmth=bud.w;
   float mature=bud.y;
   float glint=0.;
   float height=t;
   if(kind<.5){
      tip.z=wave.y+.091*cos(phase);
      p=dir*bud.z*u+h*bend(tip,t);
      p.y+=u*way.y*(1.-.84*t);
      float cell=floor(bud.y);
      vec2 uv=vec2(.019+.962*(u+.5),.017+.966*t);
      blade=(vec2(mod(cell,4.),2.-floor(cell/4.))+uv)/vec2(4.,3.);
      mature=0.;
   }else if(kind<1.5){
      p=h*bend(tip,t)+vec3(u*.0106*h,0.,0.);
      height=t*.821;
   }else if(kind<2.5){
      float base=.381+signum*.145;
      p=h*bend(tip,base);
      p.x+=h*(signum*(.057*t+.081*t*t)+u*.025*(1.-t)+wave.x*t*.45);
      p.y+=h*t*(.446-.173*t);
      p.z+=h*sin(t*1.87+a)*.034*t;
      height=base+.261*t;
   }else if(kind<4.5){
      float level=trace.w;
      vec3 origin=h*bend(tip,level);
      vec3 aim=normalize(vec3(tip.x*2.*level,1.-.17*level*level,tip.z*2.*level));
      vec3 edge=vec3(aim.y,-aim.x,0.);
      float w=step(3.5,kind);
      float outside=mix(.024*t,.025+.011*t,w);
      float roundness=1.-abs(t*2.-1.);
      float side=signum*outside+u*mix(.021*roundness+.0018,.0036-.0028*t,w);
      float span=mix(.052*t,.049+.083*t,w);
      p=origin+h*(edge*side+aim*span);
      p.z+=.009*(t+w)+.001*roundness;
      height=level;
      glint=(.079+.21*t+.075*signum+.19*roundness)*(1.-.68*w);
   }else{
      float phase2=phase+signum*2.396;
      float leaf=h*(.64+.334*sin(phase2*2.)+.159*trace.w);
      float spread=.19+.379*trace.w;
      vec3 side=vec3(cos(phase2),0.,sin(phase2));
      p=vec3(0.,t*leaf*(1.-.197*t*t),0.);
      p.xz+=leaf*t*t*tip.xz;
      p+=h*side*(.029+spread*(.195*t+.587*t*t));
      p.x+=h*u*(1.-.938*t*t)*.0606;
      mature+=.17*sin(phase2);
      glint=.052*t;
   }
   p+=roots.xyz;
   p.z=min(p.z,-.051);
   soil=vec4(mist(vec3(0.),p),way.w);
   grass=vec4(height,mature,glint,warmth);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`,zl=`
 varying vec4 grass;
 varying vec4 soil;
 varying vec2 blade;
 uniform float daylight;
 #ifdef SEDGE
 uniform sampler2D hay;
 #endif
 void main(){
   float h=grass.x,mature=grass.y,dust=grass.z;
   float coverage=1.;
   float shade=soil.w;
   float glow=grass.w;
   #ifdef SEDGE
    vec4 s=texture2D(hay,blade);
    if(s.a<.317)discard;
    coverage=smoothstep(.109,.592,s.a);
    mature=s.g;
    dust=s.b;
    h=.37*h+.63*s.r;
   #endif
   float w=smoothstep(.013,1.,mature);
   float rise=.54*h+.46*h*h;
   float top=pow(max(h,0.),3.2);
   float sun=shade*(.24+.76*glow);
   vec3 bottom=vec3(.006,.015,.034);
   vec3 cool=vec3(.045,.137,.121);
   vec3 gold=vec3(.907,.314,.039);
   vec3 day=mix(bottom,cool,rise*(.216+.681*glow));
   day+=vec3(.112,.046,.027)*rise*w;
   day+=gold*(.019+.981*sun)*w*rise*rise*.624;
   day+=vec3(1.024,.491,.102)*sun*top*(.169+.311*w);
   day+=vec3(1.081,.391,.069)*dust*(.167+.834*sun);
   vec3 night=mix(vec3(.003,.007,.022),vec3(.011,.067,.079),rise);
   night+=vec3(.067,.112,.114)*sun*top;
   night+=vec3(.129,.211,.139)*dust*(.91+.11*glow);
   gl_FragColor=vec4(mix(night,day,daylight)+soil.rgb,coverage);
 }
`;function mp(e,t,s,i){const o=Vr(9712),n={value:fp()},r=new Z({uniforms:{...i,hay:n},side:tt,vertexShader:kl,fragmentShader:zl,defines:{SEDGE:1},alphaToCoverage:t>0,toneMapped:!1}),a=new Z({uniforms:i,side:tt,vertexShader:kl,fragmentShader:zl,toneMapped:!1});for(let c=0;c<3;c++){let l=function(f,p,m,y,g,v,x){const w=(o()-.5)*1.847;let M=s(f,p)-.024-m*.024;const k=(o()-.382)*.319;let C=(o()-.521)*.226;if(c===0){const _=.5*Math.cos(w)*g,A=.5*Math.sin(w)*g,V=s(f-_,p-A),F=s(f+_,p+A);M=Math.min(M,(V+F)*.5-.027)-.081*m,C=F-V}h.push(f,M,p,Zh(f+m*k,p,M,m),w,y,g,v,k,C,o()*6.283,x)};const h=[],u=[[2416,3036,3381],[238,298,376],[331,495,591]][c][t];for(let f=0;f<u;f++){const p=.089+o()**(c===0?1.051:1.37)*[17.88,12,5.1][c],m=-p,y=c===0?5.392+.823*p:c===1?3.117+.769*p:2.93+.451*p,g=(2*o()-1)*y,v=ar(g,m);if(v<-.019||c===1&&v<.175){f--;continue}const x=rr(g,m),w=L.smoothstep(v,-.065,.524),M=.27+.73*x,k=.225+.775*w;let C,_=.18,A=o(),V=o();c===0?(A=Math.floor(12*o()),C=(.273+.424*o()+.273*x)*k,_=(.267+.421*o())*(.17+.83*k),V=.39+.61*V):c===1?(A=.373+.627*A,C=(.51+o()*.506+.157*M)*(.59+.41*w)*(.694+.306*L.smoothstep(p,.581,1.95))):(A=.818*A,C=(.267+o()*.416+.12*M)*k),l(g,m,C,A,_,V,M)}if(c===0){const f=[460,620,774][t];for(let p=0;p<f;p++){const m=-.091-10.231*o()**1.56,y=.407+.061*Math.sin(-m*1.037)+.013*-m+.36*o(),g=kn(m)+(p%2?1:-1)*y,v=ar(g,m);if(v<-.124)continue;const x=.28+.72*L.smoothstep(v,-.109,.39),w=.066+(.134+.182*o())*x,M=(.092+.147*o())*(.541+.781*x);l(g,m,w,Math.floor(o()*4),M,o()*.45,.141+.451*rr(g,m))}}const d=new O(pp(t,c).scatter(h),c===0?r:a);d.name=["Hollow · sweeps of sedge","Hollow · ripe barley","Hollow · dew grass"][c],e.add(d)}}function gp(e,t){const s=e?274:184,i=Math.floor(s*.65),o=58/s,n=26/i;return(r,a)=>{const c=Math.floor((r+29)/o),l=Math.floor((a+26)/n),h=c*o-29,u=l*n-26,d=(r-h)/o,f=(a-u)/n,p=t(h+o,u),m=t(h,u+n);return d+f<1?p*d+m*f+t(h,u)*(1-d-f):p*(1-f)+m*(1-d)+t(h+o,u+n)*(d+f-1)}}function yp(e,t,s){const i=mc(),o=gp(e,t),n=Vr(4147);function r(h,u,d,f,p,m,y){const g=Math.cos(p),v=Math.sin(p),x=m===1;i.patch(x?2:1,x?5:1,(w,M)=>{const k=w*2-1;let C=d*k,_=(M-.5)*f,A=.0014;if(x){const j=Math.sin(2.787*M);C*=.105+.868*j,C+=.142*d*j,_-=f*k*k*.067*M,A+=.0013+f*(.052*M*M+.084*j*k*k+.009*k)}else m>1&&(A+=.0022+M*.005);const V=h+g*C+v*_,F=Math.min(-.051,u-v*C+g*_);i.point(V,o(V,F)+A,F,m,k,M,y)})}for(let h=0;h<117;h++){const u=-.199-7.681*n()**1.257,d=h%2?1:-1,f=kn(u)+d*(.481+.174*n()+.051*Math.sin(-.866*u));r(f,u,.092+.043*n(),.227+.168*n(),d*.18,0,.177+.085*n())}const a=e?46:33;for(let h=0;h<a;h++){const u=-.228-7.291*n()**1.491,d=h%2?1:-1,f=.272+.194*n()-.012*u,p=kn(u)+d*f,m=2+Math.floor(n()*5);for(let y=0;y<m;y++){const g=p+(n()-.596)*.348,v=u+(n()-.491)*.217;if(ar(g,v)>.207||v>-.146)continue;const x=y===0||n()<.132,w=1.672+n()*3.478,M=(x?.08:.051)*(.623+.989*n()),k=M*(x?.285:.059),C=n();r(g-.004,v+.007,k*1.62,M*1.322,w,0,x?.536:.297),r(g,v,k,M,w,x?1:2,C)}}const c=new Z({uniforms:s,side:tt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec4 trace;
      uniform float seconds,drift;
      varying vec4 detail;
      void main(){
        detail=trace;
        vec3 p=position;
        if(trace.x>.5){
          float wave=sin(.79*p.x+.41*p.z-1.59*seconds+trace.w);
          p.y+=.006*trace.z*trace.z*max(0.,wave)*drift;
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec4 detail;
      uniform float daylight;
      void main(){
        float kind=detail.x,u=detail.y,v=detail.z,tint=detail.w;
        vec2 xy=vec2(u,v*2.-1.);
        float r=dot(xy,xy);
        vec3 dye;
        float alpha=1.;
        if(kind<.5){
          alpha=tint*(1.-smoothstep(.076,1.,r));
          dye=vec3(.003,.005,.011);
        }else if(kind<1.5){
          float bright=.82+.086*sin(15.*u+2.31*v)+.134*u;
          float fleck=smoothstep(.642,.813,sin(7.8*u+v)*sin(16.1*v+u))*(1.-smoothstep(.245,.741,v))* .421;
          bright*=1.-fleck;
          vec3 warm=mix(vec3(.301,.018,.024),vec3(1.121,.269,.066),tint);
          dye=mix(vec3(.128,.071,.167),warm,daylight)*bright*(.32+v);
          dye+=mix(vec3(.147,.138,.162),vec3(.342,.136,.012),daylight)*smoothstep(.81,1.,v);
        }else{
          alpha=1.-smoothstep(.67,1.,r);
          dye=mix(vec3(.031,.084,.115),vec3(.841,.351,.049),daylight)*(.27+.692*tint);
        }
        gl_FragColor=vec4(dye,alpha);
      }
    `});c.forceSinglePass=!0;const l=new O(i.press(),c);return l.name="Hollow · loose petals in the runnels",l}function vp(e,t){const s=new ot;s.name="High summer · Hollow";const i={seconds:{value:0},daylight:{value:1},drift:{value:1}};return up(s,e,t,i),mp(s,e,t,i),s.add(yp(e,t,i)),{group:s,update(o,n,r){i.seconds.value=r?0:o,i.daylight.value=n,i.drift.value=r?0:1}}}const Re=11951409,zt=16759652,fn=7092782,he=2692917,Ln=11231312,Ss=2396049,u1=16768416,xp=16733747,no=2038584,bp=16768671,Sl=1.55,Al=-8.83;function wp(e){return new Z({uniforms:e,vertexColors:!0,side:tt,vertexShader:`
      varying vec3 p,N,paint;
      void main(){
        N=mat3(modelMatrix)*normal;
        paint=color;
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      ${$i}
      varying vec3 p,N,paint;
      uniform float sun;
      void main(){
        vec3 nrm=normalize(N);
        vec3 V=normalize(cameraPosition-p);
        vec3 L=normalize(vec3(.42,.23,-1.));
        vec3 warm=mix(vec3(.21,1.07,1.54),vec3(2.8,1.05,.44),sun);
        vec3 ambient=mix(vec3(.05,.15,.36),vec3(.63,.32,.34),sun);
        vec3 reflected=mix(vec3(.07,.15,.3),vec3(1.,.44,.18),sun);
        float light=max(0.,dot(nrm,L));
        float rim=pow(1.-max(0.,dot(nrm,V)),3.);
        float textureGrain=n(p.xz*75.+p.y*vec2(7.,14.));
        float glint=pow(max(0.,dot(nrm,normalize(L+V))),31.);
        float amber=smoothstep(.53,.94,paint.r);
        float wind=1.-.14*sin(p.z*5.+p.y*2.);
        vec3 color=paint*(.85+.3*textureGrain)*
          (ambient*(1.+.55*nrm.y)+warm*light+reflected*max(0.,-nrm.y)*.51);
        color+=.38*rim*warm*(.19+.81*smoothstep(-.48,.71,dot(nrm,L)));
        color+=.63*warm*glint*(.29+.71*amber);
        color+=wind*mix(.69,.17,sun)*vec3(.91,.61,.226)*amber*(paint+.021);
        color+=mix(vec3(.012,.025,.041),vec3(.076,.016,.025),sun);
        gl_FragColor=vec4(color,1.);
      }
    `})}function Mp(e,t){const s=new st,i=(u,d,f,p,m,y=m,g=9)=>s.rod(d,[u,f,0],[u,p,0],m,g,y),o=R0(Sl,Al);s.rod(no,[0,-.4,0],[0,.04,0],.91,8,.83),s.rod(Ln,[0,.04,0],[0,.075,0],.83,8);for(let u=0;u<8;u++){const d=H*u/8;s.rod(he,[0,.077,0],[.82*Math.sin(d),.077,.82*Math.cos(d)],.009,4)}for(const u of[-1,1]){const d=u*.555;i(d,fn,.04,3.46,.096,.053),i(d,Ln,.055,.47,.149,.104),i(d,he,.38,.57,.112);for(const f of[.41,.54,1.72,1.77,2.76,2.83,3.09,3.16])i(d,f>2?u1:zt,f,f+.028,f>2?.086:.118);i(d,he,3.21,3.45,.097,.061),i(d,zt,3.45,3.87,.062,0);for(const f of[-1,1])s.rod(Ln,[d,.08,f*.47],[d,.91,0],.046,6),s.rod(f>0?he:fn,[d,.08,f*.47],[d,.08,0],.052,6);s.box(Ln,[u*.41,2.69,0],[.077,.71,.085],.01,[0,0,u*.64]),s.box(Re,[u*.88,3.11,0],[.099,.21,.23],.024),s.disc(zt,[d,3.04,.071],.058,.088),s.path(u1,[[0,3.76,.09],[u*.44,3.38,.07],[u*.89,3.11,.07]],.01)}s.box(Ln,[0,3.04,0],[1.9,.17,.2],.022),s.box(he,[0,2.94,0],[1.63,.078,.25],.013),s.box(zt,[0,2.902,.129],[1.67,.026,.017]),s.box(Ss,[0,3.19,0],[1.85,.148,.44],.031);for(let u=0;u<5;u++){const d=u/5,f=1-d;s.box(u%2?Re:fn,[0,3.24+.093*u,0],[1.34*f,.09,.35-.24*d],.02)}i(0,zt,3.6,4.21,.023,.011,6),s.band(zt,[0,3.89,.049],.149,.021,20);for(const u of[-1,1])s.ball(zt,[u*.136,3.89,.049],[.017,.021,.024],6);s.ball(zt,[0,4.2,0],[.032,.044,.032],8);for(let u=-8;u<=8;u++)s.box(u%3===0?zt:Ss,[u*.094,3.04,.106],[.031,.08,.014],.003,[0,0,.46]);const n=s.finish(e,"Summer bell   /   pavilion",t);n.position.set(Sl,o,Al),n.rotation.y=-.34;const r=new st;r.rod(Re,[0,0,0],[0,-.35,0],.032),r.ball(zt,[0,-.216,0],[.125,.11,.125]);const a=[[0,.295,Re],[.196,.32,Re],[.251,.41,Re],[.26,.61,Ss],[.269,.65,zt],[.272,.67,Re],[.29,.81,Re],[.36,.94,Re],[.389,.98,zt],[.391,1.019,zt],[.319,1,he],[.207,.58,he],[.016,.36,he]];r.skin(Re,28,a.length-1,(u,d)=>{const[f,p]=a[Math.round(d*(a.length-1))];return[-f*Math.sin(H*u),-p,f*Math.cos(H*u)]},(u,d)=>d<.71?1:.044);for(const[u,d,f]of a.slice(2,10))f!==Re&&r.rod(f,[0,-d+.012,0],[0,-d-.017,0],u+.004,28,u+.007,!0);for(let u=0;u<14;u++){const d=H*u/14;r.rod(zt,[.273*Math.sin(d),-.66,.273*Math.cos(d)],[.298*Math.sin(d),-.787,.298*Math.cos(d)],.009,5)}r.disc(zt,[0,-.5,.266],.065,.018),r.band(zt,[0,-.5,.278],.108,.012);const c=r.finish(n,"Summer bell   /   bowl",t);c.position.y=2.921;const l=new st;l.rod(no,[0,-.37,0],[0,-1.077,0],.026),l.ball(Re,[0,-1.067,0],[.081,.105,.081]),l.path(u1,[[0,-1.16,0],[.033,-1.35,.029],[-.08,-1.58,.01],[-.04,-1.86,0]],.014,14,5),l.ball(zt,[-.04,-1.87,0],[.031,.042,.031]),l.rod(xp,[-.04,-1.87,0],[-.067,-2.06,0],.014,8,.051);const h=l.finish(c,"Summer bell   /   rope",t);return u=>{c.rotation.z=Math.sin(u*1.71)*.072,h.rotation.z=Math.sin(u*1.71-.413)*.117+Math.sin(u*3.16)*.028}}function kp(e,t){const r=new ot;r.name="A lesson on the way home",e.add(r);const a=.806,c=1.611,l=-6.13,h=R0(a,l),u=R0(c,l+.1),d=new st;for(const w of[-1,1]){const M=w*.069;d.rod(no,[-M*.42,.05,M],[-.024,.41,.63*M],.057,7,.069),d.ball(fn,[.02-M*.42,.06,M],[.106,.053,.059],7),d.rod(16496452,[-M*.42,.132,M],[-M*.42,.16,M],.056,7)}d.rod(14304556,[-.038,.31,0],[.01,.709,0],.191,10,.127),d.rod(zt,[-.038,.337,0],[-.036,.356,0],.19,10,.186),d.rod(he,[-.013,.525,0],[-.013,.57,0],.166,10,.157),d.ball(14304556,[.014,.698,0],[.134,.088,.15]),d.ball(16496452,[.014,.751,0],[.146,.066,.14]),d.path(14304556,[[.012,.688,.115],[.043,.585,.184],[.081,.478,.16]],.05,9),d.rod(16496452,[.074,.502,.166],[.086,.477,.155],.054,8),d.ball(13596241,[.092,.444,.144],[.043,.055,.044]),d.path(14304556,[[.017,.687,-.101],[.076,.548,-.166],[.185,.58,-.093]],.046,10),d.ball(13596241,[.201,.583,-.084],[.044,.035,.044]),d.path(he,[[.017,.722,.128],[.019,.601,.158],[-.065,.457,.181]],.017),d.box(fn,[-.081,.47,.162],[.163,.119,.043],.016,[0,.09,-.06]),d.ball(zt,[-.066,.488,.188],[.019,.017,.006]);const f=d.finish(r,"A pocket for weights",t);f.position.set(a,h,l),f.rotation.y=-.28;const p=new st;p.ball(13596241,[.025,.11,0],[.116,.134,.11],10),p.ball(4004650,[-.018,.143,0],[.118,.127,.124],10),p.ball(13596241,[.133,.107,0],[.025,.021,.02]),p.ball(he,[.119,.132,.058],[.007,.009,.008]),p.ball(14304556,[-.048,.194,0],[.138,.1,.136]),p.rod(14304556,[-.06,.236,0],[-.163,.344,.025],.093,8,.018),p.ball(zt,[-.166,.347,.028],[.031,.03,.028]),p.path(4004650,[[-.09,.138,.066],[-.154,-.016,.073],[-.139,-.124,.078]],.037),p.rod(16496452,[-.14,-.127,.079],[-.117,-.202,.086],.033,7,.012);const m=p.finish(f,"Before the observatory",t);m.position.y=.743;const y=new st;y.rod(no,[-.106,.05,-.105],[.228,.06,-.126],.091),y.rod(no,[-.094,.076,-.109],[.04,.45,-.086],.119,9,.144),y.ball(he,[.242,.077,-.138],[.133,.087,.069]),y.rod(no,[-.263,.081,.126],[-.226,.386,.128],.09,8,.119),y.ball(he,[-.275,.059,.124],[.15,.061,.081]),y.rod(Ss,[-.224,.368,.127],[.014,.51,.103],.13,9,.165),y.rod(Ss,[.066,.27,0],[-.039,.881,0],.244,11,.191),y.rod(16496452,[.065,.283,0],[.062,.301,0],.245,11,.244),y.rod(fn,[.025,.535,0],[.012,.595,0],.226,11,.224),y.ball(Ss,[-.062,.826,.014],[.175,.162,.244],10),y.rod(Re,[-.056,.895,0],[-.113,.994,0],.169,11,.133);for(const w of[-1,1]){const M=w>0?[-.387,.683,.039]:[-.246,.473,-.106],k=w>0?[-.163,.559,.239]:[-.105,.635,-.183];y.rod(Ss,[-.081,.811,.177*w],k,.089,9,.076),y.ball(Ss,k,[.079,.081,.078]),y.rod(Ss,k,M,.079,8,.061),y.ball(bp,M,[.071,.07,.073]),y.ball(13596241,w>0?[-.445,.693,.024]:[-.282,.429,-.117],[.079,.046,.056])}y.path(6919269,[[-.442,.709,.019],[-.501,.859,.011],[-.566,.839,.026]],.008),y.rod(14304556,[-.567,.85,.026],[-.57,.786,.026],.034,8,.064);for(const w of[-1,0,1])y.ball(zt,[-.572+w*.018,.773,.021],[.011,.021,.011]);const g=y.finish(r,"The kneeling teacher",t);g.position.set(c,u,l+.1);const v=new st;v.ball(13596241,[-.015,.126,.002],[.135,.171,.131],10),v.ball(he,[.049,.152,.007],[.112,.167,.133],9),v.ball(13596241,[-.15,.121,.001],[.039,.034,.03]),v.ball(no,[-.126,.151,.07],[.011,.012,.008]),v.ball(13596241,[-.018,.12,.13],[.031,.049,.021]),v.rod(12424797,[0,.226,0],[0,.266,0],.313,16,.261),v.rod(16496452,[0,.249,0],[0,.402,0],.19,12,.102),v.rod(he,[0,.26,0],[0,.304,0],.192,12,.165),v.rod(Ss,[.111,.26,.131],[.281,.456,.134],.027,6,.01);const x=v.finish(g,"The bell maker",t);return x.position.set(-.119,.913,0),(w,M)=>{r.visible=M>.5,m.rotation.z=.054+.042*Math.sin(w*1.6+.5)+.066*Math.sin(w*.57),x.rotation.z=.234+.053*Math.sin(w*.96),x.rotation.y=.082+.13*Math.sin(w*.66)}}function zp(e,t){const s=wp(t),i=Mp(e,s),o=kp(e,s);return n=>{i(n),o(n,t.sun.value)}}function Sp(e){const t=Ht(13671),s=[],i=[];for(let r=0;r<18;r++){const a=t(),c=t(),l=t(),h=t(),u=(d,f,p)=>{s.push(d,f,p),i.push(a,c,l,h)};for(const d of[-1,1]){for(let f=0;f<8;f++){const p=(m,y)=>{const g=m/8;u(g*d,.27*Math.sin(g*Math.PI),-.22+.8*g*g+.3*y*(1-.76*g*g)+.062*(m%2)*y)};p(f,0),p(f,1),p(f+1,0),p(f+1,0),p(f,1),p(f+1,1)}u(0,.095,-.54),u(.115*d,0,.06),u(0,0,.53),u(.12*d,0,.05),u(.19*d,.075,.61),u(0,0,.46)}}const o=new Ct;o.setAttribute("position",new it(s,3)),o.setAttribute("flight",new it(i,4));const n=new O(o,new Z({uniforms:e,side:tt,vertexShader:`
      attribute vec4 flight;
      uniform float time,arch,sun;
      varying vec3 tint;
      void main(){
        float beat=time*(6.14+2.72*flight.y)+flight.w*15.2;
        float flap=sin(beat)*sin(beat*.116);
        float t=time*(.147+flight.y*.024)+flight.x*1.94+1.86*arch;
        float lift=clamp((1.-abs(position.x))*.56+.48,.48,1.);
        float flapAngle=.25+.84*flap*lift;
        vec3 w=vec3(position.x*cos(flapAngle),position.y+sin(flapAngle)*abs(position.x),position.z);
        float bank=-.19+.49*sin(t-1.23)+.11*flap;
        w.xy=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*w.xy;
        vec3 path=vec3((13.+3.*flight.y)*cos(t),2.*sin(t+1.22),8.*sin(t));
        vec3 ahead=normalize(vec3(-(13.+3.*flight.y)*sin(t),2.*cos(t+1.22),8.*cos(t)));
        vec3 across=normalize(cross(ahead,vec3(0.,1.,0.)));
        vec3 up=cross(across,ahead);
        w=(w.x*across+w.y*up-w.z*ahead)*(.18+.22*flight.z);
        path+=vec3(-5.+flight.z,5.+3.8*flight.w,-23.);
        vec3 flame=vec3(.83,1.31,1.74);
        vec3 shade=vec3(.095,.026,.049)+vec3(.15,.064,.029)*flight.y;
        tint=mix(flame*(.8+.2*flap),shade,sun);
        gl_Position=projectionMatrix*viewMatrix*vec4(w+path,1.);
      }
    `,fragmentShader:`
      varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.);}
    `}));return n.name="The last swifts of summer",n.frustumCulled=!1,n}const _l=new K().setFromAxisAngle(Y,Math.PI),ua=L.smoothstep;function Ap(e,t){const s=new L0,i=np(),o=vp(e,R0),n=zp(s,i);s.add(cp(i,e),rp(i),o.group,Sp(i));const r=new Fi(1,1,{type:t?wn:bh,samples:e>0&&t?2:0}),a=new ze;function c(l,h,u,d,f,p){l.getDrawingBufferSize(a);const m=Math.min(1,[570,805,1200][e]/a.y);r.setSize(Math.max(1,Math.round(a.x*m)),Math.max(1,Math.round(a.y*m))),i.time.value=p?0:u,i.sun.value=d,i.arch.value=f,n(i.time.value),o.update(u,d,p);const y=l.getRenderTarget(),g=l.shadowMap.enabled;try{l.shadowMap.enabled=!1,l.setRenderTarget(r),l.render(s,h)}finally{l.setRenderTarget(y),l.shadowMap.enabled=g}}return{scene:s,draw:c,picture:r}}function _p(e,t){const s=q2(e.building.group),i=new ko,o=new K,n=b(),r=b(),a=b(),c=b(),l=b(),h=new Es(b(),2.96),u=new Ar,d=new Gt,f=new De(16758632,0,4.74,1.8);e.site.add(f);const p=new J(16755793),m=new J(5955839),y={gain:0,pan:0,light:0,index:0,pass:0};let g,v,x=0,w=12,M=0,k=!1,C;const _={aimed:!1,pass:0,sound:void 0};function A(){_.pass=0,g=void 0,x=0,w=12}const V=(T,S)=>{for(const Tt of s)Tt.seeds.visible=Tt.surface.visible=!1;v=void 0,f.visible=_.aimed=!1,_.sound=void 0,k=!!T.reduced,M=k?0:T.elapsed??T.time;let z,P=11.85;const{camera:R}=T;if(S.near===e&&!S.seated&&!S.inside&&!S.eva&&e.site.visible){n.subVectors(R.position,e.center).sub(e.site.position);for(const Tt of s){const{position:fe,quaternion:Ut}=Tt.anchor,Je=a.set(0,5.42,0).applyQuaternion(Ut).add(fe).distanceTo(n);Je<P&&(P=Je,z=Tt)}}if(z!==g&&(w=12,x=0,g=z),!z)return;const{anchor:B,surface:$,seeds:D,index:E}=z;r.set(0,O2,0).applyQuaternion(B.quaternion).add(B.position),n.sub(r),o.copy(B.quaternion).invert();const Q=a.copy(n).applyQuaternion(o),N=Q.z<0?-1:1,W=Math.abs(Q.z),I=N===1?1:0,X=1-ua(P,6.9,11.85),et=Math.hypot(Q.x,Math.max(0,Q.y-_c))<Cc-.025&&Q.y>.18;w+=T.dt,W>.06&&(x&&N!==x&&W<1.28&&et&&w>.9&&T.dt>0&&(++_.pass,w=0,D.material.uniforms.direction.value=N),x=N),f.visible=!0,f.position.copy(r).add(l.set(0,1.37,.13*N).applyQuaternion(B.quaternion)),f.intensity=(5.6+7.8*(1-ua(w,0,1.6)))*X,f.color.copy(m).lerp(p,I);const dt=D.material.uniforms;dt.time.value=M,dt.strength.value=X,dt.reduced.value=+k,dt.age.value=w,dt.light.value=I,D.visible=!0,D.children[0].visible=w<4.75;const ct=n.length();if(y.pan=L.clamp(-l.set(1,0,0).applyQuaternion(R.quaternion).dot(n)/Math.max(1.6,ct),-.9,.9),y.gain=1-ua(P,.93,11.85),y.light=I,y.index=E,y.pass=_.pass,_.sound=y,W<.032||(R.updateMatrixWorld(),h.center.set(0,5.42,0).applyQuaternion(B.quaternion).add(B.position).add(e.center).add(e.site.position),u.setFromProjectionMatrix(d.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),!u.intersectsSphere(h)))return;c.set(0,0,-1).applyQuaternion(R.quaternion).applyQuaternion(o),N*c.z<-.01&&(l.copy(Q).addScaledVector(c,-Q.z/c.z),_.aimed=P<7.5&&l.y>0&&Math.hypot(l.x,Math.max(0,l.y-_c))<Cc-.02);const nt=$.material.uniforms;nt.time.value=M,nt.strength.value=X*ua(W,.04,.36),$.material.depthWrite=nt.strength.value>.996,nt.light.value=I,!(nt.strength.value<1e-4)&&(v=z,i.position.copy(Q),i.quaternion.multiplyQuaternions(o,R.quaternion),N<0&&(i.position.applyQuaternion(_l),i.quaternion.premultiply(_l)),i.projectionMatrix.copy(R.projectionMatrix),i.projectionMatrixInverse.copy(R.projectionMatrixInverse),i.updateMatrixWorld())};function F(T){if(g&&(g.seeds.material.uniforms.size.value=T.domElement.height),!v)return;C??=Ap(t,t>0&&T.extensions.has("EXT_color_buffer_float"));const{surface:S,index:z}=v;C.draw(T,i,M,y.light,z,k),S.material.uniforms.image.value=C.picture.texture,S.visible=!0}function j(){if(C){for(const T of s)T.surface.material.uniforms.image.value=null;return C.picture.dispose(),C.scene}}return{update:V,encounter:_,reset:A,draw:F,release:j}}const Jh=b().crossVectors(Mr,Y).normalize(),Cp=b().crossVectors(Jh,Mr),Cl=Math.PI*2;function Tp(){const e=document.createElement("canvas");e.width=e.height=1536;const t=e.getContext("2d"),s=Ht(191);t.fillStyle="#000",t.fillRect(0,0,1536,1536),t.globalCompositeOperation="lighter",t.translate(768,768);function i(a,c,l,h=!1){const u=l*5,d=t.createRadialGradient(a,c,0,a,c,u);if(d.addColorStop(0,"#fff"),d.addColorStop(.07,h?"#dbfdff":"#fff4d9"),d.addColorStop(.18,h?"#73eaffad":"#ffc967b0"),d.addColorStop(.37,h?"#1993ee52":"#f77f3747"),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(a-u,c-u,u*2,u*2),l<4.5)return;const f=l*.21;t.fillStyle="#ffe7bec5",t.beginPath();for(let p=0;p<8;p++){const m=p*Cl/8,y=p%2?f:u*.9;t.lineTo(a+Math.cos(m)*y,c+Math.sin(m)*y)}t.closePath(),t.fill()}function o(a,c){t.strokeStyle=c,t.lineWidth=3.6,t.shadowBlur=13,t.shadowColor=c,t.beginPath(),a.forEach(([l,h])=>t.lineTo(l,h)),t.stroke(),t.shadowBlur=0;for(const[l,h]of a)i(l,h,3.4+s()*4.4,s()>.72)}const n=[[[-410,63],[-313,-106],[-224,63],[-410,63]],[[-461,0],[-373,0],[-306,-12],[-260,-42],[-202,-61]],[[-306,-12],[-246,5],[-196,12]],[[-99,55],[-66,30],[-55,-27],[-29,-64],[0,-72],[29,-64],[55,-27],[65,27],[99,55],[-99,55]],[[0,-72],[0,-112]],[[-23,78],[0,94],[23,78]]];for(let a=0;a<3;a++)n.push(Array.from({length:9},(c,l)=>[218+l*25,(a-1)*49+Math.sin(l*.785+Math.PI)*26]));for(const a of n)o(a,"#e1bd83");for(let a=0;a<6;a++){const c=s()*2-1,l=s()*1.4;t.beginPath();const h=d=>c*190+Math.sin(d*.005+l)*36-23e-5*d*d;for(let d=-665;d<660;d+=7)t.lineTo(d,h(d));const u=t.createLinearGradient(-650,0,650,0);u.addColorStop(0,"transparent"),u.addColorStop(.45,"#50cbee44"),u.addColorStop(1,"transparent"),t.strokeStyle=u,t.lineWidth=1.3,t.stroke();for(let d=0;d<425;d++){const f=(s()-.5)*1170,p=h(f)+(s()-.5)*(s()*229+9);i(f,p,.5+s()**6*2.2,!0)}}for(let a=0;a<1640;a++){const c=s()*.39+.61,l=s()*Cl;i(Math.cos(l)*c*560,Math.sin(l)*c*315,.41+s()**5*2.6,s()<.6)}const r=new ys(e);return r.colorSpace=ti,r}function Pp(e){const t={east:{value:Jh},north:{value:Cp},look:{value:Mr},t:{value:0},age:{value:0},signal:{value:-1},uNoise:{value:ei()},map:{value:Tp()}},s=new O(new js(1.2,1.2),new Z({uniforms:t,transparent:!0,depthWrite:!1,blending:ue,vertexShader:`
      uniform vec3 east,north,look;
      varying vec2 v;
      void main(){
        v=(uv-.5)*2.+.5;
        vec3 dir=look+east*position.x+north*position.y;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec2 v;
      uniform sampler2D map;
      uniform float age,t,signal;
      ${$i}
      void main(){
        vec2 uv=(v-.5)*2.;
        float border=max(abs(uv.x),abs(uv.y));
        if(border>1. && (signal<0.||signal>3.7)) discard;
        vec3 nodes=texture2D(map,v).rgb*(1.-smoothstep(.9,1.,border));
        float curl=fbm(uv*4.+t*.018);
        float gas=fbm(uv*vec2(3.,16.)+curl*3.);
        float shape=1.-smoothstep(.06,1.,length(uv*vec2(.98,1.95)));
        float fade=smoothstep(-.12,.16,age-v.x)*(1.-smoothstep(16.,19.,age+v.x));
        vec3 haze=mix(vec3(.02,.33,.51),vec3(.38,.23,.55),curl)*gas*gas*shape;
        vec3 stars=nodes*(1.42+.44*sin(t*1.9+curl*45.));
        // A reply folds from the outer edge of the wave into a new knot.
        // The extra star persists in later observations and sky plates.
        if (signal>=0.) {
          float d=length(uv-vec2(.564,.093));
          float front=signal*.33;
          float message=exp(-66.*abs(length(uv+vec2(.046,.0))-front));
          float arrival=smoothstep(1.73,2.18,signal);
          float echo=1.-smoothstep(2.25,3.54,signal);
          float beat=exp(-(signal-2.17)*(signal-2.17)*9.61);
          vec3 ice=vec3(.18,.78,1.);
          stars+=ice*(message*echo*shape*(.28+1.85*gas)+arrival*(exp(-d*118.)*12.+exp(-d*22.)*.33)+beat*exp(-d*8.)*3.1);
          stars+=vec3(1.8,.78,.31)*beat*exp(-21.*abs(d-.54*(signal-2.12)));
          fade=max(fade,echo);
        }
        float plateEdge=1.-smoothstep(1.18,1.94,border);
        gl_FragColor=vec4(stars+haze,fade*plateEdge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return s.frustumCulled=!1,s.renderOrder=-98,e.add(s),(i,o)=>{const n=i.time%80-60,r=i.flags.returnTime!==void 0&&!i.reduced;t.signal.value=r?i.flags.returnTime:i.flags.reply?6:-1,s.visible=!o&&(n>=0||r),t.age.value=n,t.t.value=i.time}}const Fp=`
  vec3 worldReflection=reflect(-geometryViewDir,normal);
  float skyDot=dot(worldReflection,viewMatrix[1].xyz);
  float horizon=1.-abs(skyDot);
  vec3 reflectedSky=mix(vec3(.052,.032,.029),vec3(.091,.145,.212),skyDot*.5+.5);
  reflectedSky+=vec3(.31,.169,.077)*pow(max(0.,horizon),8.)*(1.-.72*material.roughness);
  float rimLight=pow(1.-clamp(dot(normal,geometryViewDir),0.,1.),4.);
  reflectedLight.indirectSpecular+=reflectedSky*(material.specularColor+.18*rimLight);
  reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(.065,.061,.058);
`;function Rp(e,t){const s=e.environment,i=new Map,o=new Map;let n=!1;function r(u,d){if(o.has(u))return;const{minFilter:f,anisotropy:p}=u;o.set(u,()=>{u.minFilter=f,u.anisotropy=p,u.needsUpdate=!0}),u.minFilter=d,u.anisotropy=1,u.needsUpdate=!0}let a=!1;function c(u){if(!(u instanceof It)||i.has(u))return;if(n)for(const m of[u.map,u.bumpMap,u.roughnessMap])m&&m.wrapS===Mo&&m.wrapT===Mo&&m.anisotropy>1&&r(m,zc);const d=u.onBeforeCompile,f=u.customProgramCacheKey,p=f.call(u);u.customProgramCacheKey=()=>p+"-low",u.onBeforeCompile=(m,y)=>{d.call(u,m,y),!m.fragmentShader.includes("vec3 worldReflection=")&&(m.fragmentShader=m.fragmentShader.replace("#include <aomap_fragment>",Fp+`
#include <aomap_fragment>`))},u.needsUpdate=!0,i.set(u,()=>{u.onBeforeCompile=d,u.customProgramCacheKey=f,u.needsUpdate=!0})}function l(u){a&&u.traverse(d=>{d instanceof O&&(Array.isArray(d.material)?d.material.forEach(c):c(d.material))})}function h(u,d=!1){if(a!==(u===0))if(a=u===0,n=a&&d,e.environment=a?null:s,t[2].visible=!a,a)n&&(r(ei(),So),r(ji(),zc)),l(e);else{for(const f of i.values())f();i.clear();for(const f of o.values())f();o.clear()}}return{configure:h,attach:l}}function Vp(e){const t="getPointLightInfo( pointLight, geometryPosition, directLight );",s="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",i=e.indexOf(t);if(i<0||e.includes("if ( pointLight.color !="))return e;const o=e.indexOf(s,i),n=e.indexOf("#pragma unroll_loop_end",i);if(o<0||o>=n)return e;const r=o+s.length;return e.slice(0,i)+`
    if ( pointLight.color != vec3(0.) && ( pointLight.distance <= 0. || distance( pointLight.position, geometryPosition ) < pointLight.distance ) ) {
      ${e.slice(i,r)}
    }
  `+e.slice(r)}const td=e=>1-L.smoothstep(e,18,43),Bp=`
  uniform float clock,shower,sea;
  uniform vec3 eye,at,ship;
  uniform mat3 cabin;
  uniform vec3 wind;
  attribute vec4 seed;
  varying float density;
  varying vec2 mark;
  void main(){
    float age=fract(clock*(.46+.19*seed.y)+seed.w);
    vec3 delta=mod(seed.xyz*28.+wind*(25.*age)-at+14.,28.)-14.;
    float d=length(delta);
    float wet=smoothstep(.58,1.44,d)*(1.-smoothstep(9.,14.,d))*smoothstep(.0,.038,age)*(1.-smoothstep(.9,1.,age));
    // The belly lens, submerged part of a streak and dry part of
    // the pressure vessel should see no near-camera rain.
    vec3 p=cabin*(delta-ship);
    float nose=max(-.74-p.z,0.)/2.88;
    vec2 body=vec2(p.x/2.09,(p.y-1.91)/2.06);
    if (length(cameraPosition-eye)>.04||p.z<3.29&&dot(body,body)+nose*nose<1.04||length(at+delta)<sea-.18)wet=0.;
    if(wet<.001){
      gl_Position=vec4(2.,2.,2.,1.);
      density=0.;
      mark=vec2(0.);
      return;
    }
    vec3 dir=mat3(viewMatrix)*wind;
    vec2 side=normalize(vec2(dir.y,-dir.x)+vec2(.0001,0.));
    mark=position.xy;
    vec3 view=mat3(viewMatrix)*delta+dir*(.054+.104*seed.z)*position.y;
    view.xy+=side*(.0022+.0021*seed.x+.00126*d)*position.x;
    gl_Position=projectionMatrix*vec4(view,1.);
    density=shower*wet*(.11+.245*seed.w)*smoothstep(.07,.44,length(dir.xy));
  }
`,jp=`
  varying float density;
  varying vec2 mark;
  uniform vec3 hue;
  void main(){
    float taper=(1.-abs(mark.x))*(1.-mark.y*mark.y);
    gl_FragColor=vec4(hue,density*taper);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function $p(e,t){const s=[780,1540,2230][t],i=Ht(5273),o=new Float32Array(s*4);for(let h=0;h<o.length;h++)o[h]=i();const n=new ii;n.setIndex([0,1,2,2,1,3]),n.setAttribute("position",new it([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setAttribute("seed",new ke(o,4)),n.instanceCount=s;const r={wind:{value:b()},eye:{value:b()},at:{value:b()},clock:{value:0},sea:{value:0},ship:{value:b()},cabin:{value:new z0},hue:{value:b()},shower:{value:0}},a=new O(n,new Z({uniforms:r,vertexShader:Bp,fragmentShader:jp,transparent:!0,side:tt,forceSinglePass:!0,depthWrite:!1}));a.name="Pelagos / sea squall",a.visible=!1,a.frustumCulled=a.castShadow=a.receiveShadow=!1,a.renderOrder=3,e.add(a);const c=new Gt,l=b(.196,0,.067);return(h,u,d,f,p)=>{if(a.visible=!h.reduced&&!h.scope&&u.id==="tide"&&!f&&d<43,!a.visible)return;const m=h.camera.position;r.eye.value.copy(m);const y=r.at.value.subVectors(m,u.center);r.ship.value.subVectors(p.pos,m),r.cabin.value.setFromMatrix4(c.makeRotationFromQuaternion(p.rot)).transpose();const g=r.wind.value.copy(y).normalize(),v=L.smoothstep(g.dot(h.sun),-.19,.58)*(.22+.78*h.pulse);g.negate().add(l).normalize();const x=h.discharge?.intensity||0;r.hue.value.set(.38,.69,.93).multiplyScalar(.21+1.15*v+x*2.1),r.sea.value=u.radius,r.clock.value=h.elapsed??h.time,r.shower.value=td(d)}}function Ip(){const e=Ht(314492),t=new Uint8Array(32**3);for(let i=0;i<t.length;i++)t[i]=e()*256;const s=new Mh(t,32,32,32);return s.format=kh,s.wrapS=s.wrapT=s.wrapR=Mo,s.magFilter=So,s.minFilter=J1,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Ep=`
uniform highp sampler3D vapour;
uniform float shellRadius;

float cell(vec3 q){
  return texture(vapour,q/32.,-.45).r;
}

// Slice a drifting weather volume with the shell. Using all three axes
// leaves both tangents well conditioned across the poles and the limb.
void orbitalWeather(vec3 n, float day, float sunset, float rim, inout vec3 shell, inout float amount){
  // The shell sits 39% of the way up the nearby cumulus layer.
  vec3 scale=vec3(.031,.041,.025);
  vec3 local=(n*shellRadius+vec3(.85,0.,-.33)*t+vec3(1.95,0.,.3))*scale;
  float front=cell(local*.37+vec3(7.3,-8.,5.));
  // A slowly curling front in each hemisphere. Twist by radius around
  // the axis of the two lows to shear the clouds without a polar seam.
  vec3 axis=normalize(vec3(-.55,.365,-.752));
  float pole=dot(n,axis);
  float turn=(1.52+.18*sin(.01*t)+.62*(front-.5))*exp2(-15.*(1.-pole*pole));
  vec3 lat=axis*pole;
  vec3 advected=lat+cos(turn)*(n-lat)+sin(turn)*cross(axis,n);
  vec3 q=local+(advected-n)*shellRadius*scale;
  q+=cross(n,vec3(.4,.8,.32))*(front-.5)*1.28;
  vec3 seed=vec3(1.4,2.57,1.3);
  float a=cell(q+seed);
  float b=cell(q*2.73+1.76*a);
  float m=cell(q*5.137+2.4*b);
  // Small billows keep their shape in the faster moving parts of a front.
  float c=cell(local*10.2-m);
  float rip=cell(local*23.17-1.6*c);
  float wet=.5+.485*(a-.5)+.338*(b-.5)+.209*(m-.5)+.128*(c-.5)+.075*(rip-.5)+.18*(front-.5);
  float cover=smoothstep(.477,.682,wet);

  // Two broad lobes sampled towards Aster suggest relief. The lower
  // atmosphere under a cloud bank takes on a cool, diffuse shadow.
  vec3 ahead=q+sun*scale*10.;
  float high=cell(ahead+seed);
  float shade=.59*high+.41*cell(ahead*2.73+1.76*high);
  float shadow=smoothstep(.469,.69,shade)*day;
  float face=smoothstep(-.185,.323,wet-shade);
  vec3 light=mix(vec3(.31,.39,.61),vec3(1.34,1.22,1.),face);
  light=mix(vec3(.043,.079,.156),light,.065+.935*day);
  light+=sunset*vec3(.85,.264,.046)*(.57+.43*face);
  shell=mix(shell,vec3(.039,.122,.129),shadow*.64);
  amount-=.028*day*(1.-rim);
  amount+=.112*shadow;
  shell=mix(shell,light,cover*.91);
  amount+=cover*(.704-.4*rim);

  // The observatory sits in a permanent clearing at the north pole.
  float polar=n.y+.022*(b-.5)+.014*(a-.5);
  amount*=1.-.74*smoothstep(.872,.972,polar);
}
`,Dp=`
${$i}
void orbitalWeather(vec3 normal, float day, float sunset, float rim, inout vec3 shell, inout float amount){
  // Pelagos has a tilted system of strong latitudinal storm belts.
  vec3 q=normal;
  q.xy=mat2(.9397,-.342,.342,.9397)*q.xy;
  vec2 uv=(q.xz+q.zy*vec2(.87,1.67))*2.;
  float curl=fbm(uv*1.9+t*.001);
  float warp=fbm(uv*3.-curl*.97);
  float cloud=fbm(uv*6.+warp*2.4+curl*1.21);
  vec2 band=vec2(q.x*3.+q.z*4.+t*.01,q.y*24.);
  float eddy=fbm(band*.55+warp*1.55);
  cloud=fbm(band+eddy*2.+curl*.82+cloud*.38)+.08;
  shell+=vec3(.02,.16,.33)*(.33+day);
  amount+=.21;
  float x=smoothstep(.42,.71,cloud);
  vec3 shade=mix(vec3(.035,.067,.127),vec3(1.03,.94,.82),.07+.93*day)+sunset*vec3(.75,.22,.03);
  shell=mix(shell,shade,x*.86);
  amount+=x*(.7-.38*rim);
  // Sinking air opens a patch of clear sky at the eye of the storm.
  float polar=normal.y+.022*(warp-.5)+.014*(curl-.5);
  float clearing=smoothstep(.927,.985,polar);
  amount*=1.-.74*clearing;
}
`,fa=b();function Lp(e){return e.replace("float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );",`
    float localMist = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
    float fogFactor = localMist * (1. - .917 * smoothstep(106.,430.,vFogDepth)*(1.-step(.04,fogDensity)));
  `)}function Wp(e,t,s){const i=t.distanceTo(ie);let o=0;const n=Math.asin(Math.min(1,E0/i));for(const r of e){if($t(r.id))continue;fa.subVectors(r.center,t);const a=fa.length();if(a>i||fa.dot(s)<=0)continue;const c=Math.asin(Math.min(1,r.radius/a)),l=fa.angleTo(s);if(!(l>=c+n))if(l<=Math.abs(c-n))o=Math.max(o,Math.min(1,c*c/(n*n)));else{const h=(l*l+n*n-c*c)/(2*l),u=l-h,d=(f,p)=>f*f*Math.acos(L.clamp(p/f,-1,1))-p*Math.sqrt(Math.max(0,f*f-p*p));o=Math.max(o,L.clamp((d(n,h)+d(c,u))/(Math.PI*n*n),0,1))}}return o}const Up={vale:5685750,tide:6078460,rift:9209824,ember:15889481,relay:0,solar:0},f1=new Ao(1,72,48),qp=new Ao(1,48,32),Op=new Ao(1,32,20);function Np(e){const t=e.id,s=e.radius*(t==="vale"?1.19:t==="rift"?1.15:1.026),i={value:0},o={value:0},n={value:b()},r={sun:n,t:o,...t==="vale"?{vapour:{value:Ip()},shellRadius:{value:s}}:{uNoise:{value:ei()}},tint:{value:new J(Up[t])},opacity:i,kind:{value:t==="tide"?2:t==="vale"?1:0}},a=new O(f1,new Z({side:oc,blending:ue,depthWrite:!1,transparent:!0,uniforms:r,vertexShader:`varying vec3 n,eye;void main(){
      n=position; vec4 wp=modelMatrix*vec4(position,1.);eye=cameraPosition-wp.xyz;
      gl_Position=projectionMatrix*viewMatrix*wp;
    }`,fragmentShader:`uniform vec3 sun,tint;uniform float opacity,kind;varying vec3 n,eye;
    void main(){
      vec3 v=normalize(eye),dir=normalize(n);
      vec3 sunward=normalize(dir-dot(v,dir)*v);
      float glow=pow(max(0.,-dot(v,dir)),4.)*(kind==1.?10.:31.);
      float d=smoothstep(-.68,.46,dot(sun,sunward));
      vec3 gas=mix(tint,vec3(1.,.49,.16),pow(max(0.,-dot(v,sun)),6.));
      gl_FragColor=vec4(gas,glow*opacity*(.15+.8*d));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));a.scale.setScalar(e.radius*(t==="vale"?1.236:1.09)),a.renderOrder=-9,e.group.add(a);const c=new O(f1,new Z({uniforms:r,depthWrite:!1,transparent:!0,vertexShader:`
      varying vec3 dir,eye;
      uniform float kind;
      void main(){
        dir=position;
        // The tall polar storm bank rides above the radio mast. Leave
        // the apparent radius of the temperate latitudes unchanged.
        float bank=kind>1.5?.066*smoothstep(.76,.964,position.y):0.;
        vec4 p=modelMatrix*vec4(position*(1.+bank),1.);
        eye=cameraPosition-p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
    uniform vec3 tint,sun;uniform float t,opacity,kind;
    varying vec3 dir,eye;
    ${t==="vale"?Ep:Dp}
    void main(){
      vec3 normal=normalize(dir);vec3 view=normalize(eye);
      float rim=pow(1.-max(0.,dot(normal,view)),2.35);
      float day=smoothstep(-.12,.44,dot(sun,normal));
      float sunset=1.-smoothstep(0.,.3,abs(dot(sun,normal)));
      vec3 shell=tint*(.4+day)+vec3(.6,.24,.1)*sunset;
      float amount=.72*rim+.08;
      if(kind>.5)orbitalWeather(normal,day,sunset,rim,shell,amount);
      if(kind==1.)amount*=.85*smoothstep(.02,.52,dot(normal,view));
      gl_FragColor=vec4(shell,opacity*clamp(amount,.0,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return c.scale.setScalar(s),c.renderOrder=-8,e.group.add(c),l=>{const h=e.center.distanceTo(l.camera.position)-e.radius;i.value=(t==="rift"?.35:1)*L.smoothstep(h,44,163),a.visible=c.visible=i.value>.002;const u=e.radius*l.camera.projectionMatrix.elements[5]/Math.sqrt(Math.max(1,h*(2*e.radius+h)))*innerHeight*[.39,.575,.8][l.quality];a.geometry=c.geometry=u<48?Op:u<144?qp:f1,o.value=t==="vale"&&l.reduced?0:l.time,n.value.subVectors(ie,e.center).normalize()}}function Qp(e){const t=new ot;t.quaternion.setFromUnitVectors(b(0,0,1),b(-.3,.835,.498).normalize()),e.group.add(t);const s={sun:{value:b()},uNoise:{value:ei()},center:{value:e.center},R:{value:e.radius}},i=new O(new p2(e.radius*1.3,e.radius*2.08,240),new Z({side:tt,transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`varying vec3 p;uniform vec3 center;uniform float R;
      void main(){ vec4 world=modelMatrix*vec4(position,1.);p=(world.xyz-center)/R;
      gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
    varying vec3 p;uniform vec3 sun;
    ${$i}
    void main(){
      float u=(length(p)-1.3)/.78;
      // Integrate density waves across the pixel footprint to stabilize
      // the ring train at glancing angles and during accelerated flight.
      float footprint=max(.0001,fwidth(u));
      float ripples=sin(u*183.)*(1.-smoothstep(.006,.021,footprint));
      float fine=(n(vec2(u*750.,1.))-.5)*(1.-smoothstep(.0007,.004,footprint));
      float bands=(n(vec2(u*140.,2.))-.5)*(1.-smoothstep(.004,.017,footprint));
      float dust=.53+.215*ripples+.32*bands+.16*fine;
      dust*=smoothstep(.0,.11,u)*(1.-smoothstep(.9,1.,u));
      float aa=min(.04,.6*footprint);
      dust*=1.-.86*(1.-smoothstep(.021-aa,.027+aa,abs(u-.59)));
      dust*=1.-.69*(1.-smoothstep(.009-aa,.012+aa,abs(u-.28)));
      dust*=1.-.64*(1.-smoothstep(.021-aa,.03+aa,abs(u-.77)));
      float shadow=smoothstep(.92,1.12,length(p-sun*min(dot(p,sun),0.)));
      vec3 c=mix(vec3(.26,.45,.63),vec3(1.35,.99,.61),.5+.46*cos(u*25.))*(.17+.83*shadow);
      gl_FragColor=vec4(c,dust*.87);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));i.renderOrder=-7,t.add(i);const o=Ht(978),n=240,r=542,a=new vs(new m2(1,0),z2(new It({color:11314323,roughness:.88}),325,r),n);a.name="Ice in the rings";const c=new ic;let l=0;for(let h=0;h<n;h++){const u=e.radius*(1.39+o()*.58),d=o()*Math.PI*2;c.position.set(u*Math.cos(d),u*Math.sin(d),o()*5-2.5),l=Math.max(l,c.position.length()),c.scale.setScalar(.15+o()**4*1.35),c.rotation.set(o()*6,o()*6,0),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}return t.add(a),h=>{const u=h.camera.position.distanceTo(e.center)-e.radius;t.visible=u>-.6,t.visible&&(s.sun.value.subVectors(ie,e.center).normalize(),a.visible=(u+e.radius-l)*ac(h.camera)<r,a.rotation.z=h.time*.006)}}function Xp(e,t){const s=$p(e,t),i=Ht(212),o=[180,380,580][t],n=new Ct,r=new Float32Array(o*3);for(let h=0;h<o*3;h++)r[h]=(i()-.5)*32;n.setAttribute("position",new We(r,3));const a={at:{value:b()},time:{value:0},mode:{value:0}},c=new Z({uniforms:a,transparent:!0,depthWrite:!1,blending:ue,vertexShader:`uniform vec3 at;uniform float time,mode;varying float a;
    void main(){
      vec3 drift=vec3(.86,.43,.07)*time+vec3(.35,.75,.4)*sin(position*1.17+time*.79);
      vec3 d=mod(position+drift-at+16.,32.)-16.;
      float dist=length(d);
      a=(1.-smoothstep(8.,16.,dist))*smoothstep(.77,2.,dist)*(.24+.2*cos(time+position.z));
      gl_PointSize=min(26.,22./dist);
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*d,1.);
    }`,fragmentShader:`uniform float mode;varying float a;void main(){
      vec2 uv=gl_PointCoord-.5;
      vec3 c=mode==2.?vec3(.18,.9,1.):vec3(1.,.72,.23);
      gl_FragColor=vec4(c,a*(1.-smoothstep(.0,.46,length(uv))));
    }`}),l=new si(n,c);return l.frustumCulled=!1,e.add(l),(h,u,d,f,p,m,y)=>{s(h,u,d,f,y),l.visible=!h.scope&&!$t(u.id)&&u.id!=="rift"&&(u.id!=="tide"||f)&&d<27&&!p&&!m,a.at.value.subVectors(h.camera.position,u.center),a.time.value=h.time,a.mode.value=f?2:0}}function*Yp(e,t,s){const i=new ot,o=new ot,n=$t(e)?void 0:yield*_2(e,t,s);yield;const r={id:e,group:i,site:o,center:b(),velocity:b(),radius:Fd[e],height:n?.height??(()=>0),ground:n?.ground??(()=>0),outcrops:n?.outcrops,solids:n?.solids??[]};Rh(r,0),i.add(o),o.position.y=r.radius,i.name=bi[e],n&&i.add(n.group);const a=e==="vale"?yield*N2(r,t):Q2(r,t),c=$t(e)||e==="vale"?void 0:L3(e);return c&&(c.position.copy(o.position),c.visible=!1,i.add(c)),r.solids.push(...a.solids),o.add(a.group),Object.assign(r,{building:a,terrain:n,outpost:c,air:$t(e)?void 0:Np(r),ring:e==="tide"?Qp(r):void 0})}function Hp(){return new ko(68,innerWidth/innerHeight,.045,24e3)}function*ed(e,t){const s=new L0,i=Hp();N0.lights_fragment_begin=Vp(N0.lights_fragment_begin),N0.fog_fragment=Lp(N0.fog_fragment);const o=Td(s,e),n=H3(s,i,o.sun,e),r=Pd(s,e),a=Pp(s),c=Xp(s,e),l=Y3(s,e);yield;const h=yield*P2(e);s.add(h.group),yield;const u=m3(e,i);s.add(u.root),yield;const d=[];for(const I of Xo)d.push(yield*Yp(I,e,t?.get(I))),yield I;const f=Object.fromEntries(d.map(I=>[I.id,I]));d.forEach(I=>s.add(I.group));const p=[new De,new De,new De],{configure:m,attach:y}=Rp(s,p),g=D3(f.vale,e,y),v=hu(f.tide,e,y),x=f.tide.terrain.reflections;x.galaxy.value=r.galaxy;const w=_u(f.tide,e,x),M=Y2(f.relay,e,y),k=Du(f.vale,e),C=X3(f.tide),_=cf(f.ember,e,H2,Th),A=df(f.rift),V=op(f.ember,e,y),F=_p(f.rift,e),j=new y3,T=P3(f.vale,e);f.vale.site.add(T.group),f.vale.building.points.push(...T.points),f.vale.solids.push(...T.solids);const S=[];s.traverse(I=>{I instanceof De&&(S.push(I),I.layers.set(3))}),s.add(...p);const z=()=>{for(const I of S){const X=I.getWorldPosition($).distanceTo(i.position);I.userData.influence=I.visible&&I.intensity>0&&X<70?I.intensity/(1+X*X):0}S.sort((I,X)=>X.userData.influence-I.userData.influence),p.forEach((I,X)=>{const et=S[X];if(!et?.userData.influence){I.intensity=0;return}et.getWorldPosition(I.position),I.color.copy(et.color),I.intensity=et.intensity,I.distance=et.distance,I.decay=et.decay})},P=[],R=(I,X,et,dt,ct)=>{const nt=b(et,dt+I.radius,ct);P.push({pos:b(),kind:X}),B.push({w:I,pos:nt})},B=[];for(const I of d)for(const X of I.building.points){const et={radio:"signal",array:"signal",tideEar:"signal",lens:"spark",hydrophone:"hum",airlock:"hum",telescope:"hum"}[X.id];et&&R(I,et,...X.pos)}R(f.rift,"crystal",0,6.8,-14),R(f.vale,"water",24,4,-39),R(f.tide,"water",0,0,-1);const $=b(),D=b(),E={time:0,dt:0,quality:e,camera:i,sun:b(),pulse:1,phase:1,flags:{}};function Q(I){for(const X of d)Rh(X,I);E.time=I+20,E.phase=Math.floor(E.time*4/Xa)%4,E.pulse=.5+.5*Math.cos(E.time*2*Math.PI/Xa-.75*Math.PI)}Q(0);let N=0;function W(I,X,et,dt,ct,nt){E.dt=X;const Tt=v.update(I,E);i.updateMatrixWorld();const fe=i.position,Ut=I.near,Je=fe.distanceTo(Ut.center)-Ut.radius;D.subVectors(fe,Ut.center).addScaledVector(Y,-Ut.radius);const _o=Ut.id==="vale"&&Math.hypot(D.x,D.z)<7.14&&D.y<10&&D.y>-6,Sn=_o||D.y>-6&&D.y<6&&Ut.id==="vale"&&(Math.abs(D.x)<1.8&&D.z<1&&D.z>-24||Math.hypot(D.x,D.z+24)<7.5||Rd(D.x,D.z)),Se=I.wet&&!I.inside,Br=C(E,Ut,Je,Se);E.sun.subVectors(ie,fe).normalize();const Co=Wp(d,fe,E.sun);o.update(E,Ut.id,Ut.center,Je,Se,_o,Co,I),r.update(E,Ut,Je,Se,Co),a(E,Se);const An=I.seated&&fe.distanceToSquared(I.pos)>6**2;c(E,Ut,Je,Se,I.inside&&!An,_o,I),l(I,E,An);const To=ac(i);for(const bt of d){if(bt.air?.(E),bt.ring?.(E),bt.terrain?.update(E,o.sun,nt),!$t(bt.id)){$.subVectors(fe,bt.center);const bs=$.distanceTo(bt.site.position)*To,_n=bt.id==="tide"?216:bt.id==="rift"?62:bt.id==="vale"?168:124,vc=!Sh($,bt.site.position,bt.id==="vale"?51:bt.id==="rift"?67:44,_n);bt.site.visible=vc&&(!bt.outpost||bs<(E.quality===0?236:375)),bt.outpost&&(bt.outpost.visible=vc&&!bt.site.visible)}bt.site.visible&&bt.building.update(E)}return f.vale.site.visible&&T.update(E),g(E),M(E),k(E,I.pos),_.update(E),F.update(E,I),h.group.position.copy(I.pos),h.group.quaternion.copy(I.rot),h.group.visible=I.pos.distanceTo(fe)*To<1400,I.seated&&j.read(I),N=X===0?Number(I.hatch):L.clamp(N+X*(I.hatch?1.7:-1.88),0,1),h.group.visible&&h.updateShip({...E,planets:f,berth:I.landed,hatch:N,seated:I.seated,telemetry:j,power:I.power,lights:et,thrust:I.thrust,jets:I.jets,altitude:I.altitude,speed:I.speed,target:za(I),distance:dh(I,$).distanceTo(I.pos),assisted:I.auto,scan:dt,landing:ct}),z(),B.forEach(({pos:bt,w:bs},_n)=>P[_n].pos.addVectors(bt,bs.center)),{alt:Je,room:_o,wood:Sn,wet:Se,sources:P,eclipse:Co,singer:Tt,thunder:Br}}return{scene:s,explorer:u,school:w,camera:i,ship:h,worlds:f,regions:d,frame:E,update:W,advance:Q,lights:o,casters:n,probes:m,basin:V,trace:A,whale:v,birds:k,telemetry:j,meadow:F,quay:_}}const Tl=e=>A2(ed(e)),I5=(e,t,s)=>S2(ed(e,s),t);function Gp(e,t){e.probes(1);const s=new Set,i=n=>{if(!s.has(n)){s.add(n);for(const r of Object.values(n))r instanceof Ka&&!r.isRenderTargetTexture&&s.add(r);if(n instanceof Z)for(const r of Object.values(n.uniforms))r.value instanceof Ka&&!r.value.isRenderTargetTexture&&s.add(r.value)}},o=n=>{(n instanceof O||n instanceof zh||n instanceof si||n instanceof bn)&&(s.add(n.geometry),Array.isArray(n.material)?n.material.forEach(i):i(n.material),n instanceof vs&&s.add(n))};e.scene.traverse(o),t?.traverse(o),e.quay.release()?.traverse(o),e.meadow.release()?.traverse(o),e.lights.sun.shadow.dispose(),e.scene.environment&&s.add(e.scene.environment);for(const n of s)n.dispose()}const sd='(function(){"use strict";const Q="srgb",ue="srgb-linear",ce="linear",$t="srgb";class Jt{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let n=0,r=s.length;n<r;n++)s[n].call(this,t);t.target=null}}}const q=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function Wt(){const x=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(q[x&255]+q[x>>8&255]+q[x>>16&255]+q[x>>24&255]+"-"+q[t&255]+q[t>>8&255]+"-"+q[t>>16&15|64]+q[t>>24&255]+"-"+q[e&63|128]+q[e>>8&255]+"-"+q[e>>16&255]+q[e>>24&255]+q[i&255]+q[i>>8&255]+q[i>>16&255]+q[i>>24&255]).toLowerCase()}function k(x,t,e){return Math.max(t,Math.min(e,x))}function Ee(x,t){return(x%t+t)%t}function jt(x,t,e){return(1-e)*x+e*t}function Rt(x,t){switch(t.constructor){case Float32Array:return x;case Uint32Array:return x/4294967295;case Uint16Array:return x/65535;case Uint8Array:return x/255;case Int32Array:return Math.max(x/2147483647,-1);case Int16Array:return Math.max(x/32767,-1);case Int8Array:return Math.max(x/127,-1);default:throw new Error("Invalid component type.")}}function H(x,t){switch(t.constructor){case Float32Array:return x;case Uint32Array:return Math.round(x*4294967295);case Uint16Array:return Math.round(x*65535);case Uint8Array:return Math.round(x*255);case Int32Array:return Math.round(x*2147483647);case Int16Array:return Math.round(x*32767);case Int8Array:return Math.round(x*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=k(this.x,t.x,e.x),this.y=k(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=k(this.x,t,e),this.y=k(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(k(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(k(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,h){let l=i[s+0],a=i[s+1],o=i[s+2],u=i[s+3];const d=n[r+0],c=n[r+1],m=n[r+2],y=n[r+3];if(h===0){t[e+0]=l,t[e+1]=a,t[e+2]=o,t[e+3]=u;return}if(h===1){t[e+0]=d,t[e+1]=c,t[e+2]=m,t[e+3]=y;return}if(u!==y||l!==d||a!==c||o!==m){let p=1-h;const g=l*d+a*c+o*m+u*y,z=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const w=Math.sqrt(M),C=Math.atan2(w,g*z);p=Math.sin(p*C)/w,h=Math.sin(h*C)/w}const S=h*z;if(l=l*p+d*S,a=a*p+c*S,o=o*p+m*S,u=u*p+y*S,p===1-h){const w=1/Math.sqrt(l*l+a*a+o*o+u*u);l*=w,a*=w,o*=w,u*=w}}t[e]=l,t[e+1]=a,t[e+2]=o,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,n,r){const h=i[s],l=i[s+1],a=i[s+2],o=i[s+3],u=n[r],d=n[r+1],c=n[r+2],m=n[r+3];return t[e]=h*m+o*u+l*c-a*d,t[e+1]=l*m+o*d+a*u-h*c,t[e+2]=a*m+o*c+h*d-l*u,t[e+3]=o*m-h*u-l*d-a*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,n=t._z,r=t._order,h=Math.cos,l=Math.sin,a=h(i/2),o=h(s/2),u=h(n/2),d=l(i/2),c=l(s/2),m=l(n/2);switch(r){case"XYZ":this._x=d*o*u+a*c*m,this._y=a*c*u-d*o*m,this._z=a*o*m+d*c*u,this._w=a*o*u-d*c*m;break;case"YXZ":this._x=d*o*u+a*c*m,this._y=a*c*u-d*o*m,this._z=a*o*m-d*c*u,this._w=a*o*u+d*c*m;break;case"ZXY":this._x=d*o*u-a*c*m,this._y=a*c*u+d*o*m,this._z=a*o*m+d*c*u,this._w=a*o*u-d*c*m;break;case"ZYX":this._x=d*o*u-a*c*m,this._y=a*c*u+d*o*m,this._z=a*o*m-d*c*u,this._w=a*o*u+d*c*m;break;case"YZX":this._x=d*o*u+a*c*m,this._y=a*c*u+d*o*m,this._z=a*o*m-d*c*u,this._w=a*o*u-d*c*m;break;case"XZY":this._x=d*o*u-a*c*m,this._y=a*c*u-d*o*m,this._z=a*o*m+d*c*u,this._w=a*o*u+d*c*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],h=e[5],l=e[9],a=e[2],o=e[6],u=e[10],d=i+h+u;if(d>0){const c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(o-l)*c,this._y=(n-a)*c,this._z=(r-s)*c}else if(i>h&&i>u){const c=2*Math.sqrt(1+i-h-u);this._w=(o-l)/c,this._x=.25*c,this._y=(s+r)/c,this._z=(n+a)/c}else if(h>u){const c=2*Math.sqrt(1+h-i-u);this._w=(n-a)/c,this._x=(s+r)/c,this._y=.25*c,this._z=(l+o)/c}else{const c=2*Math.sqrt(1+u-i-h);this._w=(r-s)/c,this._x=(n+a)/c,this._y=(l+o)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(k(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,n=t._z,r=t._w,h=e._x,l=e._y,a=e._z,o=e._w;return this._x=i*o+r*h+s*a-n*l,this._y=s*o+r*l+n*h-i*a,this._z=n*o+r*a+i*l-s*h,this._w=r*o-i*h-s*l-n*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,n=this._z,r=this._w;let h=r*t._w+i*t._x+s*t._y+n*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=r,this._x=i,this._y=s,this._z=n,this;const l=1-h*h;if(l<=Number.EPSILON){const c=1-e;return this._w=c*r+e*this._w,this._x=c*i+e*this._x,this._y=c*s+e*this._y,this._z=c*n+e*this._z,this.normalize(),this}const a=Math.sqrt(l),o=Math.atan2(a,h),u=Math.sin((1-e)*o)/a,d=Math.sin(e*o)/a;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class f{constructor(t=0,e=0,i=0){f.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(de.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(de.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,h=t.z,l=t.w,a=2*(r*s-h*i),o=2*(h*e-n*s),u=2*(n*i-r*e);return this.x=e+l*a+r*u-h*o,this.y=i+l*o+h*a-n*u,this.z=s+l*u+n*o-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=k(this.x,t.x,e.x),this.y=k(this.y,t.y,e.y),this.z=k(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=k(this.x,t,e),this.y=k(this.y,t,e),this.z=k(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(k(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,n=t.z,r=e.x,h=e.y,l=e.z;return this.x=s*l-n*h,this.y=n*r-i*l,this.z=i*h-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qt.copy(this).projectOnVector(t),this.sub(Qt)}reflect(t){return this.sub(Qt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(k(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qt=new f,de=new _t;class ot{constructor(t,e,i,s,n,r,h,l,a){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,h,l,a)}set(t,e,i,s,n,r,h,l,a){const o=this.elements;return o[0]=t,o[1]=s,o[2]=h,o[3]=e,o[4]=n,o[5]=l,o[6]=i,o[7]=r,o[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],h=i[3],l=i[6],a=i[1],o=i[4],u=i[7],d=i[2],c=i[5],m=i[8],y=s[0],p=s[3],g=s[6],z=s[1],M=s[4],S=s[7],w=s[2],C=s[5],_=s[8];return n[0]=r*y+h*z+l*w,n[3]=r*p+h*M+l*C,n[6]=r*g+h*S+l*_,n[1]=a*y+o*z+u*w,n[4]=a*p+o*M+u*C,n[7]=a*g+o*S+u*_,n[2]=d*y+c*z+m*w,n[5]=d*p+c*M+m*C,n[8]=d*g+c*S+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],l=t[6],a=t[7],o=t[8];return e*r*o-e*h*a-i*n*o+i*h*l+s*n*a-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],l=t[6],a=t[7],o=t[8],u=o*r-h*a,d=h*l-o*n,c=a*n-r*l,m=e*u+i*d+s*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return t[0]=u*y,t[1]=(s*a-o*i)*y,t[2]=(h*i-s*r)*y,t[3]=d*y,t[4]=(o*e-s*l)*y,t[5]=(s*n-h*e)*y,t[6]=c*y,t[7]=(i*l-a*e)*y,t[8]=(r*e-i*n)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,h){const l=Math.cos(n),a=Math.sin(n);return this.set(i*l,i*a,-i*(l*r+a*h)+r+t,-s*a,s*l,-s*(-a*r+l*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Kt.makeScale(t,e)),this}rotate(t){return this.premultiply(Kt.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kt=new ot;function ke(x){for(let t=x.length-1;t>=0;--t)if(x[t]>=65535)return!0;return!1}function me(x){return document.createElementNS("http://www.w3.org/1999/xhtml",x)}const xe={};function ye(x){x in xe||(xe[x]=!0,console.warn(x))}const pe=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fe=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Te(){const x={enabled:!0,workingColorSpace:ue,spaces:{},convert:function(s,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===$t&&(s.r=nt(s.r),s.g=nt(s.g),s.b=nt(s.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$t&&(s.r=wt(s.r),s.g=wt(s.g),s.b=wt(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?ce:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,r){return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,n){return ye("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),x.workingToColorSpace(s,n)},toWorkingColorSpace:function(s,n){return ye("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),x.colorSpaceToWorking(s,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return x.define({[ue]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:pe,fromXYZ:fe,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Q},outputColorSpaceConfig:{drawingBufferColorSpace:Q}},[Q]:{primaries:t,whitePoint:i,transfer:$t,toXYZ:pe,fromXYZ:fe,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Q}}}),x}const K=Te();function nt(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}function wt(x){return x<.0031308?x*12.92:1.055*Math.pow(x,.41666)-.055}let zt;class Re{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zt===void 0&&(zt=me("canvas")),zt.width=t.width,zt.height=t.height;const s=zt.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zt}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=me("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let r=0;r<n.length;r++)n[r]=nt(n[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nt(e[i]/255)*255):e[i]=nt(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let De=0;class Ie{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:De++}),this.uuid=Wt(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let r=0,h=s.length;r<h;r++)s[r].isDataTexture?n.push(te(s[r].image)):n.push(te(s[r]))}else n=te(s);i.url=n}return e||(t.images[this.uuid]=i),i}}function te(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap?Re.getDataURL(x):x.data?{data:Array.from(x.data),width:x.width,height:x.height,type:x.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ue=0;const ee=new f;class ft extends Jt{constructor(t=ft.DEFAULT_IMAGE,e=ft.DEFAULT_MAPPING,i=1001,s=1001,n=1006,r=1008,h=1023,l=1009,a=ft.DEFAULT_ANISOTROPY,o=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=Wt(),this.name="",this.source=new Ie(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=r,this.anisotropy=a,this.format=h,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ee).x}get height(){return this.source.getSize(ee).y}get depth(){return this.source.getSize(ee).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter \'${e}\' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property \'${e}\' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ft.DEFAULT_IMAGE=null,ft.DEFAULT_MAPPING=300,ft.DEFAULT_ANISOTROPY=1;class Dt{constructor(t=new f(1/0,1/0,1/0),e=new f(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=tt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,h=n.count;r<h;r++)t.isMesh===!0?t.getVertexPosition(r,tt):tt.fromBufferAttribute(n,r),tt.applyMatrix4(t.matrixWorld),this.expandByPoint(tt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lt.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lt.copy(i.boundingBox)),Lt.applyMatrix4(t.matrixWorld),this.union(Lt)}const s=t.children;for(let n=0,r=s.length;n<r;n++)this.expandByObject(s[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tt),tt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(It),qt.subVectors(this.max,It),At.subVectors(t.a,It),Ft.subVectors(t.b,It),St.subVectors(t.c,It),lt.subVectors(Ft,At),ut.subVectors(St,Ft),gt.subVectors(At,St);let e=[0,-lt.z,lt.y,0,-ut.z,ut.y,0,-gt.z,gt.y,lt.z,0,-lt.x,ut.z,0,-ut.x,gt.z,0,-gt.x,-lt.y,lt.x,0,-ut.y,ut.x,0,-gt.y,gt.x,0];return!ie(e,At,Ft,St,qt)||(e=[1,0,0,0,1,0,0,0,1],!ie(e,At,Ft,St,qt))?!1:(Vt.crossVectors(lt,ut),e=[Vt.x,Vt.y,Vt.z],ie(e,At,Ft,St,qt))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const rt=[new f,new f,new f,new f,new f,new f,new f,new f],tt=new f,Lt=new Dt,At=new f,Ft=new f,St=new f,lt=new f,ut=new f,gt=new f,It=new f,qt=new f,Vt=new f,bt=new f;function ie(x,t,e,i,s){for(let n=0,r=x.length-3;n<=r;n+=3){bt.fromArray(x,n);const h=s.x*Math.abs(bt.x)+s.y*Math.abs(bt.y)+s.z*Math.abs(bt.z),l=t.dot(bt),a=e.dot(bt),o=i.dot(bt);if(Math.max(-Math.max(l,a,o),Math.min(l,a,o))>h)return!1}return!0}const Ne=new Dt,Ut=new f,se=new f;class Oe{constructor(t=new f,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ne.setFromPoints(t).getCenter(i);let s=0;for(let n=0,r=t.length;n<r;n++)s=Math.max(s,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ut.subVectors(t,this.center);const e=Ut.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ut,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(se.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ut.copy(t.center).add(se)),this.expandByPoint(Ut.copy(t.center).sub(se))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}class et{constructor(t,e,i,s,n,r,h,l,a,o,u,d,c,m,y,p){et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,h,l,a,o,u,d,c,m,y,p)}set(t,e,i,s,n,r,h,l,a,o,u,d,c,m,y,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=r,g[9]=h,g[13]=l,g[2]=a,g[6]=o,g[10]=u,g[14]=d,g[3]=c,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ct.setFromMatrixColumn(t,0).length(),n=1/Ct.setFromMatrixColumn(t,1).length(),r=1/Ct.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),h=Math.sin(i),l=Math.cos(s),a=Math.sin(s),o=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*o,c=r*u,m=h*o,y=h*u;e[0]=l*o,e[4]=-l*u,e[8]=a,e[1]=c+m*a,e[5]=d-y*a,e[9]=-h*l,e[2]=y-d*a,e[6]=m+c*a,e[10]=r*l}else if(t.order==="YXZ"){const d=l*o,c=l*u,m=a*o,y=a*u;e[0]=d+y*h,e[4]=m*h-c,e[8]=r*a,e[1]=r*u,e[5]=r*o,e[9]=-h,e[2]=c*h-m,e[6]=y+d*h,e[10]=r*l}else if(t.order==="ZXY"){const d=l*o,c=l*u,m=a*o,y=a*u;e[0]=d-y*h,e[4]=-r*u,e[8]=m+c*h,e[1]=c+m*h,e[5]=r*o,e[9]=y-d*h,e[2]=-r*a,e[6]=h,e[10]=r*l}else if(t.order==="ZYX"){const d=r*o,c=r*u,m=h*o,y=h*u;e[0]=l*o,e[4]=m*a-c,e[8]=d*a+y,e[1]=l*u,e[5]=y*a+d,e[9]=c*a-m,e[2]=-a,e[6]=h*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,c=r*a,m=h*l,y=h*a;e[0]=l*o,e[4]=y-d*u,e[8]=m*u+c,e[1]=u,e[5]=r*o,e[9]=-h*o,e[2]=-a*o,e[6]=c*u+m,e[10]=d-y*u}else if(t.order==="XZY"){const d=r*l,c=r*a,m=h*l,y=h*a;e[0]=l*o,e[4]=-u,e[8]=a*o,e[1]=d*u+y,e[5]=r*o,e[9]=c*u-m,e[2]=m*u-c,e[6]=h*o,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pe,t,We)}lookAt(t,e,i){const s=this.elements;return G.subVectors(t,e),G.lengthSq()===0&&(G.z=1),G.normalize(),ct.crossVectors(i,G),ct.lengthSq()===0&&(Math.abs(i.z)===1?G.x+=1e-4:G.z+=1e-4,G.normalize(),ct.crossVectors(i,G)),ct.normalize(),Xt.crossVectors(G,ct),s[0]=ct.x,s[4]=Xt.x,s[8]=G.x,s[1]=ct.y,s[5]=Xt.y,s[9]=G.y,s[2]=ct.z,s[6]=Xt.z,s[10]=G.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],h=i[4],l=i[8],a=i[12],o=i[1],u=i[5],d=i[9],c=i[13],m=i[2],y=i[6],p=i[10],g=i[14],z=i[3],M=i[7],S=i[11],w=i[15],C=s[0],_=s[4],F=s[8],R=s[12],b=s[1],A=s[5],B=s[9],E=s[13],D=s[2],I=s[6],U=s[10],W=s[14],L=s[3],Y=s[7],Z=s[11],X=s[15];return n[0]=r*C+h*b+l*D+a*L,n[4]=r*_+h*A+l*I+a*Y,n[8]=r*F+h*B+l*U+a*Z,n[12]=r*R+h*E+l*W+a*X,n[1]=o*C+u*b+d*D+c*L,n[5]=o*_+u*A+d*I+c*Y,n[9]=o*F+u*B+d*U+c*Z,n[13]=o*R+u*E+d*W+c*X,n[2]=m*C+y*b+p*D+g*L,n[6]=m*_+y*A+p*I+g*Y,n[10]=m*F+y*B+p*U+g*Z,n[14]=m*R+y*E+p*W+g*X,n[3]=z*C+M*b+S*D+w*L,n[7]=z*_+M*A+S*I+w*Y,n[11]=z*F+M*B+S*U+w*Z,n[15]=z*R+M*E+S*W+w*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],h=t[5],l=t[9],a=t[13],o=t[2],u=t[6],d=t[10],c=t[14],m=t[3],y=t[7],p=t[11],g=t[15];return m*(+n*l*u-s*a*u-n*h*d+i*a*d+s*h*c-i*l*c)+y*(+e*l*c-e*a*d+n*r*d-s*r*c+s*a*o-n*l*o)+p*(+e*a*u-e*h*c-n*r*u+i*r*c+n*h*o-i*a*o)+g*(-s*h*o-e*l*u+e*h*d+s*r*u-i*r*d+i*l*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],l=t[6],a=t[7],o=t[8],u=t[9],d=t[10],c=t[11],m=t[12],y=t[13],p=t[14],g=t[15],z=u*p*a-y*d*a+y*l*c-h*p*c-u*l*g+h*d*g,M=m*d*a-o*p*a-m*l*c+r*p*c+o*l*g-r*d*g,S=o*y*a-m*u*a+m*h*c-r*y*c-o*h*g+r*u*g,w=m*u*l-o*y*l-m*h*d+r*y*d+o*h*p-r*u*p,C=e*z+i*M+s*S+n*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/C;return t[0]=z*_,t[1]=(y*d*n-u*p*n-y*s*c+i*p*c+u*s*g-i*d*g)*_,t[2]=(h*p*n-y*l*n+y*s*a-i*p*a-h*s*g+i*l*g)*_,t[3]=(u*l*n-h*d*n-u*s*a+i*d*a+h*s*c-i*l*c)*_,t[4]=M*_,t[5]=(o*p*n-m*d*n+m*s*c-e*p*c-o*s*g+e*d*g)*_,t[6]=(m*l*n-r*p*n-m*s*a+e*p*a+r*s*g-e*l*g)*_,t[7]=(r*d*n-o*l*n+o*s*a-e*d*a-r*s*c+e*l*c)*_,t[8]=S*_,t[9]=(m*u*n-o*y*n-m*i*c+e*y*c+o*i*g-e*u*g)*_,t[10]=(r*y*n-m*h*n+m*i*a-e*y*a-r*i*g+e*h*g)*_,t[11]=(o*h*n-r*u*n-o*i*a+e*u*a+r*i*c-e*h*c)*_,t[12]=w*_,t[13]=(o*y*s-m*u*s+m*i*d-e*y*d-o*i*p+e*u*p)*_,t[14]=(m*h*s-r*y*s-m*i*l+e*y*l+r*i*p-e*h*p)*_,t[15]=(r*u*s-o*h*s+o*i*l-e*u*l-r*i*d+e*h*d)*_,this}scale(t){const e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,h=t.y,l=t.z,a=n*r,o=n*h;return this.set(a*r+i,a*h-s*l,a*l+s*h,0,a*h+s*l,o*h+i,o*l-s*r,0,a*l-s*h,o*l+s*r,n*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,n=e._x,r=e._y,h=e._z,l=e._w,a=n+n,o=r+r,u=h+h,d=n*a,c=n*o,m=n*u,y=r*o,p=r*u,g=h*u,z=l*a,M=l*o,S=l*u,w=i.x,C=i.y,_=i.z;return s[0]=(1-(y+g))*w,s[1]=(c+S)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(c-S)*C,s[5]=(1-(d+g))*C,s[6]=(p+z)*C,s[7]=0,s[8]=(m+M)*_,s[9]=(p-z)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let n=Ct.set(s[0],s[1],s[2]).length();const r=Ct.set(s[4],s[5],s[6]).length(),h=Ct.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],it.copy(this);const a=1/n,o=1/r,u=1/h;return it.elements[0]*=a,it.elements[1]*=a,it.elements[2]*=a,it.elements[4]*=o,it.elements[5]*=o,it.elements[6]*=o,it.elements[8]*=u,it.elements[9]*=u,it.elements[10]*=u,e.setFromRotationMatrix(it),i.x=n,i.y=r,i.z=h,this}makePerspective(t,e,i,s,n,r,h=2e3,l=!1){const a=this.elements,o=2*n/(e-t),u=2*n/(i-s),d=(e+t)/(e-t),c=(i+s)/(i-s);let m,y;if(l)m=n/(r-n),y=r*n/(r-n);else if(h===2e3)m=-(r+n)/(r-n),y=-2*r*n/(r-n);else if(h===2001)m=-r/(r-n),y=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return a[0]=o,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=u,a[9]=c,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=y,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,n,r,h=2e3,l=!1){const a=this.elements,o=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),c=-(i+s)/(i-s);let m,y;if(l)m=1/(r-n),y=r/(r-n);else if(h===2e3)m=-2/(r-n),y=-(r+n)/(r-n);else if(h===2001)m=-1/(r-n),y=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return a[0]=o,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=u,a[9]=0,a[13]=c,a[2]=0,a[6]=0,a[10]=m,a[14]=y,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ct=new f,it=new et,Pe=new f(0,0,0),We=new f(1,1,1),ct=new f,Xt=new f,G=new f,ge=new et,be=new _t;class vt{constructor(t=0,e=0,i=0,s=vt.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,n=s[0],r=s[4],h=s[8],l=s[1],a=s[5],o=s[9],u=s[2],d=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(k(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,c),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-k(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(h,c),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(k(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-k(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(k(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-o,a),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(h,c));break;case"XZY":this._z=Math.asin(-k(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(h,n)):(this._x=Math.atan2(-o,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ge.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ge,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return be.setFromEuler(this),this.setFromQuaternion(be,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vt.DEFAULT_ORDER="XYZ";class Le{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qe=0;const Me=new f,Bt=new _t,at=new et,Yt=new f,Nt=new f,Ve=new f,Xe=new _t,_e=new f(1,0,0),we=new f(0,1,0),ze=new f(0,0,1),Ae={type:"added"},ve={type:"removed"},Et={type:"childadded",child:null},ne={type:"childremoved",child:null};class dt extends Jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qe++}),this.uuid=Wt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const t=new f,e=new vt,i=new _t,s=new f(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new ot}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Le,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bt.setFromAxisAngle(t,e),this.quaternion.multiply(Bt),this}rotateOnWorldAxis(t,e){return Bt.setFromAxisAngle(t,e),this.quaternion.premultiply(Bt),this}rotateX(t){return this.rotateOnAxis(_e,t)}rotateY(t){return this.rotateOnAxis(we,t)}rotateZ(t){return this.rotateOnAxis(ze,t)}translateOnAxis(t,e){return Me.copy(t).applyQuaternion(this.quaternion),this.position.add(Me.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_e,t)}translateY(t){return this.translateOnAxis(we,t)}translateZ(t){return this.translateOnAxis(ze,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(at.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yt.copy(t):Yt.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Nt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?at.lookAt(Nt,Yt,this.up):at.lookAt(Yt,Nt,this.up),this.quaternion.setFromRotationMatrix(at),s&&(at.extractRotation(s.matrixWorld),Bt.setFromRotationMatrix(at),this.quaternion.premultiply(Bt.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can\'t be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ae),Et.child=t,this.dispatchEvent(Et),Et.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ve),ne.child=t,this.dispatchEvent(ne),ne.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),at.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),at.multiply(t.parent.matrixWorld)),t.applyMatrix4(at),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ae),Et.child=t,this.dispatchEvent(Et),Et.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nt,t,Ve),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nt,Xe,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(h,l){return h[l.uuid]===void 0&&(h[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const l=h.shapes;if(Array.isArray(l))for(let a=0,o=l.length;a<o;a++){const u=l[a];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let l=0,a=this.material.length;l<a;l++)h.push(n(t.materials,this.material[l]));s.material=h}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){const l=this.animations[h];s.animations.push(n(t.animations,l))}}if(e){const h=r(t.geometries),l=r(t.materials),a=r(t.textures),o=r(t.images),u=r(t.shapes),d=r(t.skeletons),c=r(t.animations),m=r(t.nodes);h.length>0&&(i.geometries=h),l.length>0&&(i.materials=l),a.length>0&&(i.textures=a),o.length>0&&(i.images=o),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),c.length>0&&(i.animations=c),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(h){const l=[];for(const a in h){const o=h[a];delete o.metadata,l.push(o)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}dt.DEFAULT_UP=new f(0,1,0),dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fe={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mt={h:0,s:0,l:0},Ht={h:0,s:0,l:0};function re(x,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?x+(t-x)*6*e:e<1/2?t:e<2/3?x+(t-x)*6*(2/3-e):x}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Q){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,K.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=K.workingColorSpace){return this.r=t,this.g=e,this.b=i,K.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=K.workingColorSpace){if(t=Ee(t,1),e=k(e,0,1),i=k(i,0,1),e===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=re(r,n,t+1/3),this.g=re(r,n,t),this.b=re(r,n,t-1/3)}return K.colorSpaceToWorking(this,s),this}setStyle(t,e=Q){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let n;const r=s[1],h=s[2];switch(r){case"rgb":case"rgba":if(n=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(h))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(h))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(h))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const n=s[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Q){const i=Fe[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nt(t.r),this.g=nt(t.g),this.b=nt(t.b),this}copyLinearToSRGB(t){return this.r=wt(t.r),this.g=wt(t.g),this.b=wt(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Q){return K.workingToColorSpace(V.copy(this),t),Math.round(k(V.r*255,0,255))*65536+Math.round(k(V.g*255,0,255))*256+Math.round(k(V.b*255,0,255))}getHexString(t=Q){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=K.workingColorSpace){K.workingToColorSpace(V.copy(this),e);const i=V.r,s=V.g,n=V.b,r=Math.max(i,s,n),h=Math.min(i,s,n);let l,a;const o=(h+r)/2;if(h===r)l=0,a=0;else{const u=r-h;switch(a=o<=.5?u/(r+h):u/(2-r-h),r){case i:l=(s-n)/u+(s<n?6:0);break;case s:l=(n-i)/u+2;break;case n:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=a,t.l=o,t}getRGB(t,e=K.workingColorSpace){return K.workingToColorSpace(V.copy(this),e),t.r=V.r,t.g=V.g,t.b=V.b,t}getStyle(t=Q){K.workingToColorSpace(V.copy(this),t);const e=V.r,i=V.g,s=V.b;return t!==Q?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mt),this.setHSL(mt.h+t,mt.s+e,mt.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mt),t.getHSL(Ht);const i=jt(mt.h,Ht.h,e),s=jt(mt.s,Ht.s,e),n=jt(mt.l,Ht.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const V=new Zt;Zt.NAMES=Fe;const N=new f,Gt=new st;let Ye=0;class xt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ye++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix3(t),this.setXY(e,Gt.x,Gt.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)N.fromBufferAttribute(this,e),N.applyMatrix3(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)N.fromBufferAttribute(this,e),N.applyMatrix4(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)N.fromBufferAttribute(this,e),N.applyNormalMatrix(t),this.setXYZ(e,N.x,N.y,N.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)N.fromBufferAttribute(this,e),N.transformDirection(t),this.setXYZ(e,N.x,N.y,N.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rt(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=H(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rt(e,this.array)),e}setX(t,e){return this.normalized&&(e=H(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rt(e,this.array)),e}setY(t,e){return this.normalized&&(e=H(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=H(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rt(e,this.array)),e}setW(t,e){return this.normalized&&(e=H(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=H(e,this.array),i=H(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=H(e,this.array),i=H(i,this.array),s=H(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=H(e,this.array),i=H(i,this.array),s=H(s,this.array),n=H(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class He extends xt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ze extends xt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ge extends xt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $e=0;const J=new et,ae=new dt,kt=new f,$=new Dt,Ot=new Dt,O=new f;class he extends Jt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$e++}),this.uuid=Wt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ke(t)?Ze:He)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new ot().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return J.makeRotationFromQuaternion(t),this.applyMatrix4(J),this}rotateX(t){return J.makeRotationX(t),this.applyMatrix4(J),this}rotateY(t){return J.makeRotationY(t),this.applyMatrix4(J),this}rotateZ(t){return J.makeRotationZ(t),this.applyMatrix4(J),this}translate(t,e,i){return J.makeTranslation(t,e,i),this.applyMatrix4(J),this}scale(t,e,i){return J.makeScale(t,e,i),this.applyMatrix4(J),this}lookAt(t){return ae.lookAt(t),ae.updateMatrix(),this.applyMatrix4(ae.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kt).negate(),this.translate(kt.x,kt.y,kt.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,n=t.length;s<n;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ge(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const n=t[s];e.setXYZ(s,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const n=e[i];$.setFromBufferAttribute(n),this.morphTargetsRelative?(O.addVectors(this.boundingBox.min,$.min),this.boundingBox.expandByPoint(O),O.addVectors(this.boundingBox.max,$.max),this.boundingBox.expandByPoint(O)):(this.boundingBox.expandByPoint($.min),this.boundingBox.expandByPoint($.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(\'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.\',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);return}if(t){const i=this.boundingSphere.center;if($.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const h=e[n];Ot.setFromBufferAttribute(h),this.morphTargetsRelative?(O.addVectors($.min,Ot.min),$.expandByPoint(O),O.addVectors($.max,Ot.max),$.expandByPoint(O)):($.expandByPoint(Ot.min),$.expandByPoint(Ot.max))}$.getCenter(i);let s=0;for(let n=0,r=t.count;n<r;n++)O.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(O));if(e)for(let n=0,r=e.length;n<r;n++){const h=e[n],l=this.morphTargetsRelative;for(let a=0,o=h.count;a<o;a++)O.fromBufferAttribute(h,a),l&&(kt.fromBufferAttribute(t,a),O.add(kt)),s=Math.max(s,i.distanceToSquared(O))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error(\'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.\',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),h=[],l=[];for(let F=0;F<i.count;F++)h[F]=new f,l[F]=new f;const a=new f,o=new f,u=new f,d=new st,c=new st,m=new st,y=new f,p=new f;function g(F,R,b){a.fromBufferAttribute(i,F),o.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),d.fromBufferAttribute(n,F),c.fromBufferAttribute(n,R),m.fromBufferAttribute(n,b),o.sub(a),u.sub(a),c.sub(d),m.sub(d);const A=1/(c.x*m.y-m.x*c.y);isFinite(A)&&(y.copy(o).multiplyScalar(m.y).addScaledVector(u,-c.y).multiplyScalar(A),p.copy(u).multiplyScalar(c.x).addScaledVector(o,-m.x).multiplyScalar(A),h[F].add(y),h[R].add(y),h[b].add(y),l[F].add(p),l[R].add(p),l[b].add(p))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let F=0,R=z.length;F<R;++F){const b=z[F],A=b.start,B=b.count;for(let E=A,D=A+B;E<D;E+=3)g(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const M=new f,S=new f,w=new f,C=new f;function _(F){w.fromBufferAttribute(s,F),C.copy(w);const R=h[F];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),S.crossVectors(C,R);const A=S.dot(l[F])<0?-1:1;r.setXYZW(F,M.x,M.y,M.z,A)}for(let F=0,R=z.length;F<R;++F){const b=z[F],A=b.start,B=b.count;for(let E=A,D=A+B;E<D;E+=3)_(t.getX(E+0)),_(t.getX(E+1)),_(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,c=i.count;d<c;d++)i.setXYZ(d,0,0,0);const s=new f,n=new f,r=new f,h=new f,l=new f,a=new f,o=new f,u=new f;if(t)for(let d=0,c=t.count;d<c;d+=3){const m=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),n.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),o.subVectors(r,n),u.subVectors(s,n),o.cross(u),h.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),a.fromBufferAttribute(i,p),h.add(o),l.add(o),a.add(o),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,a.x,a.y,a.z)}else for(let d=0,c=e.count;d<c;d+=3)s.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),o.subVectors(r,n),u.subVectors(s,n),o.cross(u),i.setXYZ(d+0,o.x,o.y,o.z),i.setXYZ(d+1,o.x,o.y,o.z),i.setXYZ(d+2,o.x,o.y,o.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)O.fromBufferAttribute(t,e),O.normalize(),t.setXYZ(e,O.x,O.y,O.z)}toNonIndexed(){function t(h,l){const a=h.array,o=h.itemSize,u=h.normalized,d=new a.constructor(l.length*o);let c=0,m=0;for(let y=0,p=l.length;y<p;y++){h.isInterleavedBufferAttribute?c=l[y]*h.data.stride+h.offset:c=l[y]*o;for(let g=0;g<o;g++)d[m++]=a[c++]}return new xt(d,o,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,i=this.index.array,s=this.attributes;for(const h in s){const l=s[h],a=t(l,i);e.setAttribute(h,a)}const n=this.morphAttributes;for(const h in n){const l=[],a=n[h];for(let o=0,u=a.length;o<u;o++){const d=a[o],c=t(d,i);l.push(c)}e.morphAttributes[h]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let h=0,l=r.length;h<l;h++){const a=r[h];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const a=i[l];t.data.attributes[l]=a.toJSON(t.data)}const s={};let n=!1;for(const l in this.morphAttributes){const a=this.morphAttributes[l],o=[];for(let u=0,d=a.length;u<d;u++){const c=a[u];o.push(c.toJSON(t.data))}o.length>0&&(s[l]=o,n=!0)}n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const a in s){const o=s[a];this.setAttribute(a,o.clone(e))}const n=t.morphAttributes;for(const a in n){const o=[],u=n[a];for(let d=0,c=u.length;d<c;d++)o.push(u[d].clone(e));this.morphAttributes[a]=o}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let a=0,o=r.length;a<o;a++){const u=r[a];this.addGroup(u.start,u.count,u.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");const Je=["vale","rift","tide","ember","relay","solar"];function je(x){return x==="relay"||x==="solar"}new f(0,1,0),new f(0,0,1);const Tt=(x=0,t=0,e=0)=>new f(x,t,e),Pt={vale:185,rift:86,tide:225,ember:140,relay:42,solar:20};Tt(.67,.69,.24).normalize(),Tt(-2230,1090,-1980);const Mt=Tt(.28,.4,.873).normalize(),Se=Tt(1,0,.05).projectOnPlane(Mt).normalize().clone().negate(),Qe=Mt.clone().cross(Se).normalize();new _t().setFromRotationMatrix(new et().makeBasis(Qe,Mt,Se)).clone().invert();const oe=Pt.ember+1.7;Mt.clone().multiplyScalar(oe);function Ke(x,t,e,i){const s=Mt.x*x+Mt.y*t+Mt.z*e;if(s<.945)return i;const n=oe*Math.sqrt(Math.max(0,1/(s*s)-1));if(n>43)return i;const r=Math.max(0,Math.min(1,(n-25)/18)),h=oe/s-Pt.ember;return h+(i-h)*r*r*(3-2*r)}const ti=Math.PI*2,ei=x=>Math.min(1,Math.max(0,x)),P=(x,t,e)=>x+(t-x)*e,T=(x,t,e)=>{const i=ei((e-x)/(t-x));return i*i*(3-2*i)};class ii{constructor(t){this.state=t}state;unit(){return this.state=Math.imul(1664525,this.state)+1013904223>>>0,this.state/4294967296}between(t,e){return t+(e-t)*this.unit()}azimuth(){return ti*this.unit()}sign(){return this.unit()>.5?1:-1}choose(t){return t[this.unit()*t.length|0]}}const si=new ii(89),ni=Float32Array.from({length:32768},()=>si.unit()*2-1);function yt(x,t,e){return ni[(x&31)<<10|(t&31)<<5|e&31]}function ht(x,t,e){const i=Math.floor(x),s=Math.floor(t),n=Math.floor(e);return x-=i,t-=s,e-=n,x=x*x*(3-2*x),t=t*t*(3-2*t),e=e*e*(3-2*e),P(P(P(yt(i,s,n),yt(i+1,s,n),x),P(yt(i,s+1,n),yt(i+1,s+1,n),x),t),P(P(yt(i,s,n+1),yt(i+1,s,n+1),x),P(yt(i,s+1,n+1),yt(i+1,s+1,n+1),x),t),e)}function ri(x,t,e,i){const s=Pt[x],r=(s+(x==="tide"?-18:0))/Math.max(.001,e),h=t*r,l=i*r,a=h*h+l*l,o=x==="vale"?39:x==="tide"?32:27.5,u=e>.1&&a<o*o;if(u&&x!=="ember")return r-s;const d=ht(t*3+2,e*3-1,i*3),c=ht(e*9.7+2,i*9.7,t*9.7-3),m=ht(t*23,e*23+2,i*23),y=ht(t*52-3,i*52,e*52+3);let p=0;if(x==="vale"){const g=1-Math.abs(ht(t*6+c*.5+2,e*6-1,i*6));if(p=Math.max(-5.05,d*15+c*6+Math.max(0,g-.42)**2*29+m*3.5+y*1.45),e>.76){const z=Math.sqrt(a);if(z<112){let M=(p+s)*e-s;M=P(.4+c*1.2+m*.8,M,T(40,76,z));const S=h*.8352+l*.55,w=h*.55-l*.8352,C=T(54,63,w+m*2)*(1-T(70,91,w))*(1-T(7,23,Math.abs(S+c*3))),_=Math.hypot(S/10,(w-50)/11)+y*.067,F=1-T(1.04,1.51,_);M=P(M,Math.max(-.12,M),F),M=P(M,-1.56,1-T(.61,1.04,_)),M=P(M,15.5+c*2.5+m*1.2,C);const R=1-T(4,20,Math.hypot((h+39)*.82,l+50)),b=1-T(1,24,Math.hypot(h-56,(l+16)*.9));M=P(M,13+c*5+y*2+m*4,R),M=P(M,9+c*5+m*3,b),M=Math.max(M,(s-5.05)*e-s),p=P(r-s,Math.min(34,(M+s)/e-s),T(o,46,z))}}return p}else if(x==="rift"){const g=Math.min(Math.abs(t+i*.22-.38+c*.08),Math.abs(t*.22+e*.36-i-.08+m*.065),Math.abs(e-i*.16-.16+c*.075)),z=d*6+c*6+m*3+y*1.4;p=P(-13+y*.6,z+2,T(.015,.087,g))}else if(x==="ember"){if(u)return r-s;const g=Math.abs(ht(t*4.7+c*.26,e*4.7,i*4.7-5+d*.28));p=P(-3.2,Math.max(0,d*9+c*3+1.8)+m*1.5+y*.5,T(.045,.25,g)),p=Ke(t,e,i,p)}else p=Math.min(-7,-19+d*7+c*6+m*3.8+y*1.2);return e>.4&&a<2704?P(r-s,p,T(o,o+16,Math.sqrt(a))):p}const v=x=>new Zt(x),ai=v(7835714),hi=v(3431227),oi=v(12757586),li=v(4537417),Ce=v(11043176),ui=v(5863284),ci=v(1326673),di=v(5530505),mi=v(2564930),xi=v(10797766),yi=v(2170160),pi=v(7945260),fi=v(3688027),gi=v(4619901),bi=v(1386553);function Mi(x,t,e,i){const s=Pt[x],n=t.length(),r=t.dot(e)/n,h=t.x/n,l=t.y/n,a=t.z/n,o=n-s,u=ht(h*5,l*5,a*5),d=ht(t.x*.27,t.y*.27,t.z*.27);if(x==="vale"){const c=.53+u*.42+ht(t.x*.09,t.y*.09,t.z*.09)*.43+d*.21;i.copy(hi).lerp(ai,T(.15,.7,c)).lerp(oi,T(.6,1.44,c));const m=T(.11,.38,1-r+d*.12);if(i.lerp(li,m).lerp(Ce,m*(.43+u*.15+d*.34)),i.lerp(ui,T(-2.5,-5,o)).lerp(ci,T(-4.82,-5.01,o)),t.y>s-5){const y=Math.hypot(t.x,t.z),p=Math.hypot(t.x,t.z+24),g=Math.min(y-7.2,p-7.3,t.z>-24&&t.z<0?Math.abs(t.x)-1.6:40);i.lerp(Ce,T(1.8,-.9,g)*.79),i.multiplyScalar(.48+T(-2,1.4,g)*.52)}}else x==="rift"?(i.copy(mi).lerp(di,.45+u*.25+d*.23),i.lerp(xi,T(.68,.98,r)*T(1,12,o+4*d)*.63)):x==="ember"?(i.copy(yi).lerp(fi,T(.2,1,.43+u*.51+d*.3)),i.lerp(pi,T(1.1,.51,r)*.63+T(0,-3,o)*.31)):i.copy(bi).lerp(gi,T(.1,1,r)*(.58+d*.23+u*.19));i.multiplyScalar(1+d*.11)}const Be=[[0,1,1,2],[0,-1,2,1],[1,1,2,0],[1,-1,0,2],[2,1,0,1],[2,-1,1,0]];function le(x){const t=Math.abs(x);return t<=.5?x*.5:Math.sign(x)*(t*1.5-.5)}function _i(x,t){const e=Pt[x],i=[64,96,128][t],s=i+1,n=i*i*6+2,r=new Float32Array(n*3),h=new Float32Array(n*3),l=new Float32Array(s*s*6),a=new Uint32Array(s*s*6),o=new Map,u=[0,0,0],d=Tt();let c=0,m=e,y=e;for(let b=0;b<6;b++){const[A,B,E,D]=Be[b];u[A]=B===1?i:0;for(let I=0;I<=i;I++)for(let U=0;U<=i;U++){u[E]=U,u[D]=I;const W=(b*s+I)*s+U;d.set(le(u[0]*2/i-1),le(u[1]*2/i-1),le(u[2]*2/i-1));const L=d.length();d.multiplyScalar(1/L);const Y=e+ri(x,d.x,d.y,d.z);if(m=Math.min(m,Y),y=Math.max(y,Y),l[W]=L/Y,!U||!I||U===i||I===i){const Z=(u[0]*s+u[1])*s+u[2],X=o.get(Z);if(X!==void 0){a[W]=X;continue}o.set(Z,c)}a[W]=c,d.multiplyScalar(Y).toArray(r,3*c++)}}const p=new he;p.setAttribute("position",new xt(r,3));const g=[{angle:Math.PI/4,end:0},{angle:Math.atan(1/.625),end:0},{angle:Math.atan(4),end:0},{angle:Math.PI/2,end:0},{angle:Math.PI,end:0}];function z(b){const A=n>65535?new Uint32Array((i/b)**2*36):new Uint16Array((i/b)**2*36);let B=0;for(let E=0;E<(b===1?5:1);E++){for(let D=0;D<6;D++)for(let I=0;I<i;I+=b)for(let U=0;U<i;U+=b){if(b===1){const pt=Be[D][2]===1?U:I;if((D===2?0:D===3?4:pt>=i*.875?1:pt>=i*.75?2:pt>=i*.5?3:4)!==E)continue}const W=(D*s+I)*s+U,L=a[W],Y=a[W+b],Z=a[W+b*s],X=a[W+b*s+b];(U+I)/b&1?(A[B++]=L,A[B++]=Y,A[B++]=Z,A[B++]=Y,A[B++]=X,A[B++]=Z):(A[B++]=L,A[B++]=Y,A[B++]=X,A[B++]=L,A[B++]=X,A[B++]=Z)}b===1&&(g[E].end=B)}return A}const M=z(1);p.setIndex(new xt(M,1)),p.computeVertexNormals();const S=Tt(),w=new Zt,C=p.getAttribute("normal");for(let b=0;b<n;b++)d.fromArray(r,b*3),S.fromBufferAttribute(C,b),Mi(x,d,S,w),w.toArray(h,3*b);const _=new Float32Array(n*4),F=new Uint8Array(n*4),R=new Int8Array(n*3);F.fill(255);for(let b=1,A=0;b<=4;b*=2,A++)for(let B=0;B<6;B++)for(let E=0;E<=i;E+=b)for(let D=0;D<=i;D+=b){const I=D/b,U=E/b;if(!((I|U)&1))continue;const W=(B*s+E)*s+D,L=a[W],Y=(I>>1)+(U>>1)&1?-1:1,Z=b*((I&1)+(U&1)*Y*s),X=a[W-Z]*3,pt=a[W+Z]*3;for(let j=0;j<3;j++)_[L*4+j]=(r[X+j]+r[pt+j])*.5,F[L*4+j]=Math.round((h[X+j]+h[pt+j])*127.5),R[L*3+j]=Math.round((C.array[X+j]+C.array[pt+j])*63.5);_[L*4+3]=(d.fromArray(r,X).length()+d.fromArray(r,pt).length())*.5,F[L*4+3]=85*A}return{n:i,minR:m,maxR:y,bands:g,arrays:{position:r,albedo:h,normals:C.array,goal:_,paint:F,normGoal:R,inverseRadius:l,faces:M,half:z(2),quarter:z(4),eighth:z(8)}}}self.onmessage=({data:x})=>{for(const t of Je){if(je(t))continue;const e=_i(t,x),i=Object.values(e.arrays).map(s=>s.buffer);self.postMessage({id:t,shape:e},{transfer:i})}self.close()}})();\n',Pl=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",sd],{type:"text/javascript;charset=utf-8"});function Zp(e){let t;try{if(t=Pl&&(self.URL||self.webkitURL).createObjectURL(Pl),!t)throw"";const s=new Worker(t,{name:e?.name});return s.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),s}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(sd),{name:e?.name})}}function E5(e){const t=new Map;let s;function i(){s?.terminate(),s=void 0,t.clear()}try{s=new Zp({name:"Observatory survey"}),s.onmessage=({data:o})=>{s&&t.set(o.id,o.shape)},s.onerror=o=>{o.preventDefault(),i()},s.postMessage(e)}catch{i()}return{quality:e,maps:t,stop:i}}const Kp=5.8,pn=b(),hs=b(),Oi=b(),ri=b(),Ce=b(),p1=b(),Jp=b(),Fl=b(),Wn=new K,id=e=>jt(e,0,.34)*(1-jt(e,.34,1)),od=e=>jt(e,.17,1),t4=Array.from({length:192},(e,t)=>t+1).sort((e,t)=>e%24-t%24).map(e=>e/320);function e4(e,t,s,i,o,n,r,a){const c=b(1,0,0).applyQuaternion(s).projectOnPlane(i);c.lengthSq()<.001&&c.copy(ls).applyQuaternion(s).projectOnPlane(i),c.normalize();const l=b(),h=b(),u=b(),d=b();let f=1/0;const p=()=>{let m=0;for(const y of t4){l.copy(t).addScaledVector(i,n*od(y)).addScaledVector(h,id(y));const g=o+r*y,v=S0(e,l,i,s,g);if(m=Math.max(m,-v*.5,Mn(e,l,s,i,d,v,u,g)),m>=Math.min(f,.045))return!1}return f=m,a.copy(h),f<.023};if(p())return!0;for(const m of[16,23,10,28])for(const y of[0,1.5,-1.5,7,14])for(let g=0;g<16;g++)if(h.copy(c).applyAxisAngle(i,g*5*Math.PI/8).multiplyScalar(m).addScaledVector(i,y),p())return!0;return Number.isFinite(f)}function Ra(e,t){return pn.copy(e),t&&pn.sub(t.center),{body:t?.id??null,offset:pn.toArray()}}function on(e,t,s){return s.fromArray(e.offset),e.body&&s.add(t.find(i=>i.id===e.body).center),s}function nd(e){return[{body:null,center:ie,exclusion:E0+190},...e.map(t=>({body:t,center:t.center,exclusion:t.radius+($t(t.id)?60:74)}))]}function s4(e,t,s){const i=[t,s],o=nd(e),n=b(),r=b(),a=b();for(let c=0;c+1<i.length&&i.length<32;){on(i[c],e,n),on(i[c+1],e,r);const l=Oi.subVectors(r,n).length();if(l<1){c++;continue}Oi.divideScalar(l);let h=!1;for(const u of o){const d=pn.subVectors(u.center,n).dot(Oi);if(d<1||d>l-1)continue;hs.copy(n).addScaledVector(Oi,d).sub(u.center);const f=hs.length();if(!(f>=u.exclusion+5)){f<3&&(a.set(0,1,0),Math.abs(Oi.y)>.85&&a.set(0,0,1),hs.copy(a).addScaledVector(Oi,-a.dot(Oi))),hs.setLength(u.exclusion+49).add(u.center),i.splice(c+1,0,Ra(hs,u.body)),h=!0;break}}h||c++}return i}class cr{constructor(t,s){this.worlds=t,this.data=s,this.target=t.find(o=>o.id===s.to),this.shells=nd(t),s.plotted??=s.path.map(o=>on(o,t,b()).toArray()),this.curve=new xs(s.plotted.map(o=>b(...o))),this.curve.arcLengthDivisions=384*(s.path.length-1);const i=this.curve.getLength();s.flight||(s.flight=at(2.9+i/160,3,50))}worlds;data;target;curve;shells;static plot(t,s,i,o,n,r,a=0,c=!1){const l=i.distanceTo(s.center)-s.radius,h=i.distanceTo(ie)-E0,u=h<238,d=l<107,f=Ra(i,d?s:null),p=xe(s,i,b());if($t(s.id)){const M=pn.subVectors(i,s.center);(M.y<s.radius-2||Math.abs(M.x)>11||Math.abs(M.z-Vd[s.id])>11)&&(p.copy(M).normalize(),p.lengthSq()<.01&&p.copy(Y))}const m=b();let y=0,g=!1;if(ri.copy(i),u){p.copy(i).sub(ie).normalize(),p.lengthSq()<.01&&p.copy(Y);const M=240-h;ri.addScaledVector(p,M),y=at(.8+M/64,.9,4.75),m.copy(o).projectOnPlane(p).multiplyScalar(.17).clampLength(0,y*21)}else if(d){const M=110-l;if(ri.addScaledVector(p,M),y=at(M/33+.6,.9,3.9),m.copy(o).sub(s.velocity).multiplyScalar(.26).clampLength(0,Math.max(0,l-15)*.25),r&&l<43&&!Ps(s,i,13)&&ln(s,i,p,a)){if(!e4(s,i,r,p,a,M,y,m))return;g=!0}}else o.length()>5&&(y=.75,m.copy(o).multiplyScalar(y*.5).clampLength(0,Math.min(82,l-89,h-204)),ri.add(m),m.set(0,0,0));const v=Ra(ri,d?s:null),x=Ra(c?a0(n.center,ri):Bs(n,ri).add(Fl.set(0,96,88)),n),w=s4(t,v,x);return new cr(t,{start:f,path:w,to:n.id,...c?{corona:!0}:{},age:0,lift:y,rising:d||u,...g?{skirt:!0}:{},flight:0,coast:m.toArray()})}advance(t,s,i,o,n){const r=this.data,a=Jp.copy(s),c=this.target;r.age+=t;const l=r.age-r.lift,h=at(l/r.flight,0,1),u=r.corona?0:at((l-r.flight)/Kp,0,1),d=Bs(c,ri);if(l<0){const x=r.age/r.lift,w=r.skirt?od(x):r.rising||r.start.body?jt(x,0,1):x*(2-x);on(r.start,this.worlds,s),on(r.path[0],this.worlds,hs),s.lerp(hs,w),s.addScaledVector(pn.fromArray(r.coast),r.skirt?id(x):4*x*(1-x))}else if(h<1){for(let M=0;M<r.path.length;M++)on(r.path[M],this.worlds,this.curve.points[M]);r.corona&&a0(c.center,this.curve.points[r.path.length-1]);const x=Math.min(.25,1.45/r.flight),w=h<x?h*h/(2*x):h>1-x?1-x-(1-h)**2/(2*x):h-x*.5;r.corona&&r.path.length===2?s.lerpVectors(this.curve.points[0],this.curve.points[1],w/(1-x)):this.curve.getPointAt(w/(1-x),s);for(const{center:M,exclusion:k}of this.shells)s.distanceToSquared(M)>=k**2||(hs.copy(s).sub(M),hs.lengthSq()<1e-4&&hs.copy(Y),s.copy(hs.setLength(k)).add(M))}else if(r.corona)a0(c.center,s);else{const x=96*(1-jt(u,.055,1)),w=88*(1-jt(u,0,.78));s.copy(d).add(Fl.set(0,x,w))}if(o.subVectors(s,a).multiplyScalar(1/Math.max(t,1e-6)),r.skirt&&r.age<r.lift*.6)return!1;const f=jt(h,.77,1);if(Ce.copy(c.center),r.corona||Ce.addScaledVector(Y,-c.radius*.09).lerp(d,f),Ce.sub(s).normalize(),u>0)Ce.copy(ls).addScaledVector(Y,-1.0909090909090908*(1-jt(u,.42,.87))).normalize();else if(!r.corona||h<1){Math.hypot(Ce.x,Ce.z)<.08&&(p1.copy(ls).applyQuaternion(i),Ce.x+=p1.x*.08,Ce.z+=p1.z*.08);const w=1.67*Math.hypot(Ce.x,Ce.z);Ce.y=at(Ce.y,-w,w)}xn(Ce,Y,Wn);const p=i.angleTo(Wn),m=n?.9:1.32,y=r.corona&&h>=1?.015:0,g=Math.min(m,Math.max(y,p*(u>.5?5.2:3.6))),v=r.angularSpeed??0;return r.angularSpeed=v+(g-v)*Zt(9,t),i.rotateTowards(Wn,r.angularSpeed*t),r.corona&&h>=1?i.angleTo(Wn)>1e-4?!1:(i.copy(Wn),!0):u>=1?(s.copy(d),o.copy(c.velocity),i.identity(),!0):!1}}const zn=140,vi=50,p0=b(),Rl=b(),Ee=b(),ge=b(),m1=new K;function D1(e,t){const s=p0.subVectors(e,t?.center??ie).length();if(!t)return s-E0;const i=s-t.radius;return i>zn+80||$t(t.id)||s<1e-6?i:t.id==="tide"?i-1.2:i-Math.max(0,t.height(p0.normalize()))}function lr(e,t){if(D1(e)<=zn)return!1;for(const s of t)if(D1(e,s)<=zn)return!1;return!0}function Vl(e,t){const s=D1(e.pos,t);return s>zn?!1:(p0.lengthSq()<1e-10&&p0.copy(Y).applyQuaternion(e.rot),e.pos.add(p0.setLength(zn+.003-s)),!0)}function Bl(e,t){Rl.copy(e.pos);for(let s=0;s<6;s++){let i=Vl(e);for(const o of t)i=Vl(e,o)||i;if(!i)break;if(s===5&&!lr(e.pos,t)){const o=Ee.subVectors(e.pos,e.near.center).normalize();Math.abs(o.y)<.9?ge.copy(Y):ge.set(1,0,0),ge.projectOnPlane(o).setLength(5);for(let n=0;n<128&&!lr(e.pos,t);n++)e.pos.add(ge)}}e.feet.add(Ee.subVectors(e.pos,Rl)),e.vel.copy(e.near.velocity),e.speed=0}function jl(e,t,s){const i=Ee.subVectors(e.feet,e.pos).length();if(i>vi-9){Ee.divideScalar(i);const l=Math.max(0,t.dot(Ee)),h=jt(i,vi-9,vi-1),u=3.2*jt(i,vi-4,vi);t.addScaledVector(Ee,-l*h-u);return}if(!s||i>10||t.lengthSq()<.01)return;m1.copy(e.rot).invert(),Ee.applyQuaternion(m1);const{x:o,y:n,z:r}=Ee;if(r<3.18||r>9.5||Math.abs(o)>2.1||n<-1.8||n>1.95||(ge.copy(t).applyQuaternion(m1),ge.z>-.3))return;const c=(1-jt(Math.abs(o),1.3,2.1))*(1-jt(r,6,9.5))*(1-jt(Math.abs(n),1.15,1.8));ge.x+=(at(-o*4.8,-4,4)-ge.x)*c,r>5.72&&(ge.y+=(at(-n*4.8,-4,4)-ge.y)*c),ge.z+=(Math.max(-2.7,ge.z)-ge.z)*c,t.copy(ge).applyQuaternion(e.rot)}function i4(e){const t=Ee.subVectors(e.feet,e.pos).length();t<=vi||(Ee.divideScalar(t),e.feet.copy(e.pos).addScaledVector(Ee,vi),e.velocity.addScaledVector(Ee,-Math.max(0,e.velocity.dot(Ee))))}const Us=b(),$l=b(),Il=b(),yt=b(),Ne=b(),le=b(),g1=b(),L1=b(),Va=b(),qe=b(),pa=b(),ma=b(),ns=b(),ds=b(),Wo=new K,El=b(),Dl=b(),ga=b(),ci=b(),Ll=b(),Un=b(),zo=new Float64Array(4);function qn(e,t){Ll.copy(Ne).addScaledVector(e,-Ne.dot(e)),xn(Ll,e,t)}function W1(e,t,s,i){for(let o=0;o<4;o++)yt.fromArray(_h[o]).applyQuaternion(s).add(t),zo[o]=Ge(e,yt,i)}function y1(e,t,s,i,o=!1){let n=0;for(const[r,,a]of _h){let c=0;for(let h=-1;h<=1;h+=2)for(let u=-1;u<=1;u+=2){yt.set(r+.275*h,0,a+.509*u).applyQuaternion(s).add(t);const d=Ge(e,yt,i);if(d<-1.44)return 1/0;zo[c++]=d}const l=F2(zo);if(!o)n=Math.max(n,l);else if(l>0&&R2(e,t,s,r,a))return 1/0}return n}function On(e,t,s=4.7,i=-1/0){if(e.id==="vale"&&t.x-e.center.x>150&&ds.subVectors(t,e.center).distanceToSquared(M0(e))<(s+7)**2)return!0;if(kr(e,t,ds),ds.lengthSq()>130**2)return!1;for(const o of e.solids){const[n,r,a]=o.center,[c,l,h]=o.size;if(r+l*.5<=i||Math.abs(r-ds.y)>l*.5+4.9)continue;const u=ds.x-n,d=ds.z-a;if(Math.abs(u)+Math.abs(d)>c+h+11||o.enabled&&!o.enabled())continue;const f=Math.cos(o.yaw||0),p=Math.sin(o.yaw||0),m=Math.max(0,Math.abs(u*f-d*p)-c*.5),y=Math.max(0,Math.abs(u*p+d*f)-h*.5);if(m*m+y*y<s**2)return!0}return!1}function o4(e,t,s,i){if(i.y<.85)return 0;kr(e,t,ds);const o=s.x-ds.x,n=s.z-ds.z,r=o*o+n*n;if(r<4)return 0;let a=0;for(const c of e.solids){const[l,h,u]=c.center,[d,f,p]=c.size,m=h+f*.5;if(m<3||c.enabled&&!c.enabled())continue;const y=l-ds.x,g=u-ds.z,v=at((o*y+n*g)/r,0,1),x=Math.hypot(d,p)*.5;if((y-v*o)**2+(g-v*n)**2>(x+4)**2)continue;const w=(m+e.radius-s.y)*i.y+(l-s.x)*i.x+(u-s.z)*i.z;a=Math.max(a,w+2.8)}return a}function n4(e,t,s){if(!e.outcrops?.length||Ps(e,t))return!1;if(xe(e,t,le),W1(e,t,s,le),Math.min(...zo)<-.04||Math.max(...zo)>.5||Mn(e,t,s,le,L1,0,Va)>.045)return!0;const i=Ge(e,yt.set(0,0,5.65).applyQuaternion(s).add(t),le);return i<-.24||i>1.3?!0:e.id==="rift"?!1:(yt.set(0,0,6.25).applyQuaternion(s).add(t),ln(e,t,le,0)||ln(e,yt,le,0,2.55,3.8))}class ad{body=null;offset=b();attitude=new K;up=b();candidate=b();candidateRot=new K;candidateUp=b();obstacle=0;time=0;dock(t,s,i,o){this.body=null,this.obstacle=0,Bs(t,ns),qe.subVectors(s,ns).setY(0).clampLength(0,o?0:3.3),Ne.copy(ls).applyQuaternion(i),qn(Y,Wo),ci.copy(ls).applyQuaternion(Wo);const n=this.candidate,r=Bd(t)+.12;let a=1/0;for(const c of[1,.66,.33,0]){const l=(1-c)*qe.length();if(l>=a)break;if(n.copy(ns).addScaledVector(qe,c),!On(t,n,3.45,r)){for(const h of[0,-.22,.22,-.45,.45,-.73,.73,-1.1,1.1,-1.6,1.6,Math.PI]){const u=l+Math.abs(h)*1.85;if(u>=a)break;Ne.copy(ci).applyAxisAngle(Y,h),qn(Y,this.candidateRot),yt.copy(n).addScaledVector(Ne,-6.2),!(yt.distanceToSquared(ns)>6.65**2||On(t,yt,1,r))&&(yt.copy(n).addScaledVector(Ne,-4.7),!On(t,yt,1.25,r)&&(Mn(t,n,this.candidateRot,Y,L1,0,Va)>.025||(this.offset.copy(n).sub(t.center),this.attitude.copy(this.candidateRot),this.up.copy(Y),this.body=t,a=u)))}if(qe.lengthSq()<1e-4)break}}return this.body!==null}fit(t,s){const i=this.candidate,o=this.candidateRot,n=this.candidateUp;if(Us.subVectors(s,t.center).normalize(),i.copy(Us).multiplyScalar(t.radius+t.height(Us)).add(t.center),On(t,i)||(xe(t,i,n),ln(t,i,n,this.time)))return 1/0;le.copy(n),qn(le,o);for(let m=0;m<4;m++){W1(t,i,o,n);const[y,g,v,x]=zo,w=(g-y+x-v)/8.7,M=(v-y+x-g)/8.614;if(Math.abs(w)+Math.abs(M)>1.1||(i.addScaledVector(n,-(y+g+v+x)*.25),$l.copy(ms).applyQuaternion(o),Il.copy(C1).applyQuaternion(o),g1.copy(le).addScaledVector($l,w).addScaledVector(Il,M).normalize(),g1.dot(n)<.866))return 1/0;if(le.copy(g1),qn(le,o),Math.abs(w)+Math.abs(M)<.003)break}W1(t,i,o,n);const[r,a,c,l]=zo,h=Math.min(r,a,c,l,Ge(t,i,n)),u=Math.max(r,a,c,l)-h;if(u>.45)return 1/0;i.addScaledVector(n,.003-h);const d=Mn(t,i,o,n,L1,0,Va,this.time);if(d>.22||u+d>.43||d>.01&&Va.dot(n)<.5)return 1/0;i.addScaledVector(n,d);const f=Ge(t,yt.set(0,0,5.65).applyQuaternion(o).add(i),n),p=Ge(t,yt.set(0,.86,3.25).applyQuaternion(o).add(i),n);if(f<-.21||f>1.25||p<.23)return 1/0;for(let m=1;m<=3;m++)if(yt.set(0,.86*(1-m/4),3.25+m*.6).applyQuaternion(o).add(i),Ge(t,yt,n)<-.08)return 1/0;if(yt.set(0,0,6.25).applyQuaternion(o).add(i),On(t,yt,2.4)||ln(t,yt,n,this.time,2.55,3.8))return 1/0;for(const m of[6.5,7.5,8.5])if(yt.set(0,0,m).applyQuaternion(o).add(i),Math.abs(Ge(t,yt,n))>.8+(m-5.65)*.65)return 1/0;return u*3+d*6+Math.abs(f)*.65+(1-le.dot(n))*3}find(t,s,i,o,n=0){if(this.body=null,this.obstacle=0,this.time=n,$t(t.id)||t.id==="tide")return!1;Ne.copy(ls).applyQuaternion(i),Us.subVectors(s,t.center).normalize(),ns.copy(Us).multiplyScalar(t.radius+t.height(Us)).add(t.center),xe(t,ns,le),qn(le,Wo),Un.copy(le),ci.copy(ls).applyQuaternion(Wo),pa.copy(ms).applyQuaternion(Wo),ma.copy(C1).applyQuaternion(Wo);let r=1/0;const a=o==="refit",c=o?t.id==="rift"?560:300:1,l=1.56,h=u=>{u>=r||(r=u,this.body=t,this.offset.copy(this.candidate).sub(t.center),this.attitude.copy(this.candidateRot),this.up.copy(this.candidateUp))};for(const u of[0,-.48,.48,-.93,.93]){if(u&&(!o||r<.54))break;Ne.copy(ci).applyAxisAngle(Un,u);for(let d=0;d<c;d++){const f=Math.sqrt(d)*l*(a?Math.min(1,.26+Math.sqrt(d)/18):1),p=f*(a?.55:.043)+Math.abs(u)*.18;if(p>r)break;const m=d*2.39996323+u;qe.copy(ns).addScaledVector(pa,f*Math.cos(m)).addScaledVector(ma,f*Math.sin(m)),h(this.fit(t,qe)+p)}}if(o&&this.body&&r>.09)for(const u of[.56,.25,.1]){ga.copy(this.offset).add(t.center),ci.copy(ls).applyQuaternion(this.attitude);for(let d=0;d<9;d++){const f=d*Math.PI*.25,p=d===8?0:u;qe.copy(ga).addScaledVector(pa,p*Math.sin(f)).addScaledVector(ma,p*Math.cos(f));for(const m of[0,-.15,.15])Ne.copy(ci).applyAxisAngle(this.up,m*u),h(this.fit(t,qe)+(a?.55:.039)*qe.distanceTo(ns))}}for(const u of[!1,!0]){if(!this.body)break;const d=y1(t,ga.copy(this.offset).add(t.center),this.attitude,this.up,u);if(!d)break;if(d<1/0)continue;let f=1/0;r=1/0,ci.copy(ls).applyQuaternion(this.attitude),Un.copy(this.up);const p=u||!o?.34:1.6;for(const m of[0,.17,.34,.61,1.08,1.6]){if(m*.63>=r||m>p||u&&m>.17&&r<1/0)break;for(let y=0;y<(m?12:1);y++){const g=y*Math.PI/6;qe.copy(ga).addScaledVector(pa,m*Math.sin(g)).addScaledVector(ma,m*Math.cos(g));for(const v of[0,.063,-.063,.136,-.136]){const x=m*.63+Math.abs(v)*2.4;if(x>=r)break;Ne.copy(ci).applyAxisAngle(Un,v);const w=this.fit(t,qe)+x;if(w>=r)continue;const M=y1(t,this.candidate,this.candidateRot,this.candidateUp);M!==1/0&&(!u||!M?h(w):w+4*M<f&&(f=w+4*M,El.copy(qe),Dl.copy(Ne)))}}}if(r===1/0&&f<1/0){Ne.copy(Dl);const m=this.fit(t,El);m<1/0&&!y1(t,this.candidate,this.candidateRot,this.candidateUp,!0)&&h(m)}if(r===1/0)break}return o===!0&&(t.id==="rift"||t.id==="ember")&&(!this.body&&ns.distanceToSquared(Bs(t,yt))<c*l**2&&this.dock(t,s,i,!0),this.body&&(this.obstacle=o4(t,s,this.offset,this.up))),this.body&&t.id==="rift"&&t.outcrops?.length&&s.distanceTo(t.center)>t.radius+39&&(yt.subVectors(ns,t.center).distanceToSquared(this.offset)>10**2||ln(t,ns,Un,n))&&(this.obstacle=Math.max(t.radius+41-this.offset.length(),yt.subVectors(s,t.center).sub(this.offset).dot(this.up)-1.5)),this.body!==null}approach(t,s,i,o,n=!1){i.copy(this.offset).add(this.body.center).sub(t);const r=-i.dot(this.up);i.addScaledVector(this.up,r);const a=i.length();if(n&&a>1.8)return this.obstacle=0,xe(this.body,t,Us),i.projectOnPlane(Us).multiplyScalar(1.85).clampLength(0,5.5),i.addScaledVector(Us,at((1.45-s)*1.6,-5,4)),0;const c=Math.min(14,Math.max(0,a-1.4));let l=at(.61*(r-c)+.83,-9,13);if(a>2&&(l=Math.min(l,at((s-c*.76)*1.3,-7,14))),i.multiplyScalar(1.85).clampLength(0,11),o&&a>1.8&&(this.obstacle=Math.max(this.obstacle,r+2.5,2.5)),a<=1.8&&(this.obstacle=0),this.obstacle){const h=this.obstacle-r;i.multiplyScalar(at(1-h,.02,1)),l=Math.min(l,at(-1.4*h,-8,12))}return l=Math.min(l,at(4*(r-Math.min(a*.18,.4)),-4,13)),i.addScaledVector(this.up,-l),this.obstacle?2*Math.max(0,this.obstacle-r):0}}const gt=b(),ya=b(),Ni=b(),Pt=b(),Qi=b(),Te=b(),Uo=b(),va=b(),ne=b(),Wl=b(),Ve=b(),Nn=new K,rd=new K,Ul={island:!1};function v1(e){return Uo.copy(ls).applyQuaternion(e.rot),Uo.addScaledVector(gt,-Uo.dot(gt)),Uo.lengthSq()<.01&&Uo.crossVectors(gt,Ve.copy(ms).applyQuaternion(e.rot)),xn(Uo,gt,rd)}class a4{constructor(t,s){this.worlds=t,this.emit=s}worlds;emit;pitch=0;yaw=0;roll=0;matching=!1;matched=!1;cooldown=0;site=new ad;capture=0;settling=!1;blocked=!1;retry=0;overhead=0;checkpoint=1/0;stalled=0;interrupted=!1;get holding(){return this.matching}get stopped(){return this.matching&&this.matched}hold(){this.clear(),this.matching=this.matched=!0}clear(){this.pitch=this.yaw=this.roll=0,this.matching=this.matched=!1,this.cooldown=0,this.site.body=null,this.capture=0,this.settling=!1,this.blocked=!1,this.retry=0,this.overhead=0,this.checkpoint=1/0,this.stalled=0,this.interrupted=!1}steer(t,s,i){const o=l=>Number(i.keys.has(l)||i.pressed.has(l)),n=o("KeyQ")-o("KeyE");t.power&&(i.lookX!==void 0||!i.keys.has("Look"))&&(this.pitch=at(this.pitch-i.dy*.82,-1.4,1.4),this.yaw=at(this.yaw-i.dx*.82,-1.4,1.4));const r=Zt(21,s),a=at(this.pitch*r,-s*3.6,s*3.6),c=at(this.yaw*r,-s*3.6,s*3.6);this.pitch-=a,this.yaw-=c,this.roll+=((t.power?n:0)*1.73-this.roll)*Zt(9.5,s),t.rot.multiply(Nn.setFromAxisAngle(Y,c)).multiply(Nn.setFromAxisAngle(ms,a)).multiply(Nn.setFromAxisAngle(C1,this.roll*s)).normalize()}step(t,s,i,o){const n=z=>Number(t.power&&t.seated&&(o.keys.has(z)||o.pressed.has(z))),r=n("Space");if(t.landed){if(t.thrust+=(0-t.thrust)*Zt(5,s),t.jets.setScalar(0),!r)return null;this.clear(),t.hatch=!1,ya.copy(Y).applyQuaternion(t.rot),t.pos.addScaledVector(ya,.13),t.vel.copy(t.landed.velocity).addScaledVector(ya,4.7),t.landed=null,this.emit("launch")}this.cooldown-=s;const a=Yo(this.worlds,t.pos);xe(a,t.pos,gt);const c=S0(a,t.pos,gt,t.rot,i),l=n("KeyC")||n("ControlLeft")||n("ControlRight");l||(this.interrupted=!1);const h=this.interrupted?0:l,u=n("ShiftLeft")||n("ShiftRight"),d=n("KeyD")-n("KeyA"),f=n("KeyW")-n("KeyS"),p=!!(d||f||r||h);(p||!t.power)&&(this.matching=this.matched=!1),n("KeyX")&&(this.matching=!0),Pt.subVectors(t.vel,a.velocity);let m=0,y=0;const g=Ps(a,t.pos,13),v=!!(d||f),x=5+d*3+f,w=h&&!r&&!this.matching;this.settling&&(p||this.matching)&&(this.settling=!1),(w||this.settling)&&(this.site.body||a.id==="tide")&&c<1.1?this.pitch=this.yaw=this.roll=0:this.steer(t,s,o),(!this.settling&&!w||this.site.body&&this.site.body!==a||this.capture&&v&&x!==this.capture)&&(this.site.body=null,this.capture=0,this.blocked=!1,this.retry=0,this.overhead=0,this.checkpoint=1/0,this.stalled=0);const k=!!this.site.body||w&&c<58&&(!$t(a.id)||g);this.retry-=s;const C=v?c<2.6:!g||t.pos.y-Bs(a,Wl).y<4.5;if(k&&!this.capture&&this.retry<=0&&(C||this.blocked)){const z=Te.copy(t.pos);v&&(Ve.copy(Pt).addScaledVector(gt,-Pt.dot(gt)).clampLength(0,7),z.addScaledVector(Ve,.32)),g&&(!v||$t(a.id)||Ps(a,t.pos,9.5))?this.site.dock(a,z,t.rot,!v):a.id!=="tide"&&this.site.find(a,z,t.rot,!0,i),this.site.body?this.capture=x:this.retry=.35}if(this.matching){const z=Pt.length();m=at(z/16,0,1),Ni.copy(Pt).applyQuaternion(Nn.copy(t.rot).invert()).normalize().multiplyScalar(-m),t.vel.lerp(a.velocity,Zt(3.55,s)),z<.35&&(t.vel.copy(a.velocity),this.matched||this.emit("match"),this.matched=!0)}else if(k){const z=at(c*.59+.87,.75,13);Qi.copy(gt).multiplyScalar(-z),this.site.body?(this.overhead=Math.max(0,this.overhead-s),y=this.site.approach(t.pos,c,Qi,this.blocked,this.overhead>0),this.blocked=!1):g&&!d&&!f?(Te.copy(Bs(a,Wl)).sub(t.pos),Te.addScaledVector(gt,-Te.dot(gt)).multiplyScalar(1.8).clampLength(0,10),Qi.add(Te)):(Te.set(d,0,-f).clampLength(0,1).applyQuaternion(t.rot),Qi.addScaledVector(Te.addScaledVector(gt,-Te.dot(gt)),6)),t.rot.slerp(this.site.body?this.site.attitude:v1(t),Zt(3.8,s)),Qi.add(a.velocity),t.vel.lerp(Qi,Zt(c<10?5.1:3.8,s)),m=at(t.vel.distanceTo(Qi)/12+.21,.21,1),Ni.copy(gt).applyQuaternion(Nn.copy(t.rot).invert()).multiplyScalar(m)}else{Ni.set(d,r-h,-f).clampLength(0,1);const z=$t(a.id)||a.id==="rift"?0:1-jt(c,0,54),P=u?54:26;m=Ni.length()*(u?1:.7),jd(this.worlds,t.pos,va),va.addScaledVector(Ve.copy(Ni).applyQuaternion(t.rot),P),Ni.multiplyScalar(u?1:.7);const R=z*(.18+.0047*Pt.length());va.addScaledVector(Pt,-R),t.vel.addScaledVector(va,s).clampLength(0,192)}if(t.thrust+=(m-t.thrust)*Zt(7.8,s),t.jets.lerp(Ni,Zt(10,s)),t.pos.addScaledVector(t.vel,s),t.pos.distanceTo(ie)<E0+5)return"crash";if(t.pos.distanceTo(a.center)>7800||!Number.isFinite(t.pos.lengthSq()))return"lost";xe(a,t.pos,gt);const _=S0(a,t.pos,gt,t.rot,i);Pt.subVectors(t.vel,a.velocity);const A=Pt.dot(gt),V=Pt.length(),F=ya.copy(Y).applyQuaternion(t.rot).dot(gt),j=this.site.body?t.pos.distanceTo(Ve.copy(this.site.offset).add(a.center)):1/0;if(j<.055&&V<2&&t.rot.angleTo(this.site.attitude)<.045)return t.pos.copy(Ve),t.rot.copy(this.site.attitude),this.touchdown(t,a),null;k&&a.outcrops?.length&&(this.site.body||!v&&!g)&&(j+y<this.checkpoint-.65?(this.checkpoint=j+y,this.stalled=0):(this.stalled+=s)>6&&(this.hold(),this.interrupted=!0,t.vel.copy(a.velocity),Pt.setScalar(0),this.emit("obstructed")));const T=Mn(a,t.pos,t.rot,gt,Pt,_,ne,i,s,Ul),S=T>.018&&(ne.dot(gt)<.92||_>.09||T>.045);if(!S&&!this.site.body&&_<.026&&F>.6&&V<21&&A<1){if(a.id==="tide"&&!Ps(a,t.pos))return t.pos.addScaledVector(gt,-_),t.rot.rotateTowards(v1(t),3.6*s),t.rot.angleTo(rd)<1e-4?this.touchdown(t,a):t.vel.copy(a.velocity),null;if(!p&&!this.matching&&!this.settling){if(Ps(a,t.pos)?this.site.dock(a,t.pos,t.rot,!1):this.site.find(a,t.pos,t.rot,!1,i),this.site.body&&t.pos.distanceTo(Ve.copy(this.site.offset).add(a.center))<1.1)return this.settling=!0,this.capture=x,t.vel.copy(a.velocity),null;this.site.body=null}}if(S||_<0){this.blocked=!!k&&S,this.blocked&&this.site.body&&ne.dot(gt)<-.2&&(this.overhead=2.4),S||ne.copy(gt);const z=Math.max(0,-Pt.dot(ne));if(z>31||V>75)return"crash";if(t.pos.addScaledVector(ne,Math.max(.02,S?T:-_)+.012),Pt.addScaledVector(ne,z*1.25).multiplyScalar(.64),Ul.island){Ve.copy(ne);for(let P=0;P<3;P++){const R=Mn(a,t.pos,t.rot,gt,Pt,_,ne,i);if(R<=.018)break;Te.copy(ne).addScaledVector(Ve,-Math.min(0,ne.dot(Ve)));const B=Te.lengthSq();if(B<.001)break;Te.multiplyScalar((R+.003)/B).clampLength(0,.18),t.pos.add(Te),Pt.addScaledVector(ne,-Math.min(0,Pt.dot(ne))),Pt.dot(Ve)<0&&Pt.projectOnVector(Te.crossVectors(ne,Ve)),Ve.copy(ne)}}t.vel.copy(a.velocity).add(Pt),z>2.2&&this.cooldown<=0&&(this.emit("impact"),this.cooldown=.45),F<.9&&_<4&&t.rot.slerp(v1(t),Zt(4,s))}return null}touchdown(t,s){t.jets.setScalar(0),t.vel.copy(s.velocity),t.landed=s,this.clear(),this.emit("touchdown")}}const Ba=new K,lt=b(),Zo=b(),Ko=b(),U1=b(),ae=b(),li=b(),hi=b(),Qn=b();function r4(e,t,s,i){i&&(Ba.setFromUnitVectors(t,lt),e.view.premultiply(Ba),e.velocity.applyQuaternion(Ba)),t.copy(lt),Zo.copy(ls).applyQuaternion(e.view).normalize();const o=at(Math.asin(at(Zo.dot(lt),-1,1))-s.dy,-1.535,1.535);Ko.crossVectors(Zo,lt),Ko.lengthSq()<1e-6&&Ko.copy(ms).applyQuaternion(e.view),Ko.normalize().applyAxisAngle(lt,-s.dx),U1.crossVectors(lt,Ko).normalize(),Zo.copy(U1).multiplyScalar(Math.cos(o)).addScaledVector(lt,Math.sin(o)),xn(Zo,lt,e.view)}const c4=b(),Xn=b();class l4{constructor(t){this.emit=t}emit;outcrops=new V2;vertical=b(0,1,0);eyeUp=b(0,1,0);last=b(9999,9999,9999);grounded=!1;coyote=0;launchDelay=0;boosting=!1;braking=!1;swimming=!1;bob=0;stride=0;stepOffset=0;aperture=0;get supported(){return this.grounded}restart(t,s=!1){this.outcrops.reset(),this.aperture=Number(s),this.last.set(9999,9999,9999),this.grounded=t,this.coyote=t?.11:0,this.launchDelay=0,this.boosting=!1,this.braking=!1,this.swimming=!1,this.bob=this.stride=this.stepOffset=0}ride(t,s,i){t.feet.sub(s).applyQuaternion(i).add(t.pos),t.view.premultiply(i).normalize(),t.velocity.applyQuaternion(i),this.last.sub(s).applyQuaternion(i).add(t.pos),this.vertical.applyQuaternion(i),this.eyeUp.applyQuaternion(i)}tick(t,s,i,o,n){const r=t.feet,a=t.velocity;this.outcrops.carry(s,r,o,t.view,a),!t.hatch&&this.aperture>.735&&c0(t)&&(t.hatch=!0),this.aperture=at(this.aperture+(t.hatch?1.7:-1.88)*i,0,1);const c=this.aperture>.735,l=Sa(t,r)&&(!t.eva||t.inside||c);l||t.eva?lt.copy(Y).applyQuaternion(t.rot):xe(s,r,lt),li.copy(r);const h=r.distanceToSquared(this.last)<4;if(h||(this.stepOffset=0,this.swimming=!1),r4(t,this.vertical,n,h),!h||i===0)this.eyeUp.copy(lt);else{const R=this.eyeUp.distanceTo(lt),B=n.reduced?1.55:2.2;R>1e-6&&this.eyeUp.lerp(lt,Math.min(Zt(13,i),B*i/R)).normalize()}const u=R=>Number(n.keys.has(R)),d=u("KeyW")-u("KeyS"),f=u("KeyD")-u("KeyA"),p=u("Space"),m=u("KeyC")||u("ControlLeft")||u("ControlRight"),y=u("ShiftLeft")||u("ShiftRight"),g=!t.eva&&s.id==="tide",v=g?Na(Xn.copy(r).sub(s.center).normalize(),o):0,x=r.distanceTo(s.center)-s.radius-v;t.zero=!l&&(t.eva||$t(s.id)||x>75),t.zero||(this.braking=!1),this.swimming=!l&&g&&x<(this.swimming?-.57:-1.05);const w=t.zero||this.swimming;ae.copy(w?Zo:U1).multiplyScalar(d).addScaledVector(Ko,f);const M=this.grounded;if(this.grounded=!1,w){const R=this.swimming?y?6:3.65:y?10:4.5;if(ae.addScaledVector(lt,p-m).clampLength(0,1).multiplyScalar(R),t.eva&&jl(t,ae,c),this.swimming&&x>-2.7&&!m&&ae.dot(lt)>-.16*R){Xn.copy(r).sub(s.center).addScaledVector(a,.08).normalize();const $=(Na(Xn,o+.08)-v)/.08,D=at((-1.12-x)*4+$,-2.6,3.8);ae.addScaledVector(lt,D-ae.dot(lt))}t.zero&&(n.keys.has("KeyX")||n.pressed.has("KeyX"))?this.braking=!0:ae.lengthSq()>.001&&(this.braking=!1),this.braking&&ae.setScalar(0);const B=this.swimming?5.8:this.braking?12:ae.lengthSq()>.001?5.1:2.6;a.lerp(ae,Zt(B,i)),this.braking&&a.lengthSq()<1e-4&&(a.setScalar(0),this.braking=!1),t.jet=Math.min(1,t.jet+i*.4),this.boosting=!1,this.coyote=0}else{let R=a.dot(lt);Qn.copy(a).addScaledVector(lt,-R);const B=l?2.3:y?6.5:3.8;ae.clampLength(0,1).multiplyScalar(B),t.eva&&jl(t,ae,c);const $=M?ae.lengthSq()>.01?13.5:18:ae.lengthSq()>.01?4.4:1.6;Qn.lerp(ae,Zt($,i));const D=l?7.3:$d(s,x+s.radius);let E=-D;if(!l&&s.id==="rift"){kr(s,r,hi).addScaledVector(Y,-5.9),hi.z+=14;const N=hi.length(),W=(1-jt(N,2,8))*(1-jt(hi.z,4.8,6));if(E+=(D+2.1)*W,N<2.8){N<.001&&hi.copy(ms),hi.normalize().multiplyScalar((2.8-N)*11);const I=hi.dot(lt);E+=I,Qn.addScaledVector(hi,i).addScaledVector(lt,-I*i)}}this.coyote=M?.11:Math.max(0,this.coyote-i),this.launchDelay=Math.max(0,this.launchDelay-i),n.pressed.has("Space")&&this.coyote>0&&!t.inside&&!t.eva&&(R=Math.max(4.15,Math.sqrt(D*2.6)),this.launchDelay=.19,this.coyote=0);const Q=!!p&&this.launchDelay<=0&&!t.inside&&!t.eva&&t.jet>.001;Q?(this.boosting||this.emit("boost"),E+=D+11.5,t.jet=Math.max(0,t.jet-i/3.35)):M&&!p&&(t.jet=Math.min(1,t.jet+i/2.65)),this.boosting=Q,R=at(R+E*i,-23,8.5),a.copy(Qn).addScaledVector(lt,R)}r.addScaledVector(a,i),t.eva&&i4(t);const k=a.dot(lt);let C=r.dot(lt);if(!t.eva&&!t.zero&&!t.inside){let R=Ge(s,r,lt);if(M&&!l&&!w&&h&&k<=0&&R<.15&&Math.abs(R)>.018){const $=Qn.length()*i,D=k*i-R,E=Math.hypot($,D);E>$&&$>.001&&(r.copy(li).addScaledVector(a,i*$/E),R=Ge(s,r,lt),C=r.dot(lt)-R*.7)}const B=-R;B>B2&&M&&h&&!l?(r.copy(li),a.copy(c4),this.grounded=!0):(B>0||M&&R<.15&&k<=0)&&(r.addScaledVector(lt,B),k<=.01&&(a.addScaledVector(lt,-k),this.grounded=!0))}if(!l&&!t.eva&&Id(s,r,a,li),!l&&!t.eva&&j2(s)){const R=this.outcrops.resolve(s,r,a,lt,li,M,o);this.grounded||=R;const B=Ge(s,r,lt);B<0&&r.addScaledVector(lt,-B)}this.swimming&&s.current&&s.current(r,a,Xn.copy(r).addScaledVector(this.eyeUp,Qs));const _=this.swimming&&!!p,A=!t.eva&&$2(s,li,r,a,M,_),V=I2(t,li,M,_,c);this.grounded||=A||V,!M&&this.grounded&&k<-2.15&&!w&&this.emit("land"),t.inside&&(this.swimming=!1,t.zero=!1);const F=g?s.radius+v-Xn.copy(r).addScaledVector(lt,Qs).distanceTo(s.center):-1;t.wet=!t.inside&&F>(t.wet?-.085:.085);const j=r.dot(lt)-C;(_&&A||this.swimming&&V)&&j>.8?(this.launchDelay=.42,this.stepOffset=-j):!n.reduced&&(this.grounded||M)&&Math.abs(j)>.035&&(this.stepOffset=at(this.stepOffset-j,-1.12,.34)),this.stepOffset*=Math.exp(-i*13.2);const T=this.grounded&&!w&&(d!==0||f!==0),S=T?Math.min(r.distanceTo(li),i*8):0,z=y&&!l?2.15:1.7;this.stride+=S/z,this.stride>=1&&(this.stride-=1,this.emit("step"));const P=T&&!n.reduced?-.022*Math.cos(this.stride*Math.PI*2):0;this.bob+=(P-this.bob)*Zt(19,i),this.last.copy(r)}camera(t,s,i){t.copy(this.last).addScaledVector(this.eyeUp,Qs+(i?0:this.stepOffset+this.bob)),s.premultiply(Ba.setFromUnitVectors(this.vertical,this.eyeUp))}}const Yn=b().fromArray(mh),h4=b().fromArray(Dd),d4=new K().setFromAxisAngle(ms,-.094),cd=new K().setFromAxisAngle(Y,Math.PI),u4=cd.clone().multiply(d4),Oe=b(),re=b(),ql=b(),ce=new K,xa=new K,q1=["KeyW","KeyS","KeyA","KeyD","Space","ControlLeft","ControlRight","KeyC"],f4=[...q1,"KeyQ","KeyE","KeyX"];function qo(e,t){return Array.isArray(e)&&e.length===t&&e.every(s=>Number.isFinite(s)&&Math.abs(s)<5e4)}class p4{constructor(t,s){this.worlds=t,this.emit=s,this.walker=new l4(s),this.flight=new a4(t,s);for(const i of t)this.lastCenters.set(i,i.center.clone());this.reset()}worlds;emit;feet=b();velocity=b();view=new K;pos=b();rot=new K;vel=b();near;target;landed=null;seated=!1;power=!1;pressureDoor=!1;inside=!1;altitude=0;speed=0;jet=1;thrust=0;jets=b();wet=!1;zero=!1;auto=!1;corona=!1;inCorona=!1;lastCenters=new Map;walker;flight;course;frameTime=0;headX=0;headY=0;eye=b();eyeRot=new K;transitionPos=b();transitionRot=new K;transition=1;get hatch(){return this.pressureDoor}get eva(){return!this.seated&&!this.landed&&this.flight.stopped}get swimming(){return!this.seated&&this.walker.swimming}get grounded(){return!this.seated&&this.walker.supported}get holdState(){return this.landed||!this.power||this.auto||!this.flight.holding?null:this.flight.stopped&&this.speed<.35?"holding":"matching"}get canUnseat(){return this.seated&&(!!this.landed||this.power&&!this.auto&&this.flight.stopped&&(this.inCorona||this.vel.distanceToSquared(this.near.velocity)<.0025)&&this.altitude>zn&&lr(this.pos,this.worlds))}set hatch(t){!t&&this.pressureDoor&&c0(this)||(this.pressureDoor=t)}world(t){return this.worlds.find(s=>s.id===t)??this.worlds[0]}markCenters(){for(const t of this.worlds)this.lastCenters.get(t).copy(t.center)}shift(t,s){s.add(re.subVectors(t.center,this.lastCenters.get(t)))}get eclipseTarget(){return this.corona&&this.target.id==="ember"}trackShadow(){const t=this.world("ember"),s=this.lastCenters.get(t);xn(re.subVectors(ie,s),Y,xa),xn(re.subVectors(ie,t.center),Y,ce),ce.multiply(xa.invert()).normalize(),this.rot.premultiply(ce).normalize(),re.copy(this.pos),a0(t.center,this.pos),this.seated||this.walker.ride(this,re,ce),this.vel.copy(t.velocity).multiplyScalar(1+bc),this.near=Yo(this.worlds,this.pos),lr(this.pos,this.worlds)||(this.inCorona=!1,Bl(this,this.worlds))}observe(){this.auto=!1,this.course=void 0,this.inCorona=!0,this.flight.hold(),this.vel.copy(this.target.velocity).multiplyScalar(1+bc),this.thrust=this.speed=0,this.jets.setScalar(0)}berth(t){this.landed=t,this.inCorona=!1,Bs(t,this.pos),this.rot.identity(),this.vel.copy(t.velocity),this.altitude=this.speed=this.thrust=0,this.jets.setScalar(0),this.auto=!1,this.course=void 0,this.pressureDoor=!1,this.flight.clear()}refitBerth(){const t=this.landed;if(!t||!n4(t,this.pos,this.rot))return;const s=new ad;!s.find(t,this.pos,this.rot,!1)&&!s.find(t,this.pos,this.rot,"refit")||((this.seated||this.inside||Sa(this,this.feet)||c0(this))&&(ce.copy(this.rot).invert().premultiply(s.attitude),this.feet.sub(this.pos).applyQuaternion(ce).add(t.center).add(s.offset),this.velocity.applyQuaternion(ce),this.view.premultiply(ce)),this.pos.copy(t.center).add(s.offset),this.rot.copy(s.attitude))}reset(){this.markCenters(),this.near=this.world("vale"),this.target=this.world("rift"),this.corona=!1,this.berth(this.near),this.zero=this.wet=this.seated=this.inside=this.power=!1,this.jet=1,this.feet.fromArray(Ed).addScaledVector(Y,this.near.radius).add(this.near.center),this.velocity.setScalar(0),this.view.identity(),this.headX=this.headY=0,this.eye.copy(this.feet).addScaledVector(Y,Qs),this.eyeRot.copy(this.view),this.transition=1,this.walker.restart(!0)}changeSeat(t){const s=ce.copy(this.rot).invert();this.transitionPos.copy(this.eye).sub(this.pos).applyQuaternion(s),this.transitionRot.copy(s).multiply(this.eyeRot),t&&this.transitionRot.multiply(ce.copy(t).invert()),this.transition=this.transitionPos.distanceToSquared(Yn)<23?0:1,this.headX=this.headY=0,this.inside=!0,this.velocity.setScalar(0),this.wet=this.zero=!1}sit(){this.seated||(this.eva&&(this.pressureDoor=!1),this.changeSeat(),this.seated=!0,this.view.copy(this.rot),this.feet.copy(Yn).addScaledVector(Y,-Qs).applyQuaternion(this.rot).add(this.pos))}stand(){if(!this.canUnseat)return;this.landed||(this.flight.hold(),this.inCorona||this.vel.copy(this.near.velocity),this.speed=this.thrust=0);const t=this.landed?u4:cd;this.changeSeat(t),this.seated=!1,this.feet.copy(h4).applyQuaternion(this.rot).add(this.pos),this.view.copy(this.rot).multiply(t),this.walker.restart(!0,this.hatch)}navigate(){if(this.auto){this.auto=!1,this.course=void 0,this.emit("cancel");return}if(!this.power||!this.seated)return;if(this.eclipseTarget?this.inCorona:this.target===this.landed&&Bs(this.target,re).distanceTo(this.pos)<.8){this.emit("match");return}this.flight.clear();const t=Yo(this.worlds,this.pos);if(this.hatch=!1,this.course=cr.plot(this.worlds,t,this.pos,this.vel,this.target,this.rot,this.frameTime,this.eclipseTarget),!this.course){this.flight.hold(),this.vel.copy(t.velocity),this.emit("obstructed");return}this.auto=!0,this.inCorona=!1;const s=!!this.landed;this.landed=null,s&&this.emit("launch")}rescue(){if(this.eva){this.sit(),this.transition=1,this.jet=1,this.eye.copy(Yn).applyQuaternion(this.rot).add(this.pos),this.eyeRot.copy(this.rot),this.markCenters();return}this.landed||this.berth(Yo(this.worlds,this.pos)),this.near=this.landed,this.jet=1,this.velocity.setScalar(0),this.wet=this.zero=!1,this.headX=this.headY=0,this.inside=!0,this.seated?(this.view.copy(this.rot),this.feet.copy(Yn).addScaledVector(Y,-Qs).applyQuaternion(this.rot).add(this.pos)):(this.seated=!0,this.stand()),this.transition=1,this.markCenters()}pilot(t,s,i){const n=(i.pressed.has("KeyX")||i.keys.has("KeyX"))&&this.eclipseTarget&&!this.landed&&this.power&&!q1.some(c=>i.keys.has(c)||i.pressed.has(c))&&a0(this.target.center,re).distanceToSquared(this.pos)<=120**2;if(this.auto&&this.course&&(!this.power||this.target!==this.course.target||this.eclipseTarget!==!!this.course.data.corona||f4.some(c=>c==="KeyX"&&this.eclipseTarget&&(n||!i.pressed.has(c))?!1:i.pressed.has(c)||this.course.data.age>.4&&i.keys.has(c)))?this.navigate():n&&!this.auto&&(!this.inCorona||i.pressed.has("KeyX"))&&this.navigate(),this.auto&&this.course)t>0&&this.course.advance(t,this.pos,this.rot,this.vel,i.reduced)?(this.course.data.corona?this.observe():this.berth(this.course.target),this.emit("arrival")):(this.thrust+=(at(.28+this.vel.length()/210,.3,.97)-this.thrust)*Zt(5,t),re.subVectors(this.vel,this.near.velocity).applyQuaternion(ce.copy(this.rot).invert()).normalize(),re.y=Math.abs(re.y),this.jets.lerp(re.multiplyScalar(this.thrust),Zt(11,t)));else if(this.inCorona)this.flight.steer(this,t,i);else{const c=this.flight.step(this,t,s,i);c&&(this.rescue(),this.emit(c))}this.near=this.landed||Yo(this.worlds,this.pos),this.speed=this.landed||this.inCorona?0:this.vel.distanceTo(this.near.velocity),this.altitude=this.landed?0:Math.max(0,S0(this.near,this.pos,xe(this.near,this.pos,Oe),this.rot,s));const r=i.keys.has("Look"),a=this.auto||!!this.landed||r&&i.lookX===void 0;r||a||i.lookX||i.lookY?(this.headX=at(this.headX-(i.lookX??0)-(a?i.dx:0),-1.43,1.43),this.headY=at(this.headY-(i.lookY??0)-(a?i.dy:0),-.97,.82)):(this.headX*=Math.exp(-t*7),this.headY*=Math.exp(-t*7)),this.view.copy(this.rot).multiply(ce.setFromAxisAngle(Y,this.headX)).multiply(ce.setFromAxisAngle(ms,this.headY)),this.eye.copy(Yn).applyQuaternion(this.rot).add(this.pos),this.feet.copy(this.eye).addScaledVector(Oe.copy(Y).applyQuaternion(this.rot),-Qs),this.zero=this.wet=!1,this.inside=!0,this.jet=Math.min(1,this.jet+t*.4)}step(t,s,i,o){this.frameTime=s,this.inCorona&&this.seated&&(!this.power||q1.some(r=>i.keys.has(r)||i.pressed.has(r)))&&(this.inCorona=!1,this.flight.clear());const n=this.inCorona;if(n&&this.trackShadow(),this.landed&&(this.shift(this.landed,this.pos),this.vel.copy(this.landed.velocity),this.landed.id==="tide"&&!Ps(this.landed,this.pos))){const r=this.inside||Sa(this,this.feet),a=Oe.copy(this.pos).sub(this.landed.center).length();Oe.normalize();const c=this.landed.radius+Na(Oe,s)-a;this.pos.addScaledVector(Oe,c),r&&!this.seated&&this.feet.addScaledVector(Oe,c)}if(this.seated)this.pilot(t,s,i),this.eyeRot.copy(this.view);else{const r=this.eva?this.near:Yo(this.worlds,this.feet);!n&&r===this.near&&this.shift(r,this.feet),this.near=r,this.eva&&(n||(this.shift(r,this.pos),Bl(this,this.worlds)),this.altitude=S0(r,this.pos,xe(r,this.pos,Oe),this.rot,s)),this.inside&&!Sa(this,this.feet)&&(this.inside=!1),this.walker.tick(this,r,t,s,i),this.walker.camera(this.eye,this.eyeRot.copy(this.view),i.reduced),this.thrust*=Math.exp(-t*6),this.jets.multiplyScalar(Math.exp(-t*7)),(!Number.isFinite(this.feet.lengthSq())||!this.eva&&this.feet.distanceTo(r.center)>r.radius+420)&&(this.rescue(),this.eye.copy(this.feet).addScaledVector(Oe.copy(Y).applyQuaternion(this.rot),Qs),this.eyeRot.copy(this.view),this.emit("lost"))}if(this.markCenters(),this.transition<1&&!i.reduced){this.transition=Math.min(1,this.transition+t/(this.seated?.59:.81));const r=1-jt(this.transition,0,1);ql.copy(this.transitionPos).applyQuaternion(this.rot).add(this.pos),this.eye.lerp(ql,r),re.copy(this.eye).sub(this.pos).applyQuaternion(ce.copy(this.rot).invert());const a=jt(re.z,-1.41,-1.24)*(1-jt(re.z,-.94,-.7)),c=Math.max(0,1.95+.48*a-re.y);this.eye.addScaledVector(Oe.copy(Y).applyQuaternion(this.rot),c);const l=ce.copy(this.rot).invert().multiply(this.eyeRot);xa.identity().slerp(this.transitionRot,r).multiply(l),this.eyeRot.copy(this.rot).multiply(xa)}else this.transition=1;o.position.copy(this.eye),o.quaternion.copy(this.eyeRot)}save(){return{feet:this.feet.toArray(),view:this.view.toArray(),velocity:this.velocity.toArray(),pos:this.pos.toArray(),rot:this.rot.toArray(),vel:this.vel.toArray(),near:this.near.id,target:this.target.id,...this.eclipseTarget?{corona:!0}:{},...this.inCorona?{inCorona:!0}:{},landed:this.landed?.id??null,...this.eva?{eva:!0}:{},seated:this.seated,power:this.power,hatch:this.hatch,inside:this.inside,wet:this.wet,zero:this.zero,jet:this.jet,headX:this.headX,headY:this.headY,holding:this.flight.holding,thrust:this.thrust,grounded:this.walker.supported,course:this.auto&&this.course?structuredClone(this.course.data):null}}load(t){if(this.reset(),!t||![t.pos,t.vel,t.feet,t.velocity].every(o=>qo(o,3))||!qo(t.rot,4)||!qo(t.view,4))return;this.pos.fromArray(t.pos),this.vel.fromArray(t.vel),this.rot.fromArray(t.rot).normalize(),this.feet.fromArray(t.feet),this.velocity.fromArray(t.velocity),this.view.fromArray(t.view).normalize(),this.near=this.world(t.near),this.target=this.world(t.target),this.corona=t.corona===!0&&this.target.id==="ember",this.landed=t.landed?this.world(t.landed):null;const s=t.eva===!0&&!t.seated&&!this.landed&&t.power&&t.holding&&t.course===null&&this.feet.distanceTo(this.pos)<=vi+.01;this.seated=!!t.seated||!this.landed&&!s,this.power=!!t.power||!this.landed,t.holding&&!this.landed&&this.power&&this.flight.hold(),this.inCorona=t.inCorona===!0&&this.flight.stopped&&!t.course,this.hatch=!!t.hatch&&(!this.seated||!!this.landed),this.inside=!!t.inside,this.wet=!!t.wet,this.zero=!!t.zero,this.jet=Number.isFinite(t.jet)?at(t.jet,0,1):1,this.headX=Number.isFinite(t.headX)?at(t.headX,-1.43,1.43):0,this.headY=Number.isFinite(t.headY)?at(t.headY,-.97,.82):0,this.thrust=Number.isFinite(t.thrust)?at(t.thrust,0,1):0,this.jets.setScalar(0),this.refitBerth(),c0(this)&&(this.hatch=!0),this.walker.restart(t.grounded??this.velocity.lengthSq()<.02,this.hatch),this.eyeRot.copy(this.view),this.eye.copy(this.feet).addScaledVector(this.eva?Oe.copy(Y).applyQuaternion(this.rot):xe(this.near,this.feet,Oe),Qs);const i=t.course;this.seated&&!this.landed&&i&&i.to===this.target.id&&!!i.corona===this.eclipseTarget&&Array.isArray(i.path)&&i.path.length>=2&&i.path.length<=32&&Number.isFinite(i.age)&&i.age>=0&&i.age<=65&&Number.isFinite(i.lift)&&i.lift>=0&&i.lift<=6&&(i.skirt===void 0||typeof i.skirt=="boolean")&&(i.angularSpeed===void 0||Number.isFinite(i.angularSpeed)&&Math.abs(i.angularSpeed)<10)&&Number.isFinite(i.flight)&&i.flight>0&&i.flight<=50&&qo(i.coast,3)&&(i.plotted==null||Array.isArray(i.plotted)&&i.plotted.length===i.path.length&&i.plotted.every(o=>qo(o,3)))&&[i.start,...i.path].every(o=>qo(o?.offset,3)&&(!o.body||this.worlds.some(n=>n.id===o.body)))&&(this.course=new cr(this.worlds,structuredClone(i)),this.auto=!0)}}function Ol(e,t){return new p4(e,t)}const V0=12.6,ja=b(),O1=b(),$a=b(),Oo=b(),nn=b(),Xi=b(),Nl=b(),m4=new D0(0,0,0,"YXZ"),x1=new K;function g4(e,t,s){const{center:i,size:o,yaw:n=0}=s,r=e.x-i[0],a=e.y-i[1],c=e.z-i[2],l=Math.cos(n),h=Math.sin(n);let u=0,d=V0;function f(p,m,y){const g=y*.5+.38;if(Math.abs(p)>g+V0*Math.abs(m))return!1;if(Math.abs(m)<1e-7)return Math.abs(p)<=g;const v=(-g-p)/m,x=(g-p)/m;return u=Math.max(u,Math.min(v,x)),d=Math.min(d,Math.max(v,x)),u<=d}return f(a,t.y,o[1])&&f(r*l-c*h,t.x*l-t.z*h,o[0])&&f(r*h+c*l,t.x*h+t.z*l,o[2])&&(!s.enabled||s.enabled())}function Ql(e,t){const s=e.near;if(O1.lengthSq()<150**2){for(const i of s.solids)if(g4(O1,nn,i))return!1}if(!$t(s.id)&&e.altitude<V0+15){for(let i=12;i>=2;i--)if(Nl.copy(ja).addScaledVector(nn,V0*i/12),Ge(s,Nl,$a,!0,t)<.47)return!1}return!0}class y4{enabled=!1;yaw=-.57;pitch=.285;reset(){this.enabled=!1,this.yaw=-.57,this.pitch=.285}orbit(t,s,i){this.yaw=(this.yaw-t)%(Math.PI*2),this.pitch=at(this.pitch+s,i.landed?-.052:-1.48,1.48)}aim(t,s,i,o){if(ja.copy(Y).applyQuaternion(t.rot).multiplyScalar(1.72).add(t.pos),s.quaternion.copy(t.rot).multiply(x1.setFromEuler(m4.set(-this.pitch,this.yaw,0))),Oo.set(0,0,1).applyQuaternion(s.quaternion),nn.copy(Oo),xe(t.near,t.pos,$a),kr(t.near,ja,O1),!Ql(t,i)){const n=Oo.angleTo($a);Xi.crossVectors(Oo,$a),Xi.lengthSq()<1e-9&&Xi.copy(ms),Xi.normalize();let r=!1,a=0,c=0;const l=h=>(nn.copy(Oo).applyAxisAngle(Xi,h),Ql(t,i));do{if(c=Math.min(n,c+.105),l(c)){r=!0;break}a=c}while(c<n);if(!r)return!1;for(let h=0;h<7;h++){const u=(a+c)/2;l(u)?c=u:a=u}nn.copy(Oo).applyAxisAngle(Xi,c),s.quaternion.premultiply(x1.setFromAxisAngle(Xi,c))}return s.position.copy(ja).addScaledVector(nn,V0),s.quaternion.multiply(x1.setFromAxisAngle(ms,.042/(o*o))),!0}}const mi=b(),Ys=b(),cs=b(),Ia=new K;function Xl(e,t){if(t.seated)return;const s=e.camera.position;e.camera.getWorldDirection(mi);const i=e.worlds[t.near.id];let o=-1,n;function r(a,c){if(a.enabled&&!a.enabled())return;Ys.fromArray(a.pos),c?Ys.applyQuaternion(t.rot).add(t.pos):Ys.add(i.center).add(i.site.position),Ys.sub(s);const l=a.id==="radio"?4.25:a.range??3.5,h=Ys.length();if(h>l)return;const u=Ys.normalize().dot(mi),d=a.id==="hatch",f=a.id==="seat",p=d||f?.52:h<1?.24:.67;if(u<p&&!(d&&h<.92)&&!(f&&h<.86))return;const m=u+.22*(1-h/l)+(d&&cs.z>2?.25:0);m>o&&(n=a,o=m)}if(!t.inside&&!t.eva)for(const a of i.building.points)r(a,!1);if(cs.subVectors(s,t.pos).applyQuaternion(Ia.copy(t.rot).invert()),(t.landed||t.eva)&&Math.abs(cs.x)<1.99&&cs.z>-1.88&&cs.y<3.69)for(const a of e.ship.points){if(a.id==="hatch"){if(cs.z<.16||cs.z<3.19&&!t.inside&&!t.hatch)continue}else if(!t.inside&&(!t.hatch||cs.z>3.25))continue;r(a,!0)}return n}const v4=b(...mh);function x4(e,t){if(!t.seated)return;const s=e.camera;if(Ia.copy(t.rot).invert(),cs.copy(s.position).sub(t.pos).applyQuaternion(Ia),cs.distanceToSquared(v4)>.02||(s.getWorldDirection(mi).applyQuaternion(Ia),mi.y>0||mi.z>-.12))return;let i=1,o;for(const a of e.ship.controls){if(mi.y>-.11&&a.code!=="KeyJ"||a.code==="KeyG"&&!t.landed&&!t.inCorona)continue;Ys.subVectors(a.at,cs);const c=mi.dot(Ys);if(c<=0)continue;const l=Ys.addScaledVector(mi,-c).lengthSq()/(a.radius*a.radius);l<i&&(o=a,i=l)}if(!o)return;const n=o.code==="KeyK"&&!t.power?"KeyR":o.code;if(n==="KeyG")return{code:n,label:"Wind watch  ·  Next phase"};if(n==="KeyJ")return{code:n,label:"Glass plates"};const r=n==="KeyL"?"Cabin lights":n==="KeyR"?t.power?"Drive power":"Start drive":n==="KeyV"?"Landing camera":n==="KeyX"?"Match velocity":n==="KeyN"?t.auto?"Take control":"Auto flight":n==="KeyB"?t.corona?"Kite notes":"Scan target":n==="KeyT"?"Next beacon":"Flight chart";return{code:n,label:r}}const b4=`
#include <packing>
uniform mat4 eyeToSun;
uniform vec3 volumeSun;
uniform vec2 frustumSlope;
uniform sampler2D solarDepth,depth,windField;
uniform float clip,reach,wet,strata;
uniform mat3 toSurface;
uniform vec3 localSea;
uniform vec2 waveClock;

float caustic(vec3 p){
  // Rotate the light field into a coordinate frame shared by all the
  // rays in the water. The sun stretches it into filaments below crests.
  vec2 q=localSea.xy+(toSurface*p).xy;
  vec2 h=texture2D(windField,q*.00135+waveClock*.00014).rg;
  float line=texture2D(windField,q*.0037+.009*h-waveClock*.0002).b;
  return .057+smoothstep(.45,.81,line)*2.17;
}

float opticalPath(vec2 uv) {
  if(reach<.01) return 0.;
  vec3 dir=vec3((2.*uv-1.)*frustumSlope,-1.);
  float z=clip/max(1.-texture2D(depth,uv).r,.000001);
  float d=min(z*length(dir),reach);
  dir=normalize(dir);
  vec3 start=eyeToSun[3].xyz;
  vec3 slope=mat3(eyeToSun)*dir;
  // Use a fixed screen-space sequence. Frame-dependent noise would
  // sparkle along the edge of the dome and among the window mullions.
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  float stepSize=d/strata;
  float dist=stepSize*(.04+.92*jitter);
  float od=0.;
  float extinction=mix(.088,.105,wet);
  float falloff=exp(-dist*extinction);
  float decay=exp(-stepSize*extinction);
  for(int i=0;i<32;i++){
    if(float(i)>=strata)break;
    vec3 p=start+slope*dist;
    float edge=min(min(p.x,p.y),min(1.-p.x,1.-p.y));
    // The sun uses Three's RGBADepthPacking, not a native depth buffer.
    float zSun=unpackRGBAToDepth(texture2D(solarDepth,p.xy));
    float transmit=smoothstep(-.00028,.00014,zSun-p.z)*smoothstep(.011,.109,edge);
    if(wet>.5)transmit*=caustic(dir*dist);
    od+=transmit*falloff;
    dist+=stepSize;
    falloff*=decay;
  }
  float angle=dot(dir,volumeSun);
  float forward=.21+.59*pow(1.265-.978*angle,-1.5);
  return od*stepSize*forward;
}
`,w4=`
uniform vec3 volumeColor;
uniform float reach;

// Reject a sample taken through a window when shading its frame. Blend
// four slightly offset quarter pixels away from silhouettes to suppress
// the stratification noise without spilling light into the cockpit.
float scatterTap(vec2 uv,float z){
  float value=texture2D(glow,uv).a;
  float gap=max(0.,min(38.,distanceZ(uv))-z);
  return value/(1.+gap*max(.2,6./z));
}
vec3 radiance(vec2 uv,float z){
  if(reach<.01)return vec3(0.);
  vec2 r=pixel*2.24;
  float l=scatterTap(uv+r,z)+scatterTap(uv-r,z)
         +scatterTap(uv+vec2(r.x,-r.y),z)+scatterTap(uv+vec2(-r.x,r.y),z);
  return volumeColor*min(.25*l,z*1.8)*smoothstep(.48,2.35,z);
}
`,Yl={vale:.0023,tide:.002,ember:.0036,rift:.0012,solar:0,relay:0},{smoothstep:Hl}=L;function M4(){const e=new Mt,t=new Mt,s=new Mt,i=new Mt,o=new z0,n={solarDepth:{value:null},windField:{value:ei()},eyeToSun:{value:new Gt},frustumSlope:{value:new ze},volumeSun:{value:new Mt},volumeColor:{value:new J},localSea:{value:new Mt},toSurface:{value:new z0},waveClock:{value:new ze},strata:{value:24},reach:{value:0},wet:{value:0}};function r(a,c,l,h,u,d){const{id:f,center:p,radius:m}=l,y=a.position.distanceTo(p)-m,g=n;if(g.reach.value=0,!Yl[f]||!c.shadow.map||c.intensity<.08||y>61)return;const v=c.intensity*.267*(1-Hl(y,9,61));if(g.solarDepth.value=c.shadow.map.texture,g.eyeToSun.value.multiplyMatrices(c.shadow.matrix,a.matrixWorld),g.frustumSlope.value.set(1/a.projectionMatrix.elements[0],1/a.projectionMatrix.elements[5]),s.subVectors(c.position,c.target.position).normalize(),h&&(i.subVectors(a.position,p).normalize(),s.projectOnPlane(i).multiplyScalar(.75),s.addScaledVector(i,Math.sqrt(1-s.lengthSq()))),g.volumeSun.value.copy(s).transformDirection(a.matrixWorldInverse),g.wet.value=h?1:0,g.strata.value=d===2?32:20,g.reach.value=h?21:29,h)g.volumeColor.value.set(5432813).multiplyScalar(v*.013),e.set(s.z,0,-s.x).normalize(),t.crossVectors(s,e),g.toSurface.value.set(e.x,e.y,e.z,t.x,t.y,t.z,s.x,s.y,s.z),g.localSea.value.copy(i.subVectors(a.position,p)).applyMatrix3(g.toSurface.value),g.toSurface.value.multiply(o.setFromMatrix4(a.matrixWorld)),g.waveClock.value.set(u,u*.56);else{const x=f==="vale"?1-Hl(i.subVectors(a.position,p).distanceTo(l.site.position),6.4,9.8):0;g.volumeColor.value.copy(c.color).multiplyScalar(v*(Yl[f]+x*.0031))}}return{uniforms:n,prepare:r}}const k4=`
varying vec2 v;
void main() { v=uv; gl_Position=vec4(position.xy,0.,1.); }
`,z4=`
precision highp sampler3D;
uniform sampler3D billows;
uniform sampler2D landscape;
uniform float clip, storm, innerR, outerR, sampleCount, energy;
uniform vec2 slope;
uniform mat3 orient;
uniform vec3 origin, sun, drift;
varying vec2 v;

// Upper-gradient erosion and a sharp dew point give a flatter cloud
// base than top. Retain a small break at each observatory's meridian.
float cloud(vec3 p, float h, bool shadow){
  vec3 w=p+drift;
  w.x+=h*5.;
  w.z+=h*h*2.;
  vec3 q=w*vec3(.031,.041,.025);
  float a=textureLod(billows,(q+vec3(1.4,2.57,1.3))/32.,0.).r;
  float b=textureLod(billows,(q*2.73+1.76*a)/32.,0.).r;
  float d=.57*a+.43*b;
  if(!shadow){
    float m=textureLod(billows,(q*5.137+2.4*b)/32.,0.).r;
    float c=textureLod(billows,(q*10.2-m)/32.,0.).r;
    float rip=textureLod(billows,(q*23.17-1.6*c)/32.,0.).r;
    d+=.302*(m-.5)+.153*(c-.5)+.077*(rip-.5);
  }
  d+=.047*storm-.196*h*h-.081*(1.-smoothstep(.0,.28,h));
  float openSky=(1.-smoothstep(14.,54.,length(p.xz)))*step(0.,p.y);
  float edge=smoothstep(.0,.146,h)*(1.-smoothstep(.66,1.,h));
  return smoothstep(.473,.731,d)*edge*(1.-.921*openSky);
}

// Traversal only visits the contiguous shell in front of the first
// surface. Rays leaving the inner sphere start on its positive root.
vec4 weather(vec3 ray, float limit){
  float b=dot(origin,ray), h2=dot(origin,origin)-b*b;
  float f=outerR*outerR-h2;
  if(f<=0.)return vec4(0.);
  float chord=sqrt(f);
  float farT=min(-b+chord,limit);
  float first=max(3.2,-b-chord);
  float hole=innerR*innerR-h2;
  if(hole>0.){
    float r=sqrt(hole);
    if(-b-r>0.)farT=min(farT,-b-r);
    else first=max(first,-b+r);
  }
  if(farT<=first+.04)return vec4(0.);
  float amount=farT-first;
  float total=clamp(ceil(amount*.76),9.,sampleCount);
  float dx=amount/total;
  float r=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  float t=first+dx*(.263+.474*r);
  vec3 sum=vec3(0.);
  float weight=1.;
  float invHeight=1./(outerR-innerR);
  float cosAngle=dot(sun,ray);
  float phase=.645+.129*pow(max(.0,1.49-1.35*cosAngle),-1.42);
  vec3 key=mix(vec3(1.84,.832,.33),vec3(.43,.55,.71),storm)*phase;
  vec3 ambient=mix(vec3(.099,.086,.165),vec3(.026,.048,.075),storm);
  for(int i=0;i<32;i++){
    if(float(i)>=total||weight<.032) break;
    vec3 p=origin+ray*t;
    float height=(length(p)-innerR)*invHeight;
    float d=cloud(p,height,false);
    if(d>.003){
      // Trace two widening steps toward the sun. Distant faces of the
      // same bank remain cool while the thin edges light up at dusk.
      vec3 probe=p+sun*6.;
      float occlusion=cloud(probe,(length(probe)-innerR)*invHeight,true);
      probe+=sun*10.;
      occlusion+=cloud(probe,(length(probe)-innerR)*invHeight,true)*1.35;
      float elevation=dot(normalize(p),sun);
      float light=smoothstep(-.39,.17,elevation);
      vec3 shade=ambient*(.52+.72*height);
      vec3 color=shade*(.19+.81*light)+key*light*exp(-1.85*occlusion)*(1.06-.43*d);
      color*=.13+.87*energy;
      float sigma=mix(.073,.085,storm)*d*(1.-smoothstep(64.,198.,t));
      float transmit=exp(-dx*sigma);
      sum+=weight*(1.-transmit)*color;
      weight*=transmit;
    }
    t+=dx;
  }
  return vec4(sum,1.-weight);
}
void main(){
  vec3 dir=vec3((2.*v-1.)*slope,-1.);
  float z=clip/max(1.-texture2D(landscape,v).r,.000001);
  // Compute a continuous background behind close cockpit frames. The
  // final, full-resolution visibility test retains their sharp edges.
  float endT=z<3.5?244.:min(244.,z*length(dir));
  gl_FragColor=weather(orient*normalize(dir),endT);
}`,S4=`
uniform float cloudAmount;
uniform sampler2D cloudColor;
uniform vec2 cloudPixel;
vec3 throughCloud(vec3 surface,vec2 uv,float z){
  if(cloudAmount<=0. || z<3.5) return surface;
  vec2 h=cloudPixel*.342;
  vec4 c=.25*(texture2D(cloudColor,uv+h)+texture2D(cloudColor,uv-h)
       +texture2D(cloudColor,uv+vec2(h.x,-h.y))+texture2D(cloudColor,uv+vec2(-h.x,h.y)));
  return surface+(c.rgb-c.a*surface)*cloudAmount*smoothstep(3.5,8.,z);
}
`;function A4(e){const t=Ht(314492),s=new Uint8Array(32**3);for(let u=0;u<s.length;u++)s[u]=t()*256;const i=new Mh(s,32,32,32);i.format=kh,i.minFilter=i.magFilter=So,i.wrapR=i.wrapS=i.wrapT=Mo,i.needsUpdate=!0;const o=new Fi(1,1,{type:wn,depthBuffer:!1}),n={cloudAmount:{value:0},cloudColor:{value:null},cloudPixel:{value:new ze}},r={billows:{value:i},landscape:{value:null},clip:{value:0},innerR:{value:0},outerR:{value:0},sampleCount:{value:16},storm:{value:0},energy:{value:1},slope:{value:new ze},origin:{value:new Mt},orient:{value:new z0},sun:{value:new Mt},drift:{value:new Mt}},a=new O(e,new Z({vertexShader:k4,fragmentShader:z4,uniforms:r,depthWrite:!1,depthTest:!1}));a.frustumCulled=!1;const{smoothstep:c}=L;function l(u,d,f,p,m,y,g,v){n.cloudAmount.value=0;const{id:x,radius:w}=m;if(x!=="vale"&&x!=="tide")return;const M=r.origin.value.subVectors(p.position,m.center).length()-w,k=c(M,8,26)*(1-c(M,62,138));if(k<.001)return;const C=x==="tide",_=g===2?4:5;o.setSize(Math.ceil(f.width/_),Math.ceil(f.height/_)),n.cloudPixel.value.set(1/o.width,1/o.height),n.cloudColor.value=o.texture,n.cloudAmount.value=k,r.storm.value=Number(C),r.energy.value=Math.min(1.2,y.intensity*.31),r.clip.value=p.near,r.landscape.value=f.depthTexture,r.slope.value.set(1/p.projectionMatrix.elements[0],1/p.projectionMatrix.elements[5]),r.orient.value.setFromMatrix4(p.matrixWorld),r.sun.value.subVectors(y.position,y.target.position).normalize(),r.sampleCount.value=g===2?32:21,r.innerR.value=w+(C?17:23),r.outerR.value=w+(C?49:54),r.drift.value.set(v*(C?1.6:.85),0,v*-.33),u.setRenderTarget(o),u.render(a,d)}function h(){o.dispose(),i.dispose(),n.cloudColor.value=null,n.cloudAmount.value=0}return{draw:l,uniforms:n,release:h,get active(){return n.cloudAmount.value>0}}}const _4=`
  attribute vec4 seed;
  attribute vec2 kind;
  uniform float seconds,amount;
  varying vec2 p;
  varying vec3 v;
  varying vec3 pane;
  varying vec2 right;
  varying float height;
  varying vec3 water;
  void main(){
    float run=kind.x;
    float age=fract(seconds*mix(.065+.087*seed.w,.136+.24*seed.w,run)+seed.z);
    float wet=amount*mix(smoothstep(.0,.016,age)*(1.-smoothstep(.68,1.,age)),1.,run);
    float drag=(.24+.59*seed.y)*run;
    float radius=kind.y*mix(.76+age*.45,1.,run);
    float tail=run*(8.+seed.z*15.)*smoothstep(.16,.65,age);
    p=vec2(position.x,position.y+(position.y*.5+.5)*tail);
    float travelled=age*(.39+1.11*age);
    // Occasional pinning at a scratch in the laminate. The trail and
    // the globule share a channel and move through the same bends.
    float flow=1.167-travelled+.013*sin(travelled*63.+seed.x*21.);
    float y=mix(seed.y-.01*age*age,flow,run)+p.y*radius*(1.+drag)/1.807;
    float wiggle=sin(y*41.+seed.x*23.)*.0049+.012*cos(y*24.+seed.y);
    float x=seed.x+(p.x*radius+wiggle*run)/mix(6.283,4.618,y);
    float a=3.14159265*x;
    vec3 point=vec3((2.-.53*y)*cos(a),1.31+1.76*y+.04*sin(a)*y,-.74-(2.86-.43*y)*sin(a));
    vec3 du=vec3(-sin(a)*(2.-.53*y),0.,-cos(a)*(2.86-.43*y));
    vec3 dv=vec3(-.53*cos(a),1.76+.04*sin(a),.43*sin(a));
    pane=normalize(mat3(modelMatrix)*cross(du,dv));
    right=normalize((mat3(modelViewMatrix)*du).xy+vec2(1.e-6,0.));
    v=cameraPosition-(modelMatrix*vec4(point,1.)).xyz;
    water=vec3(wet*(.7+.3*seed.z),tail,seed.x);
    height=y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
  }
`,C4=`
  varying vec2 p;
  varying vec3 v;
  varying vec3 pane;
  varying vec2 right;
  varying float height;
  varying vec3 water;
  uniform bool resolved;
  uniform sampler2D sceneLight,sceneDepth;
  uniform vec2 pixel;
  uniform vec3 sun;
  uniform float flash,light;
  void main(){
    if(height<=.016||height>=.988)discard;
    vec2 pixelUV=gl_FragCoord.xy*pixel;
    // Behind a cockpit strut, an instrument, or Leth's raised hand.
    if(resolved && texture2D(sceneDepth,pixelUV).r+.000009<gl_FragCoord.z)discard;
    vec2 q=p;
    q.x*=1.+.155*q.y;
    float trail=water.y;
    float side=sin(p.y*2.7+water.z*56.);
    float thin=clamp(.24+.09*side-.087*p.y/max(1.,trail),.072,.36);
    float stroke=step(.1,trail)*smoothstep(.19,.94,p.y)*(1.-smoothstep(trail*.63,trail+.75,p.y));
    float track=abs(p.x)/thin;
    float r=length(q);
    float feather=clamp(.51*fwidth(r),.085,.69);
    float rim=1.-smoothstep(1.-feather,1.+feather,r);
    float lace=stroke*(1.-smoothstep(.27,1.78,track))*(.45+.28*side);
    float coverage=max(rim,lace)*water.x;
    if(coverage<.012)discard;
    vec2 grad=mix(q,vec2(clamp(p.x/thin,-1.,1.),.084*side),stroke);
    float dome=sqrt(max(0.,1.-dot(grad,grad)));
    vec3 ray=normalize(v);
    vec3 n=normalize(pane);
    float facing=abs(dot(ray,n));
    vec2 tangent=normalize(right);
    vec2 vertical=vec2(-tangent.y,tangent.x)*sign(dot(ray,n));
    vec2 slope=tangent*grad.x+vertical*grad.y;
    float dark=1.-dome;
    float caustic=exp(-19.*dot(grad+vec2(.18,.57),grad+vec2(.18,.57)));
    float glint=exp(-43.*dot(grad-vec2(.21,.44),grad-vec2(.21,.44)));
    float bevel=pow(abs(dot(normalize(n+.83*vec3(slope,.0)),sun)),8.);
    float day=.055+.94*light;
    vec3 steel=vec3(.012,.032,.059);
    vec3 sky=vec3(.39,.69,.87)*day;
    vec3 lens=mix(steel,sky,smoothstep(-.3,.57,-grad.y));
    float opacity=.72;
    if(resolved){
      // A droplet is a tiny positive lens. Light arriving through most
      // of its surface comes from the opposite side of the image.
      vec2 shift=slope*vec2(pixel.x/pixel.y,1.)*(.017+.041*dark)*(.76+water.z*.35);
      vec2 displaced=clamp(pixelUV-shift,vec2(.001),vec2(.999));
      if(texture2D(sceneDepth,displaced).r<gl_FragCoord.z)displaced=pixelUV;
      vec3 refraction=texture2D(sceneLight,displaced).rgb;
      lens=mix(refraction,lens,.12+.36*dark);
      opacity=.94;
    }
    lens*=1.-.74*smoothstep(.55,.94,dark);
    lens+=vec3(.48,.8,.93)*caustic*(.31+day*.77);
    lens+=vec3(.74,.89,1.)*(glint*(.57+day*.88)+.24*bevel*day+flash*(glint*1.2+caustic+.44));
    lens+=vec3(.8,.37,.1)*pow(max(0.,grad.y),8.)*.079;
    gl_FragColor=vec4(lens,coverage*opacity*smoothstep(.06,.39,facing));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function T4(){const e=new ii;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new it([-1.32,-1.32,0,1.32,-1.32,0,-1.32,1.32,0,1.32,1.32,0],3));const t=[],s=[],i=Ht(913075);for(let o=0;o<6432;o++){const n=i()<.029;t.push(i(),i(),i(),i()),s.push(+n,n?.0047+i()**1.5*.0084:.0014+i()**3*.0069)}return e.setAttribute("seed",new ke(new Float32Array(t),4)),e.setAttribute("kind",new ke(new Float32Array(s),2)),e}function P4(){const e={seconds:{value:0},amount:{value:0},sun:{value:b()},flash:{value:0},light:{value:0},pixel:{value:new ze},resolved:{value:!1},sceneLight:{value:null},sceneDepth:{value:null}},t=new Z({uniforms:e,vertexShader:_4,fragmentShader:C4,transparent:!0,depthWrite:!1,side:tt,forceSinglePass:!0});let s;const i=b();function o(n,r,a,c,l,h,u,d,f,p){if(e.amount.value=0,!f?.visible||c.id!=="tide")return;const m=r.position,y=m.distanceTo(f.position),g=m.distanceTo(c.center)-c.radius;if(g>=43||y>18)return;const v=td(g);e.amount.value=v*(1-L.smoothstep(y,5,18)),s||(s=new O(T4(),t),s.name="Surface tension",s.frustumCulled=!1,s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1),s.geometry.instanceCount=[2420,4500,6432][a],s.matrixWorld.copy(f.matrixWorld),e.seconds.value=l?38.25:h,e.flash.value=l?0:d,e.sun.value.subVectors(u.position,u.target.position).normalize();const x=i.subVectors(m,c.center).normalize().dot(e.sun.value);e.light.value=L.smoothstep(x,-.18,.64)*Math.min(1,u.intensity*.58),e.resolved.value=!!p,e.sceneLight.value=p?.texture??null,e.sceneDepth.value=p?.depthTexture??null,n.getDrawingBufferSize(e.pixel.value),e.pixel.value.set(1/e.pixel.value.x,1/e.pixel.value.y),t.depthTest=!p;const w=n.autoClear,M=n.info.autoReset;n.autoClear=n.info.autoReset=!1;try{n.render(s,r)}finally{n.info.autoReset=M,n.autoClear=w}}return{draw:o,get amount(){return e.amount.value}}}function ld(e,t,s,i){if(i)return i(t,s);const o=e.autoClear;try{e.autoClear=!1,e.clearDepth(),e.render(t,s)}finally{e.autoClear=o}}function F4(){const e=new Er,t=new Er,s=new Mt,i=new gs,o=new WeakMap;function n(a){const c=o.get(a);if(c)return c;const l=a.getAttribute("position"),h=a.index,u=h?.count??l.count,d=[];for(let f=0;f<u;f+=288){const p=new Er,m=Math.min(u,f+288);for(let y=f;y<m;y++){const g=h?h.getX(y):y;p.expandByPoint(s.fromBufferAttribute(l,g))}d.push(p)}return o.set(a,d),d}function r(a){e.min.z>=-a.near||(e.max.z=Math.min(e.max.z,-a.near),t.union(e.applyMatrix4(a.projectionMatrix)))}return(a,c,l,h)=>{t.makeEmpty(),a.updateMatrixWorld(),a.traverseVisible(g=>{if(g instanceof bn){const v=g.matrixWorld.getMaxScaleOnAxis();s.setFromMatrixPosition(g.matrixWorld),e.set(s,s).expandByScalar(v)}else if(g instanceof O){const v=g.geometry;if(v.boundingBox||v.computeBoundingBox(),e.copy(v.boundingBox).applyMatrix4(g.matrixWorld),e.max.z>-.24&&e.max.z-e.min.z>.34){for(const x of n(v))e.copy(x).applyMatrix4(g.matrixWorld),r(c);return}}else return;r(c)});const{min:u,max:d}=t,f=Math.max(0,Math.floor((u.x+1)*.5*l)-3),p=Math.max(0,Math.floor((u.y+1)*.5*h)-3),m=Math.min(l,Math.ceil((d.x+1)*.5*l)+3),y=Math.min(h,Math.ceil((d.y+1)*.5*h)+3);return i.set(f,p,m-f,y-p)}}function R4(e,t,s,i){const o=F4(),n=new gs,r=new ze,a=new Fi(1,1,{type:wn,samples:4,resolveDepthBuffer:!1}),c=new O(i,new Z({uniforms:{source:{value:t.texture},crop:{value:n},offset:{value:r}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      uniform vec4 crop;
      void main(){
        vec2 v=crop.xy+crop.zw*uv;
        gl_Position=vec4(v*2.-1.,0.,1.);
      }
    `,fragmentShader:`
      uniform sampler2D source;
      uniform vec2 offset;
      void main(){
        vec4 c=texelFetch(source,ivec2(gl_FragCoord.xy-offset),0);
        float a=min(1.,c.a);
        if(a<.0001)discard;
        gl_FragColor=vec4(c.rgb/a,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));c.frustumCulled=!1;const l=new J,h=new gs;return Object.assign((d,f)=>{const{width:p,height:m}=t,y=o(d,f,p,m);if(y.z<=0||y.w<=0)return;const g=t.samples?t:a;if(n.set(y.x/p,y.y/m,y.z/p,y.w/m),r.set(0,0),g===a){const C=_=>Math.ceil(_/64)*64;a.setSize(Math.max(a.width,C(y.z)),Math.max(a.height,C(y.w))),r.set(y.x,y.y),a.viewport.set(-y.x,-y.y,p,m),y.x=y.y=0}c.material.uniforms.source.value=g.texture,h.copy(g.scissor);const v=g.scissorTest,x=g.resolveDepthBuffer;e.getClearColor(l);const w=e.getClearAlpha(),M=e.autoClear,k=e.getRenderTarget();try{g.scissorTest=!0,g.scissor.copy(y),g.resolveDepthBuffer=!1,e.setRenderTarget(g),e.setClearColor(0,0),e.autoClear=!0,e.render(d,f),e.setRenderTarget(k),e.autoClear=!1,e.render(c,s)}finally{g.scissorTest=v,g.scissor.copy(h),g.resolveDepthBuffer=x,e.getRenderTarget()!==k&&e.setRenderTarget(k),e.setClearColor(l,w),e.autoClear=M}},{samples(d){a.samples!==d&&(a.dispose(),a.samples=d)},release(){(a.width>1||a.height>1)&&a.setSize(1,1),c.material.uniforms.source.value=t.texture}})}const V4=`
// Use perceptual luminance to find fine, single-pixel features and diagonal
// steps. Return a fractional pixel of exposed colour from the other side
// of the stronger edge. Suppress along-edge averaging on a straight axis.
float densityOf(vec3 light){
  float lum=dot(light,vec3(.238,.677,.085));
  return sqrt(max(.0,lum)/(.48+max(.0,lum)));
}
float observed(vec2 p){
  return densityOf(texture2D(source,p).rgb);
}
vec3 smoothEdge(vec2 uv,vec3 base){
  vec2 x=vec2(pixel.x,0.), y=vec2(0.,pixel.y);
  vec3 left=texture2D(source,uv-x).rgb;
  vec3 right=texture2D(source,uv+x).rgb;
  vec3 top=texture2D(source,uv+y).rgb;
  vec3 bottom=texture2D(source,uv-y).rgb;
  float c=densityOf(base);
  float l=densityOf(left),r=densityOf(right),u=densityOf(top),d=densityOf(bottom);
  float lo=min(c,min(min(l,r),min(u,d)));
  float hi=max(c,max(max(l,r),max(u,d)));
  float contrast=hi-lo;
  if(contrast<max(.042,.128*hi))return base;
  float tl=observed(uv-x+y),tr=observed(uv+x+y);
  float bl=observed(uv-x-y),br=observed(uv+x-y);
  // Curvature across the three parallel sections measures how straight
  // a span of railing or type is, even on a sloping background.
  float across=abs(2.*l-tl-bl)+2.*abs(2.*c-u-d)+abs(2.*r-tr-br);
  float along=abs(2.*u-tl-tr)+2.*abs(2.*c-l-r)+abs(2.*d-bl-br);
  bool horizontal=across>along;
  float less=horizontal?d:l, more=horizontal?u:r;
  bool positive=abs(c-more)>abs(c-less);
  float other=positive?more:less;
  vec2 normal=(horizontal?y:x)*(positive?1.:-1.);
  vec2 tangent=horizontal?x:y;
  // Interpolate between sides of an edge and look for its ends.
  float mid=.5*(c+other);
  vec2 edge=uv+.5*normal;
  float delta=max(.016,abs(c-other)*.28);
  float a=observed(edge-tangent)-mid,b=observed(edge+tangent)-mid;
  float da=1.,db=1.;
  for(int i=0;i<3;i++){
    float stepSize=2.+float(i)*float(i);
    if(abs(a)<delta){a=observed(edge-tangent*stepSize)-mid;da=stepSize;}
    if(abs(b)<delta){b=observed(edge+tangent*stepSize)-mid;db=stepSize;}
  }
  float nearEnd=da<db?a:b;
  float offset=((nearEnd*(c-mid)<0.)&&abs(nearEnd)>delta)?.5-min(da,db)/(da+db):0.;
  // Keep the narrow markings on a compass. A very isolated lit or
  // unlit point still needs a small amount of coverage around it.
  float average=(2.*(u+d+l+r)+tl+tr+bl+br)/12.;
  float signal=smoothstep(.15,.94,abs(average-c)/contrast);
  float amount=max(offset,.34*signal);
  vec3 neighbor=horizontal?(positive?top:bottom):(positive?right:left);
  // Invert the compression after blending. Prevents the limb of Aster
  // bleeding into a dark strut when contrast spans many stops.
  float aWeight=amount/(.48+dot(neighbor,vec3(.238,.677,.085)));
  float bWeight=(1.-amount)/(.48+dot(base,vec3(.238,.677,.085)));
  return mix(base,neighbor,aWeight/(aWeight+bWeight));
}
`,B4="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",j4=`
varying vec2 v;uniform sampler2D source;uniform vec2 pixel;
void main(){
  vec3 c=texture2D(source,v+vec2(-1.,-1.)*pixel).rgb
        +texture2D(source,v+vec2(1.,-1.)*pixel).rgb
        +texture2D(source,v+vec2(-1.,1.)*pixel).rgb
        +texture2D(source,v+vec2(1.,1.)*pixel).rgb;
  c*=.25;
  float lum=dot(c,vec3(.22,.64,.14));
  gl_FragColor=vec4(min(c,vec3(4.))*smoothstep(.57,2.7,lum),1.);
}`,$4=`
varying vec2 v;uniform sampler2D highlights;uniform vec2 pixel;
${b4}
void main(){
  vec2 spread=pixel*5.1;
  vec3 b=texture2D(highlights,v).rgb*.19;
  for(int i=0;i<10;i++){
    float a=float(i)*2.4;
    vec2 dir=vec2(cos(a),sin(a));
    b+=texture2D(highlights,v+dir*spread*(1.+float(i)*.49)).rgb*.081;
  }
  gl_FragColor=vec4(b,opticalPath(v));
}`,Gl=`
varying vec2 v;
uniform vec2 pixel;
uniform sampler2D source,glow,depth;
uniform float clip,distort,t,gain;

float distanceZ(vec2 uv){
  return clip/max(1.-texture2D(depth,uv).r,.000001);
}
${w4}
${S4}
#ifdef ANTIALIAS_EDGES
${V4}
#endif
float contact(vec2 uv,float z){
  float sum=0., count=0.;
  // Compare opposed samples to reject a sloping, unoccluded plane.
  float radius=clamp(.025/max(.01,z),2.*pixel.y,.021);
  vec2 d=vec2(radius*pixel.x/pixel.y,0.);
  for(int i=0;i<5;i++){
    vec2 s=d*(.32+float(i)*.17);
    float l=z-distanceZ(uv+s), r=z-distanceZ(uv-s);
    float lWeight=1.-smoothstep(.10,.63,abs(l));
    float rWeight=1.-smoothstep(.10,.63,abs(r));
    sum+=max(0.,smoothstep(-.06,.06,l)*lWeight+smoothstep(-.06,.06,r)*rWeight-.5*(lWeight+rWeight));
    d=mat2(-.74,.673,-.673,-.74)*d;
  }
  return clamp(1.-.12*sum, .68,1.);
}
void main(){
  vec2 uv=v;
  float z=distanceZ(v);
  if(distort>.0){
    vec2 p=v*59.+vec2(t*1.8,t*.78);
    uv+=vec2(sin(p.y*.86+p.x*.19),cos(p.x*.33-p.y*.92))*.00083*distort*smoothstep(2.,11.,z);
  }
  vec3 c=texture2D(source,uv).rgb;
  #ifdef ANTIALIAS_EDGES
    c=smoothEdge(uv,c);
  #endif
  if(z<25.)c*=mix(1.,contact(uv,z),1.-smoothstep(11.,24.,z));
  c+=texture2D(glow,uv).rgb*.113;
  c=throughCloud(c,uv,z);
  c+=radiance(uv,z);
  vec2 coord=v*2.-1.;
  float vignette=1.-.13*smoothstep(.26,1.88,dot(coord,coord));
  c*=gain*vignette;
  c=max(vec3(0.),(c-.08)*1.017+.08);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(n-.5)*.006;
}`;function I4(e){const t=!!e.extensions.has("EXT_color_buffer_float"),s=new Fi(1,1,{type:wn,depthTexture:new g2(1,1,y2)}),i=new Fi(1,1,{type:wn,depthBuffer:!1}),o=i.clone(),n=new js(2,2),r=M4(),a=A4(n),c=P4(),l={...r.uniforms,...a.uniforms,source:{value:s.texture},highlights:{value:o.texture},depth:{value:s.depthTexture},glow:{value:i.texture},pixel:{value:new ze},clip:{value:.045},t:{value:0},gain:{value:1},distort:{value:0}},h=C=>new O(n,new Z({uniforms:l,vertexShader:B4,fragmentShader:C,depthTest:!1,depthWrite:!1})),u=h(j4),d=h($4),f=h(Gl),p=h(Gl);p.material.defines.ANTIALIAS_EDGES=1,u.frustumCulled=d.frustumCulled=f.frustumCulled=p.frustumCulled=!1;let m=!1;function y(C){m&&!C&&k?.release(),m=C}const g=new v2(-1,1,1,-1,0,1),v=new ze;async function x(C,_,A){C.updateMatrixWorld(),_.updateMatrixWorld();const V=new ot,F=new Set,j=new Ar().setFromProjectionMatrix(new Gt().multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));C.traverseVisible(R=>{if(R.layers.test(_.layers)&&(R instanceof O||R instanceof zh||R instanceof si||R instanceof bn)&&!(R.frustumCulled&&!(R instanceof bn?j.intersectsSprite(R):j.intersectsObject(R)))){V.children.push(R);for(const B of Array.isArray(R.material)?R.material:[R.material])for(const $ of Object.values(B))$ instanceof Ka&&!$.isRenderTargetTexture&&$.image?.width&&F.add($)}});const T=e.getRenderTarget(),S=A>0&&t,z=[];try{S&&e.setRenderTarget(s),z.push(e.compileAsync(V,_,C)),S&&z.push(e.compileAsync(u,g),e.compileAsync(d,g))}finally{S&&e.setRenderTarget(T)}S&&z.push(e.compileAsync(f,g)),await Promise.all(z);let P=performance.now();for(const R of e.info.programs??[]){if(e.getContext().isContextLost())return;R.getUniforms(),performance.now()-P>16&&(await new Promise(requestAnimationFrame),P=performance.now())}for(const R of F){if(e.getContext().isContextLost())return;e.initTexture(R),performance.now()-P>16&&(await new Promise(requestAnimationFrame),P=performance.now())}}function w(C,_,A,V,F,j,T,S,z,P,R=!1,B,$=0,D=V,E){if(e.toneMappingExposure=j,A===0||!t){E?E():e.render(C,_),S&&c.draw(e,_,A,S,P,D,T,$,B);return}e.getDrawingBufferSize(v);const{x:Q,y:N}=v,W=A===2?4:2;m&&k?.samples(W);const I=m?0:W;s.samples!==I&&(s.dispose(),s.samples=I),s.setSize(Q,N),i.setSize(Math.ceil(Q/4),Math.ceil(N/4)),o.setSize(i.width,i.height),l.pixel.value.set(1/Q,1/N),l.clip.value=_.near,l.t.value=V,l.distort.value=F,e.setRenderTarget(s),e.render(C,_),R||!S?(a.uniforms.cloudAmount.value=0,r.uniforms.reach.value=0):(a.draw(e,g,s,_,S,T,A,P?0:V),r.prepare(_,T,S,z,P?0:V,A)),e.setRenderTarget(o),e.render(u,g),e.setRenderTarget(i),e.render(d,g),e.setRenderTarget(null),e.render(m?p:f,g),S&&c.draw(e,_,A,S,P,D,T,$,B,s)}function M(){s.dispose(),o.dispose(),i.dispose(),a.release(),k?.release()}const k=t?R4(e,s,g,n):void 0;return{draw:w,capable:t,release:M,banks:a,glass:c,warm:x,foreground:k,adapt:y}}class E4{anchor;age=0;from=b();forward=b();direction=b();previous=b();attitude=new K;offset=new Gt;eye=b();gaze=b();light=b();turn=new K;invalidate(){this.anchor=void 0}prepare(t,s,i,o,n,r){const a=t.shadowMap,c=s.intensity===0&&!!s.shadow.map;if(a.autoUpdate=i.quality>0&&!c,c||a.autoUpdate){a.needsUpdate=!1,this.invalidate();return}this.age+=r;const l=n?"moth":o.near.id,h=n?o.pos:o.near.center,u=this.eye.subVectors(i.camera.position,h),d=i.camera.getWorldDirection(this.gaze),f=this.light.copy(i.sun);n&&(this.turn.copy(o.rot).invert(),u.applyQuaternion(this.turn),d.applyQuaternion(this.turn),f.applyQuaternion(this.turn));const p=this.anchor!==l||this.age>.32||this.from.distanceToSquared(u)>.46**2||this.forward.dot(d)<.964||this.direction.angleTo(f)>(n?.0018:.02);a.needsUpdate=p,p?(this.anchor=l,this.from.copy(u),this.forward.copy(d),this.direction.copy(f),this.age=0):(n?(this.turn.premultiply(this.attitude),this.offset.makeRotationFromQuaternion(this.turn),this.offset.setPosition(this.eye.copy(h).applyQuaternion(this.turn).negate().add(this.previous))):this.offset.makeTranslation(this.eye.subVectors(this.previous,h)),s.shadow.matrix.multiply(this.offset)),n&&this.attitude.copy(o.rot),this.previous.copy(h)}}function D4(e,t,s){const i=e.createRenderbuffer(),o=e.createRenderbuffer(),n=e.createFramebuffer();function r(){e.deleteFramebuffer(n),e.deleteRenderbuffer(i),e.deleteRenderbuffer(o)}if(!n||!o||!i){r();return}e.bindFramebuffer(e.FRAMEBUFFER,n),e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorage(e.RENDERBUFFER,e.RGBA8,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,i),e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH24_STENCIL8,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,o);const a=e.checkFramebufferStatus(e.FRAMEBUFFER);if(e.bindRenderbuffer(e.RENDERBUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null),a!==e.FRAMEBUFFER_COMPLETE){r();return}const c=l=>{const h=l?e.DRAW_FRAMEBUFFER:e.READ_FRAMEBUFFER;e.bindFramebuffer(h,n),e.blitFramebuffer(0,0,t,s,0,0,t,s,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(h,null)};if(c(!0),e.getError()!==e.NO_ERROR){r();return}return{w:t,h:s,blit:c,release:r}}const L4=/^(Airframe|Cockpit|Moth silhouette) \/ (alloy|hull|decal)/,W4=/^(Observatory ·|Refractor & study ·|Harbor ·|Lower spring ·|Architecture •)/,U4=/^(Wind-bent cedar and willow|Gneiss and moss|The spring escarpment|Violet escarpment|Spherical terrain|Gravel margin|Fallen silicates)$/;function q4(e,t){const{system:s,m:i}=t,{camera:o,scene:n,frame:r,ship:a,worlds:c,lights:l}=s,h=e.getContext();let u;const d=o.position.clone(),f=d.clone(),p=d.clone(),m=o.quaternion.clone(),y=m.clone(),g=d.clone(),v=o.projectionMatrix.clone(),x=r.sun.clone();let w=-1e6,M=0,k=0,C=-1e6,_,A,V=!1,F=h.getContextAttributes()?.antialias!==!1,j=!1,T=!1,S=!1;const z=new Set,P=new O(new Ct,new Et);P.geometry.setDrawRange(0,0),P.frustumCulled=!1,P.onBeforeRender=()=>u.blit(!0);function R(){u?.release(),u=void 0,_=void 0,V=!1,z.clear(),P.geometry.dispose(),P.material.dispose()}function B(W){if(!(W instanceof O)||W.children.length||Array.isArray(W.material)||!W.material.visible||W.material.transparent)return!1;if(!W.material.depthWrite)return W.renderOrder===1999&&W.parent===n&&o.getWorldDirection(d).dot(r.sun)<.86;let I=W;for(;I.parent&&I.parent!==n;)I=I.parent;return I===a.group?L4.test(W.name):I!==i.near.group?I===c.tide.group&&W.name==="Pelagic shell":W4.test(W.name)&&!W.name.endsWith("glow")||U4.test(W.name)}function $(W){return W===P?1:z.has(W)?0:2}function D(W,I){return $(W.object)-$(I.object)||W.groupOrder-I.groupOrder||W.renderOrder-I.renderOrder||W.material.id-I.material.id||W.z-I.z||W.id-I.id}function E(){z.clear(),n.traverseVisible(W=>{B(W)&&z.add(W)}),n.add(P),e.setOpaqueSort(D);try{e.render(n,o)}finally{e.setOpaqueSort(null),n.remove(P)}}function Q(){e.clear(!0,!0,!1),u.blit(!1),e.autoClear=!1;for(const W of z)W.visible=!1;try{e.render(n,o)}finally{e.autoClear=!0;for(const W of z)W.visible=!0}}function N(){const W=!t.scope&&!t.photographing&&!t.shutter&&!t.hull.enabled&&!t.transit&&!t.landing&&!t.feed,{near:I,pos:X,rot:et}=i,dt=h.drawingBufferWidth,ct=h.drawingBufferHeight,nt=r.time-C;if(C=r.time,!W||F||r.quality!==0||i.wet||i.landed!==I||I.id!=="vale"&&I.id!=="rift"||e.getRenderTarget()||e.getScissorTest()||!e.autoClear||e.shadowMap.autoUpdate||!e.sortObjects||r.pulse<.04||n.background)return V=!1,_=void 0,e.render(n,o);if(u&&(u.w!==dt||u.h!==ct)&&R(),d.subVectors(o.position,I.center),g.subVectors(X,I.center),_!==I.group||!v.equals(o.projectionMatrix)||nt<0||nt>.22||d.distanceToSquared(f)>1e-10||1-Math.abs(m.dot(o.quaternion))>1e-12||g.distanceToSquared(p)>1e-10||1-Math.abs(y.dot(et))>1e-12||i.power!==T||i.hatch!==j||a.clipped!==A||t.lights!==S)return V=!1,_=I.group,f.copy(d),m.copy(o.quaternion),p.copy(g),y.copy(et),v.copy(o.projectionMatrix),j=i.hatch,A=a.clipped,T=i.power,S=t.lights,e.render(n,o);if(V&&!e.shadowMap.needsUpdate&&r.time-w<=.33&&Math.abs(l.sun.intensity-k)<.055&&Math.abs(e.toneMappingExposure-M)<.009&&x.distanceToSquared(r.sun)<144e-6){for(const Tt of z)Tt.visible||(V=!1);if(V)return Q()}if(!e.shadowMap.needsUpdate&&l.sun.intensity>0)return V=!1,e.render(n,o);if(!u&&(u=D4(h,dt,ct),!u))return F=!0,e.render(n,o);w=r.time,M=e.toneMappingExposure,k=l.sun.intensity,x.copy(r.sun),E(),V=!0}return{draw:N,release:R}}const B0=2439513,hr=1054759,dr=4284029,m0=14138251,ur=16772549,O4=15830312,fr=12806697,{cos:Hs,sin:Ci,PI:xo,abs:g0}=Math;function N4(e){const s=new Uint8Array(147456);let i=3917;for(let r=0;r<192;r++)for(let a=0;a<192;a++){const c=Ri*a/8,l=Ri*r/8,h=Hs(c+.141*Ci(l)),u=Hs(l+.127*Hs(c)),d=.5+.5*Hs((c-l)/3);i=1664525*i+1013904223>>>0;const p=176+(i/4294967296-.5)*72+38*(h*d+u*(1-d))+19*Hs((c+l)/2)+8*Hs(c/8+l/6),m=(r*192+a)*4;s[m]=s[m+1]=s[m+2]=Math.min(255,p),s[m+3]=255}const o=new zr(s,192,192);o.wrapS=o.wrapT=Mo,o.magFilter=So,o.minFilter=yh,o.generateMipmaps=!0,o.anisotropy=4,o.repeat.setScalar(3.5),o.needsUpdate=!0;const n=e.material.hull.clone();return n.map=o,n.metalness=0,n.bumpMap=e.quality===0?null:o,n.bumpScale=.003,n.roughness=.96,n}function N1(e,t){const s=e.map(([n,r,a])=>b(n,r,a)),i=s.map((n,r)=>{const a=t?b(...t):s[Math.min(r+1,e.length-1)].clone().sub(s[Math.max(0,r-1)]).normalize(),c=a.clone().cross(t?b(0,0,1):b(0,1,0)).normalize();return{p:n,side:c,face:c.clone().cross(a)}}),o=n=>Math.sign(n)*Math.pow(g0(n),.85);return(n,r,a=0)=>{const c=Math.min(e.length-2,Math.floor(n)),l=h=>i[h].p.clone().addScaledVector(i[h].side,o(Ci(r))*(e[h][3]+a)).addScaledVector(i[h].face,o(Hs(r))*(e[h][4]+a));return l(c).lerp(l(c+1),n-c).toArray()}}function Q1(e,t,s,i,o=16){e.skin(s,o,i,(n,r)=>t(i*r,(n-.5)*Ri))}function an(e,t,s,i,o,n,r,a){const c=h=>r*(1-.245*Math.pow(g0(2*h-1),4)),l=(h,u,d)=>t(i+(o-i)*h,n+u*c(h),d);if(e.skin(s,10,8,(h,u)=>{const d=2*h-1,f=.023-.02*Math.pow(Math.max(g0(d),g0(u*2-1)),5);return l(u,d,f)}),a)for(const h of[-1,1])for(let d=0;d<6;d++){const f=.1+.8*d/6;e.rod(a,l(f,h*.76,.019),l(f+.077,h*.76,.019),.006,4,.006,!0)}}function Q4(e,t){for(let i=0;i<4;i++){const o=.156-i*.275,n=[.14,.143,.141,.123][i],r=N1([[1.334,o-.084,.216,.093,n*.71],[1.39,o-.018,.124,.169,n],[1.398,o+.013,.03,.171,n*1.04],[1.339,o,-.104,.124,n*.938],[1.343,o,-.211,.134,n],[1.305,o-.019,-.319,.126,n*.94],[1.191,o-.043,-.442,.127,n],[.962,o-.06,-.503,.125,n],[.793+i*.046,o-.102,-.48,.039,n*.51],[.752+i*.046,o-.123,-.467,0,0]]);Q1(e,r,B0,9,10),an(e,r,i===0?ur:m0,.91,3.1,1.09,1.072),i===0&&an(e,r,fr,3.34,4.69,1.06,.97)}const s=N1([[1.38,.158,.088,.149,.138],[1.397,.061,.084,.174,.193],[1.426,-.111,.08,.197,.263],[1.456,-.214,.109,.223,.29],[1.474,-.369,.145,.253,.333],[1.539,-.556,.175,.321,.378],[1.58,-.723,.217,.336,.38],[1.653,-.841,.238,.342,.38],[1.743,-.937,.269,.311,.342],[1.774,-1.061,.286,.192,.199]],[0,-1,0]);Q1(e,s,dr,9),an(e,s,m0,.5,4.92,-1.403,.949,fr),an(e,s,B0,.74,6.11,.144,.706,m0);for(const i of[1.294,1.921,2.58])e.skin(2835297,9,4,(o,n)=>s(i+.38*n+.3*Ci(xo*o),.622-o,.02+.029*Ci(xo*n)*Ci(xo*o)));t.on([1.417,-.36,.501],[-.419,-.291,.209],()=>{t.disc(q.steel,[0,0,.001],.117,.047,20),t.hoop(q.brass,[0,0,.024],.108,.011,void 0,20),t.disc(q.ink,[0,0,.024],.099,.007,20);for(const i of[-1,1])t.on([.04*i,.019,.027],[0,0,i*.57],()=>{t.bead(q.brass,[0,0,0],.041,9,[1.13,.626,.298])}),t.bead(q.copper,[.031*i,-.03,.027],.026,8,[1,.959,.528]);t.box(q.brass,[0,0,.038],[.015,.086,.012])})}function X4(e){const t=N1([[.704,-.811,.685,0,0],[.719,-.811,.689,.076,.071],[.748,-.806,.682,.123,.117],[.819,-.79,.705,.154,.147],[.901,-.75,.719,.166,.159],[.995,-.707,.749,.169,.161],[1.057,-.691,.763,.159,.155],[1.088,-.69,.751,.152,.148],[1.128,-.694,.739,.168,.161],[1.207,-.713,.714,.183,.179],[1.324,-.733,.659,.199,.204],[1.43,-.747,.582,.207,.218],[1.548,-.743,.465,.224,.21],[1.633,-.73,.374,.171,.151],[1.706,-.72,.266,0,0]],[1,0,0]);Q1(e,t,B0,14,20),an(e,t,ur,2.26,5.74,-.614,.976,fr),an(e,t,m0,8.04,12.83,-.56,1.109,hr);for(const s of[6,6.68,7.36])e.skin(dr,12,4,(i,o)=>t(s+.51*o+.13*Hs(i*xo),i*3.86-2.29,.013*Ci(o*xo)));e.skin(O4,24,6,(s,i)=>t(8.04+1.01*i,(s-.5)*Ri,.034-.039*Math.pow(g0(2*i-1),6))),e.pipe(hr,Array.from({length:13},(s,i)=>t(.77+i*.931,-1.665,.007)),.013,19,5)}function Y4(e,t){const s=[1.817,-.94,.315],i=[-.52,0,.765];e.on(s,i,()=>{const o=[[.219,.337,dr],[.172,.4,B0],[.089,.407,B0],[.058,.439,hr],[-.051,.439,8073249],[-.122,.464,8791327],[-.172,.461,hr],[-.253,.472,ur],[-.31,.459,m0],[-.47,.514,ur],[-1.44,.565,dr]];for(let n=1;n<o.length;n++){const[r,a]=o[n-1],[c,l,h]=o[n];e.rod(h,[0,r,0],[0,c,0],a,22,l,!0)}for(let n=0;n<12;n++){const r=.188*n-1.08;e.box(fr,[.436*Ci(r),.008,.436*Hs(r)],[.012,.063,.012],0,[0,r,0])}}),t.on(s,i,()=>{for(const[o,n,r]of[[.064,.438,.018],[-.053,.443,.013],[-.167,.458,.011]])t.hoop(q.brass,[0,o,0],n,r,[xo/2,0,0],22);t.on([-.157,-.023,.425],[0,-.353,0],()=>{t.box(q.copper,[0,0,0],[.12,.196,.037],.017),t.disc(q.brass,[0,0,.026],.042,.022,12),t.box(q.brown,[0,0,.038],[.06,.009,.006],0,[0,0,.612])})})}const Zl={echo:0,moth:.411,pier:.822,choir:1.233,rain:1.233,sky:-.411};function H4(e,t){const s=e.palette,i=new ho(s),o=new ho(s);Q4(i,e),Y4(i,e);const n=i.finish("Leth / right pressure glove",!1),r=b(1.451,-.741,.486);o.on(r.clone().negate().toArray(),[0,0,0],()=>X4(o));const a=o.finish("Leth / thumb",!1);a.position.copy(r);const c=N4(s);for(const m of[...n.children,...a.children])m.material=c;n.add(a,t);let l,h=-1/0,u=1,d=1,f=0;function p(m,y){y.reduced||!y.dt||y.time-h>.39||y.time<h||!l?u=1:l!==m.mode&&(f=t.rotation.z,d=Math.sign(Zl[m.mode]-f),u=0),h=y.time,l=m.mode,u=Math.min(1,u+y.dt/.36);const v=u===1?0:Ci(xo*u)**2;t.rotation.z=L.lerp(f,Zl[m.mode],L.smoothstep(u,.04,.62)),a.position.x=r.x-d*.034*v,a.rotation.z=-d*.106*v,a.rotation.y=.008*v}return{group:n,update:p}}const{sin:se,cos:Ze,PI:Xe}=Math,Kl=2323565,Jo=1128245,G4=4359288,hd=6828830,dd=-.113,ud=.239,Jl="#ffd091",Z4="#8affa7",K4="#adfff2",so=e=>Math.atan(e*.722)*1.18;function J4(e,t){const s=t/1.75;e.translate(t/2,.875*s),e.scale(s,s),e.beginPath(),e.arc(0,0,.875,Xe,Ri),e.lineTo(.875,.15),e.lineTo(-.875,.15),e.closePath(),e.clip();const i=e.createRadialGradient(0,-.27,.26,0,-.139,.864);i.addColorStop(0,"#f6e4b7"),i.addColorStop(.74,"#edcd8e"),i.addColorStop(.94,"#b17a43"),i.addColorStop(1,"#774d2b"),e.fillStyle=i,e.fillRect(-1,-1,2,2),e.textAlign="center",e.textBaseline="middle";const o=(a,c,l,h,u)=>{e.strokeStyle=u,e.lineWidth=c,e.beginPath(),e.arc(0,0,a,l-Ji,h-Ji),e.stroke()},n=so(Xe);o(.69,.011,-n,n,"#5a3121"),o(.815,.017,-n,n,"#311912"),o(.812,.046,-so(.18),so(.18),"#157670");for(const a of[-1,1])o(.799,.022,a>0?so(Ji):-n,a>0?n:-so(Ji),"#a23b1a");for(let a=-180;a<=180;a+=5){const c=Math.abs(a);if(c>=90&&c%30!==0)continue;const l=so(a*Xe/180);e.save(),e.rotate(l),e.fillStyle=c>=90?"#9d361b":"#382219";const h=c%30===0,u=h?.021:.01;e.fillRect(-u/2,-.803,u,h?.134:.068),e.restore(),(c===0||c===30||c===60||c===120)&&(e.fillStyle="#382219",e.save(),e.scale(.001,.001),e.font="bold 104px sans-serif",e.fillText(String(c),se(l)*581,-Ze(l)*581),e.restore())}e.save(),e.scale(.001,.001),e.fillStyle="#20463f",e.font="900 137px sans-serif",e.fillText("REED",0,-333),e.font="bold 51px monospace",e.fillText("D I R E C T I O N",0,-219),e.fillStyle="#3e251b",e.font="bold 108px monospace",e.fillText("L",-553,28),e.fillText("R",553,28);for(const a of[-1,1])e.beginPath(),e.moveTo(a*747,23),e.lineTo(a*649,-28),e.lineTo(a*674,24),e.lineTo(a*649,75),e.fill();e.fillStyle="#bf4020",e.beginPath(),e.moveTo(-41,-854),e.lineTo(41,-854),e.lineTo(0,-766),e.fill(),e.restore();const r=e.createLinearGradient(-.617,-.788,.15,.246);r.addColorStop(0,"#fff5ce01"),r.addColorStop(.18,"#fff5ce3c"),r.addColorStop(.214,"#fff5ce13"),r.addColorStop(.24,"#fff5ce36"),r.addColorStop(.269,"#fff5ce00"),r.addColorStop(.858,"#85402000"),r.addColorStop(1,"#421c096b"),e.fillStyle=r,e.fillRect(-1,-1,2,2);for(let a=0;a<117;a++){const c=se(a*18.47)*.863,l=-Math.abs(Ze(a*7.873)*.91);e.strokeStyle=a%3?"#ffedb944":"#6a4f301c",e.lineWidth=.0023,e.beginPath(),e.moveTo(c,l),e.lineTo(c+se(a)*.075,l+.027),e.stroke()}o(.854,.04,-Ji,Ji,"#60311349"),o(.843,.012,-.933,-.351,"#fff6bdb1"),o(.848,.007,.923,1.48,"#fff6bda9")}function tm(e){e.box(q.ink,[0,0,-.059],[2.38,2.656,.614],.23),e.box(Jo,[0,0,-.053],[2.391,2.676,.445],.201),e.box(q.copper,[0,0,.024],[2.391,2.69,.177],.081),e.box(q.ink,[0,0,.104],[2.386,2.674,.171],.079),e.box(Kl,[0,0,.177],[2.357,2.659,.334],.164),e.box(G4,[0,.565,.314],[2.256,1.381,.107],.049),e.box(Kl,[0,.566,.328],[2.229,1.351,.096],.044);function t(o,n,r,a){e.disc(q.ink,[o,n,r],.052,.023,10),e.disc(q.nickel,[o,n,r+.016],.039,.021,10),e.box(q.ink,[o,n,r+.027],[.058,.009,.003],0,[0,0,a])}for(const o of[-1,1]){const n=o*1.14;e.box(hd,[n,-.444,.003],[.165,1.48,.588],.081);for(let r=0;r<15;r++){const a=.153-.083*r;e.rod(q.tan,[o*1.221,a,-.116],[o*1.221,a-.046,-.116],.008,5),e.rod(q.tan,[o*1.221,a,.128],[o*1.221,a-.046,.128],.008,5)}for(const r of[.201,-1.066])e.box(q.copper,[n,r,.001],[.184,.119,.61],.047);t(o*1.013,1.141,.389,o*.703),t(o*.981,-1.124,.352,-o*.521)}e.on([dd,ud,0],[0,0,0],()=>{e.skin(Jo,44,1,(o,n)=>[.936*se((o-.5)*Xe),n*.936*Ze((o-.5)*Xe),.396]),e.box(q.ink,[0,-.06,.409],[1.909,.283,.108],.044),e.box(q.brass,[0,-.06,.435],[1.861,.252,.076],.036),e.box(q.ink,[0,-.052,.449],[1.789,.209,.071],.027),e.skin(q.ink,44,1,(o,n)=>[(.887+.059*n)*se((o-.5)*Xe),(.887+.059*n)*Ze((o-.5)*Xe),.443]),e.hoop(q.steel,[0,0,.441],.919,.061,void 0,44,Xe),e.hoop(q.brass,[0,0,.489],.911,.05,void 0,44,Xe),e.hoop(q.nickel,[0,0,.509],.867,.015,void 0,44,Xe);for(let o=0;o<=34;o++){const n=o*Xe/34;e.rod(q.copper,[Ze(n)*.927,se(n)*.927,.468],[Ze(n)*.952,se(n)*.952,.505],.029,6)}e.skin(16777215,1,1,(o,n)=>[(o-.5)*1.75,n*1.026-.151,.495],"decal",[0,0,1,1]),e.disc(q.ink,[0,0,.506],.149,.021,24),e.disc(q.copper,[0,0,.519],.118,.023,24),e.disc(q.brass,[0,0,.567],.081,.068,18),e.disc(q.ink,[0,0,.599],.047,.024,12),e.box(q.nickel,[0,0,.612],[.071,.013,.006],0,[0,0,.561])}),e.box(Jo,[.976,.598,.396],[.243,.925,.091],.042),e.box(q.brass,[.976,.598,.424],[.218,.82,.094],.047),e.box(q.ink,[.976,.598,.451],[.188,.761,.081],.04),e.box(q.ink,[-.119,-.273,.414],[1.954,.672,.112],.052),e.box(q.brass,[-.119,-.273,.457],[1.895,.632,.107],.05),e.box(q.black,[-.119,-.273,.491],[1.832,.576,.074],.033),e.rod(q.brass,[-.936,-.564,.478],[.7,-.564,.478],.033,8);for(const o of[-1,1])t(.983,-.273+o*.276,.361,o*1.141);e.disc(q.black,[.973,-.259,.368],.141,.05,16),e.disc(q.brass,[.973,-.259,.401],.119,.061,16),e.disc(Jo,[.973,-.259,.446],.091,.046,16);const s=new ho(e.palette);for(const o of[-1,1]){const n=.693*o;e.disc(q.black,[n,-.915,.37],.277,.092,24),e.hoop(q.brass,[n,-.915,.414],.245,.027),e.disc(q.steel,[n,-.915,.474],.218,.132,24);const r=o>0?s:e,a=o>0?0:n,c=o>0?0:-.915;for(let l=0;l<17;l++){const h=l*Ri/17;r.disc(q.ink,[a+.216*Ze(h),c+.216*se(h),.486],.024,.131,6)}r.disc(q.pine,[a,c,.552],.185,.043,18),r.box(q.bone,[a-.048*o,c+.093,.578],[.029,.124,.01],0,[0,0,o*.47])}e.box(Jo,[0,-.939,.356],[.719,.55,.045],.019);for(let o=0;o<5;o++)e.box(q.ink,[0,-.754-o*.092,.394],[.633,.059,.062],.023),e.box(q.copper,[0,-.784-o*.092,.409],[.594,.014,.022]);const i=s.finish("REED / selector",!1);return i.position.set(.693,-.915,0),i}function em(e,t){const i=(c,l,h,u)=>{e.rod(u,[-.697,c,0],[-.697,c+l,0],h,12)};i(1.286,.126,.193,q.ink),i(1.383,.106,.166,q.brass),i(1.489,.289,.099,q.bone),i(1.768,.081,.132,q.steel),i(1.816,.171,.071,q.pewter),i(1.969,.089,.08,q.copper),i(2.011,.39,.033,q.nickel);const o=[];for(let c=0;c<=38;c++){const l=8*Xe*c/38;o.push([-.697+.115*Ze(l),1.456+.322*c/38,.115*se(l)])}e.pipe(q.copper,o,.026,50,6),e.bead(q.ink,[-.697,2.416,0],.068),i(2.4,.036,.069,q.brass),e.pipe(q.brass,[[-1.106,.652,.17],[-1.268,.645,.18],[-1.312,.598,.173],[-1.31,.413,.161],[-1.241,.364,.159],[-1.083,.36,.13]],.044);const n=new xs([new Mt(-1.267,.449,.157),new Mt(-1.392,.357,.143),new Mt(-1.451,.103,.091),new Mt(-1.414,-.368,.034),new Mt(-1.28,-.789,-.051),new Mt(-1.151,-1.083,-.079)]);e.skin(hd,8,15,(c,l)=>{const h=Ri*c+l*.71,{x:u,y:d,z:f}=n.getPoint(l);return[u+.052*Ze(h),d,f+.117*se(h)]});for(const c of[-1,1]){const l=[];for(let h=0;h<=9;h++){const{x:u,y:d,z:f}=n.getPoint(h/9);l.push([u-.027,d,f+c*.099])}e.pipe(q.leather,l,.011,12,5)}e.box(q.copper,[-1.386,.336,.147],[.163,.094,.221],.038,[0,0,-.422]);const r=1.345,a=.561;e.rod(q.ink,[a,1.271,0],[a,r+.073,0],.215,18),e.rod(q.brass,[a,r+.048,0],[a,r+.145,0],.201,18),e.rod(Jo,[a,r+.141,0],[a,r+.193,0],.167,16),t.bead(q.aqua,[a,r+.299,0],.122,14,[1,1.37,1]);for(let c=0;c<6;c++){const l=c*Ri/6+.319;e.rod(q.copper,[a+.171*Ze(l),r+.14,.171*se(l)],[a+.153*Ze(l),r+.477,.153*se(l)],.016,6)}e.hoop(q.brass,[a,r+.322,0],.165,.011,[Ji,0,0],16),e.rod(q.brass,[a,r+.469,0],[a,r+.514,0],.176,16,.15),e.rod(q.ink,[a,r+.516,0],[a,r+.546,0],.093,12,.072),t.bead(q.aqua,[.973,-.259,.461],.084,10,[1,1,.576])}function sm(){const e=new J,t=new Z({uniforms:{glow:{value:e}},vertexShader:`
      varying vec3 n;
      varying vec3 sight;
      void main(){
        n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        sight=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n;
      varying vec3 sight;
      uniform vec3 glow;
      void main(){
        vec3 N=normalize(n),V=normalize(sight);
        float filament=pow(max(dot(N,V),.0),3.2);
        float glint=pow(max(dot(reflect(-V,N),normalize(vec3(-.81,.96,.36))),.0),48.);
        vec3 color=glow*(.22+2.16*filament)+vec3(1.,.93,.78)*glint*2.;
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=Ja(64,64),i=s.createRadialGradient(32,32,1,32,32,31);i.addColorStop(0,"#fff"),i.addColorStop(.4,"#ffffff5e"),i.addColorStop(1,"#ffffff00"),s.fillStyle=i,s.fillRect(0,0,64,64);const o=new bn(new xh({map:new ys(s.canvas),blending:ue,depthWrite:!1}));return o.position.set(.561,1.644,.077),o.scale.setScalar(.848),{glass:t,halo:o,light:e}}function im(e,t,s){e.fillStyle="#091f22",e.fillRect(0,0,768,256);const i=t.tuned?Z4:t.mode==="sky"?"#bedcff":t.mode==="moth"?Jl:t.mode==="pier"?"#f8f1ad":t.mode==="choir"?"#f2bfec":K4;e.lineWidth=2,e.strokeStyle="#194743",e.beginPath();for(let a=0;a<=22;a++){const c=a*29+6;e.moveTo(c,2),e.lineTo(c,173)}for(let a=0;a<=6;a++){const c=a*28+3;e.moveTo(4,c),e.lineTo(631,c)}e.stroke(),e.fillStyle="#0a2525a6",e.fillRect(5,2,628,84),e.textAlign="center",e.textBaseline="middle",e.fillStyle=i,e.font="bold 71px monospace",e.fillText(t.mode.toUpperCase(),117,48),e.shadowBlur=6,e.shadowColor=i,e.strokeStyle=i,e.lineWidth=6,e.beginPath();for(let a=15;a<218;a+=2){const c=.12+.84*t.strength,l=t.mode==="pier"?.075:t.mode==="moth"?.111:t.mode==="choir"?.092:.161,h=se(l*a+s*4.2)*(.71+.29*Ze(a*.138-s*3.1)),u=(se(a*8.441+s*7.82)+se(a*4.814+s*1.92))*.5;e.lineTo(a,126+37*(h*c+.36*(1-t.alignment)*u))}e.stroke(),e.shadowBlur=0,e.fillStyle="#42766d",e.fillRect(231,16,3,146),e.fillStyle="#dcfff1",e.font="bold 121px monospace";const o=Math.max(0,t.distance);e.fillText(t.mode==="sky"?t.blocked?"×":"∞":(o<9.95?o.toFixed(1):Math.round(o))+"m",437,93,363);for(let a=0;a<9;a++)e.fillStyle=a/9<t.strength?i:"#34574b",e.fillRect(253+a*41,152,32,11);e.fillStyle="#00141439";for(let a=0;a<180;a+=5)e.fillRect(0,a,639,1);const n=t.elevation>.1,r=t.elevation<-.1;e.fillStyle="#092126",e.fillRect(654,0,114,256);for(const a of[-1,1]){const c=a===-1?n:r;e.save(),e.translate(710,126+a*75),e.scale(1,a),e.fillStyle=c?Jl:"#486058",e.beginPath(),e.moveTo(-45,-35),e.lineTo(0,38),e.lineTo(45,-35),e.lineTo(0,-8),e.fill(),e.restore()}e.fillStyle=n||r?"#415152":i,e.fillRect(671,113,78,26)}function om(e,t=!0){const s=new ot,i=new ot;s.name="REED • field receiver",i.scale.setScalar(.1),s.add(i);const o=new E2(e),n=o.material.alloy;n.metalness=.29,n.roughness=.466;const r=o.material.hull;r.roughness=.771;const a=o.material.decal,c=Ja(e===2?1024:768,e===2?600:450);J4(c,c.canvas.width),a.map=new ys(c.canvas),a.map.colorSpace=ti,a.map.anisotropy=4,a.emissiveMap=a.map,a.emissive.setRGB(.33,.292,.211);const l=new ho(o),h=new ho(o),u=tm(l);em(l,h);const d=t?H4(l,u):null;i.add(d?.group??u);const f=h.finish("Tuned",!1),{glass:p,halo:m,light:y}=sm();f.children.forEach(T=>T.material=p),i.add(l.finish("REED / enamel",!1),f,m);const g=new ho(o);g.skin(5972502,1,1,(T,S)=>[(T-.5)*(.089-.046*S),S*.776,.529]),g.skin(16731939,1,1,(T,S)=>[(T-.5)*(.068-.039*S),S*.787,.534]),g.skin(q.milk,1,1,(T,S)=>[(T-.5)*.01,S*.317+.239,.537]);const v=g.finish("Azimuth",!1);v.position.set(dd,ud,0),i.add(v);const x=Ja(576,192);x.scale(.75,.75);const w=new ys(x.canvas);w.colorSpace=ti,w.anisotropy=4;const M=new ho(o);M.skin(16777215,1,1,(T,S)=>[-.119+(T-.5)*1.751,-.273+(S-.5)*.507,.531],"decal",[0,1-180/256,638/768,180/256]),M.skin(16777215,1,1,(T,S)=>[.976+(T-.5)*.163,.598+(S-.5)*.715,.494],"decal",[654/768,0,114/768,1]);const k=M.finish("Readout",!1),C=new Et({map:w,color:new J(1.3,1.3,1.3)});k.children.forEach(T=>T.material=C),i.add(k);let _=0,A=-1/0,V=!1,F="";return{group:s,update:(T,S)=>{const z=1-L.smoothstep(S.camera.aspect,1.33,1.78);i.position.set(-.018+.016*z,.049,-.015-.025*z),d?.update(T,S);const P=S.time,R=so(T.bearing),B=F!==T.mode||!S.dt||Math.abs(R-_)>1.76||P<A||P-A>.39;_=B?R:L.damp(_,R,24,S.dt),v.rotation.z=-_;const $=T.tuned?1.66+(S.reduced?0:.36*se(P*6.513)):.18+T.strength*.64;T.tuned?y.setRGB(.137*$,$,.591*$):y.setRGB($,.332*$,.054*$),m.material.color.copy(y),m.material.opacity=T.tuned?.58:.34,!(!B&&V===T.tuned&&P-A<.065)&&(A=P,F=T.mode,V=T.tuned,im(x,T,P),w.needsUpdate=!0)}}}const Bt=1319728,X1=14333557,je=3691623,pr=12806697,th=15830312,y0=13929281,mr=16767874,v0=14138251,qs=16772549,{sin:gr,cos:x0}=Math;function fd(e,t,s=20){for(let i=1;i<t.length;i++)e.skin(t[i][5],s,1,(o,n)=>{const[r,a,c,l,h]=t[i-1+n],u=o*H,d=.985+.015*gr(6*u+r*19)+.008*x0(3*u-r*36);return[r,a+l*gr(u)*d,c+h*x0(u)*d]},(o,n)=>.92+.09*n+.058*x0(o*H))}function nm(e,t){fd(e,[[-.128,0,0,.061,.047,Bt],[-.106,0,0,.065,.059,je],[-.096,0,0,.067,.061,Bt],[-.081,0,0,.072,.067,qs],[-.074,0,0,.073,.067,th],[-.064,0,0,.068,.065,Bt],[-.049,0,0,.071,.071,je],[.042,0,0,.074,.076,Bt],[.062,0,0,.077,.077,je],[.065,0,0,.081,.081,Bt],[.078,0,0,.08,.08,v0],[.088,0,0,.084,.085,qs],[.096,0,0,.079,.081,X1],[.136,0,0,.086,.087,qs],[.153,0,0,.084,.086,qs],[.165,0,0,.081,.081,v0],[.184,0,0,.087,.087,qs],[.204,0,0,.088,.088,th],[.218,0,0,.086,.087,pr],[.227,0,0,.09,.09,Bt],[.262,0,0,.098,.096,je],[.286,0,0,.096,.092,Bt],[.322,0,0,.096,.095,je],[.369,-.026,.025,.101,.098,Bt],[.405,-.059,.084,.108,.11,qs],[.51,-.16,.204,.115,.115,v0],[.64,-.29,.48,.12,.12,qs]],24);for(const s of[-1,1]){const i=s*.052;t.rod(y0,[i-.006,0,0],[i+.006,0,0],.081,28);for(let o=0;o<19;o++){const n=H*o/19;t.box(mr,[i,gr(n)*.081,x0(n)*.081],[.008,.005,.002],0,[-n,0,0])}}e.rod(7419677,[-.039,0,0],[.039,0,0],.0785,32);for(const s of[-1,1]){for(let i=-9;i<=9;i++){const o=i*.113;e.box(X1,[s*.031,gr(o)*.0784,x0(o)*.0784],[.0019,.006,.0016],0,[-o,0,0])}t.box(y0,[0,s*.052,.066],[.077,.015,.015],.003),t.rod(mr,[-.041,s*.055,.067],[.041,s*.055,.067],.004,8);for(let i=0;i<11;i++){const o=.083+.009*i,n=s*(.047+.03*o);e.box(pr,[o,n,.064+.04*o],[.006,.0014,.0018],0,[-.66*s,0,0])}}e.path(je,[[.08,.061,.049],[.122,.06,.059],[.157,.064,.056],[.188,.064,.058]],.004,9),t.box(y0,[.192,0,.087],[.022,.054,.007],.002);for(const s of[-1,1])t.disc(Bt,[.192,s*.02,.091],.003,.002,7);for(let s=-2;s<=2;s++)t.box(10245934,[.192,.006*s,.091],[s%2?.007:.013,.002,.001])}function am(e,t,s){fd(e,[[-.205,.002,-.013,.046,.027,Bt],[-.187,.001,-.006,.059,.034,je],[-.167,0,0,.058,.036,Bt],[-.144,-.002,0,.056,.039,Bt],[-.132,0,0,.052,.04,je],[-.116,0,0,.05,.042,Bt],[-.09,0,0,.06,.053,Bt]]);for(let i=0;i<4;i++){const o=-.042+.028*i,n=-.009-.002*i,r=[.077,.089,.081,.064][i],a=i*.009,c=[-.182,o,n],l=[-.19-r*.41,o+.001*i,n-.011-a*.4],h=[-.19-r*.74,o+.002*i,n-.037-a],u=[-.19-r*.78,o,n-.065-a];s.ball(je,c,[.025,.015,.023],10),s.rod(qs,c,l,.0156,10,.0142),s.ball(v0,l,[.017,.0148,.0155],10),s.rod(qs,l,h,.014,10,.013),s.ball(pr,h,[.014,.0139,.0135],8),s.rod(Bt,h,u,.0131,10,.012),s.ball(je,u,[.012,.012,.014],8),s.path(pr,[[c[0],c[1],n+.015],[l[0]+.014,l[1],l[2]+.018],[l[0]-.002,l[1],l[2]+.014]],.0013,6,4),e.ball(je,[-.179,o,.016-.004*Math.abs(i-1.5)],[.019,.0156,.013],9)}e.ball(je,[-.153,-.042,-.018],[.038,.03,.026],12),e.path(Bt,[[-.144,-.044,-.018],[-.161,-.071,-.04],[-.19,-.078,-.055],[-.208,-.071,-.077]],.018,13,9),e.path(v0,[[-.152,-.056,-.011],[-.164,-.07,-.028],[-.19,-.081,-.05]],.014,10,9),e.ball(Bt,[-.208,-.071,-.077],[.017,.017,.018],9),e.box(je,[-.154,0,.031],[.059,.067,.017],.008,[0,-.061,0]),e.box(Bt,[-.154,0,.037],[.052,.059,.011],.005,[0,-.061,0]);for(let i=-3;i<4;i++)for(const o of[-1,1])e.box(X1,[-.154+o*.02,i*.0069,.043+.001*o],[.0014,.004,.001]);t.disc(y0,[-.154,0,.043],.0175,.003,20),e.disc(Bt,[-.154,0,.045],.0145,.002,20);for(const i of[-1,1])t.box(mr,[-.154+i*.0053,.003,.046],[.01,.005,.002],8e-4,[0,0,i*.48]),t.disc(y0,[-.154+i*.0037,-.003,.047],.003,.0015,7);t.box(mr,[-.154,0,.047],[.002,.013,.002])}function rm(){const e=new st,t=new st,s=new st;return nm(e,t),am(e,t,s),{suit:e,fittings:t,digits:s}}function cm(){const e=new ot;e.name="Winding the watch";const{suit:t,fittings:s,digits:i}=rm(),o=_r(),n={value:0},r=o.onBeforeCompile;o.onBeforeCompile=(h,u)=>{r.call(o,h,u),h.uniforms.visitorShade=n,h.fragmentShader=`uniform float visitorShade;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
      if(visitorShade>.001) {
        vec3 d=(threadPosition-vec3(-.129,.049,.043))*vec3(11.6,39.,26.);
        float contact=1.-smoothstep(.05,1.48,length(d));
        outgoingLight*=1.-visitorShade*.83*contact;
        outgoingLight+=visitorShade*contact*vec3(.012,.056,.043);
      }
      #include <opaque_fragment>
    `)};const a=new It({roughness:.38,metalness:.53,vertexColors:!0});t.finish(e,"Pressure glove",o),s.finish(e,"A pair of wings",a);const c=i.finish(e,"Curled fingers",o);c.geometry.translate(.182,0,.009),c.position.set(-.182,0,-.009);const l=Ah(e,b(.312,0,0),b(-.108,0,0),a,b(0,0,1));return{group:e,contact(h){l.touch(h)},show(h,u,d,f=!1,p=-1){const m=1-u,y=f?0:u*L.smoothstep(p,.78,2.55)*(1-L.smoothstep(p,7.64,8.84));n.value=L.smoothstep(p,1.75,2.15)*(1-L.smoothstep(p,7.26,7.68)),e.scale.setScalar(Math.min(1,d*.88)),e.rotation.set(.13+.86*m-y*.063,-.108-.52*m,-.26-.46*m+y*.114),e.position.set(Math.min(.145,.105*d)*(1-.34*y)+.157*m,-.122-.54*m+.054*y,-.626+.09*m+.128*y),c.rotation.y=.117-.53*m,l.tick(h,f)}}}const bo=[2.68,3.21];class lm{age=-1;idle=0;get perched(){return this.age>=2.18&&this.age<6.87}get visible(){return this.age>.34&&this.age<8.84}clear(){this.age=-1,this.idle=0}advance(t,s,i,o,n=!1){if(!s)return this.clear(),-1;if(!t)return-1;if(!i||o>1.64)return this.visible?(this.age<7.1&&(this.age=7.24+1.6*Math.max(0,(2.17-this.age)/1.83)),this.age+=t*3.75):this.clear(),-1;const r=Math.max(0,this.age);this.age=n&&this.perched?Math.min(r+t,Math.max(r,4.4)):r+t,this.idle+=Math.max(0,r+t-this.age);for(let a=0;a<bo.length;a++)if(r<bo[a]&&this.age>=bo[a])return a;return-1}}const{cos:He,sin:Lt,pow:Ea}=Math,b0=16775116,hm=1603211,Da=10615546,w0=16754018,dm=16738622;function um(e,t){e.skin(6730431,24,24,(i,o)=>{const n=-.29+.66*i,r=-o*H,a=(.18+.82*Ea(Lt(i*Math.PI),.56))*(.91+.19*i);return[n,.017+.137*a*He(r)+.023*Lt(i*Math.PI),.117*a*Lt(r)]},(i,o)=>.45+.27*(1+He(o*H))+.1*Lt(i*27));function s(i,o,n=0){const r=1.98*(.5-o)*2,a=.071+.071*Lt(.36+i*3.05)+n;return[-.194+i*.515+.07*He(r),.049+a*He(r),.909*a*Lt(r)]}e.skin(15924203,24,28,s,(i,o)=>.44+.33*Ea(i,.42)+.21*He((o-.5)*Math.PI)),e.rod(w0,[.108,.171,0],[.528,.196,0],.039,10,.003),t.rod(b0,[.105,.194,0],[.488,.195,0],.01,8,.003);for(let i=0;i<5;i++){const o=.202+i*.049;e.rod(dm,[o,.195,0],[o+.037,.247-.007*i,0],.012,6,.002)}for(const i of[-1,1]){const o=i;e.rod(w0,[.18,.058,o*.056],[.316,.084,o*.126],.046,10,.027),e.ball(599093,[.317,.085,.125*o],[.064,.068,.059],16),e.ball(397858,[.327,.091,.133*o],[.055,.055,.055],16),t.ball(15138815,[.344,.119,.171*o],[.018,.018,.018],10),t.ball(3576989,[.361,.077,.161*o],[.011,.01,.012],7),e.path(12998216,[[-.242,.035,.07*o],[-.083,.029,.114*o],[.105,.043,.139*o],[.23,.048,.111*o]],.018,10,6),e.path(2322557,[[-.198,.058,.093*o],[.007,.076,.139*o],[.18,.07,.13*o]],.012,8,5);for(let n=0;n<6;n++){const r=-.15+n*.051;t.ball(n%3===1?b0:Da,[r,.027+.01*He(n),o*(.139-.018*Ea((r-.055)*5,2))],[.014,.018,.014],7)}for(let n=0;n<6;n++){const r=.033+n*.052;e.skin(n%2?7910843:hm,8,4,(a,c)=>{const l=.0052*Lt(c*Math.PI)*Lt(a*Math.PI);return s(r+a*.143+c*.023,.5-o*(.047+.31*a-.006*n),l+7e-4)},(a,c)=>.43+.24*(1-a)+.34*Lt(c*Math.PI))}for(let n=0;n<2;n++){const a=[.46+n*.093,-.023+n*.051,o*(.083+.053*n)];e.path(w0,[[.272,.046,.071*o],[.395,.046,o*.133],a],.009,8,5),t.ball(b0,a,[.022,.01,.013],8)}}}function fm(e,t){e.ball(9751753,[-.197,.04,0],[.132,.119,.107],16),e.path(3497572,[[-.14,.043,0],[-.31,.04,0],[-.5,-.014,0],[-.718,-.131,0]],.059,13,9);for(let s=0;s<6;s++){const i=-.207-s*.104,o=.034-.012*s-.0051*s*s,n=.123-.0118*s,r=s*.078+.08;for(const a of[0,1]){const c=a===0?n:n+.003,l=a===0?.127:.025;e.skin(a?15898197:10739682,5,14,(h,u)=>{const d=-H*u,f=c*(1-.155*h+.082*Lt(h*Math.PI));return[i-l*h-f*Lt(r)*He(d),o-.056*h*r*3+f*He(r)*He(d),.91*f*Lt(d)]},(h,u)=>.58+.21*(1+He(u*H))-.14*h)}for(const a of[-1,1]){const c=a*n;e.ball(3305860,[i-.047,o+.013,c*.874],[.037,.032,.016],12),t.ball(s%2===1?Da:b0,[i-.047,o+.013,c*.929],[.024,.022,.014],12);const l=[i-.073,o-.091-.038*(1-s/6),c*.62];e.rod(6600368,[i,o-.025,c*.47],l,.021,6,.009),e.rod(w0,l,[i-.133,l[1]+.023,l[2]],.011,5,.003)}}for(let s=-2;s<=2;s++){const i=.43*s,o=.306-.012*Math.abs(s),n=.052+.023*Math.abs(s),r=(a,c)=>{const l=(c-.5)*2*n*(.116+.884*Ea(Lt(.001+a*3.14),.68)),h=.046+o*a;return[-.788-h*He(i)+l*Lt(i),-.165-h*Lt(i)-.022*Lt(Math.PI*a),l*He(i)+.02*Lt(i*4)]};e.skin(s%2===0?15959645:7716797,10,4,r,(a,c)=>.26+.53*a+.32*Lt(c*Math.PI)),t.path(s%2===0?b0:Da,[r(.06,.5),r(.39,.5),r(.83,.5),r(1,.5)],.006,8,4),t.ball(s%2===0?w0:Da,r(.78,.5),[.017,.018,.026],7)}}function pm(e){const t=new st,s=new st;um(t,s),fm(t,s);const i=new It({vertexColors:!0,metalness:.24,roughness:.28,side:tt}),o=new Et({vertexColors:!0,side:tt}),n={value:0},r={value:1},a={value:0},c=u=>{Object.assign(u.uniforms,{uKick:r,uPhase:n,uTap:a}),u.vertexShader=`uniform float uPhase,uKick,uTap;
`+u.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float p = max(0.,-position.x-.16);
     float fin = uKick*p*(.72*sin(uPhase-2.3*p)+.23);
     float a = fin*.89;
     vec2 tail = vec2(transformed.x+.16,transformed.y);
     transformed.xy = mat2(cos(a),-sin(a),sin(a),cos(a))*tail-vec2(.16,0.);
     transformed.z += .081*p*p*sin(uPhase*.54-2.*p);
     float foot = smoothstep(.046,.225,-position.y)*(1.-smoothstep(.3,.47,p));
     transformed.x += foot*(.017+.026*uKick)*sin(uPhase*2.+position.x*21.);
     transformed.y += foot*.016*max(0.,cos(uPhase*2.+position.x*21.));
     transformed.y -= smoothstep(.09,.43,position.x)*.031*uTap;
    `)};i.onBeforeCompile=u=>{c(u),u.vertexShader=`varying vec3 nacre;
`+u.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      nacre=position;
      float reach=max(0.,-position.x-.16);
      float theta=.89*uKick*reach*(.72*sin(uPhase-2.3*reach)+.23);
      objectNormal.xy=mat2(cos(theta),-sin(theta),sin(theta),cos(theta))*objectNormal.xy;
    `),u.fragmentShader=`
      varying vec3 nacre;
      float pearlGrain(vec2 grid) {
        vec3 p=fract(vec3(grid.xyx)*vec3(.1085,.1223,.1198));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+u.fragmentShader.replace("#include <opaque_fragment>",`
      float ndv=clamp(abs(dot(normal,geometryViewDir)),0.,1.);
      float rim=pow(1.-ndv,2.);
      vec2 p=nacre.xy+vec2(.13,.46)*abs(nacre.z);
      float enamel=smoothstep(.10,.45,diffuseColor.g);
      float strata=65.*(p.x-.28*p.y+.15*p.x*p.x)+2.6*sin(p.y*28.+4.3*p.x);
      float thin=sin(strata*2.52)*(.5+.5*cos(strata*.34));
      float detail=1.-smoothstep(.005,.019,length(fwidth(p)));
      vec2 cell=p*53.;
      float spot=pearlGrain(floor(cell));
      float pore=1.-smoothstep(.012,.051,dot(fract(cell)-.5,fract(cell)-.5));
      vec3 opal=cos(vec3(4.7,2.3,.29)+ndv*7.+nacre.x*14.+sin(strata*.29)+thin*.43);
      outgoingLight*=1.+enamel*(.15*opal+.093*detail*thin-.15);
      outgoingLight+=enamel*pore*detail*step(.64,spot)*vec3(.33,.47,.36);
      outgoingLight += vec3(.036,.24,.34)*rim+.153*diffuseColor.rgb;
      #include <opaque_fragment>
    `)},o.onBeforeCompile=u=>{c(u),u.fragmentShader=`uniform float uPhase,uTap;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight *= 1.4+.36*sin(.86*uPhase)+2.*uTap;
      #include <opaque_fragment>
    `)};const l=t.finish(e,"Silver shrimp · nacre",i),h=s.finish(e,"Silver shrimp · photophores",o);for(const u of[l,h]){u.geometry.computeBoundingBox();const d=u.geometry.boundingBox;d.min.set(-1.21,-1.06,-.32),d.max.set(.6,1.06,.32),u.geometry.boundingSphere=d.getBoundingSphere(new Es)}return(u,d,f)=>{n.value=u,r.value=d,a.value=f}}function mm(e,t){const s=e.getObjectByName("Pressure glove"),i=new O(s.geometry,new Et({side:tt})),o=new x2,n=[];for(const R of[1,-1])for(let B=0;B<5;B++){const $=-.081-.0174*B-.002*R,D=(R>0?.394:.962)+.113*B,E=b(0,Math.sin(D),Math.cos(D));o.set(b($,0,0).addScaledVector(E,.095),E.clone().negate());const Q=o.intersectObject(i,!1)[0],N=b(.19-.094*B,-.042,.049*R),W=Q.point.clone();n.push({base:N,grip:W,normal:E,side:R,point:b(),step:B})}i.material.dispose();const r=8,a=[[.015,4491157],[.018,11459288],[.012,9886414],[.019,16759920],[.02,14896684],[.013,16027219],[.008,15245933],[.006,16249547],[.001,16771248]],c=new Ct,l=r*n.length*a.length,h=new We(new Float32Array(l*3),3).setUsage(Yt),u=new We(new Float32Array(l*3),3).setUsage(Yt),d=new We(new Float32Array(l*3),3),f=[],p=new J;let m=0;for(let R=0;R<n.length;R++)for(let B=0;B<a.length;B++)for(let $=0;$<r;$++){if(p.set(a[B][1]).multiplyScalar(B===8?.5:B===7?2:1),d.setXYZ(m,p.r,p.g,p.b),B){const D=$===r-1?m-r+1:m+1;f.push(m-r,D-r,D,m-r,D,m)}m++}c.setAttribute("position",h),c.setAttribute("normal",u),c.setAttribute("color",d),c.setIndex(f);const y=new O(c,new It({vertexColors:!0,side:tt,roughness:.34}));y.name="Silver shrimp · walking legs",t.add(y);const g=a.map(()=>b()),v=g[0],x=g[4],w=g[7],M=b(),k=b(),C=b(),_=b(),A=b(),V=b(),F=b(),j=Array.from({length:r},(R,B)=>Math.cos(B*H/r)),T=Array.from({length:r},(R,B)=>Math.sin(B*H/r)),{smoothstep:S}=L;function z(R,B,$){const D=R.getMaxScaleOnAxis();m=0;for(const E of n){const{side:Q,step:N}=E,W=Math.sin($*1.54+Q*1.3+2.2*N),I=S(B,1.997+.014*N,2.156+.006*N)*(1-S(B,7.194+.017*N,7.382+.01*N));v.copy(E.base).applyMatrix4(R),w.copy(E.base).add(_.set(.136-.054*N+.082*W,-.197+.031*W,.044*Q)).applyMatrix4(R).lerp(E.grip,I).addScaledVector(E.normal,D*.0032*I),E.point.copy(w),x.lerpVectors(v,w,.431),F.set(.011,.038,.065*Q).applyMatrix3(P.setFromMatrix4(R)),x.add(F),g[1].lerpVectors(v,x,.34),g[2].lerpVectors(v,x,.79),g[3].lerpVectors(v,x,.891),g[5].lerpVectors(x,w,.182),g[6].lerpVectors(x,w,.928),V.set(.032,-.007,0).applyMatrix3(P),g[8].copy(w).add(V);for(let X=0;X<g.length;X++){const et=g[Math.max(0,X-1)],dt=g[Math.min(g.length-1,X+1)];M.subVectors(dt,et).normalize(),k.set(0,0,1).cross(M),k.lengthSq()<.04&&k.set(0,1,0).cross(M),k.normalize(),C.crossVectors(M,k);for(let ct=0;ct<r;ct++)A.copy(k).multiplyScalar(j[ct]).addScaledVector(C,T[ct]),_.copy(g[X]).addScaledVector(A,a[X][0]*D),h.setXYZ(m,_.x,_.y,_.z),u.setXYZ(m,A.x,A.y,A.z),m++}}h.needsUpdate=u.needsUpdate=!0,c.computeBoundingBox(),c.computeBoundingSphere()}const P=new z0;return{pose:z,feet:n}}const{sin:xi,cos:eh}=Math,zs=L.smoothstep;function sh(e,t){const s=new Sr,i=21,o=5,n=new it(new Float32Array(o*i*3),3),r=new it(new Float32Array(o*i*3),3),a=[],c=new J;for(let v=0;v<i;v++){const x=v/(i-1);c.set(x<.07?14977350:x>.94?16767885:x<.45?16766880:9299167);for(let w=0;w<o;w++){const M=v*o+w,k=v*o+(w+1)%o;r.setXYZ(M,c.r,c.g,c.b),v&&a.push(M-o,M,k,k,k-o,M-o)}}const l=new Ct;l.setAttribute("position",n.setUsage(Yt)),l.setAttribute("color",r),l.setIndex(a);const h=new O(l,new Et({side:tt,vertexColors:!0}));h.name="Silver shrimp · antenna";const u=new O(new Ao(.003,8,6),new Et({color:16774330}));u.name="Silver shrimp · touch",e.add(h,u);const d=b(),f=b(),p=b(),m=b(),y=b(),g=b();return(v,x,w,M,k,C,_)=>{const A=.09*xi(3.2*_+t),V=t<0?bo[0]:bo[1],F=zs(x,V-.41,V)*(1-zs(x,V+.021,V+.48));s.v0.set(.28,.047-.022*k,.042*t).applyMatrix4(v),s.v1.set(.576,.186+A,.204*t).applyMatrix4(v),s.v2.set(.79,.11+t*.113+A,.077*t).applyMatrix4(v),s.v3.set(1.08,.13+t*.21+.04*xi(x*5),.135*t).applyMatrix4(v),g.set(-.067,.12+t*.025-.011*F,.146),s.v1.lerp(g,M),g.set(-.036,.082+t*.032-.04*F,.139),s.v2.lerp(g,M),y.set(t<0?-.033:-.007,t<0?.009:.032,.0965),y.x+=.018*xi(_*2.3+t)*(1-F),y.y+=(.043+.009*xi(4*_-t))*(1-F),y.z+=(.046+.012*eh(3*_+t))*(1-F),s.v3.lerp(y,M),u.position.copy(s.v3),u.material.color.set(16769181).multiplyScalar(1.42+2.5*w),u.scale.setScalar(C*(1+w*.28));for(let j=0;j<i;j++){const T=j/(i-1);s.getPoint(T,d),m.subVectors(s.v1,s.v0).multiplyScalar((1-T)**2),m.addScaledVector(f.subVectors(s.v2,s.v1),2*T*(1-T)).addScaledVector(f.subVectors(s.v3,s.v2),T*T).normalize(),f.set(0,0,1),Math.abs(m.z)>.971&&f.set(1,0,0),f.cross(m).normalize(),p.crossVectors(f,m);const S=C*(.00137-62e-5*T);for(let z=0;z<o;z++){const P=H*z/o;y.copy(d).addScaledVector(f,S*eh(P)).addScaledVector(p,S*xi(P)),n.setXYZ(j*o+z,y.x,y.y,y.z)}}n.needsUpdate=!0,l.computeBoundingBox(),l.computeBoundingSphere()}}function gm(e){const t=new ot,s=new ot;t.name="The small engineer",t.add(s),e.add(t);const i=pm(s),o=mm(e,t),n=sh(t,-1),r=sh(t,1);return{group:t,feet:o.feet,pose(a,c,l=0){const h=a+l,u=zs(a,.34,2.17),d=zs(a,7.24,8.84),f=1-u+d,p=c?0:f,m=zs(a,1.94,2.37)*(1-zs(a,6.87,7.34)),y=A=>Math.exp(-((a-A)**2)/.008),g=y(bo[0]),v=y(bo[1]),x=Math.min(1,g+v),w=c?.044:.21+f*1.4+1.1*zs(a,7.07,7.27)*(1-zs(a,7.28,7.73)),M=1-(c?.999:.55)*f,k=Math.min(1,zs(a,.34,.71),1-zs(a,8.12,8.84))*M,C=c?0:.0017*xi(3.3*h);s.scale.setScalar(.118*k),s.position.set(-.117-.517*p*p-.021*p,.059+.135*p+.109*xi(p*Math.PI)+C-.002*x,.056+(.04+.142*p)*p+C),s.rotation.set(.38+.18*p,-.27+.4*p*p,-.115-.57*p-.117*x),s.updateMatrix();const _=h*(c?2.2:8.1)+2.7*xi(2.4*h)*+!c;return i(_,w,x),o.pose(s.matrix,a,_),n(s.matrix,a,g,m,x,k,h),r(s.matrix,a,v,m,x,k,h),c?0:x}}}function ym(){const e=new L0,t=new ko(60,1,.01,3),s=new nc(16774623,11501159,1.62),i=new go(16768941,2.6),o=new go(9235711,1.6),n=new go(16759401,1.3),r=new K;n.position.set(-2,1,1),o.position.set(1.12,.2,-1),e.add(s,i,o,n);let a,c,l;const h=new lm;let u=0,d=0,f=0;const p=b();function m(g,v,x,w,M,k=!1,C=0){if(!v&&!f&&!d&&!u)return-1;(v||M===void 0)&&(u=d=0),(u||d)&&(c??=cm(),c.group.parent||e.add(c.group),u=Math.max(M?.34:0,u-g.dt),d=g.reduced?+(u>0):L.clamp(d+g.dt*(u>0?3.8:-3.1),0,1)),c&&(c.group.visible=!!d);const _=h.advance(g.dt,x&&!!d,!!M&&k,w,!!C);c&&d&&c.show(g.time,L.smoothstep(d,0,1),g.camera.aspect,g.reduced,h.age),c&&h.visible?(l??=gm(c.group),l.group.visible=!0,c.contact(l.pose(h.age,!!g.reduced,h.idle))):l&&(l.group.visible=!1),v&&!a&&(a=om(g.quality),e.add(a.group)),f=g.reduced||!g.dt?+!!v:L.damp(f,+!!v,15,g.dt),f<.002&&!v&&(f=0),a&&(a.group.visible=!!f),a&&v&&a.update(v,g);const A=g.camera.aspect,V=C||1;if((t.aspect!==A||t.zoom!==V||V>1)&&(t.aspect=A,t.zoom=V,t.updateProjectionMatrix(),c&&V>1)){c.group.updateMatrix(),p.set(-.099,.055,.056).applyMatrix4(c.group.matrix);const F=(V-1)*Math.sqrt(3)/-p.z;t.projectionMatrix.elements[8]=p.x*F/A,t.projectionMatrix.elements[9]=p.y*F,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}if(a&&f){const F=g.reduced?0:Math.min(w/4,1),j=Math.min(1,A*.72);a.group.scale.setScalar(j),p.set(.344*A/(16/9)+Math.sin(g.time*6)*.002*F,-.216-.51*(1-f)+F*Math.sin(g.time*11.4)*.0026,-.57),a.group.position.copy(p),a.group.rotation.set(.095-.47*(1-f),-.23,.008+.012*F*Math.sin(g.time*6))}return i.position.copy(g.sun).applyQuaternion(r.copy(g.camera.quaternion).invert()),i.intensity=x?.65:1.4+g.pulse*1.8,s.color.set(x?8770271:16774623),_}function y(g,v){!f&&!d||ld(g,e,t,v)}return{update:m,draw:y,wind:()=>{u=.88,f=0},get inspecting(){return!!d},get perched(){return!!d&&h.perched},clear:()=>{h.clear(),l&&(l.group.visible=!1),f=d=u=0}}}const pd=b(-5.285,1.515,-7.123),vm=b(),ba=b(),ih=b();function xm(e,t){return vm.subVectors(e.camera.position,t.center).sub(t.site.position).distanceTo(pd)}function bm(e,t){return e.flags.cheers===void 0||e.flags.cheers<.8||e.flags.cheers>11?!1:(e.camera.getWorldDirection(ih),ba.copy(pd).add(t.site.position).add(t.center).sub(e.camera.position),ba.y+=.229,ba.lengthSq()<10&&ba.normalize().dot(ih)>.92)}function md(e){if(e.cup===void 0)return"Raise your cup";if(!(e.cup<2||e.lower!==void 0||e.cheers!==void 0)){if(e.visit===void 0)return"Lower your cup";if(e.visit===2)return"Touch the rims"}}function wm(e){if(md(e))return e.cup===void 0?(e.cup=0,"lift"):e.visit===void 0?(e.lower=0,"lower"):(e.cheers=0,"toast")}function Y1(e){delete e.cup,delete e.visit,delete e.lower,delete e.cheers}function Mm(e,t,s,i){if(!(e.cup===void 0||!t)){if(e.cheers!==void 0){const o=e.cheers;if(e.cheers+=t,e.cheers>=14)Y1(e);else{if(o<.75&&e.cheers>=.75)return"clink";if(o<8.8&&e.cheers>=8.8&&i<4.6)return"entry"}}else if(e.lower!==void 0)e.lower+=t,e.lower>=2&&Y1(e);else if(i>3.33){if(e.lower=0,i<4.6)return"lower"}else if(e.cup=Math.min(2,e.cup+t),e.visit!==void 0)e.visit=Math.min(2,e.visit+t);else if(e.cup===2&&s)return e.visit=0,"blue"}}const b1=b(0,.28,-.96),km=b(3.7,5.7,-2),w1=b(),zm=b();function Sm(e,t){w1.subVectors(t.position,e.center).sub(e.site.position).sub(km);const s=w1.dot(b1),i=w1.addScaledVector(b1,-s).length(),o=t.getWorldDirection(zm).angleTo(b1),n=Math.hypot(i/.63,s/1.3),r=Math.max(n,o/.22);return 1-L.smoothstep(r,1,7.2)}const M1=[{id:"tide",label:bi.tide,fov:46},{id:"rift",label:bi.rift,fov:24},{id:"ember",label:bi.ember,fov:18},{id:"relay",label:bi.relay,fov:15},{id:"aster",label:"Aster",fov:29},{id:"silent",label:"Blank plate",fov:30}],No=Math.PI*2,Yi="#9b1c27",k1="#261830",as="#ffad3f",di="#ffc14f",Hi="#f63519",Vt="#fff1bf",Gi="#119195",Hn="#5be7ca",Zi="#103548",$e=[0,.146,.325,.492,.644,.773,.885,1];function Os(e){const t=Math.min($e.length-2,Math.max(0,$e.findIndex(n=>n>=e)-1)),s=(e-$e[t])/($e[t+1]-$e[t]),i=Math.max(0,Math.sin(s*Math.PI))**.68,o=-.52+.66*e+3.06*e**2.42-.21*Math.sin(Math.PI*e);return{x:.55+4.65*e,high:.81+2.39*(1-(1-e)**1.54)+.112*Math.sin(Math.PI*e),low:o-.135*i*(1-e**2)}}const Ti={wing:(e,t)=>[14+(e-.4)*302,12+(3.315-t)*302],bird:(e,t)=>[1536+(e+1.06)*192,(2.44-t)*192],fork:(e,t)=>[32+1430*e,1310+448*(1-t)],ribbon:(e,t,s)=>[32+1430*e,1808+76*s+62*(1-t)]};function Am(e){const t=document.createElement("canvas");t.width=t.height=[1024,1536,2048][e];const s=t.getContext("2d");s.scale(t.width/2048,t.height/2048),s.fillStyle=Yi,s.fillRect(0,0,2048,2048),s.lineJoin=s.lineCap="round";let i=48951;function o(){return((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function n(S,z,P,R=[]){s.lineWidth=P,s.strokeStyle=z,s.setLineDash(R),s.stroke(S)}function r(S,z,P,R=.02){const B=typeof S=="string"?new Path2D(S):S;s.fillStyle=z,s.fill(B),P&&n(B,P,R)}function a(S,z,P,R){n(new Path2D(S),z,P,R)}function c(S,z,P,R,B=0){const $=new Path2D;$.arc(S,z,P,0,No),B?n($,R,B):r($,R)}function l(S,z,P,R=0,B=Vt,$=1){s.save(),s.translate(S,z),s.rotate(R),s.scale(P,P*$);const D=new Path2D;for(let E=0;E<8;E++){const Q=E*No/8,N=E%2?.245:E%4?.99:.82;D.lineTo(Math.cos(Q)*N,Math.sin(Q)*N)}D.closePath(),r(D,B),s.restore()}function h(S,z){n(S,"#3d102581",z),n(S,"#ffad5555",z*.66),n(S,Vt,z*.18,[.028,.019])}function u(S){const z=new Path2D(S);n(z,Zi,.106),n(z,di,.041),n(z,Vt,.013,[.035,.017])}function d(S,z,P){s.save(),s.translate(S,z),s.rotate(.38),c(0,0,P,Yi),c(0,0,P,as,.025),c(0,0,P*.91,Zi);for(let R=0;R<12;R++)s.rotate(No/12),c(0,P*.8,P*.027,Vt);l(0,0,P*1.49,0,di,.98),l(0,0,P*1.22),l(0,0,P*.69,Math.PI/4,di),c(0,0,P*.31,Gi),c(0,0,P*.235,Hn),l(0,0,P*.194),s.restore()}function f(S,z,P,R){for(let B=0;B<1250;B++){const $=S+o()*P,D=z+o()*R;s.fillStyle=B%3?"#fff2ba29":"#41122724",s.fillRect($,D,.003+o()*.026,.002+o()*.006)}}s.save();const[p,m]=Ti.wing(0,0);s.translate(p,m),s.scale(302,-302);const y=new Path2D,g=new Path2D,v=new Path2D;for(let S=0;S<=260;S++){const{x:z,high:P}=Os(S/260);y.lineTo(z,P),v.lineTo(z,P)}for(let S=260;S>=0;S--){const{x:z,low:P}=Os(S/260);g.lineTo(z,P),v.lineTo(z,P)}v.closePath();const x=s.createLinearGradient(1.23,1.68,2.38,-.7);x.addColorStop(0,"#ad1b26"),x.addColorStop(.27,Hi),x.addColorStop(.59,"#ff4e1a"),x.addColorStop(.82,"#d61921"),x.addColorStop(1,"#79162a"),r(v,x,Yi,.17),s.save(),s.clip(v);for(let S=0;S<$e.length-1;S++){const z=Os($e[S]),P=Os($e[S+1]),R=.608+S*.23,B=.33+S*.246,$=new Path2D;$.moveTo(R,B),$.quadraticCurveTo(z.x-.28,z.low+.44,z.x,z.low),$.lineTo(z.x,z.low-.44),$.lineTo(P.x,P.low-.44),$.lineTo(P.x,P.low),$.quadraticCurveTo(P.x-.31,P.low+.45,R+.23,B+.246),$.closePath(),r($,["#640f263f","#fb422134","#85143743"][S%3]);const D=Os(.5*($e[S]+$e[S+1])),E=Math.atan2(D.low-B,D.x-R);if(S<6){const Q=E+.26;s.save(),s.translate(D.x-.048,D.low+.228),s.rotate(Q),r("M-.52 0 Q-.13 -.148 .112 0 Q-.13 .132 -.52 0",S%2?as:Vt),r("M-.38 0 Q-.11 -.056 .013 0 Q-.11 .056 -.38 0",S%2?Yi:Hi),s.restore()}S&&h(new Path2D(`M${R} ${B} Q${z.x-.28} ${z.low+.44} ${z.x} ${z.low}`),.043)}r("M.52 .59 Q1.85 1.86 4.94 3.16 Q2.73 1.42 .41 .14","#91122e"),r("M.54 .42 Q2.65 1.74 4.95 3.08 Q2.39 1.32 .42 .19",as),r("M.58 .47 Q2.3 1.44 4.91 3.07 Q2.3 1.34 .41 .28",Vt),r("M3.26 1.53 Q4.33 2.14 5.35 3.07 L5.68 3.94 3.95 3.42 Q4.02 2.67 3.26 1.53",Zi,di,.047),r("M3.54 1.91 Q4.53 2.29 5.19 3.19 Q4.28 2.96 3.54 1.91",Gi),r("M3.62 2.02 Q4.26 2.37 5.07 3.12 Q4.23 2.76 3.62 2.02",Hn),r("M3.88 2.29 Q4.32 2.49 5.08 3.12 Q4.22 2.63 3.88 2.29",Zi),d(2.01,1.146,.428),l(1.2,.726,.153,-.22),l(3.214,1.842,.185,-.17);for(const[S,z,P]of[[1.552,1.514,.041],[2.774,2.099,.052],[3.251,2.23,.042],[1.267,1.134,.047],[2.75,.915,.029],[1.905,.492,.034]])c(S,z,P,Vt);a("M1.27 1.134 L1.552 1.514 L2.01 1.14 L2.774 2.099 L3.251 2.23 L3.214 1.842","#fff2cda9",.016),n(y,k1,.395),n(y,Gi,.294),n(y,di,.196),n(y,Yi,.107);const w=new Path2D;for(let S=0;S<=70;S++){const{x:z,high:P}=Os(S/70);w.lineTo(z,P-.202)}n(w,"#ffe89e",.019,[.053,.026]),n(g,k1,.204),n(g,as,.098),n(g,Vt,.041),s.save(),s.translate(1.23,-.089),s.rotate(-.276);const M=new Path2D("M-.173 -.135 L.175 -.11 L.156 .104 L-.18 .127Z");r(M,"#c42822"),n(M,"#6e1020",.024),n(M,Vt,.011,[.022,.019]),l(0,0,.057),s.restore(),f(.5,-.88,4.8,4.2),s.restore(),s.restore(),s.save();const[k,C]=Ti.bird(0,0);s.translate(k,C),s.scale(192,-192),s.fillStyle=Zi,s.fillRect(-1.06,-1.79,2.667,4.23),r("M-.84 .86 Q0 .312 .84 .86 L1.1 -.3 0 -1.63 -1.1 -.3Z",Hi,di,.052),r("M-.74 .84 Q.065 1.31 .76 .94 Q.98 -.51 0 -1.47 Q-.978 -.49 -.74 .84",Vt,as,.065),r("M-.702 .969 Q-.17 .47 .55 .93 Q.535 1.27 .803 1.623 Q.007 2.99 -.94 1.51 Z",Zi),r("M-1 1.934 Q-.29 2.01 .266 2.29 Q.652 2.17 .687 1.821 Q.167 2.07 -.24 1.695Z",Gi),r("M-1.01 1.95 Q-.411 1.98 .083 2.21 Q.027 2.02 -.21 1.89Z",Hn),r("M-.66 1.552 Q-.213 1.2 .649 1.59 Q.13 1.151 -.456 1.09Z",Vt),r("M-.61 1.077 Q-.059 1.138 .604 1.464 Q.551 1.04 -.054 .696 Q-.501 .767 -.61 1.077",Hi,as,.035),u("M-.68 -.267 Q-.53 -.786 0 -1.169 Q.51 -.799 .68 -.267"),l(0,-.87,.13,0,Hi),c(0,0,.664,Yi),c(0,0,.641,as),c(0,0,.603,Zi);for(let S=0;S<30;S++){const z=S*No/30;c(Math.cos(z)*.636,Math.sin(z)*.636,.013,Vt)}h(new Path2D("M-.563 .943 Q-.111 .766 .562 1.033"),.043),c(.175,1.643,.168,as),c(.175,1.643,.126,k1),c(.207,1.682,.044,Vt),c(.164,1.574,.019,Hn),r("M-.283 1.763 Q.097 2.01 .441 1.814 Q.089 1.886 -.283 1.763",Vt),f(-1,-1.67,2.5,4),s.restore(),s.save(),s.translate(32,1310),s.scale(260,320),s.fillStyle=Hi,s.fillRect(-.08,-.077,5.66,1.557),r("M-.065 -.015 L5.62 -.028 L5.62 1.49 .103 1.46 Q1.31 1.105 4.84 .122 Q.964 .79 -.065 -.015",Yi),r("M.14 .053 Q1.51 .54 5.42 .205 Q3.21 1.07 .14 .053",as),r("M.03 1.02 Q1.18 .48 5.1 .835 Q2.91 1.033 .03 1.02",Vt),r("M1.26 1.37 Q1.865 .83 4.615 1.105 Q3.06 1.08 1.26 1.37",Gi),r("M2.933 .01 Q3.88 .6 5.49 .16 L5.58 1.319 Q4.48 .667 2.933 .01",Gi,di,.039);for(const S of[.023,1.377])a(`M0 ${S}H5.5`,di,.045),a(`M0 ${S+(S<.2?.065:-.065)}H5.5`,Vt,.014,[.028,.018]);for(const[S,z]of[[1.3,.168],[1.9,.1],[2.34,.072],[2.74,.047]])l(S,.683,z,0,Vt,1.51);f(.15,0,4.85,1.33),s.restore();for(let S=0;S<3;S++){const z=1808+76*S;s.fillStyle=[Gi,Hi,as][S],s.fillRect(26,z-5,1444,72),s.fillStyle=[Hn,as,Vt][S];for(const P of[z+5,z+54])s.fillRect(24,P,1448,4);for(let P=0;P<19;P++)l(70+P*76,z+31,9,0,Vt,1.33)}const _=document.createElement("canvas");_.width=_.height=1024;const A=_.getContext("2d");A.scale(.5,.5),A.lineCap=A.lineJoin="round";function V(S,z=.027){const P=typeof S=="string"?new Path2D(S):S;A.strokeStyle="rgba(255,255,255,.14)",A.lineWidth=z*3.3,A.stroke(P),A.strokeStyle="white",A.lineWidth=z,A.stroke(P)}function F(S,z,P){A.beginPath(),A.arc(S,z,P,0,No),A.fillStyle="white",A.fill()}A.save(),A.translate(p,m),A.scale(302,-302),A.clip(v),V(y,.073),V(g,.044),V("M.47 .293 Q2.06 1.07 3.166 1.846 Q4.14 2.49 5.18 3.19",.043),V("M1.27 1.134 L1.552 1.514 L2.01 1.14 L2.774 2.099 L3.251 2.23 L3.214 1.842");for(const[S,z,P]of[[1.27,1.134,.044],[1.552,1.514,.054],[2.774,2.099,.06],[3.251,2.23,.048],[2.01,1.14,.17]])F(S,z,P);const j=new Path2D;j.arc(2.01,1.146,.429,0,No),V(j,.043);for(let S=1;S<$e.length-1;S++){const z=Os($e[S]),P=.608+S*.23,R=.33+S*.246;V("M"+P+" "+R+" Q"+(z.x-.28)+" "+(z.low+.44)+" "+z.x+" "+z.low),F(z.x,z.low,.037)}A.restore(),A.save(),A.translate(k,C),A.scale(192,-192),V("M-.68 -.267 Q-.53 -.786 0 -1.169 Q.51 -.799 .68 -.267",.046),V("M-.6 1.077 Q-.059 1.138 .604 1.464",.042),F(.205,1.665,.037),A.restore(),A.save(),A.translate(32,1310),A.scale(260,320),V("M0 .026 H5.5 M0 1.375 H5.5",.058),V("M.11 .064 Q1.51 .54 5.42 .205 M.03 1.02 Q1.18 .48 5.1 .835",.041);for(const[S,z]of[[1.3,.091],[1.9,.071],[2.34,.052],[2.74,.041]])F(S,.683,z);A.restore();for(let S=0;S<3;S++)for(let z=0;z<19;z++)F(70+z*76,1839+76*S,8);s.globalCompositeOperation="destination-out",s.globalAlpha=.73,s.drawImage(_,0,0,2048,2048);const T=new ys(t);return T.colorSpace=ti,T.anisotropy=e?4:2,T}const Ks=2*Math.PI,Ts=15244089,ki=16768902,_m=12921624,gd=5504989,Ns=1262681,yd=2561324,Gn=[0,0,0,0];function Cm(){const e=[],t=new Map;let s=0,i=0,o=0,n,r,a,c,l;function h(p,m,y,g,v,x){let w=t.get(g);w||t.set(g,w=new J(g)),n.setXYZ(o,p[0],p[1],p[2]),r.setXYZ(o,y[0],y[1],y[2]),a.setXYZW(o,m[0],m[1],m[2],m[3]),c.setXYZW(o,w.r,w.g,w.b,v),l.setXY(o,x?x[0]/2048:.5,x?1-x[1]/2048:.5),o++}function u(p,m,y){e.push({nx:p,ny:m,emit:y}),s+=(p+1)*(m+1),i+=p*m*6}function d(p,m,y,g,v,x=1,w=8){u(w,5,(M,k)=>{const C=M*Ks,_=Math.PI*(k-.5),A=Math.cos(_);h(p,m,[y[0]+g[0]*A*Math.sin(C),y[1]+g[1]*Math.sin(_),y[2]+g[2]*A*Math.cos(C)],v,x)})}function f(){const p=new Ct,m=(v,x)=>{const w=new We(new Float32Array(s*x),x);return p.setAttribute(v,w),w};n=m("position",3),r=m("offset",3),a=m("rig",4),c=m("thread",4),l=m("uv",2);const y=new Uint16Array(i);let g=0;for(const{nx:v,ny:x,emit:w}of e)for(let M=0;M<=v;M++)for(let k=0;k<=x;k++){const C=o,_=C+x+1;w(M/v,k/x,M),!(M===v||k===x)&&(y[g++]=C,y[g++]=_,y[g++]=_+1,y[g++]=C,y[g++]=_+1,y[g++]=C+1)}return p.setIndex(new We(y,1)),p.boundingSphere=new Es(new Mt(0,-1.7,0),9.6),p}return{point:h,grid:u,rivet:d,finish:f}}function Tm({point:e,grid:t,rivet:s}){const i=[[.4204,-.117,Ns],[.4204,.015,ki],[.429,.04,ki],[.452,.063,Ts],[.46,.061,yd],[.474,.035,Ns],[.49,.034,Ns],[.515,.033,Ns],[.522,.043,Ts],[.54,.048,ki],[.56,.035,Ts],[.584,-.024,Ns],[.589,-.122,Ns]];t(96,i.length-1,(o,n)=>{const[r,a,c]=i[Math.round(n*(i.length-1))];e([Math.cos(o*Ks)*r,Math.sin(o*Ks)*r,a],Gn,[0,0,0],c,1)});for(let o=0;o<32;o++){const n=Ks*o/32,r=.496*Math.sin(n),a=.496*Math.cos(n),c=o%8===0;s([r,a,.034],Gn,[0,0,0],c?[.035,.035,.023]:[.012,.012,.012],c?ki:Ts,1,c?12:5),c&&s([r,a,.057],Gn,[0,0,0],[.021,.021,.011],o===0?gd:_m,3)}s([0,-.55,-.036],Gn,[0,0,0],[.089,.094,.079],Ts,1,14),s([0,-.525,.026],Gn,[0,0,0],[.056,.046,.024],Ns)}function Pm({point:e,grid:t,rivet:s},i){t(i?88:56,10,(r,a)=>{const c=r*Ks,l=Math.cos(c),h=Math.sin(c),u=l*(.49+a*(.299+.092*h)),d=h*(.49+a*(h>0?.79:1.214)),f=-.076-a*.069+.074*Math.sin(a*3.14);e([u,d,f],[1,0,r,a],[0,0,0],0,0,Ti.bird(u,d))});const o=[[.754,-.488,.448],[.93,-.562,.414],[1.157,-.502,.405],[1.302,-.494,.454],[1.448,-.556,.516],[1.614,-.502,.558],[1.785,-.427,.549],[1.906,-.361,.486],[2.023,-.19,.347],[2.077,.024,.176],[2.084,.09,.116]];t(o.length-1,14,(r,a)=>{const[c,l,h]=o[Math.round(r*(o.length-1))],u=c+.189*(2*a-1)**2*(1-L.smoothstep(c,.754,1.224)),d=l+a*(h-l);e([d,u,.004+.149*Math.sin(a*Math.PI)*Math.sin(Math.PI*(r*.71+.24))],[2,0,r,a],[0,0,0],0,0,Ti.bird(d,u))});for(let r=0;r<2;r++)t(9,4,(a,c)=>{const l=-.092-.884*a+.086*r,h=1.745-.247*r+.18*a+.226*(1-a)*c-.09*Math.sin(Math.PI*a);e([l,h,-.098+.058*Math.sin(c*Math.PI)],[2,0,a,c],[0,0,0],0,0,Ti.bird(l,h))});t(20,5,(r,a)=>{const c=-.488+.936*r,l=.754+.189*(2*r-1)**2,h=.004+.102*Math.sin(r*Math.PI);e([c,l,h],[2,0,0,r],[0,Math.cos(Ks*a)*.023,Math.sin(Ks*a)*.023],ki,1)});const n=[2,0,.52,.62];s([.175,1.643,.098],n,[0,0,0],[.141,.141,.082],Ts,1,18),s([.175,1.643,.145],n,[0,0,0],[.118,.118,.077],Ns,1,18),s([.192,1.644,.187],n,[0,0,0],[.067,.073,.045],yd,2,14),s([.224,1.674,.225],n,[0,0,0],[.031,.03,.015],16774094,3),s([.448,1.639,.055],n,[0,0,0],[.059,.049,.021],Ts,1,10);for(const r of[-1,1])t(9,2,(a,c)=>{const l=.464+.902*a,h=1.638+.574*a+.15*r*c*(1-a)**1.37+.05*Math.sin(Math.PI*a),u=.096*(1-a)*(1-c)-.033;e([l,h,u],[2,0,a,c],[0,0,0],c===0?6828583:r===1?ki:Ts,1)})}function oh({point:e,grid:t,rivet:s},i,o){const n=i?105:70,r=Array.from({length:n+1},(a,c)=>Os(c/n));t(n,i?28:16,(a,c,l)=>{const h=r[l],u=h.low+(h.high-h.low)*c;e([o*h.x,u,0],[3,o,a,c],[0,0,0],0,0,Ti.wing(h.x,u))}),t(n,6,(a,c,l)=>{const h=r[l],u=.024-.009*a;e([o*h.x,h.high,0],[3,o,a,1],[0,u*Math.cos(Ks*c),u*Math.sin(Ks*c)],Ts,1)});for(const a of $e){const c=Os(a),l=[3,o,a,1],h=[o*c.x,c.high,0];s(h,l,[0,0,.012],[.049,.036,.044],ki,1),a>0&&a<1&&s(h,l,[0,0,.045],[.024,.023,.022],gd,3),a>0&&a<1&&s([o*c.x,c.low,0],[3,o,a,0],[0,0,0],[.026,.032,.023],Ts,1)}t(i?76:48,i?17:11,(a,c)=>{e([0,0,0],[4,o,a,c],[0,0,0],0,0,Ti.fork(a,c))});for(const[a,c]of[[.348,.105],[.59,.85],[.94,.58]]){const l=[4,o,a,c],h=a>.8?.042:.057;s([0,0,0],l,[0,0,0],[h,h,.038],ki),s([0,0,0],l,[0,0,.032],[h*.56,h*.56,.022],Ns)}for(let a=0;a<3;a++)t(i?76:52,i?4:2,(c,l)=>{e([0,0,0],[5+a,o,c,l],[0,0,0],0,0,Ti.ribbon(c,l,a))})}function Fm(e){const t=Cm();return Tm(t),Pm(t,e),oh(t,e,-1),oh(t,e,1),t.finish()}const Rm=`
  attribute vec4 rig,thread;
  attribute vec3 offset;
  uniform float clock,openWing,bank,tension,motion;
  varying vec2 paper;
  varying vec4 yarn;
  varying vec3 sight;
  varying vec4 lighting;
  const float PI=3.14159265;

  // The fork carries a travelling twist. Evaluate it again at the anchor
  // of each streamer, keeping the attachment exact however the line moves.
  vec3 fork(float s,float u,float v){
    float open=smoothstep(.088,.864,openWing);
    open*=1.-.25*u*(1.-open);
    float width=.33+.175*sin(PI*u)-.31*u*u;
    float flex=(v*2.-1.)*width;
    float t=clock*1.31;
    float a=sin(5.1*u-t-s*.63);
    float b=sin(7.3*u-t*1.21+s*1.57);
    float yaw=motion*u*(.54*a+.32*b)+bank*u*.26;
    float x=s*(.27+2.14*pow(u,1.34)+flex*cos(yaw))+
      motion*u*u*(.38*b+.25*s*a)-bank*u*.53;
    float y=-.84-4.674*u+.31*u*flex+.18*motion*a*u;
    float z=-.215-.67*u+.49*b*u*motion+flex*sin(yaw)+.094*cos(v*6.28)*sin(PI*u);
    float fold=1.-open;
    x=mix(s*(.12+.125*u+.53*flex),x,open);
    y=mix(-.67-.28*u-.075*cos(27.*u),y,open);
    z=mix(-.271+.095*sin(25.*u),z,open);
    return vec3(x,y,z+fold*.018*flex);
  }
  vec3 streamer(float s,float u,float v,float k){
    float gold=step(1.5,k),longer=step(.5,k)*(1.-gold);
    float base=.348+.242*longer+.592*gold;
    vec3 p=fork(s,base,.105+.745*longer+.475*gold);
    float release=smoothstep(.3+base*.15,.924+.078*base,openWing);
    float reach=.019+.981*release;
    float lead=clock*1.39-k*1.13+.91*s;
    float run=7.42-2.42*gold;
    float a=u*run-lead+.46*sin(4.*u-.66*lead);
    float da=run+1.84*cos(4.*u-.66*lead);
    float b=11.36*u-1.13*lead;
    float twist=sin(b),flap=sin(a);
    float sway=u*(u*.18+.57);
    float width=(.186+.068*longer-.056*gold)*(1.-.238*u);
    float angle=.46*sin(9.*u-lead)*motion+.41*u+.31*flap*motion;
    float lateral=s*(1.04+.422*longer+.637*gold);
    float down=4.814-.279*longer-2.876*gold;
    float surge=motion*(.772*flap+.134*twist)-bank*.69;
    float dx=lateral+(.36*u+.57)*surge+sway*motion*(.772*cos(a)*da+1.522*cos(b));
    float dy=down-.15*motion*(flap*(.36*u+.57)+sway*cos(a)*da);
    vec2 normal=normalize(vec2(dy,dx));
    float across=width*(v-.5)*(1.+.23*smoothstep(.88,1.,u));
    vec2 center=vec2(lateral*u+sway*surge,-down*u+.15*flap*sway*motion);
    // Silk stays under the folded hem until the cords have separated.
    center.y+=width*(1.-abs(v*2.-1.))*.91*smoothstep(.944,1.,u);
    float underneath=.91*smoothstep(0.,.22,u)*(1.-smoothstep(.37,.805,u));
    float z=-.121-.47*u-underneath+motion*sway*(.461*twist+.113*flap);
    p+=reach*vec3(center+normal*across*cos(angle),z+across*sin(angle));
    p.z-=.063+.011*k;
    return p;
  }
  vec3 wing(vec3 p,float s,float u,float v){
    float w=smoothstep(.052,.808,openWing);
    float reach=w*(1.-.185*u*(1.-w));
    float sweep=1.33*(1.-w);
    float wind=clock*1.36;
    float phase=wind-2.81*u+.21*s;
    float ripple=motion*(sin(phase)+.24*cos(phase*2.11+s*.12));
    float edge=1.-v;
    float bell=.5-.5*cos(v*6.283);
    float arch=sin(u*PI);
    float wave=sin(8.*u+wind*1.36+3.*v);
    float seam=u*6.91+v*.331;
    float ruffle=abs(sin(seam*PI));
    float rise=.26*bank*s+.19*ripple+.149*tension;
    float pulse=(1.-smoothstep(.829,1.,openWing))*motion*smoothstep(.26,.43,openWing)*
      .148*sin(openWing*27.6-6.3*u);
    float restX=abs(p.x)-.55;
    float x=.55+.026*restX*(1.-reach)+
      reach*(restX*cos(sweep)+.49*max(0.,p.y)*sin(sweep))-.079*u*u*reach*abs(ripple);
    float y=mix(.125*(2.*v-1.)-.388*u,p.y*cos(sweep)-sin(sweep)*restX*.625,reach)
            +u*rise*reach+reach*(edge*arch*motion*.075*wave+pulse*u);
    float z=-.211-.417*u-.161*arch+u*u*(.675*ripple-.311*bank*s-.164*tension)
      -.322*bell*arch-.074*ruffle*arch+.141*edge*wave*arch*motion;
    float pleat=.131*cos(u*8.*PI+v*.16)-.18*u-.29;
    z=mix(pleat,z,w)+pulse*arch;
    return vec3(s*x,y,z);
  }
  void main(){
    float kind=rig.x,s=rig.y,u=rig.z,v=rig.w;
    vec3 p=position;
    float distanceAlong=0.;
    float head=smoothstep(.058,.546,openWing);
    float size=1.;
    if(kind<.5){
      distanceAlong=.05;
    }else if(kind<1.5){
      float pull=smoothstep(.015,.386,openWing);
      p.xy=mix(normalize(p.xy)*(.49+.084*v),p.xy,pull);
      if(p.y>.53){
        p.y=.53+(p.y-.53)*(.18+.82*head);
        p.z-=.11*(1.-head)*v;
      }
      p.z-=.07*(1.-pull)*v;
      distanceAlong=.119*v;
    }else if(kind<2.5){
      size=.22+.78*head;
      p.x*=.31+.69*head;
      p.y=.513+(p.y-.513)*(.083+.917*head);
      p.z*=.23+.77*head;
      float mast=smoothstep(.71,2.,p.y);
      p.x+=mast*(.027*sin(clock*1.52)*motion+.036*bank);
      p.z+=mast*(.039*cos(clock*1.26)*motion-.13*(1.-head));
      distanceAlong=.12+.157*u;
    }else if(kind<3.5){
      p=wing(p,s,u,v);
      distanceAlong=.128+.641*u+.1*v;
    }else if(kind<4.5){
      p=fork(s,u,v);
      distanceAlong=.126+.625*u;
    }else{
      p=streamer(s,u,v,kind-5.);
      distanceAlong=.34+.57*u;
    }
    p+=offset*size;
    vec4 view=modelViewMatrix*vec4(p,1.);
    yarn=thread;
    paper=uv;
    sight=view.xyz;
    lighting=vec4(distanceAlong,kind,u,kind<.5?length(p.xy):v);
    gl_Position=projectionMatrix*view;
  }
`,Vm=`
  varying vec2 paper;
  varying vec4 yarn;
  varying vec3 sight;
  varying vec4 lighting;
  uniform sampler2D bolt;
  uniform float clock,charge,lockOn,sun,openWing,motion,home;

  void main(){
    float reach=lighting.x,kind=lighting.y;
    vec3 n=normalize(cross(dFdx(sight),dFdy(sight)));
    vec3 v=normalize(-sight);
    float rim=1.-clamp(dot(n,v),0.,1.);
    vec3 key=normalize(vec3(-.37,.804,.27));
    vec3 moon=normalize(vec3(.616,-.27,.35));
    float highlight=pow(max(0.,dot(n,normalize(key+v))),26.);
    float crosslight=pow(max(0.,dot(n,normalize(moon+v))),41.);
    float glow=charge*(.87+.13*sun);
    float wave=pow(max(0.,.5+.5*cos(reach*13.7-clock*3.62)),5.)*motion*glow;
    float wavefront=exp(-136.*pow(abs(reach-charge*1.37),2.))*smoothstep(.01,.21,charge);
    float wake=exp(-155.*pow(abs(reach+.093-openWing*1.235),2.))*motion;
    float lock=lockOn*(1.-charge);
    float flicker=(.5+.5*cos(clock*3.16))*motion;
    float moving=wave*.51+wavefront*.98+home*.62;
    float daylight=.804+.172*sun;
    vec3 color;
    if(yarn.w<.5){
      vec4 boltSample=texture2D(bolt,paper);
      vec3 dye=boltSample.rgb;
      float metal=smoothstep(.25,.69,dye.r)*smoothstep(.12,.42,dye.g);
      float emerald=smoothstep(.1,.45,dye.g)*smoothstep(.062,.29,dye.b)*(1.-smoothstep(.12,.67,dye.r));
      float red=smoothstep(.19,.72,dye.r)*(1.-smoothstep(.12,.31,dye.g));
      float threadLight=clamp((1.-boltSample.a)*1.37,0.,1.);
      // Shafts of low sunlight graze the fabric between adjacent battens.
      // The warp runs from the central stay to the hem of each stitched gore.
      float body=1.-step(2.5,kind),ribbon=step(4.5,kind);
      float along=lighting.z,transverse=lighting.w;
      float drape=sin(17.*along-3.*transverse+clock*1.69);
      float warp=along*6.91+transverse*.331+.052*drape;
      float soft=sin(3.14159*fract(warp));
      float stitching=kind>2.5 && kind<3.5?pow(max(0.,1.-soft),2.):0.;
      float trans=clamp(.286+.203*dot(n,v)+.65*dot(n,key)+.153*dot(n,moon),.17,1.23);
      float pleats=sin(paper.x*316.+10.*sin(paper.y*29.));
      float twist=.906+.103*pleats+.048*cos(paper.y*254.+9.*sin(58.*paper.x));
      float depth=mix(1.-.49*stitching,1.,body)*(.931+.09*drape);
      float strength=mix(trans+.058*rim,.76,body*.42);
      strength+=.32*ribbon;
      color=dye*daylight*strength*twist*depth*vec3(.988,.905,.827);
      color*=vec3(1.,1.-.411*red,1.-.176*red);
      color+=dye*glow*(.24+.032*flicker);
      color+=vec3(.014,.017,.032)*(.27+rim+.17*crosslight);
      color+=vec3(.439,.134,.033)*(highlight+.29*crosslight)*(.26+.79*metal);
      color+=vec3(1.07,.115,.012)*red*(.037+.032*sun+.071*glow+.099*moving);
      color+=vec3(1.37,.65,.24)*metal*(.019+.144*glow+moving*.16);
      color+=vec3(.11,1.13,1.34)*emerald*(.04+.308*glow+moving*.34);
      color+=vec3(.71,.236,.033)*rim*rim*(.22+glow+.54*moving);
      if(kind<1.5){
        float under=1.-smoothstep(.062,.437,transverse);
        color*=1.-.63*under;
      }
      color+=vec3(4.28,1.811,.317)*threadLight*(.016+.917*glow+moving*2.48+wake*.249);
    }else{
      vec3 base=yarn.rgb;
      float glint=pow(max(0.,dot(n,normalize(vec3(.11,.314,.952)))),22.);
      float metal=1.-smoothstep(1.,2.,yarn.w);
      color=base*(.42+.41*dot(n,key)+.24*dot(n,moon)+rim*.34);
      color+=vec3(2.37,.986,.32)*metal*(1.1*highlight+.46*crosslight+.36*glint);
      color+=metal*base*(.237+.293*sun+glow*.48+moving*.65);
      if(yarn.w>2.5)color+=base*(1.05+glow*1.23+moving*2.7+flicker*.45);
      if(kind<.5){
        float lip=smoothstep(.432,.457,lighting.w);
        float wick=1.-smoothstep(.019,.048,abs(lighting.w-.541));
        color+=vec3(1.33,.55,.052)*wick*(.126+flicker*.069+glow*1.27+1.02*lock);
        color*=.21+.79*lip;
      }
    }
    float strike=1.-smoothstep(.0,.312,openWing);
    color+=vec3(1.,.36,.059)*(.075+.169*(1.-openWing)+3.391*strike)*exp(-11.*reach);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Bm=e=>{const t=new ot;t.name="Redwing · solar silk";const s={bolt:{value:Am(e)},clock:{value:0},sun:{value:0},charge:{value:0},home:{value:0},bank:{value:0},tension:{value:0},motion:{value:1},openWing:{value:0},lockOn:{value:0}},i=new O(Fm(e),new Z({uniforms:s,side:tt,vertexShader:Rm,fragmentShader:Vm}));return i.name="Folded on the kitchen table",t.add(i),{group:t,update(o){s.clock.value=o.reduced?0:o.time,s.sun.value=o.sun,s.charge.value=o.light,s.home.value=o.returning<0?0:Math.exp(-((o.returning-20.38)**2)/.33),s.bank.value=o.lean,s.tension.value=o.tug,s.motion.value=o.reduced?0:1,s.openWing.value=o.unfurl,s.lockOn.value=o.lock}}},xt=Math.PI*2,At=16758849,us=16773049,yr=1127491,gc=10766884,jm=2209457,$m=15480868,nh=-1,Im=0,Em=1,Dm=2,La=3,Lm=4,Wm=[[5,5,1014,374],[5,389,376,374],[390,389,371,374],[773,389,246,374],[5,773,1014,246]],ui=new J;class yc{constructor(t){this.near=t}near;pos=[];dye=[];uv=[];silk=[];indices=[];patch(t,s,i,o,n=1,r=nh,a=0,c){ui.setHex(o);const[l,h,u,d]=Wm[Math.max(0,r)];for(let f=0;f<=s;f++)for(let p=0;p<=t;p++){const m=this.pos.length/3,y=p/t,g=f/s;this.pos.push(...i(y,g));const v=typeof n=="number"?n:n(y,g);this.dye.push(ui.r*v,ui.g*v,ui.b*v);const[x,w]=c?c(y,g):[y,g];this.uv.push((l+x*u)/1024,1-(h+w*d)/1024),this.silk.push(r===nh?0:1,a),p&&f&&this.indices.push(m-t-2,m-t-1,m,m-t-2,m,m-1)}}wire(t,s,i,o=At,n=.9,r=3){const a=b(),c=b(),l=b(),h=b(),u=b(),d=Array.from({length:t+1},(f,p)=>{const m=p/t;return a.fromArray(s(Math.max(0,m-.006))),c.fromArray(s(Math.min(1,m+.006))),l.subVectors(c,a).normalize(),h.set(0,0,1),Math.abs(l.z)>.92&&h.set(0,1,0),u.crossVectors(l,h).normalize(),h.crossVectors(u,l).normalize(),[s(m),u.toArray(),h.toArray()]});this.patch(t,r,(f,p)=>{const[m,y,g]=d[Math.round(f*t)],v=Math.cos(p*xt)*i,x=Math.sin(p*xt)*i;return[m[0]+y[0]*v+g[0]*x,m[1]+y[1]*v+g[1]*x,m[2]+y[2]*v+g[2]*x]},o,(f,p)=>n*(1+.33*Math.sin(xt*p)))}pole(t,s,i,o=At,n=.8){this.wire(1,r=>[t[0]+r*(s[0]-t[0]),t[1]+r*(s[1]-t[1]),t[2]+r*(s[2]-t[2])],i,o,n,4)}ring([t,s,i],o,n,r=At,a=1,c=20){this.patch(c,1,(l,h)=>[t+(o-n*h)*Math.cos(xt*l),s+(o-n*h)*Math.sin(xt*l),i],r,a)}star([t,s,i],o,n=us,r=3.5){const a=this.pos.length/3;ui.setHex(n);for(let c=0;c<=8;c++){const l=xt*c/8,h=c===8?0:c%2===0?o:.279*o;this.pos.push(t+h*Math.cos(l)*.787,s+h*Math.sin(l),i+(c===8?o*.19:0)),this.dye.push(ui.r*r,ui.g*r,ui.b*r),this.uv.push(.1,.1),this.silk.push(0,0),c!==8&&this.indices.push(a+c,a+(c+1)%8,a+8)}}tails([t,s,i],o,n,r,a=3){const c=this.near?38:14;for(let l=0;l<a;l++){const h=l-(a-1)*.5,u=l*1.85,d=o*(1-.179*Math.abs(h)),f=(p,m)=>{const y=h*.28*(.37+p),g=p*8.2+u,v=(m-.5)*n*(1-.88*p*p);return[t-d*p,s+y-r*p+.169*Math.sin(g)*p+v*Math.cos(g*.73),i+h*.039+.27*Math.cos(g)*p+v*Math.sin(g*.73)]};if(this.patch(c,1,f,16777215,p=>1.75-1.14*p,Lm,l%2===0?.9:.13),this.near){this.wire(c,p=>f(p,.03),n*.06,At,1);for(const p of[.72,.944])this.star(f(p,.5),n*(1.13-p*.46),us,2.4)}}}finish(){const t=new Ct;return t.setAttribute("position",new it(this.pos,3)),t.setAttribute("color",new it(this.dye,3)),t.setAttribute("uv",new it(this.uv,2)),t.setAttribute("silk",new it(this.silk,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}}const{sin:Vs,cos:Pi,PI:vd,sqrt:Um}=Math,wt=e=>Math.max(0,Vs(e*vd)),mo=16777215;function qm(e){const t=new yc(e),s=e?24:10,i=e?20:8,o=a=>.146+wt(a)**.68*(.325+.674*a);function n(a,c,l=0){const h=o(a)+l;return[-1.42+2.9*a,h*Pi(c*xt)+.073*wt(a),h*.808*Vs(c*xt)]}if(t.patch(s,i,n,mo,(a,c)=>.76+1.28*wt(a)-.29*Pi(c*xt),Im,1,(a,c)=>[a,.5-.5*Pi(c*xt)]),e){for(const a of[.013,.237,.468,.684,.983])t.wire(20,c=>n(a,c,.007),a>.95||a<.02?.029:.013,a>.95?At:gc,1.49);for(const a of[.13,.87])t.wire(22,c=>n(c,a,.009),.012,At,1.5);t.patch(3,17,(a,c)=>n(.936+.064*a,c,-.039),yr,.52)}for(const a of[-1,1]){let c=function(p,m){const y=.38+.65*wt(p*.66);return[-1.349-.99*p-.267*m*p,-.067+a*y*(.23+.68*m)*p+a*.141*(m-.211),.124*a*Vs(vd*p)+.142*(m-.5)*p]},l=function(p,m){return[.557-p*(.964-.242*m)-.049*m-.088*p*wt(m),-.084+.118*wt(p)-p*(.133+.682*m)-.046*m-.127*wt(m)*p,a*(.639+.202*p-.044*wt(p)+m*.33*p)]};if(t.patch(e?9:4,e?8:3,c,mo,p=>.84+1.53*p,La,.96,(p,m)=>[m,p]),e)for(const p of[0,.54,1])t.wire(10,m=>c(m,p),.016,At,2);const h=.186,u=.91,d=o((u+1.42)/2.9),f=a*Um(d*d-(h-.05)**2)*.872;if(t.ring([u,h,f+a*.048],.211,.211,yr,.287,e?20:9),t.ring([u,h,f+a*.058],.19,.072,us,2.1,e?20:9),e){t.ring([u,h,f+a*.074],.124,.019,At,3.2),t.star([u+.027,h+.013,f+a*.108],.065,us,4.1);const p=m=>[1.404+.297*m+.173*Vs(m*4.52),-.051-.48*m+.191*Vs(m*5.8),a*(.079+.31*m)];t.wire(14,p,.015,At,2),t.star(p(1),.079,us,3)}if(e){t.patch(10,5,l,mo,1.37,La,.941,(p,m)=>[m,p]);for(const p of[0,.52,1])t.wire(10,m=>l(m,p),.013,At,1.39)}}const r=(a,c)=>{const[l,h]=n(.236+.49*a,0);return[l-.291*c,h-.073+c*(.306*wt(a)+.167*(1-a)),.057*c*wt(a)]};return t.patch(e?14:5,2,r,mo,1.72,La,1),e&&t.wire(12,a=>r(a,1),.027,At,1.8),t.tails([-1.38,-.017,0],6.04,.196,.45,e?3:2),t.finish()}function Om(e){const t=new yc(e),s=e?26:11,i=(r,a)=>{const c=r*2-1,l=wt(r)**.68,h=-.617+.469*c*c+.551*c**8;return[c*1.683,h+l*.322*Pi(xt*a),.401*l*Vs(xt*a)]};t.patch(s,e?10:6,i,16753460,(r,a)=>.671+wt(r)*(1.32+.73*Pi(xt*a)));for(const r of[-1,1]){const a=(c,l)=>{const[h,u,d]=i(c,l);return[h,u,r*(d+.017)]};if(t.patch(s,2,(c,l)=>a(c,.128+.183*l),yr,.78),e){for(const c of[.123,.313,.413])t.wire(s,l=>a(l,c),.016,At,2.87);for(let c=1;c<9;c++){const[l,h,u]=a(c/9,.215);t.star([l,h,u+.028*r],c%2?.077:.106,us,3.3)}}}t.pole([-.362,-.611,0],[-.237,1.792,0],e?.042:.066,gc,.98),t.pole([-1.128,-.14,0],[1.172,-.205,0],.041,At,1.53);const o=(r,a)=>{const c=wt(a);return[-.229-a*.259+r*(.082+1.55*a+.338*c),1.546-1.724*a+.188*wt(r)*a,.402*wt(r)*c+.068*r-.051*wt(a)]},n=(r,a)=>[-.391-.083*a-r*(.175+.621*a+.108*wt(a)),1.302-1.533*a+.091*r,.343*wt(r)*wt(a)];if(t.patch(e?14:4,e?14:6,o,mo,(r,a)=>1.32+1.45*wt(r)*wt(a),Em,1),t.patch(e?9:3,e?10:5,n,mo,1.48,La,.576),e){for(const r of[0,1])t.wire(14,a=>o(r,a),.026,us,1.49),t.wire(10,a=>n(r,a),.018,At,2.1);t.wire(s,r=>o(r,1),.023,jm,1.83),t.pole([-.266,1.716,0],[1.666,.388,0],.013,us,1.52),t.pole([-.266,1.716,0],[-1.664,.383,0],.019,At,1.36),t.patch(8,1,(r,a)=>[-.236-.982*r,1.736-.271*a*(1-r)+.076*Vs(xt*r),r*.114],$m,1.97,-1,1);for(const r of[0,1])t.ring([r===0?-1.677:1.677,.371,0],.145,.029,At,2)}t.star([-.242,1.832,0],.253,us,5.2);for(const r of[-1,1])t.star([r*1.674,.362,0],.119,us,2.86);return t.tails([-1.645,.329,0],4.85,.155,1.089,e?3:2),t.finish()}function Nm(e){const t=new yc(e),s=e?16:8,i=(o,n)=>{const r=.333+.344*wt(n)**.793;return[r*Pi(o*xt),.826-1.449*n,r*Vs(o*xt)]};t.patch(s,e?13:5,i,mo,(o,n)=>.81+1.1*wt(n),Dm,1,(o,n)=>[o,n]);for(const o of[0,1]){const n=o?-.628:.833;if(t.patch(s,1,(r,a)=>[Pi(r*xt)*(.317+.111*a),n+.115*a*(o?-1:1),Vs(r*xt)*(.317+.111*a)],yr,.646),e)for(const r of[0,1]){const a=.331+.102*r;t.wire(s,c=>[Pi(c*xt)*a,n+.107*r*(o?-1:1),Vs(c*xt)*a],.026,At,2.6)}}if(e){for(let o=0;o<s;o++){const n=o%4===0?gc:At;t.wire(11,r=>i((o+.5)/s,r),o%4===0?.021:.011,n,1.08)}t.ring([0,.932,0],.291,.041,At,1.67,20),t.star([0,1.012,0],.123,us,2.78),t.pole([0,-.668,0],[0,-1.229,0],.031,At,1.38),t.star([0,-1.176,0],.217,At,3.7)}return t.tails([0,-.699,0],3.181,.126,1.543,e?3:1),t.finish()}function Qm(){if(typeof document>"u")return new Ka;const e=document.createElement("canvas");e.width=e.height=1024;const t=e.getContext("2d"),s=Ht(8024),i="#ffcc58",o="#ffab2b",n="#132137",r="#ec3824",a="#fff0b0";function c(g,v,x,w,M,k=!1){const C=t.createLinearGradient(g,v,k?g+x:g,k?v:v+w);M.forEach((_,A)=>C.addColorStop(A/(M.length-1),_)),t.fillStyle=C,t.fillRect(g,v,x,w)}function l(g,v,x,w,M=0){t.beginPath(),t.arc(g,v,x,0,xt),M?(t.lineWidth=M,t.strokeStyle=w,t.stroke()):(t.fillStyle=w,t.fill())}function h(g,v,x,w=a){t.beginPath();for(let M=0;M<8;M++){const k=xt*M/8,C=M%2?.235*x:x;t.lineTo(g+Math.sin(k)*C*.814,v-Math.cos(k)*C)}t.fillStyle=w,t.fill()}function u(g,v,x){l(g,v,x,n),l(g,v,x,i,x*.052),l(g,v,x*.878,i,x*.023),h(g,v,x*.8);for(const w of[-1,1])h(g+w*x*.62,v,x*.215,o);for(let w=0;w<18;w++)l(g+x*.933*Math.sin(w*xt/18),v+x*.933*Math.cos(w*xt/18),x*.024,a)}function d(g,v,x,w){t.fillStyle=n,t.fillRect(g,v,x,w),t.fillStyle=i;for(const k of[.073,.853])t.fillRect(g,v+k*w,x,.069*w);const M=Math.ceil(x/(w*.69));for(let k=0;k<M;k++){const C=g+(k+.5)*x/M;k%2===0?h(C,v+w*.5,w*.301,o):l(C,v+w*.5,w*.062,a)}}function f(g,v,x,w=4){t.fillStyle="#4a1926",t.fillRect(g-w*.5,v,w,x),t.fillStyle="#ffcc69",t.fillRect(g+w*.5,v,w*.63,x)}c(0,0,1024,384,["#2a253b","#a31922",r,"#ff741d","#ffb32e",a,"#aa4a22"]);for(let g=0;g<13;g++)for(let v=0;v<6;v++){const x=38+g*59+v%2*29,w=v*46+24;t.beginPath(),t.arc(x,w,45,-1.23,1.23),t.fillStyle=g%4===0?"#fee58c22":"#6a1c2c2e",t.fill(),t.lineWidth=3,t.strokeStyle=g%3===0?"#ffcd75bb":"#ffda9799",t.stroke()}for(let g=0;g<980;g++){const v=s()*733,x=s()*316;Math.abs(x-(166+Math.sin(v*.009)*56))<27&&l(v,x,s()*2.3,a)}t.beginPath(),t.moveTo(710,0),t.bezierCurveTo(645,124,702,242,820,384),t.lineTo(1024,384),t.lineTo(1024,0),t.fillStyle="#dd1f21",t.fill(),t.lineWidth=9,t.strokeStyle=i,t.stroke(),t.beginPath(),t.moveTo(656,0),t.bezierCurveTo(619,119,676,257,779,384),t.lineWidth=6,t.strokeStyle=n,t.stroke();for(const g of[62,164,287,475,591,927])f(g,0,384,g===62?11:3);for(const g of[121,379,603])h(g,165+.027*g,g===379?44:19,a);t.fillStyle=i,t.fillRect(965,0,11,384),c(0,384,384,384,["#40101c","#c81313","#ff4d15","#e62813","#6e1728"]);for(let g=0;g<4;g++)t.lineWidth=2,t.strokeStyle="#ffb853",t.beginPath(),t.arc(193,588,104+g*15,-2.49,1.41),t.stroke();for(let g=0;g<35;g++)h(s()*344+18,401+s()*328,3+s()*9);u(192,598,77),d(0,706,384,37);for(let g=0;g<4;g++)f(43+g*96,384,384,2.6);c(384,384,384,384,["#421425","#c42214",r,"#ff6721","#ffb43b",r,"#6b1223"]);for(let g=0;g<2;g++){t.save(),t.translate(480+192*g,572),t.scale(.419,1),u(0,0,68);for(const v of[-1,1]){h(v*111,0,27);for(let x=0;x<5;x++)l(v*143,-57+x*28,x===2?7:4,a)}t.restore()}d(384,412,384,44),d(384,688,384,46);for(const g of[396,571,756])f(g,384,384,6);c(768,384,256,384,[n,"#ac1624",r,"#ff7521",i]);for(let g=0;g<13;g++)f(768+21*g,384,384,g%4?2:5);for(let g=0;g<6;g++)h(794+42*g,666,13);c(0,768,1024,256,[i,r,"#af1429","#ff7b26","#db1f15",o]),d(0,844,1024,96);for(let g=0;g<42;g++)t.fillStyle=a,t.fillRect(g*25,789,13,4),t.fillRect(g*25,996,13,4);const p=t.getImageData(0,0,1024,1024),m=p.data;for(let g=0;g<m.length;g+=4){const v=.91+.173*s()+.025*(g/4%2);m[g]*=v,m[g+1]*=v,m[g+2]*=v}t.putImageData(p,0,0);const y=new ys(e);return y.colorSpace=ti,y.anisotropy=2,y}const Xm=`
attribute vec3 color;
attribute vec2 silk;
attribute vec4 tint;
uniform float motion, gleam;
varying vec4 vSilk;
varying vec3 vDye,vLight;
void main(){
  vec3 p=position;
  float seed=tint.w;
  float t=motion*(1.71+.29*fract(seed)) + seed*11.41;
  float bend=max(.0,-p.x-.53);
  float a=t-1.28*bend;
  float l=clamp(bend*.38,.0,1.);
  p.z+=bend*.214*sin(a);
  p.y+=bend*.122*sin(a*.951+seed*.611);
  p.z+=l*.27*cos(t*1.31-p.y*.78);
  vec4 view=modelViewMatrix*instanceMatrix*vec4(p,1.);
  vec3 n=mat3(modelViewMatrix)*mat3(instanceMatrix)*normal;
  n/=max(.0001,length(n));
  float incidence=abs(dot(n,normalize(view.xyz)));
  float fold=.48+.32*incidence+.28*abs(n.y);
  float fuel=.952+.043*cos(t*.751)+.033*sin(t*1.867);
  vLight=color*fold*fuel*(.77+.217*gleam);
  vDye=tint.rgb;
  vSilk=vec4(uv,silk);
  gl_Position=projectionMatrix*view;
}
`,Ym=`
uniform sampler2D atlas;
varying vec4 vSilk;
varying vec3 vDye,vLight;
void main(){
  vec3 face=vec3(1.);
  if(vSilk.z>.5) face=texture2D(atlas,vSilk.xy).rgb;
  float mask=max(.0,face.r-1.58*face.g-.007)*vSilk.w;
  face+=mask*(vDye-vec3(1.,0.,0.));
  gl_FragColor=vec4(face*vLight,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Hm=`
attribute vec4 source;
attribute vec3 lamp;
varying vec2 v;
varying vec3 light;
void main(){
  v=position.xy;
  light=lamp;
  vec4 q=modelViewMatrix*vec4(source.xyz,1.);
  // Move the soft halo just ahead of the mesh without sliding its
  // projected centre sideways near the edge of a wide lens.
  float depth=max(.001,-q.z);
  float shift=min(depth*.17,source.w*.293);
  q.xy=q.xy*(1.-shift/depth)+v*source.w;
  q.z+=shift;
  gl_Position=projectionMatrix*q;
}
`,Gm=`
varying vec2 v;
varying vec3 light;
void main(){
  float r=dot(v,v);
  float a=max(.0,1.-r);
  gl_FragColor=vec4(light,a*a*.09/(.09+r));
  #ifdef TONE_MAPPING
    // Direct sRGB output adds light after the display transform.
    gl_FragColor.a*=.64;
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Zm(e,t){const s={value:0},i={value:0},o=new Z({side:tt,uniforms:{atlas:{value:Qm()},gleam:s,motion:i},vertexShader:Xm,fragmentShader:Ym}),n=new ii,r=new ke(new Float32Array(t*4),4).setUsage(Yt),a=new ke(new Float32Array(t*3),3).setUsage(Yt);n.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("source",r),n.setAttribute("lamp",a),n.instanceCount=t;const c=new O(n,new Z({transparent:!0,depthWrite:!1,blending:ue,vertexShader:Hm,fragmentShader:Gm}));return c.name="Light in the tissue",c.frustumCulled=!1,c.renderOrder=1,e.add(c),{paper:o,lamp(l,h,u,d,f){r.setXYZW(l,h.x,h.y,h.z,u),a.setXYZ(l,(d.r*.62+.38)*f,(d.g*.74+.19)*f,(d.b*.86+.031)*f)},update(l){i.value=l.reduced?0:l.time,s.value=Math.exp(-((l.returning-20.66)**2)*2.46),r.needsUpdate=a.needsUpdate=!0}}}function mn(e,t,s,i=!1){const o=new xs(s.map(l=>b(...l)),!1,"catmullrom",.423),n=b(),r=b();function a(l,h,u,d){const f=l.x+h,p=l.y+u,m=l.z*Math.cos(p);return d.set(m*Math.sin(f),l.z*Math.sin(p),-m*Math.cos(f))}function c(l,h,u,d,f){if(o.getPoint(l,n),f){o.getPoint(Math.min(1,l+.005),r);const p=r.x-n.x,m=r.y-n.y,y=1/Math.max(1e-4,Math.sqrt(p*p+m*m));h*=-m*y,u*=p*y,a(r,h,u,f)}return a(n,h,u,d)}return{flow:c,launch:e,speed:t,sign:i?-1:1}}const rn=[mn(.24,.0107,[[-.193,.049,477],[-.219,.149,388],[-.269,.241,295],[-.361,.317,216],[-.465,.342,156],[-.57,.322,107],[-.615,.253,67],[-.595,.127,34],[-.54,-.011,27],[-.649,-.146,23],[-.92,-.211,27],[-1.49,-.12,36],[-2.061,.081,54],[-2.99,.238,137],[-4.11,.104,313]],!0),mn(3.07,.013,[[.145,-.131,489],[.064,-.212,403],[-.071,-.237,283],[-.184,-.176,184],[-.284,-.148,120],[-.366,-.207,76],[-.292,-.301,49],[-.067,-.335,31],[.212,-.312,25],[.494,-.255,26],[.789,-.157,32],[1.149,.12,46],[1.932,.193,73],[2.677,-.093,162],[3.69,-.314,350]]),mn(5.48,.0098,[[.109,.154,529],[.019,.229,438],[-.082,.327,391],[-.028,.391,335],[.138,.438,278],[.361,.403,239],[.578,.302,176],[.672,.191,111],[.712,.055,77],[.853,-.107,72],[1.136,-.42,63],[1.818,-.328,64],[2.781,-.211,123],[3.883,.145,319]])],xd=[mn(15.35,.167,[[3.463,-.019,29.6],[3.519,-.016,30],[3.561,-.039,31.8]],!0),mn(16.26,.131,[[3.126,-.116,27],[3.155,-.091,25.9],[3.169,-.083,26.2]]),mn(17.97,.107,[[3.292,-.054,30],[3.305,-.044,29.6],[3.312,-.025,30.5]])];function Km(e,t){return t?18+(e-18)*.17:e-.55*Math.max(0,e-25)+2.2*(1-Math.exp(-.25*Math.max(0,e-25)))}const Jm=`
attribute vec4 origin;
attribute vec4 warmth;
uniform float age,wind,veil;
varying vec2 v;
varying vec4 light;
void main(){
  vec3 p=origin.xyz;
  float r=length(p);
  float n=wind*.58+origin.w;
  p.x+=.008*r*sin(n*.781);
  p.y+=.011*r*cos(n);
  vec4 q=modelViewMatrix*vec4(p,1.);
  v=position.xy;
  float size=fract(origin.w);
  q.xy+=v*r*(.0043+.0088*size*size);
  float lit=smoothstep(.0,1.912,age-warmth.w);
  light=vec4(warmth.rgb,veil*lit*(.526+.208*sin(1.598*n)));
  gl_Position=projectionMatrix*q;
}
`,t5=`
varying vec4 light;
varying vec2 v;
void main(){
  float r=dot(v,v);
  float s=max(.0,1.-r);
  float glint=max(.0,1.-25.*abs(v.x*v.y)-r*1.41);
  gl_FragColor=vec4(light.rgb,light.a*s*s*(.031/(.022+r)+.23*glint*glint));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function e5(e,t){const s=Ht(124),i=new ii,o=[],n=[];i.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);const r=b(),a=[98,147,187][t],c=[16750118,16750118,16758349,16737313,16728602,16772017,3395037],l=new J;for(const{flow:m,launch:y}of rn)for(let g=0;g<a;g++){const v=(g+s())/a,x=v*16.5+s()*.66,w=(.023+s()*.032)*Math.min(1,v*7),M=w*Math.sin(x)+(s()-.5)*w,k=w*Math.cos(x)+(s()-.5)*w;m(v,M,k,r).multiplyScalar(1.07+s()*.16),o.push(...r.toArray(),s()*107);const C=c[Math.floor(s()*c.length)];l.setHex(C).multiplyScalar(.837+1.919*s()),n.push(l.r,l.g,l.b,Math.max(0,y+v*15-1.909+s()*.86))}i.setAttribute("origin",new ke(new Float32Array(o),4)),i.setAttribute("warmth",new ke(new Float32Array(n),4)),i.instanceCount=o.length/4;const h={value:0},u={value:0},d={value:1},f=new Z({uniforms:{age:h,wind:u,veil:d},vertexShader:Jm,fragmentShader:t5,transparent:!0,depthWrite:!1,blending:ue}),p=new O(i,f);return p.name="Following lights",p.frustumCulled=!1,e.add(p),(m,y)=>{d.value=y,h.value=m.returning,u.value=m.reduced?0:m.time}}const{smoothstep:wa}=L,s5=[Nm,qm,Om],i5=[...rn,...xd],ah=[15277064,169378,16736526,12324407,16746002,697728,15279889,3165890],o5=new J(16755779),n5=e=>{const t=new ot;t.name="Festival of the returning tide",t.visible=!1;const s=Ht(3419),i=Array.from({length:6},()=>[]);let o=0;for(let y=0;y<rn.length;y++){const{speed:g}=rn[y],v=[21,26,30][e],x=[20.66,15.57,19][y],w=[.496,.51,.519][y]-g*x;for(let M=0;M<v;M++){const k=M===0,C=k?[2,1,0][y]:s()<.59?0:s()<.575?1:2,_=[.125,.089,.093][y],A=w+(k?0:_+(1-2*_)*(M-1+s()*.347)/(v-1)),V=k?[2.16,1.86,2.74][y]:(C===0?1.55:.972)*(.637+s()*.586),F=new J(k?[100766,15934222,15610132][y]:ah[Math.floor(s()*ah.length)]),j=k||M===v-7,T=V*(!k&&(j||M===7)?1.347:1),S=M%2===0?-1:1,z=k?0:S*(.017+s()*.031),P=k?0:S*(.023+s()*.023);i[C+(j?3:0)].push({lane:y,phase:A,radius:T,seed:s()*9,height:P,side:z,color:F,hero:k,model:C}),o++}}for(let y=0;y<xd.length;y++){const g=y===2?0:1;i[g+3].push({model:g,hero:!0,lane:rn.length+y,phase:y*2.03,seed:3.52*y,side:0,height:0,radius:[1.826,1.037,.873][y],color:new J([99217,310443,16740626][y])}),o++}const n=Zm(t,o+1),r=e5(t,e),a=i.map((y,g)=>{const v=new vs(s5[g%3](g>=3),n.paper,y.length);v.name=["The lamplighters","Carp kites","Crescent barges"][g%3],v.frustumCulled=!1,v.instanceMatrix.setUsage(Yt);const x=new ke(new Float32Array(4*y.length),4);for(let w=0;w<y.length;w++){const{color:M,seed:k}=y[w];x.setXYZW(w,M.r,M.g,M.b,k)}return v.geometry.setAttribute("tint",x),t.add(v),{mesh:v,actors:y}}),c=b(),l=b(),h=b(),u=b(),d=b(),f=b(),p=new ic,m=new Gt;return{group:t,update(y){const g=y.returning,v=y.veil??1;if(t.visible=g>=0&&v>0,!t.visible)return;const x=Km(g,y.reduced),w=y.reduced?0:y.time;let M=0;for(const{mesh:k,actors:C}of a){let _=0;for(const A of C){const{speed:V,flow:F,launch:j,sign:T}=i5[A.lane],S=A.lane>=rn.length,z=A.phase+x*V,P=S?.5+.47*Math.sin(z):z%1,R=v*(S?wa(g,j,j+2.69):wa(g,j+P*16,j+P*16+2.341)*wa(P,0,.054)*(1-wa(P,.915,1))),B=w*.37+A.seed,$=A.side+.007*Math.cos(B),D=A.height+.014*Math.sin(B*1.074);F(P,$,D,c,d);const E=c.length(),Q=E*(A.hero?1:1+.123*Math.sign(A.side));c.setLength(Q),u.copy(c).normalize().multiplyScalar(-T),l.set(u.z,0,-u.x).normalize(),h.crossVectors(u,l),d.sub(c);const N=Math.atan2(d.dot(h),Math.abs(d.dot(l))+.17);m.makeBasis(l,h,u),p.position.copy(c),p.quaternion.setFromRotationMatrix(m),p.rotateZ((A.model===0?.117:A.model===1?.51:.239)*N+.123*Math.sin(B*.83)),p.rotateY(.261*Math.sin(B*.632)),p.rotateX(.207*Math.cos(B*1.112));const W=A.radius*Math.sqrt(E/(A.hero?30:96))*R;p.scale.setScalar(W),p.updateMatrix(),k.setMatrixAt(_++,p.matrix),f.copy(p.position);const I=A.model===0?2.659:3.181;if(n.lamp(M++,f,I*W+Q*.015,A.color,R*(.139+.032*Math.sin(B))),A.hero&&A.lane===0){const X=Math.exp(-((g-20.66)**2)*3.9);f.set(-.242,1.832,0).applyMatrix4(p.matrix),n.lamp(M++,f,W*(.81+1.79*X),o5,R*(.41+.61*X))}}k.instanceMatrix.needsUpdate=!0}n.update(y),r(y,v)}}},{sin:fi,cos:Qo,exp:rh}=Math;function bd(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function a5(){const t=new Uint8Array(262144),s=bd(29),i=Array.from({length:256},s);for(let n=0;n<256;n++)for(let r=0;r<256;r++){const a=(n*256+r)*4,c=H*r/256,l=H*n/256,h=fi(c*2+Qo(l*3))*.079+Qo(c+l)*.065,u=l+h+.046*fi(c*3-l*2),d=Qo(12*u+.93*fi(c+2*u)),f=fi(42*u+.594*fi(u*4+c*6))*.5+.5,p=fi(7*c+4*l+fi(2*c))*.316+Qo(8*l)*.39+Qo(4*c-2*l)*.23,m=s()-.5,y=i[Math.round((u/H+2)*256)%256];t[a]=L.clamp(145+d*31-45*f**4+m*41+y*43,0,255),t[a+1]=L.clamp(148+p*48+m*105,0,255),t[a+2]=s()<.995?0:191,t[a+3]=255}for(let n=0;n<171;n++){const r=Math.floor(s()*256),a=Math.floor(s()*256),c=s()*H,l=s()**4*24+2;for(let h=0;h<l;h++){const u=(r+256+Math.floor(h*Qo(c)))%256+256*((a+256+Math.floor(h*fi(c)))%256);t[4*u+2]=127+119*s()}}const o=new zr(t,256,256);return o.wrapS=o.wrapT=Mo,o.magFilter=So,o.minFilter=J1,o.generateMipmaps=o.needsUpdate=!0,o}function ch(e,t){const s=Object.assign(new It({vertexColors:!0,roughness:t?.382:.582,metalness:t?.516:.062,side:tt}),{stain:e});return s.customProgramCacheKey=()=>t?"Redwing / bronze":"Redwing / walnut",s.onBeforeCompile=i=>{i.uniforms.stain={value:e},i.vertexShader=`varying vec3 tool;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      tool=position;
    `),i.fragmentShader=`varying vec3 tool; uniform sampler2D stain;
`+i.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 st=vec2(tool.x+.74*tool.z, tool.y-.233*tool.x+.418*tool.z);
        vec3 fleck=texture2D(stain,st*10.7).rgb;
        ${t?`
          diffuseColor.rgb*=.732+.391*fleck.g;
          diffuseColor.rgb+=vec3(.25,.135,.054)*fleck.b;
        `:`
          diffuseColor.rgb*=vec3(.098,.077,.064)+vec3(1.51,1.71,1.75)*fleck.r;
          diffuseColor.rgb+=vec3(.093,.051,.018)*fleck.b;
        `}
      `).replace("#include <opaque_fragment>",`
        vec3 eye=normalize(vViewPosition);
        vec3 r=reflect(-eye,normal);
        float edge=pow(clamp(1.-abs(dot(normal,eye)),0.,1.),3.);
        float sheen=pow(max(0.,dot(normalize(vec3(-.63,.49,.43)),r)),22.);
        vec3 star=vec3(1.,.77,.44);
        ${t?`
          outgoingLight+=star*(.047+sheen*.54+.12*edge)*sqrt(diffuseColor.rgb);
          outgoingLight+=vec3(.16,.38,.64)*edge*.22;
        `:`
          outgoingLight+=star*(sheen*.051+edge*.049);
        `}
        #include <opaque_fragment>
      `)},s}function r5(){const e=a5(),t=_r(),s=t.onBeforeCompile;t.customProgramCacheKey=()=>"Redwing / pressure glove",t.onBeforeCompile=(n,r)=>{s.call(t,n,r),n.fragmentShader=n.fragmentShader.replace("threadPosition*4.8","threadPosition*8.21")};const i=new It({vertexColors:!0,roughness:.664,metalness:.032,side:tt,emissive:14231306,emissiveIntensity:.128}),o={value:-1};return i.onBeforeCompile=n=>{n.uniforms.shuttle=o,n.vertexShader=`varying vec3 thread;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      thread=position;
    `),n.fragmentShader=`uniform float shuttle; varying vec3 thread;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
      // The inside of the spool lies in deep shadow under eight spokes.
      // Filter the twist out at distances too great to resolve it.
      float a=atan(thread.y,thread.x);
      float r=length(thread.xy);
      float axle=1.-smoothstep(.058,.0601,r);
      float inside=smoothstep(.027,.029,thread.z)*axle;
      float spiral=mix(thread.z,r,inside)*2134.;
      float twist=spiral*1.6+98.*a;
      float yarn=1.-smoothstep(1.8,4.2,fwidth(twist));
      float hollow=1.-smoothstep(.011,.027,abs(thread.z));
      float spoke=smoothstep(.35,1.,cos(8.*a-.51));
      float cover=mix(.82+.234*hollow,.75-.49*spoke,inside);
      outgoingLight*=mix(1.24,cover,axle)*(1.+.091*yarn*sin(twist));
      outgoingLight+=vec3(.079,.019,.007)*max(cos(spiral),0.)*axle;
      float distanceHome=(.065-thread.y)/.081-shuttle;
      outgoingLight+=vec3(3.,1.74,.49)*(1.-axle)*exp(-57.*distanceHome*distanceHome);
      #include <opaque_fragment>
    `)},{wood:ch(e,!1),alloy:ch(e,!0),cloth:t,silk:i,shuttle:o}}function c5(){const e=Ja(512,512),t=bd(8091);e.translate(256,256);const s=e.createRadialGradient(-30,-55,2,0,0,266);s.addColorStop(0,"#2e6575"),s.addColorStop(.52,"#143750"),s.addColorStop(.88,"#0d213b"),s.addColorStop(1,"#050d16"),e.fillStyle=s,e.fillRect(-256,-256,512,512);const i="#ffca6d",o="#bb7442",n="#80efef";function r(l,h,u,d,f=0){e.beginPath(),e.arc(l,h,u,0,H),f?(e.strokeStyle=d,e.lineWidth=f,e.stroke()):(e.fillStyle=d,e.fill())}const a=(l,h,u,d,f)=>{e.beginPath(),e.moveTo(l-u,h),e.lineTo(l,h-d),e.lineTo(l+u,h),e.lineTo(l,h+d),e.fillStyle=f,e.fill()};for(let l=0;l<1630;l++)r(t()*512-256,t()*512-256,t()*2,t()<.5?"#ffedd526":"#03091742");for(const[l,h]of[[250,6],[224,3],[118,4],[103,2]])r(0,0,l,l===118?i:o,h);for(let l=0;l<80;l++)e.rotate(H/80),e.fillStyle=l%5===0?i:o,e.fillRect(-1.8,-244,3.6,l%5===0?14:8);e.save();for(let l=-6;l<=6;l++){e.save(),e.rotate(l*.238);const h=l%2===0,u=l===0?213:h?194:169;e.beginPath(),e.moveTo(0,-u),e.lineTo(-11,-144),e.lineTo(0,-124),e.lineTo(10,-144),e.fillStyle=i,e.fill(),e.beginPath(),e.moveTo(0,-u+5),e.lineTo(0,-129),e.lineTo(10,-144),e.fillStyle="#ca6a2d",e.fill(),h||r(0,-189,5.4,i),e.restore()}e.restore(),e.beginPath(),e.moveTo(-134,89),e.quadraticCurveTo(0,216,134,89),e.bezierCurveTo(77,222,-77,222,-134,89),e.fillStyle=n,e.fill();for(const l of[-1,1])a(170*l,50,12,27,n),a(146*l,113,6,14,n),a(93*l,159,7,14,n),r(146*l,25,4,i);a(0,199,8,13,n),r(0,0,98,"#070d1c");for(const l of[-1,1])e.beginPath(),e.moveTo(0,-7),e.lineTo(59*l,-32),e.lineTo(31*l,1),e.lineTo(9*l,8),e.lineTo(27*l,46),e.lineTo(0,18),e.fillStyle="#806043",e.fill();a(0,-9,7,20,"#bc8654");const c=new ys(e.canvas);return c.colorSpace=ti,c.anisotropy=4,c}function l5(){const e={value:new gs},t=new Et({map:c5()});return t.onBeforeCompile=s=>{s.uniforms.ember=e,s.fragmentShader=`uniform vec4 ember;
`+s.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 p=2.*vMapUv-1.;
      float d=length(p);
      float seed=smoothstep(.025,.164,diffuseColor.r)*(1.-smoothstep(.27,.34,d));
      float crown=smoothstep(.32,.91,ember.x);
      float hush=1.-smoothstep(.05,.42,ember.x);
      float light=ember.z, returning=ember.w;
      vec3 gold=vec3(1.,.58,.159), tide=vec3(.18,.84,1.);
      vec3 sky=mix(gold,tide,hush);
      float day=smoothstep(-.19,.19,p.y);
      float face=mix(.39+hush*.97,.47+crown*.98,day);
      diffuseColor.rgb*=mix(face,1.,smoothstep(.85,.93,d));
      float ring=abs(d-.425);
      float bright=1.-smoothstep(.012,.042,ring);
      float penumbra=1.-smoothstep(.013,.21,ring);
      float fire=.68+ember.y*.81+light*.58+returning*1.15;
      diffuseColor.rgb+=sky*fire*(1.174*bright+.177*penumbra*penumbra);
      diffuseColor.rgb+=sky*(.046+returning*.48)*(1.-smoothstep(.08,.49,d));
      diffuseColor.rgb+=gold*seed*(.21+.84*light+returning*1.46);
      float glass=1.-smoothstep(.007,.029,abs(p.y-.42*p.x-.45));
      diffuseColor.rgb+=vec3(.08,.13,.16)*(glass*.41+smoothstep(.47,.97,p.y-.31*p.x)*.38);
    `)},{material:t,update(s,i){e.value.set(s.sun,s.lock,s.light,i)}}}const h5=e=>e.returning<20.59?0:L.smoothstep(e.returning,20.59,20.66)*(rh(-(((e.returning-20.78)*4.78)**2))+.29*rh(-(((e.returning-21.22)*2.95)**2))),{cos:Ye,sin:ao,PI:ro}=Math,Wa=9520422,co=12609842,lo=7223083,z1=15710837,Ma=8790550,St=12878393,pt=16764786,vt=6568741,gn=3765369,Js=1057846,d5=12326675,u5=new Set([St,pt,vt,gn,Js]),Gs=(e,t,s,i=0,o=0)=>[i+t*Ye(e),o+t*ao(e),s],H1=[-.086,.065,.012],Ot=.121,i0=[.139,.037,.011];function vr(e,t,s,i,o=0,n=0){for(let r=1;r<s.length;r++){const a=s[r][2];(u5.has(a)?t:e).skin(a,i,1,(l,h)=>{const[u,d]=s[r-1+h];return Gs(l*H,u,d,o,n)},(l,h)=>.9+.095*h+.048*ao(H*l*6))}}function Ua(e,t,s,i,o,n=0){e.disc(vt,[t,s,i],o,.0013,12),e.disc(pt,[t,s,i+8e-4],o*.811,.0011,10),e.box(Js,[t,s,i+.00145],[o*1.244,83e-5,44e-5],0,[0,0,n])}function f5(e,t,s){vr(e,t,[[.004,-.042,vt],[.065,-.042,lo],[.07,-.041,St],[.072,-.038,pt],[.0725,-.035,co],[.071,-.03,Wa],[.069,-.029,z1],[.065,-.029,St],[.055,-.029,lo],[.053,-.027,vt],[.053,.027,vt],[.064,.0285,lo],[.069,.029,St],[.072,.031,pt],[.073,.033,Wa],[.073,.037,co],[.072,.039,z1],[.071,.04,St],[.07,.04,vt],[.067,.04,co],[.066,.041,pt],[.065,.041,St],[.064,.04,vt],[.061,.04,co],[.057,.039,Wa],[.056,.038,z1],[.055,.037,pt],[.054,.033,lo],[.054,.03,vt],[.053,.029,Js]],s),t.disc(Js,[0,0,.027],.053,.002,s);for(let i=0;i<8;i++){const o=i*ro/4;t.skin(i%2?St:pt,10,7,(c,l)=>{const h=H*c,u=.031+l*.036,d=o+(i===0?0:.116*ao(l*ro)),f=(.0067-.0022*ao(l*ro))*Ye(h);return[u*Ye(d)-f*ao(d),u*ao(d)+f*Ye(d),.036-.0036*ao(h)]},(c,l)=>.84+.12*l+.09*Ye(H*c));const[n,r]=Gs(o,.0625,.039);i!==0&&i!==4&&Ua(t,n,r,.0403,.00266,.62+o);const a=o+ro/8;t.box(pt,Gs(a,.059,.0398),[.0024,.0035,.0014],0,[0,0,a+ro/4]);for(const c of[-.084,.084])t.disc(St,Gs(a+c,.059,.0397),81e-5,72e-5,7)}for(let i=0;i<32;i++){const o=H*i/32;t.box(i%4?vt:pt,Gs(o,.0685,.04036),[.0021,.0012,91e-5],0,[0,0,o])}t.rod(St,[.038,0,.04],[.059,0,.044],.004,9,.0067),t.disc(vt,[.059,0,.044],.0084,.007,16),t.disc(pt,[.059,0,.048],.007,.003,16),t.disc(Js,[.059,0,.054],.004,.01,12),vr(e,t,[[.0037,.052,pt],[.0081,.052,vt],[.009,.053,pt],[.0091,.055,Ma],[.0073,.062,lo],[.0078,.068,Ma],[.0097,.072,co],[.0099,.0735,pt],[.0094,.075,Ma],[.0077,.076,Ma],[.004,.0766,vt]],20,.059,0),Ua(t,.059,0,.0767,.0041,.621),t.disc(vt,[-.053,0,.042],.0072,.006,16),t.disc(St,[-.053,0,.045],.006,.003,16),t.disc(gn,[-.053,0,.0467],.0044,.002,16),Ua(t,-.053,0,.0479,.0024,.91)}function p5(e,t){e.skin(d5,t,54,(s,i)=>{const o=H*s,n=.0582+96e-5*Ye(18*H*i)+49e-5*Ye(o*4+H*i*2);return Gs(o,n,(i-.5)*.059)},(s,i)=>.68+.261*Ye(18*H*i)+.079*Ye(H*(i*12+s*5)));for(let s=0;s<2;s++){const i=Array.from({length:45},(o,n)=>Gs(H*(n/44+.47*s),.0592,(n/44-.5)*.042+(s-.5)*.012));e.path(s?14431266:15090224,i,.00117,48,5)}e.skin(9573139,t,24,(s,i)=>Gs(H*s,.035+i*.022,.0298+8e-4*Ye(i*H*8)),(s,i)=>.61+.315*Ye(8*H*i)+.077*Ye(12*H*s))}function m5(e,t,s){const[i,o,n]=H1;t.path(vt,[[Ot,-.071,-.01],[.09,-.068,-.03],[.055,-.059,-.047],[.01,-.05,-.05],[-.04,-.03,-.05],[-.066,.024,-.048],[-.067,.044,-.032]],.005,24,8);const r=[[Ot,.043,-.008],[.084,.059,-.039],[.041,.072,-.048],[-.018,.076,-.047],[-.051,.074,-.043],[-.069,.072,-.02],[i+.008,o+.008,n-.002]];t.path(St,r,.0046,32,8);const a=new xs(r.map(l=>new Mt(...l)));for(const l of[.28,.663])for(let h=-2;h<=2;h++){const u=l+h*.013;t.rod(h===0?gn:Math.abs(h)===1?vt:pt,a.getPoint(u).toArray(),a.getPoint(u+.0117).toArray(),.0056,10)}t.rod(Js,[0,0,-.048],[0,0,.044],.009,24),t.rod(St,[0,0,-.046],[.094,.048,-.037],.009,8,.0052),t.rod(vt,[0,0,-.046],[.079,-.056,-.037],.008,8,.005);for(const l of[-1,1]){const h=l===1?.046:-.085;e.rod(co,[.081,h,-.021],[Ot,h,-.004],.009,10,.011),t.rod(St,[.078,h,-.026],[.081,h,.01],.006,10,.005),t.rod(pt,[.08,h,.011],[Ot,h,l>0?.018:.005],.0031,9,.0035),Ua(t,.081,h,.012,.0056,.934*l),t.rod(pt,[Ot,h-.003,-.007],[Ot,h+.003,-.007],.022,20),t.rod(vt,[Ot,h+.003,-.007],[Ot,h+.005,-.007],.0194,20)}e.rod(Wa,[Ot,-.085,-.007],[Ot,.046,-.007],.017,22,.0185);for(let l=0;l<8;l++){const h=-.068+l*.014;e.rod(l%2?lo:co,[Ot,h,-.007],[Ot,h+.012,-.007],.0188,22,.0191)}e.rod(lo,[Ot,.048,-.007],[Ot,.058,-.007],.019,18,.016),t.rod(St,[Ot,.058,-.007],[Ot,.061,-.007],.016,18,.012),t.disc(vt,i0,.0086,.01,16),t.disc(pt,[i0[0],i0[1],i0[2]+.005],.0061,.003,12),t.rod(St,[-.067,.044,-.032],[i-.006,o-.009,n],.0034,10),t.disc(pt,[i-.006,o-.009,n],.0036,.0043,12),vr(e,t,[[.006,n-.003,vt],[.01,n-.003,St],[.0117,n-.001,pt],[.0117,n+.0013,vt],[.0105,n+.0027,pt],[.0091,n+.0027,St],[.0087,n+.0032,gn],[.0066,n+.0032,gn],[.006,n+.002,pt],[.006,n-.003,Js]],32,i,o),s.path(16732205,[[-.052,-.016,.017],[-.059,.004,.021],[-.067,.022,.022],[-.076,.042,.023],[-.084,.061,.021],H1],.00132,16,7);const c=l=>[-.067-.025*l,.044+.012*l,-.032+.044*l];for(let l=0;l<5;l++)s.rod(12723736,c(.31+l*.057),c(.356+l*.057),.0044,10)}function g5(e,t,s){vr(e,t,[[.008,.039,vt],[.034,.04,vt],[.0385,.042,St],[.0396,.044,pt],[.0396,.047,vt],[.0385,.049,St],[.0377,.05,pt],[.0367,.05,vt],[.0357,.049,gn],[.0346,.05,St],[.0336,.05,pt],[.0329,.048,Js]],s);for(let i=0;i<12;i++){const o=i*ro/6;t.box(i%3?pt:St,Gs(o,.0361,.0499),[.0031,i%3?.0012:.0039,.0017],0,[0,0,o])}}function y5(e,t,s){const i=[36,56,72][s],o=new st,n=new st,r=new st;m5(o,n,r),g5(o,n,i),o.finish(e,"Carved handle",t.wood),n.finish(e,"Bearing and agate eye",t.alloy),r.finish(e,"Tether",t.silk);const a=new ot;a.name="Redwing • spring reel",e.add(a);const c=new st,l=new st,h=new st;f5(c,l,i),p5(h,i),c.finish(a,"Turned walnut",t.wood),l.finish(a,"Counterweighted crank",t.alloy),h.finish(a,"Scarlet silk",t.silk);const u=l5(),d=new O(new b2(.0338,i),u.material);d.name="Engraved almanac",d.position.z=.04915,e.add(d);const f=new st;f.ball(pt,[.0358,0,.0509],[.0036,.0039,.00167],12),f.ball(Js,[.0358,0,.05227],[.00213,.00241,87e-5],10);const p=f.finish(e,"Transit marker",t.alloy);let m=0,y=-1,g=!1;return(v,x)=>{v.flight<=0||v.flight<y?m=0:g&&v.unfurl>=1&&!v.reduced&&v.dt<.25&&Math.abs(v.tug)>.065&&(m+=v.dt*v.tug*.94),y=v.flight,g=v.unfurl>=1,a.rotation.z=.73-H*(m+(v.reduced?.24:3.25)*v.unfurl),p.rotation.z=ro*(v.sun-.5),u.update(v,x),t.silk.emissiveIntensity=.093+.086*v.sun+.04*v.lock+.139*v.light+x*.37}}const yn=2373976,ve=1318962,wo=4217461,zi=13872505,vn=16772546,S1=10364707,j0=15832617,xr=6501665,gi=12878144,_s=16500074,{sin:Le,cos:$0,PI:Bi,abs:qa}=Math;function G1(e,t){const s=e.map(([n,r,a])=>b(n,r,a)),i=s.map((n,r)=>{const a=s[Math.min(r+1,e.length-1)].clone().sub(s[Math.max(r-1,0)]).normalize(),c=a.clone().cross(t).normalize();return{p:n,side:c,face:c.clone().cross(a)}}),o=n=>Math.sign(n)*qa(n)**.862;return(n,r,a=0)=>{const c=Math.min(Math.floor(n),i.length-2),l=h=>i[h].p.clone().addScaledVector(i[h].face,(e[h][4]+a)*o($0(r))).addScaledVector(i[h].side,(e[h][3]+a)*o(Le(r)));return l(c).lerp(l(c+1),n-c).toArray()}}function Z1(e,t,s,i,o=14){e.skin(i,o,s,(n,r)=>t(s*r,(n-.5)*H),(n,r)=>.73+.18*Le(n*Bi)+.082*$0(r*Bi*6))}function cn(e,t,s,i,o,n,r,a){const c=(l,h,u)=>t(i+h*(o-i),n+r*l*(1-.241*qa(2*h-1)**4),u);if(e.skin(s,11,8,(l,h)=>c(2*l-1,h,.00185-.0015*Math.max(qa(2*l-1),qa(2*h-1))**5),(l,h)=>.711+.27*Le(Bi*h)*Le(Bi*l)),!!a)for(const l of[-.746,.746])for(let h=0;h<6;h++){const u=.114+.135*h;e.rod(a,c(l,u,.00142),c(l,u+.073,.00142),575e-6,4,575e-6,!0)}}function wd(e,t,s,i,o){for(let n=0;n<3;n++)e.skin(i,11,3,(r,a)=>t(s+n*.389+a*.277,o+(r-.5)*3.21,.00126*Le(a*Bi)))}function v5(e,t){for(let i=0;i<4;i++){const o=[.012,-.0155,-.041,-.064][i],n=[.0134,.0134,.0125,.011][i],r=[];for(let c=0;c<=15;c++){const l=c/15,h=-.075+l*(5.28-.136*(i-1)**2),u=.018+n+.002*$0(4*h)+.0015*(1-l),d=1+.047*Le(6*h),f=c===15?0:c===14?.68:c===13?.93:1;r.push([Ot+$0(h)*u,o+.0033*Le(h)-.0024*l+l*l*(i-1)*.0022,-.007-Le(h)*u,f*n*d*1.046,f*n])}const a=G1(r,Y);Z1(e,a,15,i===0?wo:yn,t===0?10:13),cn(e,a,i===0?vn:zi,5.1,9.85,1.56,1.21),cn(e,a,i%2?zi:vn,11.31,14.07,1.476,1.11,xr),wd(e,a,10.011,ve,1.57),e.path(i===0?j0:ve,Array.from({length:11},(c,l)=>a(4+l*.961,.294,51e-5)),91e-5,11,5),e.path(i===0?j0:wo,Array.from({length:9},(c,l)=>a(9.882,.14+l*.364,72e-5)),96e-5,10,6)}const s=G1([[.15,.035,-.006,.009,.012],[.154,.021,-.006,.016,.021],[.156,.009,-.004,.018,.027],[.16,-.006,.001,.02,.031],[.163,-.024,.005,.023,.035],[.165,-.039,.013,.024,.035],[.167,-.056,.017,.026,.034],[.171,-.071,.019,.028,.032],[.18,-.085,.025,.027,.027]],b(0,0,1));Z1(e,s,8,yn,18),cn(e,s,wo,1.1,6.62,.03,1.047,zi),cn(e,s,zi,1.04,5.29,-1.355,.657,xr)}const ka=b(.162,-.024,.023);function x5(e){const t=G1([[.171,-.033,.012,.014,.015],[.162,-.023,.023,.019,.018],[.154,-.015,.032,.021,.019],[.144,-.006,.039,.021,.018],[.133,.006,.043,.018,.017],[.126,.014,.043,.017,.016],[.119,.021,.043,.0157,.015],[.112,.026,.042,.015,.015],[.104,.029,.041,.0154,.0147],[.096,.03,.039,.014,.0135],[.091,.03,.038,.01,.011],[.087,.03,.037,.004,.005],[.086,.03,.037,0,0]],b(0,.211,1));Z1(e,t,12,yn,18),cn(e,t,zi,1.44,4.835,-.08,1.209,ve),cn(e,t,vn,6.512,10.574,.106,1.171,xr),wd(e,t,5.277,wo,.07),e.skin(j0,18,4,(s,i)=>t(4.5+.662*i,(s-.5)*H,.0021*Le(i*Bi))),e.path(ve,Array.from({length:12},(s,i)=>t(1.2+i*.872,-1.341,6e-4)),.00131,14,6)}function b5(e,t){const s=b(.021,-.952,.27).normalize(),i=b(.166,-.062,.021),o=s.clone().cross(b(0,0,1)).normalize(),n=o.clone().cross(s),r=(h,u,d)=>i.clone().addScaledVector(s,h).addScaledVector(o,d*Le(u)).addScaledVector(n,d*$0(u)).toArray(),a=[[-.016,.026,ve],[-.009,.035,ve],[-.003,.038,wo],[.003,.04,yn],[.009,.041,ve],[.013,.044,gi],[.017,.045,_s],[.02,.045,xr],[.028,.045,S1],[.034,.046,S1],[.038,.046,gi],[.04,.046,_s],[.044,.045,ve],[.05,.049,vn],[.061,.052,zi],[.066,.051,wo],[.077,.054,yn],[.084,.057,vn],[.107,.058,zi],[.114,.058,j0],[.123,.059,ve],[.136,.063,vn],[.181,.069,zi],[.372,.078,yn]];for(let h=1;h<a.length;h++){const u=a[h][2];(u===gi||u===_s?t:e).skin(u,24,1,(f,p)=>{const[m,y]=a[h-1+p],g=(f-.5)*H,v=m>.051?.00156*Le(5*g+81*m):0;return r(m+v,g,y+v)},(f,p)=>.78+.155*p+.107*Le(Bi*f))}for(let h=-9;h<=9;h++){const u=.159*h;e.rod(j0,r(.021,u,.0452),r(.028,u,.0457),69e-5,4),t.rod(gi,r(.013,u,.044),r(.017,u,.045),9e-4,4)}const c=(h,u)=>r(.071+.052*h,.719+.071*Le(Bi*h)+u,.0544+.0055*h);e.path(wo,Array.from({length:8},(h,u)=>c(u/7,0)),.0022,9,5);for(let h=0;h<6;h++)for(const u of[-.094,.094]){const d=.081+h*.141;e.rod(S1,c(d,u),c(d+.07,u),72e-5,5)}const l=(h,u,d)=>r(.026-u,.69-h/.046,.047+d);t.rod(gi,l(0,0,-.004),l(0,0,.001),.0102,20),t.rod(_s,l(0,0,.001),l(0,0,.002),.0098,20),t.rod(ve,l(0,0,.002),l(0,0,.0026),.0086,20);for(const h of[-1,1])t.rod(_s,l(.0011*h,1e-4,.0031),l(.0058*h,.003,.0031),.00155,6,.00123),t.rod(gi,l(.0013*h,-.002,.0031),l(.0037*h,-.0034,.0032),.0012,6);t.rod(_s,l(0,-.004,.0033),l(0,.0035,.0033),91e-5,5)}function w5(e,t,s){const i=new st,o=new st,n=new st;v5(i,s),b5(i,o),x5(n),i.finish(e,"Leth • line hand",t.cloth),o.finish(e,"Suit seal",t.alloy);const r=n.finish(e,"Brake thumb",t.cloth);r.geometry.translate(-ka.x,-ka.y,-ka.z),r.position.copy(ka);const a=new st;a.rod(gi,[0,0,.005],[-.039,-.011,.008],.0048,8,.0058),a.rod(_s,[-.03,-.009,.008],[-.053,-.014,.008],.0066,10,.0071),a.rod(ve,[-.049,-.014,.008],[-.055,-.015,.008],.0074,12,.00745),a.rod(14112803,[-.055,-.015,.008],[-.058,-.016,.008],.00745,12,.0069);for(let l=0;l<5;l++)a.box(ve,[-.03-l*.0039,-.008-l*.0011,.014],[.0017,.009,.0018],0,[0,0,.233]);a.disc(ve,[0,0,.0077],.0052,.002,14),a.disc(_s,[0,0,.0092],.0031,.0012,8),a.rod(gi,[0,0,.005],[-.008,.032,.005],.0047,10,.00285),a.rod(ve,[-.006,.024,.005],[-.007,.028,.005],.0041,10),a.rod(_s,[-.007,.028,.005],[-.008,.031,.005],.0046,10),a.rod(13514014,[-.008,.031,.005],[-.011,.04,.005],.0041,12,.006),a.rod(_s,[-.011,.04,.005],[-.0115,.0415,.005],.006,12),a.rod(13514014,[-.0115,.0415,.005],[-.012,.043,.005],.006,12,.0051);const c=a.finish(e,"Thumb brake",t.alloy);return c.position.set(...i0),c.position.z+=.0016,(l,h)=>{const u=L.smoothstep(l.lock,.67,.93),d=l.reduced?u:u+h*.42+.36*Math.max(-l.tug,0);r.rotation.z=.064*d,c.rotation.z=.104*d}}const{sin:lh,cos:M5}=Math,k5=e=>{const t=new ot,s=new ot,i=b();t.name="Redwing • the hand reel",s.name="Leth • starboard grip",t.add(s);const o=r5(),n=y5(s,o,e),r=w5(s,o,e);function a(c=0,l=0,h=0,u=0,d=0){s.position.set(.285+.004*l-.0025*h,-.159+.0021*lh(c*1.529)+.0043*u+.003*d,-.55+.003*M5(c*1.82)-.0034*h),s.rotation.set(.084-.031*u+.012*d,.144+.042*l,-.056+.038*l-.021*h+.006*lh(c*1.376)),s.updateMatrix(),i.set(...H1).applyMatrix4(s.matrix)}return a(),{group:t,eye:i,update(c){const l=h5(c);r(c,l),n(c,l),o.shuttle.value=(c.returning-20.66)/.16,c.reduced?a():a(c.time,c.lean,c.tug,.39*c.unfurl+.61*c.lock,l)}}},{sin:o0,PI:Oa}=Math,{smoothstep:br}=L;function z5(){const t=new Ct,s=new We(new Float32Array(774),3).setUsage(Yt),i=new We(new Float32Array(774),3).setUsage(Yt),o=[];for(let p=0;p<256;p+=2)o.push(p,p+2,p+1,p+1,p+2,p+3);t.setAttribute("position",s),t.setAttribute("color",i),t.setIndex(o);const n=new Et({vertexColors:!0,side:tt,transparent:!0});n.forceSinglePass=!0;const r=new O(t,n);r.name="The line home",r.frustumCulled=!1,r.renderOrder=50;const a=b(),c=b(),l=b(),h=new J(15885372),u=new J(16764801),d=new J(16773587);function f(p,m,y,g){const{returning:v,time:x,light:w,lean:M,reduced:k}=y.frame,C=br(v,20.32,20.66),_=br(v,20.76,21.74),A=k?0:1;l.subVectors(m,p);for(let V=0;V<=128;V++){const F=V/128,j=F*(.1+.9*F);a.copy(p).addScaledVector(l,j*(1-_));const T=o0(j*Oa);a.y-=T*(.58+.18*o0(3.6*j+x*2.1)*A+_*.3),a.x+=T*A*(M*.31+.11*o0(5.8*j-x*1.61));const S=v>0&&v<20.91?Math.exp(-(((j-1+C)*22)**2)):0,z=(V+6)%22===0?1:0,P=Math.max(.00131,a.length()*g*.74)*(1+1.6*S+.89*z);c.crossVectors(a,l).setLength(P),s.setXYZ(2*V,a.x-c.x,a.y-c.y,a.z-c.z),s.setXYZ(2*V+1,a.x+c.x,a.y+c.y,a.z+c.z);const R=z?u:h,B=1+w*(.23+.25*o0(x*3.61-j*9)),$=w*.42+5.5*S;for(let D=0;D<2;D++){const E=B*(D?1.1:.38);i.setXYZ(2*V+D,R.r*E+$*d.r,R.g*E+$*d.g,R.b*E+$*d.b)}}n.opacity=1-_,i.needsUpdate=!0,s.needsUpdate=!0}return{cord:r,update:f}}function S5(e,t){const s=new go(16768941,2.6);s.position.set(0,0,-1);const i=new go(9235711,1.6);i.position.set(1.12,.2,-1);const o=new go(16759401,1.3);o.position.set(-2,1,1);const n=new L0,r=new ko(60,1,.01,3),a=k5(e);n.add(new nc(16774623,11501159,1.62),s,i,o,a.group);const c=new ot,l=Bm(e),h=n5(e),u=z5();c.name="Kite grounds",c.visible=!1,c.add(l.group,h.group,u.cord),t.add(c);const d=b(),f=b(),p=new K;let m=!1;function y(v,x,w,M){if(c.visible=v.visible,m=!1,!c.visible)return;const k=v.frame,{lean:C,time:_,flight:A,returning:V,tug:F}=k;c.position.copy(v.origin),c.scale.setScalar(v.scale),c.quaternion.copy(v.orientation),l.update(k),l.group.position.copy(v.pos),l.group.rotation.set(-.095*F,.11*C,.053*o0(_*1.31)-.27*C),l.group.scale.setScalar((.12+.88*k.unfurl)*(k.veil??1)),h.update(k);const j=br(A,.31,1.1)*(1-br(V,21.53,22.65));if(m=j>0&&!w&&v.active,u.cord.visible=m&&V<21.74,!m)return;a.update(k);const T=x.aspect;s.intensity=1.4+k.sun*1.8,r.aspect=T,r.updateProjectionMatrix();const S=Math.min(1.32,T/(16/9)),z=Math.min(0,S-1);if(a.group.position.set(.19*(S-1)+.15*z,-.45*(1-j)+.04*z,.125*z),u.cord.visible){const P=Math.tan(x.fov*Oa/360);d.copy(a.eye).add(a.group.position),d.x*=P/Math.tan(Oa/6),d.y*=P/Math.tan(Oa/6),p.copy(v.orientation).invert().multiply(x.quaternion),d.applyQuaternion(p),l.group.updateMatrix(),f.set(0,-.52,.05).applyMatrix4(l.group.matrix),u.update(d,f,v,2*P/M)}}function g(v,x){m&&ld(v,n,r,x)}return{near:n,update:y,draw:g}}class A5{view=b();sound={pan:0,strength:0,call:0,singing:0};framed=!1;observe({worlds:t,birds:s,frame:i}){this.framed=!1;const{visitor:o}=s;if(o.rest<.15)return;const n=t.vale,r=this.view.copy(o.position).add(n.center).add(n.site.position);r.y+=.034,r.applyMatrix4(i.camera.matrixWorldInverse);const a=r.length();if(!(a>12.8))return this.framed=o.rest>.9&&a<7.25&&this.inFrame(i),this.sound.pan=L.clamp(r.x/Math.max(.03,a)*1.22,-.94,.94),this.sound.strength=o.rest*(1-L.smoothstep(a,2,12.8))*(.68+.32*L.smoothstep(-r.z,-1,1)),this.sound.call=Math.floor((o.time*23.7+Math.PI*.5)/(2*Math.PI)),this.sound.singing=o.singing,this.sound}inFrame(t){const s=this.view,i=t.camera.projectionMatrix.elements;if(s.z>=-.15)return!1;const o=Math.abs(s.x*i[0]/s.z),n=Math.abs(s.y*i[5]/s.z),r=.135*i[5]/-s.z;return r>.046&&o<.79&&n+Math.min(.36,r)<.92}}const _5=b(0,1.345,.603),C5=Md(-16),T5=Md(28);function Md(e){return Ga.clone().multiply(new K().setFromEuler(new D0(e*Math.PI/180,0,0)))}const me=b(),rs=b(),Zn=new K,hh=[.08,.67,1.26,1.85,3.02];class P5{constructor(t){this.output=t}output;active=!1;seated=0;rain=-1;phrase=0;recital=-1;elapsed=0;next=0;focus=0;release=-1;first=!1;manual=new Map;pressure=new Float32Array(8);tap=new Uint8Array(8);depth=new Float32Array(8);ring=new Float32Array(8);signal={distance:0,pan:0,playing:!1,rain:-1};get playing(){return this.active||this.seated>0}get taught(){return this.recital>=0}get age(){return this.elapsed}subject(t,s){if(t.near.id!=="ember"||t.seated||t.inside||t.eva)return;const i=s.camera,o=Math.tan(i.fov*Math.PI/360),n=Ha(i.position,t.near.center,rs).length();if(n>56||rs.y<.05)return;Zn.copy(i.quaternion).invert();const r=(a,c,l,h)=>{me.set(a,c,l),jr(me,t.near.center,me).sub(i.position).applyQuaternion(Zn);const u=-me.z*o*h;return Math.abs(me.y)<u&&Math.abs(me.x)<u*i.aspect};if(s.flags.ferry&&this.rain>14.77&&this.rain<23.56&&(E1(this.rain,rs),r(rs.x,rs.y+.74,rs.z,.76)))return"Ferry 03";if(this.rain>2&&this.rain<33&&(r(0,5.6,-7.54,.87)||r(-3.06,4.62,-5.64,.62)||r(3.06,4.62,-5.64,.62)||this.rain>10&&r(0,10.3,-5,.8)))return"The rising river";if(n<19&&r(0,.91,-.16,.82))return"Rain organ"}hear(t,s){if(t.near.id!=="ember"||t.seated||t.inside||t.eva)return;me.copy(n0).add(t.near.center).sub(s.camera.position);const i=this.signal;if(i.distance=me.length(),!(i.distance>95))return i.pan=i.distance<4?0:me.applyQuaternion(Zn.copy(s.camera.quaternion).invert()).x/i.distance,i.rain=this.rain,i.playing=this.active,i}reach(t,s){return t.near.id!=="ember"||t.seated||t.eva||t.inside||this.playing||(Ha(t.feet,t.near.center,rs),rs.z<.09||rs.lengthSq()>2.45**2||Math.abs(rs.y)>.4)?!1:(me.set(0,.93,0),jr(me,t.near.center,me).sub(s.camera.position).normalize(),s.camera.getWorldDirection(rs).dot(me)>.66)}sit(){this.hush(),this.active=!0,this.phrase=0,this.focus=0,this.elapsed=0}stand(){this.hush(),this.active=!1,this.phrase=0}hush(){(this.manual.size||this.recital>=0||this.active)&&this.output.play("glassKey",-9),this.pressure.fill(0),this.manual.clear(),this.tap.fill(0),this.release=this.recital=-1}clear(){this.stand(),this.rain=-1,this.seated=this.focus=0,this.first=!1,this.ring.fill(0),this.depth.fill(0)}press(t){this.output.play("glassKey",t),this.pressure[t]=this.tap[t]=this.ring[t]=1}lift(t){this.output.play("glassKey",-1-t),this.pressure[t]=0}down(t){if(!this.active)return;if(t==="KeyB"){this.hush(),this.recital=0,this.next=this.phrase=0;return}if(this.manual.has(t)||!/^(?:Digit|Numpad)[1-8]$/.test(t))return;this.recital>=0&&this.hush();const s=Number(t.slice(-1))-1;this.manual.set(t,s),!this.pressure[s]&&(this.press(s),!(this.rain>=0)&&(this.phrase=s===Ki[this.phrase]?this.phrase+1:+(s===Ki[0]),this.phrase===Ki.length&&(this.rain=0,this.first=!0,this.phrase=0)))}up(t){const s=this.manual.get(t);s!==void 0&&(this.manual.delete(t),Array.from(this.manual.values()).includes(s)||this.lift(s))}tick(t,s=!1){if(!this.playing&&this.rain<0){this.ring.some(Boolean)&&this.ring.fill(0);return}this.elapsed+=t,this.seated=s?Number(this.active):L.clamp(this.seated+(this.active?1:-1)*t*1.72,0,1),this.recital>=0&&(this.recital+=t,this.release>=0&&this.recital>=this.release&&(this.lift(Ki[this.next-1]),this.release=-1),this.next<Ki.length&&this.recital>=hh[this.next]&&(this.press(Ki[this.next]),this.release=hh[this.next]+(this.next===3?.76:.32),this.next++),this.recital>=3.83&&(this.recital=-1)),this.rain>=0&&(this.rain+=t,this.rain>=34&&(this.rain=-1,this.phrase=0));for(let i=0;i<8;i++){const o=this.tap[i]||this.pressure[i];this.depth[i]=s?o:L.damp(this.depth[i],o,o?42:22,t),!this.active&&!this.seated&&(this.depth[i]=0),this.ring[i]=Math.max(o,this.ring[i]*Math.exp(-2.36*t)),!this.seated&&!this.active&&(this.ring[i]=0),t>0&&(this.tap[i]=0)}if(this.first)return this.first=!1,!0}view(t,s,i,o,n){if(!this.playing)return;const r=L.smoothstep(this.seated,0,1),a=s.camera;return this.focus=s.reduced?Number(o):L.damp(this.focus,Number(o),6.5,i),Zn.copy(C5).slerp(T5,this.focus),a.quaternion.slerp(Zn,r),a.position.lerp(jr(_5,t.near.center,me),r),L.lerp(n,68,r)}}const Pe=b(),Kn=new K,Jn={keys:new Set,pressed:new Set,dx:0,dy:0,reduced:!0};class D5{constructor(t,s,i,o,n,r){this.renderer=t,this.sound=o,this.hooks=n,this.settings=i,this.organ=new P5(o),this.system=r??Tl(s),this.motion=Ol(this.system.regions,a=>this.event(a)),this.finish=I4(t)}renderer;sound;hooks;system;motion;soundFrame;fleet=new pu;kite=new Ld;rig;entries=["waking"];order=[];time=0;age=0;focus;panel;lights=!0;landing=!1;feed=!1;scope=!1;spiral=!1;photographing=!1;hull=new y4;zoom=1;blink=0;album=wc();receiver=new Wd;organ;listenUp=!1;releasingPedal=!1;echo=new X2;warbler=new A5;handset=ym();scopeIndex=0;scan=0;transit=0;note="";noteFor=0;noteAge=0;photoFor=0;locationFor=0;scanTarget="";sawHush=!1;pressedJet=!1;cameraLive=new ko(79,1,.08,1500);target=new Fi(320,168,{colorSpace:ti});exposure=1.05;shutter=0;exposureRate=1;finish;settings;total=0;dtSinceDraw=0;lastCamFrame=-1;shadows=new E4;lastQuality=-1;still;get flags(){return this.system.frame.flags}get frame(){return this.system.frame}get m(){return this.motion}get scopeTarget(){return M1[this.scopeIndex]}get screenCamera(){return this.landing?this.cameraLive:this.system.camera}get left(){return Math.ceil(20-this.frame.time%20)}setQuality(t){if(this.frame.quality===t)return;this.still?.release(),this.still=void 0,t===0&&this.finish.release();const s=this.state();s.flags={...this.flags};const i=this.system,o=this.rig?.near;this.rig=void 0;const{scope:n,scopeIndex:r,age:a,locationFor:c}=this,{scan:l,transit:h,landing:u,shutter:d,noteFor:f,photographing:p,zoom:m}=this,{active:y,band:g}=this.receiver;this.system=Tl(t),this.motion=Ol(this.system.regions,v=>this.event(v)),this.lastQuality=-1,this.reset(s,!0),this.age=a,this.locationFor=c,Object.assign(this,{scan:l,transit:h,landing:u,shutter:d,noteFor:f,photographing:p,zoom:m}),this.scope=n,this.scopeIndex=r,this.receiver.active=y,this.receiver.band=g,this.sync(0),Gp(i,o)}reset(t,s=!1){s||(this.echo.clear(),this.hull.reset()),this.album=wc(t?.album),this.hangPrint(),this.photographing=!1,this.zoom=1,this.blink=0,this.shutter=0,this.time=t?.time??0,this.age=0,this.order=(t?.order||[]).filter(i=>$r.some(o=>o===i)),this.lights=t?.lights??!0,this.landing=!1,this.feed=!1,this.lastCamFrame=-1,this.scope=!1,this.scan=0,this.transit=0,this.locationFor=5,this.noteFor=0,this.photoFor=0,this.pressedJet=!1,this.receiver.active=!1,this.receiver.band="echo",s||this.handset.clear(),s||this.organ.clear(),this.entries=t?.entries.filter(i=>Object.hasOwn(Ir,i))??["waking"],this.entries.length||(this.entries=["waking"]),this.frame.flags={...t?.flags||{}},this.system.whale.path.reset(t?.ocean),this.system.meadow.reset(),this.system.explorer.root.visible=!1,this.fleet.restore(t?.fleet,this.lights,this.entries.includes("fleet")),this.system.advance(this.time),t?this.m.load(t.motion):(this.m.reset(),this.m.view.setFromAxisAngle(b(1,0,0),.037)),O0(this.m)&&(this.receiver.band="pier"),this.kite.restore(this.m.inCorona&&(this.m.eva&&!this.m.inside||t?.kite?.lights)?t?.kite:void 0),this.m.step(0,this.frame.time,Jn,this.system.camera),s||(this.total=0),this.shadows.invalidate(),s||this.sync(0)}state(){const t={...this.flags};return Y1(t),delete t.finale,delete t.tines,delete t.returnTime,delete t.voyage,delete t.parallax,delete t.livePad,delete t.pastPad,{version:1,time:this.time,flags:t,album:this.album,ocean:this.system.whale.path.state(),fleet:this.m.landed?.id==="tide"?this.fleet.state:void 0,kite:this.m.inCorona?this.kite.state:void 0,motion:this.m.save(),entries:this.entries,lights:this.lights,order:this.order}}event(t){if(t!=="step"){if(this.sound.play(t==="obstructed"?"cancel":t),t==="land"&&this.echo.footfall(),(t==="crash"||t==="lost")&&(this.notify(t==="crash"?"Hard impact  ·  Towed to a safe berth":"Tether recalled  ·  Back aboard Moth",5),this.landing=!1,this.receiver.active=!1,this.photographing=!1,this.hull.reset()),t==="arrival"||t==="touchdown"){if(this.locationFor=6,this.landing=!1,this.m.inCorona){this.notify(this.photographing?"In the eclipse  ·  I to lower the camera":"Holding in the eclipse  ·  F to stand",6);return}O0(this.m)&&(this.receiver.band="pier"),this.notify(this.photographing?"Touchdown  ·  I to lower the camera":"Touchdown  ·  F to leave the pilot seat",5)}t==="match"&&this.notify(this.m.landed?"Already at this beacon":"Velocity matched  ·  "+Ud(this.m)),t==="launch"&&(this.locationFor=0,this.notify(this.m.auto?"Course set  ·  "+za(this.m):"Flight controls engaged")),t==="cancel"&&this.notify("Assisted flight disengaged"),t==="obstructed"&&this.notify("Descent obstructed  ·  Fly clear or press N for a berth",5),t==="impact"&&this.notify("Hull contact  ·  Drive stable")}}notify(t,s=3.1){this.note=t,this.noteFor=s,this.noteAge=0}record(t,s=!0){if(!Ir[t])return;const i=!this.entries.includes(t);i&&(this.entries.push(t),(t==="singer"||t==="toast"||t==="twins")&&(this.photoFor=6),this.hooks.save(),t==="sunletter"||t==="twins"||t==="orchard"?this.sound.play("puzzle"):!$r.some(o=>o===t)&&!["singer","dinner","visitor","toast","ferry","rain","fleet","fleetNote","redwing","kiteNote","harvest"].includes(t)&&this.sound.play("discovery")),s&&(this.noteFor=0,i&&$r.some(o=>t===o)&&this.notify("A signal from "+bi[t]+"   ·   Recorded",3),this.hooks.entry(t,i))}changeZoom(t){this.zoom=L.clamp(this.zoom*t,1,4)}get wings(){return!this.scope&&!this.m.inside&&this.frame.phase===3&&!this.transit&&qd(this.m.near,this.frame)}get eclipseSubject(){const{m:t,kite:s,frame:{camera:i}}=this;if(!t.inCorona||this.hull.enabled)return;const o=Math.tan(i.fov*Math.PI/360);Kn.copy(i.quaternion).invert();const n=r=>{Pe.sub(i.position).applyQuaternion(Kn);const a=-Pe.z*o*r;return a>0&&Math.abs(Pe.y)<a&&Math.abs(Pe.x)<a*i.aspect};if(t.eva&&!t.inside&&(Pe.copy(Y).applyQuaternion(t.rot).multiplyScalar(1.65).add(t.pos),n(.37)))return"Moth 07";if(s.visible&&s.frame.unfurl>.5){if(Pe.copy(s.pos).multiplyScalar(s.scale).applyQuaternion(s.orientation).add(s.origin),n(1)&&(!s.free||this.zoom>=1.9||s.frame.returning<2.6))return"Redwing";if(s.free&&s.frame.returning>=2.6)return"The night parade"}if(Pe.copy(ie),n(1))return"The eclipse"}subject(){if(this.handset.perched)return"Silver shrimp";const t=this.eclipseSubject;if(t)return t;if(this.system.school.framed)return"Paper fleet";if(this.hull.enabled)return"Moth 07";if(this.wings)return"Night orchard";if(this.warbler.framed)return"Reed warbler";if(this.system.meadow.encounter.aimed)return"Bell meadow";if(this.system.quay.sight.aimed&&this.flags.emberLog)return"Quay Three";const s=this.organ.subject(this.m,this.frame);return s||(bm(this.frame,this.system.worlds.relay)?"Tea for two":this.system.whale.path.photograph?"Lantern whale":this.spiral?"The far spiral":this.scope?this.scopeTarget.id==="silent"?"The unwritten sky":this.scopeTarget.label:(this.m.seated||this.m.eva)&&this.m.altitude>120?"Deep space":bi[this.m.near.id])}hangPrint(){const t=this.album.negatives.find(s=>s.id===this.album.chosen);this.system.ship.hang(t&&{id:t.id,subject:t.subject,pixels:Od(t.id)})}photograph(){if(this.blink>0)return;const t=this.album.negatives;if(t.length>=Nd){this.notify("Plate case full   ·   J to recycle a photograph");return}const s=this.subject(),i=Qd(this.m.inCorona?"ember":this.m.near.id,this.frame.phase,this.time,s);try{this.hooks.shutter(),this.draw();const o=Xd(this.renderer.domElement,i);t.push(i),this.blink=.33,this.sound.play("click"),this.notify(s+"   /   Plate "+String(t.length).padStart(2,"0"),1.8),s==="Night orchard"&&!this.flags.orchard?(this.flags.orchard=1,this.record("orchard")):s==="Reed warbler"&&!this.entries.includes("warbler")?(this.record("warbler",!1),this.notify("The little witness   ·   J opens the plate case",3.1)):s==="The far spiral"&&!this.entries.includes("spiral")?(this.record("spiral",!1),this.notify("A light in the window   ·   J to read",3.1)):this.hooks.save(),o.catch(()=>{t===this.album.negatives&&this.notify("Plate kept in memory. This browser blocked photo storage.",6)})}catch{this.notify("Unable to expose a plate in this browser.",5)}}interact(){const t=this.m;if(this.shutter)return;if(this.organ.playing){this.releasingPedal=this.listenUp,this.organ.stand(),this.hooks.save();return}if(this.photographing){this.photograph();return}if(this.kite.active){if(this.kite.charged&&!this.kite.free&&this.frame.phase===3&&!this.transit)this.kite.release(),this.noteFor=0,this.record("redwing",!1);else if(this.kite.charged&&!this.kite.free){this.notify("The silk is warm   ·   G to wait for Hush");return}else this.kite.stow(this.system.worlds.ember.center),this.notify("Reel stowed   ·   Free drift");this.hooks.save();return}if(this.kite.ready&&!this.receiver.active&&!this.focus){this.kite.cast(t),this.handset.clear(),this.locationFor=this.noteFor=0,this.notify("Redwing   ·   Keep the sun in her eye at Crown",4.6),this.hooks.save();return}if(this.focus?.id==="solarPlate"){if(this.flags.sunletter){this.record("sunletter");return}if(this.frame.phase!==3||this.transit){this.notify("The watches agree. Expose the plate in Hush.");return}const n=(69.45-this.frame.time%80+80)%80;this.shutter=3.3,this.exposureRate=n/1.85,this.receiver.active=!1,this.handset.clear(),this.sound.play("scan"),this.notify("Sundial   /   Shutter open",1.45);return}if(this.scope){this.scope=!1,this.scan=0,this.noteFor=0,this.sound.play("click");return}if(t.seated){t.canUnseat||t.landed?(t.stand(),this.landing=!1,this.sound.play("click"),this.noteFor=0,t.eva&&(this.receiver.band="sky",this.notify("Holding station   ·   Open the hatch to drift outside",4)),this.hooks.save()):this.notify(t.auto?"Auto flight engaged   ·   N to take control":t.altitude<140?"Land, or climb above 140 m for a spacewalk":"Press X to match velocity in open space");return}const s=this.system.whale.path;if(s.offer){this.receiver.active=!1,s.response=0,this.sound.play("humBack"),this.flags.singer?this.hooks.save():(this.flags.singer=1,this.record("singer",!1)),this.notify("A familiar tune   ·   J to read",4.2);return}if(!this.transit&&this.organ.reach(t,this.frame)){this.receiver.active=!1,this.handset.clear(),this.noteFor=0,this.organ.sit(),this.sound.play("click");return}const i=this.receiver.sample(this.system,t);if(i?.mode==="sky"&&i.tuned){this.flags.reply||(this.flags.reply=1,this.record("reply",!1)),this.flags.returnTime=0,this.sound.play("scan"),this.notify("Meridian   /   Call sign transmitted",1.78);return}if(i?.mode==="choir"&&i.tuned){this.sound.play("paper"),this.record("willow");return}const o=Xl(this.system,t);if(i?.mode==="echo"&&i.tuned&&!Yd(o?.id)){const n=Hd[t.near.id];this.flags[n]=1,this.sound.play("tape",Xo.indexOf(t.near.id)),this.record(n);return}if(i&&!o){i.mode==="sky"?i.blocked?this.notify("Shadowed by "+i.blocked+(i.blocked==="Moth"?"   ·   Drift clear of the hull":"   ·   Try a different orbit")):i.alignment<.99?this.notify("Follow the needle to the unwritten sky"):this.notify("The channel opens in Hush   ·   G to wait"):i.mode==="moth"?this.notify(i.distance<4?"Moth   ·   Rear hatch":"Moth   ·   "+Math.round(i.distance)+" m"):i.mode==="rain"?this.notify(i.distance<4?"The last rain organ  ·  Face the keys":"The dry lock   ·   "+Math.round(i.distance)+" m"):i.mode==="pier"?this.notify(i.distance<6?"Landing beacon   ·   On the pier":"Landing beacon   ·   "+Math.round(i.distance)+" m"):t.near.id==="tide"&&!t.wet?this.notify("Submerged signal   ·   C to dive"):i.alignment<.8?this.notify("Turn toward the carrier"):this.notify("Too faint. Move closer or wait for Hush.");return}if(o){switch(o.id){case"ferry":{if(this.flags.voyage!==void 0)return;this.flags.emberLog?this.frame.phase!==2||this.transit?(this.sound.play("click"),this.notify("Quay Three   ·   Evening service at Ember",4.1)):(this.receiver.active=!1,this.noteFor=0,this.flags.voyage=0):(this.sound.play("click"),this.notify("The glass is dark. A wire runs to the recorder.",4.1));break}case"tea":{const n=wm(this.flags);n&&(this.receiver.active=!1,this.noteFor=0,this.sound.play(n),n==="lift"&&this.frame.phase!==3&&this.notify("I’ll wait until the station falls quiet.",3.8));break}case"dinner":{s.ring()?(this.receiver.active=!1,this.record("dinner",!1),this.notify("The dinner bell   ·   Listen to the east",3.7)):s.call<15?this.notify("Something is stirring beyond the glass"):s.close?this.notify("Look for the lights on her cheek"):this.notify("The last note is still ringing");break}case"hatch":if(t.hatch&&c0(t)){this.notify("Clear the gangway to seal the hatch");return}this.noteFor=0,t.hatch=!t.hatch,this.sound.play("hatch");break;case"seat":{const n=t.hatch;t.sit(),n&&(t.hatch=!1,this.sound.play("hatch")),this.sound.play("click"),this.notify(t.power?"Flight deck ready":"R  ·  Start Moth’s systems");break}case"telescope":this.receiver.active=!1,this.scope=!0,this.scopeIndex=0,this.sound.play("light"),this.record("telescope",!1),this.notify("Meridian refractor  ·  Plate copied to journal");break;default:{const n=Gd(o.id,this.flags,this.frame.phase),r=Zd.findIndex(a=>a===n.entry);r>=0?this.sound.play("witness",r):n.sound&&this.sound.play(n.sound,n.sound==="tape"?Xo.indexOf(t.near.id):o.id==="tideEar"||o.id==="hydrophone"?this.flags.band??0:n.pitch),n.notice&&this.notify(n.notice),n.entry==="crank"?(this.flags.tines=0,this.record("crank",!1),this.notify("A third band on Reed   ·   J to read the note under the lid",5)):n.entry&&this.record(n.entry),n.array&&(this.receiver.active=!1,this.handset.clear(),this.hooks.array())}}this.hooks.save()}}command(t){if(this.shutter)return;const s=this.m;if(t==="KeyF")return this.interact();if(this.organ.playing){this.organ.down(t);return}if(t==="KeyI"){this.photographing=!this.photographing,this.hull.reset(),this.receiver.active=!1,(!this.photographing||!this.handset.perched)&&this.handset.clear(),this.landing=!1,this.zoom=1,this.scan=0,this.noteFor=0,this.sound.play("click");return}if(t==="KeyG"&&(!s.seated||s.landed||s.inCorona)&&!this.transit&&!(this.kite.active&&this.kite.free)){this.transit=20-this.frame.time%20+.04,!s.seated&&!this.scope&&!this.receiver.active&&!this.photographing&&!this.kite.active&&this.handset.wind(),this.sound.play("windWatch",this.transit/20),this.notify("Listening to the star…",1.6);return}if(this.photographing&&s.seated&&t==="KeyV"){this.hull.enabled=!this.hull.enabled,this.zoom=1,this.noteFor=0,this.sound.play("click");return}if(this.photographing&&(s.seated&&["KeyN","KeyT","KeyB","KeyL","KeyR"].includes(t)||!s.seated&&!s.inside&&t==="KeyB"||this.scope&&["KeyT","KeyA","KeyD"].includes(t))&&(this.photographing=!1,this.hull.reset(),this.zoom=1,this.noteFor=0),this.photographing){(t==="Equal"||t==="NumpadAdd")&&this.changeZoom(1.25),(t==="Minus"||t==="NumpadSubtract")&&this.changeZoom(.8);return}if(this.kite.active){t==="KeyB"&&(this.kite.stow(this.system.worlds.ember.center),this.notify("Reel stowed   ·   Free drift"),this.hooks.save());return}if(this.scope){(t==="KeyT"||t==="KeyA"||t==="KeyD")&&(this.scopeIndex=(this.scopeIndex+(t==="KeyA"?M1.length-1:1))%M1.length,this.scan=0,this.noteFor=0,this.sound.play("click")),t==="KeyB"&&this.beginScan();return}if(!s.seated){if(t==="KeyB"&&!s.inside&&(this.receiver.active=!this.receiver.active,this.sound.play("click"),this.noteFor=0,this.receiver.active)){const i=!this.entries.includes("reed");i&&this.record("reed",!1),i&&s.near.id==="vale"&&this.flags.crank&&!O0(s)&&(this.receiver.band="choir"),this.receiver.sample(this.system,s),this.notify(i&&this.receiver.band==="echo"?"Reed   ·   Follow the needle toward a recording   ·   J for notes":this.receiver.label,i?5:2.2)}t==="KeyT"&&this.receiver.active&&(this.receiver.flip(s.near.id==="vale"&&!!this.flags.crank,s.eva,O0(s),s.near.id==="ember"),this.receiver.sample(this.system,s),this.sound.play("click"),this.notify(this.receiver.label,2.2));return}if(t==="KeyR"){if(!s.landed&&s.power){this.notify("Drive interlock  ·  Vessel in flight");return}s.power=!s.power,this.sound.play("power",Number(s.power)),s.power||(this.landing=!1),this.notify(s.power?"Moth online   ·   "+za(s)+" selected":"Drive offline")}if(t==="KeyL"&&(this.lights=!this.lights,this.fleet.shade(this.lights),this.sound.play("light")),!s.power&&["KeyT","KeyN","KeyV","KeyB","Space"].includes(t)){this.notify("R  ·  Start Moth’s systems");return}t==="KeyT"&&(this.selectTarget(Xo[(Xo.indexOf(s.target.id)+1)%Xo.length]),this.sound.play("click")),t==="KeyB"&&this.beginScan(),t==="KeyV"&&(this.landing=!this.landing,this.sound.play("click")),t==="KeyN"&&(s.navigate(),this.landing=!1)}berthedAt(t){return this.m.landed?.id===t&&Bs(this.m.landed,Pe).distanceTo(this.m.pos)<.8}selectTarget(t,s=!1,i=!1){const o=this.m;(o.target.id!==t||i!==!!o.corona)&&(this.scan=0,o.auto&&o.navigate(),o.target=this.system.worlds[t],o.corona=t==="ember"&&i);const n=za(o);o.auto?this.notify("Flying to "+n):s&&this.settings.hints?this.notify(n+" selected  ·  N to fly there",4.5):this.notify("Beacon  ·  "+n)}beginScan(){if(this.m.corona&&!this.scope){this.record("kiteNote");return}this.scanTarget=(this.scope?this.scopeTarget:this.m.target).id,this.sawHush=this.frame.phase===3,this.scan=.001,this.sound.play("scan")}rescue(){this.organ.clear(),this.listenUp=this.releasingPedal=!1,this.kite.stow(this.system.worlds.ember.center),this.receiver.active=!1,this.photographing=!1,this.hull.reset(),this.blink=0,this.scan=this.transit=this.shutter=0,this.scope=this.landing=!1,this.m.rescue(),this.m.view.copy(this.m.rot),this.m.step(0,this.frame.time,Jn,this.system.camera),this.notify("Safety line  ·  Back aboard Moth"),this.sync(0)}wait(){const t=20-this.frame.time%20+.04;this.transit=0,this.time+=t,this.system.advance(this.time),this.m.step(0,this.frame.time,Jn,this.system.camera),this.sync(0),this.sound.play("light"),this.hooks.save()}update(t,s){const i=this.m;if(this.releasingPedal)if(!s.keys.has("Space")||s.pressed.has("Space"))this.releasingPedal=!1;else{const m=new Set(s.keys);m.delete("Space"),s={...s,keys:m}}if(this.organ.playing&&(i.near.id!=="ember"||i.inside||i.seated||i.eva)&&this.organ.clear(),this.listenUp=this.organ.active&&s.keys.has("Space"),this.organ.tick(t,this.settings.reduced)&&!this.flags.rain&&(this.flags.rain=1,this.record("rain",!1)),this.organ.rain>=28&&this.organ.rain-t<28&&!this.photographing&&this.notify("A tune for dry weather   ·   J to read",4),this.flags.returnTime!==void 0){const m=this.flags.returnTime;this.flags.returnTime+=t,m<2.12&&this.flags.returnTime>=2.12&&(this.sound.play("puzzle"),this.notify("Return signal   ·   J to read",4.4)),this.flags.returnTime>5.5&&delete this.flags.returnTime}this.age+=t,this.total+=t,this.blink=Math.max(0,this.blink-t),this.noteFor-=t,this.photoFor=this.photographing?0:Math.max(0,this.photoFor-t),this.noteAge+=t,this.locationFor-=t,this.scan>0&&(this.sawHush||=this.frame.phase===3,this.scan+=t*.58,this.scan>=1&&(this.scan=0,this.scanTarget==="silent"&&!this.sawHush?(this.notify("No light recorded. Try a long exposure in Hush.",5),this.sound.play("radio")):(this.record("scan"+this.scanTarget,!1),this.notify(Ir["scan"+this.scanTarget].key+"   ·   J to read",5))));const o=this.shutter>0,n=Math.max(1,Math.ceil(t*60)),r=t/n,a=s.pressed;let c=s.dx/n,l=s.dy/n,h=(s.lookX??0)/n,u=(s.lookY??0)/n;const d=(Number(s.keys.has("ArrowRight"))-Number(s.keys.has("ArrowLeft")))*r*1.71,f=(Number(s.keys.has("ArrowDown"))-Number(s.keys.has("ArrowUp")))*r*1.42;i.seated&&s.keys.has("Look")?(h+=d,u+=f):(c+=d,l+=f),this.hull.enabled&&(this.hull.orbit((c+h)*n,(l+u)*n,i),c=l=h=u=0);const p={...s,dx:c,dy:l,lookX:h,lookY:u};this.kite.active&&(i.velocity.setScalar(0),this.kite.input(s,t,this.photographing));for(let m=0;m<n;m++){i.seated&&(!i.landed&&!i.inCorona||i.auto||s.keys.has("Space")||a.has("Space"))&&(this.transit=0);const y=this.transit?Math.min(this.transit,r*(this.settings.reduced?90:13.5)):0;if(y&&(this.transit-=y,this.transit<1e-4&&(this.transit=0)),o){const v=Math.max(0,Math.min(r,this.shutter-1.45));this.time+=v*this.exposureRate+(r-v),this.shutter=Math.max(0,this.shutter-r),i.velocity.setScalar(0)}else this.time+=y||r;this.system.advance(this.time),y&&!this.transit&&this.notify("Aster   /   "+Kd[this.frame.phase],1.8),p.pressed=m===0?a:Jn.pressed;const g=this.system.whale.path;(i.near.id==="tide"||g.call>=0)&&g.advance(r),this.m.step(r,this.frame.time,this.scope||o||this.kite.active||this.organ.playing?Jn:p,this.system.camera)}this.note.startsWith("Velocity matched")&&!i.holdState&&(this.noteFor=0),this.pressedJet=!this.scope&&!i.zero&&!i.wet&&!i.inside&&s.keys.has("Space")&&i.jet>0&&i.jet<.99,this.sync(t,s.keys.has("KeyG")),i.inCorona&&!this.entries.includes("kiteNote")&&this.record("kiteNote",!1),i.eva&&i.zero&&!i.inside&&!this.entries.includes("drift")&&(this.record("drift",!1),this.notify(i.inCorona?"The kite in the seam   ·   J to read":"Free drift   ·   B to listen   ·   X to stop",5)),o&&!this.shutter&&(this.flags.sunletter=1,this.record("sunletter"))}sync(t,s=!1){const{camera:i,frame:o}=this.system,n=this.m;this.hull.enabled&&(Kn.copy(i.quaternion),this.hull.aim(n,i,o.time,this.zoom)||(i.quaternion.copy(Kn),this.hull.reset(),this.zoom=1,this.notify("Hull camera folded  ·  Obstruction",2)));let r=(this.scope?this.scopeTarget.fov:this.hull.enabled?51:this.kite.fov??this.settings.fov)/(this.photographing?this.zoom:1);if(o.scope=this.scope,this.scope){const j=this.system.worlds.vale;i.position.copy(j.center).addScaledVector(Y,j.radius+24);const{id:T}=this.scopeTarget;T==="aster"?i.lookAt(ie):T==="silent"?i.lookAt(Pe.copy(i.position).add(Mr)):T==="relay"?i.lookAt(Pe.set(0,-18,-26).add(this.system.worlds.relay.center).add(this.system.worlds.relay.site.position)):i.lookAt(this.system.worlds[T].center)}r=this.organ.view(n,o,t,this.listenUp,r)??r;const a=innerWidth/innerHeight;(i.fov!==r||i.aspect!==a)&&(i.aspect=a,i.fov=r,i.updateProjectionMatrix()),this.feed=n.seated&&!this.hull.enabled&&n.power&&!n.landed&&n.altitude<30&&n.vel.dot(Pe.copy(Y).applyQuaternion(n.rot))<-.05,(this.landing||this.feed)&&n.seated&&n.power?(this.cameraLive.position.copy(n.pos).addScaledVector(Pe.copy(Y).applyQuaternion(n.rot),.32),this.cameraLive.quaternion.copy(n.rot).multiply(Kn.setFromAxisAngle(Pe.set(1,0,0),-Math.PI/2)),this.cameraLive.aspect=this.landing?a:320/168,this.cameraLive.updateProjectionMatrix()):this.landing=!1,o.reduced=this.settings.reduced,o.elapsed=this.total;const{kite:c}=this,l=c.charged,h=c.frame.returning;c.update(t,o,n,this.system.worlds.ember.center,!!this.transit),c.visible&&(this.rig??=S5(o.quality,this.system.scene),c.charged&&!l&&(this.notify("The silk is warm   ·   Let go at Hush",5),this.hooks.save()),h<23.6&&c.frame.returning>=23.6&&!this.photographing&&this.notify("The night parade   ·   J to read",5)),this.rig?.update(c,i,this.photographing,this.renderer.domElement.height);const u=!n.eva&&!n.inside&&!n.seated&&n.near.id==="solar",d=u?Sm(n.near,i):0;u?o.flags.parallax=d:delete o.flags.parallax;const f=this.receiver.sample(this.system,n);o.flags.tines!==void 0&&(o.flags.tines+=t)>6&&delete o.flags.tines;const p=this.flags.livePad,m=this.flags.pastPad;this.system.explorer.update(n,o,this.handset.inspecting?"watch":this.receiver.active?"radio":this.photographing?"camera":c.active?"kite":"walk",t,this.organ.playing)&&(this.sound.play("step"),this.echo.footfall());const g=this.echo.image.foot,v=this.echo.update(n,o,t);if(this.echo.image.foot>g&&this.echo.image.gain>.05&&this.sound.play("echoStep",this.echo.pan(n)),this.system.trace(this.echo.image,o),v?(this.record("twins",!1),this.notify("The scales agree   ·   Look inside the balance",4.1)):t&&(this.flags.livePad&&this.flags.livePad!==p&&this.sound.play("balance",this.flags.livePad),this.flags.pastPad&&this.flags.pastPad!==m&&this.sound.play("balance",this.flags.pastPad+2)),this.flags.cup!==void 0){const j=Mm(this.flags,t,o.phase===3&&!this.transit,xm(o,this.system.worlds.relay));j==="clink"?this.flags.toast||(this.flags.toast=1,this.record("toast",!1)):j==="entry"?this.notify("Tea for two   ·   J to read",4.3):j&&(j==="blue"&&(this.noteFor=0),this.sound.play(j))}this.flags.voyage!==void 0&&(this.flags.voyage+=t,this.flags.voyage>=32&&delete this.flags.voyage),this.system.basin.update(o,this.organ);const x=this.system.update(n,t,this.lights,this.scan,this.feed?this.target.texture:null,this.feed||this.landing?this.cameraLive:void 0),w=this.fleet.update(n,o,t,!!this.transit);this.system.school.update(n,o,w,this.fleet.muster),w&&(this.fleet.firstReply&&this.record("fleet",!1),w.reply>=17&&w.reply-t<17&&this.notify("The sky they carried   ·   J to read",4.2),this.fleet.muster>3.6&&w.reply<0&&!this.entries.includes("fleetNote")&&(this.record("fleetNote",!1),this.photographing||this.notify("A drawing in the tide tables   ·   J to read",4.4))),this.spiral=!x.wet&&!this.transit&&(this.scope?this.scopeTarget.id==="aster":this.photographing)&&Jd(this.system);const M=this.system.quay.sight,k=this.system.meadow.encounter;k.pass&&!this.entries.includes("harvest")&&(this.record("harvest",!1),this.photographing||this.notify("Before the bells   ·   J to read",4.5));const C=this.flags.voyage;C>=12&&C<=23.5&&M.aimed&&!this.flags.ferry&&(this.flags.ferry=1,this.record("ferry",!1)),C>=26.57&&C-t<26.57&&M.proximity>.36&&this.flags.ferry&&this.notify("The fare home   ·   J to read",4);const _=this.photographing&&this.handset.perched,A=!n.seated&&!this.organ.playing&&!this.scope&&(!this.photographing||_)&&!this.shutter&&!this.receiver.active&&!c.active,V=this.handset.update(o,f,x.wet,n.velocity.length(),A?!!this.transit||s||_:void 0,(s||_)&&!n.inside&&n.near.id==="tide",_?this.zoom:0);if(V>=0&&(this.sound.play("glassTap",V),V===1&&!this.entries.includes("visitor")&&(this.record("visitor",!1),this.notify("A pair of taps   ·   J to read",3.4))),this.focus=this.scope||this.shutter||c.active?void 0:this.system.whale.path.offer?{id:"singer",label:"Hum along",pos:this.system.whale.path.eye.toArray()}:d>=.999?{id:"solarPlate",label:this.flags.sunletter?"Inspect the photograph":"Expose the plate",pos:[3.7,5.7,-2]}:Xl(this.system,n),this.focus?.id==="tea"){const j=md(this.flags);this.focus=j?{...this.focus,label:j}:void 0}this.focus?.id==="dinner"&&o.call!==void 0&&o.call>=0&&(this.focus={...this.focus,label:"Listen to the water"}),this.focus?.id==="ferry"&&C!==void 0&&(this.focus=void 0),this.organ.playing?this.focus=void 0:!this.transit&&this.organ.reach(n,o)&&(this.focus={id:"rainOrgan",label:"Play the rain organ",pos:[0,0,0]}),this.panel=this.photographing||this.landing?void 0:x4(this.system,n),this.soundFrame={...o,knock:this.spiral?e2(o.time):0,id:n.near.id,altitude:x.alt,interior:x.room,wood:x.wood,cabin:n.inside,seated:n.seated,power:n.power,wet:x.wet,zero:n.zero,thrust:n.thrust,speed:n.speed,jetting:this.pressedJet,paused:!1,sources:x.sources,whale:x.singer,fleet:w,redwing:c.voice,harvest:k.sound,warbler:this.warbler.observe(this.system),thunder:x.thunder,quay:M.proximity,quayPan:M.pan,rain:this.organ.hear(n,o),choir:!this.scope&&!n.inside&&!n.seated&&n.near.id==="vale"?t2(n.near,o):void 0,reception:f};const F=u?.83:this.scope?this.scopeTarget.id==="aster"?.55:.89:x.wet?1.26:x.room?1.19:n.inside?1.08:1;this.exposure=t?L.damp(this.exposure,F,2.1,t):F,this.dtSinceDraw+=t}configure(){const t=this.frame.quality,{lights:s}=this.system,i=this.renderer;if(t!==this.lastQuality){const o=t===0?s2(i.getContext()):void 0;this.system.probes(t,!!o?.software),o?.software&&/^ANGLE.*(llvmpipe|SwiftShader)/i.test(o.name)&&(this.still=q4(i,this)),i.shadowMap.type=t===0?w2:M2;const n=[640,1536,2048][t];s.sun.shadow.map&&(s.sun.shadow.map.dispose(),s.sun.shadow.map=null),s.sun.shadow.mapSize.setScalar(n),this.lastQuality=t,this.shadows.invalidate()}}warm(){this.configure();const{scene:t,camera:s,frame:i}=this.system;return this.finish.warm(t,s,i.quality)}morning(t){const s=this.album.negatives.find(i=>i.id===this.album.chosen);return this.hooks.daybreak(this.frame.quality,t,this.finish,s)}draw(){const{scene:t,camera:s,frame:i,lights:o}=this.system,n=!(this.landing||this.feed);this.system.casters.enabled!==n&&this.shadows.invalidate(),this.system.casters.enabled=n;const r=i.quality,a=this.renderer;this.system.quay.draw(a),this.system.meadow.draw(a),this.configure();const c=o.aboard&&this.system.ship.forward&&n&&!this.photographing;this.shadows.prepare(a,o.sun,i,this.m,!!c,this.dtSinceDraw),this.dtSinceDraw=0;const l=this.settings.reduced?0:this.m.wet?1:this.m.near.id==="ember"&&this.soundFrame.altitude<9?.58:0,h=this.system.worlds.ember.terrain?.glass;if(this.landing){h?.(a,t,this.cameraLive),this.system.basin.draw(a,t,this.cameraLive),a.render(t,this.cameraLive);return}const u=a.shadowMap.autoUpdate;this.feed&&(this.lastCamFrame<0||this.total-this.lastCamFrame>.15)&&(this.lastCamFrame=this.total,a.setRenderTarget(this.target),a.render(t,this.cameraLive),a.setRenderTarget(null),a.shadowMap.autoUpdate=!1),h?.(a,t,s),this.system.basin.draw(a,t,s),this.finish.draw(t,s,r,i.time,l,this.exposure,o.sun,this.m.near,this.m.wet&&!this.m.inside,!!i.reduced,this.scope,this.scope||this.m.wet&&!this.m.inside?void 0:this.system.ship.group,i.discharge?.intensity,i.elapsed,this.still?.draw),a.shadowMap.autoUpdate=u;const d=r?this.finish.foreground:void 0;this.handset.draw(a,d),this.rig?.draw(a,d)}}export{D5 as Session,I5 as prepareSystem,E5 as survey};
