const episodes=[
 {country:'Grecia',date:'01   /   Otoño · 23 septiembre 2026',question:'¿Cómo aprendimos a vivir juntos?',description:'Alicia Población y el historiador Mario Agudo Villanueva vuelven al ágora griega para descubrir qué tienen en común compartir el pan y vivir en democracia.',photo:'media/greek.jpg',alt:'Alicia Población con Mario Agudo Villanueva',youtube:'LEQadYQRIns',action:'▶  Ver en YouTube',intro:'Cinco bocados para viajar desde el cereal hasta la mesa compartida.',foods:[
 ['Pan y cereal','media/pie.jpg','media/bread.mp4'],
 ['Aceite de oliva','media/oil.jpg','media/oil.mp4'],
 ['Nueces','media/cereal.jpg','media/nuts.mp4'],
 ['Higo con miel','media/syrup.jpg','media/fig.mp4'],
 ['El último bocado','media/toast.jpg','media/toast.mp4']]},
 {country:'Turquía',date:'02   /   Invierno · 16 diciembre 2026',question:'¿Qué nace cuando nos mezclamos?',description:'Junto a Carmen Rodríguez López, especialista en estudios turcos contemporáneos, Alicia recorre las dos orillas del Bósforo a través de las recetas que viajan con las personas. El vídeo completo aún no está publicado.',photo:'media/turk.jpg',alt:'Carmen Rodríguez López y Alicia en la mesa de Sapere',link:'https://www.infinitodelicias.com/es/agenda/sapere-turquia',action:'Ver encuentro',intro:'El menú de invierno, creado en colaboración con UNMAR.',foods:[
 ['Cóctel de rakı','media/raki.jpg','media/raki.mp4'],
 ['Yogur con aromáticas y pan pita','media/yoghurt.jpg','media/yogurt.mp4'],
 ['Börek vegetal','media/borek.jpg','media/borek.mp4'],
 ['Köfte de ternera','media/kofte.jpg','media/kofte.mp4'],
 ['Baklava','media/sweet.jpg','media/baklava.mp4'],
 ['Un sorbo turco por un futuro posible','media/cups.jpg','media/cups.mp4']]}
]
const el=id=>document.getElementById(id)
let current=0
const rail=el('episodes')
const cards=episodes.map((e,i)=>{
 const slide=el('card').content.firstElementChild.cloneNode(true)
 slide.setAttribute('aria-label',e.country)
 for(const [selector,key] of [['small','date'],['h4','question'],['p','description']]){
  slide.querySelector(selector).textContent=e[key]
 }
 const country=slide.querySelector('.country')
 country.src=i?'media/turquia.svg':'media/grecia.svg'
 country.alt=e.country
 const photo=slide.querySelector('.photo')
 photo.src=e.photo
 photo.alt=e.alt
 const watch=slide.querySelector('.watch')
 watch.textContent=e.youtube?'Ver en YouTube':'Próximamente'
 watch.disabled=!e.youtube
 if(e.youtube)watch.onclick=()=>openChapter(e)
 slide.querySelector('a').onclick=()=>table(i)
 rail.append(slide)
 const dot=document.createElement('button')
 dot.setAttribute('aria-label',e.country)
 dot.onclick=()=>chapter(i)
 el('pagination').append(dot)
 return slide
})
function syncChapter(i){
 current=i
 Array.from(el('pagination').children).forEach((dot,j)=>dot.setAttribute('aria-current',j===i))
 table(i)
}
function chapter(i){
 const left=cards[i].offsetLeft
 rail.scrollTo({left,behavior:reduced.matches?'instant':'smooth'})
 if(i===current)syncChapter(i)
}
rail.onscroll=()=>{
 const index=rail.scrollLeft>cards[1].offsetLeft/2?1:0
 if(index!==current)syncChapter(index)
}
rail.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  chapter(e.key==='ArrowRight'?1:0)
 }
}
const tabs=document.querySelectorAll('.tabs button')
function table(i){
 const e=episodes[i]
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const buttons=e.foods.map(([name,src,clip],n)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.onpointerenter=event=>{if(event.pointerType==='mouse')select()}

  b.onclick=()=>{select();if(matchMedia('(max-width:840px)').matches&&document.querySelector('.dishViewer').getBoundingClientRect().top<0)document.querySelector('.dishViewer').scrollIntoView({block:'start'})}
  function select(){
   if(b.getAttribute('aria-pressed')==='true')return
   buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===n))
   changeDish(src,name,clip)
  }
  b.onfocus=select
  return b
 })
 el('foods').replaceChildren(...buttons)
 buttons[0].onfocus()

}
tabs.forEach((b,j)=>b.onclick=()=>table(j))
document.querySelectorAll('[data-switch]').forEach(b=>b.onclick=()=>chapter(1-current))

