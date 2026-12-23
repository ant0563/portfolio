const views=[
 ['外觀','轉角玻璃','42% 61%','木牆往外伸出一段，底下的玻璃轉角收進陰影。'],
 ['餐廳','踏板與桌沿','33% 48%','黑色的樓梯斜穿過灰牆，在餐桌邊收成第二條水平線。'],
 ['起居','落地窗框','18% 36%','看左邊一排窗框。往遠處數，豎線的間距一格格縮短。'],
 ['書房','牆上的畫','44% 31%','同樣大小的畫框排成四列，光從右側照進來，框下的影子也跟著錯開。']]
const large=q('#large'),focusButton=q('#focus'),split=q('#split')
function detail(on){
 const [room,label,origin,note]=views[n]
 large.style.setProperty('--focus',origin)
 large.style.setProperty('--zoom',on?'2.1':'1')
 focusButton.textContent=on?'回到全景':'近看'+label+' ＋'
 focusButton.setAttribute('aria-pressed',on)
 q('#caption').textContent=room+'　／　'+(on?label:'全景')
 q('article p').textContent=on?note:entries[n][3]
}
function reveal(){
 detail(false)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const element of [large,q('dialog img')])element.animate([{clipPath:'inset(0 75% 0 0)'},{clipPath:'inset(0)'}],{duration:520,easing:'cubic-bezier(.22,.65,.23,1)'})
  q('h2').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1}],{duration:460})
 }
}
split.oninput=()=>{large.style.setProperty('--cut',split.value+'%');q('#rule').hidden=+split.value===0||+split.value===100;split.setAttribute('aria-valuetext','黑白佔 '+split.value+'%')}
focusButton.onclick=()=>detail(focusButton.getAttribute('aria-pressed')!=='true')
let start
large.ontouchstart=e=>start=e.touches[0].clientX
large.ontouchend=e=>{const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>55){if(e.cancelable)e.preventDefault();show(n+(delta<0?1:-1))}}
split.oninput();reveal()
