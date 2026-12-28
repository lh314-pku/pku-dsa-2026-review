// Regenerate the portable page with Node 22+ and marked 17.
const fs = require('node:fs')
const {marked} = require('marked')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','').trim()
const chapters=[
 ['start','导读','从零开始','把一幅图读成一句话。'],
 ['06','概念','从点和边开始','先学会把图写下来、数清每一个端点，再判断两张图能否互相改名。'],
 ['07','连通','从通路到连通度','先问走不走得到，再问删几个点或几条边才走不到。'],
 ['08','遍历','欧拉图与哈密顿图','一笔画完所有边，和逐个拜访所有点，需要两套不同的判断方法。'],
 ['09','树','树与生成树','连通且没有圈，能推出多少条性质？从证明走到计数。'],
 ['10','矩阵','用矩阵描述图','把连接关系放进行和列，分别计算通路数、可达性和生成树数。'],
 ['11','平面','平面图与对偶','看清内外面和桥，学会用计数、结构或实际画法判断可平面性。'],
 ['12','着色','点、面、边的着色','先求至少需要几种颜色，再数给定颜色下有多少种方案。'],
 ['13','匹配','支配、覆盖、独立与匹配','每题先说清选谁、管谁，再看局部能否改进和全局是否最优。'],
 ['14','算法','图算法与网络','从一个具体目标选择算法，手算关键状态，解释为什么能停。'],
 ['work','作业','33 道指定习题','按教材题号编排。先读题意和提示，自己写下第一步，再展开推导。'],
 ['past','往年题','往年题与变式','50 道分题练习，另附 5 道自拟题补齐图算法。先独立作答，再展开看证明。'],
 ['replay','回放','课堂回放与复习路线','从课堂的一个问题出发，沿着证明的关键一步回到讲义。']
].map(([id,short,title,desc],i)=>{
 const sections=read('notes/'+id+'.md').split(/^## /m).slice(1).map((part,j)=>{
 const [heading,...rest]=part.split('\n')
 const [,key,type,name,ref]=heading.match(/^(\w+) (\S) (.+?) \| (.+)$/)
 return {key,type,name,ref,raw:rest.join('\n').trim(),num:(i>=1&&i<=9?Number(id)+'.':'')+(j+1)}
 })
 return {id,short,title,desc,sections,n:i&&i<=9?id:''}
})
const sections=chapters.flatMap(c=>c.sections)
// Link each question to the concept that supplies the first step of its solution.
const practice={
 havel:{P01:'简单图化',P02:'允许环与重边'},
 iso:{P03:'四点图分类',P04:'两弧有向图',P05:'三元集上的函数'},
 directed:{P06:'划分强分支'},cuts:{P07:'连通度与最小度',P50:'删点与边着色'},
 degree:{P08:'最小度保证连通'},distance:{P09:'分支与边数',P10:'补图直径'},
 euler:{P11:'竞赛图反例'},splice:{P12:'二进制圆环',P13:'字母轮盘'},
 ore:{P14:'向下取整的反例'},grin:{P15:'三连通够吗'},
 ham:{P16:'最长圈的后继'},prufer:{P17:'从编码读直径',P20:'删边与收缩'},
 basis:{P18:'圈秩与割集秩',P19:'四个回路、五个割集'},
 tournament:{P21:'分解完全图'},tree:{P22:'传消息的范围'},
 minors:{P23:'补回缺行数树'},inc:{P24:'两种矩阵的秩'},powers:{P25:'数有向回路'},
 face:{P26:'外面次数'},dual:{P27:'极大外平面图',P28:'对偶的度',P29:'嵌入与同构',P31:'自补且自对偶'},
 obstruction:{P30:'彼得森图的围长'},planar:{P47:'六点图的边数界'},
 polynomial:{P32:'二部图分情况',P33:'完全图接叶子',P48:'两格方框'},
 color:{P34:'最小度与色数',P37:'补图色数',P38:'同态与着色'},
 edgecolor:{P35:'边色数',P36:'双打赛程'},longest:{P39:'有向路径与着色'},
 cover:{P40:'两条等式'},sets:{P41:'完全二部图的五个数',P49:'从图中找覆盖'},
 tutte:{P42:'匹配判据',P45:'树的完美匹配'},enumerate:{P43:'极大与极小'},
 augment:{P44:'极大匹配的大小'},hall:{P46:'偏序与反链'},
 mst:{S01:'铺路与赶路'},postman:{S02:'走遍边与走遍点'},pert:{S03:'工期与最大流'},
 assign:{S04:'稳定与收益'},central:{S05:'用两个三角形算指标'}
}
const concepts=new Map()
for(const [key,items] of Object.entries(practice)){
 const section=sections.find(s=>s.key===key)
 if(!section)throw Error('missing section '+key)
 const entries=Object.entries(items)
 section.raw+='\n\n**'+(entries[0][0][0]==='S'?'自拟练习':'往年题练习')+'**　'+entries.map(([id,label])=>{
   if(concepts.has(id))throw Error('duplicate practice '+id)
   concepts.set(id,section)
   return '['+id+' '+label+'](#'+id+')'
 }).join('　')
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let questions=0
function content(s){
 const qu=[]
 const show=t=>marked.parse(t,{gfm:true}).replaceAll('<table>','<div class="tablebox" tabindex="0"><table>').replaceAll('</table>','</table></div>').replace(/<p>@demo (\w+)<\/p>/g,'<div class="demo" data-demo="$1"></div>')
 const parsed=show(s.replace(/^\?\?\? (.*)\n([\s\S]*?)^!!!$/gm,(_,q,a)=>{
   questions++
   const number=q.match(/^(\d+)[.](\d+)　/)
   const past=q.match(/^([PS]\d\d)　/)
   if(past){
     const topic=concepts.get(past[1])
     if(!topic)throw Error('missing topic '+past[1])
     a+='\n\n[回到讲义 · '+topic.num+' '+topic.name+'](#'+topic.key+')'
   }
   const id=number?' id="q'+number[1]+'_'+number[2]+'"':past?' id="'+past[1]+'"':''
   const k=qu.push(`<details class="quiz"${id}><summary>${esc(q)}</summary><div class="answer">${show(a)}</div></details>`)
   return '\n\n@question'+k+'\n\n'
 }))
 return parsed.replace(/<p>@question(\d+)<\/p>/g,(_,k)=>qu[k-1])
}
const badge={'★':'★ 优先','基':'基础','补':'补充','读':'导读','练':'练习'}
const routes={
 '06':['past6','可图化与函数图'], '07':['past7','删点与补图直径'],
 '08':['past8','圆环与最长圈'], '09':['past9','树的编码、割集和传播'],
 '10':['past10','矩阵数树和回路'], '11':['past11','平面性与对偶'],
 '12':['past12','双打排程与色多项式'], '13':['past13','五种数与匹配判据'],
 '14':['past14','五道图算法综合题']
}
function page(c,i){
 let intro=i===0?`<div class="titleart">${read('cover.svg')}</div><div class="eyebrow">2026 秋　/　集合论与图论</div>
 <h1>图论入门与复习</h1><p>教学单元 6–14　·　从第一张图到第一份证明</p>
 <div class="begin"><a class="solid" href="#tools">零基础开始　→</a><a href="#past">往年题 ↗</a><a href="#hw7">33 道作业 ↗</a><a href="#mock">合卷自测 ↗</a><a href="review.pdf" download="图论入门与复习-2026秋.pdf">旧版 PDF ↓</a></div>`:
 `<div class="eyebrow">${i<=9?'UNIT　'+c.id:c.id==='work'?'PRACTICE　/　33':c.id==='past'?'PRACTICE　/　50 + 5':'LECTURES　/　2026'}</div><h1>${c.title}</h1><p>${c.desc}</p>`
 if(routes[c.id]){
   const [id,label]=routes[c.id]
   intro+=`<div class="begin"><a href="#${id}">${c.id==='14'?'自拟练习':'往年题'}　·　${label} →</a></div>`
 }
 if(c.id==='past')intro+='<div class="begin"><button id="pastDraw">随机抽一道往年题</button><a href="#pastMix">两张综合图 →</a><a href="#past14">补练图算法 →</a></div>'
 return `<article data-ch="${c.id}" data-name="${c.title}">
  <div class="intro ${i===0?'hero':''}">${intro}</div>
  ${c.sections.map(s=>`<section id="${s.key}" data-kind="${s.type}" data-num="${s.num}">
   <div class="tagline"><span class="tag">${badge[s.type]}</span><span>${s.num.toString().padStart(2,'0')}</span><a href="#${s.key}" aria-label="定位本节">#</a></div>
   <h2>${s.name}</h2><div class="ref">${s.ref}</div>
   <div class="lesson">${content(s.raw)}</div>
   <div class="mark"><span>这一节学得怎样？</span><button data-state="retry">再练</button><button data-state="done">已掌握</button></div>
  </section>`).join('')}
  <nav class="ends">${i>0?`<a href="#${chapters[i-1].sections[0].key}">←　${chapters[i-1].title}</a>`:''}
  ${i+1<chapters.length?`<a href="#${chapters[i+1].sections[0].key}">下一章　${chapters[i+1].title} →</a>`:'<a href="#map">回到导读 ↑</a>'}</nav></article>`
}
const nav=chapters.map((c,i)=>`<a data-ch="${c.id}" href="#${c.sections[0].key}">${c.n?`<small>${c.n}</small>`:""}${c.short}</a>`).join('')
const output=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>集合论与图论 · 图论入门与复习</title><meta name="theme-color" content="#08685e">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Crect width='36' height='36' fill='%2308685e' rx='9'/%3E%3Ctext x='7' y='26' font-size='22' fill='white'%3E图%3C/text%3E%3C/svg%3E">
<style>${read('book.css')}</style></head>
<body><header><div class="bar">
 <a class="brand" href="#map"><b>图</b>图论 <em>集合论与图论</em></a>
 <button id="catalog" class="mobile">目录</button>
 <button id="search">搜索 <kbd>/</kbd></button><button id="mode">深色</button><button id="print">打印</button>
 <a class="old hub" href="../index.html">首页</a>
 <a class="old" href="../final/index.html">数算笔试 ↗</a></div>
 <nav id="tabs" aria-label="章节"><a href="quick.html">公式速查</a>${nav}</nav><div id="readbar"></div></header>
<div class="layout">
 <aside id="side"><div id="sideHead"><strong>本章目录</strong><button class="mobile" id="closeSide">收起</button></div>
 <nav id="contents" aria-label="本章目录"></nav><div class="record"><span id="progress"></span><progress value="0" max="${sections.length}"></progress>
 <div><button id="again">再练清单</button><button id="star">优先复习</button></div>
 <div><button id="randomQuiz" class="subtle">随机抽题</button><button id="toggleAllQuiz" class="subtle">展开本章解析</button></div></div>
 <div class="sidetip">进度保存在此浏览器 · 首页可一键备份</div></aside>
 <main>${chapters.map(page).join('')}</main>
</div>
<dialog id="finder"><form method="dialog"><strong id="label">搜索全书</strong><button>关闭</button></form>
 <input id="term" type="search" autocomplete="off" placeholder="试试「割点」、作业 8.7 或往年题 P19" aria-label="搜索笔记">
 <div id="results"></div></dialog>
<dialog id="printing"><form method="dialog"><strong>打印或另存 PDF</strong><button>关闭</button></form>
 <p>打印时会自动展开答案。选择打印范围后，在系统对话框中选择打印机或另存为 PDF。也可以<a style="color:var(--red)" href="review.pdf" download="图论入门与复习-2026秋.pdf">下载不含往年题的旧版 PDF</a>。</p>
 <div class="options"><button id="current">本章</button><button id="entire">全书</button></div></dialog>
<a id="up" href="#map" aria-label="回到本章开头">↑</a>
<script>${read('labs.js')}\n${read('book.js')}</script>
</body></html>`.replaceAll('href="../','href="https://lh314-pku.github.io/pku-dsa-2026-review/')
const ids=Array.from(output.matchAll(/ id="([^"]+)"/g),m=>m[1])
if (ids.length!==new Set(ids).size) throw Error('duplicate id')
for (const [,id] of output.split('<script>')[0].matchAll(/href="#([^"]+)"/g)) if(!ids.includes(id)) throw Error(id)
if(/@question|\?\?\?|@demo|!!!/.test(output)) throw Error('markdown directive')
fs.writeFileSync('index.html',output)
fs.writeFileSync('quick.html',require('./quick.cjs')(read('notes/quick.md'),sections.map(s=>s.key)))
console.log({sections:sections.length,questions,han:sections.reduce((a,s)=>a+(s.raw.match(/[\u4e00-\u9fff]/g)||[]).length,0),bytes:Buffer.byteLength(output)})