function toggle(open){
 el('menu').setAttribute('aria-expanded',open)
 el('current-section').setAttribute('aria-expanded',open)
 el('menu').textContent=open?'×':'☰'
 el('links').classList.toggle('open',open)
}
el('menu').onclick=()=>toggle(!el('links').classList.contains('open'))
el('current-section').onclick=()=>toggle(!el('links').classList.contains('open'))
el('links').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{
 toggle(false)
 if(b.dataset.open==='agenda')calendar()
 el(b.dataset.open).showModal()
})

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let dishVersion=0
const viewer=document.querySelector('.dishFrame')
const video=el('cooking')
let hovered=false, dishVisible=false, manualPhoto=false, manualVideo=false
function showMedia(showVideo){
 const canPlay=showVideo && dishVisible && !document.hidden
 viewer.classList.toggle('show-video',canPlay)
 el('still').setAttribute('aria-label',(canPlay?'Ver foto · ':'Ver vídeo · ')+video.getAttribute('aria-label'))
 if(canPlay){
  video.play().catch(()=>{
   viewer.classList.remove('show-video')
   el('still').setAttribute('aria-label','Ver vídeo · '+video.getAttribute('aria-label'))
  })
 }else video.pause()
}
function updateDish(){
 showMedia(!hovered&&!manualPhoto&&(!reduced.matches||manualVideo))
}
viewer.addEventListener('pointerenter',e=>{
 if(e.pointerType==='mouse'){hovered=true;manualPhoto=false;updateDish()}
})
viewer.addEventListener('pointerleave',e=>{
 if(e.pointerType==='mouse'){hovered=false;manualPhoto=false;updateDish()}
})
el('still').onclick=()=>{
 if(hovered)return
 manualPhoto=viewer.classList.contains('show-video')
 manualVideo=!manualPhoto
 updateDish()
}
new IntersectionObserver(([entry])=>{
 dishVisible=entry.isIntersecting
 if(dishVisible)updateDish()
 else showMedia(false)
},{threshold:.2}).observe(viewer)
document.addEventListener('visibilitychange',updateDish)
reduced.addEventListener('change',updateDish)
async function changeDish(src,name,clip){
 showMedia(false)
 video.src=clip
 video.setAttribute('aria-label',name)
 manualPhoto=false
 updateDish()

 const version=++dishVersion
 const old=el('dish')
 const next=new Image()
 next.className='photo'
 next.alt=name
 next.style.objectPosition=name.includes('rakı')?'50% 95%':name.startsWith('Un sorbo')?'50% 48%':'50% 50%'
 next.draggable=false
 next.src=src
 try{await next.decode()}catch{return}
 if(version!==dishVersion)return
 old.removeAttribute('id')
 next.id='dish'
 old.after(next)
 if(!old.src||reduced.matches){old.remove()}
 else{
  old.style.cssText='position:absolute;inset:0'
  next.animate([{opacity:0,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'}).onfinish=()=>old.remove()
 }
}
syncChapter(0)

function openChapter(e){
 el('episodeTitle').textContent='Sapere · '+e.country
 el('episode').classList.toggle('guided',!!e.youtube)
 if(!el('episode').open)el('episode').showModal()
 if(!e.youtube){
  el('player').innerHTML='<div class="pending"><img src="'+e.photo+'" alt=""><p>'+e.description+'</p><a target="_blank" rel="noopener noreferrer" href="'+e.link+'">Ficha en Infinito Delicias</a></div>'
  return
 }
 const frame=document.createElement('iframe')
 frame.title=e.country+' · '+e.question
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 const url=new URL('player.html',location.href).href
 buildGuide(frame,url)
 frame.src=url
 el('player').replaceChildren(frame)
}
el('episode').onclose=()=>{
 el('player').replaceChildren()
 el('markers').replaceChildren()
 window.removeEventListener('message',followVideo)
}
const events=[
 {date:'2027-03-17',season:'Primavera',url:''},
 {date:'2027-06-23',season:'Verano',url:''}
]
function calendar(){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date())
 const upcoming=events.filter(e=>e.date>=today)
 el('dates').replaceChildren()
 for(const [i,e] of upcoming.entries()){
  const time=new Date(e.date+'T12:00:00Z')
  const month=time.toLocaleString('es',{month:'long'})
  const row=document.createElement('div')
  row.className='event'
  row.innerHTML='<time datetime="'+e.date+'"><b>'+time.getUTCDate()+'</b>'+month+'</time><span><strong>'+(i?'':'Siguiente · ')+e.season+' '+time.getUTCFullYear()+'</strong>'+(e.url?'<a target="_blank" rel="noopener noreferrer" href="'+e.url+'">Ver encuentro</a>':'<small>Registro próximamente</small>')+'</span>'
  el('dates').append(row)
 }
 el('notice').textContent=upcoming.length?'Consulta la agenda oficial para confirmar fechas, horarios y reservas.':'Próximamente anunciaremos nuevas fechas.'
}
if(location.protocol.startsWith('http')){
 fetch('sapere-agenda.json').then(r=>r.json()).then(links=>{
  for(const e of events){
   if(/^https:\/\/www\.infinitodelicias\.com\/es\/agenda\/[a-z0-9-]+$/.test(links[e.date]))e.url=links[e.date]
  }
  if(el('agenda').open)calendar()
 }).catch(()=>{})
}
const strip=document.querySelector('.film'),track=strip.firstElementChild,group=track.firstElementChild
const copy=group.cloneNode(true)
copy.setAttribute('aria-hidden','true')
track.append(copy)
let pos=-innerWidth*.02,period=group.offsetWidth,paused=reduced.matches,drag=null,speed=0,last=0,visible=true
new ResizeObserver(()=>period=group.offsetWidth).observe(group)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(strip)
function draw(){
 pos=((pos%period)+period)%period
 track.style.transform='translate3d('+(-pos)+'px,0,0)'
}
function tick(t){
 const dt=Math.min(48,t-last)
 last=t
 if(visible&&!drag&&!document.querySelector('dialog[open]')&&(!paused||speed)){
  pos+=dt*((paused?0:.026)+speed)
  speed*=Math.exp(-dt/215)
  if(Math.abs(speed)<.005)speed=0
  draw()
 }
 requestAnimationFrame(tick)
}
draw()
requestAnimationFrame(tick)
function pause(value){
 paused=value
 el('pause').innerHTML=value?'<span class="play-icon" aria-hidden="true"></span>':'<span class="pause-icon" aria-hidden="true"></span>'
 el('pause').setAttribute('aria-label',value?'Reanudar fotos':'Pausar fotos')
}
pause(paused)
el('pause').onclick=()=>pause(!paused)
reduced.onchange=()=>pause(reduced.matches)
strip.onpointerdown=e=>{
 if(e.target.closest('button')||e.button!==0||drag)return
 strip.setPointerCapture(e.pointerId)
 drag={x:e.clientX,t:e.timeStamp,id:e.pointerId}
 speed=0
 strip.classList.add('drag')
}
strip.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const dx=drag.x-e.clientX
 speed=Math.max(-2,Math.min(2,dx/Math.max(8,e.timeStamp-drag.t)))
 pos+=dx
 drag.x=e.clientX
 drag.t=e.timeStamp
 draw()
}
strip.onlostpointercapture=e=>{
 if(!drag)return
 if(reduced.matches||paused||e.timeStamp-drag.t>85)speed=0
 drag=null
 strip.classList.remove('drag')
}
strip.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault()
  pos+=e.key==='ArrowRight'?180:-180
  draw()
 }
}

