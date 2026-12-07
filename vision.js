// Label pixels, then search outward from red regions for the pale band and blue rim.
export function detectHouse(image) {
  const {width, height, data} = image;
  const labels = new Uint8Array(width * height);
  for (let i = 0; i < labels.length; i++) {
    const r=data[4*i], g=data[4*i+1], b=data[4*i+2];
    if (b-r > 18 && b > g*1.04 && b > r*1.15) labels[i] = 1;
    else if (r-g > 22 && r-b > 18 && r > g*1.18) labels[i] = 2;
    else if (Math.min(r,g,b)>88 && Math.max(r,g,b)-Math.min(r,g,b)<47) labels[i] = 3;
  }
  const seen = new Uint8Array(labels.length);
  const queue = new Int32Array(labels.length);
  const regions = [];
  for (let i=0; i<labels.length; i++) {
    if (seen[i] || labels[i]!==2) continue;
    let count=1, sx=0, sy=0;
    queue[0]=i; seen[i]=1;
    for(let j=0;j<count;j++){
      const p=queue[j], x=p%width, y=Math.floor(p/width);
      sx+=x; sy+=y;
      for(const n of [x>0?p-1:-1,x+1<width?p+1:-1,p-width,p+width]){
        if(n>=0 && n<labels.length && labels[n]===2 && !seen[n]){
          seen[n]=1; queue[count++]=n;
        }
      }
    }
    if(count>=12) regions.push({x:sx/count,y:sy/count,count});
  }
  regions.sort((a,b)=>b.count-a.count);
  let best=null;
  for(const seed of regions.slice(0,8)){
    const edges=[];
    let hits=0, largestGap=0, gap=0;
    for(let k=0;k<64;k++){
      const theta=k*Math.PI/32, dx=Math.cos(theta), dy=Math.sin(theta);
      let pale=0, blue=0, missed=0, edge=null;
      for(let d=2;d<=width+height;d++){
        const x=Math.round(seed.x+d*dx), y=Math.round(seed.y+d*dy);
        if(x<1 || y<1 || x>=width-1 || y>=height-1){edge=null;break;}
        const c=labels[y*width+x];
        if(c===1 && pale>=3){
          blue++; missed=0; edge={x,y};
        }else if(blue){
          if(++missed>=3) break;
        }else if(c===3) pale++;
        else pale=0;
      }
      if(blue<3) edge=null;
      edges.push(edge); if(edge) hits++;
    }
    for(const edge of [...edges,...edges]){
      gap=edge?0:gap+1; largestGap=Math.max(gap,largestGap);
    }
    if(hits>=48 && largestGap<=8 && (!best || hits>best.hits)) best={edges:edges.filter(Boolean),hits};
  }
  return {labels,house:best};
}
