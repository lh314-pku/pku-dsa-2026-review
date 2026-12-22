// Each frame shows the state after the action in its caption.
const labs = {}
const cells=(arr,hot=[],label=i=>i)=>'<div class="cells">'+arr.map((v,i)=>`<div class="cell ${hot.includes(i)?'hot':''}"><small>${label(i)}</small><b>${v}</b></div>`).join('')+'</div>'
function series(key,title,rows){
  labs[key]={title,steps:rows.map(([a,h,text])=>[cells(a,h),text])}
}
series('shell','增量与分组',[
 [['36甲',82,15,67,49,23,91,58,'36乙',7],[0,5],'g=5 时先看下标 0、5。36甲 与 23 要换位。'],
 [[23,82,15,'36乙',7,'36甲',91,58,67,49],[3,5],'g=5 结束。36乙 已越过 36甲。'],
 [[7,'36乙',15,'36甲',23,49,67,58,91,82],[0,2,4,6,8],'g=2 结束，偶数格读作 7、15、23、67、91。奇数格也已各自有序。'],
 [[7,15,23,'36乙','36甲',49,58,67,82,91],[3,4],'g=1 结束。最后一趟稳定，但已经颠倒的 36 不会自动换回来。']
])
{
 const a=[43,18,65,27,52,9,34,71,26,60,15,40]
 const rows=[[[...a],[11],'轴值 40 暂居末尾，扫描前 11 个位置。']]
 let b=0
 for(let j=0;j<a.length;j++){
    if(a[j]>40)continue
    const v=a[j]
    ;[a[j],a[b]]=[a[b],a[j]]
    rows.push([[...a],[b,j],j===11?'交换轴值与下标 6 的记录。左边 6 项，右边 5 项，两边内部仍可无序。':`扫描到下标 ${j} 的 ${v}，与下标 ${b} 交换。现在最左边 ${b+1} 项均不大于 40。`])
    b++
 }
 series('quick','Lomuto 实际交换',rows)
}
series('loser','败者树数组 L',[
 [[6,2,4,8,1,3,5,7],[0],'L[0]=6，冠军 R6 的队首为 4。其他格存败者的路号。'],
 [[2,8,4,6,1,3,5,7],[6,3,1,0],'输出 4，补 15。沿 6→3→1 重赛，下一位冠军 R2，值 7。'],
 [[8,4,1,6,2,3,5,7],[4,2,1,0],'输出 7，补 19。沿 4→2→1 重赛，18 胜 19、11 胜 18、9 胜 11。'],
 [[4,6,1,8,2,3,5,7],[7,3,1,0],'输出 9，补 24。沿 7→3→1 重赛，24 胜 30、15 胜 24、11 胜 15。']
])
{
 const a=[22,67,'·','·',33,44,55,'·','·',89,78],b=[...a]
 b[0]='墓'
 series('tomb','墓碑与重复键',[
 [a,[0],'起始状态。点号表示 EMPTY。22 的原地址是 0。'],
 [b,[0],'删除 22，槽 0 改为墓碑。'],
 [b,[1,0,10,9],'查找或尝试插入 89，沿 1→0→10→9 命中。保留槽 0 的墓碑。'],
 [b,[1,0,10,9,8],'插入 199，第 2 步记下首个墓碑 0，第 5 步看到槽 8 是真空，确定没有重复键。'],
 [[199,...a.slice(1)],[0],'把 199 写回第一个墓碑 0，槽 8 仍是空的。']
 ])
}
function svg(w,h,label,body){
 return `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
}
function graphFrame(k){
 const coords=[[50,99],[172,35],[314,35],[172,164],[314,164],[453,97]]
 const edges=[[0,1],[0,3],[1,2],[1,4],[2,5],[3,4],[4,2],[4,5],[5,0]]
 const bfs=[0,1,3,2,4,5], parent=[-1,0,1,0,1,2]
 const active=bfs.slice(0,k+1)
 let body=''
 for(const [a,b] of edges){
    const [x,y]=coords[a],[u,v]=coords[b],t=Math.atan2(v-y,u-x)
    const on=active.includes(b)&&parent[b]===a
    const col=on?'var(--red)':'var(--light)'
    const len=Math.hypot(v-y,u-x)
    body+=`<g transform="translate(${x} ${y}) rotate(${t*180/Math.PI})" opacity="${on?1:.52}"><path stroke="${col}" stroke-width="${on?3:1.7}" d="M22 0 H${len-30}"/><path d="M${len-32} -5 l10 5 -10 5Z" fill="${col}"/></g>`
 }
 coords.forEach(([x,y],i)=>{
    const on=active.includes(i)
    body+=`<circle cx="${x}" cy="${y}" r="20" stroke="${on?'var(--red)':'var(--light)'}" stroke-width="2" fill="${on?'var(--red)':'var(--paper)'}"/><text x="${x}" y="${y+6}" font-size="18" text-anchor="middle" fill="${on?'var(--paper)':'var(--ink)'}">${i}</text>`
 })
 return svg(504,201,'广度优先发现序列 '+active.join('、'),body)
}
labs.graph={title:'BFS 首次发现的边',steps:[
 '0 入队并标记，从编号小的邻点开始。',
 '扫描 0 的第一条出边，发现 1，父亲是 0。',
 '继续扫 0，发现 3。队列 [1,3]。',
 '1 出队，先发现 2。队列 [3,2]。',
 '1 又发现 4。接下来 3 虽能到 4，但它已经被发现，父亲仍是 1。',
 '2 发现 5。余下的边都指向已发现点。六点五条树边，5→0 不入树。'
].map((s,i)=>[graphFrame(i),s])}
// Trees are nested tuples of label, left and right (or more children for B-trees).
function drawTree(data){
 const edges=[],pts=[]
 let cursor=0,depth=0
 const isB=String(Array.isArray(data)?data[0]:data).startsWith('[')
 const dx=isB?120:63,dy=isB?57:62
 function walk(row,d){
    if(row==null){cursor++;return null}
    const [value,...kids]=Array.isArray(row)?row:[row]
    const children=kids.map(child=>walk(child,d+1))
    const x=kids.length?(children[0]?.x??children[1].x-dx)/2+(children.at(-1)?.x??children[0].x+dx)/2:(cursor++ +.5)*dx
    const p={x,y:27+dy*d,value:String(value)}
    depth=Math.max(depth,d)
    for(const c of children)if(c)edges.push([p,c])
    pts.push(p);return p
 }
 walk(data,0)
 const lines=edges.map(([a,b])=>`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="var(--light)" stroke-width="2"/>`).join('')
 const nodes=pts.map(({x,y,value})=>{
    const red=value.endsWith('R'),black=value.endsWith('B'),width=isB?Math.max(56,14+value.length*8):40
    const fill=red?'#ad2531':black?'#242933':'var(--paper)'
    return `<g transform="translate(${x} ${y})"><rect x="${-width/2}" y="-19" width="${width}" height="38" rx="${red||isB?5:19}" stroke="${red||black?'var(--light)':'var(--green)'}" stroke-width="1.6" fill="${fill}"/><text text-anchor="middle" y="5" font-size="15" font-family="Consolas, monospace" fill="${red||black?'white':'var(--ink)'}">${value}</text></g>`
 }).join('')
 return svg(cursor*dx,54+dy*depth,'树形 '+JSON.stringify(data).replaceAll('"',''),lines+nodes)
}
function trees(key,title,frames){labs[key]={title,steps:frames.map(([t,c])=>[drawTree(t),c])}}
trees('btree','四阶 B 树的分裂',[
 ['[10,25,40]','三个键已满，下一次插入才上溢。'],
 [['[25]','[5,10]','[40]'],'插 5，第 3 键 25 提升，树高变 2。'],
 [['[15,25]','[5,10]','[20]','[30,40,50]'],'补入 15、30、50 后再插 20。左页分裂，提升 15。'],
 [['[15,25,40]','[5,10]','[20]','[30,35]','[50]'],'插 35，右页分裂，提升 40。'],
 [['[15,25,40]','[5,10]','[20]','[30,35]','[45,50,55]'],'顺次插 45、55。最右页和根都满了。'],
 [['[15,25,40,55]','[5,10]','[20]','[30,35]','[45,50]','[60]'],'插 60，55 上升。此时根有 4 个键，这是尚未修好的临时状态。'],
 [['[40]',['[15,25]','[5,10]','[20]','[30,35]'],['[55]','[45,50]','[60]']],'根再提升 40，新树有 3 层。各叶一样深。']
])
trees('avl','AVL 双旋 · LR',[
 [[30,10,null],'插入前。根 30 的平衡因子是 −1。'],
 [[30,[10,null,20],null],'插入 20 后，30 左高 2、右高 0，路径左右，判为 LR。'],
 [[30,[20,10,null],null],'先左旋 10，把折线变成直线。'],
 [[20,10,30],'再右旋 30。三个结点的平衡因子都变为 0。']
])
trees('rb','红黑树 · 双红上移',[
 [['11B',['2R','1B',['7B',['5R','4R',null],'8R']],'14B'],'插入 4，父 5 和叔 8 都是红色。'],
 [['11B',['2R','1B',['7R',['5B','4R',null],'8B']],'14B'],'5、8 黑，7 红。现在 7 和 2 冲突，叔 14 黑。'],
 [['11B',['7R',['2R','1B',['5B','4R',null]],'8B'],'14B'],'左旋 2，7 上来，5 接到 2 的右边。暂未调色。'],
 [['7B',['2R','1B',['5B','4R',null]],['11R','8B','14B']],'右旋 11，7 黑、11 红。检查所有路径黑高。']
])
trees('rbdel','删除 5 · 兄弟红',[
 [['10B','5B',['15R','12B','18B']],'5 是黑色实叶，删除后左侧少一黑。'],
 [['10B','缺黑',['15R','12B','18B']],'兄弟 15 为红，先转化为黑兄弟的情况。'],
 [['15B',['10R','缺黑','12B'],'18B'],'左旋 10 并换色。新兄弟 12 为黑，两个侄子都是黑 NIL。'],
 [['15B',['10B',null,'12R'],'18B'],'12 变红，10 变黑，红父吸收缺黑。']
])
trees('rbpaper','真题 · 每次插入后的树',[
 ['13B','根涂黑。'],
 [['13B','11R',null],'11 红，父黑。'],
 [['11B','3R','13R'],'3 触发 LL，右旋 13 并调色。'],
 [['11B',['3B',null,'7R'],'13B'],'7 的父叔红，换色。'],
 [['11B',['5B','3R','7R'],'13B'],'5 触发 RL，右旋 7，再左旋 3。'],
 [['11B',['5R',['3B','2R',null],'7B'],'13B'],'2 的父叔红，换色。'],
 [['11B',['5R',['3B','2R',null],['7B',null,'10R']],'13B'],'10 插入，父 7 黑。'],
 [['11B',['5R',['3B','2R',null],['9B','7R','10R']],'13B'],'9 触发 RL，右旋 10，再左旋 7。']
])
trees('splay','同一条链 · 访问 10',[
 [[30,[20,10,null],null],'10 与 20 都是左孩子，属于一字形。'],
 [[20,10,30],'先把 20 提到 30 上方。半伸展下一轮从 20 开始，本例已经到根。'],
 [[10,null,[20,null,30]],'标准伸展还要把 10 提过 20。最后 10 在根，仍保持中序 10、20、30。']
])
trees('range','隔离与翻转 bcd',[
 [['a','左',['e',['c','b','d'],['f',null,'右']]],'L=a 提到根、R=e 提到根的右孩子。左右两端各有哨兵。目标是 c 的整棵子树。'],
 [['a','左',['e',['c','d','b'],['f',null,'右']]],'翻转分支。交换 c 的孩子，标记待传。中序跳过哨兵为 adcbef。'],
 [['a','左',['e',null,['f',null,'右']]],'若原题改问删除，直接断开 e 的左侧，先更新 e 再更新 a。得到 aef。']
])
trees('plus','B+ 叶分裂、借与并',[
 [['[20,50]','[10,20]','[30,40,50]'],'按子树最大码复写。根内的 20 和 50 也在叶子里。'],
 [['[20,35,50]','[10,20]','[30,35]','[40,50]'],'插 35 后分裂，叶层多一页。上层把原 50 替换成 35 和 50。'],
 [['[20,35,50]','[10,20]','[30,35]','[40,45,50]'],'插 45 不改变最大码。'],
 [['[20,40,50]','[10,20]','[35,40]','[45,50]'],'删除 30，中间页向右借 40，更新父亲的中间键。'],
 [['[40,50]','[10,20,40]','[45,50]'],'再删 35，左右都不能借。并入左叶，重连叶链并更新根。']
])
{
 const ds=[[0,'∞','∞','∞','∞','∞'],[0,7,2,9,'∞','∞'],[0,5,2,6,10,'∞'],[0,5,2,6,10,'∞'],[0,5,2,6,7,12],[0,5,2,6,7,9],[0,5,2,6,7,9]]
 const tips=['从 A 出发。先预测下一步最小的未确定点。','确定 A，读 A 的直接出边。下一步会圈谁？','圈 C。经 C 到 B、D 变短，还发现了 E。','圈 B。它到 D 和 E 的方案都没有更短。','圈 D。经它到 E 只需 7，还能用 12 到 F。','圈 E。把 F 的 12 改成 9。','圈 F。所有距离确定。']
 labs.dij={title:'距离表 · 着色表示确定',steps:ds.map((a,i)=>[cells(a,[0,2,1,3,4,5].slice(0,i)).replace(/<small>(\d)<\/small>/g,(_,n)=>'<small>'+('ABCDEF'[n])+'</small>'),tips[i]])}
}
{
 let active=[13,23,5,8,18],frozen=[],round=1
 const inputs=[11,29,7,14,10,16,19,24,17,9]
 const steps=[]
 function showRun(text){
    const values=[...active.sort((a,b)=>a-b),...frozen].concat(Array(5-active.length-frozen.length).fill('·'))
    steps.push([cells(values,frozen.map((_,j)=>j+active.length)),'第 '+round+' 串。'+text])
 }
 showRun('初始 5 个候选，按大小列出。着色表示被冻结，点表示空位。')
 while(active.length||frozen.length){
    if(!active.length){round++;active=frozen;frozen=[];showRun('解冻，开始新的顺串。')}
    const x=active.shift(),y=inputs.shift()
    if(y!==undefined)(y<x?frozen:active).push(y)
    showRun('输出 '+x+'。'+(y===undefined?'输入已读完。':'读入 '+y+(y<x?'，太小，冻结。':'，仍可参加本串。')))
 }
 labs.run={title:'置换选择 · 工作区',steps}
}
// Auxiliary matrix/panel helper for Floyd, Merge, Radix
function matGrid(headers,rows,piv=-1,hot=[]){
 let h='<div class="cells" style="flex-direction:column;gap:4px;align-items:center">'
 h+='<div style="display:grid;grid-template-columns:34px repeat('+headers.length+',46px);gap:4px;font:12px Consolas,monospace;color:var(--light)"><span></span>'+headers.map((x,j)=>`<span style="text-align:center;font-weight:${j===piv?'700':'400'};color:${j===piv?'var(--red)':'var(--light)'}">${x}</span>`).join('')+'</div>'
 rows.forEach((r,i)=>{
  h+='<div style="display:grid;grid-template-columns:34px repeat('+headers.length+',46px);gap:4px;align-items:center">'
  h+=`<span style="text-align:center;font:12px Consolas,monospace;font-weight:${i===piv?'700':'400'};color:${i===piv?'var(--red)':'var(--light)'}">${headers[i]}</span>`
  r.forEach((v,j)=>{
   const isHot=hot.some(([a,b])=>a===i&&b===j)
   const isPiv=i===piv||j===piv
   const bg=isHot?'var(--red)':isPiv?'var(--tint)':'var(--paper)'
   const fg=isHot?'var(--paper)':'var(--ink)'
   h+=`<b style="display:block;padding:6px 4px;border:1px solid ${isPiv?'var(--red)':'var(--line)'};background:${bg};color:${fg};border-radius:6px;font:600 14px Consolas,monospace;text-align:center">${v}</b>`
  })
  h+='</div>'
 })
 return h+'</div>'
}
{
 const coords=[[50,99],[172,35],[314,35],[172,164],[314,164],[453,97]]
 const edges=[[0,1],[0,3],[1,2],[1,4],[2,5],[3,4],[4,2],[4,5],[5,0]]
 function dfsFrame(gray,black,tree,back,note){
  let body=''
  for(const [a,b] of edges){
   const [x,y]=coords[a],[u,v]=coords[b],t=Math.atan2(v-y,u-x),len=Math.hypot(v-y,u-x)
   const isBack=back&&back[0]===a&&back[1]===b
   const isTree=tree.some(([p,q])=>p===a&&q===b)
   const col=isBack?'var(--red)':isTree?'var(--green)':'var(--light)'
   body+=`<g transform="translate(${x} ${y}) rotate(${t*180/Math.PI})" opacity="${isBack||isTree?1:.45}"><path stroke="${col}" stroke-width="${isBack||isTree?3:1.6}" ${isBack?'stroke-dasharray="6 4"':''} d="M22 0 H${len-30}"/><path d="M${len-32} -5 l10 5 -10 5Z" fill="${col}"/></g>`
  }
  coords.forEach(([x,y],i)=>{
   const g=gray.includes(i),k=black.includes(i)
   const fill=g?'#c97a16':k?'var(--green)':'var(--paper)'
   const stroke=g?'#c97a16':k?'var(--green)':'var(--light)'
   body+=`<circle cx="${x}" cy="${y}" r="20" stroke="${stroke}" stroke-width="2" fill="${fill}"/><text x="${x}" y="${y+6}" font-size="18" text-anchor="middle" fill="${g||k?'#fff':'var(--ink)'}">${i}</text>`
  })
  body+=`<text x="252" y="194" font-size="13" text-anchor="middle" fill="var(--light)">${note}</text>`
  return svg(504,205,'DFS 三色状态 '+note,body)
 }
 labs.dfs={title:'DFS 三色判环 · 白未访 / 橙在栈 / 绿已退',steps:[
  [dfsFrame([0],[],[],null,'栈：[0]'),'从 0 进入并标灰（在递归栈中）。'],
  [dfsFrame([0,1,2,5],[],[[0,1],[1,2],[2,5]],null,'栈：[0, 1, 2, 5]'),'按小编号深入 0→1→2→5，四个顶点都在栈中。'],
  [dfsFrame([0,1,2,5],[],[[0,1],[1,2],[2,5]],[5,0],'发现回边 5→0（指向栈中灰点）！'),'扫描 5→0 时，0 仍为灰色，证明存在有向环 0→1→2→5→0。'],
  [dfsFrame([0,1],[5,2],[[0,1],[1,2],[2,5]],null,'退栈完成：5, 2 · 栈：[0, 1]'),'5 与 2 没有更多未访邻点，依次标黑退栈。'],
  [dfsFrame([0,1,4],[5,2],[[0,1],[1,2],[2,5],[1,4]],null,'栈：[0, 1, 4] · 4→2、4→5 指黑点非环'),'回到 1 发现 4；4 的出边都指向已完成的黑点，不构成环。'],
  [dfsFrame([],[5,2,4,1,3,0],[[0,1],[1,2],[2,5],[1,4],[0,3]],null,'完成序：5 2 4 1 3 0'),'4、1 退栈后，0 进入 3（3→4 指黑点），最终 3、0 退栈。']
 ]}
}
{
 const pos={A:[68,54],B:[68,150],C:[210,150],D:[210,54],E:[368,102]}
 const edges=[['A','D'],['B','C'],['B','D'],['C','E'],['D','E']]
 function topoFrame(done,indeg,cur,q){
  let body=''
  for(const [a,b] of edges){
   const [x,y]=pos[a],[u,v]=pos[b],t=Math.atan2(v-y,u-x),len=Math.hypot(v-y,u-x)
   const gone=done.includes(a),hot=a===cur
   const col=hot?'var(--red)':'var(--light)'
   body+=`<g transform="translate(${x} ${y}) rotate(${t*180/Math.PI})" opacity="${gone&&!hot?.2:hot?1:.7}"><path stroke="${col}" stroke-width="${hot?3:1.8}" ${hot?'stroke-dasharray="5 3"':''} d="M22 0 H${len-30}"/><path d="M${len-32} -5 l10 5 -10 5Z" fill="${col}"/></g>`
  }
  for(const [k,[x,y]] of Object.entries(pos)){
   const isDone=done.includes(k),isCur=k===cur,zero=!isDone&&indeg[k]===0
   const fill=isCur?'var(--red)':isDone?'var(--green)':zero?'var(--tint)':'var(--paper)'
   const stroke=isCur?'var(--red)':isDone?'var(--green)':zero?'var(--red)':'var(--light)'
   body+=`<circle cx="${x}" cy="${y}" r="20" stroke="${stroke}" stroke-width="2" fill="${fill}"/><text x="${x}" y="${y+6}" font-size="16" font-weight="700" text-anchor="middle" fill="${isCur||isDone?'#fff':'var(--ink)'}">${k}</text>`
   body+=`<text x="${x}" y="${y-25}" font-size="12" text-anchor="middle" fill="var(--light)">in=${indeg[k]}</text>`
  }
  body+=`<text x="220" y="196" font-size="13" text-anchor="middle" fill="var(--light)">队列 Q：[${q.join(', ')||'空'}]　已输出：${done.join(' → ')||'无'}</text>`
  return svg(440,206,'Kahn 拓扑排序 '+done.join(''),body)
 }
 labs.topo={title:'Kahn 队列法 · 逐步删零入度点',steps:[
  [topoFrame([],{A:0,B:0,C:1,D:2,E:2},'',['A','B']),'统计入度：仅 A、B 入度为 0，一起入队。'],
  [topoFrame(['A'],{A:0,B:0,C:1,D:1,E:2},'A',['B']),'A 出队，删 A→D 使 D 入度 2→1（尚未归零）。'],
  [topoFrame(['A','B'],{A:0,B:0,C:0,D:0,E:2},'B',['C','D']),'B 出队，C 与 D 入度同时归零，依次入队。'],
  [topoFrame(['A','B','C'],{A:0,B:0,C:0,D:0,E:1},'C',['D']),'C 出队，E 入度 2→1。'],
  [topoFrame(['A','B','C','D'],{A:0,B:0,C:0,D:0,E:0},'D',['E']),'D 出队，E 入度归零入队。'],
  [topoFrame(['A','B','C','D','E'],{A:0,B:0,C:0,D:0,E:0},'E',[]),'E 出队，输出 A→B→C→D→E，共 5 点，无环。']
 ]}
}
{
 const pos={A:[48,66],B:[164,34],C:[164,158],D:[296,34],E:[296,158],F:[416,158],G:[416,34]}
 const es=[['A','B',2],['A','C',5],['B','C',3],['B','D',4],['C','D',6],['C','E',2],['D','E',5],['D','F',7],['E','F',4],['E','G',6],['F','G',3],['D','G',8]]
 function mstFrame(sel,nodes,note){
  let body='',ws=''
  for(const [a,b,w] of es){
   const [x,y]=pos[a],[u,v]=pos[b],on=sel.includes(a+b)
   body+=`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${on?'var(--red)':'var(--light)'}" stroke-width="${on?3.4:1.4}" opacity="${on?1:.45}"/>`
   ws+=`<g transform="translate(${(x+u)/2},${(y+v)/2})"><circle r="10" fill="var(--paper)"/><text y="4" font-size="12" text-anchor="middle" font-weight="${on?700:400}" fill="${on?'var(--red)':'var(--light)'}">${w}</text></g>`
  }
  body+=ws
  for(const [k,[x,y]] of Object.entries(pos)){
   const on=nodes.includes(k)
   body+=`<circle cx="${x}" cy="${y}" r="16" stroke="${on?'var(--red)':'var(--light)'}" stroke-width="2" fill="${on?'var(--red)':'var(--paper)'}"/><text x="${x}" y="${y+5}" font-size="15" font-weight="700" text-anchor="middle" fill="${on?'#fff':'var(--ink)'}">${k}</text>`
  }
  body+=`<text x="234" y="196" font-size="13" text-anchor="middle" fill="var(--light)">${note}</text>`
  return svg(468,205,'MST '+note,body)
 }
 labs.mst={title:'Prim 与 Kruskal · 同一张图逐步连边',steps:[
  [mstFrame([],[],'初始 7 点 12 边 · 目标总权最小'),'先记住最小权边：AB(2)、CE(2)、BC(3)、FG(3)。'],
  [mstFrame(['AB','BC'],'ABC','Prim 从 A：AB(2) → BC(3)'),'Prim 从 A 长大：先接 AB(2)，再从树外挑最轻的 BC(3)。'],
  [mstFrame(['AB','BC','CE'],'ABCE','Prim：新点 C 露出更轻的 CE(2)！'),'C 入树后立刻发现 CE(2)，入选边权可比上一步更小。'],
  [mstFrame(['AB','BC','CE','BD','EF','FG'],'ABCDEFG','Prim 完成：总权 2+3+2+4+4+3 = 18'),'再依次接 BD(4)、EF(4)、FG(3)，连齐 7 点。'],
  [mstFrame(['AB','CE','BC','FG'],'ABCEFG','Kruskal 全局升序：AB(2), CE(2), BC(3), FG(3)'),'换用 Kruskal：按权从小到大避圈，允许同时长出多片森林。'],
  [mstFrame(['AB','CE','BC','FG','BD','EF'],'ABCDEFG','Kruskal 完成：跳过成圈边，总权同为 18'),'接 BD(4)、EF(4) 把森林并为一棵树，AC(5) 等成圈边跳过。']
 ]}
}
labs.floyd={title:'Floyd · 依次放开中转点 A、B、C',steps:[
 [matGrid(['A','B','C'],[[0,4,11],['∞',0,2],[3,'∞',0]]), '初始 D⁽⁰⁾：只保留直接边，对角线为 0。'],
 [matGrid(['A','B','C'],[[0,4,11],['∞',0,2],[3,7,0]],0,[[2,1]]), '放开 A（圈 A 行/列）：C→A→B = 3+4 = 7，更新 D[C,B]。'],
 [matGrid(['A','B','C'],[[0,4,6],['∞',0,2],[3,7,0]],1,[[0,2]]), '放开 B（圈 B 行/列）：A→B→C = 4+2 = 6 < 11，更新 D[A,C]。'],
 [matGrid(['A','B','C'],[[0,4,6],[5,0,2],[3,7,0]],2,[[1,0]]), '放开 C（圈 C 行/列）：B→C→A = 2+3 = 5，全部点对最短路完成。']
]}
{
 function heapFrame(tree,arr,hot){
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${drawTree(tree)}${cells(arr,hot)}</div>`
 }
 labs.heap={title:'堆排序 · 自底向上建最大堆与取顶下筛',steps:[
  [heapFrame([4,[1,2,null],3],[4,1,3,2],[1,3]),'原始 [4,1,3,2]。从最后非叶结点下标 1（值 1）开始下筛。'],
  [heapFrame([4,[2,1,null],3],[4,2,3,1],[1,3]),'1 与唯一孩子 2 交换，得到 [4,2,3,1]；根 4 ≥ max(2,3)，最大堆建好！'],
  [heapFrame([3,2,1],[3,2,1,'|4'],[0,3]),'交换顶 4 与末位 1，4 归位；新顶 1 与较大孩子 3 交换。'],
  [heapFrame([2,1,null],[2,1,'|3','4'],[0,2]),'交换顶 3 与末位 1，3 归位；新顶 1 与孩子 2 交换。'],
  [heapFrame(1,[1,'|2','3','4'],[0,1]),'最后交换 2 与 1，剩余长度 1 结束，全表升序 [1,2,3,4]。']
 ]}
}
{
 const L=['2','4甲','7'],R=['1','4乙','6']
 function mergeFrame(i,j,out,inv){
  const mk=(lbl,a,p)=>`<div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0"><span style="font:13px Consolas,monospace;color:var(--light);min-width:44px">${lbl}</span>`+cells(a,p<a.length?[p]:[])+'</div>'
  return mk('左段',L,i)+mk('右段',R,j)+`<div style="margin-top:8px;font:14px Consolas,monospace">输出：[ <b>${out.join(' , ')||'空'}</b> ]　｜　累计跨段逆序对：<b style="color:var(--red)">${inv}</b></div>`
 }
 labs.merge={title:'归并排序 · 合并并统计跨段逆序对',steps:[
  [mergeFrame(0,0,[],0),'初始：左段 [2, 4甲, 7]、右段 [1, 4乙, 6] 各自有序。'],
  [mergeFrame(0,1,['1'],3),'比较 2 与 1：右更小，取 1！左边剩 3 项全大于 1，逆序 +3。'],
  [mergeFrame(1,1,['1','2'],3),'比较 2 与 4乙：左更小，取 2（不增加逆序）。'],
  [mergeFrame(2,1,['1','2','4甲'],3),'比较 4甲 与 4乙：相等取左 4甲，既稳定又不误算逆序！'],
  [mergeFrame(2,2,['1','2','4甲','4乙'],4),'比较 7 与 4乙：右更小，取 4乙，左边剩 1 项 (7)，逆序 +1。'],
  [mergeFrame(2,3,['1','2','4甲','4乙','6'],5),'比较 7 与 6：右更小，取 6，逆序 +1；最后抄下左段余项 7，总计 5 对。']
 ]}
}
series('radix','LSD 基数排序 · 跟踪 42甲 与 42乙 的稳定顺序',[
 [['42甲',17,58,'06',93,'42乙',71,25,80,13,65,31],[0,5],'初始序列。42甲 在 42乙 之前。'],
 [[80,71,31,'42甲','42乙',93,13,25,65,'06',17,58],[3,4],'第 1 趟按个位分桶并稳定收回：0→80，1→71,31，2→42甲,42乙…'],
 [['06',13,17,25,31,'42甲','42乙',58,65,71,80,93],[5,6],'第 2 趟按十位分桶并稳定收回：同十位保留个位序，42甲 仍在 42乙 前。']
])
trees('optimal','三路最佳归并树 · 先补 0 再反复合最小三项',[
 ['[0,4,7,9,12,18,25,31,44]','8 串做 3 路归并：(8−1) 不能被 2 整除，补 1 个零权虚串 0。'],
 [['[11]','0','4','7'],'第 1 步合并最小三项 0+4+7=11（累计读 11）。候选剩 9,11,12,18,25,31,44。'],
 [['[32]','9',['[11]','0','4','7'],'12'],'第 2 步合并 9+11+12=32（累计读 43）。'],
 [['[74]','18','25','31'],'第 3 步合并 18+25+31=74（累计读 117）。'],
 [['[150]',['[32]','9',['[11]','0','4','7'],'12'],'44',['[74]','18','25','31']],'第 4 步合 32+44+74=150。读 267 写 267 共 534 次 I/O，最重串 44 仅深 1 层。']
])
trees('bdel','四阶 B 树删除 · 依次删 35、25、60、40',[
 [['[40]',['[15,25]','[5,10]','[20]','[30,35]'],['[55]','[45,50]','[60]']],'起始 3 层四阶 B 树（非根叶下限 1 键）。'],
 [['[40]',['[15,25]','[5,10]','[20]','[30]'],['[55]','[45,50]','[60]']],'删 35：[30,35] 变 [30]，恰满足下限 1 键，直接结束。'],
 [['[40]',['[15]','[5,10]','[20,30]'],['[55]','[45,50]','[60]']],'删 25：后继 30 顶上，原叶空；左兄弟 [20] 不能借，下拉 30 合并为 [20,30]。'],
 [['[40]',['[15]','[5,10]','[20,30]'],['[50]','[45]','[55]']],'删 60：最右叶空；左兄弟 [45,50] 有余量，55 下去、50 上来。'],
 [['[15,45]','[5,10]','[20,30]','[50,55]'],'删 40：后继 45 替根，[50,55] 合并后右内页空且左内页 [15] 不能借，下拉根 45 并降高！']
])
trees('avlpaper','真题二·6 · AVL 连续插 2 再插 11',[
 [[4,[1,null,3],[8,7,[10,9,12]]],'旧卷初始 AVL 树。'],
 [[4,[1,null,[3,2,null]],[8,7,[10,9,12]]],'插入 2 到 3 左侧：最近失衡点是 1（1→3→2 属于 RL）。'],
 [[4,[2,1,3],[8,7,[10,9,12]]],'对 3 右旋再对 1 左旋，局部根变 2，全树恢复平衡。'],
 [[4,[2,1,3],[8,7,[10,9,[12,11,null]]]],'再插 11 到 12 左侧：向上查 bf，12(−1)、10(+1)，直到 8 才为 +2！'],
 [[4,[2,1,3],[10,[8,7,9],[12,11,null]]],'8→10→12 为 RR：单次左旋 8（不是旋根 4！），9 改挂 8 右侧。']
])
{
 const p1={s:[60,100],a:[210,42],b:[210,158],t:[370,100]}
 const p2={s:[48,100],x1:[130,52],a:[215,40],b:[215,160],x2:[300,148],t:[385,100]}
 function b12(nodes,edges,hi,dist,note){
  let body='',ws=''
  for(const [u,v,w] of edges){
   const [x,y]=nodes[u],[X,Y]=nodes[v],on=hi.includes(u+v)||hi.includes(v+u)
   body+=`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${on?'var(--red)':'var(--light)'}" stroke-width="${on?3.2:1.7}"/>`
   if(w)ws+=`<g transform="translate(${(x+X)/2},${(y+Y)/2})"><circle r="10" fill="var(--paper)"/><text y="4" font-size="12" text-anchor="middle" fill="${w===2?'var(--red)':'var(--light)'}">${w}</text></g>`
  }
  body+=ws
  for(const [k,[x,y]] of Object.entries(nodes)){
   const isV=k.startsWith('x'),d=dist[k]
   const fill=d!==undefined?(isV?'var(--tint)':'var(--green)'):'var(--paper)'
   body+=`<circle cx="${x}" cy="${y}" r="${isV?13:17}" stroke="${isV?'var(--red)':'var(--green)'}" ${isV?'stroke-dasharray="4 2"':''} stroke-width="2" fill="${fill}"/><text x="${x}" y="${y+5}" font-size="${isV?12:15}" font-weight="700" text-anchor="middle" fill="${d!==undefined&&!isV?'#fff':'var(--ink)'}">${k}</text>`
   if(d!==undefined)body+=`<text x="${x}" y="${y-20}" font-size="12" text-anchor="middle" fill="var(--red)">d=${d}</text>`
  }
  body+=`<text x="220" y="196" font-size="13" text-anchor="middle" fill="var(--light)">${note}</text>`
  return svg(440,205,'权值 1/2 拆点 BFS '+note,body)
 }
 labs.bfs12={title:'真题四·1 · 权值 2 拆虚点 + 线性 BFS',steps:[
  [b12(p1,[['s','a',2],['s','b',1],['a','t',1],['b','t',2]],[],{},'原图含权 1 与权 2 边'),'原图直接跑普通 BFS 会忽略权值，用 Dijkstra 则多出 log 因子。'],
  [b12(p2,[['s','x1',1],['x1','a',1],['s','b',1],['a','t',1],['b','x2',1],['x2','t',1]],['sx1','x1a','bx2','x2t'],{},'每条权 2 边独占一个虚点 x₁、x₂'),'把每条权 2 边拆成两条权 1 边；绝不能让不同边共用虚点！'],
  [b12(p2,[['s','x1',1],['x1','a',1],['s','b',1],['a','t',1],['b','x2',1],['x2','t',1]],['sb','bx2','x2t'],{s:0,x1:1,b:1,a:2,x2:2,t:3},'单位边 BFS 逐层推进：O(n+m) 算出 d[t]=3'),'新图点数 n+q、边数 m+q，直接 BFS 即可 O(n+m) 求得精确最短距。']
 ]}
}
// 2022 paper. Preserve the identity of each run while its leading key changes.
{
 const input=[10,7,9,4,8,5,6,3,2,1], steps=[], runs=[[]]
 let live=input.slice(0,3), frozen=[], unread=input.slice(3)
 function frame(note) {
   live.sort((a,b)=>a-b)
   const show=a=>a.length?a.join('  '):'—'
   const view='<div class="runview">'+
     [['未读',show(unread)],['可选',show(live)],['冻结',show(frozen)],
      ...runs.map((r,i)=>['第 '+(i+1)+' 串',show(r)])]
     .map(([name,value])=>'<span>'+name+'</span><b>'+value+'</b>').join('')+'</div>'
   steps.push([view,note])
 }
 frame('先装前三条，候选栏按从小到大列出。下一次输出谁？')
 while(live.length||frozen.length){
   if(!live.length){
     live=frozen; frozen=[]; runs.push([])
     frame('本段已经没有可选记录，解除冻结，开始第 '+runs.length+' 串。')
   }
   const x=live.shift(), y=unread.shift()
   runs.at(-1).push(x)
   if(y!==undefined)(y<x?frozen:live).push(y)
   frame('输出 '+x+'。'+(y===undefined?(live.length||frozen.length?'没有新的输入，继续排空工作区。':'结束。三串长度分别是 3、4、3。'):
     '读入 '+y+(y<x?'，比 '+x+' 小，冻结。':'，可以继续参加本段。')))
 }
 labs.run22={title:'一·6　冻结与解冻',steps}
}
{
 const steps=[], keys=[0,11,6,20,3,9,4,20,12], L=Array(8).fill(0)
 const pos=[[232,22],[232,82],[116,143],[348,143],[58,204],[174,204],[290,204],[406,204]]
 for(let j=0;j<8;j++) pos.push([29+58*j,266])
 function frame(hot,note){
   let drawing=''
   for(let i=1;i<=15;i++){
     const [x,y]=pos[i], [X,Y]=pos[i>>1]
     drawing+='<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="var(--light)" stroke-width="1.4"/>'
   }
   pos.forEach(([x,y],i)=>{
     const selected=hot.includes(i), run=i>=8?i-7:L[i], w=i<8?82:50
     const color=selected?'var(--red)':i===0?'var(--green)':'var(--ink)'
     const label=i===0?'冠军':i<8?'L['+i+']':'R'+run
     const value=!run?'·':i<8?'R'+run+' / '+keys[run]:keys[run]
     drawing+='<g transform="translate('+x+' '+y+')" text-anchor="middle">'+
       '<rect x="'+(-w/2)+'" y="-20" rx="8" width="'+w+'" height="40" fill="'+(selected?'var(--tint)':i===0?'var(--mint)':'var(--paper)')+'" stroke="'+(selected?color:'var(--line)')+'" stroke-width="2"/>'+
       '<text y="-4" fill="'+color+'" font-size="12">'+label+'</text><text y="13" font-size="15" font-weight="bold" fill="'+color+'">'+value+'</text></g>'
   })
   steps.push([svg(464,288,'八路败者树。'+note,drawing),note])
 }
 function match(p,a,b){
   const first=keys[a]<=keys[b]
   L[p]=first?b:a
   return first?a:b
 }
 frame([], '从下往上看。最下方是各路队首，内部每格写输家的路号和关键码。')
 const a=match(4,1,2), b=match(5,3,4), c=match(6,5,6), d=match(7,7,8)
 frame([4,5,6,7],'最下面四场留下 R1、R3、R5、R7。往上走的值分别是 6、3、4、12。')
 const left=match(2,a,b), right=match(3,c,d)
 frame([2,3],'3 胜 6，4 胜 12。两场输家分别是 R2、R8。')
 L[0]=match(1,left,right)
 frame([0,1],'3 胜 4，根留下 R6。冠军 R4 输出关键码 3。')
 const last=L[0]
 keys[last]=7; L[0]=0
 let current=match(5,last,L[5])
 frame([11,5],'R4 补 7。第一场，7 胜 20，L[5] 仍放 R3。')
 current=match(2,current,L[2])
 frame([2],'第二场，7 输给 6。L[2] 改成 R4，R2 带着 6 继续。')
 L[0]=match(1,current,L[1])
 frame([1,0],'最后 6 输给 4，R2 留在根。新冠军是 R6，下一次将输出 4。')
 labs.loser22={title:'二·3　建树与重赛',steps}
}
function initDemo(el){
 const {title,steps}=labs[el.dataset.demo]
 let pos=0
 el.innerHTML=`<div class="step"><strong>${title}</strong><div class="stepbtn"><button>上一步</button><button>下一步</button></div></div><div class="plot"></div><div class="caption" aria-live="polite"></div>`
 const [prev,next]=el.querySelectorAll('button')
 function paint(){
    const [visual,explain]=steps[pos]
    el.querySelector('.plot').innerHTML=visual
    el.querySelector('.caption').innerHTML=`<b>${pos+1} / ${steps.length}</b>${explain}`
    prev.disabled=!pos
    next.textContent=pos===steps.length-1?'重来':'下一步'
 }
 prev.onclick=()=>{pos=Math.max(0,pos-1);paint()}
 next.onclick=()=>{pos=(pos+1)%steps.length;paint()}
 paint()
}