// Match the mascot's ink to the section behind it.
function setVisitorColor(){
 const r=visitor.getBoundingClientRect(), chapters=el('capitulos').getBoundingClientRect()
 visitor.classList.toggle('on-wine',r.top+r.height/2>=chapters.top && r.top+r.height/2<=chapters.bottom)
}
// A brief visit at the edge of a photo, or just below a relevant action.
const visitor=document.createElement('div')
const backTop=document.querySelector('.back-top')
function updateBackTop(){
 const atTop=window.scrollY<80
 backTop.classList.toggle('is-hidden',atTop)
 backTop.tabIndex=atTop?-1:0
 backTop.setAttribute('aria-hidden',String(atTop))
}
updateBackTop()
window.addEventListener('scroll',updateBackTop,{passive:true})
visitor.className='visitor'
visitor.setAttribute('aria-hidden','true')
const poses=['media/food.png','media/point.png'].map(src=>{
 const im=new Image()
 im.alt=''
 im.src=src
 return im
})
poses[1].className='finger'
let appearances=0,lastVisit=-15000,lastInvite=-80000,scrollTimer,visiting=false
function visit(scrolled=false){
 if(reduced.matches||paused||document.hidden||drag||document.querySelector('dialog[open]'))return
 if(visiting||performance.now()-lastVisit<13000)return
 const target=[...track.querySelectorAll('img')].find(im=>{
  const r=im.getBoundingClientRect()
  return r.bottom>85&&r.top<innerHeight-65&&r.right>innerWidth*.45&&r.left<innerWidth*.7
 })
 const allowInvite=performance.now()-lastInvite>=70000 && !backTop.classList.contains('is-hidden')
 const snack=target&&!scrolled&&(!allowInvite||appearances%2===0)
 if(!snack&&!allowInvite)return
 if(!snack)lastInvite=performance.now()
 const watching=el('capitulos').getBoundingClientRect()
 const inChapters=watching.top<innerHeight*.65&&watching.bottom>innerHeight*.35
 const booking=scrolled&&!inChapters||appearances%3===1||inChapters&&!episodes[current].youtube
 const anchor=snack?target:booking?document.querySelector('header .pill'):inChapters?cards[current].querySelector('.watch'):document.querySelector('.hero a')
 appearances++
 visiting=true
 lastVisit=performance.now()
 let gone=false,raf,escapeTimer
 const place=()=>{
  if(!snack){
   const arrow=backTop.getBoundingClientRect()
   const centeredLeft=arrow.left+(arrow.width-visitor.offsetWidth)/2
   visitor.style.left=Math.min(centeredLeft, document.documentElement.clientWidth-visitor.offsetWidth-8)+'px'
   visitor.style.top=(arrow.top-visitor.offsetHeight-18)+'px'
   setVisitorColor()
   return
  }
  const r=anchor.getBoundingClientRect()
  const x=snack?Math.max(50,Math.min(innerWidth-60,(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2)):r.right-22
  const headerBottom=document.querySelector('header').getBoundingClientRect().bottom
  const above=r.top-visitor.offsetHeight-18
  const below=r.bottom+18
  const left=Math.max(8,Math.min(innerWidth-visitor.offsetWidth-8,x-visitor.offsetWidth*.85))
  const blocked=top=>[...document.querySelectorAll('button, a')].some(item=>{
   const box=item.getBoundingClientRect()
   return box.width&&box.height&&getComputedStyle(item).visibility!=='hidden'&&left<box.right+8&&left+visitor.offsetWidth>box.left-8&&top<box.bottom+8&&top+visitor.offsetHeight>box.top-8
  })
  const top=[above,below].find(y=>y>=headerBottom+8&&y+visitor.offsetHeight<=innerHeight-8&&!blocked(y))
  if(top===undefined){visitor.style.visibility='hidden';raf=requestAnimationFrame(place);return}
  visitor.style.visibility=''
  visitor.style.left=left+'px'
  visitor.style.top=top+'px'
  setVisitorColor()
  raf=requestAnimationFrame(place)
 }
 visitor.style.visibility=''
 visitor.onclick=null
 poses[1].onkeydown=null
 visitor.replaceChildren(poses[snack?0:1])
 if(!snack){
  const quip=document.createElement('button')
  quip.className='quip'
  quip.textContent=booking?'¡Psst! Pincha para reservar':inChapters?'¡Dale al capítulo!':'¿Vemos los capítulos?'
  const activate=()=>{run();anchor.click()}
  visitor.onclick=activate
  const mascot=poses[1]
  mascot.setAttribute('role','button')
  mascot.setAttribute('tabindex','0')
  mascot.setAttribute('aria-label',quip.textContent)
  mascot.onkeydown=event=>{
   if(event.key==='Enter'||event.key===' '){event.preventDefault();activate()}
  }
  visitor.removeAttribute('aria-hidden')
  visitor.append(quip)
 }else{
  poses[0].removeAttribute('role')
  poses[0].removeAttribute('tabindex')
  poses[0].removeAttribute('aria-label')
  visitor.setAttribute('aria-hidden','true')
 }
 document.body.append(visitor)
 place()
 visitor.animate([{opacity:0,transform:'translateY(12px) scale(.8)'},{opacity:1,transform:'none'},{transform:'rotate(-9deg)'},{transform:snack?'translateY(-8px) rotate(9deg)':'translateY(-6px)'},{transform:'none'}],{duration:1200})
 function run(ev){
  if(gone)return
  gone=true
  clearTimeout(escapeTimer)
  cancelAnimationFrame(raf)
  window.removeEventListener('pointermove',chase)
  window.removeEventListener('scroll',dismiss)
  window.removeEventListener('scroll',setVisitorColor)
  window.removeEventListener('resize',place)
  document.removeEventListener('pointerdown',dismiss)
  visitor.onclick=null
  visitor.getAnimations().forEach(a=>a.cancel())
  const departureArtwork=visitor.querySelector('img').src
  visitor.replaceChildren()
  visitor.removeAttribute('aria-hidden')
  const r=visitor.getBoundingClientRect()
  const dir=ev?(ev.clientX<r.left+r.width/2?1:-1):(r.left>innerWidth/2?1:-1)
  sprint(dir,departureArtwork,()=>{visitor.remove();visiting=false})
 }
 const chase=e=>{
  const r=visitor.getBoundingClientRect()
  const near=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
  if(snack&&near<92)run(e)
  else if(snack&&near<300)poses[0].style.transform='translateX('+Math.sign(e.clientX-r.left)*(300-near)*.09+'px)'
  else poses[0].style.transform=''
 }
 const dismiss=e=>{if(!e||e.type==='scroll'||!visitor.contains(e.target))run()}
 window.addEventListener('pointermove',chase)
 window.addEventListener('scroll',snack?dismiss:setVisitorColor,{passive:true})
 if(!snack)window.addEventListener('resize',place,{passive:true})
 document.addEventListener('pointerdown',dismiss)
 escapeTimer=setTimeout(dismiss,snack?3400:10500)
}
const drawings={
 bread:'M6 32C2 22 17 10 30 10S48 20 44 31C39 41 10 42 6 32ZM14 17q5 1 6 6M22 13q6 2 7 7M31 13q6 2 6 6M10 32q13 6 29-1',
 oil:'M4 28Q24 35 44 28Q41 43 24 43T4 28ZM4 28Q7 22 19 23M44 28Q42 23 30 23M24 5C23 13 12 20 24 24C36 21 25 12 24 5ZM21 18l1 2',
 nut:'M24 10C10 2 1 23 8 34Q14 44 24 41Q36 44 42 31C46 16 34 3 24 10ZM24 10C19 19 29 28 24 41M15 14Q10 19 15 23T16 34M32 13Q38 17 33 23T32 35',
 fig:'M22 6Q23 15 13 21C-5 36 17 46 29 41C48 37 40 22 33 19Q25 12 26 6ZM24 16C22 23 11 25 15 33Q24 42 33 32C36 25 26 23 24 16ZM20 29l1 2M26 27l1 1M26 33l1-1',
 toast:'M5 26Q3 32 9 37L26 43Q29 44 33 40L44 30V23M6 26L16 17M6 26L27 34L44 23L36 19M27 34V42M13 21Q10 12 19 13Q24 4 30 13Q40 11 36 21Q33 28 25 24Q16 28 13 21ZM22 15l4 4M30 16l2 1',
 wine:'M12 5H36L38 17C40 35 8 35 10 17ZM11 16Q17 12 24 16T37 16M24 30V42M15 43H33',
 talk:'M7 11Q10 6 26 7T42 19Q44 34 32 34L21 35L12 42L13 34Q5 33 5 22Q5 14 7 11ZM15 21h1M23 21h1M31 21h1'
}
const moments=[
 [0,'Bienvenida a Grecia'],[358,'El vino y el simposio','wine'],[546,'La tierra y el cereal'],[676,'El mito de Perséfone'],
 [1583,'Pan y cereal','bread'],[1726,'El olivo y la fundación de Atenas'],[2301,'Los límites del mundo griego'],
 [2444,'Aceite de oliva','oil'],[2505,'La prueba de Penélope'],[3094,'La nuez y la democracia','nut'],
 [3295,'El simbolismo de la miel'],[3896,'Higo con miel','fig'],[4113,'Las musas y las sirenas'],
 [4336,'¿Cómo aprendimos a vivir juntos?'],[4604,'El último bocado','toast']
]
const stamp=t=>[...(t>=3600?[Math.floor(t/3600)]:[]),Math.floor(t/60)%60,t%60].map((v,i)=>i===0&&t>=3600?v:String(v).padStart(2,'0')).join(':')
let position=0,onlyFood=false,activeIndex=-1
function highlight(time){
 position=time
 const i=moments.findLastIndex(([sec,,icon])=>sec<=time&&(!onlyFood||icon&&icon!=='wine'))
 if(i===activeIndex)return
 activeIndex=i
 const list=el('markers')
 Array.from(list.children).forEach((button,j)=>button.setAttribute('aria-current',i===j))
 const selected=list.children[i]
 if(selected&&!list.matches(':hover,:focus-within')){
  const y=selected.offsetTop
  if(y<list.scrollTop||y+selected.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=y-list.clientHeight/3
 }
}
function followVideo(event){
 const frame=el('player').querySelector('iframe')
 if(!frame||event.source!==frame.contentWindow||event.origin!==new URL(frame.src).origin)return
 if(Number.isFinite(event.data?.sapereTime))highlight(event.data.sapereTime)
}
function buildGuide(frame,url){
 const list=el('markers'),filters=document.querySelectorAll('.filter button')
 const buttons=moments.map(([time,label,icon])=>{
  const b=document.createElement('button')
  b.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+drawings[icon||'talk']+'"/></svg><span>'+label+'</span><time>'+stamp(time)+'</time>'
  b.onclick=()=>{
   frame.contentWindow.postMessage({sapereSeek:time},new URL(url).origin)
   highlight(time)
  }
  return b
 })
 list.replaceChildren(...buttons)
 filters.forEach((f,i)=>f.onclick=()=>{
  onlyFood=i===1
  filters.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
  buttons.forEach((btn,j)=>btn.hidden=onlyFood&&(!moments[j][2]||moments[j][2]==='wine'))
  list.scrollTop=0
  activeIndex=-2
  highlight(position)
 })
 position=0
 filters[0].click()
 window.addEventListener('message',followVideo)
}

// Keep the same illustrated mascot when it runs away.
function sprint(direction,artwork,finish){
 const rig=document.createElement('div')
 rig.className='running-mascot'
 for(const part of ['body','leg-left','leg-right']){
  const img=new Image()
  img.src=artwork;img.alt='';img.className=part
  rig.append(img)
 }
 const originalDirection=artwork===poses[0].src?-1:1
 rig.style.scale=direction===originalDirection?'1 1':'-1 1'
 visitor.replaceChildren(rig)
 const animation=visitor.animate([
  {transform:'translateX(0)',opacity:1},
  {transform:'translateX('+direction*200+'px)',opacity:1,offset:.75},
  {transform:'translateX('+direction*260+'px)',opacity:0}
 ],{duration:1100,easing:'ease-in'})
 const colorTimer=setInterval(setVisitorColor,40)
 animation.onfinish=()=>{clearInterval(colorTimer);finish()}
}

// Lock background scrolling while either modal is open.
const modalObserver=new MutationObserver(()=>document.body.classList.toggle('modal-open',!!document.querySelector('dialog[open]')))
document.querySelectorAll('dialog').forEach(dialog=>modalObserver.observe(dialog,{attributes:true,attributeFilter:['open']}))

// Keep the navigation compact and identify the section at the top of the viewport.
const header=document.querySelector('header')
const sectionLinks=[...document.querySelectorAll('#links a')]
const sections=sectionLinks.map(link=>document.querySelector(link.getAttribute('href')))
function updateNavigation(){
 const position=window.scrollY
 header.classList.toggle('scrolled',position>80)
 const marker=header.getBoundingClientRect().bottom+24
 let active=-1
 sections.forEach((section,index)=>{if(section.getBoundingClientRect().top<=marker)active=index})
 sectionLinks.forEach((link,index)=>{
  if(index===active)link.setAttribute('aria-current','location')
  else link.removeAttribute('aria-current')
 })
 const indicator=el('current-section')
 indicator.textContent=active<0?'':sectionLinks[active].textContent
 indicator.parentElement.style.setProperty('--section-position',Math.max(0,active)*100/Math.max(1,sections.length-1)+'%')
 indicator.parentElement.style.setProperty('--section-shift',-Math.max(0,active)*100/Math.max(1,sections.length-1)+'%')
 indicator.parentElement.classList.toggle('has-section',active>=0)

}
window.addEventListener('scroll',updateNavigation,{passive:true})
window.addEventListener('resize',updateNavigation)
updateNavigation()

// A brief greeting from behind the title while the cover is visible.
const logoStage=document.querySelector('.logo-stage')
let logoInView=false
let peekTimer
function scheduleLogoPeek(delay){
 clearTimeout(peekTimer)
 if(!logoInView||reduced.matches||document.hidden)return
 peekTimer=setTimeout(()=>{
  if(!logoInView||reduced.matches||document.hidden||document.querySelector('dialog[open]')){
   scheduleLogoPeek(4000)
   return
  }
  logoStage.classList.add('is-peeking')
 },delay)
}
new IntersectionObserver(([entry])=>{
 logoInView=entry.isIntersecting
 if(logoInView)scheduleLogoPeek(3500)
 else{
  clearTimeout(peekTimer)
  logoStage.classList.remove('is-peeking')
 }
},{threshold:.6}).observe(logoStage)
logoStage.querySelector('.logo-peek').addEventListener('animationend',()=>{
 logoStage.classList.remove('is-peeking')
 scheduleLogoPeek(20000)
})
document.addEventListener('visibilitychange',()=>scheduleLogoPeek(3500))
reduced.addEventListener('change',()=>{
 if(reduced.matches)logoStage.classList.remove('is-peeking')
 scheduleLogoPeek(3500)
})
