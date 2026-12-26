const slides=JSON.parse(document.querySelector('#copy').textContent).map(x=>x.split('|')), stage=document.querySelector('main'),panel=document.querySelector('article'),bar=document.querySelector('aside');let i=0,y=0,last=0;
const en=document.documentElement.lang==='en',tx=(a,b)=>en?b:a
const art=document.createElement('figure')
art.setAttribute('aria-hidden','true')
stage.insertBefore(art,bar)
const scenes=[
'<ellipse cx="110" cy="177" rx="78" ry="8" fill="#302867" opacity=".2"/><path d="M88 115h44l7 49 25 6v5H56v-5l25-6" fill="url(#metal)"/><rect x="13" y="27" width="194" height="115" rx="8" fill="#1a1932"/><rect x="18" y="32" width="184" height="105" rx="4" fill="#7167df"/><path d="M18 132Q76 15 202 60V137H18" fill="#ada5ff"/><path d="M42 137Q135 130 202 50V137" fill="#463da4"/>',
'<path fill="#d4b797" d="M0 0h220v200H0z"/><path d="M25 175V96a85 85 0 0 1 170 0v79" fill="#9a765b"/><path d="M54 175V108a56 56 0 0 1 112 0v67" fill="#f8ead4"/><path fill="#f7dab8" d="M0 175h220v25H0z"/><path fill="#fff5e5" d="M54 175h112l54 25H86z"/><path d="M110 52v123M54 118h112" stroke="#987453" stroke-width="3"/><path d="M0 0h220L0 120" fill="#fff" opacity=".19"/>',
'<g transform="rotate(-14 110 100)"><rect x="42" y="24" width="137" height="167" rx="5" fill="#596d70"/></g><g transform="rotate(7 110 100)"><rect x="45" y="12" width="130" height="168" rx="4" fill="white"/><path stroke="#263939" stroke-width="6" d="M60 36h61"/><path stroke="#afc4c3" stroke-width="3" d="M60 53h99M60 63h72M60 84h100M60 96h100M60 108h88M60 120h80"/><circle cx="141" cy="150" r="15" stroke="#498d89" stroke-width="3" fill="none"/></g>']
const many=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const camera='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h5l2-3h4l2 3h5v13H3Z"/><circle cx="12" cy="13" r="4"/></svg>'
const rows=en?[['001','Atlas','Order'],['002','Pine','Invoice'],['003','Nova','Contract'],['004','Elm','Receipt'],['005','Iris','Quote']]:[['001','云川','订单'],['002','青禾','发票'],['003','星河','合同'],['004','松石','收据'],['005','白露','报价单']]
const base=rows[2].join('-'),filename=base+'_p01.jpg'
const fields=en?['ID','Client','Task']:['编号','客户','任务']
const thumb=k=>`<svg viewBox="0 0 220 200" style="background:${['#dbd8ff','#efdebe','#c2dbdc'][k]}">${scenes[k]}</svg>`
const exportsArt=[
 '<path fill="#b3abe9" d="M97 122h26l6 28 19 4v5H72v-5l19-4z"/><rect x="22" y="36" width="176" height="102" rx="8" fill="#8a80ce"/><rect x="27" y="41" width="166" height="92" rx="5" fill="#e4e1ff"/><circle cx="69" cy="71" r="14" fill="white"/><path fill="#c2bdf7" d="M27 122Q79 70 193 62V133H27Z"/><path fill="#a49de9" d="M27 133Q126 124 193 83V133Z"/>',
 '<path d="M35 167V97a75 75 0 0 1 150 0v70" fill="#d9d5fa"/><path d="M58 167V97a52 52 0 0 1 104 0v70" fill="#a49bdf"/><path d="M74 167V99a44 44 0 0 1 88 0v68" fill="#fff"/><path d="M118 56v110M74 102h88" stroke="#c3bef3" stroke-width="4"/><path d="M14 167h192M46 176h128" stroke="#b7afea" stroke-width="3" stroke-linecap="round"/>',
 '<g transform="rotate(-9 110 100)"><rect x="44" y="32" width="115" height="146" rx="7" fill="#b6afed"/></g><g transform="rotate(7 110 100)"><rect x="59" y="22" width="115" height="150" rx="6" fill="#fff" stroke="#d6d1f8" stroke-width="2"/><path d="M74 45h51" stroke="#766ac9" stroke-width="6"/><path stroke="#c2bcef" stroke-width="3" d="M74 65h85M74 77h85M74 89h70M74 110h85M74 122h42"/><circle cx="143" cy="143" r="13" fill="#f1efff" stroke="#9287dd" stroke-width="2"/><path d="M137 143l5 5 8-10" fill="none" stroke="#9287dd" stroke-width="2"/></g>'
]
const exportThumb=k=>`<svg viewBox="0 0 220 200"><rect width="220" height="200" fill="#f1f0ff"/>${exportsArt[k]}</svg>`
const gallery=many(24,k=>`<div>${thumb(Math.floor(k/4)%3)}IMG_${4801+k}</div>`)
const roll='<div class="roll">'+gallery+gallery+'</div>'

