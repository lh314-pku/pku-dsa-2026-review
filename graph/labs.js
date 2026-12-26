// Graph drawings. Each frame is a separate mathematical state.
const pictures=(()=>{
 const gallery={}
 const add=(key,name,nodes,edges,steps,size=[460,206],r=17)=>{
   gallery[key]={name,nodes,edges:edges.split(' '),steps,size,r}
 }
 const line=(chars,y=86)=>Object.fromEntries([...chars].map((v,i)=>[v,[36+388*i/(chars.length-1),y]]))
 const square={A:[130,36],B:[330,36],C:[330,168],D:[130,168]}
 const bow={A:[68,36],B:[68,168],C:[230,102],D:[392,36],E:[392,168]}
 const s=(caption,h='',e='',o={})=>({caption,h,e:e.split(' '),...o})
 add('first','先画两条边',line('ABC'),'AB BC',[
  s('三个点，两条边。每个圆代表一个点，字母只是名字。'),
  s('从 A 到 C 需要两步，中间要经过 B。','AC','AB BC',{blue:'B'}),
  s('删掉 B 和两条关联边，A、C 都还在，却被分开了。','AC','',{drop:'B'})
 ],[460,166])
 add('havel','按剩余度数连边',{A:[230,33],B:[48,98],C:[130,175],D:[330,175],E:[412,98]},'AB AC AD BC DE',[
  s('先给五个点写需求。A 需要 3 条边。','A','',{only:[],label:{A:3,B:2,C:2,D:2,E:1}}),
  s('A 连 B、C、D，四个外点的剩余需求均为 1。','A','AB AC AD',{only:['AB','AC','AD'],label:{A:0,B:1,C:1,D:1,E:1}}),
  s('选 B 和 C 配成一对，D 和 E 各剩 1。','BC','BC',{remove:['DE']}),
  s('接上 DE。按图逐点回算，度序列正是 3、2、2、2、1。','DE','DE')
 ],[460,211],19)
 const six={A:[60,46],B:[60,164],C:[170,105],D:[290,105],E:[400,46],F:[400,164]}
 add('iso','度数一样，结构一样吗',six,'AB BC CA DE EF FD',[
  s('两个分离的三角形。每点度数都是 2。','ABC','AB BC CA'),
  s('换成一个六圈。每点仍为 2 度，但分支从两块变一块，故不同构。','','AB BE EF FC CD DA',{edges:'AB BE EF FC CD DA',nodes:{A:[115,36],B:[345,36],E:[409,102],F:[345,168],C:[115,168],D:[51,102]}})
 ])
 add('longest','找端点最远的邻居',line('123456',155),'12 23 34 45 56 14 15',[
  s('先把路径从左到右编号。只关心端点 1 的邻居。','1','12 23 34 45 56',{curve:{14:-125,15:-222}}),
  s('1 连接 2、4、5。最远邻居是 5。','245','12 14 15',{curve:{14:-125,15:-222}}),
  s('沿 1、2、3、4、5，最后直接回 1，得到长 5 的圈。','15','12 23 34 45 15',{curve:{14:-125,15:-222}})
 ])
 add('bip','按距离奇偶分组',square,'AB BC CD DA',[
  s('选 A 为根，层号 0。','A'),
  s('B、D 都离 A 一步，同属第 1 层。','A','AB DA',{blue:'BD'}),
  s('C 离 A 两步，和 A 同组。所有边都跨组。','AC','',{blue:'BD'}),
  s('若补一条 BD，两端同在第 1 层，B–A–D–B 就是奇圈。','AC','BD',{blue:'BD',edges:'AB BC CD DA BD'})
 ])
 add('cut','无桥也可以有割点',bow,'AB BC CA CD DE EC',[
  s('两圈共 C。所有边都在圈上，没有桥。','C'),
  s('删 AB 后，A 还能借 C 到 B，图仍连通。','AB','CA BC',{remove:['AB']}),
  s('还原 AB，改删 C，剩下左右两个连通分支。','AB','AB',{blue:'DE',drop:'C'})
 ])
 add('splice','在公共点插入回路',bow,'AB BC CA CD DE EC',[
  s('从 A 出发绕 A–B–C–A，C 还有两条未用边。','C','AB BC CA'),
  s('在 C 处另走 C–D–E–C。','C','CD DE EC'),
  s('拼合为 A–B–C–D–E–C–A。边恰好用一次，C 可重复。','C','AB BC CD DE EC CA')
 ])

 add('ore','沿断口重新接线',line('123456',111),'12 23 34 45 56 14 36',[
  s('路径 1 到 6。尝试在 3 与 4 之间断开。','34','12 23 34 45 56',{curve:{14:-145,36:145}}),
  s('检查交叉连接。1 能到 4，3 能到 6。','16','14 36',{curve:{14:-145,36:145}}),
  s('删去 34，改走 1–2–3–6–5–4–1，覆盖全部点。','34','12 23 36 56 45 14',{curve:{14:-145,36:145},remove:['34']})
 ],[460,222])
 add('basis','同一棵树，先加弦再删枝',square,'AB BC CD DA AC',[
  s('选 AB、BC、CD 做树枝，另两条是弦。','','AB BC CD'),
  s('加弦 AC，出现三角形 ABC。','AC','AB BC AC'),
  s('在树中删 BC，得到 AB 和 CD 两侧。突出显示原图的所有跨边。','AB','BC DA AC',{blue:'CD'})
 ])
 const pc={1:[46,40],3:[46,163],4:[177,101],2:[302,101],5:[420,101]}
 add('code','Prüfer 解码 · 4，4，2',pc,'14 34 42 25',[
  s('剩余串 442。没在串里出现的是 1、3、5，选最小的 1，接 4。','1','14',{only:['14']}),
  s('余串 42。未删点中不出现的最小者为 3，接 4。','3','34',{only:['14','34']}),
  s('余串 2。未删点有 2、4、5，取 4 接 2。','4','42',{remove:['25']}),
  s('串用完，最后的 2、5 相连。也可按最小叶顺序倒查编码。','25','25')
 ])
 add('face','沿面边界数边',{A:[73,164],B:[155,35],C:[235,164],D:[400,164]},'AB BC CA CD',[
  s('内面沿 A–B–C–A，共三步。','','AB BC CA',{text:[[155,115,'内面'],[351,57,'外面']]}),
  s('外面沿 A–C–D–C–B–A。桥 CD 被两次经过，外面次数是 5。','CD','CD',{text:[[155,115,'3'],[355,57,'5'],[315,137,'× 2']]})
 ])
 const pent={A:[228,32],B:[362,112],C:[316,214],D:[140,214],E:[94,112]}
 add('color','给五圈着色',pent,'AB BC CD DE EA',[
  s('从 A 开始，颜色 1 和 2 交替。','AC','',{blue:'BD',tones:'ACBD'}),
  s('E 同时邻接 1 色的 A 和 2 色的 D，两种都被占用。','AC','DE EA',{blue:'BD',tones:'ACBD'}),
  s('E 补第三色。下界来自奇圈，上界来自这份构造。','AC','',{blue:'BD',gold:'E',tones:'ABCDE'})
 ],[460,249],20)
 add('augment','沿增广路径翻转',line('123456',83),'12 23 34 45 56',[
  s('当前已选 23、45。1 和 6 未配，没有可直接添加的边。','16','23 45'),
  s('交替走未选、已选、未选、已选、未选，找到增广路径。','16','23 45',{dashed:['12','34','56']}),
  s('把已选与未选互换，得到 12、34、56，匹配数从 2 变为 3。','123456','12 34 56')
 ],[460,166])
 const pair={A:[106,42],B:[106,127],C:[106,212],1:[354,42],2:[354,127],3:[354,212]}
 add('hall','寻找违反霍尔条件的子集',pair,'A1 B1 C2 C3',[
  s('先配 A–1、C–2。B 仍在等待。','B','A1 C2'),
  s('从 B 沿非匹配边到 1，再沿匹配边回 A。','AB','B1 A1',{blue:'1'}),
  s('A、B 两个点只有一个邻居 1。全体左右点数相等也不够。','AB','B1 A1',{blue:'1',text:[[108,88,'2 个'],[354,87,'1 个']]})
 ],[460,254])
 const weight={AB:2,BC:2,AC:3,BD:6,CD:2}
 const roads={A:[44,155],B:[177,38],C:[286,155],D:[416,38]}
 add('mst','连全图还是从 A 出发',roads,'AB BC AC BD CD',[
  s('每条边的数是费用。先找能买下的最轻边。','','',{weight}),
  s('树选 AB、BC、CD，造价 6。但从 A 到 D 也要走 6。','','AB BC CD',{weight}),
  s('从 A 到 D 的最短路改走 AC、CD，只要 5。','AD','AC CD',{weight})
 ])
 const ring=(chars,r,offset=0)=>Object.fromEntries([...chars].map((v,i)=>{
   const t=2*Math.PI*(i+offset)/chars.length
   return [v,[230+r*Math.sin(t),190-r*Math.cos(t)]]
 }))
 const cycle=chars=>[...chars].map((v,i)=>v+chars[(i+1)%chars.length]).join(' ')
 const outer='ABCDE',inner='abcde',mid='1f2g3h4i5j'
 const joints=[...outer].flatMap((v,i)=>[v+(i+1),inner[i]+(i+1)]).join(' ')
 add('hwa','8.7(a) · 中间十圈',{...ring(outer,169),...ring(mid,111),...ring(inner,55)},[cycle(outer),cycle(inner),cycle(mid),joints].join(' '),[
  s('外五圈用大写，内五圈用小写，十圈上的 f 至 j 度数为 2。'),
  s('标出同时接到内、外圈的 1、2、3、4、5。','12345'),
  s('删去五点后，f 至 j 孤立，两条五圈仍各自连通。共 7 个分支。',outer,'',{blue:inner,drop:'12345'})
 ],[460,360],13)
 add('hwb','8.7(b) · 两层六圈',{...ring('ABCDEF',162),...ring('abcdef',86),O:[230,190]},'AB BC CD DE EF FA ab bc cd de ef fa Aa Bb Cc Dd Ee Ff Oa Oc Oe',[
  s('中心 O 接 a、c、e。由内向外逐层交替染色。','O','Oa Oc Oe',{blue:'ace'}),
  s('和 O 异色的六点是 a、c、e、B、D、F。','OAbCdEf','',{blue:'aceBDF'}),
  s('删去这六点，剩余七点两两不邻接。','OAbCdEf','',{drop:'aceBDF'})
 ],[460,380],15)
 const dir={1:[100,87],2:[100,231],3:[360,231],4:[360,87]}
 const ar={arrows:true,curve:{12:39,'12b':-39,34:39,43:39}}
 add('arcs','10.4 · 按箭头重画',dir,'11 12 12b 23 31 34 43',[
  s('先读第 1 行。环一条，两条平行弧都从 1 指向 2。','1','11 12 12b',ar),
  s('再看 3 的出弧。它可以到 1 或 4，第三行为 1、0、0、1。','3','31 34',ar),
  s('从 1 到 4 的最短走法走三步。第一步能选两条不同弧。','14','12 12b 23 34',ar)
 ],[460,274])
 add('chrom','12.1 · 按教材图 12.4 补图',{1:[35,144],2:[146,144],3:[230,35],4:[314,144],5:[425,144]},'12 23 24 34 45',[
  s('先数三角形的着色。2、3、4 有 k、k−1、k−2 种选择。','234','23 24 34'),
  s('两个叶子互不影响，各有 k−1 种颜色可用。','15','12 45'),
  s('一种实际三色方案。1 与 4 同色，5 与 2 同色。','25','',{blue:'14',gold:'3',tones:'12345'})
 ],[460,190],19)
 const two={1:[77,58],3:[77,192],2:[383,35],4:[383,125],5:[383,215]}
 add('match','13.1 · 用二部图重新排点',two,'12 14 34 32 15 35',[
  s('左侧 1、3 互不邻接，右侧 2、4、5 也互不邻接。','13','',{blue:'245'}),
  s('一份最大匹配 ac。两条边不接触，已饱和左边所有点。','','12 34'),
  s('加上 f，得到极小边覆盖 acf，五个点都碰到了选中的边。','','12 34 35'),
  s('只选左边两点即盖住每条边。右侧三点则是最大独立集。','13','',{blue:'245'})
 ],[460,254])
 const grid={1:[115,38],2:[74,134],3:[33,230],4:[248,38],5:[248,134],6:[248,230],7:[412,38],8:[412,134],9:[412,230]}
 const mail={weight:{12:5,23:5,36:9,69:4,89:4,78:3,47:4,14:2,25:6,45:3,56:4,58:4}}
 add('mail','14.8 · 邮递员补边',grid,Object.keys(mail.weight).join(' '),[
  s('原图权重和为 53，四个高亮顶点为奇度。','2468','',mail),
  s('2 和 4 之间复制 2–1–4，增加 7。','24','12 14',mail),
  s('另外复制 6–5–8，增加 8。高亮的四条边均走两次。','2468','12 14 56 58',mail)
 ],[460,268])
 const pertPos={S:[56,104],A:[230,42],B:[230,166],T:[404,104]}
 const pertOpt={arrows:true,weight:{SA:3,SB:2,AT:2,BT:5}}
 add('pert','PERT · 正向 TE 与反向 TL',pertPos,'SA SB AT BT',[
  s('正向按拓扑序取 max：TE(S)=0，TE(A)=3，TE(B)=2，TE(T)=max(5,7)=7。','T','SA SB AT BT',{...pertOpt,label:{S:0,A:3,B:2,T:7}}),
  s('反向按逆拓扑序取 min：TL(T)=7，TL(A)=5（有 2 天缓冲），TL(B)=2，TL(S)=0。','SBT','SB BT',{...pertOpt,blue:'A',label:{S:0,A:5,B:2,T:7}}),
  s('总时差 TL(v)−TE(u)−w=0 的活动连成关键路径 S→B→T，最短工期 7。','SBT','SB BT',pertOpt)
 ],[460,214],20)
 const tjPos={1:[68,104],2:[196,42],3:[196,166],4:[382,166]}
 const tjAr={arrows:true,curve:{31:28}}
 add('tarjan','Tarjan · 一遍 DFS 弹出强连通分支',tjPos,'12 23 31 34',[
  s('从 1 深入到 4，依次标记 dfn=low=1,2,3,4 并全部压入待分组栈。','1234','12 23 34',{...tjAr,label:{1:1,2:2,3:3,4:4}}),
  s('点 4 无出弧且 low[4]=dfn[4]=4，立刻从栈顶单独弹出强分支 {4}。','123','12 23',{...tjAr,gold:'4',label:{1:1,2:2,3:3,4:4}}),
  s('回到 3 发现弧 3→1 指向仍在栈中的 1，low[3] 与 low[2] 沿回溯更新为 1。','123','31',{...tjAr,gold:'4',label:{1:1,2:1,3:1,4:4}}),
  s('回到 1 满足 low[1]=dfn[1]=1，将栈内 3、2、1 一次弹出，得到 {1,2,3}。','123','12 23 31',{...tjAr,gold:'4'})
 ],[460,214],20)
 const flPos={s:[54,104],a:[230,42],b:[230,166],t:[406,104]}
 const flBase={arrows:true,weight:{sa:3,sb:2,at:2,bt:3,ab:1}}
 add('flow','最大流与最小割 · 残量增广',flPos,'sa sb at bt ab',[
  s('初始容量网络：边旁数字为容量上限，从源 s 向汇 t 推送流。','s','',flBase),
  s('沿 s→a→t 推流 2，再沿 s→b→t 推流 2，累计流值 = 4。','st','sa at sb bt',{arrows:true,weight:{sa:'2/3',sb:'2/2',at:'2/2',bt:'2/3',ab:'0/1'}}),
  s('最后沿 s→a→b→t 增广 1，累计流值 = 5，残量图再无 s 到 t 路径。','st','sa ab bt',{arrows:true,weight:{sa:'3/3',sb:'2/2',at:'2/2',bt:'3/3',ab:'1/1'}}),
  s('割 S={s} 向外总容量 3+2 = 5，恰等于当前流值 5，证明最大流已最优！','s','sa sb',{...flBase,blue:'abt',text:[[138,104,'最小割=5']]})
 ],[460,214],19)

 const pet={...ring('01234',155),...ring('abcde',75)}
 const tags={a:'0′',b:'1′',c:'2′',d:'3′',e:'4′'}
 add('pet','彼得森图 · 围长与周长',pet,'01 12 23 34 40 ac ce eb bd da 0a 1b 2c 3d 4e',[
  s('内层跳两格相连，外层跳一格相连。每个点恰有三个邻居。','','',{tags}),
  s('外五圈是最短圈之一。试着找更短的圈，先问要跨几条辐条。','','01 12 23 34 40',{tags}),
  s('沿高亮边走 1、2、3、4、4′、2′、0′、3′、1′、1，恰好只漏掉 0。','1234abcde','12 23 34 4e ce ac da bd 1b',{tags})
 ],[460,354],17)
 // Diagrams reconstructed from the topic sheets. No source documents are embedded.
 const pScc={c:[60,38],d:[60,168],e:[220,103],i:[348,35],h:[420,104],f:[190,199],g:[348,199]}
 add('pastScc','沿箭头找能回来的点',pScc,'cd de ec ei ih he ef eg fg',[
   s('先找从 e 出发能返回 e 的路线。','','',{arrows:true}),
   s('两个圈共用 e，五个点可以互相到达。','cdeih','cd de ec ei ih he',{arrows:true}),
   s('f 能到 g，g 无法回来。它们各是一个单点强连通分支。','cdeih','fg',{arrows:true,blue:'f',gold:'g'})
 ],[460,235])
 const kp={A:[85,56],B:[85,180],1:[365,32],2:[365,118],3:[365,204]}
 add('pastDirac','K₂,₃ 的交替路径',kp,'A1 A2 A3 B1 B2 B3',[
   s('两侧分别有 2、3 个点。最小度是 2。','AB','',{blue:'123'}),
   s('交替走 1–A–2–B–3，五个点恰好各经过一次。','AB','A1 A2 B2 B3',{blue:'123'}),
   s('两端 1 和 3 在同一侧，不能直接相连。任一圈在两侧用点数相等。','13','A1 A2 B2 B3')
 ],[460,236])
 const lc={A:[88,57],B:[148,188],C:[310,188],D:[372,57],E:[310,29],F:[148,29],x:[201,92]}
 const rim='AB BC CD DE EF FA'
 add('pastLongest','最长圈反证 · 接触点与后继',lc,rim+' Ax xD',[
   s('把 A、D 看成接触点 u、v。x 代表可以经过的圈外部分。','AD',rim,{blue:'x'}),
   s('沿 A→B→C→D→E→F→A 读圈，对应后继是 B 和 E。假设它们之间还有一条边。','BE','BE',{edges:rim+' Ax xD BE',dashed:['BE']}),
   s('走 A–x–D–C–B–E–F–A，原圈的点全在，还多了 x。因而后继之间不能有这条边。','BE','Ax xD CD BC BE EF FA',{edges:rim+' Ax xD BE',blue:'x',remove:['AB','DE']})
 ],[460,221])
 const bt={A:[75,78],B:[230,78],C:[385,78],D:[75,214],E:[230,214],F:[385,214]}
 const refs={curve:{AC:-106},dashed:['AC','DE','EC','CF'],text:[[55,151,'a'],[133,169,'b'],[211,147,'c'],[310,65,'d'],[310,240,'e'],[230,18,'f'],[150,240,'g'],[323,166,'h'],[408,152,'i']]}
 add('pastBasis','实线为树枝，虚线为弦',bt,'AD AE BE BC EF AC DE EC CF',[
   s('先找五条树枝 a 到 e。边名在旁边，端点名在圆内。','','',refs),
   s('加入 f 后，树中从 A 到 C 走 b、c、d。得到基本回路 {b,c,d,f}。','AC','AC AE BE BC',refs),
   s('先只看树。删掉 c，右上两点 B、C 与其余四点断开。','BC','BC',{...refs,only:['AD','AE','BC','EF'],blue:'ADEF',text:[]}),
   s('回到原图。高亮边跨越两侧，正好是 {c,f,h,i}。','BC','BE AC EC CF',{...refs,blue:'ADEF'})
 ],[460,262])
 add('pastMatrix','五列还原成五条边',{A:[121,36],B:[342,36],C:[342,200],D:[121,200]},'AD AB CD AC BC',[
   s('圆内是行名，边上是列号。第 1、3 列只看见一个 1，另一端接到缺行 D。','D','AD CD',{weight:{AD:1,AB:2,CD:3,AC:4,BC:5}}),
   s('选 1、3、4 围成三角形，漏掉 B。','','AD CD AC',{weight:{AD:1,AB:2,CD:3,AC:4,BC:5}}),
   s('选 2、4、5 围成另一个三角形，漏掉 D。','','AB AC BC',{weight:{AD:1,AB:2,CD:3,AC:4,BC:5}}),
   s('例如选 1、2、5，就能把四点都连起来。其他合法组选法同理。','','AD AB BC',{weight:{AD:1,AB:2,CD:3,AC:4,BC:5}})
 ],[460,236])
 add('pastWalk','回路题 · 外框四点和中心 5',{1:[115,211],2:[345,211],3:[345,31],4:[115,31],5:[230,121]},'14 12 34 32 45 25 51 53',[
   s('沿箭头行进，长度不超过四，按起点区分闭通路。','','',{arrows:true}),
   s('三组点依次为 {1,3}、{2,4}、{5}。每一步只能去下一组。','13','',{arrows:true,blue:'24',gold:'5'}),
   s('从 5 出发，可以走 5→1→4→5。改成从 1 出发，算作另一条回路。','5','51 14 45',{arrows:true})
 ],[460,242])
 const sh={0:[46,33],1:[46,303],2:[414,33],3:[300,102],4:[141,176],5:[160,102],6:[319,176],7:[414,303]}
 add('pastDual','八点见证图 · 一个面对应一个点',sh,'01 02 04 05 14 17 23 26 27 35 36 45 46 67',[
   s('外边界为 0–2–7–1–0。先数七个内面和一个外面。','','02 27 17 01'),
   s('高亮三角面 014。与它共边的面分别为外面 0271、左下面 1764、三角面 045。','014','01 14 04'),
   s('将面 014 对应到点 1。它的三个相邻面恰对应点 0、4、7。','1','01 14 17',{blue:'047'})
 ],[460,335])
 const tennis={}, names={A:'AB',B:'CD',C:'AE',D:'BC',E:'DE',a:'CE',b:'BE',c:'BD',d:'AD',e:'AC'}
 for(let j=0;j<5;j++){
   const t=-Math.PI/2+2*Math.PI*j/5
   for(const [labels,r] of [['ABCDE',153],['abcde',72]])
     tennis[labels[j]]=[230+r*Math.cos(t),184+r*Math.sin(t)]
 }
 add('pastTennis','每个顶点是一对搭档',tennis,'AB BC CD DE EA Aa Bb Cc Dd Ee ac ce eb bd da',[
   s('两对搭档没有共同成员才连边。每个顶点有三个邻点。','','',{tags:names}),
   s('第一天三场。AB 对 CD、AC 对 BD、AD 对 BC。六个二人组各只出现一次。','','AB ce Dd',{tags:names}),
   s('第二天四场。看高亮边的八个端点，没有一对搭档重复出场。','','Aa eb BC DE',{tags:names}),
   s('第三天四场。比赛之间可以复用选手，不可复用同一对搭档。','','EA bd CD ac',{tags:names}),
   s('第四天四场。四天的高亮边合起来，恰好是全部 15 条边。','','Ee da Cc Bb',{tags:names})
 ],[460,342],21)
 const dense={A:[70,70],B:[230,70],C:[390,70],D:[70,203],E:[230,203],F:[390,203]}
 const arc={AC:-98,DF:98}
 add('pastDense','图甲 · 交叉处不是顶点',dense,'AB BC DE EF AD BE CF AE DB BF EC AC DF',[
   s('题图。先数六个点各自的度。上、下弧线各算一条边。','','',{curve:arc}),
   s('B、E 各自邻接其他所有点。缺的两对是 AF、CD。','BE','AB BC BE DB BF AE DE EF EC',{curve:arc}),
   s('先给 B、E 着色，再看剩下的四圈 A–C–F–D–A。','B','AC CF DF AD',{curve:arc,blue:'E'}),
   s('A 和 F 互不相邻。取其余四点能盖住所有边。','BCDE','',{curve:arc,blue:'AF'})
 ],[460,274])
 const waist={U:[230,32],V:[230,225],A:[35,128],B:[137,128],C:[323,128],D:[425,128]}
 add('pastWaist','图乙 · 先找一组点割',waist,'UA UB UC UD VA VB VC VD AB CD',[
   s('题图。腰部只有 AB 和 CD。先猜需要删掉几个点才能断开。'),
   s('删 U 以后，V 仍与四个腰点相邻。','V','VA VB VC VD',{drop:'U'}),
   s('再删 V。AB、CD 各成一块，两个点就足够断开。','AB','AB CD',{drop:'UV',blue:'CD'}),
   s('恢复原图。第 1 色可给 UA、VB、CD，三条边两两不相接。','','UA VB CD'),
   s('第 2 色给 UB、VA。','','UB VA'),
   s('第 3 色给 UC、VD、AB。','','UC VD AB'),
   s('第 4 色给 UD、VC。所有边都已涂到。','','UD VC')
 ],[460,260])
 return gallery
})()
function drawGraph(g,s){
 const [w,h]=g.size,r=g.r
 const nodes=s.nodes||g.nodes
 const paint={a:'#087669',b:'#365eab',c:'#996016'}
 let t=`<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${g.name}。${s.caption}" xmlns="http://www.w3.org/2000/svg">`
 let weights=''
 for(const k of s.edges?s.edges.split(' '):g.edges){
   const [u,v]=k
   if(s.drop?.includes(u)||s.drop?.includes(v)||s.only&&!s.only.includes(k)||s.remove?.includes(k))continue
   const [x,y]=nodes[u], [X,Y]=nodes[v],sel=s.e.includes(k)
   const col=sel?'var(--red)':'var(--light)',b=s.curve?.[k]||0
   const length=Math.hypot(Y-y,X-x)||1,mx=(X+x)/2-(Y-y)/length*b,my=(Y+y)/2+(X-x)/length*b
   let d=u===v?`M${x-11},${y-12} c-63,-78 85,-78 22,0`:`M${x},${y} Q${mx},${my} ${X},${Y}`
   t+=`<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${sel?1:0.72}" stroke-width="${sel?5:2.6}" ${s.dashed?.includes(k)?'stroke-dasharray="7 4"':''}/>`
   if(s.arrows){
     const deg=u===v?128:Math.atan2(Y-my,X-mx)*180/Math.PI
     t+=`<path d="M-18,0 l-13,-6 v12 Z" fill="${col}" transform="translate(${X},${Y}) rotate(${deg})"/>`
   }
   if(s.weight?.[k]){const wl=String(s.weight[k]).length;weights+=`<g transform="translate(${(x+X)/2},${(y+Y)/2})"><circle r="${wl>1?17:13}" fill="var(--paper)"/><text fill="var(--ink)" y="${wl>1?4.5:6}" font-size="${wl>1?13:17}" text-anchor="middle">${s.weight[k]}</text></g>`}
 }
 t+=weights
 for(const [v,[x,y]] of Object.entries(nodes)){
  if(s.drop?.includes(v))continue
  const index=s.h.includes(v)?1:s.blue?.includes(v)?2:s.gold?.includes(v)?3:0
  const col=[null,paint.a,paint.b,paint.c][index],name=s.tags?.[v]??(s.tones?.includes(v)?v+'·'+index:s.label?v+'·'+s.label[v]:v)
  t+=`<g transform="translate(${x},${y})"><circle r="${r}" stroke-width="2.2" stroke="${col||'var(--ink)'}" fill="${col||'var(--paper)'}"/><text font-size="${name.length>1?14:r<15?15:17}" text-anchor="middle" font-weight="bold" fill="${col?'white':'var(--ink)'}" y="5.5">${name}</text></g>`
 }
 for(const [x,y,str] of s.text||[]) t+=`<text x="${x}" y="${y}" text-anchor="middle" font-size="16" fill="var(--ink)">${str}</text>`
 return t+'</svg>'
}
function initDemo(el){
 const g=pictures[el.dataset.demo],end=g.steps.length-1
 let i=0
 el.innerHTML=`<div class="step"><strong>${g.name}</strong><div class="stepbtn"><button>上一步</button><button>下一步</button></div></div><div class="plot"></div><div class="caption" aria-live="polite"></div><div class="snapshots">${[0,end].map(j=>'<figure>'+drawGraph(g,g.steps[j])+'<figcaption>'+g.steps[j].caption+'</figcaption></figure>').join('')}</div>`
 const [back,next]=el.querySelectorAll('button')
 function renderPlot(){
   el.querySelector('.plot').innerHTML=drawGraph(g,g.steps[i])
   el.querySelector('.caption').innerHTML=`<b>${i+1} / ${end+1}</b>${g.steps[i].caption}`
   back.disabled=!i
   next.textContent=i===end?'重看':'下一步'
 }
 back.onclick=()=>{if(i)i--;renderPlot()}
 next.onclick=()=>{i=(i+1)%(end+1);renderPlot()}
 renderPlot()
}
