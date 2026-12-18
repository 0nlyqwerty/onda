// SPDX-License-Identifier: GPL-3.0-only
// Local WebXR generic-hand asset. Apply one grip in bind space, then let
// the parent wrist control the whole hand without 25 GPU bone updates/frame.
import * as T from 'three'
import raw from './left.glb'
const jsonLength=new DataView(raw.buffer).getUint32(12,true)
const gltf=JSON.parse(new TextDecoder().decode(raw.subarray(20,20+jsonLength)))
function view(i,C,n){
 const a=gltf.accessors[i],b=gltf.bufferViews[a.bufferView]
 return new C(raw.buffer,28+jsonLength+(b.byteOffset||0)+(a.byteOffset||0),n*a.count)
}
const pos=view(0,Float32Array,3),indices=view(5,Uint16Array,1)
const joints=view(3,Uint8Array,4),weights=view(4,Float32Array,4)
const local=([x,y,z])=>new T.Vector3(z-.0081,.056-y,x+.03732).multiplyScalar(25)
const pivot=gltf.nodes.slice(0,25).map(n=>local(n.translation))
export function makeHand(wrist,grip,other=false){
 const matrices=pivot.map(()=>new T.Matrix4())
 // From proximal to distal, compose each articulation about its bind pivot.
 function hinge(j,axis,angle){
  const p=pivot[j]
  matrices[j].multiply(new T.Matrix4().makeTranslation(p.x,p.y,p.z))
   .multiply(new T.Matrix4()['makeRotation'+axis](angle*Math.PI/180))
   .multiply(new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z))
 }
 const closed=grip==='bar',round=grip==='ball'
 for(let i=0;i<4;i++){
  const joint=5*i+3
  const curl=closed?[59,83,53]:round?[22,37,30]:grip==='flat'?[-5,-3,0]:[3,7,4]
  for(let j=joint;j>=joint-3;j--){
   matrices[j].copy(matrices[j+1])
   if(j===joint)hinge(j,'Z',[12,9,5,-1][i])
   if(j>joint-3)hinge(j,'X',curl[joint-j])
  }
 }
 hinge(23,'Y',closed?49:round?9:-18)
 hinge(23,'X',closed?22:round?4:-25)
 matrices[22].copy(matrices[23]);hinge(22,'Y',closed?36:round?17:-9)
 matrices[21].copy(matrices[22]);hinge(21,'Y',closed?24:round?23:0)
 matrices[20].copy(matrices[21])
 const geom=new T.BufferGeometry(),coords=[],colors=[]
 const color=new T.Color(other?'#70b4ed':'#ffc092')
 for(let i=0;i<pos.length/3;i++){
  const p=local(pos.subarray(3*i,3*i+3)),q=new T.Vector3()
  for(let k=4*i;k<4*i+4;k++)if(weights[k])q.addScaledVector(p.clone().applyMatrix4(matrices[joints[k]]),weights[k])
  const shade=.89+.1*Math.sin(p.y*1.2)+.1*Math.max(0,p.y-3)
  colors.push(...color.clone().multiplyScalar(shade).toArray())
  coords.push(...q.toArray())
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geom.setIndex(new T.BufferAttribute(indices,1))
 geom.computeVertexNormals()
 wrist.imageWrapper.visible=false
 const hand=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.68,side:T.DoubleSide}))
 hand.scale.x=other?-1:1
 wrist.add(hand)
 return pivot[10].clone().applyMatrix4(matrices[10])
}
