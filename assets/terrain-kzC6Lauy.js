import{v as S,d as dn,Z as mn,Y as ve,t as ne,R as Y,r as Ce,c as Mt,a as re,s as N,z as bo,p as Io,n as xe,w as pn,b as po,e as Tt,f as gn,o as vn,i as wn,g as xn}from"./game-CQ72z2-5.js";import{q as Oe,B as we,z as Fe,a as ze,I as kt,h as Rt,J as ot,K as Dt,p as yo,v as Ae,w as Ge,C as E,Q as ke,x as bn,f as Te,N as It,D as Ke,L as st,O as gt,V as Vt,c as jt,n as eo,X as yn,S as vt,s as to,U as Lo,d as Uo,r as Mo,Y as Go,G as nt,M as _t,Z as Eo,e as At,y as zo,_ as Wo,R as Mn,$ as zn,b as Sn,a0 as kn,a1 as Cn,a2 as _n,a3 as An,a4 as Rn,u as Pn,a5 as qn,a6 as Vn,l as Fn}from"./three-C5pLxRI_.js";function Us(a){for(;;){const s=a.next();if(s.done)return s.value}}async function Gs(a,s){let o=performance.now();for(;;){const t=a.next();if(t.done)return t.value;t.value&&s(t.value),(performance.now()-o>12||t.value)&&(await new Promise(requestAnimationFrame),o=performance.now())}}function Tn(a,s){const o=a.geometry,t=a.instanceMatrix.count,e=o.attributes.position.count,n=new Oe;for(const[f,h]of Object.entries(o.attributes)){const m=new Float32Array(t*h.array.length);for(let v=0;v<t;v++)m.set(h.array,v*h.array.length);n.setAttribute(f,new we(m,h.itemSize))}const r=o.index.array,l=r.length,i=e*t<65535?Uint16Array:Uint32Array,u=new we(new i(t*l),1).setUsage(Fe);n.setIndex(u);const g=new Float32Array(t*e*16),c=new Float32Array(t*e*3);let d=0;for(const f of s){const h=f.colors.length/3;f.indices=new i(h*l);for(let m=0;m<h;m++){const v=f.matrices.subarray(16*m,16*m+16),p=f.colors.subarray(3*m,3*m+3);for(let w=0;w<l;w++)f.indices[m*l+w]=d+r[w];for(let w=0;w<e;w++,d++)g.set(v,d*16),c.set(p,d*3)}}return n.setAttribute("instanceMatrix",new we(g,16)),n.setAttribute("instanceColor",new we(c,3)),a.geometry=n,n.addEventListener("dispose",()=>o.dispose()),{index:u,stride:l}}const jn=1/Math.tan(34*Math.PI/180);function Pt(a){return Math.min(1,jn/a.projectionMatrix.elements[5])}function Zt(a,s,o,t){const e=a.lengthSq();if(e<=t*t)return!1;const n=Math.sqrt(e),r=a.dot(s)/n;if(r+o>=t*t/n)return!1;const l=Math.max(0,s.lengthSq()-r*r),i=(n-r)*t-o*n;return i>0&&i*i>l*(e-t*t)}function no(a,s,o){let t=s*a.itemSize,e=o*a.itemSize;if(!(t>=e)){for(const n of a.updateRanges)t=Math.min(t,n.start),e=Math.max(e,n.start+n.count);a.clearUpdateRanges(),a.addUpdateRange(t,e-t),a.needsUpdate=!0}}function Ut(a,s){const{mesh:o,packed:t}=a;t?(o.count=1,o.geometry.setDrawRange(0,s*t.stride)):o.count=s}class Bn{constructor(s=0){this.radius=s}radius;batches=[];frame=new ze;clip=new ze;frustum=new kt;nadirView=new kt;sunView=new kt;origin=S();light=S();destination=S();otherEye=S();unit=S(1,1,1);main;nadir;shadow;localEye=S();localCell=S();register(s,o=4,t=1/0,{originY:e=0,sway:n=.67,inner:r=0,foliage:l=!1}={}){if(!s.instanceColor||s.count<60)return;const i=new Map,u=S(),g=new ze,c=new Rt,d=s.instanceMatrix,f=s.instanceColor;s.geometry.computeBoundingSphere();for(let v=0;v<s.count;v++){s.getMatrixAt(v,g),u.setFromMatrixPosition(g);const p=Math.floor(u.x/o)+1024*Math.floor(u.z/o)+1048576*Math.floor(u.y/o);let w=i.get(p);w||i.set(p,w=new Dn),c.copy(s.geometry.boundingSphere).applyMatrix4(g),c.center.y+=e,w.bound.union(c),w.members.push(v)}const h=[...i.values()];for(const v of h)v.bound.radius+=n,v.matrices=new Float32Array(16*v.members.length),v.colors=new Float32Array(3*v.members.length),v.members.forEach((p,w)=>{v.matrices.set(d.array.subarray(16*p,16*p+16),w*16),v.colors.set(f.array.subarray(p*3,p*3+3),w*3)}),v.members.length=0;s.computeBoundingSphere(),d.setUsage(Fe),f.setUsage(Fe);const m={mesh:s,cells:h,reach:t,shown:s.count,below:s.count,lit:s.count,inner:r};this.batches.push(m),s.onBeforeShadow=(v,p,w,x)=>{Ut(m,this.shadow&&x===this.shadow?m.lit:d.count)},s.onBeforeRender=(v,p,w)=>{l&&v&&m.swift===void 0&&(m.swift=/SwiftShader/i.test(dn(v.getContext()).name)),Ut(m,w===this.main?m.shown:w===this.nadir?m.below:d.count)},s.onAfterRender=s.onAfterShadow=()=>{Ut(m,m.shown)}}update(s,o,t,e){if(this.batches.length){if(this.main=o,this.frame.compose(s,o.quaternion,this.unit).invert(),this.clip.multiplyMatrices(o.projectionMatrix,this.frame),this.frustum.setFromProjectionMatrix(this.clip),this.localEye.copy(s).y+=this.radius,this.origin.subVectors(o.position,s),this.nadir=e,this.shadow=t?.shadow.camera,e&&(this.otherEye.subVectors(e.position,this.origin),this.frame.compose(this.otherEye,e.quaternion,this.unit).invert(),this.nadirView.setFromProjectionMatrix(this.clip.multiplyMatrices(e.projectionMatrix,this.frame)),this.otherEye.y+=this.radius),t){this.light.subVectors(t.position,this.origin),this.destination.subVectors(t.target.position,this.origin);const n=t.shadow.camera;this.frame.identity().lookAt(this.light,this.destination,n.up).setPosition(this.light).invert(),this.sunView.setFromProjectionMatrix(this.clip.multiplyMatrices(n.projectionMatrix,this.frame))}for(const n of this.batches){const{mesh:r,cells:l,reach:i,inner:u}=n;if(!r.visible||r.parent&&!r.parent.visible)continue;let g=!1;if(n.swift&&!n.packed){n.packed=Tn(r,l);for(const y of l)y.slot=-1;g=!0}let c=0,d=0;for(const y of l){const b=i+y.bound.radius;let M=y.bound.center.distanceToSquared(s)<b*b&&this.frustum.intersectsSphere(y.bound);M&&this.radius&&u&&(this.localCell.copy(y.bound.center).y+=this.radius,M=!Zt(this.localEye,this.localCell,y.bound.radius,u));let C=3;M?(c+=y.colors.length/3,C=0):e&&this.nadirView.intersectsSphere(y.bound)&&(this.localCell.copy(y.bound.center).y+=this.radius,(!u||!Zt(this.otherEye,this.localCell,y.bound.radius,u))&&(C=1,d+=y.colors.length/3)),C===3&&r.castShadow&&t&&this.sunView.intersectsSphere(y.bound)&&(C=2),y.group!==C&&(y.group=C,g=!0)}if(!g)continue;const f=r.instanceMatrix,h=r.instanceColor;let m=0,v=c,p=c+d,w=f.count,x=f.count,z=0;for(const y of l){const b=y.colors.length/3,M=y.group===0?m:y.group===1?v:y.group===2?p:w-b;y.group===0?m+=b:y.group===1?v+=b:y.group===2?p+=b:w-=b,y.slot!==M&&(y.slot=M,x=Math.min(x,M),z=Math.max(z,M+b),n.packed&&n.packed.index.array.set(y.indices,M*n.packed.stride),f.array.set(y.matrices,M*16),h.array.set(y.colors,M*3))}n.shown=m,Ut(n,m),n.below=v,n.lit=p,n.packed&&no(n.packed.index,x*n.packed.stride,z*n.packed.stride),no(f,x,z),no(h,x,z)}}}}class Dn{bound=new Rt;members=[];matrices;colors;group=0;slot=-1}class le{p=[];colors=[];uv=[];idx=[];vertex(s,o,t=0,e=0){const n=this.p.length/3;return this.p.push(s.x,s.y,s.z),this.colors.push(o.r,o.g,o.b),this.uv.push(t,e),n}quad(s,o,t,e){this.idx.push(s,o,e,o,t,e)}get geometry(){const s=new Oe;return s.setAttribute("position",new Ge(this.p,3)),s.setAttribute("color",new Ge(this.colors,3)),s.setAttribute("uv",new Ge(this.uv,2)),s.setIndex(this.idx),s.computeVertexNormals(),s}tube(s,o,t,e,n){const r=S(),l=S(),i=S(),u=S(),g=new E,c=S().copy(mn),d=Array.from({length:t},()=>n.between(.6,1.16));let f=this.p.length/3;for(let h=0;h<s.length;h++){const m=s[h];r.subVectors(s[Math.min(h+1,s.length-1)],s[Math.max(0,h-1)]).normalize(),Math.abs(r.dot(c))>.985&&c.set(1,0,0),l.crossVectors(r,c).normalize(),i.crossVectors(r,l),c.copy(i),c.negate();for(let v=0;v<t;v++){const p=v*ne/t,w=o[h]*n.between(.94,1.06);if(u.copy(m).addScaledVector(l,Math.cos(p)*w).addScaledVector(i,Math.sin(p)*w),g.copy(e).multiplyScalar(d[v]*(.67+.34*h/(s.length-1))),this.vertex(u,g,v/t,h/(s.length-1)),h>0){const x=(v+1)%t;this.quad(f+v-t,f+x-t,f+x,f+v)}}f+=t}}}const se=(a,s=0,o=0)=>new ke().setFromEuler(new bn(s,a,o,"YXZ")),So=(a,s)=>new ke().setFromUnitVectors(ve,a).multiply(se(s));class ie{m=new ze;matrices=[];colors=[];put(s,o,t,e){this.m.compose(s,o,t).toArray(this.matrices,this.matrices.length),this.colors.push(e.r,e.g,e.b)}add(s,o,t,e,n=!0){if(e.vertexColors&&!t.hasAttribute("color")){const l=new Uint8Array(t.getAttribute("position").count*3).fill(255);t.setAttribute("color",new we(l,3,!0))}const r=new ot(t,e,this.colors.length/3);return r.instanceMatrix.array.set(this.matrices),r.instanceColor=new Dt(new Float32Array(this.colors),3),r.castShadow=n,r.receiveShadow=!0,r.name=o,s.add(r),r}}function dt(a,s,o,t=!1,e=0,n=!1){const r={vertexColors:!0,side:Te,alphaTest:o?.44:0,map:o??null},l=t?new Ae(r):new It(r);return l.onBeforeCompile=i=>{i.uniforms.uWind=a,i.uniforms.uFlex={value:s},i.uniforms.uReach={value:e},i.uniforms.uLow={value:n},i.vertexShader=`uniform float uWind, uFlex, uReach; uniform bool uLow; varying float vRim;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 root=instanceMatrix[3].xyz;
        float gust=sin(dot(root.xz,vec2(.55,.24))-uWind*1.88)
                 +.5*sin(dot(root.xz,vec2(-.26,.64))-uWind*2.39);
        float rip=sin(dot(root.xz,vec2(.82,.03))+uWind*.68+position.x);
        float k=uFlex*uv.y*uv.y*(gust+.3*rip);
        vec3 delta=vec3(k,-abs(k)*.28,k*.46);
        for(int i=0;i<3;++i){
          vec3 axis=instanceMatrix[i].xyz;
          transformed[i]+=dot(axis,delta)/max(.002,dot(axis,axis));
        }
        if(uReach>0.){
          vec3 eye=cameraPosition-(modelMatrix*vec4(root,1.)).xyz;
          float range=1.-smoothstep(.66*uReach,uReach,length(eye));
          if(uLow)range*=1.-smoothstep(4.,18.,eye.y);
          transformed*=range;
        }
        vRim=.5+.19*gust+.24*uv.y;
      `),i.fragmentShader=`varying float vRim;
`+i.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal*=faceDirection;
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=vRim*diffuseColor.rgb*vec3(.32,.23,.085);
        #ifdef BASIC
          outgoingLight*=vec3(1.08,.95,.86);
        #endif
        #include <opaque_fragment>
      `)},l}let it;function No(){if(it)return it;const a=64,s=new Uint8Array(a*a*4);for(let o=0;o<a;o++)for(let t=0;t<a;t++){const e=(t+o*a)*4,n=((t+.5-a/2)**2+(o+.5-a/2)**2)/(a*a*.25);s[e]=s[e+1]=s[e+2]=255,s[e+3]=255*Math.max(0,1-n)**2.8}return it=new Ke(s,a,a),it.magFilter=it.minFilter=st,it.needsUpdate=!0,it}function In(a,s){const o=new yo(2,2).rotateX(-Math.PI*.5),t=new Ae({color:1840939,transparent:!0,opacity:.63,map:No(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),e=s.add(a,"Root shade",o,t,!1);return e.receiveShadow=!1,e.renderOrder=-5,e}function pt(a,s=!1,o=!1){const t=new Y(a),e=new le,n=s?7:8,r=S(),l=new E,i=Array.from({length:n},()=>t.between(.73,1.16)),u=Array.from({length:n},()=>t.between(-.084,.084)),g=Array.from({length:n},()=>t.between(.76,1.14)),c=o?s?[[-.1,.97],[.81,.94],[1,.59]]:[[-.17,.97],[.57,1.01],[.93,.55]]:s?[[-.1,.97],[.3,1.01],[.79,.91],[.97,.8],[1,.56]]:[[-.25,.88],[.19,1.1],[.62,.92],[.88,.7],[.98,.39]],d=t.between(-.26,.25);for(let h=0;h<c.length;h++){const[m,v]=c[h];for(let p=0;p<n;p++){const w=(p+t.between(-.13,.13))*ne/n,x=v*i[p]*t.between(.93,1.07),z=m+u[p]*(s?.51:1)+t.between(-.026,.026);r.set(Math.cos(w)*x+z*d,z,Math.sin(w)*x);const y=g[p]*(.69+z*.45);l.setRGB(y,y*.98,y*1.01);const b=e.vertex(r,l,p/n,m),M=b+(p===n-1?1-n:1);h&&e.quad(b-n,b,M,M-n)}}for(let h=0;h<2;h++){const m=e.vertex(r.set(h*d,h?1.016:-.2,0),l.setScalar(h?1.3:.51),0,h),v=n*(c.length-1)*h;for(let p=0;p<n;p++){const w=(p+1)%n;h?e.idx.push(m,v+w,v+p):e.idx.push(m,v+p,v+w)}}const f=e.geometry.toNonIndexed();return f.computeVertexNormals(),f}function at(a,s=0){const o=a===0?new It({vertexColors:!0}):new gt({vertexColors:!0,roughness:.91});return o.customProgramCacheKey=()=>s>0?"wet-quartzite":"weathered-rubble",o.onBeforeCompile=t=>{t.uniforms.talus={value:Ce()},t.uniforms.turf={value:s};const e=`varying vec3 vStone;varying vec3 vAxis;
`;t.vertexShader=e+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vStone=position;
      vAxis=normal;
      #ifdef USE_INSTANCING
        vStone=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 rotation=mat3(instanceMatrix);
        vec3 dims=vec3(dot(rotation[0],rotation[0]),dot(rotation[1],rotation[1]),dot(rotation[2],rotation[2]));
        vAxis=normalize(rotation*(normal/dims));
      #endif
    `),t.fragmentShader=e+`uniform sampler2D talus;uniform float turf;
`+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 direction=abs(vAxis);
      vec2 uv=direction.y>.69?vStone.xz:direction.z>direction.x?vStone.xy:vStone.zy;
      vec4 clouds=texture2D(talus,uv*.235);
      vec4 grit=texture2D(talus,uv*.81+vec2(vStone.y*.43,vStone.x*.13));
      float crack=1.-smoothstep(.012,.095,grit.b);
      float vein=smoothstep(.87,.994,sin(vStone.y*9.+3.*clouds.r+vStone.x*.68));
      float k=.48+.48*clouds.r+.37*grit.g+.21*grit.a-.26*crack+.073*vein;
      diffuseColor.rgb*=k;
    `),s>0&&(t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec4 sheets=texture2D(talus,uv*vec2(.084,.39)+clouds.rg*.067);
      vec4 stains=texture2D(talus,uv*vec2(.43,.07)+grit.rr*.018);
      float faults=1.-smoothstep(.019,.074,sheets.b);
      float leak=smoothstep(.43,.82,stains.r*.78+clouds.r*.23);
      float grow=turf*smoothstep(.35,1.,vAxis.y*.83+clouds.r*.59+grit.r*.38+leak*.31-.21);
      float lichen=smoothstep(.61,.76,.34*clouds.r+.39*grit.a+.27*grit.r);
      float ledge=1.-smoothstep(.04,.24,sheets.b);
      float layers=.66+.32*sheets.r+.29*stains.g+.14*sheets.a-.35*faults;
      diffuseColor.rgb*=mix(vec3(.85,.94,1.),vec3(.48,.52,.56),leak)*layers;
      vec3 coat=mix(vec3(.018,.051,.029),vec3(.186,.235,.04),.24+.53*grit.r+.29*vAxis.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,coat*k,grow);
      diffuseColor.rgb+=vec3(.17,.159,.096)*lichen*(.44+.56*grow);
      diffuseColor.rgb+=vec3(.09,.065,.048)*ledge*(1.-faults)*(1.-grow);
      float height=.016*(.92*clouds.r+.26*grit.g+.68*grit.r+layers-.45*faults);
      vec3 a=dFdx(vViewPosition), b=dFdy(vViewPosition);
      vec3 r1=cross(b,normal), r2=cross(normal,a);
      float det=dot(a,r1);
      vec3 g=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
      normal=normalize(max(abs(det),1e-8)*normal+g);
    `))},o}function tt(a,s,o){const t=a.onBeforeCompile,e=a.customProgramCacheKey();return a.customProgramCacheKey=()=>e+"-angular-size",a.onBeforeCompile=(n,r)=>{t.call(a,n,r),n.uniforms.silhouetteNear={value:s},n.uniforms.silhouetteFar={value:o},n.vertexShader=`uniform float silhouetteNear,silhouetteFar;
`+n.vertexShader.replace("#include <project_vertex>",`
        #ifdef USE_INSTANCING
          float lens=min(1.,1.48256097/projectionMatrix[1][1]);
          vec3 rootView=(modelViewMatrix*instanceMatrix[3]).xyz;
          float range2=dot(rootView,rootView)*lens*lens;
          transformed*=1.-smoothstep(silhouetteNear*silhouetteNear,silhouetteFar*silhouetteFar,range2);
        #endif
        #include <project_vertex>
      `)},a}const Qt=`
varying vec4 crystal;
varying vec3 radiusScale;
varying vec3 sight;
varying vec3 cut;
varying vec4 grain;
uniform float uSong;
`,Oo=`
#include <begin_vertex>
// Rotate the view ray into the local crystal frame. Give all axes a
// common metric before refraction, since these instances vary in aspect.
mat3 basis=mat3(modelViewMatrix)*mat3(instanceMatrix);
vec3 axes=vec3(length(basis[0]),length(basis[1]),length(basis[2]));
vec3 ratio=axes.x/axes;
vec3 ray=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;
sight=(ray*basis)/axes;
cut=normalize(normal*ratio);
crystal=vec4(position,uv.x);
radiusScale=ratio;
// The anchor stays fixed when visibility culling reorders instances.
vec3 anchor=instanceMatrix[3].xyz;
grain.xyz=fract(anchor.xzz*vec3(.189,.381,.492)+anchor.zyx*vec3(.497,.728,.731));
grain.w=.93+.07*sin(uSong*.43+grain.x*17.31);
`,Ko=`
#include <roughnessmap_fragment>
vec3 facePoint=crystal.xyz;
vec2 streaks=vec2(facePoint.x*.33+facePoint.z*.59+facePoint.y*.063,facePoint.y*.249-facePoint.x*.022);
vec4 silk=texture2D(uDust,grain.zx+streaks);
#ifdef QUICK_ICE
  vec4 dust=silk;
#else
  vec4 dust=texture2D(uDust,grain.xz+streaks*vec2(6.1,16.4)+.023*silk.r);
  roughnessFactor+=.087*smoothstep(.39,.824,.54*silk.r+.46*dust.r)-.021;
#endif
`,Ln=`
uniform sampler2D uDust;
uniform float uStrength;

// Coordinates along the three pairs of opposing cleavage planes. The
// interior tapers up the shaft, then steepens at the cap. Returns thickness
// in basal radii, along with weights for light from the far cuts.
vec3 sides(vec3 p){
  return vec3(p.x,1.94*p.z+.55*p.x,1.94*p.z-.56*p.x);
}
vec3 intervals(vec3 width,vec3 taper,vec3 p,vec3 d){
  vec3 positive=max(vec3(.002),width-p)/max(vec3(.00001),taper+d);
  vec3 negative=max(vec3(.002),width+p)/max(vec3(.00001),taper-d);
  return min(positive,negative);
}
float through(vec3 p,vec3 d,float lid,out vec3 exitFace){
  vec3 q=sides(p),v=sides(d);
  vec3 taper=vec3(.091,.066,.054);
  vec3 span=vec3(.969,1.073,1.036)-p.y*taper;
  #ifdef QUICK_ICE
    // At low settings use the three outward faces and a single cap.
    vec3 walls=max(vec3(.002),span-sign(v)*q)/max(vec3(.0001),abs(v));
    float cap=max(.005,1.011-p.y)/max(.0001,d.y);
    vec3 lengths=min(walls,vec3(cap+.21,cap,cap+.32));
  #else
    vec3 walls=intervals(span,d.y*taper,q,v);
    // The sloping cap grows from the plane at .762+.144*x+.09*z.
    float slope=dot(vec3(-.144,1.,-.09),d)/.241;
    vec3 tip=vec3(-.127,.259,.401);
    vec3 girdle=vec3(.875,1.011,1.012);
    vec3 roof=intervals(girdle*(1.004-lid),slope*girdle,q-lid*tip,v-slope*tip);
    vec3 lengths=min(walls,roof);
  #endif
  float base=(p.y+.151)/max(.001,-d.y);
  float t=min(base,min(lengths.x,min(lengths.y,lengths.z)));
  exitFace=1.-smoothstep(vec3(.0),vec3(.092),lengths-t);
  return clamp(t,.003,2.81);
}

vec3 glacial(vec3 surface,vec3 paint,vec2 streaks,vec4 silk,vec4 dust){
  vec3 p=crystal.xyz;
  vec3 V=normalize(sight);
  vec3 ray=refract(V,cut,.676)*radiusScale;
  float crown=p.y-.762-.144*p.x-.09*p.z;
  vec3 exitFace;
  float path=through(p,ray,crown/.241,exitFace);
  vec3 exitPoint=p+ray*path;
  vec3 inner=p+ray*(path*.46);
  float h=clamp(p.y,0.,1.);
  float tilt=clamp(1.+dot(V,cut),0.,1.);
  float fresnel=tilt*tilt*tilt;
  float edge=abs(min(crystal.w,1.-crystal.w)-.5*clamp(crown/.241,0.,1.));
  float rim=min(edge,abs(crown)*2.68);
  float pixel=max(.002,fwidth(rim));
  float bevel=(1.-smoothstep(0.,.014+pixel,rim))*min(1.,.015/pixel);
  bevel*=mix(.37,1.,smoothstep(.0,.032,abs(crown)*2.68-edge));
  float detail=1.-smoothstep(.004,.069,fwidth(p.y)+.22*fwidth(p.x)+.36*fwidth(p.z));

  // Independent depth planes bend differently across a boundary. Red is
  // the smoke in the stone, blue the distance to a fault, alpha its side.
  float scale=grain.z+.31;
  vec2 a=vec2(dot(exitPoint,vec3(.092,.167,.079)),dot(exitPoint,vec3(-.054,.421,.041)))*scale;
  vec4 back=texture2D(uDust,grain.xy+a);
  vec2 b=vec2(dot(inner,vec3(.148,.116,-.24)),dot(inner,vec3(.044,-.48,.139)));
  b+=vec2(.029*back.r,.008*back.g);
  vec4 sheet=texture2D(uDust,grain.yz+b);
  #ifdef QUICK_ICE
    vec4 plume=silk;
  #else
    vec4 plume=texture2D(uDust,grain.zy+streaks*vec2(1.89,.469)+.056*sheet.r);
  #endif
  float field=.63*back.r+.37*sheet.a;
  float veil=smoothstep(.39,.796,.38*silk.r+.39*sheet.r+.23*dust.r);
  float fault=(1.-smoothstep(.009,.098,sheet.b))*smoothstep(.42,.76,silk.r+.13*dust.r)*detail;
  float veilEdge=(1.-smoothstep(.021,.221,back.b))*smoothstep(.431,.76,field)*detail;
  float fleck=smoothstep(.52,.941,dust.g);
  float cleavage=back.a*.71+sheet.a*.29;
  float shadow=smoothstep(.37,.76,.54*plume.r+.289*back.r+.171*dust.r);
  float phase=dot(exitFace,vec3(.113,.418,.826));
  float walls=mix(phase,1.-min(.91,phase),grain.x);
  float flare=clamp(exitFace.x+exitFace.y+exitFace.z-1.,.0,1.);
  float focus=smoothstep(.33,.74,.57*silk.r+.31*back.r+.12*dust.r);

  float base=smoothstep(.047,.41,h+.076*silk.r);
  float light=.53+.47*uStrength;
  float tip=smoothstep(.44,.998,h+.091*(field-.5));
  float plum=smoothstep(.49,.87,grain.y*.51+.36*(1.-field)+.52*paint.r);
  vec3 ink=mix(vec3(.002,.012,.066),vec3(.036,.009,.097),plum);
  vec3 ice=mix(vec3(.019,.692,1.03),vec3(.318,.146,.907),plum);
  vec3 transmission=exp2(-path*vec3(2.93,1.69,.637));
  vec3 baseTint=mix(ink,ice,transmission);
  float caustic=smoothstep(.31,.85,.74*field+.29*silk.r);
  float haze=.19*veil+.29*cleavage+.49*caustic+.09*tip;
  vec3 lightIn=baseTint*(.134+haze);
  lightIn+=ice*(.078*veil+.154*tip+.039*cleavage);
  lightIn*=.413+.66*walls+.367*shadow;
  lightIn+=vec3(.337,.772,1.31)*tip*tip*(.11+.721*field)*(.63+.87*exitFace.y);
  lightIn+=vec3(.113,.361,.494)*fresnel*(.27+.44*back.a);
  #ifdef QUICK_ICE
    float lip=0.;
    float faultLight=0.;
  #else
    // A thin internal fracture casts a soft shadow below its lip.
    float band=inner.y-.244-.482*grain.x+.22*inner.x*(1.-grain.z)+.46*inner.z*(.51-grain.y);
    band+=.024*(sheet.r-.5)+.007*(silk.g-.5);
    float width=max(.001,fwidth(band));
    float lip=(1.-smoothstep(.0,.005+width,abs(band)))*min(1.,.007/width);
    float faultLight=smoothstep(.28,.69,grain.y)*smoothstep(.19,.6,plume.r)*detail;
    lightIn*=1.-.224*faultLight*smoothstep(.0,.038,-band)*(1.-smoothstep(.041,.168,-band));
  #endif
  // Brief colour separation on the far bevel, fading into ordinary ice
  // as its projected size falls below one pixel.
  #ifdef QUICK_ICE
    vec3 colour=mix(vec3(.83,.478,1.),vec3(.271,.885,.93),flare);
    surface+=paint*vec3(.082,.096,.122)+vec3(.012,.022,.04)*fresnel;
  #else
    vec3 colour=.53+.47*cos(vec3(.0,2.07,4.14)+6.283*(flare*.74+tilt*.37+grain.x));
  #endif
  vec3 glints=(.29*vec3(.15,.87,1.662)+colour*.36)*flare*(.059+.574*focus)*detail;
  glints+=vec3(.27,.77,1.1)*lip*faultLight*(.168+.54*fleck);
  glints+=vec3(.434,.958,1.53)*(.286*fault+.182*veilEdge)*(.43+.79*fleck);
  glints+=vec3(.479,.932,1.472)*bevel*(.073+.783*focus)*(.72+tilt);
  glints+=vec3(.724,.569,1.06)*pow(max(0.,fleck),4.)*.219*veil*detail;
  vec3 shine=surface*(.363+.26*fresnel+.129*plume.r);
  return shine+(glints+lightIn)*grain.w*light*(.362+.638*base);
}
`;function Un(a,s,o,t){return a.customProgramCacheKey=()=>t?"quartz-low":"quartz",a.onBeforeCompile=e=>{e.uniforms.uSong=s,e.uniforms.uStrength=o,e.uniforms.uDust={value:Ce()},e.vertexShader=Qt+e.vertexShader.replace("#include <begin_vertex>",Oo),t&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_maps>","")),e.fragmentShader=(t?`#define QUICK_ICE
`:"")+Qt+Ln+e.fragmentShader.replace("#include <roughnessmap_fragment>",Ko).replace("#include <opaque_fragment>",`
      outgoingLight=glacial(outgoingLight,diffuseColor.rgb,streaks,silk,dust);
      #include <opaque_fragment>
    `)},a}function Gn(a){const s=a.getAttribute("position"),o=a.getAttribute("normal"),t=new Vt,e=new Vt,n=new Vt,r=[];for(let l=0;l<s.count;l+=12)for(const i of[!1,!0]){const u=i?l+6:l;e.fromBufferAttribute(o,u),t.fromBufferAttribute(s,u),i||(e.add(n.fromBufferAttribute(o,l+3)).normalize(),t.lerp(n.fromBufferAttribute(s,l+4),.5)),r.push(new jt(e.x,e.y,e.z,e.dot(t)))}return r}const En=`
uniform sampler2D uDust;
uniform float uStrength;
#ifndef QUICK_ICE
uniform vec4 pentagon[10];
#endif
// Approximate the remaining width to a lower face at low resolution.
// At higher resolutions compute both the exit and the secondary face.
// Narrow bundles at their shared edges focus the light from the core.
float thickness(vec3 p,vec3 ray,out float focus,out float edge){
#ifdef QUICK_ICE
  vec3 span=vec3(.91-.061*p.y,1.01,.259-.037*p.y);
  vec3 length3=(span-sign(ray)*p)/max(abs(ray),vec3(.0001));
  length3.y=ray.y<0.?(p.y+.12)/max(.0001,-ray.y):length3.y;
  float width=min(length3.x,min(length3.y,length3.z));
  float spare=min(max(length3.y,length3.z),max(min(length3.y,length3.z),length3.x));
  focus=1.-smoothstep(.002,.031,spare-width);
  edge=min(crystal.w,1.-crystal.w);
#else
  float width=(p.y+.12)/max(.0001,-ray.y);
  float spare=20.;
  float nearest=10.;
  edge=10.;
  for(int i=0;i<10;i++){
    vec4 face=pentagon[i];
    float d=max(.00001,face.w-dot(face.xyz,p));
    float reach=d/max(.000001,dot(face.xyz,ray));
    spare=min(spare,max(width,reach));
    width=min(width,reach);
    edge=min(edge,max(nearest,d));
    nearest=min(nearest,d);
  }
  focus=1.-smoothstep(.002,.036,spare-width);
#endif
  return clamp(width,.002,2.21);
}

// Black, red and violet layers of the cooling melt. Far bands follow
// the exit ray, close fractures stay with the skin of the glass.
vec3 vitrify(vec3 surface,vec3 paint,vec4 silk,vec4 dust){
  vec3 v=normalize(sight), p=crystal.xyz;
  vec3 ray=refract(v,cut,.642)*radiusScale;
  float focus,rim;
  float d=thickness(p,ray,focus,rim);
  vec3 farWall=p+d*ray;
  vec3 core=p+d*.49*ray;
  vec2 line=vec2(core.x-.71*core.z,2.3*core.y-.19*core.x);
  vec2 farUV=vec2(.194*farWall.x+.077*farWall.z,.528*farWall.y+.101*farWall.z);
  vec4 haze=texture2D(uDust,grain.yz+farUV+.028*(silk.rr-.5));
  float dusting=.53*silk.r+.26*dust.r+.21*haze.r;
  float field=1.-smoothstep(.003,.062,fwidth(p.y)+.23*fwidth(p.x)+.42*fwidth(p.z));
  float wave=clamp(1.+dot(v,cut),0.,1.);
  float fresnel=wave*wave*wave;
  float fw=max(.001,fwidth(rim));
  float bevel=(1.-smoothstep(.0,.0046+fw,rim))*min(1.,.006/fw);
  float heat=clamp(1.-1.28*farWall.y,.0,1.);
  float flare=clamp(1.39*p.y+.39*farWall.y-.76,.0,1.);
  float daylight=.54+.48*uStrength;
  float glow=1.12-.53*uStrength;
  float reed=smoothstep(.31,.78,grain.x);
  float scar=(1.-smoothstep(.016,.117,haze.b))*smoothstep(.43,.78,haze.r+.16*silk.r);
#ifdef QUICK_ICE
  float smoke=smoothstep(.21,.78,dusting);
  float horizon=0.;
  float mica=(1.-smoothstep(.016,.094,silk.b))*smoothstep(.48,.87,silk.r+.17*silk.a);
  float wash=0.;
#else
  vec4 plume=texture2D(uDust,line*vec2(.17,.178)+grain.xy+.048*(haze.rr-.5));
  vec4 fold=texture2D(uDust,grain.zx+line*vec2(.12,.47)+vec2(.021,.077)*(plume.rr-.5));
  float smoke=smoothstep(.16,.81,.27*dusting+.41*plume.r+.32*fold.r);
  float mica=(1.-smoothstep(.013,.093,plume.b))*smoothstep(.34,.86,fold.r+.23*plume.a);
  float seam=core.y-.206-.319*grain.z+core.x*.098-core.z*.121+.124*(haze.r-.5)+.049*(plume.r-.5);
  float band=abs(seam);
  float horizon=(1.-smoothstep(.001,.006+fwidth(band),band))*smoothstep(.28,.65,fold.r)*field;
  float wash=exp(-8.3*band)*(.26+.88*plume.a+.33*dust.r)*smoothstep(.09,.74,grain.z);
#endif
  float fractures=.25*scar+.34*mica+.51*horizon+.137*wash;
  float foot=1.-smoothstep(.0,.193,p.y-.037*haze.r-.027*dust.r);
  float amber=clamp(.38*smoke+.39*grain.y+.36*reed+.18*haze.a,.08,1.);
  vec3 resin=mix(vec3(.52,.089,.093),vec3(.876,.318,.063),amber);
  vec3 skin=mix(vec3(.026,.005,.032),vec3(.046,.058,.164),.59*reed+.39*silk.a);
  vec3 light=mix(vec3(.752,.28,.139),vec3(1.12,.318,.052),grain.x);
  vec3 tr=exp2(-d*vec3(5.27,7.82,4.25)*(1.27-.55*dusting));
  float clouds=.12+.55*smoke+.36*haze.r+.42*haze.a;
  vec3 ash=skin*(.18+.47*haze.r+.69*dusting+.31*wash);
  vec3 burnt=resin*clouds*(.14+.53*heat+.42*flare);
  vec3 inner=mix(ash,burnt,tr)+vec3(.197,.039,.019)*wash;
  inner+=light*heat*heat*(.032+.22*smoke+.24*scar+.73*fractures)*glow;
  inner+=light*flare*flare*(.149+.38*clouds)*daylight;
  inner+=light*(.14+.69*heat+.27*flare)*fractures*glow;
  inner*=.513+.44*clouds+.31*paint.r;
  inner=mix(inner,vec3(.136,.034,.019)*dusting,.61*foot);
  inner+=vec3(1.,.156,.011)*foot*glow*(.087+.63*fractures+.56*smoothstep(.6,.91,dusting+.16*dust.a));
  vec3 bevelTint=mix(vec3(.31,.29,.62),vec3(1.2,.498,.073),clamp(.81*heat+.68*flare+.14*grain.y,.0,1.));
  vec3 bevels=bevelTint*(.31*bevel+.099*focus*field)*(.099+.918*smoke+.683*wave)*(.34+.66*clouds);
  vec3 scales=vec3(.62,.57,.79)*pow(dust.g,7.)*field*(.09+.3*wash);
  // Preserve the resolved metallic highlight on the outer surface.
  return surface*(.38+.46*fresnel+.42*silk.r+.17*smoke)+(inner+bevels+scales)*grain.w;
}
`;function Wn(a,s,o,t,e){const n=Gn(s);return a.customProgramCacheKey=()=>e?"obsidian-low":"obsidian",a.onBeforeCompile=r=>{r.uniforms.uDust={value:Ce()},r.uniforms.uSong=o,r.uniforms.uStrength=t,e||(r.uniforms.pentagon={value:n}),r.vertexShader=Qt+r.vertexShader.replace("#include <begin_vertex>",Oo),r.fragmentShader=(e?`#define QUICK_ICE
`:"")+Qt+En+r.fragmentShader.replace("#include <roughnessmap_fragment>",Ko).replace("#include <opaque_fragment>",`
      outgoingLight=vitrify(outgoingLight,diffuseColor.rgb,silk,dust);
      #include <opaque_fragment>
    `)},a}function $o(a,s){const o=new Y(a),t=new le,e=s?6:5,n=new E,r=[],l=S(o.between(-.26,.26),1,o.between(-.21,.21)),i=S(0,-.14,0),u=s?.51:.28;for(let c=0;c<e;c++){const d=(c+o.between(-.12,.12))*ne/e,f=o.between(.86,1.11),h=Math.sin(d)*f,m=Math.cos(d)*f*u,v=s?.762+.144*h+.09*m:.65+.11*h-.14*m;r.push(S(h,-.12,m),S(h*.89,v,m*.97))}for(let c=0;c<e;c++){const d=(c+1)%e,f=r[2*c],h=r[2*d],m=r[c*2+1],v=r[d*2+1];n.setScalar(o.between(.59,1.14));const p=t.vertex(f,n,0,0);t.vertex(h,n,1,0),t.vertex(m,n,0,m.y),t.vertex(v,n,1,v.y),t.vertex(l,n,.5,1),t.vertex(i,n,.5,-.14),t.quad(p,p+1,p+3,p+2),t.idx.push(p+2,p+3,p+4,p+1,p,p+5)}const g=t.geometry.toNonIndexed();return g.computeVertexNormals(),g}function Yo(a,s,o,t){const e=a==="quartz",n=new gt({vertexColors:!0,metalness:e?.24:.82,roughness:e?.137:.113});return e?Un(n,s,o,t===0):Wn(n,a,s,o,t===0)}const Ie=384,Nn=96,ao=Ie/Nn;function On(){const a=new Uint8Array(Ie*Ie*4);function s(t,e,n,r,l,i){const u=Ie/2+t*ao-.5,g=Ie/2+e*ao-.5,c=Math.max(1.2,ao*n),d=Math.max(0,Math.ceil(u-c)),f=Math.min(Ie-1,Math.floor(u+c)),h=Math.max(0,Math.ceil(g-c)),m=Math.min(Ie-1,Math.floor(g+c));for(let v=h;v<=m;v++){let p=r+4*(v*Ie+d);for(let w=d;w<=f;w++,p+=4){const x=1-((u-w)**2+(g-v)**2)/(c*c);x<=0||(a[p]=Math.min(255,Math.round(a[p]+(255-a[p])*l*(i===1?x:x*x))))}}}const o=new Ke(a,Ie,Ie);return o.name="Quarry · contact / bounce / mineral drift / fragments",o.magFilter=st,o.minFilter=eo,o.generateMipmaps=!0,o.needsUpdate=!0,{texture:o,lay:s}}function Kn(){const a=new yn(1),s=a.getAttribute("position");for(let o=0;o<s.count;o++){const t=s.getY(o),e=s.getX(o),n=s.getZ(o);s.setXYZ(o,e+.32*t-.12*n,.82*t+.05+.14*e-.17*n,n-.31*t)}return a.computeVertexNormals(),a}function $n(a,s,o){const t=a.onBeforeCompile,e=a.customProgramCacheKey();a.customProgramCacheKey=()=>e+"-silica",a.onBeforeCompile=(n,r)=>{t.call(a,n,r),n.uniforms.coldSilica={value:Number(s)},n.uniforms.silicaPulse=o,n.fragmentShader=`uniform float coldSilica,silicaPulse;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
      float ledge=sin(vStone.y*20.-vStone.x*3.8+vStone.z*2.42+clouds.r*5.28+grit.r*1.91);
      float veinEdge=smoothstep(.68,.97,clouds.r+.36*grit.a+.12*ledge);
      float face=clamp(.22+.57*vAxis.y+.21*vAxis.z+.058*ledge+.16*(clouds.a-.5),.08,1.);
      vec3 pigment=mix(vec3(.33,.069,.018),vec3(.029,.187,.33),coldSilica);
      outgoingLight*=.85+.21*face+.13*ledge;
      float band=clamp(.72+sin(vStone.y*11.+clouds.r*6.+vStone.z*2.7)*.19,.13,1.);
      float mineral=face*band*(.094+.36*veinEdge+.57*crack*veinEdge);
      outgoingLight+=pigment*(.89+.28*silicaPulse)*mineral;
      outgoingLight+=vec3(.34,.25,.55)*.19*face*smoothstep(.73,.92,grit.g);
      #include <opaque_fragment>
    `)}}function Xo(a,s,o,t){const{texture:e,lay:n}=On(),r=s.instanceMatrix.array,l=o.instanceMatrix.array,i=new ie,u=new E,g=S(),c=S(),d={value:0},f=t?[5264756,3423838,6514315,8025770,10337258,9759487]:[4533041,6047826,3679282,8346192,13075795,16752207];for(let p=0;p<s.count;p++){const w=p*16,x=r[w+12],z=r[w+14],y=Math.hypot(r[w],r[w+1],r[w+2]);if(y<.36||Math.abs(x)>39||Math.abs(z)>39)continue;n(x,z,y*1.36+.47,0,1,2),n(x,z,y*2.4+2.3,2,.74,2);const b=new Y(p*44028+88),M=1+Math.min(6,Math.floor(y*1.6));for(let C=0;C<M;C++){const R=b.azimuth(),k=b.between(.81,1.59)*y+.35,A=x+Math.sin(R)*k,_=z+Math.cos(R)*k,q=b.azimuth();n(A,_,.99+y*.37,2,.73,2);const T=[6,12,19][a.quality];for(let V=0;V<T;V++){const I=b.between(-1.7,1.7),U=b.between(-.48,.48),D=A+Math.cos(q)*I+Math.sin(q)*U,P=_-Math.sin(q)*I+Math.cos(q)*U;if(Math.hypot(D,P)>35.5||Math.hypot(D,P-12)<7.9)continue;const j=a.crust.ground(D,P);if(j<-2.3||j>1.1)continue;const L=b.between(.035,.127)*(1.6-.57*Math.abs(I)),F=b.unit()>.7,B=F?L*1.48:L*.58;c.set(L,B,L*b.between(.36,.89)),u.set(f[F?4+Math.floor(b.unit()*2):Math.floor(b.unit()*4)]);const G=-B*.09;i.put(g.set(D,j+G,P),se(b.azimuth(),b.between(-.22,.22),b.between(-.52,.52)),c,u),n(D,P,.19+L*2,3,Mt(6.8*L),2)}}}for(let p=0;p<o.count;p++){const w=p*16,x=l[w+12],z=l[w+14],y=Math.hypot(l[w+4],l[w+5],l[w+6]);if(l[w+13]>1.6)continue;n(x,z,Math.min(10,1.55+y*1.07),1,.18,2);const b=Math.hypot(l[w],l[w+1],l[w+2]);n(x,z,b*1.44+.62,0,.96,2)}$n(s.material,t,d);const h=a.crust.mesh.material;a.crust.minerals.value=e,h.addEventListener("dispose",()=>e.dispose());const m=new It;m.customProgramCacheKey=()=>"breccia",m.onBeforeCompile=p=>{p.uniforms.iceField={value:Number(t)},p.uniforms.strength=d,p.fragmentShader=`uniform float iceField,strength;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
        float high=max(dot(normal,vec3(.244,.823,.512)),0.);
        vec3 sheen=mix(vec3(.9,.17,.041),vec3(.107,.585,.93),iceField);
        float emission = max(vColor.r,vColor.b);
        outgoingLight=outgoingLight*.65+sheen*(.04+emission*emission)*(.106+.16*high+.14*strength);
        outgoingLight+=vec3(.78,.79,.82)*pow(high,32.)*.37;
        #include <opaque_fragment>
      `)};const v=i.add(a.site,"Fallen silicates",Kn(),tt(m,23,51),!1);a.patches.register(v,6,54),a.updates.push((p,w)=>{d.value=p.pulse,v.visible=w.length()*Pt(p.camera)<91})}const Yn=re.ember-5.5;function Xn(a,s=!1){const o=a/re.ember;return(s?6.25:2.51)*N(.71,.99,o)+(s?3.4:1.02)*N(1.94,2.76,o)}function Zo(a,s,o=!1){const t=s.onBeforeCompile,e=s.customProgramCacheKey(),n={value:0};return s.customProgramCacheKey=()=>e+"-grounded",s.onBeforeCompile=(r,l)=>{t.call(s,r,l),r.uniforms.footingDepth=n,r.vertexShader=`uniform float footingDepth;
`+r.vertexShader.replace("#include <project_vertex>",`
      if(footingDepth>0.){
        vec3 anchor=instanceMatrix[3].xyz;
        float lodged=min(footingDepth,length(anchor)-${Yn.toFixed(1)});
        if(lodged>0.){
          mat3 basis=mat3(instanceMatrix);
          vec3 scales=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          vec3 vertical=(normalize(anchor)*basis)/scales;
          float amount=position.y<=0.?1.:1.-transformed.y/max(.001,position.y);
          transformed-=vertical*(lodged*amount);
        }
      }
      #include <project_vertex>
    `)},a.updates.push((r,l,i)=>{const u=Math.max(1,r.camera.projectionMatrix.elements[5]*(r.scope?.99:.6745));n.value=Xn(i/u,o)}),s}const Co=`
varying vec3 bed;
varying vec4 cutFace;
varying vec4 mineral;
`,Zn=`
#include <begin_vertex>
vec3 sizeOfRock = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
vec3 scaled = position*sizeOfRock;
float pitch=.5*(sizeOfRock.x+sizeOfRock.z);
vec2 ribbon=uv.y<0. ? scaled.xz : vec2(uv.x*pitch,scaled.y);
bed = (instanceMatrix*vec4(position,1.)).xyz;
cutFace=vec4(ribbon,uv.y<0.?-1.:uv.x,color.r);
mineral=vec4(instanceColor,color.g);
`,Qn=`
float surfaceHeight=length(bed)-${re.ember.toFixed(1)};
vec2 rockUV=cutFace.xy+mineral.xz*51.;
vec2 strataUV=vec2(dot(bed.xyz,vec3(.182,.095,.147)),surfaceHeight*.24);
vec4 ash=texture2D(rock,rockUV*.137);
vec4 film=texture2D(rock,rockUV*.438+ash.rg*.019);
vec4 oxide=texture2D(rock,strataUV*.46);
vec4 grain=texture2D(rock,rockUV*1.46+film.rr*.057);
vec4 cleave=texture2D(rock,rockUV*vec2(.124,.038)+.046*ash.rr+.015*film.rr);
float lid=1.-step(0.,cutFace.z);
float corner=(1.-lid)*abs(fract(cutFace.z)-.5);
float wear=smoothstep(.403,.5,corner+.081*(film.r-.5));
float dust=smoothstep(.22,.86,ash.r*.57+film.r*.31+grain.g*.16)*lid;
float seam=1.-smoothstep(.019,.091,film.b);
float frost=1.-smoothstep(.018,.082,grain.b);
float chasm=1.-smoothstep(.016,.106,cleave.b);
float rust=smoothstep(.24,.79,.41*mineral.z+.33*ash.r+.27*film.r);
float mantle=surfaceHeight+.73*(oxide.r-.5)+.24*(ash.r-.5)+.076*(film.r-.5)+.033*(grain.r-.5);
float layers=sin(8.4*mantle+oxide.a)+.25*sin(34.*mantle+.64*ash.g);
float strata=smoothstep(.64,1.14,layers)*smoothstep(.31,.82,oxide.r+.13*ash.a);
float detail=1.-smoothstep(.052,.25,max(fwidth(rockUV.x),fwidth(rockUV.y)));
float chip=1.-smoothstep(.14,.49,abs(mineral.w-.64+.12*(ash.r-.5)));
float weather=.49+.49*film.r+.25*cleave.a+.26*grain.g-.26*seam-.11*frost-.29*chasm;
vec3 charcoal=mix(vec3(.018,.016,.032),vec3(.079,.064,.082),mineral.x);
vec3 ferric=mix(vec3(.116,.024,.022),vec3(.16,.063,.037),ash.g);
vec3 rind=mix(charcoal,ferric,.69*rust*rust+.21*oxide.a);
vec3 leached=mix(vec3(.121,.094,.099),vec3(.22,.146,.096),mineral.z);
rind=mix(rind,leached,.63*dust+.13*chip+.15*strata+.29*wear);
float glaze=clamp(.24+.51*ash.a+.43*film.r-.38*dust-.28*strata-.21*chasm,0.,1.);
float pores=(.07*layers-.13*frost+.28*strata)*detail;
diffuseColor.rgb=rind*(weather+pores)*cutFace.w;
// Small offsets at the joints break the seams where the columns slipped.
// A fresh pulse of melt emerges in patches through the shattered crust.
vec2 current=vec2(rockUV.x*.16+ash.r*.11,rockUV.y*.091+.023*lavaTime+.037*film.r);
vec4 honey=texture2D(rock,current);
float lower=1.-smoothstep(-1.6,4.2, surfaceHeight+.71*ash.r);
float fault=abs(fract(.253*mantle+.076*cleave.a+.139*mineral.x+dot(bed,vec3(.025,-.013,.023)))-.5);
float fw=min(.055,fwidth(fault)*.53);
float exposed=1.-smoothstep(.002,.017+fw,fault);
float halo=1.-smoothstep(.008,.108,fault);
float heat=mineral.y*(.92+.71*lower)*(.92+.17*starPulse);
float burn=smoothstep(.399,.672,.36*honey.r+.39*oxide.a+.29*ash.r+.086*lower-.083*mineral.z);
float cut=smoothstep(.365,.749,.46*honey.a+.56*film.r+.19*lower-.089*mineral.x);
float dike=(exposed+.16*halo)*burn*(1.-lid)*(.81+.64*film.g);
float splits=(1.15*chasm+.37*seam+.29*wear)*cut*(.59+.51*lower);
float hot=heat*(.79*dike+splits+.07*burn);
float cinderGlow=hot*hot*(.52+.61*honey.r)+.38*hot;
vec3 lightFromRock=vec3(1.45,.069+.093*cinderGlow,.006)*cinderGlow;
lightFromRock+=vec3(.226,.033,.009)*heat*(1.04*lower+.26*halo*burn)*(.42+.81*ash.r-.27*seam);
lightFromRock+=vec3(.026,.014,.023)*(.18+.79*cutFace.w)*weather;
// As the lava laps the glass, the outer rim forms a dark, cooled skin
// over a much hotter submerged face. Match the heat of the flowing bed.
float shore=surfaceHeight+.71*(ash.r-.5)+.23*(film.r-.5);
float fused=1.-smoothstep(-2.73,-1.08,shore);
float crust=1.-smoothstep(.12,.63,abs(shore+.91));
float melt=.83+.24*sin(7.1*honey.r+lavaTime*.41)+.26*honey.a;
vec3 lapping=vec3(1.44,.076+.11*melt*melt,.003+.005*melt*melt)*melt;
lightFromRock=mix(lightFromRock*(1.-.46*crust),lapping,fused*.94);
`,Jn=`
#include <normal_fragment_maps>
float extent=detail*(.029*ash.r+.021*film.r+.007*grain.g-.016*seam-.008*frost+.004*layers-.023*exposed-.042*chasm-.021*wear);
vec3 dxRock=dFdx(vViewPosition),dyRock=dFdy(vViewPosition);
vec3 aRock=cross(dyRock,normal),bRock=cross(normal,dxRock);
float detRock=dot(dxRock,aRock);
vec3 relief=sign(detRock)*(dFdx(extent)*aRock+dFdy(extent)*bRock);
normal=normalize(max(abs(detRock),1.e-8)*normal+relief);
`;function Hn(a,s){const o=new gt({vertexColors:!0,roughness:.44,metalness:.31});return o.customProgramCacheKey=()=>"cooling-column",o.onBeforeCompile=t=>{t.uniforms.rock={value:Ce()},t.uniforms.lavaTime=a,t.uniforms.starPulse=s,t.vertexShader=Co+t.vertexShader.replace("#include <begin_vertex>",Zn),t.fragmentShader=Co+`uniform sampler2D rock; uniform float lavaTime,starPulse;
`+t.fragmentShader.replace("#include <color_fragment>",Qn).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.77-.58*glaze+.17*dust+.053*grain.g,.17,.93);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=.17+.46*glaze;
      `).replace("#include <normal_fragment_maps>",Jn).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance+=lightFromRock;
      `)},o}function ea(a,s,o){const t=new vt({uniforms:{ashTime:o,mist:{value:Ce()}},transparent:!0,depthWrite:!1,blending:to,vertexShader:`
      uniform float ashTime;
      varying vec2 coord;
      varying vec2 light;
      varying float haze;
      void main(){
        haze=step(1.,instanceColor.x);
        float f=fract(instanceColor.x+ashTime*(.117+.2*instanceColor.y));
        float a=instanceColor.z*7.86+1.31*ashTime;
        vec3 drift=vec3(f*(1.75+2.32*instanceColor.z)+.17*sin(a),f*(1.9+2.54*instanceColor.y),.31*sin(a*.76));
        drift*=1.-.65*haze;
        vec4 eye=modelViewMatrix*instanceMatrix*vec4(drift,1.);
        float range=(1.-smoothstep(21.,57.,length(eye.xyz)))*smoothstep(.3,2.,length(eye.xyz));
        float size=mix(.028+.039*instanceColor.z,1.94+f*1.23,haze)*range;
        eye.xy+=position.xy*mix(vec2(.84,1.41),vec2(1.38,.93),haze)*size;
        eye.x+=position.y*size*.35*sin(a);
        gl_Position=projectionMatrix*eye;
        coord=position.xy;
        light=vec2((.74+.27*sin(a*2.31))*sin(f*3.14159)*range,instanceColor.y);
      }
    `,fragmentShader:`
      varying vec2 coord;
      varying vec2 light;
      varying float haze;
      uniform sampler2D mist;
      uniform float ashTime;
      void main(){
        float g=1.-smoothstep(.04,.25,dot(coord,coord));
        gl_FragColor=vec4(2.1,.24+.34*light.y,.024,light.x*g);
        if(haze>.5){
          vec2 flow=coord*.43+light.y-ashTime*vec2(.027,.061);
          float vapour=smoothstep(.21,.86,texture2D(mist,flow).r);
          gl_FragColor=vec4(1.,.24,.049,.28*light.x*g*vapour);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=s.add(a.planet,"Basalt fireflies",new yo,t,!1);return e.receiveShadow=!1,a.patches.register(e,19,58,{originY:-140,inner:132,sway:6.3}),e}const Pe=re.ember;function _o(a){const s=new le,o=new Y(a?1664:7362),t=a?[[0,.85,.18],[.59,1.023,.53],[.68,.892,.37],[.74,1.017,.67],[.94,.786,.98]]:[[0,.96,.18],[.42,1.027,.52],[.79,.965,.73],[.94,.951,.86],[1,.821,1.03]],e=a?7:6,n=new E,r=S(),l=Array.from({length:e},()=>o.between(.936,1.047)),i=a?[0,-.112,-.153,-.019,0,-.046,-.01]:[-.015,-.089,-.054,0,-.005,-.023];for(let h=0;h<t.length;h++){const[m,v,p]=t[h],w=h===t.length-1;for(let x=0;x<e;x++){const z=ne*(x+.5+o.between(-.027,.027))/e,y=v*l[x]+(w?i[x]*1.89:h>1?i[x]*.69:0),b=Math.cos(z)*y,M=Math.sin(z)*y,C=a?.152*b-.051*M:.027*b-.019*M,R=h?m*C+i[x]*(w?.37:.94):0;r.set(b+(a?.14:.055)*m,m+R,M);const k=p*o.between(.93,1.06),A=s.vertex(r,n.setRGB(k,w?1:0,0)),_=A+(x===e-1?1-e:1);h&&s.quad(A-e,A,_,_-e)}}const u=s.vertex(r.set(0,0,0),n.setScalar(.08)),g=s.vertex(r.set(0,a?.954:1.003,0),n.setRGB(1.08,1,1)),c=(t.length-1)*e;for(let h=0;h<e;h++){const m=(h+1)%e;s.idx.push(u,h,m,g,c+m,c+h)}const d=s.geometry.toNonIndexed(),f=d.attributes.uv;for(let h=0;h<s.idx.length;h+=3){const m=s.idx.slice(h,h+3),v=m.includes(g)||m.includes(u),p=m.some(w=>w%e===e-1);for(let w=0;w<3;w++){const x=m[w]%e;f.setXY(h+w,p&&x===0?e:x,v?-1:1)}}return d.computeVertexNormals(),d}const ta=[[-.95934,-.05215,.27739,9,1.72,12.6,1.6,-.153],[-.88612,-.23492,-.39951,8,2.13,9.6,-1.2,.13],[-.0224,-.99954,.02052,11,1.67,13.5,-1.6,.19],[-.28197,-.68785,.66885,6,2.29,7.2,1.1,.23],[.86406,-.498,-.07344,9,1.36,8.9,-.79,-.18],[.36229,-.14692,-.92041,9,1.81,14.5,.93,-.23],[-.74502,-.64262,.17888,10,1.04,10.9,-1.75,.154],[.80606,.438,-.39803,7,2.53,9.8,-1.3,.14],[.55324,-.52446,.6472,6,1.41,8.4,.62,-.11],[.46888,-.62538,-.62374,7,1.89,11.7,1.49,-.19],[-.33599,-.56108,-.75651,7,1.56,6.9,-.59,.07],[.10062,.44754,-.88859,9,1.32,8.7,1.32,-.124]];function xt(a){return Io("ember",a.x,a.y,a.z)}function Ao(a,s){return a.distanceToSquared(ve)>((61+s)/Pe)**2&&a.distanceToSquared(bo)>((44+s)/Pe)**2}function oa(a){const s=new ie,o=new ie,t=new ie,e=new Y(240143),n=new Y(6904),r=[],l=S(),i=S(),u=S(),g=S(),c=S(),d=S(),f=S(),h=S(),m=S(),v=S(),p=new E,w=new ze,x=new ke,z=new ke;function y(D,P){let j=P;for(let L=0;L<8;L++){const F=L*ne/8;if(d.copy(i).multiplyScalar(Pe).addScaledVector(c,(D+1.4)*Math.cos(F)).addScaledVector(g,(D+1.4)*Math.sin(F)).normalize(),j=Math.min(j,xt(d)),j<=-2.43)return-4.12}return j-1.69}function b(D,P,j,L,F,B,G,$=!1){if(i.copy(u).multiplyScalar(Pe).addScaledVector(c,D).addScaledVector(g,P).normalize(),!Ao(i,j+5.6))return;const J=xt(i);if(J<-1.95)return;const K=y(Math.max(j,L),J),H=Math.max(J+($?.4:.68),F)-K;f.copy(i).addScaledVector(c,B).addScaledVector(g,e.between(-.048,.043)).normalize(),m.crossVectors(c,f).normalize(),h.crossVectors(f,m),x.setFromRotationMatrix(w.makeBasis(h,f,m));const Z=$?e.between(-.38,.38):Math.floor(e.unit()*6)*ne/6+e.between(-.071,.071);x.multiply(z.setFromAxisAngle(ve,Z)),l.copy(i).multiplyScalar(Pe+K),v.set(j,H/f.dot(i),L),p.setRGB(e.unit(),G,e.unit()),($?o:s).put(l,x,v,p)}function M(D){u.copy(D),c.set(-D.z,0,D.x).normalize(),g.setScalar(0);for(let P=0;P<12;P++){f.copy(c).applyAxisAngle(D,P*ne/12);const j=xt(d.copy(D).multiplyScalar(Pe).addScaledVector(f,6.4).normalize());g.addScaledVector(f,j)}g.lengthSq()<.2&&g.copy(c),g.normalize(),c.crossVectors(D,g).normalize(),r.push(D.clone())}function C(D){l.copy(i).multiplyScalar(Pe+D),f.crossVectors(c,i).normalize(),h.crossVectors(i,f),x.setFromRotationMatrix(w.makeBasis(h,i,f))}function R(D,P,j,L,F,B){const G=xt(u),$=e.between(B?.68:.43,1),J=B?3:2,K=e.between(.12,.76);for(let Z=0;Z<J;Z++){const oe=D-Z%2;for(let ee=0;ee<oe;ee++){const ce=(ee+.5)/oe,W=2*ce-1,Q=W*oe*.835*P,O=(1.43*(Z-.54*(J-1))+L*W*W)*P,X=1-.48*(1-N(0,.16,Math.abs(K-ce))),te=(1-.39*W*W)*X*e.between(.75,1.16),ue=(Z===0?.26:Z===1&&B?.72:1)*te,Me=P*e.between(.991,1.091);e.unit()<(Z===0?.18:.044)||b(Q,O,Me,Me*e.between(.961,1.046),G+.49+j*ue,F+e.between(-.033,.032),$*e.between(.71,1))}}if(B)for(let Z=0;Z<5;Z++){const oe=(Z-2.2)*D*P*.39;b(oe,-P*2.31,2.03*P,.92*P,G+e.between(-2.2,.53),F*.52,$*.9,!0)}const H=[6,12,19][a.quality];for(let Z=0;Z<H;Z++){const oe=n.between(-.76,.76)*D*P;i.copy(u).multiplyScalar(Pe).addScaledVector(c,oe).addScaledVector(g,-P*2.2).normalize(),C(a.crust.height(i)+.04),t.put(l,x,v.setScalar(1),p.setRGB(n.unit(),n.unit(),n.unit()))}if(B)for(let Z=0;Z<7;Z++){const oe=(Z-3)*D*P*.18;for(let ee=0;ee<6;ee++){i.copy(u).multiplyScalar(Pe).addScaledVector(c,oe).addScaledVector(g,-P*(.54+ee*.67)).normalize();const ce=a.crust.height(i);if(ce<-2.88)break;if(!(ce>-1.33)){C(ce+.19);for(let W=0;W<2;W++)t.put(l,x,v.setScalar(1),p.setRGB(1+(Z*.387+W*.53)%1,n.unit(),n.unit()));break}}}}for(const[D,P,j,L,F,B,G,$]of ta)M(i.set(D,P,j).normalize()),R(L,F,B,G,$,!0);const k=S(),A=S();for(let D=0;D<1400&&r.length<129;D++){const P=e.between(-1,.86),j=e.azimuth(),L=Math.sqrt(1-P*P);if(i.set(Math.cos(j)*L,P,Math.sin(j)*L),!Ao(i,16)||r.some(G=>i.distanceToSquared(G)<(29/Pe)**2))continue;const F=xt(i);if(F<-.45)continue;let B=F;A.set(-i.z,0,i.x).normalize();for(let G=0;G<6;G++)k.copy(A).applyAxisAngle(i,G*ne/6).multiplyScalar(9.5).addScaledVector(i,Pe).normalize(),B=Math.min(B,xt(k));if(!(B>-1.5&&e.unit()<.72))if(M(i),B<-1.5&&e.unit()<.67)R(e.choose([4,5,6,7]),e.between(.87,1.79),e.between(3.3,8.7),e.between(-.94,.87),e.between(-.19,.19),!1);else{const G=e.choose([4,5,7]),$=e.between(.97,4.8),J=B<-1.4?.77:.31,K=e.between(1.8,4.1),H=e.between(-.23,.21);for(let Z=0;Z<G;Z++){const oe=(Z-(G-1)*.5)*K*1.11,ee=Math.sin(Math.PI*(Z+.5)/G)*$;b(oe,e.between(-1.5,1.53),K,K*e.between(.36,.73),F+ee*e.between(.54,1.16),H,J,!0)}}}const _={value:0},q={value:0},T=Zo(a,tt(Hn(_,q),331,678)),V=s.add(a.planet,"Basalt colonnades",_o(!1),T),I=o.add(a.planet,"Broken lava benches",_o(!0),T);for(const D of[V,I])a.record("ledge",D),a.patches.register(D,22,1/0,{originY:-Pe,inner:132,sway:0});const U=ea(a,t,_);a.updates.push((D,P,j)=>{const L=j*Pt(D.camera);V.visible=I.visible=L<698,U.visible=L<68,_.value=D.time,q.value=D.pulse})}function na(a,s){const o=new le,t=new Y(170),e=new E,n=20,r=31;function l(h,m){const v=30.8-9.5*m+h*.68,p=-15.8+h*6.9+.61*Math.sin(6*m+1)*(1-Math.abs(h)),w=N(.12,.42,Math.abs(h)),z=8.78-9.43*(1.36*m-.36*m*m)+1.7*w-22*(1-N(-.56,-.01,m))-16*N(.54,1,Math.abs(h));return S(v,z,p)}for(let h=0;h<=r;h++)for(let m=0;m<=n;m++){const v=m*2/n-1,p=h*1.78/r-.57,w=l(v,p);w.y+=t.between(-.53,.53)*N(.12,.51,Math.abs(v)),w.y=Math.max(-7.5,w.y);const x=o.vertex(w,e.setScalar(t.between(.67,1.11)),v,p);h&&m&&o.quad(x-n-2,x-1,x,x-n-1)}const i=[],u=n+1;for(let h=0;h<r;h++)i.push(h*u);for(let h=0;h<n;h++)i.push(r*u+h);for(let h=r;h>0;h--)i.push(h*u+n);for(let h=n;h>0;h--)i.push(h);const g=o.vertex(S(27.76,-8.7,-15.8),e.setScalar(.4),1,-1),c=i.map(h=>o.vertex(S(o.p[h*3],-8.7,o.p[h*3+2]),e,o.uv[h*2],o.uv[h*2+1]));for(let h=0;h<i.length;h++){const m=(h+1)%i.length;o.quad(i[m],i[h],c[h],c[m]),o.idx.push(c[m],c[h],g)}const d=new vt({uniforms:{...Lo.clone(Uo.fog),clock:s,pattern:{value:Ce()}},fog:!0,vertexColors:!0,vertexShader:`
      varying vec2 band;
      varying float k;
      #include <fog_pars_vertex>
      void main(){
        band=uv;
        k=color.r*(.42+.36*normal.y+.14*normal.z);
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      varying vec2 band;
      varying float k;
      uniform float clock;
      uniform sampler2D pattern;
      #include <fog_pars_fragment>
      void main(){
        vec2 p=band;
        vec4 cloud=texture2D(pattern,p*1.4);
        float u=p.x+.056*sin(p.y*11.+.6)+.16*(cloud.r-.5);
        float s=abs(u);
        vec4 lava=texture2D(pattern,vec2(1.73*u,p.y*.8-.126*clock+cloud.g*.05));
        vec4 ash=texture2D(pattern,p*vec2(2.7,1.41)-vec2(0.,clock*.071));
        float crack=1.-smoothstep(.02,.094,ash.b);
        float river=1.-smoothstep(.16,.32,s+.17*(cloud.r-.5));
        float flow=river*(.46+lava.r*1.3+crack*.3);
        flow+=.58*crack*smoothstep(.28,.89,lava.r);
        float cap=smoothstep(-.13,-.04,p.y)*smoothstep(.0,.15,1.-s);
        vec3 color=vec3(.102,.047,.062)*(.57+.46*cloud.g)*k;
        color+=vec3(1.64,.095+.129*flow*flow,.014)*flow*cap;
        color+=vec3(.226,.036,.008)*exp(-s*2.73)*cap;
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}),f=new ot(o.geometry.toNonIndexed(),d,1);return f.name="Molten spillway",a.site.add(f),f.castShadow=!0,a.record("ledge",f),f}function aa(a,s){const o=new Y(414),t=[95,213,368][a.quality],e=new Float32Array(t*3);for(let i=0;i<t;i++){const u=o.between(-24,24),g=o.sign()*(20.2+Math.sin(u*.2)*2.7+o.between(-2,2));e.set([g,o.unit(),u],i*3)}const n=new Oe;n.setAttribute("position",new we(e,3));const r=new vt({uniforms:{clock:s},transparent:!0,depthWrite:!1,blending:to,vertexShader:`
      uniform float clock;
      varying float fade;
      void main(){
        float t=fract(position.y+clock*.276);
        vec3 p=position;
        p.y=t*7.;
        p.x+=2.8*t+.42*sin(1.14*clock+p.z);
        p.z+=.37*cos(2.53*clock+p.x);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=min(13.,max(1.,59./length(eye.xyz)));
        fade=(1.-t)*(.81+.17*sin(11.*clock+p.z));
      }
    `,fragmentShader:`
      varying float fade;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.41,.12,fade*(1.-smoothstep(.0,.5,d)));
      }
    `}),l=new Mo(n,r);return l.name="Glints above the flow",a.site.add(l),l}function sa(a){const s=a.getAttribute("position"),o=[],t=S(),e=S(),n=S(),r=S();for(let l=0;l<s.count;l+=3)if(t.fromBufferAttribute(s,l),e.fromBufferAttribute(s,l+1),n.fromBufferAttribute(s,l+2),!(Math.max(t.y,e.y,n.y)>=0)){e.sub(t),n.sub(t);for(let i=0;i<=3;i++)for(let u=0;i+u<=3;u++)r.copy(t).addScaledVector(e,i/3).addScaledVector(n,u/3),o.some(g=>r.distanceToSquared(g)<1e-12)||o.push(r.clone())}return o}function ra(a){const s={value:0},o={value:0},t=new Y(3265),{site:e,planet:n,crust:r,quality:l}=a,i=new ie,u=new ie,g=new ie,c=new E,d=S(),f=S(),h=S(),m=()=>c.set(t.choose([3352886,3748413,5320241,6046530])),v=()=>c.set(t.choose([5387594,4862536,6379637,5071734,7356217]));function p(k,A,_,q){const T=r.ground(k,A),V=t.azimuth(),I=q;d.set(k,T-I*.4,A),u.put(d,se(V),f.set(I,I*.94,I*.84),m());for(let U=0;U<5;U++){const D=V+U*1.38,P=_*(U===0?1:t.between(.31,.72)),j=U===0?.17:t.between(-.46,.42),L=U?Math.cos(D)*I*.72:0,F=U?Math.sin(D)*I*.72:0;d.set(k+L,T-I*.19,A+F);const B=q*t.between(.46,.84);i.put(d,se(D,j*.52,j),f.set(B,P,B*2.21),v())}}for(const[k,A,_,q]of[[-26,-19,9,3.29],[-30,-16,12,4.2],[-23,-13,6,2.4],[-23,-8,4.6,2.8],[-27,2,11,3.3],[-25,8,5.6,2.3],[-24,13,10.4,3.8],[-18,18,7.2,2.9],[17,20,7.6,2.8],[25,8,12.8,3.8],[26,3,8.31,2.7],[26,-7,11.4,4.6],[27,-10.1,16.93,3.3],[26,-21.5,18.2,4.1],[25,-24.2,12,3.6],[18,-22,8.1,4.3],[16,-27,11.5,3.1],[-16,-26,8.8,3.3],[-20,-29,11,3.1]])p(k,A,_,q);for(let k=0;k<85;k++){const A=t.azimuth(),_=t.between(27,58),q=_*Math.sin(A),T=_*Math.cos(A);if(q>20&&q<37&&T>-21&&T<-9||r.ground(q,T)<-9)continue;const I=t.between(.81,3.82);p(q,T,I*t.between(1.8,4.3),I)}for(let k=0;k<127;k++){const A=t.sign()*t.between(8.2,28.5),_=t.between(2,21.6),q=t.between(.24,1.08),T=r.ground(A,_);u.put(d.set(A,T-q*.16,_),se(t.azimuth()),f.set(q,q*.51,q*.82),m())}const w=$o(376,!1),x=sa(w),z=S();for(let k=0;k<[286,492,720][l];k++){const A=t.azimuth(),_=t.between(-1,.91),q=Math.sqrt(1-_*_);h.set(Math.cos(A)*q,_,Math.sin(A)*q);const T=r.height(h);if(T<.86||h.dot(bo)>.962)continue;d.copy(h).multiplyScalar(re.ember+T-.46);const V=t.between(1.1,4.7),I=So(h,t.azimuth());f.set(V,V*t.between(1.3,2.7),V*1.76);let U=0;for(const D of x){z.copy(D).multiply(f).applyQuaternion(I).add(d);const P=z.length()-re.ember-r.height(z);P>-.19&&(U=Math.max(U,(P+.56)/(1-D.y)))}d.addScaledVector(h,-U),f.y+=U,g.put(d,I,f,v())}const y=i.add(e,"Obsidian fans",w,Zo(a,tt(Yo(w,s,o,l),357,691),!0)),b=u.add(e,"Vitrified bank",pt(238),tt(at(l),148,274));a.record("ledge",b),a.record("crystal",y),Xo(a,b,y,!1),a.patches.register(y,8,1/0,{inner:124}),a.patches.register(b,8,1/0,{inner:124});const M=na(a,s),C=g.add(n,"Glass desert",y.geometry,y.material,!1);a.record("crystal",C),a.patches.register(C,28,1/0,{originY:-140,inner:124});const R=aa(a,s);a.updates.push((k,A,_)=>{s.value=k.time,o.value=k.pulse;const q=A.length(),T=Pt(k.camera);y.visible=q*T<769,b.visible=q*T<312,M.visible=q*T<587,R.visible=q*T<86,C.visible=_*T<714}),oa(a)}function ia(){const a=new le,s=new Y(6549),o=19,t=S(),e=new E,n=Array.from({length:o},(c,d)=>{const f=(d+s.between(-.19,.19))*ne/o,h=.87+.16*Math.cos(3*f+.4)+s.between(-.09,.13),m=s.between(.3,.88)*(d%3!==1?.36:1);return{sin:Math.sin(f),cos:Math.cos(f),notch:h,tooth:m,tilt:.15*Math.cos(f+.86)+s.between(-.09,.08),shade:s.between(.76,1.21)}}),r=[[-.57,.37,7104428,.39],[-.5,.7,8492743,.7],[-.32,.79,6453162,.86],[-.21,.72,4411276,.94],[-.14,.95,8357557,1],[.06,1.02,10066622,.82],[.13,.91,7368854,.78],[.28,.94,9476031,.52],[.36,1.06,11644880,.45],[.49,.94,14081005,.2],[.548,.69,15132912,.05],[.56,.4,15001322,0]];for(let c=0;c<r.length;c++){const[d,f,h,m]=r[c];for(let v=0;v<o;v++){const{sin:p,cos:w,notch:x,tooth:z,tilt:y,shade:b}=n[v],M=f*(.29+.71*x)*s.between(.94,1.055),C=c===0?z:c===1?z*.36:0,R=d+m*(y+s.between(-.021,.021))-C;t.set(p*M+(.56-d)*.094,R,w*M*.96);const k=a.vertex(t,e.set(h).multiplyScalar(b)),A=c*o+(v+1)%o;c&&a.quad(k-o,A-o,A,k)}}for(const c of[!1,!0]){const d=c?o*(r.length-1):0,f=a.vertex(t.set(c?0:.1,c?.56:-.77,0),e.set(c?15001322:4541585));for(let h=0;h<o;h++){const m=d+h,v=d+(h+1)%o;c?a.idx.push(f,m,v):a.idx.push(f,v,m)}}const l=a.geometry.toNonIndexed(),i=l.getAttribute("normal"),u=i.clone(),g=S();l.computeVertexNormals();for(let c=0;c<i.count;c++)t.fromBufferAttribute(i,c),g.fromBufferAttribute(u,c),t.dot(g)>.32&&t.lerp(g,.32).normalize(),i.setXYZ(c,t.x,t.y,t.z);return l}function ca(a,s){const o=new gt({vertexColors:!0,roughness:.84,metalness:.1});o.customProgramCacheKey=()=>"sounding-shale";const t=`
    varying vec3 vStone;
    varying vec3 vFace;
    varying vec2 vGrain;
    varying float vLevel;
  `;return o.onBeforeCompile=e=>{e.uniforms.uGeode={value:Ce()},e.uniforms.uResonance=a,e.uniforms.uChorus=s,e.vertexShader=t+e.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vStone=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 axes=mat3(instanceMatrix);
        vec3 stretch=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
        vFace=normalize(axes*(normal/stretch));
        vec3 piece=sqrt(stretch)*position;
        vGrain=piece.xz+piece.y*vec2(.46,.21)+instanceMatrix[3].xz;
        vLevel=position.y;
      `),e.fragmentShader=t+`
        uniform sampler2D uGeode;
        uniform float uResonance,uChorus;
        vec4 quarry(vec3 p,vec3 w) {
          return w.x*texture2D(uGeode,p.zy)+w.y*texture2D(uGeode,p.xz)+w.z*texture2D(uGeode,p.xy);
        }
      `+e.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 w=vFace*vFace;
          w*=w;
          w/=max(.001,w.x+w.y+w.z);
          vec2 plane=vStone.xz+vStone.y*vec2(-.39,.63);
          vec4 shale=texture2D(uGeode,plane*.098);
          vec4 stone=quarry(vStone*.136+shale.rrr*vec3(.052,.03,-.042),w);
          vec4 sand=quarry(vStone*.693+stone.rrr*.067,w);
          vec4 grit=texture2D(uGeode,plane*2.67);
          // Finer material lodges in long grooves along the grain.
          vec2 grain=vGrain*vec2(.13,.38);
          vec4 seams=texture2D(uGeode,grain+vec2(.053,.104)*shale.r+vec2(-.027,.042)*stone.r);
          float exposedRock=smoothstep(.22,.69,.61*seams.r+.39*sand.r);
          float fracture=(1.-smoothstep(.026,.096,stone.b))*exposedRock;
          float hair=(1.-smoothstep(.04,.11,sand.b))*smoothstep(.36,.69,stone.r);
          float fleck=(1.-smoothstep(.045,.13,seams.b))*smoothstep(.54,.78,.62*stone.r+.38*sand.r);
          float crown=smoothstep(.4,.56,vLevel)*smoothstep(.32,.89,vFace.y);
          float silt=.55*shale.r+.34*stone.r+.11*grit.r;
          float bed=vStone.y*17.+vStone.z*2.48-vStone.x*2.11+8.2*shale.r+2.7*stone.r;
          float clarity=1.-smoothstep(1.7,5.2,fwidth(bed));
          float lines=.52+clarity*(.34*sin(bed)+.14*sin(bed*2.26+5.1*sand.r));
          float layers=1.-smoothstep(.09,.26,lines+.16*grit.r);
          float cleavage=vLevel+.27+.11*(sand.r-.5)+.23*(shale.r-.5)+.06*sin(bed*.46);
          float exposed=1.-smoothstep(.01,.23,abs(cleavage));
          float width=.032+.34*fwidth(cleavage);
          float core=(1.-smoothstep(.001,width,abs(cleavage)))*(.032/width);
          float frost=smoothstep(.56,.73,seams.r*.38+grit.g*.22+shale.r*.4);
          float dust=.24*stone.a+.38*seams.r+.23*sand.r+.15*grit.g;
          float wash=.19+.45*silt+.14*stone.a+.23*sand.r+.17*grit.g+.46*seams.r;
          wash+=(.34*lines-.18*layers)*(1.-.75*crown);
          wash*=1.-.63*fracture-.29*hair;
          diffuseColor.rgb*=wash*mix(vec3(.62,.74,.94),vec3(1.39,1.17,1.04),dust);
          diffuseColor.rgb+=(frost+.45*fleck)*vec3(.102,.19,.23)*(crown+.34);
          float hot=core*(.18+.82*dust)+exposed*(fracture*.74+hair*.44);
          hot+=fracture*(.07+.34*frost)+frost*hair*.28+fleck*(.18+.26*crown);
          float wave=.75+.25*sin(uResonance*.71+vStone.x*.88+vStone.z*.44+3.*silt);
          totalEmissiveRadiance+=vec3(.029,.53,1.23)*wave*(.39+uChorus)*hot;
          totalEmissiveRadiance+=vec3(.013,.022,.061)*exposed*(.66+.91*silt);
        `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=clamp(.56+.36*sand.r+.13*stone.a-.27*exposed-.11*frost,.28,.97);
        `).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          float relief=.016*(stone.r+.35*sand.r+.38*lines-.58*fracture-.09*hair+.71*seams.r);
          vec3 a=dFdx(vViewPosition), b=dFdy(vViewPosition);
          vec3 xAxis=cross(b,normal), yAxis=cross(normal,a);
          float det=dot(a,xAxis);
          vec3 slope=sign(det)*(dFdx(relief)*xAxis+dFdy(relief)*yAxis);
          normal=normalize(max(abs(det),1e-8)*normal+slope);
        `)},o}function la(){const a=new le,s=new Y(971),o=10,t=new E,e=Array.from({length:o},()=>s.between(.79,1.06)),n=[[-1.21,.19],[-.46,.65],[-.28,.77],[-.18,1.02],[.43,1],[.56,.89]];for(let l=0;l<n.length;l++)for(let i=0;i<o;i++){const u=i*ne/o,g=n[l][1]*e[i]*s.between(.97,1.05),c=n[l][0]+(l<4?.18:.03)*Math.sin(u*2.72+.32),d=S(Math.sin(u)*g+.08*c,c,Math.cos(u)*g-c*.04),f=[7366573,6518693,7769267,5858190,10661074,15068657][l],h=a.vertex(d,t.set(f).multiplyScalar(s.between(.77,1.17)),i/o,l/5),m=l*o+(i+1)%o;l>0&&a.quad(h-o,m-o,m,h)}for(const l of[!1,!0]){const i=a.vertex(S(0,l?.56:-1.17,0),t.set(l?15068657:7366573),.5,Number(l)),u=l?(n.length-1)*o:0;for(let g=0;g<o;g++){const c=(g+1)%o;l?a.idx.push(i,u+g,u+c):a.idx.push(i,u+c,u+g)}}const r=a.geometry.toNonIndexed();return r.computeVertexNormals(),r}function ua(a,s,o){const t=new Y(334),e=new Float32Array(o*3);for(let i=0;i<o;i++){const u=t.azimuth(),g=t.between(20,37);e.set([Math.cos(u)*g,t.unit()*26,Math.sin(u)*g],i*3)}const n=new Oe;n.setAttribute("position",new we(e,3));const r=new vt({uniforms:{clock:a,pulse:s},transparent:!0,depthWrite:!1,blending:to,vertexShader:`
      varying float fade;
      uniform float clock,pulse;
      void main(){
        vec3 p=position;
        float q=fract(p.y/26.+clock*.031);
        p.y=q*27.-4.;
        p.xz+=vec2(sin(q*6.+p.z),cos(q*6.+p.x));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        fade=(.22+.61*pulse)*sin(q*3.14)*(.6+.4*cos(clock*2.17+position.y));
        gl_Position=projectionMatrix*eye;
        gl_PointSize=min(8.,max(1.,74./length(eye.xyz)));
      }
    `,fragmentShader:`
      varying float fade;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(.26,.77,.94,fade*(1.-smoothstep(0.,.5,length(p))));
      }
    `}),l=new Mo(n,r);return l.name="Dust in the standing field",l}function fa(a){const{site:s,planet:o,quality:t,crust:e}=a,n={value:0},r={value:0},l=new Y(7105),i=new E,u=new ie,g=new ie,c=new ie,d=new ie,f=new ie,h=new ke,m=S(),v=S(),p=S(),w=()=>i.set(l.choose([3749711,7630473,4604261,4408670])),x=()=>i.set(l.choose([5147054,7883947,4812714,2903689]));for(let q=0;q<72;q++){const T=l.azimuth(),V=l.between(-1,.74),I=Math.sqrt(1-V*V);p.set(Math.sin(T)*I,V,Math.cos(T)*I);const U=l.between(2,9.4),D=re.rift+l.between(8.6,26.4)+U*.62;m.copy(p).multiplyScalar(D),h.copy(So(p,l.azimuth())).multiply(se(0,l.between(-.47,.47),l.between(-.57,.57))),v.set(U,.98*U,.79*U),g.put(m,h,v,i.set(l.choose([9604552,12170190,6252964])));for(let P=0;P<4;P++){const j=S(l.between(-8,8),l.between(-7,7),l.between(-9,9)).add(m);f.put(j,se(l.azimuth(),l.azimuth()),v.setScalar(l.between(.24,1.74)),w())}}function z(q,T,V,I){const U=e.ground(q,T),D=l.azimuth();m.set(q,U-I*.29,T),u.put(m,se(D),v.set(V,I,V*.78),w());for(let P=0;P<7;P++){const j=P*2.39996;m.set(q+V*.56*Math.cos(j),U-I*.19,T+V*.56*Math.sin(j));const L=I*l.between(.97,1.91),F=V*l.between(.19,.58);d.put(m,se(j,l.between(-.26,.26),l.between(-.46,.46)),v.set(F,L,F*1.43),x())}}for(let q=0;q<38;q++){const T=l.azimuth(),V=l.between(25.1,34.2),I=Math.sin(T)*V,U=Math.cos(T)*V;if(Math.abs(I)<12&&U<0||I>16&&U<0&&U>-18)continue;const D=l.between(1.1,4.2);z(I,U,D*.72,D)}for(const[q,T,V,I]of[[-24,-14,3.8,6.1],[-26,-21,5.2,7.1],[-19,-23,4.1,5.2],[-18,-27,3.9,4.8],[16,-23,3.1,5.2],[22,-21,4.1,7.7],[24,-16,2.2,3.4],[-24,6,2.9,5],[18,19,4.1,3.5],[12,26,5,6],[-12,27,3,3.4]])z(q,T,V,I);for(const[q,T,V,I]of[[24,.61,-7,2.35],[28.4,1.76,-10.3,2.53],[32.9,3.09,-13.5,2.65],[37.5,4.51,-17,3.01],[43.1,5.9,-20.7,4.65]]){const U=I*.83;c.put(m.set(q,T-U*.56,V),se(q*.84),v.set(I,U,I),i.set(11385310))}for(let q=0;q<9;q++){const T=1.71+q*.22;m.set(43.1+Math.cos(T)*2.67,4.5,-20.7+Math.sin(T)*2.67),d.put(m,se(T,.12,.23),v.set(.77,l.between(2.8,6.5),.92),x())}const y=g.add(o,"Detached crust",la(),tt(ca(n,r),1220,2260),!1),b=f.add(o,"Satellite fragments",new Go(1),tt(at(t),287,487),!1),M=c.add(s,"Suspended shoals",ia(),y.material),C=u.add(s,"Violet escarpment",pt(48),tt(at(t),252,501)),R=d.add(s,"Ice spires",$o(51,!0),tt(Yo("quartz",n,r,t),298,581)),k={amplitude:.016,rate:.084},A={amplitude:.043,rate:.071};a.record("ledge",y,k),a.record("satellite",b,A),a.record("ledge",M),a.record("ledge",C),a.record("crystal",R),Xo(a,C,R,!0),a.patches.register(R,8,1/0,{inner:62}),a.patches.register(C,8,1/0,{inner:62}),a.patches.register(y,33,1/0,{originY:-86,sway:3,inner:62}),a.patches.register(b,18,1/0,{originY:-86,sway:6.4,inner:62});const _=ua(n,r,[180,380,550][t]);s.add(_),a.updates.push((q,T,V)=>{n.value=q.time,r.value=q.pulse;const I=Pt(q.camera),U=T.length()*I;R.visible=U<646,M.visible=U<845,C.visible=U<558,_.visible=U<93,b.visible=V*I<532,y.visible=V*I<2300,b.rotation.y=A.amplitude*Math.sin(q.time*A.rate),y.rotation.y=k.amplitude*Math.sin(q.time*k.rate)})}function ha(a){const s=new le,o=a?[[-.97,.31],[-.18,.92],[.79,.52],[.95,-.38],[-.31,-.95]]:[[-.96,.18],[-.57,.88],[.74,.73],[.93,-.42],[-.62,-.78]],t=new E,e=o.length;for(let r=0;r<3;r++){const l=[.8,1,a?.74:.56][r];for(let i=0;i<e;i++){const[u,g]=o[i],c=[-.42,.39+.19*u-.13*g,.83+.17*u-.06*g][r],d=s.vertex(S(u*l+r*.055,c,g*l),t.setScalar([.19,.82,1.18][r]),i,r);if(r){const f=r*e+(i+1)%e;s.quad(d-e,f-e,f,d)}}}const n=e*2;for(let r=1;r<e-1;r++)s.idx.push(0,r+1,r,n,n+r,n+r+1);return s.geometry}const yt=S(),Je=S(),qt=S(),Gt=S(),zt=S(),go=S(),da=new ze,Ro=new ke,ma=new ke,pa=S(),Re=S(),so=S(),Po=S(),bt=new E;function ga(a,s,o,t){yt.copy(Je).multiplyScalar(s+o),qt.set(-Je.z,0,Je.x).normalize(),Gt.crossVectors(qt,Je);const e=t*.8,n=a.crust.height(zt.copy(yt).addScaledVector(qt,e)),r=a.crust.height(zt.copy(yt).addScaledVector(qt,-e)),l=a.crust.height(zt.copy(yt).addScaledVector(Gt,e)),i=a.crust.height(zt.copy(yt).addScaledVector(Gt,-e));go.copy(Je).addScaledVector(qt,(r-n)/(2*e)).addScaledVector(Gt,(i-l)/(2*e)).normalize();const u=go.dot(Je);return u>.49&&u*(Math.abs(n+r-2*o)+Math.abs(l+i-2*o))<.005+t*.17}const va=[7239837,3685990,9410986,6642053,4806017],wa=[5256259,2437188,7749689,3745847,6570571],xa=new E(14279917),ba=new E(5611721),ya=new E(10372912),Et=1.38;function Ma(a,s,o,t,e,n,r){const l=s==="rift",i=re[s],u=new Y(Math.imul(o+7,l?967393707:321695515)),g=Math.round(i*i*(e-t)*r*(l?.5:.34)),c=[],d=[],f=[];for(let h=0;h<g;h++){const m=u.between(t,e);if(m>Math.cos((l?43:55)/i))continue;const v=n+r*u.unit(),p=Math.sqrt(1-m*m);if(Re.set(Math.cos(v)*p,m,Math.sin(v)*p).multiplyScalar(i),!l&&Re.dot(bo)>i*.988)continue;const w=xe(Re.x*.12,Re.y*.12,Re.z*.12),x=xe(Re.y*.36,Re.z*.36,Re.x*.36);if(u.unit()>.69+.59*w+.23*x)continue;so.set(-Re.z,0,Re.x).normalize(),Po.crossVectors(Re,so).normalize();const z=x*1.9+w*1.3+u.between(-.66,.66),y=u.choose([1,2,3,4,5]),b=u.choose(l?va:wa),M=.115+.32*u.unit()**1.8;for(let C=0;C<y;C++){const R=C?M*u.between(.19,.53):M;if(R<.043)continue;const k=u.azimuth(),A=C?(M+R)*u.between(.78,2.55):0;Je.copy(Re).addScaledVector(so,A*Math.cos(k)).addScaledVector(Po,A*Math.sin(k)).normalize();const _=a.crust.height(Je);if(!l&&_<-2.35||!ga(a,i,_,R))continue;const q=N(3,-5.5,_);bt.set(b),l?(bt.lerp(xa,N(1,10,_)*u.between(.16,.69)),bt.lerp(ba,q*u.between(.03,.58))):bt.lerp(ya,.47*N(.7,-2,_)),bt.multiplyScalar(u.between(.47,1.19));const T=l&&u.unit()<.14,V=R*u.between(T?.18:.36,T?.41:.9),I=Math.min(.294,R*(T?u.between(.75,1.52):u.between(.18,l?.77:.59)));Ro.setFromUnitVectors(ve,go).multiply(ma.setFromAxisAngle(ve,z+u.between(-.7,.7)+u.choose([0,Math.PI]))),da.compose(yt,Ro,pa.set(R,I,V)).toArray(c,c.length),bt.toArray(d,d.length),f.push(.4+.6*N(.055,.31,R))}}return{matrices:c,colors:d,ranges:f}}function za(a,s){const o=s==="rift",t=re[s],e=[11,16.5,21][a.quality],n=new nt;n.name="Loose geology",a.planet.add(n);const r=new gt({vertexColors:!0,flatShading:!0,roughness:o?.46:.27,metalness:o?.28:.62}),l=new Ae({color:o?198164:918282,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,map:No()}),i={uScreeExtent:{value:e},uScreeGrowth:{value:0},uScreeTime:{value:0},uScreeSun:{value:S()},uScreeIce:{value:Number(o)},uScreeRadius:{value:t},uScreePulse:{value:0},uScreeMap:{value:Ce()}},u=`
    #include <begin_vertex>
    vec3 site=instanceMatrix[3].xyz;
    float breadth=length(instanceMatrix[0].xyz);
    float farLimit=uScreeExtent*(.4+.6*smoothstep(.055,.31,breadth));
    float distanceToEye=length(cameraPosition-(modelMatrix*instanceMatrix[3]).xyz);
    float growth=uScreeGrowth*(1.-smoothstep(.61*farLimit,farLimit,distanceToEye));
    transformed*=growth;
  `,g=`uniform float uScreeExtent,uScreeGrowth;
