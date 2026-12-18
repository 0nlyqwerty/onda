// SPDX-License-Identifier: GPL-3.0-only
// Chen et al., Hand Therapy, doi:10.1177/17589983211033313, Table 1 and Figs 1-4.
// Qualitative left-handed reconstruction. No measured angles, loads or timing.
import * as T from 'three'
import {Mannequin} from './model/bodies/Mannequin.js'
import {scene} from './model/scene.js'
const v=(...a)=>new T.Vector3(...a), Y=v(0,1,0), Z=v(0,0,1)
const point=o=>o.getWorldPosition(v())
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
const canvas=renderer.domElement
const cam=new T.OrthographicCamera(-1,1,1,-1,.01,20)
const sun=new T.DirectionalLight(0xfff6ea,2.1)
sun.position.set(3,5,4)
scene.add(sun,new T.HemisphereLight(0xffffff,0xbacee0,1.7))
const m=new Mannequin(false,1.75),w=m.l_wrist,fore=m.l_elbow
const orange='#fa7629',teal='#00857d',dark='#234769',skin='#ffce9e',blue='#3962bb'
m.recolor(skin,dark,dark,dark,skin,teal,skin)
m.traverse(o=>{if(o.isMesh)for(const a of [o.material].flat())a.map=null})
for(const f of ['l_','r_']){
 m[f+'leg'].recolor(dark,dark);m[f+'knee'].recolor(dark,dark)
 m[f+'fingers'].bend=5
}
w.recolor('#ffb371',orange)
const wall=ex===6||ex===8, diagonal=ex===7||ex===9, iso=ex===1||ex===2
const full=wall||diagonal
function mesh(g,c,parent=scene){
 const obj=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.56}))
 parent.add(obj);return obj
}
function ball(r,c,parent){return mesh(new T.SphereGeometry(r,32,22),c,parent)}
function box(x,y,z,a,b,c,col){const o=mesh(new T.BoxGeometry(a,b,c),col);o.position.set(x,y,z);return o}
function rod(radius,col){
 const o=mesh(new T.CylinderGeometry(radius,radius,1,24),col)
 return (a,b)=>{const diff=b.clone().sub(a);o.position.lerpVectors(a,b,.5);o.scale.y=diff.length();o.quaternion.setFromUnitVectors(Y,diff.normalize())}
}
function arrow(color){
 const a=new T.ArrowHelper(Y,v(),.1,color,.02,.015)
 scene.add(a)
 a.line.visible=false
 const line=rod(.0033,color)
 return (p,d,len)=>{
  d.normalize();a.position.copy(p);a.setDirection(d);a.setLength(len,.023,.02)
  line(p,p.clone().addScaledVector(d,len-.019))
 }
}
const ring=mesh(new T.TorusGeometry(1.04,.13,10,40),orange,w)
ring.rotation.x=Math.PI/2
const labels=[
 ['엄지 쪽으로 살짝 펴기','새끼손가락 쪽으로 굽히기','대각선을 따라 돌아오기'],
 ['엄지 쪽 아래팔에 오른손 대기','돌리려는 힘만 주고 움직임 막기','힘 풀기 · 중립 유지'],
 ['손등의 약지·소지 쪽 받치기','손등 바깥쪽으로 힘만 주기','힘 풀기 · 중립 유지'],
 ['공 잡기 · 엄지 쪽으로 펴기','공과 손목을 대각선으로 이동','천천히 되돌리기'],
 ['아래팔 고정 · 손목 중립','새끼손가락 쪽으로 살짝 펴기','중립으로 천천히 복귀'],
 ['막대 세우기 · 아래팔 고정','막대 끝의 흔들림 조절','흔들림 줄이기'],
 ['벽의 공에 손 대기','공을 고정하고 가볍게 지지','체중을 뒤로 회수'],
 ['오른쪽 골반 앞에서 시작','왼쪽 위 대각선으로 펼치기','같은 경로로 내리기'],
 ['어깨너비로 벽 짚기','몸통을 곧게 유지하며 접근','벽을 밀어 돌아오기'],
 ['오른발 쪽에서 밴드 잡기','왼쪽 위로 대각선 당기기','장력을 조절하며 복귀']
][ex]
const target=v()
let yaw,pitch,span,wide,pose
// Wrist-local basis: +Y distal, -X radial, +Z palmar.
if(!full){
 scene.attach(fore);scene.remove(m)
 fore.rotation.set(0,0,0)
 const length=w.position.y*fore.scale.y
 fore.position.set(0,-length,0)
 const pivot=new T.Group()
 scene.add(pivot);pivot.add(fore)
 const horizontal=iso||ex===4||ex===5
 pivot.rotation.z=horizontal?-Math.PI/2:0
 target.set(horizontal?-.033:0,horizontal?0:-.065,0)
 yaw=ex===2||ex===4?2.45:horizontal?.51:-.88
 pitch=horizontal?.40:.23
 span=horizontal?.305:.41;wide=horizontal?.49:.42;target.y=horizontal?0:-.013
 if(ex===0||ex===3||ex===4){
  if(ex===3){
   m.l_fingers.bend=34
   const b=ball(1.66,'#be4247',w);b.position.set(.12,1.99,1.77)
   m.l_finger_0.bend=27
  }
  const trail=[],tip=ball(.008,teal)
  const path=t=>{
   if(ex===4)w.rotation.set(-.29*t,0,-.15*t)
   else w.rotation.set(-.32+.64*t,0,.22-.50*t)
   return w.localToWorld(v(0,ex===3?4.7:5.25,0))
  }
  for(let i=0;i<=32;i++)trail.push(path(i/32))
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(trail),32,.0024,8,false),teal)
  pose=t=>tip.position.copy(path(t))
 }else if(iso){
  // Supporting fingers meet the distal radius (PQ) or dorsal 4th/5th metacarpals (ECU).
  const right=m.r_elbow
  scene.attach(right)
  m.r_fingers.recolor('#75b4e3','#75b4e3');m.r_wrist.recolor('#75b4e3',blue)
  m.r_fingers.bend=4
  const support=ex===1?v(-.042,.027,.015):v(.048,-.018,-.015)
  const dir=ex===1?v(-.25,.76,-.6).normalize():v(-.12,.75,.65).normalize()
  right.quaternion.setFromUnitVectors(Y,dir)
  right.position.set(0,0,0)
  const end=point(m.r_finger_2.tip)
  right.position.copy(support).sub(end)
  const a=arrow(0xe45b10),b=arrow(0x175ac1)
  const vec=ex===1?v(0,0,1):v(0,-.52,-.86)
  if(ex===1){
   const arc=[]
   for(let i=0;i<=26;i++){let q=i/26*2-1;arc.push(v(-.113,.078*Math.cos(q),.078*Math.sin(q)))}
   mesh(new T.TubeGeometry(new T.CatmullRomCurve3(arc),28,.003,8,false),orange)
  }
  pose=t=>{
   const len=.045+.05*t
   a(ex===1?v(-.113,.045,.065):v(.11,-.025,-.027),ex===1?v(0,-.85,.53):vec.clone(),len)
   b(support.clone().add(v(.004,.018,0)).addScaledVector(vec,.114),vec.clone().negate(),len)
   ring.material.emissive.setRGB(t*.45,t*.13,0)
  }
 }else{
  m.l_fingers.bend=55
  const grip=w.localToWorld(v(0,2.03,1.02))
  const segments=Array.from({length:16},()=>rod(.018,'#c13d46'))
  target.set(-.054,.124,0);span=.47
  pose=(t,u)=>{
   let p=grip.clone().addScaledVector(Y,-.068)
   const sway=Math.sin(u*8*Math.PI)*.053*t
   segments.forEach((set,i)=>{
    const f=(i+1)/segments.length
    const q=grip.clone().add(v(sway*f*f,.38*f-.068,0));set(p,q);p=q
   })
  }
 }
}
if(full){
 const origin=m.position.clone()
 const length=point(m.l_elbow).distanceTo(point(m.l_arm))
 const lower=point(w).distanceTo(point(fore))
 function align(o,d,normal){
  const y=d.clone().normalize()
  const x=y.clone().cross(normal).normalize(),z=x.clone().cross(y)
  const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
  o.quaternion.copy(o.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q))
 }
 function arm(f,end,pole,fingers,palm){
  const shoulder=m[f+'arm'],elbow=m[f+'elbow'],hand=m[f+'wrist']
  const start=point(shoulder),axis=end.clone().sub(start)
  const d=Math.min(axis.length(),length+lower-.001)
  axis.normalize()
  const a=(d*d+length*length-lower*lower)/(2*d)
  const b=Math.sqrt(Math.max(0,length*length-a*a))
  const mid=start.clone().addScaledVector(axis,a).addScaledVector(pole.addScaledVector(axis,-pole.dot(axis)).normalize(),b)
  // Arm imageWrapper points down the local -Y axis.
  align(shoulder,start.clone().sub(mid),palm)
  align(elbow,end.clone().sub(mid),palm)
  align(hand,fingers||end.clone().sub(mid),palm)
 }
 m.body.rotation.set(0,-Math.PI/2,0,'YXZ');m.torso.rotation.set(0,0,0)
 m.l_arm.rotation.set(0,0,0);m.r_arm.rotation.set(0,0,0)
 m.head.nod=0
 const hip=point(m.l_leg),shoulder=point(m.l_arm)
 if(wall){
  const sphere=ex===6,depth=shoulder.z+length+lower-.013
  const wallZ=depth+(sphere?.366:.021)
  const y=shoulder.y-.09
  const surface=box(0,shoulder.y,wallZ+.018,1.29,1.23,.038,'#8cbacd')
  surface.material.transparent=true;surface.material.opacity=.28;surface.material.depthWrite=false
  for(const x of [-.63,.63])box(x,y,wallZ,.012,1.23,.012,'#5285a2')
  if(sphere)ball(.175,'#249db0').position.set(shoulder.x,y+.058,wallZ-.175)
  const foot=point(m.l_ankle)
  target.set(0,y-.12,wallZ*.34);yaw=1.15;pitch=.19;span=1.29;wide=1.54
  pose=t=>{
   m.position.copy(origin)
   m.body.rotation.z=-(sphere?.035:.068)*t
   m.position.add(foot.clone().sub(point(m.l_ankle)))
   for(const f of sphere?['l_']:['l_','r_']){
    const sign=f==='l_'?1:-1
    arm(f,v(shoulder.x*sign,y,depth),v(.95*sign,-1,0),Y,Z)
   }
  }
 }else{
  m.l_leg.raise=m.r_leg.raise=90;m.l_knee.bend=m.r_knee.bend=90
  box(0,hip.y-.09,hip.z+.1,.52,.04,.4,'#598ba6')
  for(let sign of [-1,1])box(.22*sign,hip.y-.32,hip.z+.1,.03,.45,.03,'#547488')
  const anchor=point(m.r_ankle).add(v(0,-.04,.08))
  const band=ex===9?rod(.012,teal):null
  m.l_fingers.bend=58
  if(!band){
   const handle=mesh(new T.CylinderGeometry(.43,.43,4,16),dark,w)
   handle.position.set(0,2,1);handle.rotation.z=Math.PI/2
   for(const s of [-1,1])ball(.84,teal,w).position.set(2*s,2,1)
  }
  target.set(.09,hip.y+.16,.08);yaw=.31;pitch=.09;span=1.85;wide=1.62
  pose=t=>{
   const d=v(-.32+.7*t,-.33+.65*t,.28+.22*Math.sin(t*Math.PI))
   d.setLength(Math.min(d.length(),.56))
   arm('l_',shoulder.clone().add(d),v(.84,-1,-.25),null,v(-1+.8*t,.16,1))
   m.head.turn=-16+35*t
   if(band)band(anchor,w.localToWorld(v(0,2,1)))
  }
 }
}
const base=[yaw,pitch]
let zoom=1
function render(){
 const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight)
 const h=Math.max(span,wide/aspect)/zoom
 Object.assign(cam,{top:h/2,bottom:-h/2,left:-h*aspect/2,right:h*aspect/2})
 cam.position.setFromSphericalCoords(5,Math.PI/2-pitch,yaw).add(target)
 cam.lookAt(target);cam.updateProjectionMatrix();renderer.render(scene,cam)
}
const duration=iso?5500:ex===5?6500:7000
const holding=iso&&config.has('hold')
function show(u){
 if(holding)u=.49
 const p=T.MathUtils.clamp((u-.12)/.37,0,1)-T.MathUtils.clamp((u-.61)/.37,0,1)
 const t=.5-.5*Math.cos(Math.PI*p)
 pose(t,u)
 const i=u<.12?0:u<.61?1:2
 el('part').textContent=['준비',iso?'힘 방향':'동작',iso?'이완':'복귀'][i]
 el('cue').textContent=labels[i]
 render()
}
el('image').hidden=true
el('image').style.display='none'
document.querySelector('main').append(canvas)
function resize(){
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
 render()
}
let drag=null
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
canvas.onpointermove=e=>{if(drag){yaw=drag[2]-(e.clientX-drag[0])*.011;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.011,-1.43,1.43);render()}}
canvas.onlostpointercapture=()=>drag=null
el('zoom').onclick=()=>{zoom=zoom===1?1.46:1;el('zoom').textContent=zoom===1?'확대':'축소';render()}
el('reset').onclick=()=>{[yaw,pitch]=base;zoom=1;el('zoom').textContent='확대';render()}
let speed=1,elapsed=0,last=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,locked=false
function state(){
 el('play').textContent=paused||locked?'재생':'정지';el('play').disabled=locked;last=0
}
el('play').onclick=()=>{paused=!paused;state()}
el('speed').onclick=()=>{speed=speed===1?.5:1;el('speed').textContent=speed+'×'}
addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&typeof e.data?.paused==='boolean'){locked=e.data.paused;state()}})
addEventListener('resize',resize)
function loop(now){
 if(!holding&&!paused&&!locked&&!document.hidden&&now-last>=32){
  if(last)elapsed+=Math.min(150,now-last)*speed
  last=now;show((elapsed%duration)/duration)
 }
 requestAnimationFrame(loop)
}
if(holding){
 el('play').hidden=el('speed').hidden=true
 labels[1]='손목 고정 · 타이머에 맞춰 힘 유지'
}
state();resize();show(0)
canvas.addEventListener('webglcontextlost',()=>{paused=true;el('image').style.display='block';fallback()})
parent.postMessage({tfReady:true},location.origin)
requestAnimationFrame(loop)
