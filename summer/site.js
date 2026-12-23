const $=s=>document.querySelector(s)
function route(){
 const id=location.hash==='#list'?'#books':['#member','#books'].includes(location.hash)?location.hash:'#new'
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!=='page-'+id.slice(1))
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash===id?'page':'false'))
 document.title=$('nav [aria-current=page]').textContent+'｜夏日回聲・潮汐漫畫'
 if(location.hash==='#list'){ $('#list').focus(); $('#list').scrollIntoView() }
 else scrollTo(0,0)
}
onhashchange=route
route()
const number=n=>String(n).padStart(2,'0')
$('.intro small').textContent='夏季短篇連載　／　全'+new Intl.NumberFormat('zh-TW-u-nu-hanidec').format(story.length)+'話'
story.forEach(({title},i)=>{
 const b=document.createElement('button')
 b.textContent=number(i+1)+'　　 '+title
 b.onclick=()=>read(i)
 $('#chapters').append(b)
})
function read(i){
 $('#num').textContent='夏日回聲　／　'+number(i+1)+' ／ '+number(story.length)
 $('#part').textContent=story[i].title
 $('#lines').innerHTML=story[i].lines.join('<br>')
 $('#prev').hidden=i===0
 $('#prev').onclick=()=>read(i-1)
 $('#next').textContent=i===story.length-1?'讀完了　關閉':'下一話　→'
 $('#next').onclick=()=>i===story.length-1?$('dialog').close():read(i+1)
 if(!$('dialog').open)$('dialog').showModal()
 $('#part').setAttribute('tabindex','-1')
 $('#part').focus()
}
function claimed(saved){
 $('#claim').disabled=true
 $('#copy').hidden=false
 $('#claim').textContent='已領取 ✓'
 $('#message').textContent='示範券 SUMMER50 · 8 月 8 日到期'+(saved?'':'（僅本次有效）')
}
$('#claim').onclick=()=>{
 try{localStorage.setItem('tide-demo-v1','yes');claimed(true)}catch{claimed(false)}
}
try{if(localStorage.getItem('tide-demo-v1'))claimed(true)}catch{}
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText('SUMMER50')
  $('#message').textContent='已複製 SUMMER50，8 月 8 日到期。'
 }catch{
  $('#message').textContent='請手動複製券號 SUMMER50，8 月 8 日到期。'
 }
}
new MutationObserver(()=>{
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#lines').animate([{opacity:.2,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350})
}).observe($('#lines'),{childList:true})
