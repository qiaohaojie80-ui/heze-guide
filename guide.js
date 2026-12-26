'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const art={
 map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2Zm6-2v15m6-12v15',
 route:'M7 5h9a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h9M7 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm14 14a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 food:'M3 3v5a4 4 0 0 0 8 0V3M7 3v18M20 3c-4 1-5 6-5 11h5m0-11v18',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
 qr:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h3v3h4m-7 2v2m6-1h1v1m0-7h-.1M6.5 6.5h.1m10.9 0h.1m-11 11h.1',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 list:'M4 5h.2M9 5h12M4 12h.2M9 12h12M4 19h.2M9 19h12',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M5 19L19 5',
 reset:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 1v4m0 14v4M1 12h4m14 0h4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 expand:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
 hand:'M8 14V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v6a7 7 0 0 1-7 7h-1.3c-3 0-4.1-.7-5.7-2.9L3 13.6C2 12 4 10.4 5.3 11.5L8 14Z',
 nav:'M21 3 3 11l7 2.3L13 21Z',copy:'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm7-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 1 2',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',tip:'M9 17h6c0-3 4-4 4-9A7 7 0 0 0 5 8c0 5 4 6 4 9Zm1 4h4',
 location:'M12 2a10 10 0 1 0 .001 20A10 10 0 0 0 12 2ZM8 16l2-6 6-2-2 6Z',
 book:'M5 4a2 2 0 0 1 2-2h12v19H7a2 2 0 0 1-2-2Zm0 15a2 2 0 0 1 2-2h12M9 7h6M9 11h4',
 truck:'M4 10l2-5h12l2 5M4 10h16a2 2 0 0 1 2 2v5H2v-5a2 2 0 0 1 2-2ZM5 17v2m14-2v2M6 13.5h1m10 0h1'
};
const icon=(name,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${art[name]}"/></svg>`;
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const escapeHtml=s=>String(s).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const points=sights.map(([id,name,tag,intro,hint,mark,area],idx)=>({...geo[id],id,name,tag,intro,hint,mark,area,photo:true,no:idx<6?'0'+(idx+1):''})).concat(useful.map(([id,name,tag,mark,area])=>({...geo[id],id,name,tag,mark,area})));
const byId=Object.fromEntries(points.map(p=>[p.id,p]));
const imageOf=(p,lazy=true)=>`<img ${lazy?'loading="lazy" ':''}src="img/${p.id}.jpg" alt="${escapeHtml(geo[p.id].alt||p.name)}">`;
const smallPin=icon('pin',15);
const nameAndTag=p=>`<span class="placeText"><b>${p.name}</b><small>${smallPin}${p.district} <em></em> ${p.tag}</small></span>`;
const listItem=p=>`<button class="placeRow" data-place="${p.id}">${p.photo?imageOf(p):`<span class="emptyIcon">${icon('pin')}</span>`}${nameAndTag(p)}</button>`;
$('#recs').innerHTML=points.filter(p=>p.no).map(p=>`<article class="rec">
<button data-place="${p.id}" class="recLink"><span class="recImg">${imageOf(p,false)}<span class="index">${p.no}</span></span>${nameAndTag(p)}</button>
<button data-navigate="${p.id}" class="miniNav" aria-label="导航到${p.name}">${icon('nav',20)}<span>导航</span></button>
</article>`).join('')+`<button class="allSpots" data-action="catalog">${icon('list',19)} 全部 15 个景点及出行地点</button>`;
const viewport=$('#viewport'), mapCanvas=$('#canvas'), modal=$('#modal'), inside=$('#inside');
const ww=2481,hh=1684;
function hit(p,rect,mode,content=''){
 const [x,y,w,h]=rect,btn=document.createElement('button');
 btn.className=mode;btn.dataset.place=p.id;btn.setAttribute('aria-label',p.name);btn.title=p.name;
 btn.innerHTML=content;btn.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;`;
 if(mode==='region'){btn.tabIndex=-1;btn.setAttribute('aria-hidden','true')}
 mapCanvas.append(btn);
}
for(const p of points){
 if(p.area)hit(p,p.area,'region');
 if(p.mark){
  const [x,y,w,h]=p.mark;
  hit(p,[x-w/2,y-h/2,w,h],'point '+(p.no?'hot':p.photo?'minor':'utility'),p.no?`<span class="mapName"><strong>${p.no}</strong>${p.name}</span>`:'');
 }
}
for(const [idx,y,h] of [[0,720,106],[1,831,104],[2,947,82],[3,1037,87],[4,1131,84],[5,1222,103]])hit(points[idx],[53,y,402,h],'region');
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
let scale=1,ox=0,oy=0,vw=0,vh=0,minS=.1,mode='home',hintTimer;
const small=()=>matchMedia('(max-width: 800px)').matches;
function paint(){
 const w=ww*scale,h=hh*scale;
 ox=w<=vw?(vw-w)/2:clamp(ox,vw-w,0);
 oy=h<=vh?(vh-h)/2:clamp(oy,vh-h,0);
 mapCanvas.style.transform=`translate3d(${ox}px,${oy}px,0) scale(${scale})`;
 mapCanvas.style.setProperty('--adjust',clamp(0.56/scale,1,1.40));
 mapCanvas.classList.toggle('native',scale<.34);
 mapCanvas.classList.toggle('tight',scale<.55);
 $('#app').classList.toggle('isOverview',mode==='overview');
 $('.overview span').textContent=mode==='overview'?'返回地图':'查看全图';
 $('[data-action=minus]').disabled=scale<=minS+.0001;
 $('[data-action=plus]').disabled=scale>=2;
}
function sizeMap(reset=false){
 const w=viewport.clientWidth,h=viewport.clientHeight;
 if(!w||!h)return;
 const cx=(vw/2-ox)/scale,cy=(vh/2-oy)/scale;
 vw=w;vh=h;minS=Math.min(vw/ww,vh/hh);
 if(reset||mode==='home'){
   mode='home';
   scale=small()?Math.min(.85,Math.max(.388,Math.min(vw/820,Math.max(vw/880,vh/1120)))):Math.max(vw/2090,vh/1684,.425);
   ox=vw/2-(small()?1044:1455)*scale;
   oy=small()?0:0;
 }else if(mode==='overview'){scale=minS}
 else {scale=clamp(scale,minS,2);ox=vw/2-cx*scale;oy=vh/2-cy*scale}
 paint()
}
function dismissHint(){clearTimeout(hintTimer);$('#mapHint').classList.add('dismissed')}
function zoomTo(s,x=vw/2,y=vh/2,dX=0,dY=0){
 dismissHint();const prev=scale;scale=clamp(s,minS,2);
 ox=x-(x-ox-dX)*scale/prev;oy=y-(y-oy-dY)*scale/prev;
 mode=scale===minS?'overview':'free';paint()
}
function focusMap(id){
 const p=byId[id];if(!p.mark)return;
 closeAll();page('map');sizeMap();mode='free';
 scale=Math.min(1.3,Math.max(.82,vw/1300,vh/950));
 ox=vw/2-p.mark[0]*scale;oy=vh*.58-p.mark[1]*scale;paint();dismissHint();
 const tag=mapCanvas.querySelector('.point[data-place="'+id+'"]');
 tag.classList.add('focus');setTimeout(()=>tag.classList.remove('focus'),2200);
}
const fingers=new Map();let down,moved=false,lastTap=0, lastMapTap;
document.addEventListener("click",e=>{if(lastMapTap&&e.detail&&Date.now()-lastMapTap.t<500&&Math.hypot(e.clientX-lastMapTap.x,e.clientY-lastMapTap.y)<20){e.preventDefault();e.stopImmediatePropagation();lastMapTap=null}},true);
function mid(){
 const [a,b]=[...fingers.values()];if(!b)return {...a,d:0};
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
}
viewport.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 if(!fingers.size){down={x:e.clientX,y:e.clientY,id:e.target.closest('[data-place]')?.dataset.place};moved=false}
 else moved=true;
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});viewport.setPointerCapture(e.pointerId);
 viewport.classList.add('grabbing');
});
viewport.addEventListener('pointermove',e=>{
 if(!fingers.has(e.pointerId))return;
 if(!moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6)return;
 moved=true;const a=mid();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=mid(),r=viewport.getBoundingClientRect();
 zoomTo(a.d&&b.d?scale*b.d/a.d:scale,b.x-r.left,b.y-r.top,b.x-a.x,b.y-a.y)
});
function endPointer(e){
 if(!fingers.has(e.pointerId))return;
 fingers.delete(e.pointerId);if(fingers.size)return;
 viewport.classList.remove('grabbing');
 if(!moved&&e.type==='pointerup'){
  if(down.id){lastMapTap={t:Date.now(),x:e.clientX,y:e.clientY};dismissHint();openPlace(down.id)}
  else if(Date.now()-lastTap<325){const r=viewport.getBoundingClientRect();zoomTo(scale*1.6,e.clientX-r.left,e.clientY-r.top)}
  lastTap=Date.now()
 }
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,endPointer);
viewport.addEventListener('wheel',e=>{e.preventDefault();const r=viewport.getBoundingClientRect();zoomTo(scale*Math.exp(-e.deltaY*.0018),e.clientX-r.left,e.clientY-r.top)},{passive:false});
viewport.addEventListener('keydown',e=>{
 if(e.key==='+'||e.key==='=')zoomTo(scale*1.35);
 else if(e.key==='-')zoomTo(scale/1.35);
 else if(e.key.startsWith('Arrow')){
  e.preventDefault();mode='free';ox+=e.key==='ArrowLeft'?60:e.key==='ArrowRight'?-60:0;oy+=e.key==='ArrowUp'?60:e.key==='ArrowDown'?-60:0;paint()
 }
});
new ResizeObserver(()=>sizeMap()).observe(viewport);sizeMap(true);
hintTimer=setTimeout(dismissHint,5600);
const rootURL=new URL('./',location.href).href;
const closeButton=`<button class="close" data-action="close" aria-label="关闭">${icon('close',20)}</button>`;
const enc=encodeURIComponent;
let viewStack=[],timer;const toastEl=$('#toast');
function show(html,kind){
 if(modal.open){const node=inside.firstElementChild;viewStack.push([node,modal.className,node.querySelector('.scroll')?.scrollTop||0]);node.remove()}
 modal.className=kind;inside.innerHTML=`<div class="frame">${html}${closeButton}</div>`;
 if(!modal.open)modal.showModal();
 inside.querySelector('.close').focus({preventScroll:true});
}
function back(){
 if(!viewStack.length){closeAll();return}
 const [node,kind,scroll]=viewStack.pop();modal.className=kind;inside.replaceChildren(node);
 const sc=node.querySelector('.scroll');if(sc)sc.scrollTop=scroll;
 node.querySelector('.close').focus({preventScroll:true});
}
function closeAll(){viewStack=[];if(modal.open)modal.close();inside.replaceChildren()}
modal.addEventListener('cancel',e=>{e.preventDefault();back()});
modal.addEventListener('click',e=>{if(e.target===modal)back()});
function snack(msg){
 const el=toastEl;if(modal.open)inside.append(el);else document.body.append(el);el.textContent=msg;
 clearTimeout(timer);el.classList.add('visible');timer=setTimeout(()=>{document.body.append(el);el.classList.remove('visible')},2100)
}
async function copy(text,label){
 try{await navigator.clipboard.writeText(text);snack(label+'已复制')}
 catch{
 const t=document.createElement('textarea');t.value=text;t.style='position:fixed;top:-200px;';(modal.open?inside:document.body).append(t);
 t.select();const ok=document.execCommand('copy');t.remove();
 if(ok)snack(label+'已复制');else window.prompt('长按复制'+label,text)
 }
}
function showCatalog(search=false){
 show(`<div class="sheetTitle"><h2 id="modalTitle">全部地点</h2></div>
 <label class="searchBox">${icon('search',20)}<input id="query" type="search" maxlength="40" autocomplete="off" placeholder="搜索景点、区县或商圈" aria-label="搜索地点"></label>
 <div class="scroll results" id="results"></div>`,'catalog');
 const input=$('#query'),results=$('#results');
 function render(){
 const q=input.value.trim().toLowerCase();
 results.innerHTML=[['推荐景点',p=>p.no],['更多景点',p=>p.photo&&!p.no],['出行与生活',p=>!p.photo]].map(([title,match])=>{
 const sub=points.filter(p=>match(p)&&(!q||[p.name,p.address,p.tag,p.district,p.query,p.intro,p.no].join(' ').toLowerCase().includes(q)));
 return sub.length?`<h3>${title}<span>${sub.length}</span></h3>${sub.map(listItem).join('')}`:''
 }).join('')||'<p class="none">没有找到这个地点，试试输入区县或景点简称。</p>';results.scrollTop=0
 }
 input.addEventListener('input',render);render();if(search)input.focus()
}
function openPlace(id){
 const p=byId[id];if(!p)return;
 if(!p.photo){navigate(id);return}
 show(`<div class="scroll">
 <button class="cover" data-photo="${id}" aria-label="放大实景图">${imageOf(p,false)}<span>${icon('expand',18)}</span></button>
 <div class="detailText"><div class="placeMeta">${p.district}<em></em>${p.tag}</div>
 <h2 id="modalTitle">${p.name}</h2>
 <p>${p.intro}</p><div class="tip">${icon('tip',18)}<span>${p.hint}</span></div>
 <div class="addr">${icon('pin',19)}<span>${p.address}</span><button data-copy="${id}" aria-label="复制地址">${icon('copy',18)}</button></div>
 <div class="credit">实景图片来源　<a href="${escapeHtml(p.url)}" target="_blank" rel="noreferrer">${escapeHtml(p.credit)}</a></div>
 </div></div>
 <div class="actions"><button data-focus="${id}">${icon('map',19)}图上位置</button>
 <button class="primary" data-navigate="${id}">${icon('nav',21)}去导航</button></div>`,'detail')
}
function amapLink(p){return p.lng?`https://uri.amap.com/navigation?to=${p.lng},${p.lat},${enc(p.target)}&mode=car&coordinate=gaode&callnative=1`:`https://uri.amap.com/search?keyword=${enc(p.query)}&city=${enc('菏泽')}&callnative=1`}
function baiduLink(p){return p.lng?`https://api.map.baidu.com/direction?origin=${enc('我的位置')}&destination=${enc('latlng:'+p.lat+','+p.lng+'|name:'+p.target)}&coord_type=gcj02&mode=driving&region=${enc('菏泽市')}&output=html&src=heze.guide`:`https://api.map.baidu.com/place/search?query=${enc(p.query)}&region=${enc('菏泽市')}&output=html&src=heze.guide`}
function navigate(id){
 const p=byId[id];if(!p)return;
 show(`<div class="scroll navBody"><div class="placeMeta">${icon('nav',18)} ${p.lng?'导航前往':'在地图中查找'}</div>
 <h2 id="modalTitle">${p.name}</h2><p>${p.target===p.name?'':escapeHtml(p.target)+'<br>'}${p.address}</p>
 <div class="services">
 <a href="${amapLink(p)}" rel="noreferrer"><span class="serviceIcon amap">${icon('nav',21)}</span>高德地图</a>
 <a href="${baiduLink(p)}" rel="noreferrer"><span class="serviceIcon baidu">${icon('pin',21)}</span>百度地图</a>
 <button data-copy="${id}"><span class="serviceIcon">${icon('copy',20)}</span>复制地址</button>
 ${!p.photo&&p.mark?`<button data-focus="${p.id}"><span class="serviceIcon">${icon('map',21)}</span>在手绘地图上查看</button>`:''}
 </div><p class="note">${p.lng?'进入地图后可切换驾车、步行等方式。':'请选择地图中与地址相符的地点。'}若微信未能唤起地图，可复制地址后在地图 App 中粘贴。</p></div>`,'navigation')
}
function share(){
 show(`<div class="scroll shareBody"><img class="flower" src="img/flower.svg" alt=""><h2 id="modalTitle">海辰手绘菏泽地图</h2><p>扫码查看景点实景、路线和导航</p>
 <img class="qr" src="img/qr.png" alt="菏泽手机导览二维码">
 <p class="note">长按保存二维码，分享给同行的朋友</p>
 <button class="primary" data-action="copyLink">${icon('copy',18)}复制导览链接</button>
 </div>`,'sharing')
}
function showPhoto(id){const p=byId[id];show(`<button type="button" class="big" data-action="close" id="modalTitle" aria-label="${p.name}实景图，点击关闭">${imageOf(p,false)}</button>`,'photoViewer')}
function page(id){
 if(!['map','food','routes'].includes(id))return;
 $$('.page').forEach(el=>{el.hidden=el.id!==id});
 $$('nav button').forEach(el=>{if(el.dataset.page===id)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 if(id==='map')sizeMap();else $('#'+id).scrollTop=0
}
function tripsView(){
 $('#routes .content').innerHTML=`<h1>游览路线</h1><p class="lede">从海辰储能出发，选半天或一天逛菏泽。点击沿途地点就能查看和导航。</p>
 <div class="itineraries">${trips.map(([duration,title,id,subtitle,stops],index)=>`
 <article class="tour"><button class="tourHead" data-tour="${index}" aria-expanded="${index===0}" aria-controls="tour-${index}">
 ${imageOf(byId[id])}<span><small>${duration}</small><b>${title}</b></span><span class="unfold">${icon(index===0?'minus':'plus')}</span></button>
 <div class="schedule" id="tour-${index}" ${index?'hidden':''}><p>${subtitle}</p>
 ${stops.map(([key,stay,mins,alt,method])=>`<div class="step">${mins?`<small>${icon(method?'clock':'truck',16)}${method||'车程'}约 ${mins} 分钟</small>`:''}
 <div class="stop"><button data-place="${key}">${byId[key].name}</button>${alt?`<span>或</span><button data-place="${alt}">${byId[alt].name}</button>`:''}<span>${stay||(!mins?'起点':'自由活动')}</span></div></div>`).join('')}
 </div></article>`).join('')}</div>
 <p class="footnote">车程和停留时间参考手绘导览折页。请以实时路况、景区开放时间和花期为准。</p>`
}
function foodView(){
 $('#food .content').innerHTML=`<h1>菏泽美食</h1><p class="lede">从一碗羊肉汤到一桌牡丹宴，尝尝鲁西南的六道地方风味。</p>
 <div class="dishes">${foods.map(([name,area,info,stores],i)=>`<article class="dish"><div class="foodSummary"><img alt="${name}" src="img/dish${i+1}.png" loading="lazy"><div><span>${area}</span><h2>${name}</h2><p>${info}</p></div></div>
 <div class="shops"><small>折页推荐</small>${stores.split('、').map(t=>`<a href="https://uri.amap.com/search?keyword=${enc('菏泽'+t)}&city=${enc('菏泽市')}&callnative=1">${icon('pin',16)}${t}</a>`).join('')}</div></article>`).join('')}</div><p class="footnote">点击店名可在高德地图中搜索，出发前请确认门店地址及营业情况。</p>`
}
const actions={
 reset:()=>{dismissHint();sizeMap(true)},plus:()=>zoomTo(scale*1.4),minus:()=>zoomTo(scale/1.4),
 overview:()=>{dismissHint();if(mode==='overview'){sizeMap(true)}else{mode='overview';scale=minS;paint()}},
 catalog:()=>showCatalog(),search:()=>showCatalog(true),share,close:back,copyLink:()=>copy(rootURL,'导览链接')
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(viewport.contains(btn)&&e.detail)return;
 const d=btn.dataset;
 if(d.page){if(d.page==='map'&&btn.classList.contains('brand'))mode='home';page(d.page)}
 else if(d.place)openPlace(d.place);
 else if(d.action)actions[d.action]?.();
 else if(d.navigate)navigate(d.navigate);
 else if(d.copy){const p=byId[d.copy];copy(p.target+' '+p.address,'地址')}
 else if(d.focus)focusMap(d.focus);
 else if(d.photo)showPhoto(d.photo);
 else if(d.tour!==undefined){
 const sc=$('#tour-'+d.tour);sc.hidden=!sc.hidden;btn.setAttribute('aria-expanded',String(!sc.hidden));btn.querySelector('.unfold').innerHTML=icon(sc.hidden?'plus':'minus')
 }
});
tripsView();foodView();
