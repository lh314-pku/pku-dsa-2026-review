const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const articles=all('article'),lessons=all('section'),toc=one('#contents'),side=one('#side'),modal=one('#finder'),term=one('#term'),out=one('#results')
const title=s=>s.querySelector('h2').textContent, pick=id=>lessons.find(s=>s.id===id)
const storeKey='graph-2026-v1'
let state={marks:{}}
try{const old=JSON.parse(localStorage.getItem(storeKey));if(old?.marks)state=old}catch{}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify(state))}
 catch{one('.sidetip').textContent='浏览器未允许保存，进度本次有效'}
}
function theme(){
 document.documentElement.classList.toggle('dark',!!state.dark)
 one('#mode').textContent=state.dark?'浅色':'深色'
}
one('#mode').onclick=()=>{state.dark=!state.dark;theme();save()}
theme()
all('.demo').forEach(initDemo)
let article,visible=[],anchor
function showMarks(){
 for(const s of lessons){
   const now=state.marks[s.id]
   s.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(now===b.dataset.state)))
   const badge=toc.querySelector('a[href="#'+s.id+'"] b')
   if(badge)badge.textContent=now==='retry'?'↺':now==='done'?'✓':''
 }
 const done=lessons.filter(s=>state.marks[s.id]==='done').length
 const chDone=visible.filter(s=>state.marks[s.id]==='done').length
 one('#progress').textContent=`全书 ${done}/${lessons.length} 节 · 本章 ${chDone}/${visible.length}`
 one('progress').value=done
 one('#again').textContent='再练 '+lessons.filter(s=>state.marks[s.id]==='retry').length
}
function track(){
 const offset=one('header').offsetHeight+45
 const current=visible.filter(s=>s.getBoundingClientRect().top<=offset).at(-1)||visible[0]
 if(anchor!==current){
   anchor=current
   toc.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+anchor.id))
   const active=toc.querySelector('.active')
   if(active&&side.clientHeight){
     const r=active.getBoundingClientRect(),box=side.getBoundingClientRect()
     if(r.top<box.top||r.bottom>box.bottom)side.scrollTop+=r.top-box.top-side.clientHeight/3
   }
 }
 one('#up').hidden=scrollY<400
 const bar=one('#readbar')
 if(bar){
   const max=document.documentElement.scrollHeight-innerHeight
   bar.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%'
 }
}
function syncToggleQuiz(){
 const btn=one('#toggleAllQuiz')
 if(!btn||!article)return
 const qs=[...article.querySelectorAll('.quiz')]
 btn.disabled=!qs.length
 const allOpen=qs.length>0&&qs.every(q=>q.open)
 btn.textContent=allOpen?'收起本章解析':'展开本章解析'
}
// Some exercises share one figure, matrix or edge list above the questions.
function positionQuiz(quiz){
 if(!/^(P19|P23|P25|P4[7-9]|P50|S0[1-3])$/.test(quiz.id)){
   quiz.scrollIntoView({block:'start'})
   return
 }
 let given=quiz.previousElementSibling
 while(given?.matches('.quiz'))given=given.previousElementSibling
 if(!given)return quiz.scrollIntoView({block:'start'})
 const top=one('header').offsetHeight+14
 const bottom=quiz.querySelector('summary').getBoundingClientRect().bottom
 const start=given.getBoundingClientRect().top-top
 const end=Math.min(bottom-innerHeight+20,quiz.getBoundingClientRect().top-top)
 window.scrollBy(0,Math.max(start,end))
}
function render(){
 const target=document.getElementById(location.hash.slice(1))
 const quiz=target?.matches('details.quiz')?target:null
 const s=quiz?.closest('section')||pick(location.hash.slice(1))||lessons[0]
 article=s.closest('article')
 visible=[...article.querySelectorAll('section')]
 articles.forEach(a=>a.hidden=a!==article)
 one('#sideHead strong').textContent=article.dataset.name+'　/　'+visible.length+' 节'
 toc.innerHTML=visible.map(a=>`<a href="#${a.id}"><small>${a.dataset.num.padStart(2,'0')}</small><span>${a.dataset.kind==='★'?'<i>★ </i>':''}${title(a)}</span><b></b></a>`).join('')
 for(const link of all('#tabs a')){
    const active=link.dataset.ch===article.dataset.ch
    link.classList.toggle('active',active)
    if(active){
      link.setAttribute('aria-current','page')
      const nav=one('#tabs')
      nav.scrollLeft+=link.getBoundingClientRect().left-nav.clientWidth/2+link.clientWidth/2
    }else link.removeAttribute('aria-current')
 }
 side.classList.remove('open')
 anchor=null
 document.title=article.dataset.name+' · 图论入门与复习'
 one('#up').href='#'+visible[0].id
 showMarks()
 syncToggleQuiz()
 if(quiz)positionQuiz(quiz)
 else if(s===visible[0]) window.scrollTo(0,0)
 else s.scrollIntoView({block:'start'})
 track()
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
addEventListener('hashchange',render)
addEventListener('scroll',track,{passive:true})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&!e.ctrlKey&&!e.metaKey){
    if(modal.open)modal.close()
    if(a.hash===location.hash){e.preventDefault();render()}
 }
 const mark=e.target.closest('button[data-state]')
 if(mark){
    const id=mark.closest('section').id,v=mark.dataset.state
    if(state.marks[id]===v)delete state.marks[id]
    else state.marks[id]=v
    save();showMarks()
 }
 if(!e.target.closest('#side,#catalog'))side.classList.remove('open')
})
one('#catalog').onclick=()=>side.classList.toggle('open')
one('#closeSide').onclick=()=>side.classList.remove('open')
const norm=s=>s.toLowerCase().replace(/\s/g,'').replace(/彼[得德]森/g,'彼得森').replace(/哈密尔顿/g,'哈密顿')
const searchData=lessons.map(s=>({s,txt:norm(s.textContent),heading:norm(title(s))}))
let filter=''
function list(){
 out.replaceChildren()
 const q=norm(term.value)
 const matched=q.match(/^(?:习题|作业)?(\d+)[.．](\d+)(?:$|[^0-9])/)
 const pastCode=q.match(/^(?:往年题|自拟题|练习)?([ps])(\d{1,2})$/)
 const exercise=pastCode?document.getElementById(pastCode[1].toUpperCase()+pastCode[2].padStart(2,'0'))
   :matched&&document.getElementById('q'+matched[1]+'_'+matched[2])
 if(exercise&&!filter){
    const a=document.createElement('a')
    a.href='#'+exercise.id
    const meta=document.createElement('small')
    meta.textContent=(pastCode?(pastCode[1]==='s'?'自拟练习':'往年题'):'指定作业')+'　·　直接定位到题目'
    a.append(meta,exercise.querySelector('summary').textContent)
    out.append(a)
 }
 const entries=searchData.filter(({s,txt})=>(
   (!filter||filter==='retry'&&state.marks[s.id]==='retry'||filter==='star'&&s.dataset.kind==='★')&&txt.includes(q)
 )).sort((a,b)=>Number(b.heading.includes(q))-Number(a.heading.includes(q)))
 for(const {s} of entries){
    const a=document.createElement('a')
    a.href='#'+s.id
    const meta=document.createElement('small')
    meta.textContent=s.closest('article').dataset.name+'　'+s.dataset.num+(s.dataset.kind==='★'?'　★ 优先':'')
    a.append(meta,title(s))
    if(q){
       const hit=[...s.querySelectorAll('p,h3,li,summary,tr,pre')].find(x=>norm(x.textContent).includes(q))
       if(hit){
         const preview=document.createElement('small')
         const line=hit.textContent.replace(/\s+/g,' ').trim()
         const start=Math.max(0,line.toLowerCase().indexOf(term.value.toLowerCase().trim())-14)
         preview.textContent=(start?'…':'')+line.slice(start,start+82)+(line.length>start+82?'…':'')
         a.append(preview)
       }
    }
    out.append(a)
 }
 if(!out.children.length)out.textContent=filter==='retry'&&!q?'还没有标记。遇到卡住的地方，点本节末尾的「再练」。':'没有匹配的小节，试试更短的关键词。'
 out.scrollTop=0
}
function openList(type=''){
 filter=type
 one('#label').textContent=type==='retry'?'再练清单':type==='star'?'建议优先复习':'搜索全书'
 term.value=''
 list()
 modal.showModal()
 term.focus()
}
one('#search').onclick=()=>openList()
one('#again').onclick=()=>openList('retry')
one('#star').onclick=()=>openList('star')
one('#toggleAllQuiz')?.addEventListener('click',()=>{
 if(!article)return
 const qs=[...article.querySelectorAll('.quiz')]
 const open=!qs.every(q=>q.open)
 qs.forEach(q=>q.open=open)
 syncToggleQuiz()
})
function drawQuiz(allQ){
 if(!allQ.length)return
 const pool=allQ.filter(q=>state.marks[q.closest('section')?.id]!=='done')
 const fresh=pool.length?pool:allQ
 const list=fresh.length>1?fresh.filter(q=>!q.id||'#'+q.id!==location.hash):fresh
 const picked=list[Math.floor(Math.random()*list.length)]
 picked.open=false
 const targetId=picked.id||picked.closest('section').id
 location.hash=targetId
 render()
 if(!picked.id)requestAnimationFrame(()=>picked.scrollIntoView({block:'center'}))
}
one('#randomQuiz').onclick=()=>drawQuiz(all('.quiz'))
one('#pastDraw').onclick=()=>drawQuiz(all('article[data-ch="past"] .quiz[id^="P"]'))
document.addEventListener('toggle',e=>{if(e.target.matches?.('.quiz'))syncToggleQuiz()},true)
term.oninput=list
term.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')out.querySelector('a')?.click()}
addEventListener('keydown',e=>{
 if(e.key==='Escape')side.classList.remove('open')
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!one('dialog[open]')){e.preventDefault();openList()}
})
const printing=one('#printing')
one('#print').onclick=()=>printing.showModal()
let closed
function before(){
 if(closed)return
 closed=all('.quiz:not([open])')
 closed.forEach(s=>s.open=true)
}
function after(){
 closed?.forEach(s=>s.open=false)
 closed=null
 document.body.classList.remove('all')
}
function printPage(full){
 printing.close()
 document.body.classList.toggle('all',full)
 before()
 window.print()
}
one('#current').onclick=()=>printPage(false)
one('#entire').onclick=()=>printPage(true)
addEventListener('beforeprint',before)
addEventListener('afterprint',after)
render()
addEventListener('load',()=>{const quiz=document.querySelector('.quiz:target');if(quiz)positionQuiz(quiz)})
