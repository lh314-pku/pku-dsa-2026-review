// Each frame shows the state after the action in its caption.
const labs = {}
const cells=(arr,hot=[])=>'<div class="cells">'+arr.map((v,i)=>`<div class="cell ${hot.includes(i)?'hot':''}"><small>${i}</small><b>${v}</b></div>`).join('')+'</div>'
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
 const isB=Array.isArray(data)&&String(data[0]).includes('[')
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
