(()=>{
const $=id=>document.getElementById(id);
const A='#116b5e',B='#b36122',C='#95b5ac';
const line=(p,q,c=A)=>'<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+c+'" stroke-width="3"/>';
const dot=(p,r=6,c=A)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>';
const text=(p,t,c=A)=>'<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" font-size="19" fill="'+c+'">'+t+'</text>';
const poly=(pts,c=A)=>'<polygon points="'+pts.join(' ')+'" fill="'+c+'" fill-opacity=".15" stroke="'+c+'" stroke-width="2"/>';
const path=(pts,c=A)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="3"/>';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),round=n=>+n.toFixed(2);
const labs=[
 ['面積比','拖曳底邊上的 D。兩個三角形共用同一條高，面積比怎麼變？','triangle-area',[['BD',1,9,4]],d=>{
 const a=[192,50],b=[60,300],c=[500,300],p=[60+44*d,300];
 return [poly([a,b,p])+poly([a,p,c],B)+line(a,[192,300],C)+text([192,36],'A')+text([60,328],'B')+text([500,328],'C')+text([p[0],330],'D',B)+dot(p,11,B),'△ABD : △ADC = BD : DC = '+d+' : '+(10-d)];
 }],
 ['畢氏定理','改變兩股長度，觀察四個全等直角三角形圍出的正方形。','triangle-metrics',[['股長 a',1,10,3],['股長 b',1,10,4]],(a,b)=>{
 const t=280*a/(a+b),p=[[140+t,40],[420,40+t],[420-t,320],[140,320-t]],corners=[[140,40],[420,40],[420,320],[140,320]];
 return [poly(p,B)+corners.map((q,i)=>poly([q,p[i],p[(i+3)%4]])).join('')+text([280,187],'c² = '+(a*a+b*b),B)+text([140+t/2,30],'a')+text([280+t/2,30],'b'),'扣掉四個三角形，c² = (a + b)² − 4 × ab/2 = '+a+'² + '+b+'² = '+(a*a+b*b)];
 }],
 ['圓周角','固定圓周上的 P，改變弧 AB。比較同弧的圓心角與圓周角。','circle',[['圓心角 °',20,180,110]],n=>{
 const x=n*Math.PI/360,o=[280,180],p=[280,36],a=[280-144*Math.sin(x),180+144*Math.cos(x)],b=[560-a[0],a[1]];
 return [dot(o,145,C)+dot(o,143,'white')+path([a,p,b])+path([a,o,b],B)+dot(o,4,B)+text([280,26],'P')+text([280,166],'O',B)+text([a[0]-14,a[1]+18],'A')+text([b[0]+14,b[1]+18],'B'),'∠APB = '+n/2+'°，∠AOB = '+n+'°。圓周角是同弧圓心角的一半。'];
 }],
 ['二次函數','改變開口方向與頂點位置，觀察拋物線如何移動。','quadratic-functions',[['係數 a',-3,3,1],['水平位移 h',-5,5,1],['垂直位移 k',-4,4,-2]],(a,h,k)=>{
 const pt=(x,y)=>[280+x*25,180-y*25];
 return [line(pt(-11,0),pt(11,0),C)+line(pt(0,-7),pt(0,7),C)+path(seq(441,i=>{let x=i/20-11;return pt(x,a*(x-h)**2+k)}))+dot(pt(h,k),7,B)+text(pt(h,k+.7),'('+h+', '+k+')',B),a?'y = '+a+'(x − ('+h+'))² + ('+k+')，開口向'+(a>0?'上':'下'):'a = 0 時是水平線 y = '+k+'，已經不是二次函數。'];
 }],
 ['空間向量','轉動視角，觀察向量在三個坐標軸上的分量。','vectors',[['x',-4,4,3],['y',-4,4,2],['z',-4,4,3],['視角 °',0,360,35]],(x,y,z,t)=>{
 t*=Math.PI/180;const pt=(a,b,c)=>[280+28*(a*Math.cos(t)-b*Math.sin(t)),180+12*(a*Math.sin(t)+b*Math.cos(t))-22*c],o=pt(0,0,0),p=pt(x,y,z);
 return [[[6,0,0],[0,6,0],[0,0,6]].map((v,i)=>line(o,pt(...v),C)+text(pt(...v),'xyz'[i])).join('')+path([o,pt(x,0,0),pt(x,y,0),p],B)+line(o,p)+dot(p),'v = ('+[x,y,z].join(', ')+')，長度 = √'+(x*x+y*y+z*z)+' ≈ '+round(Math.hypot(x,y,z))];
 }],
 ['機率模擬','按「再投一次」重新模擬一批投擲。次數增加後，正面比例會怎麼變？','bayes',[['投擲次數',10,1000,100,10],['正面機率 %',0,100,50]],(n,p)=>{
 let h=0;const pts=seq(n,i=>{if(Math.random()*100<p)h++;return [60+450*(i+1)/n,300-240*h/(i+1)]});
 return [line([60,60],[60,300],C)+line([60,300],[510,300],C)+line([60,300-p*2.4],[510,300-p*2.4],B)+path(pts)+text([32,65],'1')+text([32,300],'0')+text([280,335],'投擲次數'),'正面 '+h+' 次，占 '+round(100*h/n)+'%。橘線為設定機率，綠線為累計比例。'];
 }],
 ['72 法則','固定年成長率，估算本金翻倍所需時間。','rule-72',[['年成長率 %',1,20,8]],r=>{
 const years=Math.log(2)/Math.log1p(r/100);
 return [line([50,300],[510,300],C)+line([50,100],[510,100],B)+path(seq(111,i=>[50+i*4,300-200*(2**(i/100)-1)]))+dot([450,100],7,B)+text([450,76],'2 倍',B)+text([90,330],'本金')+text([450,330],round(years)+' 年'),'72 ÷ '+r+' ≈ '+round(72/r)+' 年。按年複利模型，log(2) ÷ log(1 + '+r+'%) ≈ '+round(years)+' 年。'];
 }],
 ['硬幣問題','用 3 元和 5 元硬幣湊出指定金額。哪些金額無法湊出？','HSR',[['目標金額',1,40,8]],n=>{
 const ways=m=>seq(Math.floor(m/5)+1,i=>i).filter(i=>(m-5*i)%3===0);
 return [seq(40,i=>{const p=[55+i%10*50,75+Math.floor(i/10)*70];return dot(p,i+1===n?24:19,i+1===n?B:ways(i+1).length?A:'#64748b')+text([p[0],p[1]+6],i+1,'white')}).join(''),(ways(n).map(i=>(n-5*i)/3+' × 3 + '+i+' × 5').join(' 或 ')||'無法湊出')+'。橘色為目前選擇，灰色表示無法湊出。'];
 }],
 ['高鐵座位','假設每排有兩人座與三人座各一組，把同行的人分成兩人或三人一組，能否讓每組都坐滿？','HSR',[['同行人數',1,18,8]],n=>{
 const pairs=n%3===0?0:n%3===1?2:1,triples=(n-2*pairs)/3;
 if(n===1)return [dot([280,160],23,B)+text([280,230],'1 人'),'單人無法剛好坐滿兩人座或三人座。'];
 const rows=Math.max(triples,pairs);
 return [seq(rows,i=>seq(5,j=>dot([140+60*j+(j>1?40:0),52+i*49],17,(j<2?i<pairs:i<triples)?A:'#ccdcd6')).join('')).join(''),n+' 人 = '+pairs+' 組兩人座 + '+triples+' 組三人座。綠色表示入座，假設有足夠空位。'];
 }]
];
const buttons=labs.map(([label],i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{location.hash='demo-'+i};$('choices').append(b);return b});
function show(){
 const i=labs.findIndex((_,j)=>location.hash==='#demo-'+j),n=i<0?0:i;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
 const [title,question,id,fields,compute]=labs[n];
 document.querySelector('#controls h2').textContent=title;$('ask').textContent=question;
 $('related').href=n<6?'resources.html#material-'+id:'science.html#read-'+id;
 $('sliders').replaceChildren();
 const inputs=fields.map(([name,min,max,value,step=1])=>{
 const l=document.createElement('label');l.innerHTML=name+' <b></b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';$('sliders').append(l);
 const slider=l.querySelector('input');slider.oninput=draw;return slider;
 });
 function draw(){
 const [img,result]=compute(...inputs.map(x=>{x.previousElementSibling.textContent=x.value;return +x.value}));
 $('plot').innerHTML='<svg viewBox="0 0 560 360" role="img" aria-label="'+title+'">'+img+'</svg>';
 $('result').textContent=result;
 }
 const plot=$('plot');plot.style.touchAction=n===0?'none':'auto';
 plot.onpointerdown=e=>{if(!n){plot.setPointerCapture(e.pointerId);drag(e)}};
 function drag(e){const box=plot.firstChild.getBoundingClientRect();inputs[0].value=Math.round(((e.clientX-box.left)*560/box.width-60)/44);draw()}
 plot.onpointermove=e=>{if(!n&&plot.hasPointerCapture(e.pointerId))drag(e)};
 $('resetLab').textContent=n===5?'再投一次':'重設';$('resetLab').onclick=n===5?draw:show;draw();
}
addEventListener('hashchange',show);show();
})();