`;l.onBeforeCompile=M=>{Object.assign(M.uniforms,i),M.vertexShader=g+M.vertexShader.replace("#include <begin_vertex>",u)};const c=`
    varying vec4 vRock;
    varying vec4 vMineral;
    uniform float uScreeIce,uScreeRadius;
  `;r.onBeforeCompile=M=>{Object.assign(M.uniforms,i),M.vertexShader=g+c+`uniform float uScreeTime;uniform vec3 uScreeSun;
`+M.vertexShader.replace("#include <begin_vertex>",u+`
      float split=fract(dot(site,vec3(7.61,-3.42,9.42)));
      float fault=fract(4.34*split+uv.x*.39);
      float rim=uv.y*.5;
      // The cleavage varies from a broad table to a sharp ridge.
      transformed.xz*=(.87+fault*.26)*mix(1.,.54+.74*split,smoothstep(.5,1.,rim));
      transformed.x+=growth*(split-.5)*rim*.37;
      transformed.y+=growth*rim*(fault-.5)*.116;
      float thickness=length(instanceMatrix[1].xyz);
      float loose=uScreeIce*step(.86,split)*step(thickness,.082)*step(breadth,.164);
      float beat=.5+.5*sin(dot(site,vec3(.86,-.63,.17))+uScreeTime*(1.03+.67*split));
      transformed.y+=growth*loose*(.42+(.012+.036*beat)/max(thickness,.001));
      float day=smoothstep(-.29,.1,dot(normalize(site),uScreeSun));
      vRock=vec4(position.y,split,day,loose);
      vMineral=vec4(position.xz*.26+vec2(.06,.13)*position.y+site.xy*.075,
                    length(site)-uScreeRadius,breadth*growth);
    `),M.fragmentShader=c+`uniform sampler2D uScreeMap;uniform float uScreePulse;
