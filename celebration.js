// A short, silent lane-screen animation. All positions use a 720 × 360 stage.
function drawCurlScene(ctx, team, seconds) {
  const blue = team === 'Blue';
  const accent = blue ? '#4199ff' : '#ff544f';
  const accentDark = blue ? '#1549aa' : '#a42949';
  const gold = '#ffd554';
  const ink = '#162046';
  const tau = Math.PI * 2;
  const clamp = n => Math.max(0, Math.min(1, n));
  function oval(x,y,rx,ry,fill) {
    ctx.fillStyle=fill; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,tau);ctx.fill();
  }
  function pathAt(t) {
    return {x: -85 + 600*t + 110*Math.sin(t*Math.PI), y: 285 - 87*t - 49*Math.sin(t*Math.PI)};
  }
  function star(x,y,r,rotation,fill) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.beginPath();
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4, size=i%2?r*.22:r;
      ctx.lineTo(size*Math.cos(a),size*Math.sin(a));
    }
    ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.restore();
  }
  ctx.fillStyle=ink;ctx.fillRect(0,0,720,360);
  for(let i=0;i<23;i++)star((i*137+25)%720,(i*47+19)%155,2+i%4,0,'#98aded');
  ctx.fillStyle='#263961';ctx.beginPath();ctx.moveTo(130,155);ctx.lineTo(640,155);ctx.lineTo(810,360);ctx.lineTo(-110,360);ctx.fill();
  for(const [r,color] of [[150,'#539aca'],[109,'#dbf4f1'],[67,accentDark],[26,'#fff8cd']])oval(515,213,r,r*.29,color);
  const t=1-Math.pow(1-clamp(seconds/1.32),2);
  const p=pathAt(t);
  if(t<1){
    for(let i=7;i>=1;i--){
      const trail=pathAt(Math.max(0,t-i*.032));
      oval(trail.x,trail.y+9,21-i*2,4,'#8dd6e8');
    }
  }
  const impact=clamp((seconds-1.15)/.65);
  if(impact>0 && impact<1){
    ctx.save();ctx.globalAlpha=1-impact;ctx.strokeStyle=gold;ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(515,211,30+impact*145,8+impact*39,0,0,tau);ctx.stroke();ctx.restore();
  }
  drawClubStone(ctx,p.x,p.y,team,1,(1-t)*-.23);
  if(seconds>=1.15){
    const pop=clamp((seconds-1.15)/.32);
    const burst=clamp((seconds-1.15)/1.1);
    for(let i=0;i<21;i++){
      const angle=i*2.39996;
      star(515+Math.cos(angle)*(48+burst*111),198+Math.sin(angle)*(35+burst*80),2+5*(1-burst),angle+burst,i%2?gold:accent);
    }
    ctx.save();ctx.translate(342,92);ctx.rotate(-.065);ctx.scale(.84+.16*pop,.84+.16*pop);
    ctx.textAlign='center';ctx.font='italic 1000 88px system-ui';ctx.lineJoin='round';
    ctx.lineWidth=13;ctx.strokeStyle=ink;ctx.strokeText('GOOD CURL!',3,7);ctx.fillStyle=accentDark;ctx.fillText('GOOD CURL!',3,7);
    ctx.lineWidth=5;ctx.strokeText('GOOD CURL!',0,0);ctx.fillStyle=gold;ctx.fillText('GOOD CURL!',0,0);ctx.restore();
  }
  ctx.fillStyle='#101936';ctx.fillRect(0,309,720,51);
  ctx.fillStyle=accent;ctx.fillRect(0,309,10,51);
  ctx.fillStyle='#fff';ctx.font='bold 23px system-ui';ctx.textAlign='left';ctx.fillText(team.toUpperCase()+' TEAM',25,343);
}

function drawClubStone(ctx,x,y,team,scale=1,tilt=0){
  const ink="#162046",accent=team==="Blue"?"#4199ff":"#ff544f",accentDark=team==="Blue"?"#1549aa":"#a42949";
  function oval(x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fill();}
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  ctx.rotate(tilt);oval(0,17,49,10,'#162946');oval(0,4,49,21,'#57647e');
  oval(0,-3,48,20,'#adbbca');oval(0,-8,42,15,'#d3dee1');
  oval(0,-12,30,10,accentDark);oval(0,-15,28,8,accent);
  ctx.lineCap='round';ctx.lineWidth=8;ctx.strokeStyle=accent;
  ctx.beginPath();ctx.moveTo(-16,-16);ctx.quadraticCurveTo(-27,-35,-8,-32);ctx.lineTo(15,-30);ctx.stroke();
  for(const x of [-12,10])oval(x,2,3,4,ink);
  ctx.lineWidth=2.5;ctx.strokeStyle=ink;ctx.beginPath();ctx.arc(0,2,6,.2,Math.PI-.2);ctx.stroke();ctx.restore();
}
