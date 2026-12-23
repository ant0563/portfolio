const q=s=>document.querySelector(s)
const rows=Array.from(document.querySelectorAll('.entry'))
const order=[q('#comic'),...rows.filter(r=>r.id!=='comic')]
let at=0
function turn(by){
 at=(at+by+order.length)%order.length
 const row=order[at],title=row.querySelector('b').textContent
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
}
filters.forEach((button,i)=>button.onclick=()=>filter(i))
window.addEventListener('hashchange',()=>{const row=rows.find(r=>'#'+r.id===location.hash);if(row?.hidden){filter(0);row.scrollIntoView()}})
q('#copy').onclick=async()=>{
 const field=q('textarea')
 try{await navigator.clipboard.writeText(field.value);q('#copy').textContent='已複製詢價範本'}
 catch{field.hidden=false;field.select();q('#copy').textContent='請手動複製下方文字'}
}