`+M.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec4 dust=texture2D(uScreeMap,vMineral.xy);
        float level=vMineral.z;
        float bevel=smoothstep(.18,.44,vRock.x)*(1.-smoothstep(.49,.74,vRock.x));
        float nick=1.-smoothstep(.014,.078,dust.b);
        float grain=.46+.54*dust.r+.42*dust.g+.12*dust.a-.19*nick;
        float night=1.-vRock.z;
        diffuseColor.rgb*=grain*(1.-night*.76);
        float seam=1.-smoothstep(.54,1.28,abs(vRock.x-.21)*10.+dust.b);
        float bank=1.-smoothstep(-2.75,1.38,level);
        vec3 inner=mix(vec3(.96,.096,.018),vec3(.048,.66,1.13),uScreeIce);
        float vein=(.42+.58*dust.a)*(.4+.6*vRock.y);
        float trace=(.033+.22*night+.41*bank+.54*vRock.w)*(.72+.53*uScreePulse);
        float flow=mix(1.-smoothstep(-2.55,-.55,level),1.-smoothstep(-12.,-3.,level),uScreeIce);
        float reflected=flow*(.19+.57*(1.-smoothstep(.04,.67,vRock.x)));
        totalEmissiveRadiance+=inner*(vein*trace*(.27*bevel+1.36*seam+.085+.16*nick)+reflected*grain);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor+=.13*nick+.24*(dust.g-.47);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Scuffed facets carry the same fracture grain as the glass plain.
        // Taper the relief before the individual pits become subpixel.
        float chip=(.011*dust.r+.004*dust.g-.007*nick)*vMineral.w;
        float detail=1.-smoothstep(.009,.039,length(fwidth(vMineral.xy)));
        vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition);
        vec3 r1=cross(b,normal), r2=cross(normal,a);
        float det=dot(a,r1);
        vec3 grad=sign(det)*(dFdx(chip)*r1+dFdy(chip)*r2);
        normal=normalize(max(1.e-8,abs(det))*normal+detail*grad);
      `).replace("#include <opaque_fragment>",`
        outgoingLight*=.23+.77*smoothstep(-.09,.49,vRock.x);
        float glancing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=inner*glancing*(.009+.044*trace)*grain;
        #include <opaque_fragment>
      `)};const d=Math.ceil(Math.PI*(e+Et)**2*1.8),f=new ot(ha(o),r,d),h=new ot(new yo(3.9,3.9).rotateX(-Math.PI*.5),l,1);h.instanceMatrix=f.instanceMatrix.setUsage(Fe),f.instanceColor=new Dt(new Float32Array(d*3),3).setUsage(Fe),f.name=o?"Silver cleavage":"Vitreous clinker",h.name="Contact shade",h.renderOrder=-5,f.receiveShadow=!0,h.frustumCulled=f.frustumCulled=!1,n.add(f,h);const m=Math.ceil(Math.PI*t/5),v=Math.PI/m,p=(e+Et)*(o?1.2:1.05)+7,w=1-.5*(p/t)**2,x=Math.ceil(p/(t*v))+1,z=S();let y=new Map;function b(M,C){if(M.distanceToSquared(z)<Et**2)return;z.copy(M);const R=new Map,k=Math.floor(Math.acos(_t.clamp(C.y,-1,1))/v);let A=0;for(let _=Math.max(0,k-x);_<=Math.min(m-1,k+x);_++){const q=(_+.5)*v,T=Math.cos(q),V=Math.sin(q),I=Math.cos((_+1)*v),U=Math.cos(_*v),D=Math.round(ne*V/v),P=ne/D;for(let j=0;j<D;j++){const L=(j+.5)*P;if(C.y*T+V*(C.x*Math.cos(L)+C.z*Math.sin(L))<w)continue;const F=_*256+j,B=y.get(F)??Ma(a,s,F,I,U,j*P,P);R.set(F,B);const{matrices:G,colors:$,ranges:J}=B;for(let K=0;K<J.length&&A<d;K++)if(zt.fromArray(G,K*16+12),!(M.distanceToSquared(zt)>(e*J[K]+Et)**2)){for(let H=0;H<16;H++)f.instanceMatrix.array[16*A+H]=G[K*16+H];for(let H=0;H<3;H++)f.instanceColor.array[3*A+H]=$[K*3+H];A++}}}y=R,h.count=f.count=A;for(const _ of[f.instanceMatrix,f.instanceColor])_.clearUpdateRanges(),A&&(_.addUpdateRange(0,A*_.itemSize),_.needsUpdate=!0)}return{group:n,refresh:b,uniforms:i,stones:f}}function Sa(a,s){const o=re[s],t=s==="rift"?31:44,e=S(),n=S();let r;a.updates.push((l,i,u)=>{if(r&&(r.group.visible=!1),u>37||i.lengthSq()<t*t)return;e.copy(i),e.y+=o,n.copy(e).normalize();const g=o*Math.sqrt(Math.max(0,2*(1-n.y)));if(g<=t)return;const c=u-a.crust.height(n);if(c>=18)return;r??=za(a,s);const d=r.uniforms;d.uScreeGrowth.value=N(t,t+13,g)*(1-N(6.8,18,c)),d.uScreeTime.value=l.reduced?0:l.time,d.uScreePulse.value=l.pulse,d.uScreeSun.value.copy(l.sun),r.refresh(e,n),r.group.visible=r.stones.count>0})}function ka(){const a=new le,s=new E,o=S(),t=new Y(882);for(let e=0;e<6;e++){const n=e*2.399963,r=Math.cos(n),l=Math.sin(n),i=t.between(.51,1.17),u=t.between(.24,.94),g=a.p.length/3;for(let c=0;c<=10;c++){const d=c/10,f=.09*(.46+Math.sin(d*Math.PI)*.62)*(c%2?.69:1.36),h=u*d*(.5+.29*Math.cos(d*5.4+n)),m=r*h+Math.sin(d*8+n)*.063,v=l*h+Math.cos(d*6+n)*.086,p=n+Math.sin(d*8+n)*.58,w=Math.cos(p),x=Math.sin(p);for(let z=-1;z<=1;z+=2){const y=i*(d-.015+z*.016*(c%2?1:-1));o.set(m+x*f*z,y,v-w*f*z);const b=d**2.9;s.setRGB(.15+.86*b,.16+.79*b,.25+.92*b),a.vertex(o,s,(z+1)*.5,d)}c&&a.quad(g+c*2-2,g+c*2-1,g+c*2+1,g+c*2)}}return a.geometry}function Ca(a){const s=new Ae({side:Te,vertexColors:!0});return s.onBeforeCompile=o=>{o.uniforms.flowTime=a,o.vertexShader=`uniform float flowTime;varying vec2 vein;varying float phase;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 base=instanceMatrix[3].xyz;
        float t=flowTime*.71+.16*base.x+.087*base.z;
        transformed.x+=uv.y*(.28*sin(t+2.3*uv.y)+.17);
        transformed.z+=uv.y*.15*cos(t+2.8*uv.y);
        vein=uv;
        phase=sin(1.16*t+uv.y*4.);
      `),o.fragmentShader=`varying vec2 vein;varying float phase;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        float rim=pow(abs(vein.x-.5)*2.,2.);
        float glow=(.58+.41*phase)*smoothstep(.55,.97,vein.y);
        outgoingLight*=.48+.61*rim+glow*2.;
        outgoingLight+=vec3(.12,.82,.81)*glow*step(.63,rim);
        #include <opaque_fragment>
      `)},s}function _a(){const a=new le,s=new E,o=S();for(const e of[-1,1]){const n=a.p.length/3;for(let r=0;r<=15;r++){const l=r/15,i=(.093+.91*Math.sin(l*Math.PI)**.71)*(.99-.49*Math.sin(l*ne));for(let u=0;u<=7;u++){const g=u/7;o.set(e*i*g,(.076+.087*Math.sin(l*Math.PI))*(1-g)**2,.84-1.61*l+.13*Math.sin(g*2.9));const c=r%3===1&&u>3;if(s.setRGB(.038,.111,.184).lerp(new E(7202526),u===7?.91:c?.54:.15),a.vertex(o,s,g,l),r&&u){const d=n+r*8+u;a.quad(d-9,d-8,d,d-1)}}}}const t=Array.from({length:13},(e,n)=>S(0,.095-.012*n,-.67-n*.112));a.tube(t,t.map((e,n)=>.041-.0025*n),5,new E(7790036),new Y(184));for(const e of[-1,1])a.tube([S(.081*e,.071,.68),S(.147*e,.12,.84),S(.21*e,.18,.92)],[.052,.026,.008],5,new E(16766848),new Y(175));return a.geometry}function Aa(a,s){const o=new Ae({vertexColors:!0,side:Te});o.onBeforeCompile=r=>{r.uniforms.finTime=s,r.vertexShader=`uniform float finTime;
`+r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float t=finTime*2.17+instanceMatrix[3].x*.43+position.z;
        transformed.y+=pow(abs(position.x),1.48)*.32*sin(t-abs(position.x)*1.39);
        transformed.x+=smoothstep(.53,2.2,-position.z)*.21*sin(t-position.z*.49);
      `)};const t=6,e=new ot(_a(),o,t);e.name="Crown rays",e.instanceMatrix.setUsage(Fe),e.boundingSphere=new Rt(S(0,-7,-13),30),a.add(e);const n=new Eo;return()=>{for(let r=0;r<t;r++){const l=r%2?1:-1,i=Math.floor(r*.5),u=s.value*.188+i*.38+l*1.9,g=4.81+i*.65;n.position.set(l*(15+g*Math.cos(u)),l>0?-3.39+.39*Math.sin(u*2+i)-i*.245:-6.81+1.14*Math.sin(u*2+i)-i*.51,-12+g*Math.sin(u)),n.rotation.set(.086*Math.cos(u),-l*u,.24*Math.sin(u+i),"YXZ"),n.scale.setScalar(1.08-.17*i),n.updateMatrix(),e.setMatrixAt(r,n.matrix)}e.instanceMatrix.needsUpdate=!0}}function Ra(a){const s=new Y(84),o=30,t=[],e=[],n=[];for(let u=0;u<o;u++){const g=s.between(-24,13),c=s.between(-25,9),d=u*4;for(let f=0;f<4;f++)t.push(g,-.98,c),e.push(f%2,f<2?0:1);n.push(d,d+1,d+2,d+2,d+1,d+3)}const r=new Oe;r.setAttribute("position",new Ge(t,3)),r.setAttribute("uv",new Ge(e,2)),r.setIndex(n),r.boundingSphere=new Rt(S(0,-8,-8),40);const l=new vt({transparent:!0,depthWrite:!1,side:Te,forceSinglePass:!0,blending:to,uniforms:{t:a,pattern:{value:Ce()}},vertexShader:`
      varying vec2 ab;
      varying float k;
      uniform float t;
      void main(){
        vec3 origin=(modelMatrix*vec4(position,1.)).xyz;
        vec3 side=vec3(11.,-18.,5.);
        vec3 ray=origin+side*uv.y;
        vec3 right=normalize(cross(side,cameraPosition-origin));
        ray+=right*(uv.x-.5)*(2.9+uv.y*4.4);
        ab=uv;
        float d=length(ray-cameraPosition);
        k=.5+.32*sin(t*.74+position.z)+.17*cos(t*.47+position.x);
        k*=1.-smoothstep(15.,31.,d);
        gl_Position=projectionMatrix*viewMatrix*vec4(ray,1.);
      }
    `,fragmentShader:`
      uniform sampler2D pattern;
      uniform float t;
      varying vec2 ab;
      varying float k;
      void main(){
        float edge=1.-smoothstep(.01,.5,abs(ab.x-.5));
        float caustic=texture2D(pattern,vec2(ab.x*.47+t*.042,ab.y*.086)).r;
        float fade=smoothstep(.0,.14,ab.y)*(1.-ab.y);
        gl_FragColor=vec4(.28,.85,.87,.14*edge*caustic*fade*k);
      }
    `}),i=new At(r,l);return i.name="Scattered shafts",i}function Pa(a){const{quality:s,site:o,crust:t}=a,e=new nt;e.name="Pelagic garden",o.add(e);const n=new Y(347),r=new ie,l=new ie,i={value:0},u=S(),g=S(),c=new E;for(let m=0;m<[157,259,407][s];m++){const v=n.azimuth(),p=n.between(11,43),w=p*Math.sin(v),x=p*Math.cos(v)-5;if(Math.abs(w)<9.35&&x<20&&x>-21)continue;const z=t.ground(w,x),y=n.between(2.36,w>9&&w<38&&x>-28&&x<6?4.46:9.4);if(c.set(n.choose([1616546,5012386,1621944,5620138,15105384])),g.set(n.between(.9,2.8),y,n.between(.9,2.8)),r.put(u.set(w,z-.17,x),se(n.azimuth()),g,c),m%2)continue;const b=n.between(.6,3.4),M=n.between(.46,4);u.set(w,z-.71,x);const C=n.azimuth();g.set(b,M,.81*b),c.set(n.choose([6768471,2640197,4345969])),l.put(u,se(C),g,c),M>2.1&&a.solids.push({center:[w,u.y+M*.48,x],size:[1.34*b,M,1.18*b],yaw:C})}const d=r.add(e,"Luminous glass kelp",ka(),Ca(i),!1);a.patches.register(d,7,1/0,{sway:1.4}),l.add(e,"Vent rock",pt(285),at(s),!1);const f=Aa(e,i),h=Ra(i);e.add(h),a.updates.push((m,v,p)=>{e.visible=v.length()<74&&p<24,e.visible&&(i.value=m.time,h.visible=p<-.25,f())})}const{cos:ft,sin:Qe}=Math,je=re.tide;function qa(){const a=new le,s=new E,o=S(),t=[[-.795,-.164,.021],[-.694,-.112,.053],[-.578,-.063,.073],[-.474,-.02,.094],[-.369,.014,.111],[-.253,.026,.129],[-.124,.032,.134],[.098,.052,.159],[.259,.041,.122],[.417,.088,.025]],e=7;for(let n=0;n<t.length;n++){const[r,l,i]=t[n];for(let u=0;u<e;u++){const g=u*ne/e,c=n===8||n===5||n===3||n===1,d=u===1||u===e-1;if(s.set(d?14221311:c?16749388:4624287).multiplyScalar(d?1.8:.64+.28*ft(g)),a.vertex(o.set(r,l+1.04*i*ft(g),i*Qe(g)),s,d?1:.2,0),n){const f=n*e+u,h=n*e+(u+1)%e;a.quad(f-e,f,h,h-e)}}}for(const n of[-1,1]){const r=a.vertex(o.set(.29,.076,.082*n),s.set(16762266)),l=a.vertex(o.set(.5,.056,.191*n),s.set(7516093)),i=a.vertex(o.set(.756,.127,.326*n),s.set(16773585),1),u=a.vertex(o.set(.5,.026,.191*n),s.set(16763016),1);a.idx.push(r,l,u,u,l,i);const g=a.p.length/3;for(const[c,d,f]of[[-.058,-.004,0],[.031,-.038,0],[.047,.034,0],[-.028,.055,0],[0,0,.058]])a.vertex(o.set(.283+c,.109+d,n*(.107+f)),s.set(600626));for(let c=0;c<4;c++)a.idx.push(g+c,g+(c+1)%4,g+4);for(let c=0;c<5;c++){const d=.172-c*.14,f=a.vertex(o.set(d,-.044,.067*n),s.set(3573142));a.vertex(o.set(d-.068,-.173,.163*n),s.set(16763795),1),a.vertex(o.set(d-.194,-.197,.093*n),s.set(7260642)),a.idx.push(f,f+1,f+2)}}for(let n=-1;n<=1;n++){const r=a.vertex(o.set(-.69,-.105,0),s.set(2319218));a.vertex(o.set(-1.061,-.199+n*.124-.119,-.056),s.set(4437967),1),a.vertex(o.set(-1.163+.12*Math.abs(n),-.164+n*.182,.024),s.set(16757629),1),a.vertex(o.set(-1.05,-.151+n*.124+.083,.076),s.set(16767389)),a.quad(r,r+1,r+2,r+3)}return a.geometry}const Va=`
uniform float uSchool;
attribute float rhythm;
`;function Fa(a){const s=new Ae({vertexColors:!0,side:Te}),o={value:0};s.onBeforeCompile=M=>{M.uniforms.uSchool=o,M.vertexShader=Va+M.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float jt=uSchool*11.+rhythm;
      float flex=max(0.,-position.x-.146);
      transformed.z+=sin(jt-3.1*flex)*.43*flex*flex;
      transformed.y+=.16*flex*sin(jt*.79-1.3*flex);
      transformed.y+=.12*max(0.,position.x-.29)*cos(jt*.57);
      float spark=pow(max(0.,sin(.32*jt+position.x*.42)),6.);
      vColor.rgb*=.71+uv.x*(.52+spark*.57);
    `)};const t=[14,20,26][a.quality],e=new ot(qa(),s,t*13),n=new Dt(new Float32Array(t*13),1);e.geometry.setAttribute("rhythm",n.setUsage(Fe)),e.name="Silver shrimp",e.instanceMatrix.setUsage(Fe),e.frustumCulled=!1,e.visible=!1,a.planet.add(e);const r=[],l=new Y(10741),i=1536,u=S(),g=S(),c=S(),d=S(),f=S(),h=S(),m=S(),v=S(),p=S(),w=(M,C,R,k)=>{r.push(M.x*je,M.y*je,M.z*je,C,R,k)};for(let M=0;M<i;M++){const C=1-(2*M+1)/i;if(C>1-34**2/(2*je*je))continue;const R=M*2.3999632+l.between(-.012,.012),k=Math.sqrt(1-C*C);w(u.set(ft(R)*k,C,Qe(R)*k),l.between(.34,.82),l.azimuth(),l.between(.24,.56))}w(u.set(13.91,je,-12.34).normalize(),.683,.3,.51),w(u.set(-12.91,je,-5.1).normalize(),.44,1.3,.32);const x=Array.from({length:t},(M,C)=>({lag:C/t*1.38+l.between(-.12,.11),width:l.between(2.67,5.04),lift:l.between(-1.18,1.36),turns:l.azimuth(),len:l.between(.058,.122)})),z=new ze,y=S(),b=new E;return{mesh:e,update(M,C,R){p.copy(C),p.y+=je;const k=o.value=(M.elapsed??M.time)*(M.reduced?.35:1),A=.44+.56*M.pulse,_=M.singer,q=_?Qe(_.heading):0,T=_?ft(_.heading):0;let V=0;for(let I=0;I<r.length;I+=6){if(g.fromArray(r,I),g.distanceToSquared(p)>30**2)continue;u.copy(g).normalize(),c.set(-u.z,0,u.x),c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize(),d.crossVectors(u,c);const U=r[I+3],D=r[I+5],P=r[I+4]+k*D,j=-a.crust.height(u),L=I>=r.length-12?18*U:j*U,F=(.51+.43*A)*(.55+.45*N(-.35,.33,u.dot(M.sun)));for(const B of x){const G=P-B.lag+.17*Qe(k*1.2+B.turns),$=B.turns+k*1.632,J=B.width+.27*Qe($);f.copy(g).addScaledVector(c,J*ft(G)).addScaledVector(d,J*Qe(G)),f.addScaledVector(u,-L+B.lift+.39*Qe($));const K=f.distanceTo(p);if(K>19.8||V>=e.instanceMatrix.count)continue;h.copy(c).multiplyScalar(-Qe(G)).addScaledVector(d,ft(G)).addScaledVector(u,.23*ft($)).normalize();const H=1-N(.79,2.91,K);H>0&&(m.subVectors(f,p).multiplyScalar(H/Math.max(.74,K)),f.addScaledVector(m,.88),h.addScaledVector(m,.48).normalize());let Z=1;if(_&&u.y>.95){const ce=f.x-_.position.x,W=f.z-_.position.z,Q=ce*q+W*T,O=ce*T-W*q,X=Math.hypot(O,Q-_t.clamp(Q,-6,3)),te=je+_.position.y,ue=(1-N(2.5,6.6,X))*(1-N(2.9,5.8,Math.abs(f.y-te)));f.y-=ue*Math.max(0,f.y-te+3.36),Z=N(2.52,3.13,Math.hypot(X,f.y-te))}const oe=je+a.crust.height(f);f.setLength(_t.clamp(f.length(),oe+.59,je-1.82));const ee=B.len*Z*N(.28,.86,f.distanceTo(p))*(1-N(16,19.8,K))*N(.76,1.23,-R);ee<1e-4||(v.crossVectors(h,u).normalize(),m.crossVectors(v,h),z.makeBasis(h,m,v).scale(y.setScalar(ee)).setPosition(f),e.setMatrixAt(V,z),n.setX(V,B.turns*6),b.setRGB(.77+F*.51,.84+F*.41,.94+F*.34),e.setColorAt(V++,b))}}e.count=V,e.visible=V>0,V&&(e.instanceMatrix.needsUpdate=!0,n.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}}function Ta(a){let s;a.updates.push((o,t,e)=>{if(e>-.76){s&&(s.mesh.visible=!1);return}s??=Fa(a),s.update(o,t,e)})}class ko extends le{light=[];paint=new E;point(s,o,t,e,n,r,l=0){return this.light.push(e,l),this.vertex(s,this.paint.set(o).multiplyScalar(t),n,r)}get anatomy(){const s=this.geometry;return s.setAttribute("light",new Ge(this.light,2)),s}hairs(s,o,t,e){const n=new Y(s*151),r=S();for(let l=0;l<s;l++){const i=l*2.4,u=n.between(.52,1.4),g=n.between(.46,1.06),c=n.unit()**4;for(let d=0;d<=4;d++){const f=d/4,h=o*(.03+g*f**1.32),m=(Math.sin(f*1.82)*u*.89-.15)*o,v=o*(.015+.092*Math.sin(f*2.9))*(1-.92*f*f),p=i+.62*f;for(const w of[-1,1]){r.set(Math.cos(p)*h-w*Math.sin(p)*v,m+w*v*.71,Math.sin(p)*h+w*Math.cos(p)*v);const x=this.point(r,d===4?e:t,(.18+.81*f)*(w>0?.49:1),d===4?c*1.48:.13*f,(1+w)*.5,f);d&&w>0&&this.quad(x-3,x-2,x,x-1)}}}}turn(s,o,t,e,n,r=0){const l=S();for(const[i,[u,g,c,d,f=0]]of n.entries())for(let h=0;h<t;h++){const m=h*ne/t,v=m+e,p=Math.sin(v*3+.3)+.63*Math.cos(v*5-.52),w=g*(1+.13*p),x=N(-.17,.54,u);l.set(s*x+Math.cos(v)*w,u+f*p,o*x+Math.sin(v)*w);const z=this.point(l,c,(h%2?.69:1.05)+.09*p,d,h%2,i/(n.length-1),r),y=h===t-1?z-t+1:z+1;i&&this.quad(z-t,z,y,y-t)}}}function ja(a){const s=new ko,o=S(),t=new Y(8167);s.hairs(a?14:9,.218,2655620,5895867);const e=a?10:8;s.turn(0,0,e,0,[[-.081,.046,1511733,0],[.054,.032,1456214,0],[.13,.023,1202820,.025],[.19,.018,1396337,.04],[.286,.015,2117776,.015],[.346,.018,2381969,.05],[.411,.017,3042739,.04],[.495,.035,865644,.07],[.555,.068,2380467,.25,.009],[.594,.076,4432636,.43,.01],[.608,.035,16750938,.43],[.686,.029,16744762,.78],[.736,.042,16759394,2.34],[.783,.023,16772249,3.8],[.805,.002,16758074,.72]],1);for(let n=0;n<(a?10:8);n++){const r=n*2.399963,l=t.between(.151,.329),i=t.between(.074,.245),u=t.between(.21,.445),g=a===2?13:a?10:7;for(let d=0;d<=g;d++){const f=d/g,h=r+.73*f,m=Math.cos(h),v=Math.sin(h),p=.046+l*f**1.47+i*Math.sin(f*Math.PI)*.24,w=.567+u*Math.sin(1.7*f)-i*f**5*.45,x=(.015+.049*Math.sin(f*2.82))*(d%2?.87:1.17)*(1-N(.8,1.02,f)),z=d===g-1;for(let y=-1;y<=1;y++){const b=Math.abs(y),M=p+(b?.24:-.25)*x;o.set(m*M-v*x*y,w+b*x*.68,v*M+m*x*y);const C=b?d%2?2521046:3377386:1585020,R=z?16757313:f>.76?16536348:f>.62?4766696:C,k=z?2.7:f>.76?1.18:b?f*.56:.08,A=s.point(o,R,.4+f*.63,k,y*.5+.5,f);d&&y>-1&&s.quad(A-4,A-3,A,A-1)}}const c=S(.02*Math.cos(r),.51,.02*Math.sin(r));for(let d=0;d<=3;d++){const f=d/3,h=.07*f-.125*f*f,m=.024*(1.04-f*f);for(const v of[-1,1]){o.copy(c),o.x+=.137*f*Math.cos(r)-m*v*Math.sin(r),o.y+=h,o.z+=.137*f*Math.sin(r)+m*v*Math.cos(r);const p=s.point(o,d===3?16758869:d===2?3661822:3429017,.8,d===3?1.75:.2,(1+v)*.5,f);d&&v>0&&s.quad(p-3,p-2,p,p-1)}}}return s.anatomy}function Ba(a){const s=new ko,o=new Y(9782),t=S(),e=S(),n=(u,g,c,d,f,h,m)=>{e.subVectors(g,u);const v=e.x;e.set(e.y,-v,(e.x+e.y)*.15).normalize();for(let p=0;p<2;p++){const w=p?d:c;for(let x=-1;x<=1;x++){t.copy(p?g:u).addScaledVector(e,x*w),t.z+=x?0:w*.88;const z=s.point(t,p?h:f,x<0?.48:x>0?1:.82,p?m:.42*m,.5*(x+1),p);p&&x>-1&&s.quad(z-4,z-3,z,z-1)}}};s.hairs(a?13:8,.285,9647950,16746556);const r=S(.016,.158,.018);s.turn(0,0,5,.31,[[-.09,.089,3744066,0],[.044,.051,6693196,0],[.195,.036,12206681,.19]]);const l=[7741505,12072290,13716571,16083283,16757081];let i=[r];for(let u=0;u<4;u++){const g=[],c=(a?4:3)<<u,d=[.037,.026,.016,.008,.003][u];for(let f=0;f<=c;f++){const h=2*f/c-1,m=h*(1.2-.056*u)+o.between(-.37,.37)/c,v=.235+.19*u+.049*Math.cos(7*m+.9)+o.between(-.041,.041),p=.31*h*h+.066*Math.sin(5.6*h+.3)+.17,w=S(Math.sin(m)*v,.158+Math.cos(m)*v,p*v),x=u?i[Math.floor(f/2)]:r;if(n(x,w,d,d*.68,l[u],l[u+1],.14+u*u*.067),f&&u>0&&o.unit()<.59&&n(g[f-1],w,d*.52,d*.33,l[u],l[u+1],.32),u===3){const z=w.clone().lerp(x,-o.between(.09,.24));n(w,z,.014,.003,16744529,o.unit()>.37?16768409:16761296,2.68)}g.push(w)}i=g}return s.anatomy}function Da(a){const s=new ko;s.hairs(a?11:6,1.26,551544,6876365);const o=[10,14,16][a],t=s.p.length;s.turn(0,0,o,.42,[[-.21,.29,1124423,0],[.28,.39,479319,0,.093],[.71,.73,1274221,.18,.09],[.79,.75,4316849,.87,.112],[.754,.67,2936474,.21,.106],[.49,.51,1137012,.04,.087],[.37,.01,594738,0]],2);const e=S(),n=S(),r=new Y(3771);for(let l=0;l<o;l++){n.fromArray(s.p,t+3*(3*o+l));const i=Math.atan2(n.z,n.x),u=r.between(.088,.321);for(let g=0;g<3;g++){const c=g/2,d=.031*(1-.82*c);for(const f of[-1,1]){e.copy(n),e.x+=Math.cos(i)*c*c*.135-Math.sin(i)*f*d,e.y+=u*c-.011,e.z+=Math.sin(i)*c*c*.135+Math.cos(i)*f*d;const h=s.point(e,g===2?16764760:7856010,.78,g===2?1.78:.25,(1+f)*.5,c);g&&f===1&&s.quad(h-3,h-2,h,h-1)}}}return s.turn(-.094,-.117,a?8:6,.1,[[.27,.09,605760,.04],[.62,.184,816494,.23,.031],[.68,.16,16752433,1.75,.034],[.48,.009,397619,0]]),s.turn(.485,.333,a?7:5,.17,[[-.18,.13,1380928,0],[.62,.16,1992833,.13,.07],[.84,.19,6546681,.66,.047],[.57,.045,78663,0]]),s.anatomy}const Ia=()=>({waterTime:{value:0},bloom:{value:0},wash:{value:0},pupil:{value:S()},still:{value:1}});function La(a,s){const o=new Ae({vertexColors:!0,side:Te});return o.onBeforeCompile=t=>{Object.assign(t.uniforms,a,{reach:{value:s},film:{value:Ce()}});const e=`
      centroid varying vec4 tissue;
      centroid varying vec4 skin;
      centroid varying vec3 organ;
      centroid varying vec3 vColor;
    `;t.vertexShader=e+`
      uniform float waterTime,bloom,wash,reach,still;
      uniform vec3 pupil;
      attribute vec2 light;
    `+t.vertexShader.replace("#include <color_pars_vertex>","").replace("#include <begin_vertex>",`
      vec3 root=instanceMatrix[3].xyz;
      vec3 up=normalize(root);
      vec3 height=instanceMatrix[1].xyz;
      vec3 fromDiver=root-pupil;
      float pulse=dot(root,vec3(.35,-.21,.26));
      float t=waterTime*.91+pulse;
      float stalk=clamp(position.y,.0,1.);
      vec3 dist=fromDiver+stalk*height;
      float feel=1.-smoothstep(.61,4.2,length(dist));
      float drift=.48*sin(t-2.9*stalk)+.27*sin(-.56*t+.21*root.x-stalk*6.);
      float flex=stalk*stalk*still;
      // A passing swimmer closes the soft arms and bends the stem.
      // Use the root as a pivot so the entire colony remains attached.
      vec3 push=fromDiver-up*dot(fromDiver,up);
      float distanceToStem=length(push);
      float keel=smoothstep(.53,1.9,length(height));
      float spread=1.34+.415*length(height);
      float part=(.14+.86*keel)*(1.-smoothstep(.47,spread,distanceToStem))
                *(1.-smoothstep(1.58,3.27,length(dist)))*smoothstep(.0,.67,stalk);
      float sway=.09*flex*drift;
      vec3 transformed=position;
      float tint=sin(.348*root.x+root.z*.554+.277*root.y+2.9*instanceColor.g);
      transformed.xz*=1.+.167*sin(pulse*4.6+stalk*5.)+feel*.15*flex+.13*tint;
      transformed.x+=(.28+.72*keel)*stalk*stalk*(.16*tint+.031*cos(14.*stalk+3.*pulse));
      transformed.y*=.96+(.027+.046*keel)*sin(7.*position.x+2.9*pulse+4.*stalk);
      transformed.z+=stalk*(.019+.026*keel)*sin(11.*position.x+4.1*pulse+6.*stalk);
      transformed.xz+=flex*.036*vec2(cos(1.3*t+stalk),sin(.68*t+stalk));
      float fade=bloom*(1.-smoothstep(.72*reach,reach,length(fromDiver)));
      vec3 axis=vec3(.87,-.13,.61);
      vec3 current=(axis-up*dot(axis,up))*sway*length(height);
      vec3 away=push/max(.15,distanceToStem);
      current+=away*part*(.14+.21*length(height));
      transformed.xz*=1.-.34*part;
      if(part>.02){
        vec3 edge=fromDiver+mat3(instanceMatrix)*transformed+current;
        current+=away*max(.0,.66-dot(edge,away))*(1.-smoothstep(.41,1.24,length(edge)))*smoothstep(.02,.3,part);
      }
      for(int i=0;i<3;i++){
        vec3 e=instanceMatrix[i].xyz;
        transformed[i]+=dot(current,e)/max(.001,dot(e,e));
      }
      transformed*=fade;
      vec3 n=normalize(mat3(instanceMatrix)*normal+1.e-8);
      float rim=1.-abs(dot(n,normalize(dist+1.e-8)));
      float wave=.5+.5*sin(1.72*t+6.1*stalk+root.z*.13);
      float live=light.x*(.43+.44*wave+feel*(.47+.28*wave))+.028*feel;
      vec3 solar=normalize(vec3(.37,.83,-.64)+.83*up);
      tissue=vec4(.09+.33*abs(dot(n,solar))+.055*wash,rim*rim,live,fade);
      skin=vec4(uv.x,uv.y,position.y,tint);
      organ=vec3(position.xz,light.y);
    `),t.fragmentShader=e+`uniform sampler2D film;
`+t.fragmentShader.replace("#include <color_pars_fragment>","").replace("#include <opaque_fragment>",`
      vec2 ink=vec2(skin.x*.19+skin.z*.41+.23*skin.w,skin.y*.73+skin.z*.68);
      if(organ.z>.5)ink=organ.xy*vec2(.84,.61)+skin.z*vec2(.64,1.31);
      vec4 grain=texture2D(film,ink);
      float pores=smoothstep(.686,.852,grain.g);
      float stripe=sin(31.*skin.x+6.*grain.r+12.*skin.z+4.*skin.w);
      float thread=smoothstep(.86,.97,stripe)*(1.-smoothstep(.5,1.4,fwidth(skin.x)*31.));
      float jade=smoothstep(-.89,.2,skin.w);
      float shift=smoothstep(.14,.86,skin.w);
      vec3 violet=mix(vec3(.93,.34,.89),vec3(.61,.44,1.),step(outgoingLight.r,outgoingLight.b));
      outgoingLight=mix(mix(outgoingLight,vec3(.38,.18,.53)*outgoingLight.r+violet*outgoingLight.b,.74),outgoingLight,jade);
      outgoingLight=mix(outgoingLight,outgoingLight.rgg*vec3(.98,.62,1.8)+outgoingLight.b*vec3(.02,.7,.61),shift*.73);
      float thin=smoothstep(.035,.064,grain.b)*(1.-smoothstep(.072,.143,grain.b));
      float edge=smoothstep(.33,.49,abs(skin.x-.5));
      float velvet=.48+.46*grain.r+.39*grain.g+.17*thread;
      float ridges=thin*(.88+grain.a)+.28*edge+1.8*pores;
      float glow=tissue.z*(.54+.47*velvet+.47*ridges)*tissue.w;
      outgoingLight*=velvet*(tissue.x+.21*tissue.y)+glow;
      outgoingLight+=vec3(.022,.138,.245)*tissue.y*(.15+min(.66,glow));
      outgoingLight+=.043*glow*glow*vec3(1.,.43,.109);
      outgoingLight+=vec3(.12,.76,.81)*(.18*thread+.16*thin+1.3*pores)*(.021+min(.7,tissue.z));
      if(organ.z>.5){
        // A broken golden spiral grows tighter up the cobalt stalk.
        // Dot against the ring rather than unwrapping an angular seam.
        float y=skin.z;
        vec2 ring=normalize(organ.xy+1.e-6);
        float a=19.*y*(1.+1.7*y)+skin.w+.28*grain.r;
        float winding=dot(ring,vec2(cos(a),sin(a)));
        if(organ.z<1.5){
          float line=(1.-smoothstep(.42,.59,y))*smoothstep(-.01,.13,y);
          line*=smoothstep(.88,.997,winding)*(.06+.62*grain.g+.53*grain.a);
          float pearl=smoothstep(.88,.98,cos(140.*y+3.*skin.w));
          float flute=pow(max(.0,cos(6.28*skin.x+grain.r)),4.);
          outgoingLight+=vec3(.029,.287,.31)*flute*.25;
          outgoingLight+=vec3(1.,.346,.064)*line*(.08+.29*grain.r+.74*pearl);
        }else{
          float dots=smoothstep(.44,.92,grain.g)*smoothstep(.39,.64,skin.z);
          outgoingLight+=vec3(.43,.83,.51)*(.31*thread+.16*dots)*(.21+.69*glow);
        }
      }
      outgoingLight=clamp(outgoingLight,vec3(.0),vec3(12.));
      #include <opaque_fragment>
    `)},o}function Ua(a,s){const o=a.crust.mesh.material,t=o.onBeforeCompile,e=o.customProgramCacheKey();o.customProgramCacheKey=()=>e+"-offshore";const n=a.quality===2?256:192,r=1/54,l=S(),i=S(),u=S(),g=new zo,c={value:null};o.addEventListener("dispose",()=>c.value?.dispose()),o.onBeforeCompile=(m,v)=>{t.call(o,m,v),Object.assign(m.uniforms,s,{marks:c,levelX:{value:l},levelY:{value:i},stampOffset:{value:g}}),m.fragmentShader=`
      uniform float bloom,waterTime;
      uniform vec3 pupil,levelX,levelY;
      uniform sampler2D marks;
      uniform vec2 stampOffset;
    `+m.fragmentShader.replace("base*=.86+.38*t.a;",`
      base*=.86+.38*t.a;
      if(bloom>.0){
        float dist=length(vCrust-pupil);
        float amount=bloom*(1.-smoothstep(14.,21.,dist));
        vec2 xy=vec2(dot(vCrust,levelX),dot(vCrust,levelY));
        vec3 cover=textureLod(marks,xy+stampOffset,0.).rgb;
        float sweep=dot(vCrust,vec3(8.6,12.1,11.4))+6.*t.r+1.84*q.r;
        float ridges=sin(sweep)*(1.-smoothstep(.96,2.98,fwidth(sweep)));
        float pool=smoothstep(.31,.71,.54*t.a+.24*q.r+.22*t.r);
        float grass=smoothstep(.34,.56,t.r+.16*q.r-.17*pool+.071*ridges);
        float nearGlow=1.-smoothstep(.44,4.41,dist);
        float shadow=1.-.92*cover.r*amount;
        vec3 beds=mix(vec3(.28,.33,.58),vec3(.39,.81,.68),grass);
        base*=mix(vec3(1.),beds*(1.+.21*ridges),amount)*shadow;
        float veins=(1.-smoothstep(.02,.103,t.b))*(.12+.88*pool);
        float seeds=smoothstep(.647,.79,q.g)*smoothstep(.47,.79,q.a+.2*t.a);
        float current=.55+.45*sin(1.52*waterTime+16.*t.r+dot(vCrust,vec3(.31,.78,.49)));
        vec3 spores=mix(vec3(.069,.77,.97),vec3(1.,.52,.118),smoothstep(.47,.73,t.a));
        vec3 spark=spores*(.0091*veins+.061*seeds)*(.4+.96*grass)*(1.+current+nearGlow*5.);
        vec3 spill=vec3(.157,.031,.021)*cover.g+vec3(.009,.131,.124)*cover.b;
        float mortar=smoothstep(.07,.24,q.b);
        float scum=smoothstep(.213,.72,.66*t.r+.61*q.g-.34*t.b);
        vec3 velvet=vec3(.011,.043,.082)*(.58+.87*pool)+vec3(.007,.079,.061)*(.33+.89*grass)*scum;
        totalEmissiveRadiance*=1.-.824*amount;
        totalEmissiveRadiance+=amount*shadow*velvet*(.24+.14*mortar+.12*ridges+.31*grain)*(.45+.72*t.a);
        totalEmissiveRadiance+=amount*shadow*(spark+spill*(.33+.84*t.a+.22*ridges)*(.69+.43*current+nearGlow));
        bump+=amount*(.008*grass+.003*ridges);
      }
      `)};const d=S();function f(m,v){if(d.distanceToSquared(m)<3.6**2)return!1;if(!c.value){const p=new Ke(new Uint8Array(n*n*4),n,n);p.minFilter=p.magFilter=st,c.value=p}return d.copy(m),u.copy(v).multiplyScalar(6).round().normalize(),l.set(-u.z,0,u.x),l.lengthSq()<1e-12&&l.set(1,0,0),l.setLength(r),i.crossVectors(l,u),g.set(.5-Math.round(m.dot(l)*n)/n,.5-Math.round(m.dot(i)*n)/n),c.value.image.data.fill(0),c.value.needsUpdate=!0,!0}function h(m,v,p){const w=c.value.image.data,x=(g.x+m.dot(l))*n-.5,z=(g.y+m.dot(i))*n-.5,y=(.48+v*(p===0?.4:p===1?.71:1.65))*r*n,b=p===1?1:2;for(let M=Math.max(0,Math.ceil(z-y));M<=Math.min(n-1,z+y);M++)for(let C=Math.max(0,Math.ceil(x-y));C<=Math.min(n-1,x+y);C++){const R=((C-x)**2+(M-z)**2)/(y*y);if(R>=1)continue;const k=(M*n+C)*4;w[k]=Math.max(w[k],255*(1-Math.min(1,R*3.25))**2),w[k+b]=Math.max(w[k+b],(p===2?127:218)*(1-R)**2)}}return{prepare:f,stamp:h}}const Be=re.tide,Qo=79,ct=Math.PI/Qo,Ga=S(1,1,1),Ea=new ke,qo=new ke,Wa=new ze,ro=new E,Wt=S(),Ue=S(),$t=S(),lt=S(),io=S(),co=S(),lo=S(),Vo=S();function Jo(a,s){const o=Be*Math.sqrt(Math.max(0,2*(1-a.y)));if(o>66)return 1;const t=Math.hypot(Be*a.x-25,Be*a.z+11);return s?N(29,44,o)*N(15,23,t):N(38,51,o)*N(19,26,t)}function Na(a,s,o,t,e,n){const r=[],l=new Y(Math.imul(1850493233,s+1787));function i(g,c,d,f,h,m=!0){const v=Jo(c,!1);if(v<.12)return;const p=l.between(.78,1.29),w=l.between(.63,1.04),x=.78+.4*l.unit(),z=l.between(.71,1.14);if(!m)return;const y=a.crust.height(c);Ue.copy(c).multiplyScalar(Be+y);for(const C of r){if(C.kind===2&&g!==2)continue;const R=g===2?.37:.51;if(co.setFromMatrixPosition(C.matrix).distanceToSquared(Ue)<R*R)return}if(g!==0){lt.set(-c.z,0,c.x),lt.lengthSq()<1e-9?lt.set(1,0,0):lt.normalize(),io.crossVectors(c,lt);const C=a.crust.height(co.copy(Ue).addScaledVector(lt,.22))-y,R=a.crust.height(co.copy(Ue).addScaledVector(io,.22))-y,k=g===2?-4.22:-2.24;$t.copy(c).addScaledVector(lt,C*k).addScaledVector(io,R*k).normalize()}else $t.copy(c);Ue.addScaledVector(c,-.023),qo.setFromUnitVectors(ve,$t).multiply(Ea.setFromAxisAngle(ve,d));const b=Math.min(-y-3.1,f*v),M=b*p;Vo.set(M,b,M*w),ro.setRGB(.74+.69*h,x,1.36-.7*h),ro.multiplyScalar(z),r.push({kind:g,matrix:Wa.compose(Ue,qo,Vo).clone(),tint:ro.clone(),width:M,height:b})}const u=Math.round((t-o)*n*Be*Be*.081);for(let g=0;g<u;g++){const c=l.between(o,t),d=e+n*l.unit(),f=Math.sqrt(1-c*c),h=f*Math.cos(d),m=f*Math.sin(d);Wt.set(h,c,m);const v=xe(h*21,c*21+4,m*21),p=.5+.49*xe(c*13,h*13,m*13);if(l.unit()>.73+.66*v)continue;const w=l.azimuth(),x=l.unit()<.45+.31*v?0:1,z=l.between(.39,1.25);i(x,Wt,w,z*(x?1.97:3.89),p);for(let y=0;y<3;y++){const b=l.between(1.01,2.45),M=l.azimuth(),C=l.between(-1,1),R=Math.sqrt(1-C*C);lo.set(R*Math.cos(M),C,R*Math.sin(M)).projectOnPlane(Wt),lo.setLength(b/(Be-18)).add(Wt).normalize();const k=y===0&&l.unit()<.28,A=k?x:2,_=k?x?1.04:1.63:.45;i(A,lo,w+y*2.4,_*l.between(.46,1.46),p,y<=a.quality)}}return r}function Oa(a,s,o){const t=a.quality,e=new nt;e.name="Midnight garden",a.planet.add(e);const n=[20,23,26][t],r=(x,z,y,b)=>{const M=new ot(x,La(s,b),y);return M.instanceMatrix.setUsage(Fe),M.instanceColor=new Dt(new Float32Array(y*3),3).setUsage(Fe),M.frustumCulled=!1,M.name=z,e.add(M),{mesh:M,range2:(b+.86)**2}},l=[r(ja(t),"Sun spindles",288,n+1.8),r(Ba(t),"Rose lace",288,n),r(Da(t),"Tide cups",544,n*.595)],i=new Rt,u=new kt,g=new ze,c=new ze,d=new ke,f=S();let h=new Map;const m=(n+5)*1.19+Be*ct+3,v=1-.5*(m/Be)**2,p=Math.ceil(m/(Be*ct))+1;function w(x,z,y){if(f.distanceToSquared(x)<.85**2&&d.angleTo(y.quaternion)<.09&&c.equals(y.projectionMatrix))return;f.copy(x),d.copy(y.quaternion),c.copy(y.projectionMatrix),g.compose(x,d,Ga).invert().premultiply(c),u.setFromProjectionMatrix(g);for(const{mesh:R}of l)R.count=0;const b=o.prepare(x,z),M=new Map,C=Math.floor(Math.acos(_t.clamp(z.y,-1,1))/ct);for(let R=Math.max(0,C-p);R<=Math.min(Qo-1,C+p);R++){const k=(R+.5)*ct,A=Math.sin(k),_=Math.cos(k),q=Math.round(ne*A/ct),T=ne/q;for(let V=0;V<q;V++){const I=(V+.5)*T;if(A*(z.x*Math.cos(I)+z.z*Math.sin(I))+_*z.y<v)continue;const U=R*256+V,D=h.get(U)??Na(a,U,Math.cos((R+1)*ct),Math.cos(R*ct),V*T,T);M.set(U,D);for(const P of D){const{mesh:j,range2:L}=l[P.kind];Ue.setFromMatrixPosition(P.matrix);const F=Ue.distanceToSquared(x);if(b&&F<729&&o.stamp(Ue,P.width,P.kind),F>=L)continue;i.center.copy(Ue).addScaledVector($t.setFromMatrixColumn(P.matrix,1),.5);const B=P.kind===0?.45:P.kind===1?.78:1.11;i.radius=1+.104*Math.sqrt(F)+Math.hypot(.65*P.height,B*P.width),u.intersectsSphere(i)&&(j.count>=j.instanceMatrix.count||(j.setColorAt(j.count,P.tint),j.setMatrixAt(j.count++,P.matrix)))}}}h=M;for(const{mesh:R}of l){R.visible=R.count>0;for(const k of[R.instanceMatrix,R.instanceColor])k.clearUpdateRanges(),k.addUpdateRange(0,R.count*k.itemSize),k.needsUpdate=R.visible}}return{garden:e,refresh:w}}function Ka(a){const s=Ia(),o=Ua(a,s),t=S();let e;a.updates.push((n,r,l)=>{if(e&&(e.garden.visible=!1),s.bloom.value=0,l>=1)return;const i=s.pupil.value.copy(r);i.y+=Be,t.copy(i).normalize();const u=Jo(t,!0);if(!u)return;const g=l<-3?-l:pn(t,n.time)-l;g<=.18||(s.bloom.value=N(.18,1.65,g)*u,s.waterTime.value=n.elapsed??n.time,s.still.value=n.reduced?.22:1,s.wash.value=n.pulse,e??=Oa(a,s,o),e.garden.visible=!0,e.refresh(i,t,n.camera))})}function Fo(a,s,o){const t=a.onBeforeCompile,e=a.customProgramCacheKey();a.customProgramCacheKey=()=>e+"-sunlit",a.onBeforeCompile=(n,r)=>{t.call(a,n,r),n.uniforms.uPineSky={value:s},n.uniforms.uPineHeight={value:o},n.vertexShader=`uniform vec4 uPineSky; uniform float uPineHeight;
`+n.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        vec3 zenith = normalize(instanceMatrix[3].xyz + vec3(0., uPineHeight, 0.));
        float daylight = smoothstep(-.26, .18, dot(zenith, uPineSky.xyz));
        vec3 bough = mat3(instanceMatrix) * vec3(position.x, 0., position.z);
        float tip = smoothstep(-.3, 1.05, dot(bough, uPineSky.xyz));
        float taper = smoothstep(.18, 1., position.y) * (.53 + .83*tip);
        vec3 foliageLight = mix(vec3(.085, .136, .246), vec3(1.), daylight);
        foliageLight *= 1. + vec3(.97, .46, .09) * taper * daylight;
        vColor.rgb *= mix(vec3(1.), foliageLight, uPineSky.w);
      `)}}function We(...a){const s=new zo(0,1);for(const{material:o}of a){const t=o.onBeforeCompile,e=o.customProgramCacheKey();o.customProgramCacheKey=()=>e+"-grove",o.onBeforeCompile=(n,r)=>{t.call(o,n,r),n.uniforms.uGrove={value:s},n.fragmentShader=`uniform vec2 uGrove;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          if (uGrove.x > 0. || uGrove.y < 1.) {
            float sampleAt = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
            if (sampleAt < uGrove.x || sampleAt >= uGrove.y) discard;
          }
          #include <opaque_fragment>
        `)}}return(o,t=0)=>{s.set(t,o);for(const e of a)e.visible=o>t}}function uo(a,s,o,t){return(e,n)=>{const r=n*(1-N(o,t,e));a(r),s(n,r)}}const Yt=a=>1-N(402,566,a);let Xe;function St(){if(Xe)return Xe;const a=256,s=new Uint8Array(a*a*4),o=new Y(745);for(let n=0;n<a*a;n++)s[n*4]=s[n*4+1]=s[n*4+2]=148;const t=(n,r,l,i,u,g)=>{const c=Math.cos(l),d=Math.sin(l),f=Math.ceil(i+u);for(let h=Math.max(0,Math.floor(r)-f);h<=Math.min(a-1,Math.floor(r)+f);h++)for(let m=Math.max(0,Math.floor(n)-f);m<=Math.min(a-1,Math.floor(n)+f);m++){const v=((m-n)*c+(h-r)*d)/i,p=(-(m-n)*d+(h-r)*c)/u,w=v*v+p*p;if(w>1)continue;const x=(m+a*h)*4,z=g*(1-.33*w+(p<0?.18:0));s[x]=Math.min(255,z*(.78+.29*h/a+.12*v)),s[x+1]=Math.min(255,z),s[x+2]=Math.min(255,z*(1.09-.39*h/a)),s[x+3]=255}},e=(n,r,l,i,u,g)=>{t(n+l*.5,r+i*.5,Math.atan2(i,l),Math.hypot(l,i)*.57,u,g)};e(128,4,2,225,4,106);for(let n=0;n<23;n++){const r=n/23,l=n%2?1:-1,i=19+r*192,u=l*(98*(1-r*.71)+o.between(-14,14)),g=o.between(16,57)*(1-r*.55);e(128,i,u,g,2.55,135);for(let c=0;c<9;c++){const d=o.between(.13,.99),f=128+u*d,h=i+g*d,m=l*o.between(4,18),v=o.between(-8,29);e(f,h,m,v,1.71,152);for(let p=0;p<4;p++){const w=o.unit(),x=Math.atan2(v,m)+o.between(-1.22,1.22),z=o.between(5,13);t(f+m*w+Math.cos(x)*z*.48,h+v*w+Math.sin(x)*z*.48,x,z,o.between(1.7,4),o.between(100,246)+r*29)}}}return Xe=new Ke(s,a,a),Xe.magFilter=st,Xe.minFilter=eo,Xe.generateMipmaps=!0,Xe.needsUpdate=!0,Xe}function vo(a,s=!1){const o=new le,t=S(),e=new E,n=s?2:a===0?3:5;for(let u=0;u<n;u++){const g=u*ne/(s?4:n),c=Math.sin(g),d=Math.cos(g),f=.29*Math.cos(u*3.9),h=u===0?1:.78+.28*Math.sin(u*23.53);for(let m=0;m<=2;m+=s?2:1){const v=m*.5,p=v*(u===0?.09:.63+Math.cos(u*5.3)*.2);for(let w=0;w<=1;w++){const x=(w-.5)*(.72+v*.43)*(s?1.23:1);t.set(x*d+p*c,v*h+f*x+.19*Math.sin(v*Math.PI),-x*c+p*d),e.setRGB(.33+1.17*v,.37+1.02*v,.48+.62*v);const z=o.vertex(t,e,w,v);w&&m&&o.quad(z-3,z-2,z,z-1)}}}const r=o.geometry,l=r.getAttribute("normal"),i=r.getAttribute("position");for(let u=0;u<l.count;u++)t.fromBufferAttribute(i,u).multiplyScalar(.74),t.y+=.65,t.normalize(),l.setXYZ(u,t.x,t.y,t.z);return r}function fo(a,s=!1){const o=new le,t=new Y(20),e=new E,n=S(),r=s?3:5;o.tube([S(0,-.11,0),S(.016,.9,.02)],[.027,.008],r,e.setRGB(5.93,1.52,1.13),t),o.uv.fill(.5);const l=a?2:1,i=s?4:5;for(let c=0;c<8;c+=s?3.5:1){const d=.26-c*.025,f=.21+c*.097,h=c*2.39;for(let m=0;m<i;m++){const v=h+m*ne/i+t.between(-.18,.18),p=d*t.between(.75,1.13),w=(s?1.01:.81)*p,x=t.between(-.029,.099)+.013*c;for(let z=0;z<=l;z++)for(let y=0;y<=1;y++){const b=z/l,M=(y*2-1)*w*(.65+b*.69),C=f+x*b+M*.33+.034*Math.sin(b*Math.PI)+(s?(.25-c*.03)*(1-b):0);n.set(.012+Math.cos(v)*p*b+Math.sin(v)*M,C,.018+Math.sin(v)*p*b-Math.cos(v)*M);const R=1.44*(.68+b*.74+t.between(-.2,.22))*(.59+.084*c);e.setRGB(R*(.69+.45*b),R,R*.83);const k=o.vertex(n,e,y,b);z&&y&&o.quad(k-3,k-2,k,k-1)}}}const u=o.geometry,g=u.getAttribute("normal");for(let c=r*2;c<g.count;c++)n.fromBufferAttribute(u.getAttribute("position"),c),n.set(n.x,.31,n.z).normalize(),g.setXYZ(c,n.x,n.y,n.z);return u}function To(){const a=new gt({vertexColors:!0,roughness:1});return a.onBeforeCompile=s=>{s.uniforms.bark={value:Ce()},s.vertexShader=`varying vec3 vWood;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWood=position;`),s.fragmentShader=`varying vec3 vWood;uniform sampler2D bark;
`+s.fragmentShader.replace("#include <color_fragment>",` 
      #include <color_fragment>
      vec2 grain=vec2(vWood.x*.73+vWood.z*.49,vWood.y*.09);
      vec4 a=texture2D(bark,grain);
      vec4 b=texture2D(bark,vec2(vWood.z*.94-vWood.x*.67+.039*a.r,vWood.y*.17));
      vec4 c=texture2D(bark,vec2(vWood.x*3.81+vWood.z*1.93+.19*b.r,vWood.y*.91));
      float cut=smoothstep(.02,.17,b.b+.09*a.g);
      float tint=.21+.41*a.r+.36*b.g+.28*cut+.42*c.r;
      diffuseColor.rgb*=vec3(.86,.94,1.02)*tint;
      diffuseColor.rgb+=vec3(.024,.021,.019)*cut;
      diffuseColor.rgb+=vec3(.068,.086,.026)*smoothstep(.5,.84,a.r*.43+b.r*.39+c.r*.18);
      diffuseColor.rgb+=vec3(.19,.21,.16)*smoothstep(.72,.87,c.r*.51+a.r*.28+b.r*.21);
    `)},a}const $a=[[-11.4,-15.4,11.4,0,.6],[-16.5,-18.9,8.1,0,.55],[-13.8,-22.7,13.1,2,2.7],[-18.5,-25.3,11.6,0,.8],[-9.4,-27.6,6.1,0,.81],[-16.4,-34.2,8.7,0,.4],[-11,-36,6.7,0,.6],[-21.2,-6.8,9.4,1,1.5],[-25.6,-8.8,9.2,0,1.5],[10.6,-8.4,9.3,2,-2.5],[15,-15.2,12.4,0,.6],[12.5,-14.1,6.4,0,.4],[21,-8,8.3,1,1.6],[20,-14,12.6,0,1.1],[24.6,-20,11.8,0,.75],[28,-5,7.9,0,.3],[10.8,4.5,6.3,0,.7],[15.6,9,12.1,1,1.3],[11.7,12.8,12,0,.8],[7.4,14.1,8,0,.3],[-1.6,16.4,11.3,0,.32],[-7,14,8.9,2,2.4],[-11,10.5,12.6,0,1.25],[-15,7.4,8.3,0,1.3],[-21,12.6,12.2,0,.9],[-19.7,9.8,7.4,0,1.1],[-16,1.5,10.8,1,1.8],[-12.8,-1,6.7,0,.42]];function Ya(a,s,o){const{site:t,planet:e,quality:n,crust:r,solids:l}=a,i=new le,u=new le,g=new Y(689),c=new ie,d=new ie;let f=new Y(627);const h=new Y(303),m=new E(7490619),v=new E(6111798),p=[new E(5798998),new E(9348430),new E(15046725)],w=S(),x=S(),z=new ke,y=S(),b=new E;function M(W,Q,O,X,te){x.subVectors(Q,W);const ue=x.length();z.setFromUnitVectors(ve,x.normalize()).multiply(se(f.azimuth())),y.set(O,ue,O*.92),b.copy(p[X]).multiplyScalar(f.between(.84,1.29)*te),c.put(W,z,y,b)}function C(W,Q,O,X,te){const ue=r.ground(W,Q)-.1,Me=h.between(-.08,.08)*O,Se=X>0,ae=O*(Se?.042:.024);function pe(he){const be=he*(.61+.39*he);return S(W+te*be+Math.sin(he*10)*ae*.46,ue+O*he,Q+Me*be)}const $e=[-.06,.025,.12,.3,.47,.68,Se?.75:1].map(pe);i.tube($e,[1.44,1.2,.94,.87,.64,.33,.048].map(he=>ae*he),n===0?6:9,Se?v:m,f),u.tube([$e[0],$e[3],$e[5],$e[6]],[1.21*ae,.87*ae,.33*ae,.048*ae],4,Se?v:m,g);for(let he=0;he<5;he++){const be=he*ne/5+f.between(-.23,.23),ye=S(Math.cos(be),0,Math.sin(be)),ge=[pe(.11),pe(.024).addScaledVector(ye,ae*1.45),pe(.002).addScaledVector(ye,ae*f.between(2.4,4.5))];i.tube(ge,[ae*.37,ae*.41,.015],4,m,f)}if(Se)for(let he=0;he<9;he++){const be=he*2.39996,ye=.22+he*.052,ge=S(Math.cos(be),0,Math.sin(be)),De=pe(ye),Lt=f.between(.2,.38)*O*(1.16-ye*.64),Ye=pe(ye+.23).addScaledVector(ge,Lt),wt=De.clone().lerp(Ye,.61).addScaledVector(ve,f.between(-.04,.068)*O);i.tube([De,wt,Ye],[.53*ae,.36*ae,.08*ae],5,m,f),u.tube([De,Ye],[.53*ae,.08*ae],3,m,g);for(let Ee=0;Ee<3;Ee++){const rt=Ye.clone().addScaledVector(ge,(Ee===1?-.06:.071)*O);rt.addScaledVector(ve,O*f.between(.047,.185)),rt.z+=ge.x*(Ee-1)*O*.11,rt.x+=te*.32-ge.z*(Ee-1)*O*.11;const oo=wt.clone().lerp(Ye,f.between(.36,.91));i.tube([oo,rt],[ae*.14,.015],4,v,f),M(oo,rt,O*f.between(.147,.213),X,.54+ye*.9),M(rt.clone().lerp(oo,.31),rt.clone().addScaledVector(ve,O*.09),O*.18,X,.5+ye)}}else{const he=n===0?17:25;for(let be=0;be<he;be++){const ye=be*2.39996+f.between(-.21,.21),ge=.234+.714*be/he,De=O*(.28-.207*ge)*f.between(.72,1.16),Lt=S(Math.cos(ye),0,Math.sin(ye)),Ye=pe(ge),wt=pe(ge+f.between(-.044,.026)).addScaledVector(Lt,De*.53),Ee=pe(ge+f.between(-.02,.056)+ge*.021).addScaledVector(Lt,De);i.tube([Ye,wt,Ee],[ae*(.35-.19*ge),ae*.11,ae*.013],4,v,f),M(Ye.clone().lerp(wt,.24),Ee.clone().addScaledVector(ve,De*.23),De*.93,0,.55+ge*.83),(be%2===0||n>0)&&M(wt,Ee.clone().addScaledVector(ve,De*.59),De*.82,0,.52+ge*1.12)}M(pe(.77),pe(1.04),O*.123,0,1.45)}o.put(S(W,.012,Q),se(0),S(ae*7.4,1,ae*6.8),new E(16777215)),l.push({center:[W+te*.09,ue+O*.245,Q+Me*.09],size:[ae*1.87,O*.5,ae*1.87]})}for(const[W,Q,O,X,te]of $a)C(W,Q,O,X,te);const R=new At(i.geometry,To());R.name="Wind-bent cedar and willow",R.castShadow=R.receiveShadow=!0,t.add(R);const k=c.add(t,"Copper leaves and pine sprays",vo(n),dt(s,.136,St(),n===0)),A=new At(u.geometry,To());A.name="Distant cedar and willow",t.add(A);const _=c.add(t,"Distant copper leaves",vo(n,!0),dt(s,.136,St(),n===0),!1);_.receiveShadow=!1;const q=new ie;f=new Y(898);for(let W=0;W<(n===0?340:540);W++){const Q=f.azimuth(),O=f.between(33,106),X=Math.sin(Q)*O,te=Math.cos(Q)*O,ue=X*.8352+te*.55;if(te<0&&(Math.abs(ue)<9&&O<69||Math.abs(X)<15&&O<61)||xe(X*.055,te*.055,42)<-.21)continue;const Me=r.ground(X,te);if(Me<-24||Me>23)continue;const Se=f.between(3,10.9),ae=Se*f.between(.74,1.28);w.set(X,Me-.36,te);const pe=w.dot(po);X>55&&Math.abs(pe)<2.3&&(w.addScaledVector(po,Math.sign(pe)*3.4),w.y=r.ground(w.x,w.z)-.36),y.set(ae,Se,ae),b.set(f.choose([5005892,4547400,4810311,5928254,4876369])).multiplyScalar(f.between(.87,1.32)),q.put(w,se(f.azimuth(),f.between(-.1,.1),f.between(-.12,.02)),y,b)}const T=[750,1200,1800][n],V=S();for(let W=0;W<T;W++){const Q=f.azimuth(),O=f.between(-1,.88),X=Math.sqrt(1-O*O);V.set(Math.sin(Q)*X,O,Math.cos(Q)*X);const te=r.height(V);te<-3.3||te>16||xe(V.x*12,O*12,V.z*12)<-.2||(w.copy(V).multiplyScalar(re.vale+te-.4),y.setScalar(f.between(3.6,9)),b.set(f.choose([3364418,3301192,5534533])).multiplyScalar(f.between(.65,1.2)),V.dot(Tt)<Math.cos(17.6/re.vale)&&d.put(w,So(V,Q),y,b))}const I={vertexColors:!0,side:Te,map:St(),alphaTest:.31};function U(){const W=n===0?new Ae(I):dt(s,.084,St());return W.alphaTest=.31,W}const D=new Ae(I),P=U(),j=fo(!1),L=q.add(t,"Cliff woods",n===0?j:fo(!0),P,!1),F=d.add(e,"Upland forest",j,D,!1),B=fo(!1,!0),G=U(),$=new Ae(I),J=q.add(t,"Distant cliff woods",B,G,!1),K=d.add(e,"Distant upland forest",B,$,!1);for(const W of[L,F,J,K])W.receiveShadow=!1;k.receiveShadow=n>0,a.record("pine",L),a.record("pine",F);for(const W of[k,_])a.patches.register(W,4,1/0,{inner:168,foliage:n===0&&W===k});for(const W of[L,J])a.patches.register(W,12,1/0,{inner:168});for(const W of[F,K])a.patches.register(W,18,1/0,{originY:-185,inner:168});const H=new jt(0,1,0,0);for(const W of[P,G])Fo(W,H,re.vale);for(const W of[D,$])Fo(W,H,0);const Z=uo(We(R,k),We(A,_),132,186),oe=uo(We(L),We(J),162,225),ee=uo(We(F),We(K),114,173),ce=S(0,re.vale+5,-12);a.updates.push((W,Q,O)=>{const X=Q.length(),te=Pt(W.camera),ue=X*te;V.copy(Q).y+=re.vale,Z(ue,ue<566&&!Zt(V,ce,42,168)?Yt(ue):0),oe(ue,Yt(ue)),ee(O*te,N(62,76,X)*Yt(O*te)),H.set(W.sun.x,W.sun.y,W.sun.z,N(43,82,X)),R.castShadow=k.castShadow=X<65})}function Xa(a){const t=new Uint8Array(524288),e=S(),n=S(),r=a.instanceMatrix.array;for(let i=0;i<r.length;i+=16){e.fromArray(r,i+12).normalize();const u=Math.atan2(e.z,e.x),g=Math.acos(e.y),c=(.46*n.fromArray(r,i+4).length()+.9)/re.vale,d=c*1024/ne,f=(u/ne+.5)*1024-.5,h=g*512/Math.PI-.5,m=d/Math.max(.003,Math.sin(Math.max(0,Math.min(Math.PI-g,g)-c)));for(let v=Math.max(0,Math.ceil(h-d));v<=Math.min(511,h+d);v++){const p=Math.PI*(v+.5)/512,w=Math.sin(p),x=1-e.y*Math.cos(p);for(let z=Math.ceil(f-m);z<=Math.floor(f+m);z++){const y=ne*((z+.5)/1024-.5),M=2*(x-w*(Math.cos(y)*e.x+Math.sin(y)*e.z))/(c*c);if(M>=1)continue;const C=(z&1023)+v*1024;t[C]=Math.max(t[C],255*Math.pow(1-M,2.6))}}}const l=new Ke(t,1024,512,Wo);return l.magFilter=l.minFilter=st,l.wrapS=Mn,l.needsUpdate=!0,l}function Za(a){const s=S(),o=S(),t=S(),e=S(),n=S(),r=384,l=new Uint8Array(r*r),i=new Ke(l,r,r,Wo);i.minFilter=i.magFilter=st;function u(g,c,d){if(s.distanceToSquared(g)<5**2)return;s.copy(g);const f=.5/(a+8);o.set(-c.z,0,c.x),o.lengthSq()<1e-10&&o.set(1,0,0),o.setLength(f),t.crossVectors(o,c),l.fill(0);for(const[h,m]of d.entries()){const v=m.mesh.instanceMatrix.array;for(let p=0;p<(m.shown+m.hidden)*16;p+=16){e.fromArray(v,p+12);const w=(.5+o.dot(e))*r-.5,x=(.5+t.dot(e))*r-.5,y=(n.fromArray(v,p).length()*(h?.83:.46)+.51)*r*f,b=h?235:170;for(let M=Math.ceil(x-y);M<=x+y;M++)for(let C=Math.ceil(w-y);C<=w+y;C++){const R=((C-w)**2+(M-x)**2)/(y*y);R<1&&(l[M*r+C]=Math.max(l[M*r+C],b*(1-R)**2))}}}i.needsUpdate=!0}return{map:i,east:o,north:t,bake:u}}function Qa(a,s,o,t){const e=a.crust.mesh.material,n=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+"-heath";const l={value:null},i=Za(t);return e.addEventListener("dispose",()=>{l.value?.dispose(),i.map.dispose()}),e.onBeforeCompile=(u,g)=>{n.call(e,u,g),u.uniforms.uRoots=l,u.uniforms.uWeathering=o,u.uniforms.uFloor={value:i.map},u.uniforms.uEast={value:i.east},u.uniforms.uNorth={value:i.north},u.uniforms.uRange={value:t},u.fragmentShader=`uniform sampler2D uRoots,uFloor;uniform float uWeathering,uRange; uniform vec3 uEast,uNorth;
`+u.fragmentShader.replace("float moss=(1.-s)*(1.-water);",`
      float moss=(1.-s)*(1.-water);
      if(uWeathering>.0){
        float wear=uWeathering*(1.-smoothstep(120.,260.,length(vViewPosition)));
        vec4 bank=triplanar(vCrust*.027+.048*(t.r-.5),w);
        float dew=smoothstep(.26,.7,.54*bank.r+.28*t.r+.18*q.r);
        float wild=smoothstep(.35,.73,.53*bank.a+.23*t.a+.24*q.r);
        vec3 matting=mix(vec3(1.16,.91,.69),vec3(.46,.79,.81),dew);
        matting*=.82+.21*wild+.38*(t.r-.42);
        float beds=smoothstep(.21,.75,s+.23*bank.r+.3*(t.r-.5));
        float cut=1.-smoothstep(.018,.19,bank.b);
        float edge=.37+.4*t.a+.33*bank.a;
        vec3 slate=mix(vec3(.056,.045,.047),vec3(.29,.238,.2),smoothstep(.28,.88,edge));
        slate*=.7+.55*t.r+.43*(q.r-.5)+.26*strata-.31*cut-.45*crack;
        vec3 stone=mix(base*matting,slate,beds*.87);
        vec2 root=vec2(.5+atan(up.z,up.x)/6.2831853,acos(clamp(up.y,-1.,1.))/3.14159265);
        float shadow=textureLod(uRoots,root,0.).r;
        vec2 patchUV=.5+vec2(dot(vCrust,uEast),dot(vCrust,uNorth));
        float shelter=textureLod(uFloor,patchUV,0.).r*(1.-smoothstep(.58*uRange,.96*uRange,length(vViewPosition)));
        stone*=1.-max(.74*shadow,.59*shelter);
        base=mix(base,max(stone,vec3(.005)),wear*(1.-water));
        bump+=wear*(.03*t.r+.018*q.r-.057*cut*beds);
        totalEmissiveRadiance+=wear*(1.-night)*vec3(.005,.025,.044)*
           (moss*(.13+.46*wild)+beds*.17)*(.54+.55*dew);
      }
      `)},{prepare(){o.value>0&&(l.value??=Xa(s))},bake:i.bake}}function Ja(a){const s=new le,o=new Y(7133),t=new E,e=new E;function n(u,g,c){const d=s.uv.length;s.tube(u,g,c,t.set(7950908).multiplyScalar(2.35),o),s.uv.fill(.5,d)}const r=u=>S(.016*u,.99*u,.02*u);n([r(-.12),r(.067),r(.18),r(.57),r(.88),r(.988)],[.058,.051,.032,.024,.015,.003],a?5:8);for(let u=0;u<6;u++){const g=ne*u/6+o.between(-.31,.31),c=S(Math.sin(g),0,Math.cos(g));n([r(.174),c.clone().multiplyScalar(.071).setY(.053),c.multiplyScalar(.154).setY(-.097)],[.018,.026,.012],4)}function l(u,g,c,d,f){const h=o.between(-.66,.66),m=o.between(.013,.05),v=S(Math.cos(d),h,-Math.sin(d)).multiplyScalar(c),p=S(),w=o.between(.77,1.32)*f,x=a?1:2;for(let z=0;z<=x;z++){const y=z/x;for(let b=0;b<3;b++){p.copy(u).lerp(g,y).addScaledVector(v,(b-1)*(.7+.34*y)),p.y+=.018*y*y-4*m*(1-y)*y-(b===1?0:c*.49),e.setRGB(.078+.203*y*y,.173+.117*y,.092+.012*y).multiplyScalar(w);const M=s.vertex(p,e,b*.5,y);z&&b&&s.quad(M-4,M-3,M,M-1)}}}const i=a?21:31;for(let u=0;u<i;u++){const g=u/i,c=.187+.78*g,d=u*2.399+o.between(-.17,.17),f=(.26-.205*g)*o.between(.8,1.18),h=f*o.between(.77,1),m=r(c),v=S(Math.sin(d),0,Math.cos(d)),p=m.clone().addScaledVector(v,f*.58).addScaledVector(Eo.DEFAULT_UP,-.015+.047*g),w=m.clone().addScaledVector(v,h);w.y+=o.between(.016,.103)+g*.075;const x=.57+.67*g;n([m,p,w],[.011-.007*g,.0058-.003*g,.001],3),l(m,w,f*.54,d,x);for(const z of[-1,1]){const y=d+z*o.between(.39,1.085),b=p.clone().addScaledVector(S(Math.sin(y),.41+.31*g,Math.cos(y)),f*.53);l(p,b,.323*f,y,x*1.26)}}return s.geometry}const Ho=`
  uniform float uWoodland;
  float pineDetail(vec3 root){
    vec3 delta=cameraPosition-(modelMatrix*vec4(root,1.)).xyz;
    return uWoodland*(1.-smoothstep(28.,57.,length(delta)));
  }
`;function Ha(a,s){const o=a.material,t=o.onBeforeCompile,e=o.customProgramCacheKey();o.customProgramCacheKey=()=>e+"-shelter",o.onBeforeCompile=(n,r)=>{t.call(o,n,r),n.uniforms.uWoodland=s,n.vertexShader=Ho+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float closeUp=pineDetail(instanceMatrix[3].xyz);
      transformed.xz*=1.-.62*closeUp;
      vColor.rgb*=mix(vec3(1.),vec3(.87,.68,.51),closeUp);
    `)}}function es(a,s,o){const t=new Ae({vertexColors:!0,side:Te,map:St(),alphaTest:.38});t.onBeforeCompile=r=>{r.uniforms.uWoodland=o.strength,r.uniforms.uPineTime=o.clock,r.uniforms.uPineSun=o.sun,r.vertexShader=Ho+`uniform vec3 uPineSun; uniform float uPineTime;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      float grow=pineDetail(root);
      float seed=dot(root,vec3(.61,-.33,.27));
      float spread=.97+.14*sin(seed+position.y*18.);
      transformed.xz*=grow*spread;
      float gust=sin(1.81*uPineTime-seed)*.051*length(position.xz);
      transformed.x+=gust*grow*uv.y;
      float day=smoothstep(-.25,.16,dot(normalize(root),uPineSun));
      vec3 facing=normalize(mat3(instanceMatrix)*vec3(position.x,.037,position.z));
      float shine=smoothstep(-.3,.95,dot(facing,uPineSun));
      vColor.rgb*=mix(vec3(.088,.153,.265),vec3(.61,.54,.53)+shine*vec3(1.18,.89,.39),day);
      vColor.rgb*=.57+.67*smoothstep(-.024,.69,position.y);
    `)};const e=new Float32Array(s.instanceMatrix.array),n=new Float32Array(s.instanceColor.array);for(let r=0;r<n.length;r+=3)n[r]=.48+n[r]*10,n[r+1]=.41+n[r+1]*4.4,n[r+2]=.56+n[r+2]*7;return{geometry:Ja(!a.quality),material:t,matrices:e,colors:n}}const Bt=[[0,1,1,2],[0,-1,2,1],[1,1,2,0],[1,-1,0,2],[2,1,0,1],[2,-1,1,0]];function _e(a){const s=Math.abs(a);return s<=.5?a*.5:Math.sign(a)*(s*1.5-.5)}function Jt(a,s){return(1+(Math.abs(a)<=.25?a*2:(a+Math.sign(a)*.5)/1.5))*.5*s}function ts(a,s){const o=re[a],t=[64,96,128][s],e=t+1,n=t*t*6+2,r=new Float32Array(n*3),l=new Float32Array(n*3),i=new Float32Array(e*e*6),u=new Uint32Array(e*e*6),g=new Map,c=[0,0,0],d=S();let f=0,h=o,m=o;for(let k=0;k<6;k++){const[A,_,q,T]=Bt[k];c[A]=_===1?t:0;for(let V=0;V<=t;V++)for(let I=0;I<=t;I++){c[q]=I,c[T]=V;const U=(k*e+V)*e+I;d.set(_e(c[0]*2/t-1),_e(c[1]*2/t-1),_e(c[2]*2/t-1));const D=d.length();d.multiplyScalar(1/D);const P=o+Io(a,d.x,d.y,d.z);if(h=Math.min(h,P),m=Math.max(m,P),i[U]=D/P,!I||!V||I===t||V===t){const j=(c[0]*e+c[1])*e+c[2],L=g.get(j);if(L!==void 0){u[U]=L;continue}g.set(j,f)}u[U]=f,d.multiplyScalar(P).toArray(r,3*f++)}}const v=new Oe;v.setAttribute("position",new we(r,3));const p=[{angle:Math.PI/4,end:0},{angle:Math.atan(1/.625),end:0},{angle:Math.atan(4),end:0},{angle:Math.PI/2,end:0},{angle:Math.PI,end:0}];function w(k){const A=n>65535?new Uint32Array((t/k)**2*36):new Uint16Array((t/k)**2*36);let _=0;for(let q=0;q<(k===1?5:1);q++){for(let T=0;T<6;T++)for(let V=0;V<t;V+=k)for(let I=0;I<t;I+=k){if(k===1){const F=Bt[T][2]===1?I:V;if((T===2?0:T===3?4:F>=t*.875?1:F>=t*.75?2:F>=t*.5?3:4)!==q)continue}const U=(T*e+V)*e+I,D=u[U],P=u[U+k],j=u[U+k*e],L=u[U+k*e+k];(I+V)/k&1?(A[_++]=D,A[_++]=P,A[_++]=j,A[_++]=P,A[_++]=L,A[_++]=j):(A[_++]=D,A[_++]=P,A[_++]=L,A[_++]=D,A[_++]=L,A[_++]=j)}k===1&&(p[q].end=_)}return A}const x=w(1);v.setIndex(new we(x,1)),v.computeVertexNormals();const z=S(),y=new E,b=v.getAttribute("normal");for(let k=0;k<n;k++)d.fromArray(r,k*3),z.fromBufferAttribute(b,k),gn(a,d,z,y),y.toArray(l,3*k);const M=new Float32Array(n*4),C=new Uint8Array(n*4),R=new Int8Array(n*3);C.fill(255);for(let k=1,A=0;k<=4;k*=2,A++)for(let _=0;_<6;_++)for(let q=0;q<=t;q+=k)for(let T=0;T<=t;T+=k){const V=T/k,I=q/k;if(!((V|I)&1))continue;const U=(_*e+q)*e+T,D=u[U],P=(V>>1)+(I>>1)&1?-1:1,j=k*((V&1)+(I&1)*P*e),L=u[U-j]*3,F=u[U+j]*3;for(let B=0;B<3;B++)M[D*4+B]=(r[L+B]+r[F+B])*.5,C[D*4+B]=Math.round((l[L+B]+l[F+B])*127.5),R[D*3+B]=Math.round((b.array[L+B]+b.array[F+B])*63.5);M[D*4+3]=(d.fromArray(r,L).length()+d.fromArray(r,F).length())*.5,C[D*4+3]=85*A}return{n:t,minR:h,maxR:m,bands:p,arrays:{position:r,albedo:l,normals:b.array,goal:M,paint:C,normGoal:R,inverseRadius:i,faces:x,half:w(2),quarter:w(4),eighth:w(8)}}}const en=re.vale,ho=S();function os(a,s,o){const t=Math.abs(s.x),e=Math.abs(s.y),n=Math.abs(s.z),r=t>e&&t>n?0:e>n?1:2,l=Math.max(t,e,n),i=2*r+ +(s.getComponent(r)<0),[,u,g,c]=Bt[i],d=s.getComponent(g)/l,f=s.getComponent(c)/l,h=Math.min(o-1,Jt(d,o)|0),m=Math.min(o-1,Jt(f,o)|0),v=_e(2*h/o-1),p=_e(2*(h+1)/o-1),w=_e(2*m/o-1),x=_e(2*(m+1)/o-1),z=(d-v)/(p-v),y=(f-w)/(x-w);function b(C,R){return ho.setComponent(r,u).setComponent(g,C).setComponent(c,R),ho.length()/(en+a.crust.height(ho))}let M;return h+m&1?M=z+y<1?b(v,w)*(1-z-y)+b(p,w)*z+b(v,x)*y:b(p,w)*(1-y)+b(v,x)*(1-z)+b(p,x)*(z+y-1):M=z>y?b(v,w)*(1-z)+b(p,w)*(z-y)+b(p,x)*y:b(v,w)*(1-y)+b(v,x)*(y-z)+b(p,x)*z,Math.sqrt(1+d*d+f*f)/M}function ns(a,s){const o=[64,96,128][a.quality],t=new Uint8Array(256*512*2).fill(255),e=S();for(let r=12;r<s.length;r+=16){e.fromArray(s,r);const l=e.length()+.4,i=2*(Math.floor(e.x*.5)+128+256*(Math.floor(e.z*.5)+(e.y>0?384:128)));for(let u=0;u<2;u++){const g=os(a,e,o>>u+1)-l;t[i+u]=Math.max(0,Math.min(t[i+u],128+Math.round(g*7)))}}const n=new Ke(t,256,512,zn);return n.needsUpdate=!0,n}function as(a,s,o){const t={value:null},e={value:0};for(const n of[s,o]){const r=n.material,l=r.customProgramCacheKey(),i=r.onBeforeCompile;r.customProgramCacheKey=()=>l+"-roots",r.onBeforeCompile=(u,g)=>{i.call(r,u,g),u.uniforms.uTreeSink=t,u.uniforms.uTreeTier=e,u.vertexShader=`uniform float uTreeTier; uniform sampler2D uTreeSink;
`+u.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        if(uTreeTier>0.){
          vec3 base=instanceMatrix[3].xyz;
          ivec2 address=ivec2(floor(base.xz*.5))+ivec2(128,base.y>0.?384:128);
          vec2 offsets=(texelFetch(uTreeSink,address,0).rg*255.-128.)/7.;
          float shift=offsets.x*min(uTreeTier,1.)+(offsets.y-offsets.x)*max(uTreeTier-1.,0.);
          transformed.y+=shift/length(instanceMatrix[1].xyz);
        }
      `)}}return s.material.addEventListener("dispose",()=>t.value?.dispose()),(n,r)=>{const l=Math.max(1,n.camera.projectionMatrix.elements[5]*(n.scope?.99:.6745)),i=r/(en*l);e.value=N(.71,.99,i)+N(1.94,2.76,i),i>.66&&i<3.5&&(t.value??=ns(a,s.instanceMatrix.array))}}function ss(){const s=new Uint8Array(262144),o=new Y(973);function t(n,r,l,i,u,g,c=!1){const d=l-n,f=i-r,h=1/(d*d+f*f+.001),m=Math.min(255,Math.ceil(Math.max(n,l)+u)),v=Math.min(255,Math.ceil(Math.max(r,i)+u));for(let p=Math.max(0,Math.floor(Math.min(r,i)-u));p<=v;p++)for(let w=Math.max(0,Math.floor(Math.min(n,l)-u));w<=m;w++){const x=Math.max(0,Math.min(1,((w-n)*d+(p-r)*f)*h)),z=((n+d*x-w)**2+(r+f*x-p)**2)/(u*u);if(z>1)continue;const y=4*(w+256*p),b=g*(.7+.39*x-.22*z);s[y]=Math.min(255,b*(.85+.23*p/256)),s[y+1]=Math.min(255,b*(c?.79:1)),s[y+2]=Math.min(255,b*(c?.64:.82)),s[y+3]=255}}for(let n=0;n<256*256;n++)s[4*n]=s[4*n+1]=s[4*n+2]=120;for(let n=0;n<31;n++){const r=o.between(-1,1),l=128+r*62+o.between(-12,12),i=r*49,u=o.between(154,232)*(1-.25*r*r),g=o.between(.64,1.14);t(l,-1,l+i,u,1.9,106*g);for(let c=0;c<36;c++){const d=o.between(.11,1),f=l+i*d,h=u*d,m=(1.18-d)*o.between(4,25)*o.sign();t(f,h,f+m,h+o.between(1,18),o.between(1.4,4.2),(114+104*d)*g)}if(!(o.unit()<.46))for(let c=0;c<9;c++){const d=l+i+o.between(-4,4),f=u+o.between(-10,10);t(d,f,d+o.between(-3,3),f+4,o.between(1.3,2.8),238,!0)}}const e=new Ke(s,256,256);return e.magFilter=st,e.minFilter=eo,e.generateMipmaps=!0,e.needsUpdate=!0,e}function rs(a){const s=new le,o=new E,t=S(),e=new Y(721),n=a?5:7;for(let l=0;l<n;l++){const i=2.399*l+e.between(-.36,.36),u=Math.cos(i),g=Math.sin(i),c=l/(n-1),d=.45+.57*c+e.between(-.09,.09),f=.65-.64*c+e.between(-.14,.14),h=e.between(.69,1.04),m=e.between(-.34,.34),v=e.between(-.2,.2);for(let p=0;p<2;p++)for(let w=0;w<3;w++){const x=(w-1)*h*.5+v*p,z=f*(p?1:.08)+(w===1?.075:-.033);t.set(u*x+g*z,p?d+m*x+(w===1?.064:-.042):-.17,-g*x+u*z),o.setRGB(.22+1.32*p,.18+1.09*p,.16+.72*p);const y=s.vertex(t,o,w*.5,p);p&&w&&s.quad(y-4,y-3,y,y-1)}}const r=s.vertex(t.set(.047,.57,-.029),o.setRGB(.89,.89,.73),.5,.53);for(let l=0;l<5;l++){const i=l*1.256637,u=Math.cos(i),g=Math.sin(i),c=s.vertex(t.set(.35*u,-.058+.09*Math.cos(i*2),.33*g),o.setRGB(.26,.24,.17),.5+.26*u,.44+.24*g);s.idx.push(r,c,l===4?r+1:c+1)}return s.geometry}function is(a,s){const o=new Ae({side:Te,vertexColors:!0,map:ss(),alphaTest:.37});return o.onBeforeCompile=t=>{t.uniforms.uSpring=a.spring,t.uniforms.uSun=a.sun,t.uniforms.uClock=a.clock,t.uniforms.uReach={value:s},t.vertexShader=`uniform float uSpring,uClock,uReach; uniform vec3 uSun;
`+t.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 root=instanceMatrix[3].xyz;
        float phase=dot(root,vec3(.6,-.49,.31))-uClock*1.82;
        float seed=dot(root,vec3(3.1,.47,1.14));
        transformed.x+=.052*uv.y*sin(phase);
        transformed.y*=.96+.17*sin(dot(position.xz,vec2(5.,2.))+seed);
        vec3 ray=normalize(mat3(instanceMatrix)*vec3(position.x,.46,position.z));
        float shine=smoothstep(-.33,.94,dot(ray,uSun));
        vColor.rgb*=.91+.24*sin(seed+position.x*3.1);
        float day=smoothstep(-.26,.18,dot(normalize(root),uSun));
        vColor.rgb*=mix(vec3(.072,.193,.31),vec3(.55,.55,.63)+shine*vec3(1.17,.97,.67),day);
        float dist=length(cameraPosition-(modelMatrix*vec4(root,1.)).xyz);
        transformed*=uSpring*(1.-smoothstep(.62*uReach,uReach,dist));
      `),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=.19+.81*smoothstep(0.,.21,min(vMapUv.x,1.-vMapUv.x));
        #include <alphatest_fragment>
    `)},o}function cs(a){const s=new le,o=new Y(747),t=new E,e=[],n=a===0?[6,5,3]:[8,7,5],r=[399900,8264242,11288888],l=[1923139,14242613,16553805],i=[7842385,16760195,16772523];for(const[d,f]of n.entries())for(let h=0;h<f;h++){let m=function(q,T,V,I,U){e.push(T);const D=q*x,P=z*T+x*M*q*q;return s.vertex(S(p*D-w*P,y+q*b+V,w*D+p*P),t.set(I).multiplyScalar(U),d,q)};const v=ne*(h/f+.22*d)+o.between(-.1,.1),p=Math.cos(v),w=Math.sin(v),x=o.between(.75,1.19)*[.9,.5,.28][d],z=x*[.305,.366,.56][d],y=[.002,-.05,.026][d],b=o.between(.8,1.17)*[.127,.45,.45][d],M=o.between(-.18,.18),C=m(0,0,0,r[d],.51),R=m(.55,-1,.056,l[d],o.between(.46,.68)),k=m(.61,0,d?.08:.051,i[d],o.between(.34,.61)),A=m(.58,1,.023,l[d],o.between(.67,.94)),_=m(1,.1,d?0:-.017,i[d],1);if(a===0)s.idx.push(C,R,k,C,k,A,R,_,k,k,_,A);else{const q=m(.85,0,.028,i[d],.92),T=m(.86,-.61,.046,l[d],.79),V=m(.81,.74,.016,l[d],.89);s.idx.push(C,R,k,C,k,A,R,T,q,R,q,k,k,q,V,k,V,A,T,_,q,q,_,V)}}const u=a?12:6,g=s.p.length/3;for(let d=0;d<u;d++){const f=ne*d/u,h=S(Math.sin(f),0,Math.cos(f)),m=d%2===1;e.push(0,0),s.vertex(h.clone().multiplyScalar(.132).setY(-.065),t.set(401434),0,0),s.vertex(h.multiplyScalar(m?.193:.151).setY(m?.207:.154),t.set(m?6780987:1200185),0,.27);const v=g+d*2,p=g+(d+1)%u*2;s.quad(v,p,p+1,v+1)}const c=s.geometry;return c.setAttribute("margin",new Ge(e,1)),c}function ls(a,s){const o=new Ae({side:Te,vertexColors:!0});return o.onBeforeCompile=t=>{Object.assign(t.uniforms,{uWetClock:a.clock,uWetGrowth:a.spring,uWetSun:a.sun,uWetReach:{value:s}}),t.vertexShader=`uniform float uWetClock,uWetGrowth,uWetReach; uniform vec3 uWetSun; attribute float margin; varying vec3 vVein;
`+t.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vec3 base=instanceMatrix[3].xyz;
     vVein=vec3(margin,uv.y,uv.x);
     float range=distance(cameraPosition,(modelMatrix*vec4(base,1.)).xyz);
     float phase=dot(base,vec3(4.29,1.7,3.644));
     float day=smoothstep(-.22,.24,dot(normalize(base),uWetSun));
     float crown=.5+.5*cos(uWetClock*.078539816-2.35619);
     float sway=sin(phase+1.51*uWetClock);
     float open=smoothstep(.12,.94,.78*crown+.16*day+.07*sway);
     float fold=uv.x<.5?0.:1.-open;
     transformed.xz*=1.-.5*fold;
     transformed.y+=uv.y*(.018*sway+fold*.094);
     transformed*=uWetGrowth*(1.-smoothstep(.58*uWetReach,uWetReach,range));
     if(uv.x<.5){
        vColor.rgb*=mix(vec3(.13,.22,.35),vec3(.76,.94,.8),day);
     }else{
        vColor.rgb*=mix(vec3(.35,.36,.62),vec3(1.,.82,.82),day);
        float heart=smoothstep(.5,.96,uv.y)*(.24+.39*uv.x);
        vColor.rgb+=mix(vec3(.13,.89,1.43),vec3(.79,.32,.062),day)*heart*(1.14-.77*crown)*(.91+.17*sway);
     }
   `),t.fragmentShader=`varying vec3 vVein;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
       float t=vVein.y;
       float d=abs(vVein.x);
       float vein=t*8.+.6*d*d-2.4*d;
       float edge=fwidth(vein);
       float side=smoothstep(.73,.98,cos(6.283185*vein))*(1.-smoothstep(.16,.53,edge));
       float axis=1.-smoothstep(.006,.043+fwidth(d),d);
       float leaf=1.-step(.5,vVein.z);
       float lit=smoothstep(.18,.62,t)*(1.-smoothstep(.73,.99,t));
       outgoingLight*=mix(.34,1.,smoothstep(.05,.81,t));
       outgoingLight*=1.+lit*(.39*axis+.27*side*leaf-.18*d);
       outgoingLight+=vec3(.048,.047,.008)*leaf*lit*(axis+.35*side);
       #include <opaque_fragment>
      `)},o}const de=re.vale,jo=S(),wo=new ke,us=new ke,fs=S(),hs=new ze,Ne=new E;class ht{matrices=[];colors=[];put(s,o,t,e,n,r,l){jo.copy(s).multiplyScalar(de+o),wo.setFromUnitVectors(ve,t).multiply(us.setFromAxisAngle(ve,e)),hs.compose(jo,wo,fs.set(n,r,l)).toArray(this.matrices,this.matrices.length),Ne.toArray(this.colors,this.colors.length)}}const tn=new E(4419923),on=new E(14660967),nn=new E(8823886),an=new E(6398108),sn=new E(12417374),mt=S(),Le=S(),Ft=S(),Ve=S(),Bo=S();function Xt(a,s,o){Le.set(-s.z,0,s.x),Le.lengthSq()<1e-10?Le.set(1,0,0):Le.normalize(),Ft.crossVectors(s,Le),mt.copy(s).multiplyScalar(de+o);const t=(a.crust.height(Bo.copy(mt).addScaledVector(Le,.32))-o)/.32,e=(a.crust.height(Bo.copy(mt).addScaledVector(Ft,.32))-o)/.32;return Ve.copy(s).addScaledVector(Le,-t).addScaledVector(Ft,-e).normalize(),s.dot(Ve)}const fe=S(),qe=S(),He=S(),ds=Math.cos(57/de),ms=Math.cos(15.8/de);function ps(a,s,o,t,e,n){const r=new ht,l=new ht,i=new ht,u=new ht,g=new ht,c=new Y(Math.imul(1483211205,s+5001)),d=de*de*(t-o)*n,f=Math.round(d*[1.43,2.17,3.06][a.quality]);for(let h=0;h<f;h++){const m=c.between(o,t),v=e+c.unit()*n;if(m>ds)continue;const p=Math.sqrt(1-m*m);fe.set(Math.cos(v)*p,m,Math.sin(v)*p);const w=a.crust.height(fe),x=fe.x*de,z=fe.z*de,y=m*de,b=1-N(-4.95,-2.6,w),M=N(8,20,w),C=xe(.087*x,.087*y,.087*z),R=xe(.31*x+3,.31*y-2,.31*z),k=Mt(.76+.47*C+.26*R-.19*M-.22*b),A=c.unit(),_=Xt(a,fe,w);if(A<.053+.055*N(.94,.61,_)+.027*b){if(fe.dot(Tt)>ms)continue;const V=.052+Math.pow(c.unit(),3.3)*(.62+.25*M+.25*(1-_)),I=x>0&&fe.y>Tt.y&&Math.abs(fe.dot(po))*de<2.2,U=V*c.between(.37,1.18)*(I?.42:1);Ne.set(c.choose([7824471,6188134,7564903,4999504,11113859])).multiplyScalar(c.between(.65,1.1)),u.put(fe,w-.48*U,Ve,c.azimuth(),V,U,V*c.between(.49,.94));continue}if(w<-4.65){if(A<.145+(.063+.06*C+.087*R)*1.05/(a.quality+1)&&_>.91){const V=c.between(.22,.51);Ne.setRGB(c.between(.73,1.18),c.between(.81,1.11),c.between(.8,1.14)),g.put(fe,w-.012,Ve,c.azimuth(),V,V,V)}continue}if(c.unit()>k*N(.49,.87,_))continue;if(A<.145){if(xe(.17*x-4,.17*y,.17*z+2)+R*.21<-.12)continue;const I=c.choose([16772567,16758617,16770956,16752784,13432826]),U=c.between(2,5);for(let D=0;D<U;D++){qe.copy(mt).addScaledVector(Le,c.between(-.82,.82)).addScaledVector(Ft,c.between(-.82,.82)).normalize();const P=c.between(.28,.68)*(1-.12*M-.14*b);Ne.set(I).multiplyScalar(c.between(.73,1.23)),i.put(qe,a.crust.height(qe)-.021,qe,c.azimuth(),P,P,P)}continue}const q=.47+.43*xe(.12*x,.12*y-4,.12*z)+.27*C+.13*R;Ne.copy(tn).lerp(nn,N(.12,.68,q)).lerp(on,N(.47,1.18,q)).lerp(sn,M*.46).lerp(an,b*.86).multiplyScalar(c.between(.69,1.27));const T=(.85+.35*k)*(1-.24*M-.32*b);if(A<.57){const V=c.between(.86,1.88)*(.48+.52*_)*(1-b*.13);r.put(fe,w-.133,Ve,c.azimuth(),V,c.between(.61,1.12)*T,V)}else{const V=c.between(.21,.51)*T;He.copy(fe).lerp(Ve,.67).normalize(),l.put(fe,w-.039,He,c.azimuth(),V,V,V)}}return[r,l,i,u,g]}function mo(a,s,o,t,e=null){const n=new It({vertexColors:!0,side:Te,map:e,alphaTest:e?.42:0});return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uSpring:a.spring,uClock:a.clock,uSun:a.sun,uReach:{value:s},uFlex:{value:o},uGlow:{value:t}}),r.vertexShader=`
      uniform float uSpring,uClock,uReach,uFlex,uGlow;
      uniform vec3 uSun;
      varying vec4 vTips;
    `+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_MAP
        transformed.y-=(1.-uv.y)*(.036+.18*abs(uv.x-.5));
      #endif
      vec3 root=instanceMatrix[3].xyz;
      vec3 up=normalize(root);
      vec3 prevailing=vec3(.76,.22,.53);
      float gust=sin(dot(root,vec3(.6,-.49,.31))-uClock*1.82)
           +.41*sin(dot(root,vec3(-.3,.28,.72))-uClock*2.53);
      float flex=uFlex*uv.y*uv.y*gust;
      vec3 delta=flex*(prevailing-dot(prevailing,up)*up)-abs(flex)*.18*up;
      for(int i=0;i<3;i++){
        vec3 axis=instanceMatrix[i].xyz;
        transformed[i]+=dot(axis,delta)/max(.002,dot(axis,axis));
      }
      vec3 eye=cameraPosition-(modelMatrix*vec4(root,1.)).xyz;
      transformed*=uSpring*(1.-smoothstep(uReach*.63,uReach,length(eye)));
      float dark=1.-smoothstep(-.23,.16,dot(up,uSun));
      float gleam=uGlow*(.75+.24*gust+.26*sin(4.*root.x+uClock*.65));
      vTips=vec4(dark,gleam,.43+.21*gust+.38*uv.y,uv.y);
    `),r.fragmentShader=`varying vec4 vTips;
