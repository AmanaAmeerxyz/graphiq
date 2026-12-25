import {useEffect,useState} from 'react';
import {motion,MotionConfig} from 'framer-motion';
import Lab from './Lab';
import {points,along,T,Pt} from './geometry';
const steps=[
['The solid','A 40 mm diameter, 60 mm cylinder stands with its base on HP. Seeing the solid first tells you what each view must show.','Picture looking from the front and from above. Then draw XY.'],
['Set up the projections','XY separates the front view (above) from the top view (below). With the axis perpendicular to HP, the top view is a true circle.','Draw XY, then a 40 mm circle below it.'],
['Front and top views','Projectors from the circle ends fix the width of the front view. It is a 40 × 60 rectangle.','Divide the circle into 12 equal parts, numbered 1 to 12.'],
['Cutting plane','The plane is perpendicular to VP, so it appears as a line (VT) in the front view, at 30° to XY through the axis midpoint.','Mark the midpoint 30 mm above XY and draw VT at 30°.'],
['Intersection points','Each generator meets VT at one point of the cut curve. Some generators coincide in the front view (2 and 12, 3 and 11, and so on).','Project each division up to VT.'],
['Transfer between views','A point keeps the same projector in both views. Its distance from the centre line is read in the top view.','Note each point’s distance from the horizontal centre line.'],
['Sectional top view','The cut points lie on the curved surface, so from above they stay on the circle. The section is the full circle, hatched.','Hatch the circle with thin 45° lines.'],
['True shape','Look square on to the plane: project perpendicular to VT and set off each top-view distance from a centre line parallel to VT.','Join the points smoothly. The ellipse is 46.19 × 40 mm. Hatch it.'],
['Completed drawing','The retained part is drawn with thick outlines; the removed top stays as a thin phantom line.','Check labels, hatching and the 30° angle.']];
const d=(p:Pt[],close=false)=>'M'+p.map(q=>q.join(' ')).join('L')+(close?'Z':'');
const ring='M20 32A20 20 0 1 0 -20 32A20 20 0 1 0 20 32Z';
export default function Lesson(){
  const [s,setS]=useState(0),[play,setPlay]=useState(false),[run,setRun]=useState(0);
  useEffect(()=>{if(!play)return;if(s===8){setPlay(false);return}const t=setTimeout(()=>setS(s+1),5000);return()=>clearTimeout(t)},[play,s]);
  const line=(at:number,path:string,w=.25,key=path)=>s>=at&&<motion.path key={key+(s===at?run:'')} d={path} fill="none"
    stroke={s===at?'#0d9488':'#13294b'} strokeWidth={s===at?w+.3:w}
    initial={s===at?{pathLength:0}:false} animate={{pathLength:1}} transition={{duration:1.8}}/>;
  const ell=d(points.map(p=>p.aux),true);
  return <MotionConfig reducedMotion="user"><h2 className="text-xl font-bold">Section of a cylinder by an inclined plane</h2>
  <p className="mb-3">Diameter 40 mm, height 60 mm. The plane is perpendicular to VP, inclined 30° to HP, through the midpoint of the axis.</p>
  <div className="grid md:grid-cols-2 gap-4">
    <div>{s===0?<Lab start={false}/>:
    <svg viewBox="-68 -116 116 174" className="w-full border rounded" role="img" aria-label={steps[s][0]}>
      <defs><pattern id="h" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3" stroke="#13294b" strokeWidth=".2"/></pattern></defs>
      {s>=6&&<path d={ring} fill="url(#h)"/>}{s>=7&&<path d={ell} fill="url(#h)"/>}
      {line(1,'M-55 0H40',.3)}{line(1,ring,.5)}
      {s>=1&&<path d="M-24 32H24M0 8V56M0 4V-64" stroke="#64748b" strokeWidth=".15" strokeDasharray="5 1 1 1" fill="none"/>}
      {line(2,'M-20 32V0M20 32V0')}{line(2,s<8?'M-20 0V-60H20V0':'M-20 0V-18.45M20 0V-41.55',s<8?.4:.7)}
      {s===8&&<path d="M-20 -18.45V-60H20V-41.55" fill="none" stroke="#64748b" strokeWidth=".2" strokeDasharray="6 1 1 1 1 1"/>}
      {line(3,d([[-30,-30+30*T],[30,-30-30*T]]),.4)}
      {points.map(p=><g key={p.label}>
        {line(4,d([p.plan,p.front]),.12,'v'+p.label)}
        {line(7,d([p.front,p.aux]),.12,'a'+p.label)}
        {s>=2&&<><circle cx={p.plan[0]} cy={p.plan[1]} r=".6"/><text x={p.plan[0]*1.17} y={32+(p.plan[1]-32)*1.17+1} fontSize="3" textAnchor="middle">{p.label}</text></>}
        {s>=4&&<circle cx={p.front[0]} cy={p.front[1]} r=".8" fill="#d97706"/>}
        {s>=7&&<circle cx={p.aux[0]} cy={p.aux[1]} r=".7" fill="#d97706"/>}
      </g>)}
      {s===5&&points.map(p=><path key={p.label} d={d([p.plan,[p.plan[0],32]])} stroke="#d97706" strokeWidth=".5"/>)}
      {line(7,d([along(58,-28),along(58,28)]),.2)}{line(7,ell,.5)}{line(8,ring,.7,'final')}
      <g fontSize="3.5"><text x="-54" y="-1.5">X</text><text x="37" y="-1.5">Y</text>{s>=3&&<text x="27" y="-49">VT</text>}{s>=7&&<text x="-64" y="-108">True shape</text>}</g>
    </svg>}</div>
    <div aria-live="polite">
      <p className="text-teal-700 font-semibold">Step {s+1} of 9</p><h3 className="text-lg font-bold">{steps[s][0]}</h3>
      <p className="my-2"><b>Why:</b> {steps[s][1]}</p><p className="mb-4"><b>Your turn:</b> {steps[s][2]}</p>
      <div className="flex flex-wrap gap-2">
        <button className="btn" disabled={s===0} onClick={()=>{setPlay(false);setS(s-1)}}>Back</button>
        <button className="btn on" disabled={s===8} onClick={()=>{setPlay(false);setS(s+1)}}>Next</button>
        <button className="btn" disabled={s===8} onClick={()=>setPlay(!play)}>{play?'Pause':'Auto play'}</button>
        <button className="btn" onClick={()=>setRun(run+1)} disabled={s===0}>Replay step</button>
      </div>
    </div>
  </div></MotionConfig>;
}
