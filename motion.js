'use strict';
(() => {
  const get = id => document.getElementById(id);
  if (/^https?:$/.test(location.protocol)) {
    const src = new URL('./', location.href).href;
    get('local').hidden = true;
    get('bar').hidden = get('links').hidden = false;
    get('url').value = src;
    get('sileo').href = 'sileo://source/' + src;
    get('zebra').href = 'zbra://sources/add/' + src;
    get('share').hidden=false;
    get('post').value=[
      'AZADX Motion 2.2 Themes Test 1 · Rootless jailbreak',
      '15 new 3D swipe themes join the original 12 styles. Try Galaxy Orbit, DNA Helix, Sakura Wind and more on a 20 or 24 icon grid. Open Settings → AZADX Motion → Test 3D themes, then choose Swipe style → 3D themes to use one on your Home Screen.',
      'Try all 15 themes in your browser '+src+'themes.html',
      'The optional launcher can ask Zetsu 1.6.6+ in Window mode to open up to four apps. The number that stay visible varies by device and app.',
      'Built for Dopamine with ElleKit and PreferenceLoader. Device compatibility is unverified. A respring issue has been reported in this beta.',
      'Preview and add the source in Sileo or Zebra\n'+src
    ].join('\n\n');
    get('copyPost').onclick=async()=>{
      const field=get('post');
      let copied=false;
      try {await navigator.clipboard.writeText(field.value);copied=true;}
      catch {
        field.focus();field.select();field.setSelectionRange(0,field.value.length);
        try {copied=document.execCommand('copy');}catch{}
      }
      get('postStatus').textContent=copied?'Release post copied with this repository URL.':'Copy the highlighted release text.';
    };
    const select = () => {
      const field = get('url');
      field.focus(); field.select(); field.setSelectionRange(0, field.value.length);
    };
    let timeout;
    get('url').onclick = select;
    get('copy').onclick = async () => {
      clearTimeout(timeout);
      let ok=false;
      try { await navigator.clipboard.writeText(src); ok=true; }
      catch { select(); try { ok=document.execCommand('copy'); } catch {} }
      get('feedback').textContent=ok ? 'Repository URL copied.' : 'Select and copy the highlighted address.';
      get('copy').querySelector('span').textContent=ok?'Copied':'Copy';
      timeout=setTimeout(()=>{get('copy').querySelector('span').textContent='Copy';get('feedback').textContent='';},3000);
    };
  }
  document.querySelector('a[href="#setup"]').onclick = () => {get('setup').open=true};
  const ns='http://www.w3.org/2000/svg';
  for (let i=1;i<=15;i++){
    for(const [id,sgn] of [['line',1],['low',-1]]){
      const use = document.createElementNS(ns,'use');
      use.setAttribute('href','#'+id);
      use.setAttribute('opacity',String(.32-.017*i));
      use.setAttribute('transform','translate(450 330) rotate('+(sgn*i*.72)+') translate(-450 '+(-330+sgn*i*2.8)+')');
      get('traces').appendChild(use);
    }
  }
  const select=get('effect'), screen=get('screen'), sheets=[...document.querySelectorAll('.sheet')], dots=[...document.querySelectorAll('.dots i')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  // Normalized translation and rotation for a full-intensity swipe.
  function pose(p,style){
    const pi=Math.PI, f=Math.sin(pi*Math.abs(p)),t=p*pi/2,s=Math.sin(t),a=Math.abs(p),wave=Math.sin(pi*p);
    let x=p, y=0, z=0, rx=0, ry=0, rz=0, scale=1, eye=2.45;
    switch(style){
      case 1: x=.5*s; ry=-t; z=.5*(1-Math.cos(t))-.24*f;break;
      case 2: ry=-.8*s;z=-.52*a*a;x=.99*Math.sin(1.22*p);y=.065*f;scale=1-.12*a;break;
      case 3: ry=-1.18*Math.tanh(p*3.25);z=-.34*a;scale=1-.27*a;x=p*1.13;break;
      case 4: rz=.6*s;y=.23*a*a;rx=.29*f;z=-.18*f;scale=1-.10*f;break;
      case 5: rz=1.43*p;ry=.35*s;z=-.24*f;x=p*1.13;scale=1-.25*f;break;
      case 6: y=-.165*wave;rx=-.68*wave;rz=.085*s;z=-.37*f;break;
      case 7: rx=-1.28*p;ry=.73*s;rz=-.52*s;y=.22*wave;z=-.42*f;scale=1-.24*a;break;
      case 8: z=-1.55*a*a;scale=1-.74*a;x=p*(1+.48*f);rz=.16*s;break;
      case 9: ry=1.53*s;rx=.15*f;scale=1-.22*f;z=-.38*a;x=p*.9;break;
      default: x=.5*s;ry=t;z=.5*(Math.cos(t)-1)-.38*f;eye=2.4;
    }
    return [x,y,z,rx,ry,rz,scale,eye];
  }
  let progress=0,part=0,sign=1,frame=0,auto=0,drag=null;
  const clamp=v=>Math.min(1,Math.max(0,v));
  const trail=get('trail'), ctx=trail.getContext('2d'), isSnake=()=>select.value==='Snake';
  const ease=v=>{const t=clamp(v);return t*t*(3-2*t)};
  // Sample icons from the same two sheets used by the full-page effects.
  const icons=[22,0,30,3,2,5,6,4,1,9,31,7,10,19,20,17,15,11,8,12,14,28,16,13,
    27,21,35,25,34,29,26,24,33,32,23,18,30,8,10,1,7,2,14,4,22,19,5,6].map(id=>{
    const index=id<16?id:id-16;
    const x=60+98*(index%4),y=(id<16?322:110)+110*Math.floor(index/4);
    return [sheets[id<16?0:1],2*(x-36),2*(y-36)];
  });
  // Follow the tweak's alternating path over a four-column, six-row grid.
  function snakePose(index,travel){
    const row=Math.floor(index/4),col=index%4;
    const u=row*4+(row%2?3-col:col)+travel*24;
    let x,y,k=1,turn=0;
    if(u<0||u>23){
      const t=clamp(u<0?-u:u-23);
      x=60-98*t;y=u<0?107:652;k=1-ease(t);
    }else{
      const i=Math.floor(u),r=Math.floor(i/4),c=i%4,dir=r%2?-1:1,f=u-i;
      x=60+98*(dir===1?c:3-c);y=107+109*r;
      if(c<3)x+=dir*f*98;
      else if(r<5){
        y+=109*f;
        turn=16*f*f*(1-f)*(1-f);
        x+=dir*.9*turn*98*.098;
      }
    }
    const a=Math.abs(travel);
    return [x,y,k*(1-.9*(.064*ease(Math.min(a,1-a)*24*1.8)+.088*turn))];
  }
  function drawSnake(p,direction){
    ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,414,896);
    icons.forEach(([img,sx,sy],i)=>{
      const [x,y,k]=snakePose(i%24,(p-Math.floor(i/24))*direction);
      if(k>.001)ctx.drawImage(img,sx,sy,144,144,x-36*k,y-36*k,72*k,72*k);
    });
  }
  const glass=new Image(),sky=new Image(),isRain=()=>select.value==='Umbrella';
  let weather=null,locked=false,rainFrame=0,rainUntil=0,angle=.36,opening=1,goal=1,velocity=0,last=0,alarm=0;
  const hint=get('rainHint');
  function paintMoon(x,y,r){
    ctx.save();ctx.translate(x,y);ctx.rotate(-.11);ctx.fillStyle='#fff';
    ctx.shadowBlur=23;ctx.shadowColor='#a5dfff';ctx.beginPath();ctx.arc(0,0,r,-.07,Math.PI*1.5);
    ctx.bezierCurveTo(-.42*r,.1*r,.5*r,.29*r,r,-.07*r);ctx.fill();ctx.restore();
  }
  function label(message,x,y,size,weight=500){
    ctx.save();ctx.fillStyle='#f3f8ff';ctx.textAlign='center';
    ctx.font=weight+' '+size+'px -apple-system, BlinkMacSystemFont, sans-serif';ctx.fillText(message,x,y);ctx.restore();
  }
  function paintUmbrella(now){
    const t=reduce.matches?1.34:now/1000;
    const D=weather.icons(progress,sign),open=locked?ease(opening):D[3];
    const turn=locked?angle:D[2],cy=locked?789-353*open:56+D[0],r=locked?205:D[1];
    ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,414,896);
    ctx.save();ctx.globalAlpha=locked?1:open*.95;
    ctx.drawImage(sky,0,0,414,896);ctx.restore();
    if(locked){label('Lock Screen',207,87,21,550);label('9:41',207,174,81,550)}
    if(open>.001){
      weather.start(ctx,t,cy,r,turn,open);
      ctx.save();ctx.translate(207,cy);ctx.scale(open,Math.pow(open,.81));ctx.rotate(turn);
      let span=r*256/236;
      ctx.drawImage(glass,-span,-span,span*2,span*2);ctx.restore();
      weather.finish(ctx);
      ctx.save();ctx.globalAlpha=Math.min(1,open*2);paintMoon(207,cy,12);ctx.restore();
    }
    function stamp(i,x,y,d){
      if(d<.14)return;
      const [img,sx,sy]=icons[i];ctx.drawImage(img,sx,sy,144,144,x-d*.5,y-d*.5,d,d);
    }
    if(!locked){
      if(open>.001){
        ctx.save();
        const fade=ctx.createLinearGradient(0,44,0,717);
        fade.addColorStop(0,'#0000');fade.addColorStop(.10,'#000');
        fade.addColorStop(.86,'#000');fade.addColorStop(1,'#0000');
        ctx.globalCompositeOperation='destination-in';ctx.fillStyle=fade;ctx.fillRect(0,0,414,896);
        ctx.restore();
      }
      for(let j=4;j<D.length;j+=4)stamp(D[j],D[j+1],D[j+2]+56,69*D[j+3]);
    }else{
      [1,12,23,17,8,5].forEach((id,i)=>{
        const b=turn+i*Math.PI/3-Math.PI/2,dist=r*.644*open;
        stamp(id,207+Math.cos(b)*dist,cy+Math.sin(b)*dist,56*open);
      });
      label(goal?'Drag sideways to spin':'Tap the moon to open',207,707,22);
      ctx.fillStyle='#12233b';ctx.strokeStyle='#bfdbf8';ctx.lineWidth=1.4;
      ctx.beginPath();ctx.arc(207,789,32,0,Math.PI*2);ctx.fill();ctx.stroke();
      paintMoon(207,789,14);
      ctx.fillStyle='#ffffffd9';ctx.fillRect(140,866,134,5);
    }
  }
  function rainTick(now){
    rainFrame=0;
    if(!weather||!isRain()||document.hidden)return;
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
    if(locked){
      if(!drag){
        angle+=velocity*(1-Math.exp(-3.9*dt))/3.9;
        velocity*=Math.exp(-3.9*dt);
        opening=goal?Math.min(1,opening+1.95*dt):Math.max(0,opening-2.35*dt);
      }
      paintUmbrella(now);
    }else if(!frame&&progress>0&&progress<1)paintUmbrella(now);
    else return;
    if(!reduce.matches && (now<rainUntil||opening!==goal) && (!locked||goal||opening>0))rainFrame=requestAnimationFrame(rainTick);
  }
  function wakeRain(){
    rainUntil=performance.now()+10000;
    if(!rainFrame&&!reduce.matches){last=performance.now();rainFrame=requestAnimationFrame(rainTick)}
  }
  function setOpen(v){
    goal=v;velocity=reduce.matches?0:v?2.95:-1.5;
    if(reduce.matches)opening=goal;
    clearTimeout(alarm);if(v)arm();
    paintUmbrella(performance.now());wakeRain();
  }
  function arm(){
    clearTimeout(alarm);
    alarm=setTimeout(()=>{if(locked&&!drag)setOpen(0)},10000);
  }
  function chooseMode(isLock){
    stop();drag=null;locked=isLock;clearTimeout(alarm);
    screen.classList.toggle('locked',locked);
    get('homeDemo').setAttribute('aria-pressed',String(!locked));
    get('lockDemo').setAttribute('aria-pressed',String(locked));
    screen.setAttribute('aria-label',locked?'Lock Screen demo. Tap to open or close the moon, or drag sideways to spin.':'Home Screen animation preview. Swipe or tap to play.');
    hint.textContent=locked?'Tap to open or close · Drag to spin':'Swipe or tap the phone to try '+select.value;
    if(locked){opening=0;angle=.36;setOpen(1)}
    else{opening=goal=1;draw(part)}
  }
  get('homeDemo').onclick=()=>{chooseMode(false);replay()};
  get('lockDemo').onclick=()=>chooseMode(true);
  function loadedAsset(image,url){
    return new Promise((yes,no)=>{image.onload=yes;image.onerror=no;image.src=url});
  }
  async function loadRain(){
    try{
      const [req]=await Promise.all([fetch('./umbrella.wasm?v=22b2'),loadedAsset(glass,'./canopy.webp'),loadedAsset(sky,'./RainSky.jpg'),...sheets.map(img=>img.decode())]);
      if(!req.ok)throw Error('geometry unavailable');
      const {instance}=await WebAssembly.instantiate(await req.arrayBuffer(),{env:Math});
      weather=makeRain3D(instance.exports);
      if(isRain()&&!drag&&!frame){
        draw(reduce.matches?0:.36);
        if(!reduce.matches)wakeRain();
      }
    }catch{
      select.options[0].disabled=true;
      if(isRain()){select.selectedIndex=1;chooseMode(false);hint.textContent='Umbrella preview unavailable · Try Snake'}
    }
  }
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&locked&&goal)wakeRain();
  });
  function draw(value){
    progress=clamp(value);
    const snake=!!(isSnake() && ctx && sheets.every(s=>s.complete && s.naturalWidth));
    const rain=!!(isRain()&&weather&&ctx);
    get('modes').hidden=!rain;
    trail.hidden=!snake&&!rain;
    if(rain)paintUmbrella(performance.now());
    if(snake)drawSnake(progress,sign);
    const width=screen.clientWidth;
    sheets.forEach((layer,i)=>{
      layer.hidden=snake||rain;
      const p=(i-progress)*sign;
      dots[i].style.opacity=String(1-.6*Math.abs(p));
      if(snake||rain)return;
      const [x,y,z,rx,ry,rz,k,e]=pose(p,select.selectedIndex-2);
      layer.style.transform='perspective('+(e*width)+'px) translate3d('+(x*width)+'px,'+(y*width)+'px,'+(z*width)+'px) rotateX('+rx+'rad) rotateY('+ry+'rad) rotateZ('+rz+'rad) scale('+k+')';
      // Hide the edge-on neighbor at either resting point.
      layer.style.opacity=String(clamp((1-Math.abs(p))*8));
      layer.style.zIndex=String(Math.round((1-Math.abs(p))*100));
    });
  }
  function stop(){cancelAnimationFrame(frame);clearTimeout(auto);frame=0;cancelAnimationFrame(rainFrame);rainFrame=0;}
  function animate(end,ms){
    stop();
    const start=performance.now(),initial=progress;
    const tick=time=>{
      const t=clamp((time-start)/ms);
      draw(initial+(end-initial)*(.5-.5*Math.cos(Math.PI*t)));
      if(t<1)frame=requestAnimationFrame(tick);
      else {part=end;frame=0;}
    };
    frame=requestAnimationFrame(tick);
  }
  function replay(){
    if(locked){angle=.36;opening=0;setOpen(1);return}
    stop();drag=null;sign=(isRain()||isSnake()||part===0)?1:-1;
    draw(part); animate(1-part,isRain()?3300:isSnake()?2900:1200);
  }
  function change(n){
    select.selectedIndex=(select.selectedIndex+n+select.length)%select.length;
    if(select.selectedOptions[0]?.disabled)select.selectedIndex=(select.selectedIndex+n+select.length)%select.length;
    chooseMode(false);replay();
  }
  get('prev').onclick=()=>change(-1);
  get('next').onclick=()=>change(1);
  get('replay').onclick=replay;
  select.onchange=()=>{chooseMode(false);replay()};
  screen.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0)return;
    if(locked){
      clearTimeout(alarm);velocity=0;
      drag={x:e.clientX,id:e.pointerId,angle,x0:e.clientX,t:performance.now()};
      screen.setPointerCapture(e.pointerId);return;
    }
    stop();part=Math.round(progress);draw(part);
    drag={x:e.clientX,id:e.pointerId};
    screen.setPointerCapture(e.pointerId);
  };
  screen.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(locked){
      const now=performance.now(),k=4.65/screen.clientWidth;
      if(!goal&&Math.abs(dx)>5){goal=opening=1}
      angle=drag.angle+dx*k;
      velocity=Math.max(-13,Math.min(13,1000*(e.clientX-drag.x0)*k/Math.max(8,now-drag.t)));
      drag.x0=e.clientX;drag.t=now;paintUmbrella(now);wakeRain();return;
    }
    sign=(dx<0?1:-1)*(part===0?1:-1);
    const distance=clamp(Math.abs(dx)/screen.clientWidth);
    draw(part===0?distance:1-distance);
    if(isRain()&&weather)wakeRain();
  };
  screen.onpointerup=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=Math.abs(e.clientX-drag.x);drag=null;
    if(locked){
      if(dx<5)setOpen(1-goal);
      else{if(reduce.matches)velocity=0;arm();wakeRain()}
      return;
    }
    if(dx<5)replay();
    else animate(dx/screen.clientWidth>.2?1-part:part,isRain()?620:isSnake()?850:340);
  };
  screen.onpointercancel=()=>{drag=null;if(locked){velocity=0;arm();wakeRain()}else draw(part)};
  window.addEventListener('resize',()=>draw(progress));
  function reset(){part=0;sign=1;chooseMode(false)}
  sheets.forEach(img=>img.addEventListener('load',()=>draw(progress)));
  reduce.addEventListener('change',reset);
  reset();loadRain();
  // One demonstration on entering the viewport. Further motion is user controlled.
  if(!reduce.matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(v=>v.isIntersecting)){
        observer.disconnect();
        if(!drag && !frame && !part && !reduce.matches)auto=setTimeout(()=>{if(!drag&&!frame&&!locked){if(isRain()&&weather)animate(1,2300);else if(!isRain())replay()}},1550);
      }
    },{threshold:.52});
    observer.observe(screen);
  }
})();
