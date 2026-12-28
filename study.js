(()=>{
const $=id=>document.getElementById(id);
let state=window.studyState={recent:[],saved:[],pages:{},theme:'auto'};
try{Object.assign(state,JSON.parse(localStorage.getItem('mathStudy')))}catch{}
function persist(){try{localStorage.setItem('mathStudy',JSON.stringify(state))}catch{if($('notice'))$('notice').textContent='瀏覽器未允許儲存，紀錄僅保留到本頁關閉。'}}
window.clearHistory=()=>{
 state.recent=[];state.pages={};persist();window.refreshLibrary?.();
};
const dark=matchMedia('(prefers-color-scheme: dark)');
function theme(){
 document.documentElement.classList.toggle('night',state.theme==='dark'||state.theme==='auto'&&dark.matches);
 if($('theme')){
 const label={auto:'跟隨系統',dark:'深色',light:'淺色'}[state.theme];
 $('theme').textContent={auto:'◐',dark:'☾',light:'☀'}[state.theme];
 $('theme').title='目前'+label+'，切換顯示模式';
 $('theme').setAttribute('aria-label',$('theme').title);
 }
}
theme();dark.addEventListener('change',theme);
document.addEventListener('DOMContentLoaded',()=>{
 theme();
 if($('theme'))$('theme').onclick=()=>{state.theme={auto:'dark',dark:'light',light:'auto'}[state.theme];persist();theme()};
 if(document.querySelector('.page-career')){
 const bar=document.createElement('progress');bar.id='reading';bar.setAttribute('aria-label','閱讀進度');document.body.append(bar);
 const update=()=>bar.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
 addEventListener('scroll',update,{passive:true});update();
 }
 const books=window.siteContent?.materials||[],articles=window.siteContent?.articles||[];
 const find=id=>books.find(x=>x.id===id);
 if($('map')){
 const paths=[
 ['幾何','從直角三角形出發，先學會比較面積，再用相似與圓周角解題。','triangle-metrics triangle-area congruence circle coordinate-geometry review-8'],
 ['代數與函數','先熟悉多項式運算，從因式分解進入方程式，再畫出函數圖形。','polynomial-quiz factoring-review quadratic-equations roots-quiz quadratic-functions exponents'],
 ['數論與機率','從質因數分解與因數個數練習分類計數，再用條件機率更新判斷。','primes divisors-quiz counting counting-quiz bayes'],
 ['空間與向量','先辨認空間裡的直線和平面，再用坐標與向量求角度和距離。','space coordinate-geometry vectors'],
 ['科學班複習','依序計時練習。第五與第六次同題，第四次只收錄第一部分。','review-1 cosine-review review-3 review-4 review-5 review-7 review-8']];
 $('routes').innerHTML='<div class="shelf">'+paths.map(([title],i)=>'<button data-path="'+i+'">'+title+'</button>').join('')+'</div><p></p><ol></ol><a href="lab.html">前往數學實驗室 ↗</a>';
 const tabs=[...document.querySelectorAll('[data-path]')];
 tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
 $('routes').querySelector('p').textContent=paths[i][1];
 $('routes').querySelector('ol').replaceChildren(...paths[i][2].split(' ').map(find).filter(Boolean).map(m=>{
 const li=document.createElement('li'),btn=document.createElement('button');btn.dataset.book=m.id;btn.textContent=m.title+' · '+m.pages+' 頁';li.append(btn);return li;
 }));
 });tabs[0].click();
 function focusMap(){if(location.hash==='#map'){$('map').open=true;$('map').scrollIntoView()}}
 focusMap();addEventListener('hashchange',focusMap);
 $('pack').onclick=async()=>{
 const list=window.visibleBooks.slice();if(!list.length)return $('notice').textContent='請先選擇教材。';
 $('pack').disabled=true;
 try{const {bundle}=await import('./pack.js');await bundle(list,t=>$('notice').textContent=t)}
 catch{$('notice').textContent='無法打包，請檢查連線或逐份下載。'}finally{$('pack').disabled=false}
 };
 }
 if(!$('map')&&!$('scienceArticleList'))return;
 const d=document.createElement('dialog');d.id='reader';d.setAttribute('aria-labelledby','bookName');
 d.innerHTML='<div class="booktop"><strong id="bookName"></strong><a id="original" target="_blank" rel="noopener">原檔 ↗</a><button id="closeBook">關閉</button></div><div id="paper"><canvas></canvas></div><div class="pager"><button id="prev" aria-label="上一頁">‹</button><input id="pageNum" aria-label="頁碼" type="number" min="1"><span id="total"></span><button id="next" aria-label="下一頁">›</button><button id="minus" aria-label="縮小">−</button><button id="plus" aria-label="放大">＋</button><button id="full">全螢幕</button></div><div id="also"></div>';
 document.body.append(d);
 let doc,item,key,page,zoom,serial=0,job,trigger;
 const canvas=d.querySelector('canvas'),paper=$('paper');
 function fail(){ $('total').textContent='請開啟原檔'; }
 async function draw(n){
 if(!doc)return;
 const id=++serial;job?.cancel();
 page=Math.min(doc.numPages,Math.max(1,Math.round(n)||1));$('pageNum').value=page;
 $('prev').disabled=page===1;$('next').disabled=page===doc.numPages;
 try{
 const pg=await doc.getPage(page);if(id!==serial)return;
 const w=Math.min(900,paper.clientWidth-28)*zoom;
 const vp=pg.getViewport({scale:Math.min(2400,w*Math.min(2,devicePixelRatio))/pg.getViewport({scale:1}).width});
 canvas.width=vp.width;canvas.height=vp.height;canvas.style.width=w+'px';
 paper.scrollTo(0,0);job=pg.render({canvasContext:canvas.getContext('2d'),viewport:vp});await job.promise;
 if(id!==serial)return;
 state.pages[key]=page;
 if(find(item.id))state.recent=[item.id,...state.recent.filter(x=>x!==item.id)].slice(0,20);
 persist();
 }catch(e){if(id===serial)fail()}
 }
 async function open(m,b){
 if(!m)return;
 if(!d.open){trigger=b;d.showModal()}
 const id=++serial;job?.cancel();doc?.destroy();doc=null;canvas.width=1;canvas.height=1;
 item=m;key=m.pdf+'@'+m.date;zoom=1;$('bookName').textContent=m.title;$('original').href=m.pdf;$('total').textContent='讀取中';$('pageNum').value='';
 const others=find(m.id)?books.filter(x=>x.topic===m.topic).sort((a,b)=>Number(b.level===m.level)-Number(a.level===m.level)):articles;
 $('also').replaceChildren(...others.filter(x=>x.id!==m.id).slice(0,2).map(x=>{
 const button=document.createElement('button');button.textContent='延伸 · '+x.title;button.onclick=()=>open(x,trigger);return button;
 }));
 try{
 const lib=await import('./pdfjs/pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc=new URL('pdfjs/pdf.worker.min.mjs',document.baseURI).href;
 const loaded=await lib.getDocument({url:m.pdf,isEvalSupported:false}).promise;
 if(id!==serial){loaded.destroy();return}
 doc=loaded;$('total').textContent='/ '+doc.numPages;$('pageNum').max=doc.numPages;draw(state.pages[key]||1);
 }catch{if(id===serial)fail()}
 }
 $('prev').onclick=()=>draw(page-1);$('next').onclick=()=>draw(page+1);
 $('pageNum').onchange=e=>draw(+e.target.value);
 $('plus').onclick=()=>{zoom=Math.min(3,zoom+.25);draw(page)};
 $('minus').onclick=()=>{zoom=Math.max(.5,zoom-.25);draw(page)};
 $('full').onclick=()=>{d.classList.toggle('wide');$('full').textContent=d.classList.contains('wide')?'還原':'全螢幕';draw(page)};
 $('closeBook').onclick=()=>d.close();
 d.onclose=()=>{serial++;job?.cancel();doc?.destroy();doc=null;window.refreshLibrary?.();if(trigger?.isConnected)trigger.focus({preventScroll:true});else document.querySelector('#resourceGrid [data-book="'+trigger?.dataset.book+'"]')?.focus({preventScroll:true})};
 d.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowLeft')draw(page-1);if(e.key==='ArrowRight')draw(page+1)};
 let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(d.open)draw(page)},180)});
 document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 const {save,book,article,cite}=b.dataset;
 if(save){
 state.saved=state.saved.includes(save)?state.saved.filter(x=>x!==save):[...state.saved,save];persist();window.refreshLibrary();
 document.querySelector('[data-save="'+save+'"]')?.focus({preventScroll:true});
 }
 if(book||article)open(book?find(book):articles.find(x=>x.id===article),b);
 if(cite){
 const x=articles.find(x=>x.id===cite),line='李明諭（'+x.date+'）。〈'+x.title+'〉。'+new URL(x.page||x.pdf,location.href);
 try{await navigator.clipboard.writeText(line);b.textContent='已複製';setTimeout(()=>b.textContent='複製引用',1800)}catch{prompt('複製引用文字',line)}
 }
 });
});
})();