import {useState} from 'react';
import Lesson from './Lesson';
import Lab from './Lab';
import Quiz from './Quiz';
const tabs={Lesson:<Lesson/>,'3D cut':<Lab/>,Practice:<Quiz/>};
export default function App(){
  const [t,setT]=useState<keyof typeof tabs>('Lesson');
  return <div className="max-w-5xl mx-auto p-4">
    <header className="border-b-4 border-teal-600 pb-3 mb-4">
      <h1 className="text-3xl font-bold">GraphiQ</h1>
      <p>Understand the drawing. Don’t just memorise it.</p>
      <nav className="flex gap-2 mt-3">{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=>
        <button key={k} className={`btn ${t===k?'on':''}`} onClick={()=>setT(k)}>{k}</button>)}</nav>
    </header>{tabs[t]}
  </div>;
}
