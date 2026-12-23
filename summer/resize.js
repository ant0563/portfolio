const lab=document.querySelector('.lab')
const base=lab.dataset.base
lab.innerHTML=`<div class="switches"><button>新作上市</button><button>會員優惠</button><button>父親節書展</button></div>
<div class="proof"><a><img></a></div>
<label>預覽寬度 <output></output><input type="range" value="1200" min="320" max="1200" step="10" aria-label="橫幅預覽寬度"></label>
<div class="sizeswitch"><button>640 × 320</button><button>1200 × 400</button><button aria-pressed="false">檢視原尺寸</button></div>
<p>拖曳到 700 px 以下會換成手機圖。原尺寸可左右捲動，點圖進入活動。</p>`
const range=lab.querySelector('input'),screenBox=lab.querySelector('.proof'),img=screenBox.querySelector('img'),link=img.parentNode,tabs=lab.querySelectorAll('.switches button'),sizes=lab.querySelectorAll('.sizeswitch button')
let campaign=Number(lab.dataset.campaign||0),actual=false
function update(){
 const width=+range.value,narrow=width<=700
 const file=base+'banner'+(campaign+1)+(narrow?'-small':'')+'.png'
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===campaign))
 sizes[2].setAttribute('aria-pressed',actual)
 sizes[2].textContent=actual?'縮回預覽':'檢視原尺寸'
 lab.querySelector('output').textContent=width+' px'
 link.href=base+'index.html#'+['new','member','books'][campaign]
 img.alt='前往'+tabs[campaign].textContent
 if(img.getAttribute('src')!==file){
  img.src=file
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{clipPath:'inset(0 18% 0 0)'},{clipPath:'inset(0)'}],{duration:340,easing:'ease-out'})
 }
 link.style.width=actual?(narrow?640:1200)+'px':Math.min(100,width/(innerWidth<760?6.4:12))+'%'
 screenBox.scrollLeft=0
}
range.value=innerWidth<760?640:1200
range.oninput=()=>{actual=false;update()}
tabs.forEach((b,i)=>b.onclick=()=>{campaign=i;update()})
sizes[0].onclick=()=>{actual=false;range.value=640;update()}
sizes[1].onclick=()=>{actual=false;range.value=1200;update()}
sizes[2].onclick=()=>{actual=!actual;if(actual)range.value=range.value<=700?640:1200;update()}
update()
