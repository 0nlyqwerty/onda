// SPDX-License-Identifier: GPL-3.0-only
import * as T from 'three'
import {Mannequin} from './model/bodies/Mannequin.js'
import {scene} from './model/scene.js'
const model=new Mannequin(false,1.75)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
const canvas=renderer.domElement
still.replaceWith(canvas)
const camera=new T.OrthographicCamera(-1,1,1,-1,.01,30)
const light=new T.DirectionalLight(0xfff7ef,2.1)
light.position.set(-3,5,4)
scene.add(new T.HemisphereLight(0xffffff,0xb3c6de,1.8),light)
const seated='blrp'.includes(key),side='lrwe'.includes(key),floor='cdn'.includes(key),hand=key==='t',pelvic='ps'.includes(key)
const joint='#275776',skin='#ffd6ad',jade='#12938b',navy='#254661',gold='#f87932'
model.recolor(skin,navy,pelvic?gold:navy,joint,skin,jade,skin)
model.traverse(o=>{if(o.isMesh)for(const m of [o.material].flat())m.map=null})
for(const f of ['l_','r_']){
 model[f+'leg'].recolor(navy,joint)
 model[f+'knee'].recolor(navy,joint)
}
function block(x,y,z,w,h,d,color){
 const b=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
 b.position.set(x,y,z);scene.add(b);return b
}
const point=o=>o.getWorldPosition(new T.Vector3())

const D=Math.PI/180
function setPose(t){
 const back=key==='d'?t:0
 const bend=floor?90-27*back-(key!=='d'?25*t:0):pelvic?-10*t:0
 const spine=floor? (key==='d'?21:20)*t:pelvic?10*t:0
 model.body.rotation.set(0,-Math.PI/2,-bend*D,'YXZ')
 model.torso.rotation.set(side?('lw'.includes(key)?-1:1)*20*t*D:0,0,-spine*D)
 model.head.nod=floor?16*t:0
 for(const f of ['l_','r_']){
  const arm=model[f+'arm'],leg=model[f+'leg'],w=model[f+'wrist'],elbow=model[f+'elbow'],sg=f==='l_'?1:-1
  leg.rotation.set(0,0,(bend+(seated?90:0)+54*back)*D)
  model[f+'knee'].bend=seated?90:floor?90+54*back:0
  model[f+'ankle'].bend=floor?-65:0
  arm.rotation.set(sg*(side?104:floor?0:8)*D,0,(side?4:floor?bend+spine+55*back-2:hand?0:10)*D,'ZXY')
  elbow.rotation.set(side?-sg*142*D:0,0,(side?0:floor?3:hand?90:seated?57:8)*D)
  w.rotation.set(side?-sg*.23:0,0,floor?(89-55*back)*D:0)
 }
 model.updateMatrixWorld(true)
}
setPose(1)
if(hand){
 const fore=model.l_elbow
 scene.attach(fore)
 scene.remove(model)
 model.l_wrist.recolor('#f59449',gold)
}
const bounds=()=>new T.Box3().setFromObject(hand?model.l_elbow:model,true)
const box=bounds()
const target=box.getCenter(new T.Vector3())
if(seated){
 const h=point(model.l_leg)
 block(0,h.y-.098,h.z+.1,.47,.04,.41,'#568899')
 for(let i of [-1,1])for(let j of [-1,1]){
 const y=box.min.y,top=h.y-.115
 block(.19*i,(top+y)/2,h.z+.1+.16*j,.028,top-y,.028,'#487287')}
}
if(!hand)block(0,box.min.y-.013,target.z,.77,.022,floor?1.74:.9,'#95ccd1')
const initial=hand?-1.25:floor?-1.28:side?0:-1.04
let yaw=initial,pitch=hand?.46:floor?.25:.12,zoom=1
function render(){
 const width=innerWidth,height=Math.max(1,innerHeight-48)
 const span=hand?.64:floor?1.83:seated?1.64:2.03
 const size=Math.max(span*height/width,hand?.48:floor?1.26:span)/zoom
 camera.top=size/2;camera.bottom=-size/2;camera.right=size*width/height/2;camera.left=-camera.right
 camera.position.setFromSphericalCoords(5,Math.PI/2-pitch,yaw).add(target)
 camera.lookAt(target);camera.updateProjectionMatrix()
 renderer.render(scene,camera)
}
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,Math.max(1,innerHeight-48));render()}
window.onresize=resize
resize()
canvas.ondblclick=()=>{zoom=zoom===1?1.35:1;render()}
const el=id=>document.getElementById(id)
el('label').textContent=hand?'왼손 · 주황색 손목':'끌어서 회전 · 두 번 눌러 확대'
el('rotate').onclick=()=>{yaw-=Math.PI/4;render()}
el('other').onclick=()=>{yaw+=Math.PI/4;render()}
el('reset').onclick=()=>{yaw=initial;pitch=hand?.46:floor?.25:.12;zoom=1;render()}
let drag
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
canvas.onpointermove=e=>{if(drag){yaw=drag[2]-(document.documentElement.classList.contains("mirror")?-1:1)*(e.clientX-drag[0])*.012;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.01,-.8,1.35);render()}}
canvas.onlostpointercapture=()=>drag=null
let end=true,progress=1,frame
if(hand||key==='b'){
 el('motion').textContent='확대'
 el('motion').onclick=()=>{zoom=zoom===1?1.35:1;render()}
}else el('motion').onclick=()=>{
 end=!end;el('motion').textContent=end?'시작 자세':'동작 자세'
 cancelAnimationFrame(frame)
 const start=performance.now(),from=progress,to=Number(end)
 function move(now){
  const u=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/950)
  progress=from+(to-from)*u*u*(3-2*u)
  setPose(progress);render()
  if(u<1)frame=requestAnimationFrame(move)
 }
 frame=requestAnimationFrame(move)
}
