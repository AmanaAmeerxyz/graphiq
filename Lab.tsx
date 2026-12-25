import {useState} from 'react';
import {Canvas} from '@react-three/fiber';
import {OrbitControls,Edges} from '@react-three/drei';
import {Plane,Vector3,DoubleSide} from 'three';
const a=Math.PI/6;
// keeps y <= x·tan30 (origin is the axis midpoint; 1 unit = 10 mm)
const cut=new Plane(new Vector3(Math.sin(a),-Math.cos(a),0),0);
export default function Lab({start=true}:{start?:boolean}){
  const [on,setOn]=useState(start),[ref,setRef]=useState(true);
  return <div>
    <div className="flex gap-2 mb-2"><button className="btn" onClick={()=>setOn(!on)}>{on?'Show whole cylinder':'Cut cylinder'}</button>
    <button className="btn" onClick={()=>setRef(!ref)}>{ref?'Hide':'Show'} HP and VP</button></div>
    <div className="h-96 bg-slate-100 rounded touch-none">
    <Canvas camera={{position:[6,5,9]}} gl={{localClippingEnabled:true}}>
      <ambientLight intensity={1.2}/><directionalLight position={[3,8,5]}/>
      <mesh key={String(on)}><cylinderGeometry args={[2,2,6,64]}/>
        <meshStandardMaterial color="#0d9488" side={DoubleSide} clippingPlanes={on?[cut]:[]}/>{!on&&<Edges/>}</mesh>
      {on&&<group rotation-z={a}><mesh rotation-x={-Math.PI/2} scale={[1/Math.cos(a),1,1]}>
        <circleGeometry args={[2,64]}/><meshBasicMaterial color="#f59e0b" side={DoubleSide}/></mesh></group>}
      {ref&&<><gridHelper args={[10,10]} position={[0,-3.01,0]}/>
        <mesh position={[0,0,-3]}><planeGeometry args={[10,6]}/><meshBasicMaterial color="#13294b" transparent opacity={.12} side={DoubleSide}/></mesh></>}
      <OrbitControls/>
    </Canvas></div>
    <p className="text-sm mt-2">Drag to rotate, pinch or scroll to zoom. The grid is HP, the blue sheet is VP, and the amber face is the true-shape ellipse.</p>
  </div>;
}
