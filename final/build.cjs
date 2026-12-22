// Regenerate the portable page with Node 22+ and marked 17.
const fs = require('node:fs')
const {marked} = require('marked')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','').trim()
const chapters=[
 ['start','导读','从零开始','读懂考纲，学会在纸上跑算法。'],
 ['07','图','图','一张图上，先看谁能到达，再决定要让哪一种代价最小。'],
 ['08','内排序','内排序','跟踪记录怎样移动，数清一次比较、一次交换和一趟排序。'],
 ['09','外排序','文件与外排序','记录在内存中比赛，块在内存和磁盘之间往返。'],
 ['10','检索','检索','把一次查找走完，再计算所有情况的平均代价。'],
 ['11','索引','索引技术','把一个结点当作一整页，逐步画出关键码、指针和颜色的变化。'],
 ['12','高级结构','高级数据结构','从矩阵下标到树的旋转，先找出每一步必须保持的性质。'],
 ['paper','往年卷','历年题型与题解','按卷面日期查考点。2021 和 2022 两卷逐题讲解，另有五道外排序变式。'],
 ['replay','回放','回放索引与课堂练习','按章节找到要回听的片段，再用一道小题检查是否掌握。'],
 ['recap','速查','合卷速查与计划','看题眼，回忆第一步。需要重学的地方可以直接跳回讲解。']
].map(([id,short,title,desc],i)=>{
 const sections=read('notes/'+id+'.md').split(/^## /m).slice(1).map((part,j)=>{
 const [heading,...rest]=part.split('\n')
 const [,key,type,name,ref]=heading.match(/^(\w+) (\S) (.+?) \| (.+)$/)
 return {key,type,name,ref,raw:rest.join('\n').trim(),num:(i>=1&&i<=6?Number(id)+'.':'')+(j+1)}
 })
 return {id,short,title,desc,sections,n:i&&i<=6?id:''}
})
const sections=chapters.flatMap(c=>c.sections)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let questions=0
function content(s){
 const qu=[]
 const show=t=>marked.parse(t,{gfm:true}).replaceAll('<table>','<div class="tablebox" tabindex="0"><table>').replaceAll('</table>','</table></div>').replace(/<p>@demo (\w+)<\/p>/g,'<div class="demo" data-demo="$1"></div>')
 const parsed=show(s.replace(/^\?\?\? (.*)\n([\s\S]*?)^!!!$/gm,(_,q,a)=>{
   questions++
   const k=qu.push(`<details class="quiz"><summary>${esc(q)}</summary><div class="answer">${show(a)}</div></details>`)
   return '\n\n@question'+k+'\n\n'
 }))
 return parsed.replace(/<p>@question(\d+)<\/p>/g,(_,k)=>qu[k-1])
}
const badge={'★':'★ 重点','基':'基础','补':'补充','读':'导读','练':'真题'}
function page(c,i){
 let intro=i===0?`<div class="titleart">${read('cover.svg')}</div><div class="eyebrow">2026 秋　/　数据结构与算法 A</div>
 <h1>期末复习笔记</h1><p>从零开始学第 7–12 章，跟着例题走完每一步。</p>
 <div class="begin"><a class="solid" href="#tools">零基础开始　→</a><a href="#focus">课堂重点与练习</a><a href="#years">做往年卷 ↗</a><a href="review.pdf" download="数算A-2026秋-期末复习笔记.pdf">旧版 PDF ↓</a></div>`:
 `<div class="eyebrow">${i<=6?'CHAPTER　'+c.id:i===7?'PRACTICE　/　40':i===8?'LECTURES　/　2026':'REVIEW　/　06'}</div><h1>${c.title}</h1><p>${c.desc}</p>`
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
<title>数算 A · 期末复习笔记</title><meta name="theme-color" content="#8b1821">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Crect width='36' height='36' fill='%2394070a' rx='9'/%3E%3Ctext x='7' y='26' font-size='22' fill='white'%3E算%3C/text%3E%3C/svg%3E">
<style>${read('book.css')}</style></head>
<body><header><div class="bar">
 <a class="brand" href="#map"><b>算</b>数算 A <em>期末笔试</em></a>
 <button id="catalog" class="mobile">目录</button>
 <button id="search">搜索 <kbd>/</kbd></button><button id="mode">深色</button><button id="print">打印</button>
 <a class="old hub" href="../index.html">首页</a>
 <a class="old" href="../graph/index.html">图论笔记 ↗</a></div>
 <nav id="tabs" aria-label="章节">${nav}</nav><div id="readbar"></div></header>
<div class="layout">
 <aside id="side"><div id="sideHead"><strong>本章目录</strong><button class="mobile" id="closeSide">收起</button></div>
 <nav id="contents" aria-label="本章目录"></nav><div class="record"><span id="progress"></span><progress value="0" max="${sections.length}"></progress>
 <div><button id="again">再练清单</button><button id="star">全部重点</button></div>
 <div><button id="randomQuiz" class="subtle">随机抽题</button><button id="toggleAllQuiz" class="subtle">展开本章解析</button></div></div>
 <div class="sidetip">进度保存在此浏览器 · 首页可一键备份</div></aside>
 <main>${chapters.map(page).join('')}</main>
</div>
<dialog id="finder"><form method="dialog"><strong id="label">搜索全书</strong><button>关闭</button></form>
 <input id="term" type="search" autocomplete="off" placeholder="试试「墓碑」「分裂」「中转」" aria-label="搜索笔记">
 <div id="results"></div></dialog>
<dialog id="printing"><form method="dialog"><strong>打印或另存 PDF</strong><button>关闭</button></form>
 <p>打印时会自动展开答案。选择打印范围后，在系统对话框中选择打印机或另存为 PDF。也可以<a style="color:var(--red)" href="review.pdf" download="数算A-2026秋-期末复习笔记.pdf">下载扩写前的 58 节版 PDF</a>。</p>
 <div class="options"><button id="current">本章</button><button id="entire">全书</button></div></dialog>
<a id="up" href="#map" aria-label="回到本章开头">↑</a>
<script>${read('labs.js')}\n${read('guides.js')}\n${read('book.js')}</script>
</body></html>`.replaceAll('href="../','href="https://lh314-pku.github.io/pku-dsa-2026-review/')
const ids=Array.from(output.matchAll(/ id="([^"]+)"/g),m=>m[1])
if (ids.length!==new Set(ids).size) throw Error('duplicate id')
for (const [,id] of output.split('<script>')[0].matchAll(/href="#([^"]+)"/g)) if(!ids.includes(id)) throw Error(id)
if(/@question|\?\?\?|@demo|!!!/.test(output)) throw Error('markdown directive')
fs.writeFileSync('index.html',output)
console.log({sections:sections.length,questions,han:sections.reduce((a,s)=>a+(s.raw.match(/[\u4e00-\u9fff]/g)||[]).length,0),bytes:Buffer.byteLength(output)})
