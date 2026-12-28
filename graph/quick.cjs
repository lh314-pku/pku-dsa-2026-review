module.exports=function quick(raw,ids){
 const sections=raw.split(/^## /m).slice(1).map(s=>{
  const [title,...rows]=s.trim().split('\n'),n=title.split(' ')[0]
  return {title,n,body:rows.filter(Boolean).map(row=>{
   const [,id,name,detail]=row.match(/^(\w+) (.+?)　(.+)$/)
   if(!ids.includes(id))throw Error('unknown lesson '+id)
   return '<div><dt><a href="./index.html#'+id+'">'+name+'</a></dt><dd>'+detail+'</dd></div>'
  }).join('')}
 })
 return String.raw`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>图论公式与概念速查 · 单元 6–14</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:990px;padding:0 4vw 5em;color:#202725;background:white;font:16px/1.65 system-ui,"Microsoft YaHei",sans-serif}
a{color:#075d53;text-underline-offset:3px}h1,h2{font-family:"Songti SC",SimSun,serif}h1{font-size:clamp(24px,4vw,34px);margin:12px 0 0}
p{margin:5px 0;color:#495451;font-size:14px}header{padding-top:16px;font-size:14px}
nav{display:flex;flex-wrap:wrap;align-items:center;gap:5px 16px;background:inherit;position:sticky;top:0;border-bottom:1px solid;padding:10px 0;z-index:1}
nav a{font-size:14px;white-space:nowrap}input{font:inherit;border:1px solid #888;padding:5px 9px;background:inherit;color:inherit;min-width:0;max-width:100%;flex:1 1 183px}
section{scroll-margin-top:110px}h2{font-size:21px;margin:22px 0 2px}dl,dd{margin:0}dl>div{display:grid;grid-template-columns:11em 1fr;gap:0 16px;padding:9px 0;border-top:1px solid #ccd4d0;overflow-wrap:anywhere}dt{font-weight:600}dt a{text-decoration:none}a:hover{text-decoration:underline}sup,sub{line-height:0}[hidden]{display:none}
@media(max-width:650px){dl>div{display:block}input{flex-basis:100%}section{scroll-margin-top:150px}nav{column-gap:13px}dt{margin-bottom:3px}}
@media(prefers-color-scheme:dark){body{background:#1c201f;color:#eee}a{color:#9cdecf}p{color:#ccc}dl>div{border-color:#48504e}}
@media print{nav,header{display:none}body{font-size:10pt;padding:0}dl>div{break-inside:avoid;padding:3px 0}h2{break-after:avoid}a{color:inherit}}
</style>
<header><a href="./index.html">← 图论讲义</a>　<a href="./index.html#past">往年题与解析</a>　<a href="../index.html">复习首页</a></header>
<h1>图论公式与概念速查</h1>
<p>n 为点数，m 为边数，p 为连通分支数。δ、Δ 分别表示最小度和最大度。点击概念名可回看推导和例题。</p>
<nav aria-label="跳到单元">${sections.map((x,i)=>'<a href="#u'+x.n+'">'+x.n+' '+['概念','连通','遍历','树','矩阵','平面','着色','匹配','算法'][i]+'</a>').join('')}<input type="search" aria-label="查找公式与概念" placeholder="查找公式、定理或符号"></nav>
<p id="empty" hidden>没有匹配的条目，请换个关键词或清空搜索框。</p>
${sections.map(x=>'<section id="u'+x.n+'"><h2>'+x.title+'</h2><dl>'+x.body+'</dl></section>').join('')}
<script>
const field=document.querySelector('input'),norm=s=>s.toLowerCase().replace(/\s/g,'').replaceAll('哈密尔顿','哈密顿').replaceAll('霍尔','hall').replaceAll('欧拉路','欧拉').replaceAll('最小生成树','最小树')
function filter(){
 const q=norm(field.value)
 for(const s of document.querySelectorAll('section')){
  const match=norm(s.querySelector('h2').textContent).includes(q)
  for(const row of s.querySelectorAll('dl>div'))row.hidden=!match&&!norm(row.textContent).includes(q)
  s.hidden=!s.querySelector('dl>div:not([hidden])')
 }
 document.getElementById('empty').hidden=!!document.querySelector('section:not([hidden])')
}
field.oninput=()=>{filter();scrollTo(0,0)}
document.querySelector('nav').onclick=e=>{if(e.target.closest('a')){field.value='';filter()}}
filter()
</script></html>`
}
