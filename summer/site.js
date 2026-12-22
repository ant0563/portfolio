const $=s=>document.querySelector(s)
function route(){
 const id=location.hash==='#list'?'#books':['#member','#books'].includes(location.hash)?location.hash:'#new'
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!=='page-'+id.slice(1))
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash===id?'page':'false'))
 document.title=$('nav [aria-current=page]').textContent+'｜夏日回聲・潮汐漫畫'
 if(location.hash==='#list') $('#list').scrollIntoView()
 else scrollTo(0,0)
}
onhashchange=route
route()
story.forEach(({title},i)=>{
 const b=document.createElement('button')
 b.textContent='0'+(i+1)+'　　 '+title
 b.onclick=()=>read(i)
 $('#chapters').append(b)
})
function read(i){
 $('#num').textContent='夏日回聲　／　0'+(i+1)+' of 03'
 $('#part').textContent=story[i].title
 $('#lines').innerHTML=story[i].lines.join('<br>')
 $('#next').textContent=i===2?'讀完了　關閉':'下一話　→'
 $('#next').onclick=()=>i===2?$('dialog').close():read(i+1)
 if(!$('dialog').open)$('dialog').showModal()
 $('#part').setAttribute('tabindex','-1')
 $('#part').focus()
}
function claimed(saved){
 $('#claim').disabled=true
 $('#claim').textContent='已領取 ✓'
 $('#message').textContent='示範券 SUMMER50 · 8 月 8 日到期'+(saved?'':'（僅本次有效）')
}
$('#claim').onclick=()=>{
 try{localStorage.setItem('tide-demo-v1','yes');claimed(true)}catch{claimed(false)}
}
try{if(localStorage.getItem('tide-demo-v1'))claimed(true)}catch{}
