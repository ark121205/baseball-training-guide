/* Original, illustrative 2D movement models for Muscle Lab. */
(() => {
  'use strict';
  const models = {
    0:{title:'股関節を曲げる', view:'腰・骨盤の側面（模式図）', start:'脚を下ろす', end:'ももを上げる', desc:'腸腰筋は腰椎と骨盤の内側から大腿骨上部へつながり、太ももを引き上げます。', baseball:'野球では投球の足上げや走塁の一歩目に関わります。'},
    2:{title:'ひざを伸ばす', view:'太もも・ひざの側面（模式図）', start:'ひざを曲げる', end:'ひざを伸ばす', desc:'大腿四頭筋はひざのお皿を介してすねの骨につながり、ひざを伸ばします。図は4筋をひとつにまとめています。', baseball:'野球では踏み込みや捕球姿勢から立ち上がる場面に関わります。'},
    13:{title:'足首を伸ばす', view:'下腿・足部の側面（模式図）', start:'足首を直角に近づける', end:'つま先を下へ向ける', desc:'腓腹筋・ヒラメ筋はアキレス腱を介してかかとの骨につながり、足首を底屈させます。', baseball:'野球では走塁の地面を押す動きなどに関わります。'}
  };
  const bone='#e5e1d7', line='#898c81', muscle='#b84c47', fiber='#813b3a', tendon='#c5b5a0', green='#527b65';
  const rad=d=>d*Math.PI/180;
  const pt=(x,y,a,l)=>[x+Math.cos(rad(a))*l,y+Math.sin(rad(a))*l];
  function path(c,commands,fill,stroke,width=1.6){
    c.beginPath(); for(const [m,...v] of commands)c[m](...v);
    if(fill){c.fillStyle=fill;c.fill()} if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  function ellipse(c,x,y,rx,ry,color,outline=line){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();if(outline){c.strokeStyle=outline;c.lineWidth=1.4;c.stroke()}}
  function stroke(c,points,color,width=2){path(c,points.map((p,i)=>[i?'lineTo':'moveTo',...p]),null,color,width)}
  function longBone(c,a,b,w=20){let angle=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(...a);c.rotate(angle);
    let l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=w/2;
    path(c,[['moveTo',-r,-r*.65],['quadraticCurveTo',-r*.5,-r*1.35,r*.9,-r*.85],['quadraticCurveTo',l*.48,-r*.35,l-r,-r*.8],['quadraticCurveTo',l+r*.7,-r*1.5,l+r*.8,0],['quadraticCurveTo',l+r*.7,r*1.5,l-r,r*.8],['quadraticCurveTo',l*.5,r*.35,r*.9,r*.85],['quadraticCurveTo',-r*.5,r*1.35,-r,-r*.65],['closePath']],bone,line);c.restore()}
  function joint(c,p){ellipse(c,...p,7,7,'#f9f7f0',green);ellipse(c,...p,2.8,2.8,green,null)}
  function bundle(c,a,b,w,bulge=0,color=muscle){let dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
    if(len<1)return;c.save();c.translate(...a);c.rotate(Math.atan2(dy,dx));let width=w+bulge;
    path(c,[['moveTo',0,0],['bezierCurveTo',len*.18,-width*.8,len*.52,-width,len*.78,-width*.5],['quadraticCurveTo',len*.91,-width*.1,len,0],['quadraticCurveTo',len*.91,width*.1,len*.78,width*.5],['bezierCurveTo',len*.52,width,len*.18,width*.8,0,0],['closePath']],color,fiber,1.2);
    for(let k=-2;k<=2;k++)path(c,[['moveTo',len*.12,0],['quadraticCurveTo',len*.48,k*width*.31,len*.88,0]],null,'#e99b8d',.85);
    c.restore()
  }
  function callout(c,txt,x,y,p,side='right'){c.font='600 13px system-ui,sans-serif';c.textAlign=side==='left'?'left':'right';c.fillStyle='#354f44';let w=c.measureText(txt).width;let start=side==='left'?x+w+6:x-w-6;
    stroke(c,[[start,y-4],[p[0],p[1]]],green,1);ellipse(c,p[0],p[1],2.5,2.5,green,null);c.fillText(txt,x,y)}
  function arrow(c,x,y,a,b,r=45){c.beginPath();c.arc(x,y,r,rad(a),rad(b),b<a);c.strokeStyle=green;c.lineWidth=2.4;c.stroke();let tip=pt(x,y,b,r), dir=b+(b>a?90:-90);path(c,[['moveTo',...tip],['lineTo',...pt(...tip,dir+150,9)],['lineTo',...pt(...tip,dir-150,9)],['closePath']],green,null)}
  function hip(c,t){
    let h=[205,148], a=90-72*t, k=pt(...h,a,100), f=pt(...k,100+2*t,48);
    for(let i=0;i<5;i++){let y=36+i*15;path(c,[['moveTo',151,y],['lineTo',176,y-2],['quadraticCurveTo',183,y+5,176,y+10],['lineTo',151,y+11],['closePath']],bone,line)}
    path(c,[['moveTo',167,102],['bezierCurveTo',142,95,126,118,139,145],['quadraticCurveTo',150,164,177,175],['quadraticCurveTo',196,185,208,168],['quadraticCurveTo',226,153,216,133],['quadraticCurveTo',202,109,167,102],['closePath']],bone,line);
    ellipse(c,205,148,17,17,'#f5f1e8',line);longBone(c,h,k,20);longBone(c,k,f,15);
    let attach=pt(...h,a-13,27), bend=[222+5*t,128-16*t], origin=[175,44];
    stroke(c,[bend,attach],tendon,8);bundle(c,origin,bend,12,5*t);bundle(c,[164,113],bend,12,3*t,'#c56b5d');joint(c,h);joint(c,k);
    arrow(c,...h,74,25,64);callout(c,'腰椎',16,36,[151,42],'left');callout(c,'腸腰筋',414,60,[202,99]);callout(c,'骨盤',16,132,[146,131],'left');callout(c,'大腿骨',414,278,pt(...h,a,76));callout(c,'股関節',16,202,h,'left');
  }
  function quad(c,t){
    const h=[103,144],k=[241,144],a=90-88*t,f=pt(...k,a,116);longBone(c,h,k,29);longBone(c,k,f,19);
    path(c,[['moveTo',68,117],['quadraticCurveTo',45,94,75,72],['quadraticCurveTo',111,71,122,111],['quadraticCurveTo',134,125,107,151],['quadraticCurveTo',84,168,68,117],['closePath']],bone,line);
    const pat=[242+6*t,125-6*t],attach=pt(...k,a-17,24);stroke(c,[pat,attach],tendon,7);
    stroke(c,[[224-12*t,119],pat],tendon,8);bundle(c,[96,102],[225-12*t,119],19,7*t);bundle(c,[122,129],[225-12*t,122],10,3*t,'#ca7768');ellipse(c,...pat,9,8,bone,line);joint(c,k);
    arrow(c,...k,74,15,53);callout(c,'骨盤',16,67,[77,91],'left');callout(c,'大腿四頭筋',414,51,[164,103]);callout(c,'ひざのお皿',414,83,pat);callout(c,'すねの骨',414,287,pt(...k,a,77));callout(c,'ひざ関節',16,210,k,'left');
  }
  function calf(c,t){
    let k=[198,62],a=[198,238],angle=35*t, heel=pt(...a,180+angle,30),toe=pt(...a,angle,83);
    longBone(c,[198,20],k,24);longBone(c,k,a,24);longBone(c,[214,70],[211,225],9);
    path(c,[['moveTo',...heel],['lineTo',...pt(...a,235+angle,18)],['quadraticCurveTo',...pt(...a,325+angle,35),...toe],['quadraticCurveTo',...pt(...toe,angle+90,16),...pt(...a,angle+10,65)],['lineTo',...pt(...heel,angle+90,12)],['closePath']],bone,line);
    let end=[174,166-11*t];stroke(c,[end,heel],tendon,8);bundle(c,[178,51],end,22,7*t);bundle(c,[189,97],[181,174-9*t],12,3*t,'#cd7869');joint(c,k);joint(c,a);
    arrow(c,...a,5,42,52);callout(c,'腓腹筋',16,65,[164,102],'left');callout(c,'ヒラメ筋',16,115,[180,133],'left');callout(c,'アキレス腱',16,221,[(end[0]+heel[0])/2,(end[1]+heel[1])/2],'left');callout(c,'足首関節',414,204,a);callout(c,'かかとの骨',16,292,heel,'left');
  }
  const painters={0:hip,2:quad,13:calf};
  class MuscleMotion extends HTMLElement{
    constructor(){super();this.attachShadow({mode:'open'});this.value=0;this.raf=0;this.playing=false}
    connectedCallback(){
      const id=Number(this.getAttribute('muscle'));const m=models[id];if(!m)return;
      this.shadowRoot.innerHTML='<style>:host{display:block;margin:16px 0}*{box-sizing:border-box}.panel{border:1px solid #d8e1d5;border-radius:14px;padding:12px;background:#f7faf5;color:#263d36}h3{margin:0;font-size:18px}p{font-size:13px;line-height:1.65;margin:7px 0}.top{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}small{font-size:11px;color:#64766a}.stage{background:#fff;border:1px solid #e1e5db;border-radius:10px;overflow:hidden;margin:8px 0}canvas{display:block;width:100%;height:auto}.legend{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;font-size:12px;padding:7px;border-top:1px solid #eee}.legend i{display:inline-block;width:11px;height:11px;border:1px solid #888;border-radius:2px;margin-right:4px;vertical-align:middle}.controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}button{font:inherit;font-weight:700;cursor:pointer;color:#315b4b;background:#fff;border:1px solid #cdd7ca;border-radius:10px;min-height:44px;padding:8px 12px}button.primary{background:#315b4b;color:#fff}button:focus-visible,input:focus-visible{outline:3px solid #dc916e;outline-offset:2px}.scrub{flex:1;min-width:120px}input{accent-color:#315b4b;width:100%;height:36px;margin:0}.range{display:flex;justify-content:space-between;font-size:11px;color:#53665c;gap:10px}.baseball{background:#e8efe5;border-radius:8px;padding:8px 10px}.note{color:#637368;font-size:11px}a{color:#315b4b}</style>'+
        '<section class="panel" aria-label="筋肉の動き"><div class="top"><h3>動きで理解する｜'+m.title+'</h3><small>'+m.view+'</small></div><div class="stage"><canvas width="860" height="620" role="img" aria-label="'+m.desc+'">'+m.desc+'</canvas><div class="legend"><span><i style="background:#b84c47"></i>筋肉</span><span><i style="background:#e5e1d7"></i>骨</span><span><i style="background:#c5b5a0"></i>腱</span></div></div><div class="controls"><button type="button" class="primary">▶ 再生</button><div class="scrub"><input type="range" min="0" max="100" value="0" step="1" aria-label="動作の進み具合"><div class="range"><span>'+m.start+'</span><span>'+m.end+'</span></div></div><button class="reset" type="button" aria-label="最初の姿勢に戻す">戻す</button></div><p>'+m.desc+'</p><p class="baseball"><b>野球とのつながり</b><br>'+m.baseball+'</p><p class="note">動作理解用の独自模式図です。筋肉の形・付着位置・関節の角度は簡略化しており、筋活動量や可動域を測定するものではありません。参考：<a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs" target="_blank" rel="noopener">OpenStax 解剖生理学</a></p></section>';
      const q=x=>this.shadowRoot.querySelector(x);this.canvas=q('canvas');this.range=q('input');this.button=q('.primary');this.paint=painters[id];
      this.range.addEventListener('input',()=>{this.stop();this.value=Number(this.range.value)/100;this.draw()});
      q('.reset').addEventListener('click',()=>{this.stop();this.value=0;this.draw()});
      this.button.addEventListener('click',()=>this.playing?this.stop():this.start());this.draw()
    }
    draw(){if(!this.canvas)return;let c=this.canvas.getContext('2d');if(!c)return;c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,430,310);c.lineJoin='round';c.lineCap='round';this.paint(c,this.value);this.range.value=String(Math.round(this.value*100));this.range.setAttribute('aria-valuetext',this.value<.05?'開始姿勢':this.value>.95?'終了姿勢':Math.round(this.value*100)+'%')}
    start(){this.playing=true;this.button.textContent='Ⅱ 停止';const start=performance.now()-Math.acos(1-2*this.value)*2600/Math.PI;const tick=now=>{if(!this.playing||!this.isConnected)return;this.value=(1-Math.cos((now-start)*Math.PI/2600))/2;this.draw();this.raf=requestAnimationFrame(tick)};this.raf=requestAnimationFrame(tick)}
    stop(){this.playing=false;cancelAnimationFrame(this.raf);if(this.button)this.button.textContent='▶ 再生'}
    disconnectedCallback(){this.stop()}
  }
  customElements.define('muscle-motion',MuscleMotion);
})();