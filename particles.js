'use strict';
// Draw projected streaks and surface impacts from the same C source as iOS.
function makeRain3D(engine) {
  const memory=engine.memory.buffer;
  const batch=new Float64Array(memory,engine.weather(0,896,406,214,0,0),engine.count()*8);
  const positions=new Float64Array(memory,engine.icons(0,1),196);
  function drops(g,front){
    const lo=front?engine.front():0,hi=front?engine.count():engine.front();
    g.save();const base=g.globalAlpha;g.lineCap='round';
    for(let n=lo*8;n<hi*8;n+=8){
      const x=batch[n],y=batch[n+1],dx=batch[n+2],dy=batch[n+3],w=batch[n+4],a=batch[n+5],r=batch[n+7];
      if(a<.006||x< -26||x>440||y< -24||y>996)continue;
      if(r>0){
        g.globalAlpha=a*base;g.strokeStyle='#ccefff';g.lineWidth=.7+r*.03;
        g.beginPath();g.ellipse(x,y,r,r*.64,0,0,Math.PI*2);g.stroke();
        continue;
      }
      const stroke=(f,width,alpha)=>{
        g.globalAlpha=base*a*alpha;g.lineWidth=width;
        g.beginPath();g.moveTo(x-f*dx,y-f*dy);g.lineTo(x,y);g.stroke();
      };
      g.strokeStyle='#addaff';
      stroke(1,w*.62,.26);
      if(w>1.1)stroke(.78,w*2.15,.13);
      g.strokeStyle='#e2f4ff';stroke(.6,w*.73,.60);
      g.strokeStyle='#ffffff';stroke(.085,w*1.09,.98);
    }
    g.restore();
  }
  return {
    icons(p,dir=1){engine.icons(p,dir);return positions},
    start(g,t,y,r,turn,open,h=896){engine.weather(t,h,y,r,turn,open);drops(g,false)},
    finish(g){drops(g,true)}
  }
}
if(typeof module!=='undefined')module.exports=makeRain3D;
