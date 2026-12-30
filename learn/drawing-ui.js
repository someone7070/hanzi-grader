function drawingUI(card,c){
 const root=document.createElement('div');card.append(root);
 let strokes=[],active=null,trace=true,data=null,animation=0;
 const controls=document.createElement('div');root.append(controls);
 const btn=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;controls.append(b);return b};
 const canvas=document.createElement('canvas');canvas.width=canvas.height=600;canvas.style.cssText='width:100%;max-width:340px;aspect-ratio:1;touch-action:none;border:1px solid #aaa;background:white;display:block;margin:12px auto';root.append(canvas);
 const status=document.createElement('p');root.append(status);
 const ctx=canvas.getContext('2d');
 function line(s,color,width){if(!s.length)return;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(s[0][0]*600,s[0][1]*600);for(const p of s)ctx.lineTo(p[0]*600,p[1]*600);ctx.stroke();if(s.length===1){ctx.beginPath();ctx.arc(s[0][0]*600,s[0][1]*600,width/2,0,Math.PI*2);ctx.fill()}}
 function paint(){ctx.clearRect(0,0,600,600);for(const s of [[[0,.5],[1,.5]],[[.5,0],[.5,1]],[[0,0],[1,1]],[[0,1],[1,0]]])line(s,'#ddd',2);if(data&&trace){ctx.save();ctx.scale(600/1024,-600/1024);ctx.translate(0,-900);ctx.fillStyle='#ddd';for(const p of data.strokes)ctx.fill(new Path2D(p));ctx.restore()}for(const s of strokes)line(s,'#222',12)}
 const toggle=btn('Recall mode',()=>{animation++;active=null;trace=!trace;toggle.textContent=trace?'Recall mode':'Tracing mode';strokes=[];paint();status.textContent=''});
 btn('Undo',()=>{animation++;active=null;strokes.pop();paint()});btn('Clear',()=>{animation++;active=null;strokes=[];paint();status.textContent=''});
 btn('Check',()=>{if(!data)return;const r=evaluateDrawing(data,strokes);status.textContent=(r.passed?'Good match!':'Keep practicing.')+' '+r.actual+'/'+r.expected+' strokes. Approximate shape and order check.'});
 btn('Demonstrate',async()=>{if(!data)return;const token=++animation;active=null;strokes=[];paint();for(const s of strokeTemplate(data)){if(token!==animation||!root.isConnected)return;for(let i=1;i<=s.length;i++){if(token!==animation||!root.isConnected)return;line(s.slice(0,i),'#245c37',12);await new Promise(r=>setTimeout(r,90))}await new Promise(r=>setTimeout(r,200))}});
 function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]}
 canvas.onpointerdown=e=>{if(active!==null)return;animation++;active=e.pointerId;canvas.setPointerCapture(active);strokes.push([point(e)]);paint()};
 canvas.onpointermove=e=>{if(e.pointerId!==active)return;strokes.at(-1).push(point(e));paint()};
 canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===active)active=null};
 paint();status.textContent='Loading stroke data…';fetch('./strokes/'+encodeURIComponent(c.hanzi)+'.json').then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()}).then(d=>{data=d;paint();status.textContent='Draw the character stroke by stroke.'}).catch(()=>status.textContent='Stroke reference unavailable. Free drawing still works.');
}
