const find=s=>document.querySelector(s)
const zoom=find('#zoom'),wheel=find('#tire'),range=find('#widthBar')
zoom.onclick=()=>{
 const on=find('.frame').classList.toggle('close')
 zoom.setAttribute('aria-pressed',on)
 zoom.innerHTML=on?'返回整車畫面 <span>−</span>':'放大輪槽與前輪 <span>＋</span>'
}
function draw(){
 const n=wheel.valueAsNumber,valid=wheel.validity.valid&&Number.isFinite(n)
 const drawn=valid&&n>=18&&n<=50
 find('#profile').style.opacity=drawn?1:0
 find('#mm').textContent=valid?n+' mm':'—'
 find('#mode').textContent=drawn?'胎寬對照　／　示意':'圖示範圍 18–50 mm'
 if(drawn){
 range.value=n
 const shape=find('#tireShape')
 shape.style.transform='scaleX('+n/30+')'
 shape.style.fill=n>=25&&n<=38?'#ff7637':'#aaa'
 find('#track').setAttribute('d','M'+(200-3*n)+' 42v-15h'+6*n+'v15')
 }
}
range.oninput=()=>{wheel.value=range.value;wheel.dispatchEvent(new Event('input'))}
wheel.addEventListener('input',draw)
draw()
for(const b of buttons)b.addEventListener('click',()=>{
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)find('#copy').animate([{transform:'translateX(20px)',opacity:.15},{transform:'translateX(0)',opacity:1}],{duration:300})
})