`+r.fragmentShader.replace("#include <alphatest_fragment>",`
          #ifdef USE_MAP
            diffuseColor.a*=.31+.69*smoothstep(0.,.17,min(vMapUv.x,1.-vMapUv.x));
          #endif
          #include <alphatest_fragment>
        `).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal*=faceDirection;
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.31,.21,.095)*vTips.z*(1.-vTips.x);
        outgoingLight*=mix(vec3(1.),vec3(.39,.56,.87),vTips.x);
        outgoingLight+=vec3(.054,.51,1.16)*vTips.x*vTips.y*smoothstep(.71,1.043,vTips.w);
        #include <opaque_fragment>
      `)},n}function rn(a,s,o){const t=at(o.quality,.64),e=t.onBeforeCompile;return t.customProgramCacheKey=()=>"upland-scree",t.onBeforeCompile=(n,r)=>{e.call(t,n,r),n.uniforms.uSpring=a.spring,n.uniforms.uSun=a.sun,n.uniforms.uReach={value:s},n.vertexShader=`uniform float uSpring, uReach; uniform vec3 uSun; varying vec2 vTalus;
`+n.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 eye=cameraPosition-(modelMatrix*instanceMatrix[3]).xyz;
       transformed*=uSpring*(1.-smoothstep(uReach*.68,uReach,length(eye)));
       float night=1.-smoothstep(-.21,.17,dot(normalize(instanceMatrix[3].xyz),uSun));
       vTalus=vec2(position.y,night);
    `),n.fragmentShader=`varying vec2 vTalus;
`+n.fragmentShader.replaceAll("vAxis.y","dot(vAxis,normalize(vStone))").replace("#include <opaque_fragment>",`
        outgoingLight*=mix(vec3(1.),vec3(.26,.44,.67),vTalus.y);
        outgoingLight+=vec3(.008,.122,.21)*grow*lichen*vTalus.y*(.38+.62*vein);
        outgoingLight*=.22+.78*smoothstep(.43,.82,vTalus.x);
        #include <opaque_fragment>
      `)},t}const Nt=new Rt;class et{constructor(s,o,t,e,n,r,l=1.65){this.guard=l;const i=this.mesh=new ot(t,e,r);i.name=o,i.instanceMatrix.setUsage(Fe),i.instanceColor=new Dt(new Float32Array(3*r),3).setUsage(Fe),i.count=0,i.frustumCulled=!1,i.receiveShadow=!0,this.end2=(n+3)**2,s.add(i)}guard;mesh;end2;hidden=0;shown=0;add(s,o,t){const{matrices:e,colors:n}=s,{instanceMatrix:r,instanceColor:l}=this.mesh;for(let i=0;i<e.length;i+=16){Nt.center.fromArray(e,i+12);const u=Nt.center.distanceToSquared(o);if(u>this.end2)continue;if(this.shown+this.hidden>=r.count)break;Nt.radius=2.7+this.guard+.12*Math.sqrt(u);const g=t.intersectsSphere(Nt)?this.shown++:r.count-++this.hidden;for(let d=0;d<16;d++)r.array[g*16+d]=e[i+d];const c=i/16*3;for(let d=0;d<3;d++)l.array[g*3+d]=n[c+d]}}upload(){const s=this.mesh;if(s.count=this.shown,s.visible=this.shown+this.hidden>0,!!s.visible)for(const o of[s.instanceMatrix,s.instanceColor])this.hidden&&o.array.copyWithin(this.shown*o.itemSize,(o.count-this.hidden)*o.itemSize),o.clearUpdateRanges(),o.addUpdateRange(0,(this.shown+this.hidden)*o.itemSize),o.needsUpdate=!0}}function gs(a,s,o){const t=new nt;t.name="Drift meadow",a.planet.add(t);const e=a.quality,n=[22,28,34][e],r=.61*n,l=.86*n,i=Math.ceil(Math.PI*(n+4)**2*[1.5,2.1,2.8][e]),u=[new et(t,"Marram",o.cards,mo(s,n,.088,.035,o.seed),n,i),new et(t,"Silver bent",o.blades,mo(s,r,.066,.076),r,Math.ceil(i*.5)),new et(t,"Dusk stars",o.bloom,mo(s,l,.052,1),l,Math.ceil(i*.55)),new et(t,"Cloudstone",pt(197,!1,e===0),rn(s,l,a),l,Math.ceil(i*.34)),new et(t,"Tarn stars",cs(e),ls(s,l),l,Math.ceil(i*.29))];return cn(a,t,u,n,104,ps)}const vs=Math.cos(62/de),ws=Math.cos(22/de),ut=S();function xs(a,s,o,t,e,n){const r=new ht,l=new ht,i=new Y(Math.imul(1976990963,s+10071)),u=Math.round(de*de*(t-o)*n*[.107,.163,.204][a.quality]);for(let g=0;g<u;g++){const c=i.between(o,t),d=e+i.unit()*n;if(c>vs)continue;const f=Math.sqrt(1-c*c);if(fe.set(Math.cos(d)*f,c,Math.sin(d)*f),fe.dot(Tt)>ws)continue;const h=a.crust.height(fe),m=Xt(a,fe,h),v=N(.91,.59,m),{x:p,y:w,z:x}=mt,z=xe(.087*p,.087*w,.087*x),y=xe(.21*p-4,.21*w,.21*x+2),b=N(6,21,h),M=1-N(-4.95,-2.9,h);if(M>.98&&i.unit()<.84)continue;if(i.unit()<.073+.17*v+.063*b+.07*M){const _=i.between(.53,1.41)*(.84+.73*v+.21*b),q=Math.min(.92+.56*v,_*i.between(.39,.91));Ne.set(i.choose([9336674,9801600,7430745,9599336,8878445])).multiplyScalar(i.between(.67,1.08)),ut.crossVectors(fe,Ve),ut.lengthSq()<.002?ut.copy(Le):ut.normalize(),He.copy(ut).applyQuaternion(wo.setFromUnitVectors(Ve,ve));const T=Math.atan2(-He.z,He.x)+i.between(-.39,.39),V=.59/Math.max(.75,m);if(l.put(fe,h-V*q,Ve,T,_,q,_*i.between(.42,.64)),i.unit()<.61){qe.copy(mt).addScaledVector(ut,1.02*_*i.sign()).addScaledVector(He.crossVectors(fe,ut),_*i.between(-.53,.53)).normalize();const I=a.crust.height(qe);Xt(a,qe,I),Ne.multiplyScalar(.74),l.put(qe,I-.39*q,Ve,T+i.between(-.34,.34),_*.53,q*.63,_*.36)}continue}if(i.unit()>(.6+.57*z+.37*y-.17*b-.11*M)*N(.45,.84,m))continue;const R=.43+.52*xe(.071*p,.071*w-4,.071*x)+.22*z+.21*y;Ne.copy(tn).lerp(nn,N(.08,.61,R)).lerp(on,N(.44,1.15,R)).lerp(sn,b*.54+.29*N(.26,.87,y)).lerp(an,M*.68).multiplyScalar(i.between(.51,1.01)),He.copy(Ve).lerp(fe,.16).normalize();const k=i.between(.43,.89)*(.88+.27*z-.19*M),A=i.between(.66,2.18)*(.92+.23*y);if(r.put(fe,h-.085,He,i.azimuth(),A,k,A*i.between(.61,1)),i.unit()<.53){qe.copy(mt).addScaledVector(Le,i.between(.47,.86)*A*i.sign()).addScaledVector(Ft,i.between(-.61,.61)*A).normalize();const _=a.crust.height(qe);if(Xt(a,qe,_)<.62)continue;Ne.multiplyScalar(i.between(.71,1.16)),r.put(qe,_-.048,Ve,i.azimuth(),A*.67,k*.74,A*.44)}}return[r,l]}function bs(a,s,o,t,e){const n=new nt;n.name="Folded heath",a.planet.add(n);const r=a.quality,l=Math.ceil(Math.PI*(o+4)**2*[.16,.22,.28][r]),i=[new et(n,"Gilt heath",rs(!r),is(s,o),o,l),new et(n,"Slate beds",pt(709,!1,!0),rn(s,o,a),o,Math.ceil(l*.63))],u=es(a,e,{clock:s.clock,strength:s.spring,sun:s.sun}),g=new et(n,"Foxtail cedar boughs",u.geometry,u.material,57,u.colors.length/3,10);return cn(a,n,i,o,38,xs,t,{bank:g,points:u})}function cn(a,s,o,t,e,n,r,l){const i=Math.PI/e,u=S(),g=new ke,c=new ze,d=new ze,f=S(1,1,1),h=new kt;let m;const v=l?[...o,l.bank]:o;for(const b of v)b.mesh.onBeforeRender=(M,C,R)=>{b.mesh.count=b.shown+(R===m?0:b.hidden)},b.mesh.onAfterRender=()=>{b.mesh.count=b.shown};let p=new Map;const w=(t+3)*1.05+Math.max(7,de*i+1),x=1-.5*(w/de)**2,z=Math.ceil(w/(de*i))+1;function y(b,M,C){if(m=C,u.distanceToSquared(b)<2.7**2&&g.angleTo(C.quaternion)<.11&&c.equals(C.projectionMatrix))return;u.copy(b),g.copy(C.quaternion),c.copy(C.projectionMatrix),d.compose(b,g,f).invert().premultiply(c),h.setFromProjectionMatrix(d);const R=Math.floor(Math.acos(_t.clamp(M.y,-1,1))/i),k=new Map;for(const A of v)A.shown=A.hidden=0;for(let A=Math.max(0,R-z);A<=Math.min(e-1,R+z);A++){const _=(A+.5)*i,q=Math.sin(_),T=Math.cos(_),V=Math.cos((A+1)*i),I=Math.cos(A*i),U=Math.round(ne*q/i),D=ne/U;for(let P=0;P<U;P++){const j=(P+.5)*D;if(q*(M.x*Math.cos(j)+M.z*Math.sin(j))+M.y*T<x)continue;const L=A*256+P,F=p.get(L)??n(a,L,V,I,P*D,D);k.set(L,F);for(let B=0;B<o.length;B++)o[B].add(F[B],b,h)}}p=k,l&&l.bank.add(l.points,b,h);for(const A of v)A.upload();r?.(b,M,o)}return{group:s,refresh:y}}function ys(a,s,o){const t={clock:s,spring:{value:0},sun:{value:S()}},e={value:0},n=a.planet.getObjectByName("Upland forest"),r=a.planet.getObjectByName("Distant upland forest"),l=as(a,n,r),i=[53,66,73][a.quality],u=Qa(a,n,e,i);Ha(n,e);const g=S(),c=S();let d,f;a.updates.push((h,m,v)=>{if(l(h,v),d&&(d.group.visible=!1),f&&(f.group.visible=!1),e.value=0,v>248||m.lengthSq()<1444)return;g.copy(m),g.y+=de,c.copy(g).normalize();const p=2*de*de*(1-c.y);if(p<39**2)return;const w=c.distanceTo(Tt)*de;if(e.value=N(62,95,Math.sqrt(p))*N(24,48,w)*(1-N(100,248,v)),t.sun.value.copy(h.sun),u.prepare(),v>109||(e.value>0&&(f??=bs(a,{clock:s,spring:e,sun:t.sun},i,u.bake,n),f.group.visible=!0,f.refresh(g,c,h.camera)),v>52))return;const x=v-a.crust.height(c);x>21||(t.spring.value=N(39,57,Math.sqrt(p))*(1-N(6,21,x)),d??=gs(a,t,o),d.group.visible=!0,d.refresh(g,c,h.camera))})}const Ht=new E(7098938),ln=new E;function Ms(a){const s=new le,o=new Y(258),t=S(),e=new E;for(let i=0;i<a;i++){const u=o.azimuth(),g=o.between(-.46,.46),c=o.between(-.46,.46),d=Math.sin(u),f=Math.cos(u),h=o.between(.53,1.16),m=o.between(.16,.52),v=o.between(.031,.067),p=o.between(.75,1.1),w=s.vertex(t.set(g-f*v,-.045,c+d*v),Ht);s.vertex(t.set(g+f*v,-.045,c-d*v),Ht,1);const x=g+d*m*.27,z=c+f*m*.27;e.setRGB(p*.81,p,p*.84),s.vertex(t.set(x-f*v*.61,h*.57,z+d*v*.61),e,0,.57),s.vertex(t.set(x+f*v*.61,h*.57,z-d*v*.61),e,1,.57),e.setRGB(p*1.6,p*1.24,p*.88),s.vertex(t.set(g+d*m+.26*h,h,c+f*m),e,.5,h),s.quad(w,w+1,w+3,w+2),s.idx.push(w+2,w+3,w+4)}const n=s.geometry,r=n.getAttribute("normal"),l=n.getAttribute("position");for(let i=0;i<r.count;i++)t.fromBufferAttribute(l,i),t.set(t.x,.92,t.z).normalize(),r.setXYZ(i,t.x,t.y,t.z);return n}function zs(a,s){const o=new le,t=new E,e=S(),n=new E(7447366),r=o.vertex(e.set(-.013,0,0),Ht);o.vertex(e.set(.013,0,0),Ht,1),o.vertex(e.set(.132,.95,.062),n,1,.95),o.vertex(e.set(.106,.95,.062),n,0,.95),o.quad(r,r+1,r+2,r+3);for(let c=0;c<3;c++){const d=c*2.4,f=Math.sin(d),h=Math.cos(d),m=.39+.14*c,v=o.vertex(e.set(m*.12,m,m*.062),n,.5,m);o.vertex(e.set(m*.12+.1*f+.073*h,m+.135,m*.062+.1*h-.073*f),n,0,m+.135),o.vertex(e.set(m*.12+.22*f,m+.23,m*.062+.22*h),n,.5,m+.23),o.vertex(e.set(m*.12+.1*f-.073*h,m+.135,m*.062+.1*h+.073*f),n,1,m+.135),o.quad(v,v+1,v+2,v+3)}const l=new E(16756781).multiplyScalar(1.8),i=o.vertex(e.set(.12,.99,.062),l,.5,.99);for(let c=0;c<s;c++){const d=c*ne/s,f=Math.sin(d),h=Math.cos(d),m=.12+.128*f,v=.062+.128*h,p=o.vertex(e.set(.12+.032*f,.949,.062+.032*h),l,.5,.949);t.set(a).multiplyScalar(1.9),o.vertex(e.set(m+.064*h,1.007,v-.064*f),t,0,1.007),o.vertex(e.set(.12+.176*f,1.055,.062+.176*h),t,.5,1.055),o.vertex(e.set(m-.064*h,1.007,v+.064*f),t,1,1.007),o.quad(p,p+1,p+2,p+3),o.idx.push(i,p,1+i+(c+1)%s*4)}const u=o.geometry,g=u.getAttribute("normal");for(let c=i;c<g.count;c++)g.setXYZ(c,.14,1,.14);return u}function Ss(a){const s=new le,o=new Y(99),t=S(),e=new E;for(let l=0;l<(a===3?7:9);l++){const i=l*2.39996,u=Math.sin(i),g=Math.cos(i),c=o.between(.23,.76),d=o.between(.49,.89),f=s.p.length/3;for(let h=0;h<=a;h++){const m=h/a,v=.141*Math.sin(Math.PI*m),p=d*m*u,w=d*m*g,x=c*(1.65*m-.82*m*m)+Math.sin(m*Math.PI)*.29;if(e.setRGB(.23+m*.79,.27+m*.74,.31+m*.36),s.vertex(t.set(p-g*v,x-.051,w+u*v),e,0,m),e.setRGB(.52+m*1.23,.56+m*1.07,.53+m*.52),s.vertex(t.set(p,x,w),e,1,m),e.setRGB(.31+m*.74,.34+m*.67,.37+m*.35),s.vertex(t.set(p+g*v,x-.046,w-u*v),e,0,m),h){const z=f+(h-1)*3;s.quad(z,z+1,z+4,z+3),s.quad(z+1,z+2,z+5,z+4)}}}const n=s.geometry,r=n.getAttribute("normal");for(let l=0;l<r.count;l++)t.fromBufferAttribute(r,l),t.y=Math.abs(t.y)+.12,t.normalize(),r.setXYZ(l,t.x,t.y,t.z);return n}let Ze;function un(){if(Ze)return Ze;const a=256,s=new Uint8Array(a*a*4),o=new Y(114);for(let t=0;t<a*a;t++){const e=t*4;s[e]=s[e+1]=s[e+2]=173}for(let t=0;t<77;t++){const e=o.between(.065,.94),n=o.between(.25,.91)*(1-Math.abs(e-.5)*.64),r=o.between(-.18,.17),l=o.between(-.095,.13),i=o.between(.005,.016),u=o.between(.79,1.3);for(let g=0;g<n*a;g++){const c=g/(n*a),d=(e+r*c*c+l*c)*a,f=i*(1-.94*c*c)*a;for(let h=Math.max(0,Math.floor(d-f));h<=Math.min(a-1,Math.ceil(d+f));h++){const m=Math.abs(d-h);if(m>f+.5)continue;const v=(g*a+h)*4,p=u*(.27+.47*c+.39*g/a)*(1-.21*m/f);s[v]=Mt(p*(.81+.31*c))*255,s[v+1]=Mt(p)*255,s[v+2]=Mt(p*.84)*255,s[v+3]=Math.max(s[v+3],Mt(.5+f-m)*255)}}}return Ze=new Ke(s,a,a),Ze.generateMipmaps=!0,Ze.minFilter=Sn,Ze.magFilter=st,Ze.needsUpdate=!0,Ze}function ks(a,s,o){const t=new Y(10731),e=new le,n=new ie,r=S(),l=S(),i=new E;for(let h=0;h<2;h++)for(let m=0;m<=3;m++){const v=m/3;for(let p=0;p<=1;p++){const w=(v-.5)*(.83+p*.23),x=h?.06+Math.sin(1+v*6)*.09-.21*p:.11*Math.sin(v*4.5)-.14+.18*p;r.set(h?x+.4*w:w,p*(h?.87:1),h?w:x),i.setRGB(.58+.99*p,.59+.87*p,.71+.45*p);const z=e.vertex(r,i,v,p);p&&m&&e.quad(z-3,z-2,z,z-1)}}const u=e.geometry,g=u.getAttribute("normal");for(let h=0;h<g.count;h++)g.setXYZ(h,.11,1,.04);const c=[1420,2680,3650][a.quality];for(let h=0;h<c;h++){const m=t.azimuth(),v=t.between(8.3,44);let p=Math.sin(m)*v,w=Math.cos(m)*v;if(h%5===0){const k=t.between(35,54),A=t.between(-14,14);p=.55*k+.8352*A,w=-.8352*k+.55*A}const x=Ct(p,w);if(x<.47)continue;const z=xe(.234*p,2.8,.234*w);if(z<-.55&&t.unit()>.26)continue;let y=0;if(p*p+w*w>1296&&(y=a.crust.ground(p,w),y<-1.11||y>2.1||Math.abs(y-a.crust.ground(p+.57,w+.67))>.45))continue;const b=(.88+.28*z)*t.between(.44,.93)*(y<-.2?1.5:1),M=Math.min(x*1.7,t.between(1.73,2.86)),C=.53+.44*xe(p*.16,7.8,w*.16)+.19*z;i.copy(xo).lerp(ln.set(8628042),N(0,.71,C)).lerp(fn,N(.53,1.2,C)),y<-.2&&i.lerp(xo,.52),i.multiplyScalar(t.between(.75,1.27));const R=t.azimuth();vn(p,w,M*.54)||n.put(r.set(p,y-(y===0?.048:.14),w),se(R),l.set(M,b,M),i)}const d=dt(o,.112,un(),!1,69,!0);d.alphaTest=.36;const f=n.add(s,"Sheaves of bentgrass",u,d,!1);return a.patches.register(f,5,69,{foliage:a.quality===0}),a.updates.push((h,m)=>{f.visible=m.y<21}),u}const xo=new E(4420420),fn=new E(15252817);function Ct(a,s){return Math.min(Math.hypot(a,s)-7.56,Math.hypot(a,s+24)-7.58,s<0&&s>-24?Math.abs(a)-1.76:60)}function Cs(a,s){const{quality:o,site:t}=a,e=new Y(5206),n=new ie,r=[new ie,new ie,new ie],l=new ie,i=S(),u=S(),g=new E;function c(x,z){const y=Ct(x,z);if(y<0||x*x+z*z>1369)return;const b=xe(x*.33,3.5,z*.33),M=(.9+.38*b)*e.between(.19,.57)*(.73+.27*N(0,.51,y)),C=.58+xe(x*.16,7.8,z*.16)*.47+b*.17;g.copy(xo).lerp(ln.set(8627776),N(0,.72,C)).lerp(fn,N(.49,1.22,C)),g.multiplyScalar(e.between(.74,1.22)),n.put(i.set(x,-.023,z),se(e.azimuth()),u.set(M*1.13,M,M),g)}for(let x=0;x<[940,2070,4450][o];x++){const z=e.azimuth(),y=e.between(8,37);c(Math.sin(z)*y,Math.cos(z)*y)}for(let x=0;x<[1750,3570,6730][o];x++){const z=e.azimuth(),y=6*e.unit()**1.8,b=e.unit();b<.36?c(e.sign()*(1.78+y),e.between(-17,-6.8)):b<.71?c(Math.sin(z)*(7.64+y),Math.cos(z)*(7.64+y)-24):c(Math.sin(z)*(7.62+y),Math.cos(z)*(7.62+y))}for(let x=0;x<[66,117,162][o];x++){const z=e.azimuth(),y=e.between(7.67,13.4),b=x%5===0,M=b?e.sign()*e.between(1.91,5.1):Math.sin(z)*y,C=b?e.between(-17,-7):Math.cos(z)*y-(x%2?24:0),R=e.choose([0,0,0,1,1,2]),k=e.between(4,15);for(let A=0;A<k;A++){const _=M+e.between(-1,1),q=C+e.between(-1,1);if(Ct(_,q)<.028||_*_+q*q>36.8*36.8)continue;const T=e.between(.21,.59)*(R===1?1.14:.92),V=e.between(-.36,.36);g.setRGB(1,e.between(.76,1.19),e.between(.7,1.1)),r[R].put(i.set(_,0,q),se(e.azimuth(),V,-V*.61),u.setScalar(T),g)}}for(let x=0;x<[134,255,365][o];x++){const z=e.azimuth(),y=e.between(7.8,24),b=Math.sin(z)*y,M=Math.cos(z)*y-(x%2?4:0);Ct(b,M)<.43||(g.set(e.choose([4219449,4094023,7575362,8689732])),l.put(i.set(b,-.036,M),se(e.azimuth()),u.setScalar(e.between(.39,1.42)),g))}const d=new nt;d.name="Gusts in the upland meadow",t.add(d);const f=[21,42,56][o],h=dt(s,.089,void 0,!1,f),m=Ms(o===0?4:7),v=n.add(d,"Orchard grass",m,h,!1);l.add(d,"Bracken",Ss(o===0?3:5),dt(s,.05,void 0,!1,f),!1);const p=[16771799,16234291,16730414].map((x,z)=>zs(x,o===0?5:[7,5,5][z]));r.forEach((x,z)=>x.add(d,"Star poppies",p[z],h,!1));for(const x of d.children)a.patches.register(x,3,f,{foliage:o===0&&x===v});const w=ks(a,d,s);ys(a,s,{cards:w,seed:un(),blades:m,bloom:p[0]}),a.updates.push((x,z)=>{d.visible=z.length()<109&&z.y<f+2})}const me=(a,s,o)=>S(.55*a+.8352*s,o,-.8352*a+.55*s),Ot=-Math.asin(.55);function _s(a,s,o){const t=new le,e=new Y(73347),n=new E,r=[];function l(b,M,C,R,k=!1){const{run:A,side:_,top:q,width:T,depth:V,yaw:I}=b,U=q-M,D=k?a?6:5:a?9:7,P=Math.cos(I),j=Math.sin(I),L=e.between(.1,1.1)*ne/D,F=e.between(-.154,.132),B=e.between(-.085,.073),G=e.between(.42,.715),$=e.between(-.48,.59),J=t.p.length/3,K=k?[[0,.88,.44],[.7,1.042,.92],[1,.73,1.19]]:U>9?[[0,1.06,.43],[G,.993,.96],[G+.034,.944,.59],[.9,1.032,1.08],[1,.837,1.17]]:[[0,.952,.52],[.42,1.081,.94],[.855,1.03,1.064],[1,.729,1.27]],H=Array.from({length:D},(ee,ce)=>{const W=ce*ne/D+L+e.between(-.116,.115),Q=Math.cos(W),O=Math.sin(W),X=e.between(.941,1.115)/Math.pow(Q**4+O**4,.25);return[Q*X,O*X,e.between(-1,1),e.between(.786,1.19)]});for(let ee=0;ee<K.length;ee++){const[ce,W,Q]=K[ee];for(let O=0;O<D;O++){const[X,te,ue,Me]=H[O],Se=ce===1?R:C,ae=M+ce*U+Se*($*X+.142*te+.561*ue+e.between(-.061,.061)),pe=W+e.between(-.045,.067),$e=T*(X*pe+(ce-.65)*F),he=V*(te*pe+(ce-.5)*B),be=me(A+he*P+$e*j,_+$e*P-he*j,ae);n.copy(b.color).multiplyScalar(Q*Me*e.between(.91,1.09));const ye=t.vertex(be,n);if(ee>0){const ge=O===D-1?ye+1-D:ye+1;t.quad(ye-D,ge-D,ge,ye)}}}const Z=t.vertex(me(A,_,q+R*.23),n.copy(b.color).multiplyScalar(1.39)),oe=J+D*(K.length-1);for(let ee=0;ee<D;ee++)t.idx.push(Z,oe+ee,oe+(ee+1)%D);if(s.includes(b)&&(A<63.6||A<65&&_>12)&&Math.abs(_)>4.85&&q>3.82){let ee=0;for(let Q=1;Q<D;Q++)H[Q][1]<H[ee][1]&&(ee=Q);const ce=S().fromArray(t.p,3*(oe+ee)),W=S().fromArray(t.p,3*(oe+ee-D));r.push({cap:ce,rim:W,len:q*.121})}}for(const b of s){const M=Math.abs(b.side)>3.8;M?b.color.lerp(new E(8414041),.29):b.color.lerp(new E(3359573),.61),l(b,-5.4,M?.78:.56,M?.38:.16)}const i=[[59.66,-1.43,10.83,2.03,1.87],[59.38,1.38,10.87,1.83,1.64],[60.18,-.39,11.47,.62,2.14],[60.87,-3.37,11.19,1.13,2.62],[60.19,3.67,11.46,1.34,2.31],[56.32,3.83,7.23,1.31,1.1],[58.74,-3.9,5.38,1.19,1.02],[57.63,-4.27,1.14,1.05,1.39],[56.51,1.04,.14,2.13,1.53],[55.17,-5.64,.05,1.77,1.48],[54.17,5.57,.53,1.1,1.47],[53.53,6.97,1.01,1.76,1.11],[54.82,-6.91,2.14,1.37,1.29],[54.03,-7.37,.46,1.39,1.57],[53.79,-9.39,1.21,1.97,1.07],[55.2,-12.63,3.3,1.83,.89],[56.07,8.78,2.09,1.42,.98],[57.48,11.74,3.91,1.79,.93],[54.35,-4.74,.14,1.16,.91],[56.31,-5.86,2.93,1.64,1.067],[57.34,-4.84,4.23,1.71,1.21],[59.94,-5.24,8.33,2.24,1.48],[60.11,-9.42,6.93,2.14,1.31],[61.76,-10.94,8.63,1.93,1.59],[62.41,-12.13,9.43,1.89,1.55],[55.84,5.51,1.73,1.72,1.02],[59.11,7.56,5.86,2.07,1.12],[60.43,8.73,7.93,2.18,1.17],[59.51,10.19,6.24,1.82,1.56],[61.23,10.89,8.03,2.11,1.34],[62.16,13.16,7.31,2.27,1.43],[60.07,6.57,9.37,1.16,1.07],[63.16,-3.81,11.84,1.17,2.77],[65.85,-3.52,12.23,.93,1.65],[65.29,3.9,12.56,1.33,1.69],[57.6,-2.69,3.46,1.29,1.04],[56.35,-2.04,1.74,1.23,.97],[55.91,-3.53,1.95,1.11,.89],[54.62,-2.96,.09,.91,.89],[55.14,-.87,-.43,1.06,.98],[56.62,.83,1.54,1.03,.93],[57.91,1.31,3.07,1.31,1.36],[55.23,2.74,-.47,1.34,.79]];for(const[b,M,C,R,k]of i){const A=Math.abs(M)<3.4,_={run:b,side:M,top:C,width:R,depth:k,yaw:e.between(-.271,.242),color:new E(e.choose(A?[4867914,3293508,5328977]:[7824221,7428948,6115408,5325899]))};l(_,C>6?-2:-3.83,.43,C>6?.142:.309,C<6)}function u(b,M,C,R,k=!1){const A=k?a?3:2:a?5:3;for(let _=0;_<A;_++){const q=Ot+(k?e.between(-.63,.63):e.azimuth()),T=se(q,k?e.between(1.91,2.91):e.between(.07,1.21),e.between(-.52,.52)),V=R*e.between(.71,1.31);n.set(e.choose(k?[10926422,10068821,7580752]:[10400831,10463827,7507016,7709002,6000467])),o.put(me(b,M,C),T,S(.94*V,V*(k?1.31:1.08),.93*V),a?n:n.multiplyScalar(.67))}}function g(b,M,C,R){const k=new E(6768438),A=e.choose([-1,1]),_=T=>me(b-.115*T*R,M+(.11*T+.026*Math.sin(T*7.2))*R*A,C+R*T);t.tube([_(-.124),_(.277),_(.561),_(.99)],[.039,.028,.017,.006].map(T=>T*R),5,k,e);const q=a?6:4;for(let T=0;T<6;T++){const V=.227+.131*T,I=_(V);for(let U=0;U<q;U++){const D=2.17*T+ne*U/q,P=R*(.361-.267*V)*e.between(.94,1.136),j=Ot+D,L=P*.171,F=I.clone().add(S(L*Math.sin(j),.013*R,L*Math.cos(j)));o.put(F,se(j,1.286-.83*V,.137),S(1.045*P,1.417*P,.93*P),n.set(e.choose([4286011,6587197,5668161,4745781])))}}}g(62.11,6.51,14.27,4.18),g(61.14,5.19,13.58,3.34),g(59.78,-5.44,8.65,2.61),g(56.34,-11.6,4.36,4.42),g(58.89,9.52,3.52,3.76);for(const b of s){if(b.run>65||Math.abs(b.side)<3.67)continue;const{run:M,side:C,depth:R,top:k}=b;u(M-R*.49,C,k-.27,e.between(.77,1.211)),!(b.run>63||Math.abs(b.side)<4.58)&&u(M-R*.81,C-.27,k-.18,1.01,!0)}for(const[b,M,C,R,k]of i)Math.abs(M)<3.1||M===3.83||M===-4.84||M===-3.53||M===-4.74||(u(b-k*.235,M+.24*R,C-.129,e.between(.58,1.16)),Math.abs(M)<7&&M!==3.67&&M!==-5.86&&u(b-.761*k,M,C-.136,e.between(.48,.95),!0));const c=[[63,-.58,11.48,.81,.67],[63.84,-.89,11.74,.37,.44],[61.84,-.21,11.61,.73,1.04],[64.19,2.48,11.66,.47,.7],[65.24,2.94,12.04,.77,.98],[66.28,-2.81,12.54,.85,.87],[66.65,-1.63,12.64,.81,.77],[66.82,.34,12.83,.72,.61],[67.11,1.84,12.96,.95,.8]];for(const[b,M,C,R,k]of c)l({run:b,side:M,top:C,width:R,depth:k,yaw:e.between(-.37,.31),color:new E(8549222)},C-1.61,.249,.187,!0);u(66.18,-2.84,12.37,.89),u(66.83,.54,12.71,.71),u(67.05,1.82,12.77,1.04);const d=new E(5784104);for(const{cap:b,rim:M,len:C}of r){const R=M.clone().add(me(-.096,-.137,-.53*C)),k=R.clone().add(me(-.04,.159,-.293*C)),A=M.clone().add(me(-.07,.035,.05));t.tube([b,A,R,k],[.055,.046,.033,.019],3,d,e);for(const[_,q]of[b,A,R,k].entries()){const T=(1.35-_*.219)*e.between(.53,.774),I=_===0||_===2?e.choose([12877357,12097832,12544818]):e.choose([10126380,9475129]),U=se(Ot+e.between(-.98,.74),_===0?.77:e.between(1.81,2.69),e.between(-.54,.62));o.put(q,U,S(T,T*1.33,T),n.set(I).multiplyScalar(a?1:.622)),a&&_<3&&o.put(q,se(Ot+.63,1.22,.5),S(T,T*.93,T),n.multiplyScalar(1.19))}}for(const[b,M,C,R,k]of[[53.37,-4.62,-.44,1.31,.98],[53.89,-5.19,-.03,.94,1.21],[53.63,-2.89,-.57,.86,.73],[55.22,-4.39,1.04,1.36,.77],[54.16,-5.79,-.04,1.04,1.12],[55.51,-5.55,1.62,1.22,.77]])l({run:b,side:M,top:C,width:R,depth:k,yaw:e.between(-.49,.38),color:new E(5851202)},-2,.37,.28,!0);const f=t.geometry.toNonIndexed().deleteAttribute("uv"),h=f.getAttribute("normal"),m=h.clone();f.computeVertexNormals();const v=S(),p=S();for(let b=0;b<h.count;b++)v.fromBufferAttribute(h,b),p.fromBufferAttribute(m,b),v.lerp(p,.327).normalize(),h.setXYZ(b,v.x,v.y,v.z);const w=f.getAttribute("color");f.setAttribute("color",new kn(Uint8Array.from(w.array,b=>Math.round(Math.min(1,b)*255)),3,!0)),f.setAttribute("normal",new Cn(Int16Array.from(h.array,b=>Math.round(b*32767)),3,!0));const x=at(a,.968),z=x.onBeforeCompile;x.customProgramCacheKey=()=>"spring-edge",x.onBeforeCompile=(b,M)=>{z.call(x,b,M),b.fragmentShader=b.fragmentShader.replace("#include <lights_fragment_begin>",`
      float side=dot(vStone.xz,vec2(.8352,.55));
      float rust=sin(vStone.y*3.75+side*.713+.81*clouds.r+1.2*stains.r);
      float fault=smoothstep(.77,.98,rust);
      float wet=1.-smoothstep(2.4,5.41,abs(side)+.83*clouds.g);
      float shadow=.69*wet+.21*leak;
      material.diffuseColor*=mix(vec3(1.085,.995,.926),vec3(.29,.477,.572),shadow);
      material.diffuseColor*=1.-.33*fault*(1.-grow);
      material.diffuseColor+=vec3(.06,.041,.025)*smoothstep(.73,.82,rust)*(1.-fault);
      #include <lights_fragment_begin>
    `)};const y=new At(f,x);return y.receiveShadow=!0,y.name="The spring escarpment",y}const hn=`
  vec3 prism(float angle){
    vec3 weight=max(vec3(0.),1.-abs(vec3(angle)-vec3(.739,.754,.768))*42.);
    float energy=max(weight.r,max(weight.g,weight.b));
    return weight*weight-vec3(.31)*energy;
  }
`;function As(a,s){const o=new le,t=new E,e=o.vertex(me(49.6,0,-1.04),t,2.5,.5);for(let i=0;i<60;i++){const u=i*ne/60,g=Math.sin(u),c=Math.cos(u);o.vertex(me(49.6+c*10.78,g*10.25,-1.04),t,2.5+g*.5,.5+c*.5),o.idx.push(e,e+i+1,e+(i+1)%60+1)}function n(i,u,g,c,d,f,h,m,v,p){const w=c>1.5?s?11:8:c>.84?s?6:5:c>.51?4:2,x=h<5?10:s?20:15,z=Math.sqrt(3.5/h),y=p?-8:0;for(let b=y;b<=x;b++){const M=Math.max(0,b/x),C=Math.max(0,-b),R=1-.339*Math.sin(3.1*M)+v*M*M;for(let k=0;k<=w;k++){const A=k/w,_=A-.5,q=u+A*c,T=Math.sin(5.38*q)*.62+Math.sin(13.25*q)*.41,V=.159*Math.sin(q*5.23+3.15*M)*M+.135*Math.cos(q*1.68+M)*M;let I=u+_*c*R+M*f+V+T*.144*M*M,U=i-d*M+T*(.17+.28*M)+_*_*.862,D=g-h*M*M+T*.089+.073*Math.sin(4*I+1.3*M);if(C&&p){const j=Math.min(1,.5*C),L=58.56+C*1.274,F=p[0]+A*(p[1]-p[0])+.177*Math.cos((L-59.67)*.62),B=11.25+.253*Math.max(0,L-62.62)+.062*Math.sin(2.37*F+L);I+=j*(F-I),U=(1-j)*(U+C*1.274)+j*L,D+=j*(B-D)}const P=o.vertex(me(U,I,D),t.setRGB(m,c,z),A,M-.193*C);k&&b>y&&o.quad(P-w-2,P-w-1,P,P-1)}}}n(58.86,2.42,11.21,1.21,2.95,1.08,4.35,.91,.39,[1.93,3.27]),n(58.43,-2.58,11.21,.92,2.54,-1.57,7.21,.69,.71),n(56.31,-4.25,4.39,1.13,4.49,.19,5.57,.72,.65),n(58.61,-1.63,11.24,2.13,5.92,-.12,12.56,.967,.27,[-3.23,-.41]),n(58.52,-.38,11.23,.43,5.8,-.56,12.58,.48,1.48),n(58.42,.94,11.29,2.57,6.01,.21,12.42,.975,.31,[-.41,1.93]),n(58.51,2.12,11.31,.42,6.8,.59,12.54,.57,1.52),n(56.32,3.72,7.41,1.41,3.87,.72,8.57,.85,.25),n(56.36,3.22,7.45,.59,4.16,-.09,8.57,.59,.63),n(58.18,-1.86,11.27,.48,6.54,-1.08,12.44,.48,1.36),n(58.21,.72,11.29,.64,6.94,-.67,12.6,.44,1.45);const r=new vt({side:Te,transparent:!0,fog:!0,depthWrite:!1,vertexColors:!0,uniforms:{...Lo.clone(Uo.fog),visibility:{value:1},t:a,pattern:{value:Ce()},sun:{value:new Vt}},vertexShader:`
      varying vec3 river,ray;
      varying float height;
      varying vec2 flow,site;
      uniform float t;
      #include <fog_pars_vertex>
      void main(){
        vec3 p=position;
        flow=uv;
        river=color;
        if(uv.x<1.5 && uv.y>0.){
          float phase=(uv.y-t*river.b)*8.4;
          float fan=uv.y*(1.23-.38*river.r)*.225;
          p.xz+=fan*vec2(cos(phase+position.x*.9),sin(phase*1.3+position.z*.78));
        }
        site=vec2(dot(p.xz,vec2(.8352,.55)),dot(p.xz,vec2(.55,-.8352)))-vec2(0.,49.6);
        height=p.y;
        ray=cameraPosition-(modelMatrix*vec4(p,1.)).xyz;
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      varying vec3 river,ray;
      varying float height;
      varying vec2 flow,site;
      uniform float t,visibility;
      uniform sampler2D pattern;
      #include <fog_pars_fragment>
      uniform vec3 sun;
      ${hn}
      vec4 fall(){
        float u=flow.x,v=flow.y;
        float width=river.g;
        float foot=smoothstep(.56,.977,v);
        float crest=1.-smoothstep(.0,.21,abs(v-.035));
        float source=1.-smoothstep(-.31,.032,v);
        float edge=min(u,1.-u);
        // Flow UVs follow time of flight. Texture features stretch as they
        // accelerate, then strand into individual glints at the free edges.
        float travel=v*.529/river.b;
        vec2 st=vec2(u*width+.57*width,travel);
        vec2 stream=vec2(.917*site.x,(9.04-site.y)/6.28);
        st=mix(st,stream,source)+vec2(.014,-.529)*t;
        vec4 swell=texture2D(pattern,st*vec2(.44,.75));
        st.x+=(swell.r-.5)*(.069+.14*foot+.163*(1.-river.r));
        vec4 foam=texture2D(pattern,st*vec2(1.23,1.713)+swell.rg*vec2(.104,.061));
        vec4 fine=texture2D(pattern,st*vec2(2.62,4.15)+vec2(foam.r*.171,foam.g*.063));
        float volume=.44*swell.r+.36*foam.r+.2*fine.r;
        float thread=smoothstep(.45,.86,.58*foam.r+.31*fine.r+.17*fine.g);
        float foamLine=1.-smoothstep(0.,.083,fine.b);
        float skim=smoothstep(.45,.84,volume+.076*foamLine+.117*thread+.045*crest);
        float fray=clamp((1.-river.r)*1.53+foot*.42+.31*v,0.,1.);
        float body=smoothstep(.0,.124+fray*.113,edge+(volume-.59)*(.26+.73*fray));
        body=mix(body,1.-smoothstep(2.99,3.27,abs(site.x)),source);
        float aeration=clamp(.076+.23*volume+.37*thread+.35*skim+.241*foot-.44*source,0.,1.);
        vec3 tail=mix(vec3(.019,.119,.146),vec3(.41,.724,.789),aeration);
        vec3 water=mix(tail,vec3(1.07,1.224,1.07),.64*skim+.083*thread+.146*crest);
        water+=vec3(.71,.57,.41)*smoothstep(.76,.91,.7*fine.r+.23*foam.g+.16*foamLine);
        vec3 spring=mix(vec3(.022,.133,.139),vec3(.086,.242,.241),.66*foam.r+.34*swell.r);
        spring+=vec3(.324,.481,.441)*pow(skim,3.)*(.38+foamLine*.48);
        water=mix(water,spring,source);
        water+=prism(dot(normalize(ray),sun))*foot*(.117+.38*skim);
        float bite=smoothstep(.42,.81,volume+thread*.14);
        float alpha=(.44+.312*bite+.21*volume+.082*foot+.42*source)*river.r;
        alpha*=body*(1.-fray*(1.-smoothstep(.27,.619,volume+fine.g*.097)));
        alpha*=smoothstep(-1.08,-.65,height+(fine.r-.48)*.67);
        alpha*=1.-.13*foot*(1.-foamLine);
        alpha=mix(alpha,.856*body,source);
        return vec4(max(vec3(0.),water),clamp(alpha,0.,1.));
      }
      vec4 tarn(){
        vec4 ripple=texture2D(pattern,site*vec2(.182,.364)+vec2(.031,.085)*t);
        vec4 swirl=texture2D(pattern,site*.283+ripple.rr*.113+vec2(.032,-.06)*t);
        vec4 tiny=texture2D(pattern,site*vec2(.573,1.016)-vec2(.08,.121)*t+swirl.rg*.036);
        vec2 offset=(ripple.rg*1.19+swirl.gr*.53-.86);
        vec2 area=site+.34*offset;
        float bank=smoothstep(7.1,10.5,length(area));
        float mid=length((area-vec2(1.07,2.63))*vec2(.62,.94));
        float left=length((area-vec2(-2.08,2.96))*vec2(.686,.98));
        float lowerLeft=length((area-vec2(-4.08,2.54))*vec2(.91,1.09));
        float right=length((area-vec2(4.13,2.98))*vec2(.83,1.04));
        float d=min(min(lowerLeft+.57,mid),min(left+.17,right+.31));
        float a=sin(9.27*mid-4.2*t+swirl.r*4.);
        float b=sin(8.4*left-4.2*t+tiny.r*3.);
        float rings=.31*a+.32*b+.37*sin(9.*right-4.4*t+4.*ripple.r);
        float surge=1.-smoothstep(.84,2.97,d+.32*rings+.54*(swirl.r-.47));
        float foam=1.-smoothstep(.41,1.91,d+.41*rings+.7*(tiny.r-.51));
        float fringe=1.-smoothstep(.027,.163,tiny.b+.068*ripple.r);
        vec3 look=normalize(ray);
        vec2 ground=vec2(dot(look.xz,vec2(.8352,.55)),dot(look.xz,vec2(.55,-.8352)));
        float fresnel=pow(1.-abs(look.y),3.);
        // Trace the two bright drops where the reflected ray meets the
        // bluff. Skew the reflected bands by the animated ripple gradient.
        float reach=max(0.,(5.07-site.y)/max(.12,-ground.y));
        vec2 mirror=vec2(site.x,0.)+vec2(-ground.x,abs(look.y))*reach;
        mirror+=offset*vec2(2.82,2.44);
        float silver=1.-smoothstep(.29,1.81,min(abs(mirror.x-1.07),abs(mirror.x+2.1)+.38));
        silver*=smoothstep(.02,.42,-ground.y)*(1.-smoothstep(9.3,13.,mirror.y));
        float spark=smoothstep(.774,.912,ripple.r*.42+tiny.g*.312+swirl.r*.407+.081*rings);
        float wave=sin(10.23*d-4.4*t+swirl.r*2.96+ripple.r*.89+.26*a+.48*b);
        float ring=smoothstep(.65,.93,wave)*(1.-smoothstep(.57,5.76,d))*smoothstep(.23,.71,tiny.r*.47+swirl.r*.529);
        float veil=smoothstep(.5,.89,swirl.r*.42+ripple.g*.53+tiny.r*.21);
        float jetty=1.-smoothstep(.77,1.64,abs(area.x+1.8));
        jetty*=1.-smoothstep(-4.46,-2.71,area.y);
        vec3 water=mix(vec3(.012,.127,.122),vec3(.002,.03,.043),bank);
        water+=vec3(.051,.077,.064)*(ripple.r-.49)+.012*rings;
        water+=fresnel*mix(vec3(.094,.117,.143),vec3(.441,.516,.483),silver)*(.56+.74*swirl.r);
        water*=1.-.69*jetty;
        water=mix(water,vec3(.27,.58,.51),surge*(.54+.4*swirl.g));
        water=mix(water,vec3(.95,1.06,.943),min(1.,foam*.94+surge*fringe+.16*surge*swirl.r));
        water+=vec3(.361,.51,.492)*ring;
        water+=vec3(.049,.147,.15)*veil*min(1.,.41+1.37*fresnel);
        water+=vec3(.99,.824,.57)*spark;
        // The shell of the lantern and the sky meet in the broken surface.
        vec2 light=site-vec2(-.596,-3.805)-2.78*ground/max(.13,abs(look.y));
        float lamp=1.-smoothstep(.18,1.09,length(light+offset*1.21));
        float gold=pow(max(0.,dot(look,vec3(-sun.x,sun.y,-sun.z))),13.);
        water+=vec3(1.41,.547,.147)*(lamp*(.19+veil+spark)+gold*(.22*veil+.84*spark));
        return vec4(water,.759+.14*fresnel+.101*foam);
      }
      void main(){
        vec4 c=flow.x<1.5 ? fall() : tarn();
        gl_FragColor=vec4(c.rgb,c.a*visibility);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `});r.forceSinglePass=!0;const l=new At(o.geometry.deleteAttribute("normal"),r);return l.name="Windfall and tarn",l}function Rs(a,s){const o=new Y(309),t=[351,712,937][s],e=[[52.33,1,-1,.99],[52.28,.56,-1,1],[52.7,-1.98,-1,.94],[52.51,4.1,-1,.79],[55.72,3.44,7.22,.49],[56.32,-4.2,4.17,.43],[51.98,-4.11,-1,.68]],n=[[58.46,-2.41,11.12,-6.49,-1.13,12.36],[58.62,.67,11.24,-6.63,1.96,12.44],[58.37,.62,11.23,-6.53,-1.4,12.43],[56.05,3.51,7.41,-4.21,1.82,8.61],[56.18,-4.26,4.34,-4.37,.25,5.55]],r=[],l=[],i=[];for(let f=0;f<t;f++){if(f%3===0){const[C,R,k,A,_,q]=o.choose(n),T=me(C+o.between(-.24,.21),R+o.between(-.29,.29),k),V=me(A+o.between(-.64,.47),_+o.between(-.71,.68),-q);r.push(T.x,T.y,T.z),l.push(V.x,V.y,V.z),i.push(o.unit(),o.between(.37,.92),-1);continue}const[h,m,v,p]=o.choose(e),w=o.azimuth(),x=p*o.between(.33,1.37),z=f%3===1,y=p*o.between(.42,1.42),b=me(h+Math.cos(w)*x*.44,m+Math.sin(w)*x,v),M=me(y*Math.cos(w)-.51,y*Math.sin(w),y*o.between(2.25,z?5.96:5.33));r.push(b.x,b.y,b.z),l.push(M.x,M.y,M.z),i.push(o.unit(),p*o.between(.57,1.16),z?1:0)}const u=new Oe;u.setAttribute("position",new Ge(r,3)),u.setAttribute("velocity",new Ge(l,3)),u.setAttribute("seed",new Ge(i,3)),u.computeBoundingSphere(),u.boundingSphere.radius+=4;const g=new vt({transparent:!0,depthWrite:!1,uniforms:{t:a,visibility:{value:1},pattern:{value:Ce()},sun:{value:new Vt},pixels:{value:680}},vertexShader:`
      varying vec3 vapor,star;
      varying vec4 toEye;
      uniform float t,visibility,pixels;
      uniform vec3 sun;
      attribute vec3 seed,velocity;
      void main(){
        bool flying=seed.z<-.5;
        float flight=sqrt(3.5/max(.1,-velocity.y));
        float age=fract(t*(flying?flight:.53+seed.y*.298+seed.z*.13)+seed.x);
        vec3 p=position+velocity*age;
        if(flying) p.y=position.y+velocity.y*age*age;
        else p.y-=velocity.y*age*age*(1.-.49*seed.z);
        vec4 point=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*point;
        float size=(flying?27.+age*21.:mix(15.,466.+age*378.,seed.z))*seed.y;
        size*=clamp(pixels/689.,.64,1.48);
        gl_PointSize=clamp(size*projectionMatrix[1][1]/max(.1,-point.z),1.,142.);
        toEye=vec4(-point.xyz,gl_PointSize*(-point.z)/(pixels*projectionMatrix[1][1]));
        star=mat3(viewMatrix)*sun;
        float fade=smoothstep(0.,.087,age)*pow(1.-age,1.13);
        float glint=.293*smoothstep(.067,.5,age)*(1.-smoothstep(.81,1.,age));
        float alpha=flying?glint:fade*mix(1.21,.138,seed.z);
        vapor=vec3(seed.z,seed.x+.12*age,alpha*visibility);
      }
    `,fragmentShader:`
      varying vec3 vapor,star;
      varying vec4 toEye;
      uniform sampler2D pattern;
      ${hn}
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        if(vapor.x<-.5) p.x=(p.x+.08*p.y)*2.91;
        float d=max(0.,1.-dot(p,p));
        if(d<=0.)discard;
        float soft=1.27*d;
        vec3 tint=vec3(1.24,1.44,1.32);
        if(vapor.x>.5){
          vec3 dir=normalize(toEye.xyz+vec3(-p.x,p.y,0.)*toEye.w);
          tint=vec3(.681,.827,.891)+1.34*prism(dot(dir,star));
          float mist=texture2D(pattern,p*.418+vapor.yy).r;
          soft=d*d*(.21+1.23*mist);
        }
        gl_FragColor=vec4(tint,min(1.,soft*vapor.z));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),c=new Mo(u,g);c.name="Windlift spray";const d=new jt;return c.onBeforeRender=f=>{g.uniforms.pixels.value=Math.max(1,f.getCurrentViewport(d).w)},c.renderOrder=1,c}const Kt=-Math.asin(.55);function Ps(a,s,o){const t=new Y(8008),e=new ie,n=new ie,r=new ie,l=new Y(507),i=new ie,{site:u,crust:g,quality:c,solids:d}=a,f=[];let h=!1;const m=new E;function v(P,j){for(let L=0;L<5;L++){const F=l.azimuth(),B=j*l.between(.51,1.38),G=l.choose([7178038,5535289,5205812,4289862]),$=P.clone().add(S(Math.sin(F)*B*.21,0,Math.cos(F)*B*.21)),J=se(F,l.between(.08,1.23),.46);!h&&(c||L<3)&&i.put($,J,S(B,B*1.27,B),m.set(G))}}function p(P,j,L,F,B,G,$=!1){const J=t.choose([6707299,6774370,6115926,8811886,7956832]);if(m.set(J).multiplyScalar(t.between(.73,1.28)),h?$&&f.push({run:.55*j.x-.8352*j.z,side:.8352*j.x+.55*j.z,top:j.y+F*.935,width:.722*L,depth:.717*B,yaw:G-Kt,color:m.clone()}):P.put(j,se(G),S(L,F,B),m),$&&d.push({center:[j.x,j.y+F*.45,j.z],size:[1.36*L,F*.97,B*1.36],yaw:G}),j.length()<34&&o.put(S(j.x,.009,j.z),se(G),S(L*1.7,1,B*1.7),new E(16777215)),P!==n||F<3.8)return;const K=.8352*j.x+.55*j.z;if(!(Math.abs(K)<3.8)&&!(l.unit()<.24))for(let H=0;H<(F>10?2:1);H++){const Z=j.y+F*(H===0?.79:.45)+l.between(-1.22,.79),oe=l.between(.3,.61)*B,ee=S(j.x+Math.sin(G)*oe,Z,j.z+Math.cos(G)*oe),ce=L*l.between(.63,1.21),W=l.between(.81,2.96),Q=se(G+l.between(-.61,.56),l.between(-.35,.18),l.between(-.26,.21));m.multiplyScalar(l.between(.87,1.18)),h||e.put(ee,Q,S(ce,W,B*.83),m),l.unit()<.42&&v(ee.add(S(0,W*.79,0).applyQuaternion(Q)),Math.min(1.46,.59*L))}}const w=[[-8.1,-13,1.13],[-9.1,-18.3,1.91],[-12,-27,1.63],[-15,-10,.84],[-12.4,2,1.69],[-9.6,8.1,.93],[12,4.4,.78],[9.1,-8,1.23],[9.6,-13.4,1.61],[12.7,-23,1.41],[18.8,-14,2.36],[24,3.7,2.1],[5.8,13.7,1.58],[-7.2,19.3,1.21],[9.3,-34,1.24]];for(const[P,j,L]of w)for(let F=0;F<7;F++){const B=F===0?L:t.between(.16,.79)*L,G=B*t.between(.54,1.27),$=B*t.between(.58,1.26),J=P+(F?t.between(-1.55,1.55)*L:0),K=j+(F?t.between(-1.49,1.49)*L:0);Ct(J,K)<1.55+B||Math.abs(J)<6+B&&K<0&&K>-24||p(e,S(J,g.ground(J,K)-G*.14,K),B,G,$,t.azimuth(),G>.44)}const x=new Y(884);for(let P=0;P<[136,278,410][c];P++){const j=x.azimuth(),L=x.between(7.59,10.12),F=P%3===1?x.sign()*x.between(1.85,2.56):L*Math.sin(j),B=P%3===1?x.between(-17.1,-7.24):L*Math.cos(j)-(P%3===0?24:0);if(Ct(F,B)<.03)continue;const G=x.between(.032,.168);r.put(S(F,-.018,B),se(j,x.between(-.15,.15)),S(G,.63*G,G*.68),m.set(x.choose([8812655,11707016,5523530,10521194])))}h=!0;for(let P=-6;P<=6;P++){const j=P*2.28,L=Math.abs(P)<2?11.93:t.between(11.8,16.4),F=Math.abs(P)<2?2.52:t.between(2.5,4.9),B=60.3+Math.abs(j)*.33+t.between(-.33,.39);p(n,me(B,j,-4.2),1.79,L+4.2,F,Kt+t.between(-.15,.15),!0);const G=me(B+4.4,j,-2);if(p(n,G,2.15,L+1.8,3.6,Kt+t.between(-.1,.1),!0),Math.abs(P)>1)for(let $=0;$<4;$++){const J=t.between(1.42,3.57),K=me(t.between(55,60)+$*.28,j+t.between(-.62,.62),-4.4),H=t.between(2.5,11.5);p(n,K,J,H+4.4,t.between(1.69,3.6),Kt+t.between(-.22,.22),$===0)}}h=!1;for(let P=0;P<78;P++){const j=t.azimuth();if(Math.cos(j)>.71)continue;const L=49.6+Math.cos(j)*t.between(7.8,10.69),F=Math.sin(j)*t.between(7.09,9.28),B=me(L,F,0);B.y=Math.min(-1.23,g.ground(B.x,B.z))-.44;const G=t.between(.29,1.88);p(e,B,G,-.73-B.y+t.between(-.07,.71),G*.69,t.azimuth(),G>1.64),G>1.36&&Math.abs(F)>4.2&&v(B.clone().setY(-.91),l.between(.77,1.81))}for(let P=0;P<104;P++){const j=P%2===0?t.between(-52,-22):t.between(41,62),L=P%2===0?t.between(-54,-34):t.between(-28,3),F=g.ground(j,L);if(F<-.5||F>18)continue;const B=t.between(1.4,4.5),G=Math.min(-.5,F-6),$=F+t.between(.31,3.92);p(n,S(j,G,L),B,$-G,B*t.between(.55,1.18),t.azimuth(),B>3.12)}const z=at(c,.87),y=e.add(u,"Gneiss and moss",pt(23,!1,c===0),z,c>0),b=_s(c,f,i);u.add(b);const M=i.add(u,"Creeping juniper",vo(0),dt(s,.084,St(),c===0),!1),C=n.add(u,"Lower spring · supporting walls",pt(8,!0,c===0),at(c,.87),!1);for(const P of[y,M,C])a.patches.register(P,8,1/0,{inner:168,foliage:c===0&&P===M});const R=c===0?new Go(.94):new _n(.94),k=r.add(u,"Gravel margin",R,new It({flatShading:!0}),!1);a.patches.register(k);const A=As(s,c),_=Rs(s,c);u.add(A,_);const q=me(51,0,0),T=We(k),V=We(y,M),I=We(C,b),U=S(),D=me(55,0,re.vale+5);a.updates.push((P,j)=>{const L=Pt(P.camera),F=j.length()*L;T(1-N(52,69,F)),V(1-N(129,185,F));const B=Yt(F);I(B);const G=j.distanceTo(q);C.castShadow=b.castShadow=G<36,U.copy(j).y+=re.vale,A.visible=B>0&&!Zt(U,D,22,168),b.visible=A.visible,A.material.uniforms.visibility.value=B,A.material.uniforms.sun.value.copy(P.sun),_.material.uniforms.sun.value.copy(P.sun);const $=1-N(120,168,G*L);_.visible=A.visible&&$>0,_.material.uniforms.visibility.value=$})}function qs(a,s,o=ts(a,s)){const{n:t,minR:e,maxR:n,bands:r,arrays:l}=o,{position:i,albedo:u,normals:g,goal:c,paint:d,normGoal:f,inverseRadius:h,faces:m,half:v,quarter:p,eighth:w}=l,x=re[a],z=t+1,y=new Oe;y.setAttribute("position",new we(i,3)),y.setAttribute("color",new we(u,3)),y.setIndex(new we(m,1)),y.setAttribute("normal",new we(g,3)),y.computeBoundingSphere(),y.setAttribute("crustGoal",new we(c,4)),y.setAttribute("paintGoal",new we(d,4,!0)),y.setAttribute("normalGoal",new we(f,3,!0));function b(F){const B=new Oe;return B.attributes=y.attributes,B.boundingSphere=y.boundingSphere,B.setIndex(new we(F,1)),B}const M=b(v),C=b(p),R=b(w),k=F=>{const B=Math.abs(F.x),G=Math.abs(F.y),$=Math.abs(F.z),J=B>G&&B>$?0:G>$?1:2,K=Math.max(B,G,$);if(K<1e-8)return 0;const H=2*J+(F.getComponent(J)<0?1:0),Z=F.getComponent(Bt[H][2])/K,oe=F.getComponent(Bt[H][3])/K,ee=Jt(Z,t),ce=Jt(oe,t),W=Math.min(t-1,ee|0),Q=Math.min(t-1,ce|0),O=(Z-_e(W*2/t-1))/(_e((W+1)*2/t-1)-_e(W*2/t-1)),X=(oe-_e(Q*2/t-1))/(_e((Q+1)*2/t-1)-_e(Q*2/t-1)),te=(H*z+Q)*z+W,ue=h[te],Me=h[te+1],Se=h[te+z],ae=h[te+z+1],pe=W+Q&1?O+X<1?ue*(1-O-X)+Me*O+Se*X:Me*(1-X)+Se*(1-O)+ae*(O+X-1):O>X?ue*(1-O)+Me*(O-X)+ae*X:ue*(1-X)+Se*(X-O)+ae*O;return Math.sqrt(1+Z*Z+oe*oe)/pe-x},A=a==="vale"?34:a==="tide"?26:23,_=S(),q=(F,B)=>{if(F*F+B*B<A*A)return a==="tide"?-18:0;let G=0,$=x+45;for(let J=0;J<19;J++){const K=(G+$)*.5;_.set(F,K,B),_.length()<x+k(_)?G=K:$=K}return(G+$)*.5-x},T={value:null},V=a==="rift"||a==="ember",I={uBiome:{value:{vale:0,rift:1,ember:2,tide:3}[a]},uTransition:{value:0},uRadius:{value:x},uLightDir:{value:S(-.7,.35,-.63).normalize()},uRelief:{value:Ce()},uTerrainTime:{value:0},uPulse:{value:0}},U=new gt({vertexColors:!0,roughness:.9});U.customProgramCacheKey=()=>V?"mineral-crust":"crust",U.onBeforeCompile=F=>{Object.assign(F.uniforms,I),V&&(F.uniforms.uBed=T),F.vertexShader=Do+`
      attribute vec4 crustGoal,paintGoal;
      attribute vec3 normalGoal;
      uniform float uTransition;
    `+F.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        float morph=clamp(uTransition-paintGoal.w*3.,0.,1.);
        vColor.rgb=mix(vColor.rgb,paintGoal.rgb,morph);
      `).replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        objectNormal=mix(objectNormal,normalGoal,morph);
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed=mix(position,crustGoal.xyz,morph);
        vCrust=transformed;
        vLevelGround=mix(length(position),crustGoal.w,morph);
        vRockNormal=objectNormal;
      `),F.fragmentShader=(V?`#define SILICATES
uniform sampler2D uBed;
`:"")+Do+Vs+F.fragmentShader.replace("#include <color_fragment>",Fs).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        roughnessFactor=crustRough;
        metalnessFactor=crustMetal;
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 a=dFdx(vViewPosition), b=dFdy(vViewPosition);
        vec3 r1=cross(b,normal), r2=cross(normal,a);
        float det=dot(a,r1);
        vec3 g=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);
        normal=normalize(max(abs(det),1e-8)*normal+g);
      `)};const D=new At(y,U);if(a==="vale"){const F=new An({depthPacking:Rn}),B=.3*x/t;F.customProgramCacheKey=()=>"ridge-"+t,F.onBeforeCompile=G=>{G.uniforms.uRidgeInset={value:B},G.vertexShader=`uniform float uRidgeInset;
`+G.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position-normal*uRidgeInset;"),G.fragmentShader=G.fragmentShader.replace("packDepthToRGBA( fragCoordZ )","packDepthToRGBA(min(.999999,fragCoordZ+min(.06,.64*fwidth(fragCoordZ))))")},D.customDepthMaterial=F,U.addEventListener("dispose",()=>F.dispose())}U.addEventListener("dispose",()=>{for(const F of[y,M,C,R])F!==D.geometry&&F.dispose()}),D.name="Spherical terrain",D.receiveShadow=!0;const P=e-1,j=Math.acos(P/n);function L(F,B,G){const $=Math.max(1,F.camera.projectionMatrix.elements[5]*(F.scope?.99:.6745)),J=B/(x*$),K=N(.71,.99,J)+N(1.94,2.76,J)+N(5.52,7.64,J);if(I.uTransition.value=K,D.geometry=K<1?y:K<2?M:K<3?C:R,D.geometry===y){const H=x+B,Z=Math.acos(Math.min(1,P/H))+j+Math.acos(Math.min(1,G/H));let oe=0;for(;oe<4&&Z>r[oe].angle;)oe++;y.setDrawRange(0,r[oe].end)}D.castShadow=B<60,I.uLightDir.value.copy(F.sun),I.uTerrainTime.value=F.time,I.uPulse.value=F.pulse}return{mesh:D,height:k,ground:q,update:L,minerals:T}}const Do=`
varying vec3 vCrust;
varying float vLevelGround;
varying vec3 vRockNormal;
`,Vs=`
uniform float uBiome,uRadius,uTerrainTime,uPulse;
uniform vec3 uLightDir;
uniform sampler2D uRelief;
vec4 triplanar(vec3 p,vec3 w){
  return texture2D(uRelief,p.xy)*w.z+texture2D(uRelief,p.yz)*w.x+texture2D(uRelief,p.xz)*w.y;
}
`,Fs=`
  #include <color_fragment>
  vec3 up=normalize(vCrust);
  vec3 w=abs(normalize(vRockNormal));
  w*=w; w*=w; w*=w;
  w/=dot(w,vec3(1.));
  float h=vLevelGround-uRadius;
  float s=1.-smoothstep(.64,.92,dot(normalize(vRockNormal),up));
  float night=smoothstep(-.29,.10,dot(uLightDir,up));
  float farMix=smoothstep(110.,500.,length(vViewPosition));
  vec4 t=triplanar(vCrust*.121,w);
  vec4 q=triplanar(vCrust*.73,w);
  float crack=1.-smoothstep(.018,.1,t.b);
  float scratch=1.-smoothstep(.012,.039,q.b);
#ifdef SILICATES
  // Vitrification seals most of a fracture. Light seeps through the
  // thinner edges. Vary the width across the outcrop, not per texel.
  vec4 bed=vec4(0.);
  vec4 dust=vec4(.5);
  float nearOre=(1.-farMix)*smoothstep(uRadius-17.,uRadius-4.,vCrust.y)*(1.-smoothstep(35.,45.,length(vCrust.xz)));
  float seal=.0,split=.0;
  if(nearOre>.0) {
    bed=texture2D(uBed,vCrust.xz/96.+.5)*nearOre;
    dust=texture2D(uRelief,vCrust.xz*.044+.017*t.rr);
    vec4 scab=texture2D(uRelief,vCrust.xz*.063+.12*(dust.rr-.5)+.023*(t.rr-.5)+.004*(q.rr-.5));
    float seamWidth=.076+.044*(dust.a-.5);
    seal=smoothstep(.38,.75,dust.r+.21*scab.a+.07*t.a);
    split=(1.-smoothstep(.011,seamWidth,scab.b));
    float thinner=split*(.35+1.04*seal)*(.46+.8*t.r);
    crack=mix(crack,min(1.04,.61*crack*smoothstep(.3,.81,dust.r+.29*q.a)+thinner),nearOre);
  }
#endif
  float grain=(q.g-.5)*.62+(t.g-.5)*.38;
  float bump=.039*t.r+.0035*q.r+.0025*grain;
  float crustRough=.89+(t.r-.5)*.15;
  float crustMetal=.02;
  vec3 base=diffuseColor.rgb;
  base*=.68+.41*t.r+.25*q.r+.6*grain;
  if(uBiome<.5){
    float strata=sin(h*3.4+t.r*2.3+.7*q.r);
    base*=1.+s*(.14*strata-.48*crack-.19*scratch);
    bump+=s*(.02*strata-.07*crack-.02*scratch);
    float water=1.-smoothstep(-5.05,-4.1,h);
    float moss=(1.-s)*(1.-water);
    base+=moss*smoothstep(.52,.98,t.r*.65+q.r*.35)*vec3(.044,.07,.008);
    crustRough=mix(crustRough,.26,water);
    crustMetal=.24*water;
    bump+=water*.03*sin(vCrust.z*2.+t.r*3.+uTerrainTime);
  } else if(uBiome<1.5){
    float core=1.-smoothstep(-11.,-3.,h+t.r*1.5);
    float seam=pow(crack,2.)*smoothstep(.39,.98,q.r+.27*t.a);
    bump-=.06*crack+.006*scratch;
    base*=.72+.51*t.a-.35*crack;
    crustRough=.49+t.g*.25;
    crustMetal=.24;
    totalEmissiveRadiance+=vec3(.044,.96,1.3)*(.6+uPulse*.8)*(core*(1.2+sin(h*2.+uTerrainTime)*.4)+.41*seam);
    if (farMix>0.) {
      // Light leaking from the submerged layer on the unlit hemisphere.
      // Angular shelves cast long shadows in the reflected blue light.
      vec4 stone=triplanar(vCrust*.022,w);
      float bank=1.-smoothstep(-9.,3.6,h+1.34*t.r);
      vec3 cut=normalize(vRockNormal);
      float chip=smoothstep(.24,.91,dot(cut,normalize(vec3(.23,.89,-.55))));
      float ledge=.37+.78*s+.84*chip;
      float seamLight=(1.-smoothstep(.025,.127,stone.b))*smoothstep(.34,.88,t.r+.11*stone.a);
      float minerals=pow(.35+stone.r*.67+.27*t.a,3.);
      float fill=ledge*minerals*(.36+.55*stone.a+.38*grain);
      vec3 bounce=vec3(.011,.022,.071)*fill+vec3(.021,.31,.52)*bank*(.39+minerals);
      bounce+=vec3(.018,.23,.47)*seamLight*(.26+fill*.71);
      totalEmissiveRadiance+=farMix*(1.-core)*bounce*(.41+.59*(1.-night))*(1.12-.52*uPulse);
    }
  } else if(uBiome<2.5){
    float melt=1.-smoothstep(-2.73,-1.04,h+t.r*.89-.34);
    vec4 flow=triplanar(vCrust*.064+vec3(.028,.009,-.039)*uTerrainTime,w);
    float veins=crack*smoothstep(.4,.79,flow.r+.28*t.r);
    float flake=(.85*t.a+.15*q.r-.5);
    base*=.93+flake*.65-.38*crack;
    crustMetal=.69;
    crustRough=.19+grain*.13+flake*.16+s*.21;
    bump=.022*flake-.048*crack-.009*scratch+.004*t.r+.003*grain;

    // The local braided channels feed the deep fissures of the night side.
    float vent=0.;
    vec3 mirror=reflect(-normalize(vViewPosition)*mat3(viewMatrix),normalize(vRockNormal));
    if(vCrust.y>uRadius-14.){
      vec2 p=vCrust.xz;
      float left=p.x+19.7-3.16*sin(p.y*.17+.43)-1.43*sin(p.y*.37);
      float right=p.x-20.7-2.63*sin(p.y*.21)-1.47*sin(p.y*.43+.51);
      float sill=p.y+23.5+2.91*sin(p.x*.15);
      float channel=min(abs(left),min(abs(right),abs(sill)));
      channel+=.74*(q.r-.5)+2.4*(t.r-.5);
      float bank=(1.-smoothstep(31.,56.,length(p)))*smoothstep(uRadius-14.,uRadius-6.,vCrust.y);
      vent=(1.-smoothstep(.85,1.59,channel))*bank;
      melt=max(melt,vent);
      totalEmissiveRadiance+=vec3(.36,.045,.009)*exp(-max(0.,channel-1.1))*bank;

      // Trace a reflected ray to the focal plane of the solar instrument.
      // Roughness spreads the image of the two long lamps along the glass.
      vec2 focal=p+mirror.xz*(2.63+uRadius-vCrust.y)/max(.012,mirror.y);
      float col=length(vec2(max(0.,abs(abs(focal.x)-8.985)-3.805),focal.y+5.84));
      float blur=.24+.045*length(focal-p);
      float beam=exp(-(col*col)/(blur*blur));
      beam*=step(.01,mirror.y)*bank*(.24+.9*uPulse);
      totalEmissiveRadiance+=beam*vec3(1.19,.36,.045);
    }
    float hot=(.91+.35*sin((flow.r+t.g*.12)*8.+uTerrainTime*.47)+.25*flow.a)*(melt+.46*veins);
    float ore=smoothstep(.06,.35,h+t.g*.7+.37);
    float edge=pow(1.-clamp(dot(normalize(vRockNormal),mirror),0.,1.),2.);
    vec3 reflected=mix(vec3(.27,.089,.051),vec3(.034,.013,.039),smoothstep(.0,.63,dot(up,mirror)));
    reflected+=vec3(1.27,.41,.074)*smoothstep(.95,.994,dot(mirror,uLightDir));
    totalEmissiveRadiance+=reflected*night*ore*(.16+.59*edge)*(.84+grain*.61);
    totalEmissiveRadiance+=vec3(.013,.006,.015)*ore;
    totalEmissiveRadiance+=vec3(1.44,.076+.11*hot*hot,.003+hot*hot*.005)*hot;
    if(farMix>0.){
      vec4 plate=triplanar(vCrust*.034,w);
      float dike=(1.-smoothstep(.018,.095,plate.b))*smoothstep(.31,.77,t.r)*(.37+plate.a);
      float scatter=(1.-smoothstep(-1.9,1.36,h+plate.r))*(.37+plate.a*.82);
      totalEmissiveRadiance+=vec3(.57,.061,.01)*(dike+.72*scatter)*farMix*(.72+.41*uPulse);
    }
  } else {
    vec4 caustic=triplanar(vCrust*.064+vec3(.01,.006,-.013)*uTerrainTime,w);
    float beam=smoothstep(.91,1.,1.-abs(caustic.b-.09));
    base*=.86+.38*t.a;
    totalEmissiveRadiance+=vec3(.019,.28,.34)*beam*night*(.17+q.r*.29);
  }
#ifdef SILICATES
  if(nearOre>.0) {
    float fines=smoothstep(.44,1.22,bed.b+.62*(t.r-.5)+.36*(q.r-.5)+.26*(q.a-.5));
    float dusting=nearOre*(.39+.48*dust.r+.27*t.a+.66*grain);
    float detail=smoothstep(.11,.99,q.g)*(.45+.23*t.a+.32*seal);
    float shade=min(1.,bed.r+.95*bed.a);
    float flint=clamp(.15+.65*fines+.31*bed.b+.55*bed.g,0.,1.);
    base*=1.+(dusting-.78*nearOre)*.76+.42*fines;
    bump+=.019*fines+.005*bed.a+.009*(dust.r-.5)*nearOre;
    base*=1.-.87*shade;
    if(uBiome<1.5) {
      vec3 bounce=mix(vec3(.018,.053,.168),vec3(.061,.32,.56),seal);
      totalEmissiveRadiance+=bounce*bed.g*(.33+.56*uPulse)*(.21+.67*detail+.22*scratch);
      totalEmissiveRadiance+=vec3(.21,.18,.53)*fines*(.025+.21*detail);
      base+=vec3(.06,.099,.24)*flint*detail;
      crustRough-=.19*flint;
    } else {
      totalEmissiveRadiance+=vec3(.41,.127,.029)*bed.g*(.13+.9*detail+.12*scratch);
      base+=vec3(.16,.071,.052)*fines*detail;
      crustRough+=.18*fines;
    }
    totalEmissiveRadiance*=1.-.81*shade;
  }
#endif
  diffuseColor.rgb=base*mix(vec3(.16,.22,.29),vec3(1.),night);
  bump*=1.-farMix;
`,Ts=`
uniform sampler2D glassImage;
uniform float glassWeight;
uniform vec3 glassEye;
uniform mat4 glassProjection;
`,js=`
  if(glassWeight>.0 && nearOre>.0 && distance(glassEye,cameraPosition)<.02){
    float pool=(1.-smoothstep(21.,27.,length(vCrust.xz)))*glassWeight;
    pool*=1.-smoothstep(.012,.16,abs(vCrust.y-uRadius));
    pool*=clamp(1.-.71*bed.r-.44*bed.b-.69*bed.a,0.,1.);
    // A deep contour belongs to a river. Never cast a reflection across
    // a molten channel or an open fissure in the cooler layer.
    pool*=1.-smoothstep(.06,.53,totalEmissiveRadiance.r);
    if(pool>.001){
      vec4 clipPoint=glassProjection*vec4(vCrust,1.);
      vec2 coords=clipPoint.xy/clipPoint.w*.5+.5;
      float path=length(vViewPosition);
      float graze=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
      vec2 rough=vec2(t.r*.67+q.r*.33-.5,dust.r-.5);
      vec2 uv=coords+rough*vec2(.014,.026)*smoothstep(.5,4.,path);
      float roughWidth=.19+.74*smoothstep(.05,.37,crustRough)+.33*seal;
      float spread=roughWidth*log2(1.+.24*path);
      vec3 reflection=textureLod(glassImage,uv,spread).rgb;
      vec2 keep=smoothstep(vec2(.005),vec2(.04),min(uv,1.-uv));
      float flash=pow(graze,3.);
      float f=pool*(.23+.57*flash)*keep.x*keep.y*(.82+.28*dust.a+.18*grain);
      vec3 sheen=mix(vec3(.61,.71,.92),vec3(1.,.88,.78),seal);
      outgoingLight=mix(outgoingLight, reflection*sheen, f);
    }
  }
`;function Bs(a,s){const o=a.material,{uniforms:t,draw:e}=Ds(a,s,ve,re.ember),n=o.onBeforeCompile,r=o.customProgramCacheKey();return o.customProgramCacheKey=()=>r+"-silver",o.onBeforeCompile=(l,i)=>{n.call(o,l,i),Object.assign(l.uniforms,t),l.fragmentShader=Ts+l.fragmentShader.replace("#include <opaque_fragment>",js+`
#include <opaque_fragment>`)},e}function Ds(a,s,o,t=0){const e=a.material,n=new Pn,r=S(),l=S(),i=S(),u=new zo,g=new qn,c=new jt,d=new jt,f=new ze,h=new ze,m=new kt,v={glassEye:{value:S()},glassWeight:{value:0},glassProjection:{value:f},glassImage:{value:null}};let p;e.addEventListener("dispose",()=>p?.dispose());function w(z){const y=r.subVectors(z.position,i).dot(o);if(y<.035||y>38)return!1;const b=z.position.distanceToSquared(i);if(b>=63**2)return!1;n.copy(z,!1),n.position.addScaledVector(o,-2*y),z.getWorldDirection(r),r.reflect(o),r.add(n.position),n.up.copy(ve).applyQuaternion(z.quaternion),n.up.reflect(o),n.lookAt(r),n.updateMatrixWorld(),g.setFromNormalAndCoplanarPoint(o,i).applyMatrix4(n.matrixWorldInverse),c.set(g.normal.x,g.normal.y,g.normal.z,g.constant-.006);const M=n.projectionMatrix.elements;d.set((Math.sign(c.x)+M[8])/M[0],(Math.sign(c.y)+M[9])/M[5],-1,(1+M[10])/M[14]);const C=c.dot(d);return C<.016?!1:(c.multiplyScalar(2/C),M[2]=c.x,M[6]=c.y,M[10]=c.z+1,M[14]=c.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(a.matrixWorld),v.glassWeight.value=1-_t.smoothstep(Math.sqrt(b),27,55),v.glassWeight.value>0)}function x(z,y,b){if(v.glassWeight.value=0,!a.visible||!z.extensions.has("EXT_color_buffer_float")||(a.getWorldPosition(l),i.copy(l).addScaledVector(o,t),!w(b)))return;v.glassEye.value.copy(b.position),m.setFromProjectionMatrix(h.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));for(const q of m.planes)if(q.distanceToPoint(i)+27*Math.sqrt(Math.max(0,1-q.normal.dot(o)**2))<-.16){v.glassWeight.value=0;return}z.getDrawingBufferSize(u);const M=Math.max(80,Math.min(s===2?766:486,Math.round(u.x*(s===2?.4:.29)))),C=Math.max(1,Math.round(M*u.y/u.x));p??=new Vn(M,C,{type:Fn,depthBuffer:!0,minFilter:eo,generateMipmaps:!0}),p.setSize(M,C),v.glassImage.value=p.texture;const R=z.getRenderTarget(),k=z.shadowMap,A=k.autoUpdate,_=k.needsUpdate;try{a.visible=!1,k.autoUpdate=k.needsUpdate=!1,z.setRenderTarget(p),z.render(y,n)}finally{z.setRenderTarget(R),k.needsUpdate=_,k.autoUpdate=A,a.visible=!0}}return{uniforms:v,draw:x}}function*Es(a,s,o){if(wn(a))throw new Error("An orbital structure has no solid crust");const t=qs(a,s,o);yield;const e=new nt,n=new nt,r=S();e.add(t.mesh,n),n.position.y=re[a];const l=[],i={patches:new Bn(re[a]),crust:t,quality:s,solids:[],site:n,planet:e,record(g,c,d){const f=new Float32Array(c.instanceMatrix.array.subarray(0,c.count*16));if(c.parent===n)for(let h=13;h<f.length;h+=16)f[h]+=n.position.y;l.push({kind:g,geometry:c.geometry,matrices:f,drift:d})},updates:[]};a==="ember"&&ra(i),a==="rift"&&fa(i),(a==="rift"||a==="ember")&&Sa(i,a);const u=a==="tide"?xn(i):void 0;if(a==="tide"&&(Pa(i),Ta(i),Ka(i)),a==="vale"){const g={value:0},c=new ie;Ya(i,g,c),yield,Cs(i,g),yield,Ps(i,g,c);const d=In(n,c);i.updates.push((f,h)=>{g.value=f.time,d.visible=h.length()<110})}return{group:e,height:t.height,ground:t.ground,solids:i.solids,outcrops:l,reflections:u,glass:a==="ember"&&s>0?Bs(t.mesh,s):void 0,update(g,c,d){e.getWorldPosition(r),r.subVectors(g.camera.position,r);const f=r.length()-re[a];t.update(g,f,r.y),r.y-=re[a];for(const h of i.updates)h(g,r,f);i.patches.update(r,g.camera,c,d)}}}export{le as S,Gs as a,Us as b,ie as c,vo as d,Zt as e,pt as f,Pt as o,Ds as p,se as r,tt as s,Es as t};
