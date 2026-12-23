const tables=[
 ['A','窗邊雙人桌',2,'窗前光線明亮，適合想坐在一起慢慢聊天的兩位。',115,98],
 ['B','內側四人桌',4,'離出入口較遠，四人可以同桌，方便照顧同行的小朋友。',364,98],
 ['C','靠牆四人桌',4,'桌旁有一排長椅，鄰近入口，進出時不用穿過整個用餐區。',248,272]]
const options=q('#options'),plan=q('#plan'),size=q('#size')
let chosen=0
function chairs(x){return 'M'+(x-16)+' -39 v-21 h32 v21'}
tables.forEach(([id,label,max,desc,x,y],i)=>{
 const btn=document.createElement('button')
 btn.type='button';btn.innerHTML=id+'　'+label+'<span>最多 '+max+' 位</span>'
 options.append(btn)
 const edge=max===2?44:77,d=max===2?chairs(0):chairs(-38)+chairs(38)
 plan.insertAdjacentHTML('beforeend','<g class="desk" transform="translate('+x+' '+y+')" fill="none" stroke="currentColor" stroke-width="2"><path d="'+d+'"/><rect x="'+(-edge)+'" y="-33" width="'+(edge*2)+'" height="66" fill="#fbf2e1"/><text text-anchor="middle" y="6" stroke="none">'+id+'　'+max+' 位</text><g transform="rotate(180)"><path d="'+d+'"/></g></g>')
 btn.onclick=plan.lastElementChild.onclick=()=>{if(!btn.disabled){chosen=i;update()}}
})
function seating(){
 size.value=people.value
 if(tables[chosen][2]<+size.value)chosen=1
 ;[...options.children].forEach((b,i)=>{
 b.disabled=tables[i][2]<+size.value;b.setAttribute('aria-pressed',chosen===i)
 const table=plan.querySelectorAll('.desk')[i]
 table.classList.toggle('selected',i===chosen);table.classList.toggle('disabled',b.disabled)})
 q('#note').textContent=tables[chosen][3]
 q('#seatSummary').textContent='座位偏好　'+tables[chosen][1]
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)q('#note').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1}],{duration:420})
}
size.onchange=()=>{people.value=size.value;update()}
seating()
