const cross = (a,b) => a.x*b.y-a.y*b.x;
const minus = (a,b) => ({x:a.x-b.x,y:a.y-b.y});
// In the basis of the two projected rink axes, the diagonal intersection
// is the button. The two division ratios determine perspective foreshortening.
function iceMap(marks) {
  const [east,south,west,north] = marks;
  const horizontal = minus(west,east), vertical = minus(north,south);
  const offset = minus(south,east);
  const determinant = cross(horizontal,vertical);
  if(Math.abs(determinant) < 16) return null;
  const t = cross(offset,vertical)/determinant, u = cross(offset,horizontal)/determinant;
  if(Math.min(t,u,1-t,1-u) < 0.02) return null;
  const centre = {x:east.x+t*horizontal.x,y:east.y+t*horizontal.y};
  const axisX=minus(east,centre), axisY=minus(south,centre);
  const basis=cross(axisX,axisY);
  return point => {
    const delta=minus(point,centre);
    const x=cross(delta,axisY)/basis/(2*(1-t));
    const y=cross(axisX,delta)/basis/(2*(1-u));
    const depth=1-(1-2*t)*x-(1-2*u)*y;
    return depth>1e-6 ? Math.hypot(x,y)/depth : Infinity;
  };
}

// Distances are comparable tee-to-stone measures, already filtered for eligibility.
function lyingScore(stones) {
  if (!stones.length) return {team:'Blank', points:0};
  const ordered=[...stones].sort((a,b)=>a.cm-b.cm);
  const first=ordered[0].team, rival=ordered.find(s=>s.team!==first);
  const limit=rival?rival.cm:Infinity;
  const points=ordered.filter(s=>s.team===first && s.cm<limit-1e-8).length;
  return points?{team:first,points}:{team:'Blank',points:0};
}

// A projected circle and its known physical centre determine radial distance.
// The centre and the two opposite rim intersections fix the 1D projectivity.
function rimMap(centre,edges){
  if(edges.length<48)return null;
  const polygon=edges.map(p=>minus(p,centre));
  function bounds(direction){
    let near=Infinity,far=Infinity;
    for(let i=0;i<polygon.length;i++){
      const a=polygon[i], side=minus(polygon[(i+1)%polygon.length],a);
      const divisor=cross(direction,side);
      if(Math.abs(divisor)<1e-9)continue;
      const u=cross(a,direction)/divisor;
      if(u<0 || u>1)continue;
      const t=cross(a,side)/divisor;
      if(t>0)near=Math.min(near,t);else far=Math.min(far,-t);
    }
    return [near,far];
  }
  // Reject taps outside the rim or near its edge.
  for(const axis of [{x:1,y:0},{x:0,y:1}]){
    const [a,b]=bounds(axis);
    if(!Number.isFinite(a+b) || Math.min(a,b)<5 || Math.min(a,b)/Math.max(a,b)<.2)return null;
  }
  return point=>{
    const delta=minus(point,centre), d=Math.hypot(delta.x,delta.y);
    if(d<1e-8)return 0;
    const [a,b]=bounds({x:delta.x/d,y:delta.y/d});
    const denominator=2*a*b+(a-b)*d;
    return Number.isFinite(denominator) && denominator>0 ? d*(a+b)/denominator : Infinity;
  };
}
