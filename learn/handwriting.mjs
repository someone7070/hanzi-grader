export function strokeTemplate(data){
 if(!data||!Array.isArray(data.medians)||!data.medians.length)throw Error('Missing stroke data');
 return data.medians.map(s=>s.map(([x,y])=>[x/1024,(900-y)/1024]));
}
export function evaluateDrawing(data,strokes){
 const target=strokeTemplate(data);
 if(!Array.isArray(strokes)||strokes.length>100||strokes.some(s=>!Array.isArray(s)||!s.length||s.length>10000||s.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>1))))throw Error('Invalid normalized strokes');
 function sample(s){const d=[0];for(let i=1;i<s.length;i++)d.push(d[i-1]+Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]));return Array.from({length:24},(_,i)=>{const t=d.at(-1)*i/23;let j=1;while(j<d.length-1&&d[j]<t)j++;if(!d[j]||d[j]===d[j-1])return s[Math.min(j,s.length-1)];const a=(t-d[j-1])/(d[j]-d[j-1]);return s[j-1].map((v,k)=>v+a*(s[j][k]-v))})}
 const errors=target.map((s,i)=>{if(!strokes[i])return null;const a=sample(s),b=sample(strokes[i]);return a.reduce((sum,p,j)=>sum+Math.hypot(p[0]-b[j][0],p[1]-b[j][1]),0)/24});
 return {expected:target.length,actual:strokes.length,strokeErrors:errors,passed:target.length===strokes.length&&errors.every(e=>e!==null&&e<0.12),approximate:true};
}
