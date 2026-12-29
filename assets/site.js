// تشغيل الفيديو
const $=i=>document.getElementById(i),film=$('film'),play=$('play');
film.controls=false;
play.onclick=()=>{film.controls=true;play.hidden=true;play.style.display='none';film.play()};
film.onended=()=>{play.style.display='';play.hidden=false;film.controls=false};

// من وين جاب الجملة
const why=$('why'),marks=[...document.querySelectorAll('.letter button')];
const pick=b=>{marks.forEach(m=>m.setAttribute('aria-pressed',m===b));why.textContent=b.dataset.w};
marks.forEach(b=>b.onclick=()=>pick(b));pick(marks[0]);

// الخيوط: كل خيط شركة، والذهبي شركة خرجت من الطريق
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function fit(c){const r=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);x.lineCap='round';return[x,w,h]}
function wire(t){
  const c=$('wire'),[x]=fit(c),o=c.getBoundingClientRect(),P=[...document.querySelectorAll('.flow li')].map(li=>{const b=li.querySelector('i').getBoundingClientRect();return{x:b.left+b.width/2-o.left,y:b.top+b.height/2-o.top,n:+li.dataset.n}});
  const tall=Math.abs(P[1].x-P[0].x)<5;
  for(let i=0;i<4;i++){const A=P[i],B=P[i+1];
    for(let j=0;j<A.n;j++){const out=j>=B.n,k=out?j-B.n:j,m=out?A.n-B.n:B.n,s=calm.matches?0:Math.sin(t/1500+j*.9+i)*4,off=(k-(m-1)/2)*Math.min(12,60/m)+s;let p;
      if(out)p=tall?[A.x,A.y,A.x,A.y+40,A.x-30-k*22,A.y+30,A.x-60-k*24+s,A.y+62+(k%3)*7]:[A.x,A.y,A.x-60-k*7,A.y+10,A.x-70-k*9+s,A.y+40,A.x-66-k*11+s,A.y+92+(k%4)*11];
      else p=tall?[A.x,A.y,A.x+off,A.y+(B.y-A.y)*.4,B.x+off,A.y+(B.y-A.y)*.6,B.x,B.y]:[A.x,A.y,A.x+(B.x-A.x)*.4,A.y+off*1.7,A.x+(B.x-A.x)*.6,B.y+off*1.7,B.x,B.y];
      if(out){const g=x.createLinearGradient(p[0],p[1],p[6],p[7]);g.addColorStop(0,'#f0c987');g.addColorStop(1,'#f0c98700');x.strokeStyle=g}else x.strokeStyle='#86ccd7b0';
      x.lineWidth=1.8;x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.stroke()}}
}
// خلفية البداية
function sky(t){
  const[x,w,h]=fit($('sky')),n=w<700?14:26,z=calm.matches?0:t/2600;
  for(let i=0;i<n;i++){const u=i/(n-1),gold=i%9===4,a=h*(.04+u*.95),b=h*(.42+u*.2),s=Math.sin(z+i*.7)*14;
    const g=x.createLinearGradient(w,0,0,0);g.addColorStop(0,gold?'#f0c98722':'#86ccd712');g.addColorStop(1,gold?'#f0c98788':'#86ccd74d');x.strokeStyle=g;x.lineWidth=1.3;
    x.beginPath();x.moveTo(w+10,a);x.bezierCurveTo(w*.7,a+s,w*.5,b+s,-10,b+(u-.5)*60);x.stroke()}
}
const seen=new Map([[$('sky'),sky],[$('wire'),wire]]),on=new Set();
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target))).observe($('sky'));
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target))).observe($('wire'));
const all=()=>seen.forEach(f=>f(0));all();addEventListener('resize',all);document.fonts?.ready.then(all);
if(!calm.matches)requestAnimationFrame(function loop(t){on.forEach(c=>seen.get(c)(t));requestAnimationFrame(loop)});
