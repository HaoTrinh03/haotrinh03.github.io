/* A rotatable sampling of the Stanford Bunny mesh, rendered locally without a GPU dependency. */
(() => {
const canvas=document.getElementById("scan");
if (!canvas) return;
const ctx=canvas.getContext("2d"), frame=canvas.parentElement;
const vertices=rabbit.positions.map(([x,y,z])=>[x,y-4.81,z]), faces=rabbit.cells;
const normals=vertices.map(()=>[0,0,0]);
const sub=(a,b)=>a.map((n,i)=>n-b[i]), cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const unit=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
let area=0, seed=946351;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const areas=faces.map(([i,j,k])=>{
 const n=cross(sub(vertices[j],vertices[i]),sub(vertices[k],vertices[i]));
 for(const v of [i,j,k]) for(let d=0;d<3;d++) normals[v][d]+=n[d];
 const a=Math.hypot(...n)/2;area+=a;return a
});
const U=normals.map(unit), cloud=[];
faces.forEach(([a,b,c],i)=>{
 const count=Math.floor(areas[i]*83000/area+random());
 for(let j=0;j<count;j++){
    const q=Math.sqrt(random()),r=random(),u=1-q,v=q*(1-r),w=r*q;
    const interp=(arr,d)=>arr[a][d]*u+arr[b][d]*v+arr[c][d]*w;
    const h=interp(vertices,1);
    cloud.push([interp(vertices,0),h,interp(vertices,2),...unit([interp(U,0),interp(U,1),interp(U,2)]),random(),random()]);
 }
});
const haze=Array.from({length:2300},()=>[(random()-.5)*15,(random()-.5)*10.8,(random()-.5)*11,random()]);
let yaw=.18,pitch=.13,wire=false,queued=false;
const palette=(day)=>Array.from({length:80},(_,i)=>{
 const t=i/79, a=day?[31,75,195]:[73,124,255],b=day?[0,121,127]:[53,230,219],c=day?[6,150,110]:[111,255,186];
 const col=t<.5?a.map((x,i)=>x+2*t*(b[i]-x)):b.map((x,i)=>x+(2*t-1)*(c[i]-x));
 return 'rgb('+col.map(Math.round).join(',')+')';
});
const colors=[palette(false),palette(true)];
function draw(){
 queued=false;
 const day=document.documentElement.dataset.theme==='light', pal=colors[+day];
 const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2.25);
 const W=Math.round(rect.width*dpr),H=Math.round(rect.height*dpr);
 if(!W||!H)return;
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 ctx.clearRect(0,0,W,H);
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
 const scale=Math.min(W/11.65,H/11.75);
 const X=W*.503,Y=H*.493;
 ctx.globalCompositeOperation=day?'source-over':'lighter';
 for(const [x,y,z,alpha] of haze){
    const zz=z*cy-x*sy,xx=x*cy+z*sy, yy=y*cx-zz*sx;
    const size=(.28+alpha*1.15)*dpr;ctx.fillStyle=pal[Math.max(0,Math.min(79,Math.round(39+y*7)))];
    ctx.globalAlpha=(.04+.46*alpha**4)*Math.max(0,1-(xx/8)**4)*Math.max(.1,1-(yy/5.55)**4);
    ctx.fillRect(X+xx*scale,Y-yy*scale,size,size)
 }
 if(!wire){
 for(const [x,y,z,nx,ny,nz,p,q] of cloud){
    const vz=nz*cy-nx*sy,nZ=ny*sx+vz*cx;
    if(nZ<-.05&&p>.059)continue;
    const xx=x*cy+z*sy, zz=z*cy-x*sy, yy=y*cx-zz*sx, depth=zz*cx+y*sx;
    const light=Math.max(0,(-.63*(nx*cy+nz*sy)+.66*(ny*cx-vz*sx)+.59*nZ));
    const rim=(1-Math.abs(nZ))**3;
    const intensity=(.24+.87*light+.38*rim)*(.85+.09*depth);
    const psize=(.36+q*.69+.27*light+.17*rim)*Math.max(.76,scale/38);
    const index= Math.max(0,Math.min(79,Math.round((y+4.6)*7+9*light+6*nx+6*p)));
    ctx.fillStyle=pal[index];
    ctx.globalAlpha=Math.min(1,(nZ<-.05?.13:1)*(.17+p*.71)*intensity*(day?1.31:1.09));
    ctx.fillRect(X+xx*scale,Y-yy*scale,psize,psize);
 }
 } else {
  const projected=vertices.map(([x,y,z])=>[X+(x*cy+z*sy)*scale,Y-(y*cx-(z*cy-x*sy)*sx)*scale, (z*cy-x*sy)*cx+y*sx]);
  ctx.lineWidth=dpr*.75;
  for(const [i,j,k] of faces){
    let [a,b,c]=[projected[i],projected[j],projected[k]];
    const facing=(a[0]-b[0])*(c[1]-b[1])-(a[1]-b[1])*(c[0]-b[0])>0;
    ctx.strokeStyle=pal[Math.max(0,Math.min(79,Math.round(40+vertices[i][1]*8)))];
    ctx.globalAlpha=facing?.40+.05*a[2]:.038;
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.stroke();
  }
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function refresh(){if(!queued){queued=true;requestAnimationFrame(draw)}}
let drag=null;
canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch];canvas.classList.add('dragging')};
canvas.onpointermove=e=>{if(drag&&e.isPrimary){yaw=drag[2]+(e.clientX-drag[0])*.011;pitch=Math.min(.95,Math.max(-.95,drag[3]+(e.clientY-drag[1])*.008));refresh()}};
canvas.onlostpointercapture=()=>{drag=null;canvas.classList.remove('dragging')};
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else if(e.key==='ArrowRight')yaw+=.16;else if(e.key==='ArrowLeft')yaw-=.16;else pitch=Math.max(-.95,Math.min(.95,pitch+(e.key==='ArrowUp'?-.13:.13)));refresh()}};
function reset(){yaw=.18;pitch=.13;refresh()}
document.getElementById('reset').onclick=reset;
document.getElementById('mode').onclick=e=>{wire=!wire;let b=e.currentTarget;b.querySelector('span').textContent=wire?'Wireframe':'Point cloud';b.setAttribute("aria-pressed",wire);refresh()};
new ResizeObserver(refresh).observe(frame);window.addEventListener('themechange',refresh);refresh();
})();
