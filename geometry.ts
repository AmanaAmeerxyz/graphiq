// Units: mm. XY is y=0; up is negative y.
export const R=20,H=60,T=Math.tan(Math.PI/6),D=58;
export type Pt=[number,number];
const n:Pt=[-0.5,-Math.sqrt(3)/2]; // unit normal to the VT
export const points=Array.from({length:12},(_,i)=>{
  const q=i*Math.PI/6, x=R*Math.cos(q), off=R*Math.sin(q);
  const plan:Pt=[x,32-off];
  const front:Pt=[x,-(H/2+x*T)];
  const aux:Pt=[front[0]+n[0]*(D+off),front[1]+n[1]*(D+off)];
  return {label:i+1,plan,front,aux};
});
export const along=(d:number,u:number):Pt=>[u*Math.sqrt(3)/2+n[0]*d,-30-u/2+n[1]*d];
