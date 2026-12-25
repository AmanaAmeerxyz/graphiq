import {useState} from 'react';
const Q:[string,string[],number,string][]=[
['A cylinder with its axis perpendicular to HP appears in the top view as a',['rectangle','circle','ellipse'],1,'You look along the axis, so you see the circular end.'],
['A plane perpendicular to VP and inclined to HP is seen as a line in the',['front view','top view','side view'],0,'It is edge-on to the front viewer: the VT.'],
['The true shape of this section is',['a circle','a parabola','an ellipse'],2,'An inclined plane crossing only the curved surface cuts an ellipse.'],
['Its major axis, for d = 40 mm at 30°, is',['40 mm','46.19 mm','80 mm'],1,'40 / cos 30° = 46.19 mm.']];
const read=()=>{try{return Number(localStorage.getItem('graphiq-best'))||0}catch{return 0}};
export default function Quiz(){
  const [a,setA]=useState<Record<number,number>>({}),[best,setBest]=useState(read);
  const pick=(i:number,j:number)=>{const next={...a,[i]:j};setA(next);
    const score=Q.filter((q,k)=>next[k]===q[2]).length;
    if(score>best){setBest(score);try{localStorage.setItem('graphiq-best',String(score))}catch{/* storage blocked */}}};
  return <div><p className="mb-3">Best score: {best} of {Q.length}</p>
    {Q.map(([q,o,c,why],i)=><fieldset key={i} className="mb-5"><legend className="font-semibold mb-2">{q}</legend>
      <div className="flex flex-wrap gap-2">{o.map((t,j)=><button key={t} className={`btn ${a[i]===j?'on':''}`} disabled={i in a} onClick={()=>pick(i,j)}>{t}</button>)}</div>
      {i in a&&<p className="mt-2">{a[i]===c?'Correct.':`Not quite. Answer: ${o[c]}.`} {why}</p>}</fieldset>)}
    <button className="btn" onClick={()=>setA({})}>Try again</button></div>;
}
