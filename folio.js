const q=s=>document.querySelector(s)
const rows=Array.from(document.querySelectorAll('.entry'))
const colors={
 comic:['#f8f6ef','#10213a'],brand:['#123f35','#f5c0a8'],motion:['#fac447','#1a2731'],ops:['#dbe7ff','#122f80'],
 fest:['#290761','#ecff45'],table:['#481127','#fff1d8'],space:['#edf4ff','#173eb5'],pay:['#154538','#ecf6c8'],
 deck:['#142f46','#ffb995'],card:['#fc4c28','#17150f'],catalog:['#424936','#faf1d9'],shop:['#202527','#ff9862']
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
function move(el,frames,duration=480){
 if(!reduce.matches)el.animate(frames,{duration,easing:'cubic-bezier(.2,.63,.3,1)'})
}
let order=[q('#comic'),...rows.filter(r=>r.id!=='comic')]
let at=0
function turn(by){
 at=(at+by+order.length)%order.length
 const row=order[at],title=row.querySelector('b').textContent
 const [paper,ink]=colors[row.id]
 q('main').style.setProperty('--paper',paper)
 q('main').style.setProperty('--title',ink)
 move(q('#hero img'),[{clipPath:by<0?'inset(0 0 0 85%)':'inset(0 85% 0 0)'},{clipPath:'inset(0)'}])
 move(q('#name'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}])
 q('#hero').href=q('#name').href=row.querySelector('a').href
 q('#hero img').src=row.querySelector('img').src
 q('#hero img').alt=title+'案例'
 q('#name').textContent=title+' ↗'
 q('#kind').textContent=row.querySelector('small').textContent
 q('#pos').textContent=String(at+1).padStart(2,'0')+' / '+order.length
}
q('#prev').onclick=()=>turn(-1)
q('#next').onclick=()=>turn(1)
q('figure').onkeydown=e=>{if(!e.altKey&&!e.metaKey){if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}}
const filters=document.querySelectorAll('.filter button')
function filter(i){
 filters.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 rows.forEach(row=>row.hidden=i!==0&&!row.dataset.tags.includes(String(i)))
 order=[q('#comic'),...rows.filter(r=>r.id!=='comic')].filter(r=>!r.hidden)
 at=0;turn(0)
 order.forEach((row,j)=>move(row,[{opacity:.15,transform:'translateY(14px)'},{opacity:1,transform:'none'}],300+30*j))
 q('.intro a').textContent='瀏覽'+filters[i].textContent+' '+order.length+' 件作品 ↓'
}
filters.forEach((button,i)=>button.onclick=()=>filter(i))
window.addEventListener('hashchange',()=>{const row=rows.find(r=>'#'+r.id===location.hash);if(row?.hidden){filter(0);row.scrollIntoView()}})
q('#copy').onclick=async()=>{
 const field=q('textarea')
 try{await navigator.clipboard.writeText(field.value);q('#copy').textContent='已複製詢價範本'}
 catch{field.hidden=false;field.select();q('#copy').textContent='請手動複製下方文字'}
}

let gesture
q('#hero').addEventListener('touchstart',e=>gesture=e.touches[0],{passive:true})
q('#hero').addEventListener('touchend',e=>{
 if(!gesture)return
 const t=e.changedTouches[0],dx=t.clientX-gesture.clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-gesture.clientY)){e.preventDefault();turn(dx<0?1:-1)}
 gesture=null
},{passive:false})