art.innerHTML=`
<div class="act album"><div class="halo">${roll}</div><div class="phone"><div class="search">⌕　${tx('搜索','Search')}</div><div class="window">${roll}</div></div></div>
<div class="act flow">
<div class="ledger paper"><div class="book">▦　${tx('拍摄清单','Checklist')}.xlsx <small>5 ${tx('行','rows')}</small></div>
${[fields,...rows].map(row=>'<div class="record">'+row.map(s=>'<span>'+s+'</span>').join('')+'</div>').join('')}</div>
<div class="naming paper">${tx('命名结构','File name')}${fields.map((s,k)=>`<span style="--k:${k}"><i>${s}</i><em>${rows[2][k]}</em></span>`).join(' – ')}</div>
<div class="folder paper"><div class="book">▰　${rows[2].map((s,k)=>`<span style="--k:${k}">${s}</span>`).join('')}　⌄</div>
<div class="nine">${many(9,k=>`<div style="--k:${k}"><div>${camera}</div>${base}_p0${k+1}</div>`)}</div></div>
</div>
<div class="act shot"><div class="print paper"><div class="contract"><div>003　·　${rows[2][1]}</div><strong>${rows[2][2]}</strong><hr><div class="lines"></div><div class="seal">✓</div></div><div class="stamp">●　${tx('XXX街道','XXX Street')}<br>2026.12.15　14:32</div></div><div class="caption"><span class="ink">${filename}</span><span class="cipher"></span></div></div>
<div class="act finish"><div class="report paper"><div class="book">${tx('导出文件','Export files')}</div>${['JPG','PDF','ZIP'].map((v,k)=>`<div class="formatRow"><span>${v}</span>${slides[3][3+k]}</div>`).join('')}</div>
${slides[0].slice(3).map((s,k)=>`<div class="pic paper" style="--k:${k}">${exportThumb(k)}${s}</div>`).join('')}</div>`
const cap=art.querySelector('.caption')
const ink=cap.querySelector('.ink'),cipher=cap.querySelector('.cipher')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let raf
function decode(delay=0){
 cancelAnimationFrame(raf)
 const chars=Array.from(filename),symbols='X#7+%&4@9zY_',start=performance.now()+delay
 const range=document.createRange()
 range.setStart(ink.firstChild,0)
 const edges=[0,...chars.map((_,k)=>{
  range.setEnd(ink.firstChild,k+1)
  return range.getBoundingClientRect().width/ink.getBoundingClientRect().width*100
 })]
 function frame(t){
  const dt=t-start, tick=motion.matches?chars.length+4:Math.floor(dt/65)
  const fixed=Math.min(chars.length,Math.max(0,tick-3))
  ink.style.clipPath='inset(0 '+(100-edges[fixed])+'% 0 0)'
  cipher.textContent=''
  for(let k=fixed;k<=tick&&k<chars.length;k++){
   const el=document.createElement('span')
   el.textContent=symbols[(tick+5*k)%symbols.length]
   el.style.cssText='left:'+edges[k]+'%;width:'+(edges[k+1]-edges[k])+'%;opacity:'+(.42+.17*(tick-k))
   cipher.append(el)
  }
  if(fixed<chars.length)raf=requestAnimationFrame(frame)
  else ink.style.clipPath='none'
 }
 frame(performance.now())
}
cap.onpointerdown=()=>decode()
cap.onpointerenter=e=>{if(e.pointerType==='mouse'&&ink.style.clipPath==='none')decode()}
const titles=
en?['More photos.|More chaos?','More than just|a spreadsheet.','Shoot now.|Sorted already.','One tap.|Ready to share.']:['拍得越多，|越难整理？','表格，|换一种打开方式。','一按快门，|自成条理。','一键导出，|一目了然。']
slides.forEach(([label],n)=>{let btn=document.createElement('button');btn.setAttribute('aria-label',label);btn.onclick=()=>draw(n);bar.append(btn)})
function draw(n){
 n=Number.isInteger(n)?Math.max(0,Math.min(slides.length-1,n)):0
 if(n===i&&panel.children.length)return
 i=n
 stage.dataset.page=i
 panel.innerHTML='<h2>'+titles[i].replace('|','<br><span>')+'</span></h2><p><span>'+slides[i][2].replace('<br>','</span><span>')+'</span></p>'
 Array.from(art.children).forEach((el,k)=>el.classList.toggle('on',k===i))
 if(i===2)decode(900);else cancelAnimationFrame(raf)
 Array.from(bar.children).forEach((b,k)=>b.setAttribute('aria-current',k===i))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:450})
}
const body=document.body,brand=document.querySelector('section'),copy=brand.querySelector('p')
copy.innerHTML=copy.innerHTML.split('<br>').map(s=>'<span>'+s+'</span>').join('')
const parts=[brand.querySelector('h1'),...copy.children,brand.querySelector('.store-link')]
const enter=document.createElement('button')
enter.className='enter'
enter.setAttribute('aria-label',tx('向下查看木木相机','Explore MuMu'))
enter.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 11 16 22 27 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
body.append(enter)
const cover=()=>body.classList.contains('intro')
let busy=false
function switchView(home){
 if(busy||home===cover())return
 const before=parts.map(el=>el.getBoundingClientRect())
 const focus=body.contains(document.activeElement)&&document.activeElement!==body
 body.classList.toggle('intro',home)
 if(home){
  art.querySelectorAll('.act').forEach(el=>el.classList.remove('on'))
  panel.replaceChildren()
 }else draw(0)
 if(focus)(home?enter:bar.firstElementChild).focus({preventScroll:true})
 if(motion.matches)return
 busy=true
 const after=parts.map(el=>el.getBoundingClientRect())
 const animations=parts.map((el,k)=>{
  const a=before[k],b=after[k]
  return el.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+','+a.height/b.height+')'},{transform:'none'}],
   {duration:840,delay:k*32,fill:'backwards',easing:'cubic-bezier(.22,.72,.21,1)'})
 })
 Promise.allSettled(animations.map(anim=>anim.finished)).then(()=>busy=false)
}
function step(d){
 if(busy)return
 if(cover()){if(d>0)switchView(false);return}
 if(i===0&&d<0)switchView(true)
 else draw(i+d)
}
if(/^#[0-3]$/.test(location.hash)){body.classList.remove('intro');draw(+location.hash.slice(1))}
document.querySelector('#lang').onclick=e=>e.currentTarget.hash=cover()?'':String(i)
enter.onclick=()=>step(1)
let distance=0,locked=false
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return
 const now=performance.now()
 if(now-last>175){locked=false;distance=0}
 last=now
 if(locked||busy)return
 distance+=e.deltaY*(e.deltaMode?30:1)
 if(Math.abs(distance)>=28){locked=true;step(Math.sign(distance))}
},{passive:true})
let x=0
document.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
document.ontouchend=e=>{
 const t=e.changedTouches[0],d=y-t.clientY
 if(Math.abs(d)>Math.max(44,Math.abs(x-t.clientX)))step(Math.sign(d))
}
document.onkeydown=e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
 if(e.key===' '&&e.target.closest('button,a'))return
 if(['ArrowDown','ArrowRight','PageDown',' ','ArrowUp','ArrowLeft','PageUp'].includes(e.key)){
  e.preventDefault();step(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:1)
 }
}
