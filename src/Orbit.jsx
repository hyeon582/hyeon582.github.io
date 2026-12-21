import { For, createSignal, onCleanup, onMount } from 'solid-js';

const names = ['Knot', 'Sphere', 'Wave'];
const {sin, cos, PI} = Math;
const paths = 88, steps = 240;

// Sample each shape on the same grid so a transition keeps individual strands intact.
function shape(mode) {
  const data = [];
  for (let i=0; i<paths; i++) {
    const u = i/paths * 2*PI;
    for (let j=0; j<=steps; j++) {
      const t = j/steps * 2*PI;
      const twist = u + t*3;
      const radius = .51 + .2*cos(3*t) + .18*cos(twist);
      if (mode===0) data.push(radius*cos(2*t), radius*sin(2*t), .32*sin(3*t)+.18*sin(twist));
      if (mode===1) data.push(.76*cos(t)*cos(u), .76*sin(t), .76*cos(t)*sin(u));
      if (mode===2) data.push(1.7*j/steps-.85, .28*sin(2*t+u*.65)+.12*cos(u), i/paths- .5);
    }
  }
  return new Float32Array(data);
}

function webgl(T, canvas, coords, colors) {
  const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true});
  const camera = new T.OrthographicCamera(-1,1,1,-1,.1,10);
  camera.position.z = 4;
  const scene = new T.Scene();
  const geometry = new T.BufferGeometry();
  const positions = new T.BufferAttribute(coords,3);
  geometry.setAttribute('position',positions);
  const indices = [], rgb = [];
  for(let i=0;i<paths;i++){
    const color = new T.Color(colors[i]);
    for(let j=0;j<=steps;j++){
      const k = i*(steps+1)+j;
      if(j<steps) indices.push(k,k+1);
      rgb.push(color.r,color.g,color.b);
    }
  }
  geometry.setIndex(indices);
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  const material = new T.LineBasicMaterial({vertexColors:true, transparent:true, opacity:.52,
    blending:T.AdditiveBlending, depthWrite:false});
  const mesh = new T.LineSegments(geometry,material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return {
    draw(size,x,y) {
      if(canvas.width!==size) renderer.setSize(size,size,false);
      positions.needsUpdate = true;
      mesh.rotation.set(x,y,0,'XYZ');
      renderer.render(scene,camera);
    },
    dispose(){geometry.dispose();material.dispose();renderer.dispose();}
  };
}

export default function Orbit(props) {
  const [mode, setMode] = createSignal(0);
  let host, flat, layer, drag, yaw=0, pitch=.32, dirty=true;
  onMount(()=>{
    const forms = names.map((_,i)=>shape(i));
    const coords = forms[0].slice();
    const colors = Array.from({length:paths},(_,i)=>i<18?'#ff9945':i<42?'#35ffc7':'#35cbff');
    const ctx = flat.getContext('2d');
    let gpu, frame, dead=false, visible=true, last=0, time=0, current=0, moving=0;
    const observer = new IntersectionObserver(([entry])=>visible=entry.isIntersecting);
    observer.observe(host);
    const resize = new ResizeObserver(()=>dirty=true);
    resize.observe(host);
    import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js').then(T=>{
      if(dead) return;
      gpu=webgl(T,layer,coords,colors);
      dirty=true;
    }).catch(()=>{ /* Keep the canvas projection when WebGL or the CDN is unavailable. */ });
    layer.onwebglcontextlost = ()=>{gpu?.dispose();gpu=null;flat.hidden=false;dirty=true;};

    function draw(now){
      frame=requestAnimationFrame(draw);
      if(current!==mode()){current=mode();moving=1;dirty=true;}
      if(!visible || (!dirty && (props.paused() || now-last< (gpu?16:32)))) return;
      const delta=Math.min(50,now-last);
      last=now;
      dirty=false;
      if(!props.paused() && !drag) time+=delta*.00025;
      if(moving){
        const target=forms[current];
        const factor=props.paused() || moving<.002 ? 1 : 1-Math.exp(-delta/160);
        for(let k=0;k<coords.length;k++) coords[k]+=(target[k]-coords[k])*factor;
        moving*=1-factor;
      }
      const x=pitch+.22*sin(time), y=yaw+.55*sin(time*.8);
      const size=Math.min(1450,Math.round(host.clientWidth*Math.min(devicePixelRatio,2)));
      if(gpu){
        gpu.draw(size,x,y);
        flat.hidden=true;
        return;
      }
      if(flat.width!==size) flat.width=flat.height=size;
      const r=size/2;
      ctx.clearRect(0,0,size,size);
      ctx.globalCompositeOperation='lighter';
      ctx.lineWidth=size/900;
      ctx.globalAlpha=.53;
      for(let i=0,k=0;i<paths;i++){
        ctx.beginPath();
        ctx.strokeStyle=colors[i];
        for(let j=0;j<=steps;j++){
          const a=coords[k++],b=coords[k++],c=coords[k++];
          ctx.lineTo(r*(1+a*cos(y)+c*sin(y)),r*(1-b*cos(x)+(c*cos(y)-a*sin(y))*sin(x)));
        }
        ctx.stroke();
      }
    }
    frame=requestAnimationFrame(draw);
    onCleanup(()=>{dead=true;cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();gpu?.dispose();});
  });
  return <div class="art">
    <div class="orb" ref={host} aria-hidden="true"
      onPointerDown={e=>{host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];}}
      onLostPointerCapture={()=>drag=null}
      onPointerMove={e=>{
        if(!drag)return;
        yaw+=(e.clientX-drag[0])*.009;
        pitch+=(e.clientY-drag[1])*.009;
        drag=[e.clientX,e.clientY];dirty=true;
      }}>
      <canvas ref={flat}/><canvas ref={layer}/>
    </div>
    <div class="switch" role="group" aria-label="3D 모양 선택">
      <For each={names}>{(name,i)=><button aria-pressed={mode()===i()} onClick={()=>{
        yaw=0;pitch=.32;dirty=true;setMode(i());
      }}>{name}</button>}</For>
    </div>
  </div>;
}
