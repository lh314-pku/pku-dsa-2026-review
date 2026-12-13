import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');
const bankRoot = path.join(repoRoot, '2026题库');
const ojRoot = path.join(repoRoot, 'OpenJudge题库');

function parseCsvFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
  return text.split(/\r?\n/).filter(Boolean).slice(1).map((line) => {
    const out = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') inQ = !inQ;
      else if (c === ',' && !inQ) { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out;
  });
}

// Build map: globalId -> all available OpenJudge links across all contests
const setBaseMap = {};
for (const [cat, title, dir, cnt, link, start] of parseCsvFile(path.join(ojRoot, '题集清单.csv'))) {
  setBaseMap[title] = { cat, link: link.replace(/\/$/, ''), start };
}
const allOjLinksByGid = {};
for (const [cat, setTitle, localId, title, gid] of parseCsvFile(path.join(ojRoot, '题目总表.csv'))) {
  const info = setBaseMap[setTitle];
  if (!info || !gid) continue;
  const fullUrl = `${info.link}/${localId}/`;
  (allOjLinksByGid[gid] ||= []).push({ cat, setTitle, localId, url: fullUrl, start: info.start });
}

function resolveSubmitLinks(globalId, fallbackUrl) {
  const list = allOjLinksByGid[globalId] || [];
  const seen = new Set();
  const links = [];
  const pushLink = (label, url, kind) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    links.push({ label, url, kind });
  };

  // Priority 1: 2026普通班上机练习（作业） (open until 12-16)
  const pracHw = list.find((x) => x.url.includes('/2026practicerh/'));
  if (pracHw) pushLink('2026上机练习(作业)', pracHw.url, 'open');

  // Priority 2: 2026普通班上机练习题 (open until 12-16)
  const pracPast = list.find((x) => x.url.includes('/2026practicer/'));
  if (pracPast) pushLink('2026上机练习题', pracPast.url, 'open');

  // Priority 3: Permanent 01-章节练习题 (always open "进行中"!)
  const chap = list.find((x) => x.cat === '01-章节练习题');
  if (chap) pushLink('常驻章节练习(永久可交)', chap.url, 'permanent');

  // Priority 4: 2026 original homework URL (useful for Ch8 / Ch10-12 submission)
  const hw26 = list.find((x) => x.url.includes('/2026dsa') || x.url.includes('/2026chapter'));
  if (hw26) pushLink('2026原作业入口', hw26.url, 'homework');

  if (!links.length && fallbackUrl) pushLink('OpenJudge', fallbackUrl, 'open');
  return links;
}

// Curated metadata for all 45 problems (keyed by globalId)
const META = {
  // === P0 (14) ===
  '5467': {
    tier: 'P0', day: 1, slot: 'Day 1 上午', module: 'm0', tags: ['map', '模拟'],
    sourceLabel: '作业 Ch2-B', pastBadge: '',
    hint: '用 map<int, int, greater<int>> 按幂次降序累加系数。读入两行多项式时遇到幂次 < 0 结束，注意同一多项式内可能多次出现相同幂次，都要 +=。最后只输出系数非 0 的项。',
    pitfall: '同一多项式内部有重复幂次必须累加；系数抵消为 0 的项不输出；输出格式 `[ 系数 幂次 ]` 注意空格。'
  },
  '3866': {
    tier: 'P0', day: 1, slot: 'Day 1 上午', module: 'm1', tags: ['单调队列', 'deque'],
    sourceLabel: '作业 Ch3-A', pastBadge: '',
    hint: '用 deque 存下标维护单调递增队列（求最小值）和单调递减队列（求最大值）。核心：入队前弹出队尾所有“又老又差”的下标，再弹出队头 <= i - k 的过期下标，i >= k - 1 时队头即答案。',
    pitfall: 'n <= 10^6 必须关闭流同步（ios::sync_with_stdio(false); cin.tie(nullptr);）或用 scanf/printf，否则容易 TLE。'
  },
  '5444': {
    tier: 'P0', day: 1, slot: 'Day 1 上午', module: 'm1', tags: ['栈模拟'],
    sourceLabel: '作业 Ch3-B', pastBadge: '23D 真题',
    hint: '按 1..n 顺序入栈贪心模拟：对目标序列每个数 x，若栈空或栈顶 != x 就持续 push(cur++)，直到栈顶 == x 弹出；若 cur > n 仍匹配不上则非法。',
    pitfall: '必须把 PUSH/POP 操作先存进 vector，全部合法再统一输出，绝不能边跑边输出；还要注意目标元素越界（<1 或 >n）。'
  },
  '3882': {
    tier: 'P0', day: 1, slot: 'Day 1 上午', module: 'm1', tags: ['双栈', '表达式求值'],
    sourceLabel: '作业 Ch3-C', pastBadge: '',
    hint: '维护数字栈 num 和运算符栈 op。遇数字拼完整整数入 num；遇 ( 入 op；遇 ) 算到 (；遇运算符时只要栈顶优先级 >= 当前优先级就先算栈顶（先弹右操作数 b 再弹左操作数 a）。',
    pitfall: '同级运算符必须用 >= 保证左结合；减法和除法注意操作数顺序是 a - b 和 a / b；多位数不要漏拼。'
  },
  '1408': {
    tier: 'P0', day: 1, slot: 'Day 1 下午', module: 'm2', tags: ['KMP', '循环节'],
    sourceLabel: '作业 Ch4-B', pastBadge: '25A 真题',
    hint: '求前缀函数 pi[0..n-1]，最小循环节长度 p = n - pi[n-1]。当且仅当 n % p == 0 时整个串由该循环节整除重复构成，答案 n / p，否则为 1。',
    pitfall: '以单独的 "." 结束输入；|s| <= 10^6 要注意 IO 速度；千万别误用未覆盖末位的 next[0..n-1]！'
  },
  '5414': {
    tier: 'P0', day: 2, slot: 'Day 2 上午', module: 'm3', tags: ['二叉树', '递归建树'],
    sourceLabel: '作业 Ch5-A', pastBadge: '24A 真题',
    hint: '后序最后一位 post[postR] 是根；在中序 [inL, inR] 找到根的位置 pos，左子树长度 leftLen = pos - inL，递归先输出根、再递归左子树 [inL, pos-1] & [postL, postL+leftLen-1]、再右子树。',
    pitfall: '输入是两行不定长整数，必须用 getline + stringstream 读入，不要假定已知节点个数！'
  },
  '705': {
    tier: 'P0', day: 2, slot: 'Day 2 上午', module: 'm4', tags: ['扩展域并查集'],
    sourceLabel: '作业 Ch6-B', pastBadge: '高危未考作业',
    hint: '开 2*N 扩展域并查集：x 表示同类，x+N 表示敌对团伙。收到 D a b 时合并 (a, b+N) 与 (b, a+N)；查询 A a b 时分别判 find(a)==find(b) 与 find(a)==find(b+N)。',
    pitfall: '多组数据 T 每次必须重新初始化 1..2N；输出英文句子大小写和标点必须逐字对齐样例。'
  },
  '5442': {
    tier: 'P0', day: 2, slot: 'Day 2 下午', module: 'm5', tags: ['MST', 'Kruskal', '并查集'],
    sourceLabel: '作业 Ch7-A', pastBadge: '20D 真题',
    hint: '把所有无向边存进结构体数组，按权值升序 sort，用并查集逐边合并，若两点不连通则累加边权。',
    pitfall: '输入格式比较特殊：每行先给字母和边数 k，再给 k 对 (目标字母, 权值)，注意字母转 0..n-1。'
  },
  '5443': {
    tier: 'P0', day: 2, slot: 'Day 2 下午', module: 'm5', tags: ['最短路', 'Dijkstra/Floyd'],
    sourceLabel: '作业 Ch7-B', pastBadge: '23A 真题',
    hint: '用 map<string,int> 把地点名映射到编号。P < 30，每次查询跑一次 Dijkstra（记录 pre[] 前驱数组）或直接 Floyd + 路径还原都很稳。',
    pitfall: '两点间可能有重边，建图取 min！起点等于终点时只输出一个地点名，不要多打印箭头。'
  },
  '4865': {
    tier: 'P0', day: 2, slot: 'Day 2 下午', module: 'm5', tags: ['拓扑排序', '小根堆'],
    sourceLabel: '作业 Ch7-C', pastBadge: '高危未考作业',
    hint: 'Kahn 拓扑排序 + 小根堆 priority_queue<int, vector<int>, greater<int>>，每次弹编号最小且入度为 0 的点，并把邻接点入度减一。',
    pitfall: '输出每个顶点带小写 v 前缀，如 `v1 v3 v2 v6 v4 v5`！编号从 1 开始。'
  },
  '5472': {
    tier: 'P0', day: 1, slot: 'Day 1 下午', module: 'm6', tags: ['归并排序', '逆序对'],
    sourceLabel: '作业 Ch8-A（待补交）', pastBadge: '22B 真题', needsSubmit: true,
    hint: '标准归并排序：合并 [l, mid] 与 [mid+1, r] 时，每当 a[i] > a[j]，累加逆序对 mid - i + 1。',
    pitfall: '逆序对总数养成习惯开 long long；归并完别忘把 tmp[l..r] 拷回 a[l..r]；以 N = 0 结束。'
  },
  '37': {
    tier: 'P0', day: 2, slot: 'Day 2 下午', module: 'm8', tags: ['字符串', '模拟'],
    sourceLabel: '作业 Ch10-A', pastBadge: '21B 真题',
    hint: '先把词典存入 vector（保持原顺序）和 unordered_set（快速判完全一致）。对每个查询词：若在 set 中输出 is correct；否则遍历词典 vector，逐个判断编辑距离是否为 1（等长差1字符，或差1长度可删1字符匹配）。',
    pitfall: '相似词必须按词典原输入顺序输出，绝不能排序！注意 `#` 分别结束词典和查询两部分。'
  },
  '21509': {
    tier: 'P0', day: 2, slot: 'Day 2 下午', module: 'm7', tags: ['对顶堆', '中位数'],
    sourceLabel: '往年 20C = 24D', pastBadge: '复现 2 次',
    hint: '左大根堆 lo 存较小一半，右小根堆 hi 存较大一半。每次读入 x：lo.push(x); hi.push(lo.top()); lo.pop(); 若 lo.size() < hi.size() 则把 hi.top() 挪回 lo。奇数位直接输出 lo.top()。',
    pitfall: 'N <= 10^5 要关流同步并用 `\\n`；小根堆语法 `priority_queue<int, vector<int>, greater<int>>` 别写反！'
  },
  '27329': {
    tier: 'P0', day: 1, slot: 'Day 1 下午', module: 'm6', tags: ['排序', '双指针', '逆序对变形'],
    sourceLabel: '往年 23C = 25D', pastBadge: '复现 2 次',
    hint: '把 a[i]+a[j] > b[i]+b[j] 移项为 (a[i]-b[i]) + (a[j]-b[j]) > 0。设 d[i] = a[i]-b[i]，因对称性排序不影响对数！升序排 d 后双指针 l=0, r=n-1：若 d[l]+d[r] > 0 则 ans += r - l, r--，否则 l++。',
    pitfall: 'a[i], b[i] <= 10^9 且对数可达 n*(n-1)/2，数组 d 和答案 ans 必须全开 long long！'
  },

  // === P1 (17) ===
  '1936': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['签到', '字符串'],
    sourceLabel: '作业 Ch2-A', pastBadge: '',
    hint: '扫描 str 找 ASCII 码最大字符的第一个位置 pos（用严格 >），再用 str.insert(pos + 1, substr) 输出。',
    pitfall: '多组输入 while(cin >> str >> sub)；有多个最大字符时只取第一个（必须用 > 而不是 >=）。'
  },
  '7207': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['模拟', '二维数组'],
    sourceLabel: '作业 Ch2-C', pastBadge: '',
    hint: '令 M = 2*N - 1，把 1 放在 (0, M/2)，之后每次尝试往右上方 (r-1, c+1) 走（越界回绕），若在右上角或目标格已填则改为正下方 (r+1, c)。',
    pitfall: '巨坑：输入是 N，但要求构造的是 (2N-1) x (2N-1) 的幻方，不是 N x N！'
  },
  '938': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['签到', '双指针'],
    sourceLabel: '作业 Ch4-A', pastBadge: '',
    hint: '双指针 i 扫 s、j 扫 t：若 s[i] == t[j] 则 i++，j 每次都 ++，最后看 i == s.size()。',
    pitfall: '多组 EOF 输入；输出是首字母大写的 Yes / No。'
  },
  '5349': {
    tier: 'P1', day: 1, slot: 'Day 1 上午', module: 'm1', tags: ['字符串', '模拟'],
    sourceLabel: '作业 Ch4-C', pastBadge: '',
    hint: '把模板拆成若干个“允许字符集合”（普通字符集合大小为 1，[...] 内为一个集合），统一转小写后逐位检查学生字符串长度和每位是否匹配。',
    pitfall: '匹配时不区分大小写（转 tolower），但输出时必须输出学生的原始字符串（保留原大小写）！行号从 1 开始。'
  },
  '2721': {
    tier: 'P1', day: 2, slot: 'Day 2 上午', module: 'm3', tags: ['二叉树', '建树与遍历'],
    sourceLabel: '作业 Ch5-C', pastBadge: '',
    hint: '数每行 `-` 的个数得深度 d，用 last[d] 存该深度最近节点。新节点挂在 last[d-1] 的左槽（若未占）或右槽；即使字符是 `*` 也要占掉对应槽位，但不更新 last[d]。',
    pitfall: '`*` 只是空节点占位符，遍历时不输出；每组以 `0` 结束，组与组之间输出空行。'
  },
  '6308': {
    tier: 'P1', day: 2, slot: 'Day 2 上午', module: 'm3', tags: ['树转换', 'DFS'],
    sourceLabel: '作业 Ch6-A', pastBadge: '',
    hint: '原树高度 h1 直接扫 d/u 维护当前深度取 max；左儿子右兄弟二叉树高度 h2 写递归 dfs(binDepth)：在当前层维护第 childCnt 个孩子，递归 dfs(binDepth + childCnt)。',
    pitfall: '多组以 `#` 结束；输出格式 `Tree k: h1 => h2` 注意编号和空格。'
  },
  '1526': {
    tier: 'P1', day: 2, slot: 'Day 2 上午', module: 'm4', tags: ['并查集', '模板'],
    sourceLabel: '作业 Ch6-C', pastBadge: '',
    hint: '基础并查集：初始连通块数 ans = n，每条同信仰关系合并两个不同集合时 ans--。',
    pitfall: '多组以 `0 0` 结束；输出 `Case X: ans`。'
  },
  '2703': {
    tier: 'P1', day: 1, slot: 'Day 1 下午', module: 'm0', tags: ['结构体排序', '模拟'],
    sourceLabel: '作业 Ch8-B（待补交）', pastBadge: '20B 真题', needsSubmit: true,
    hint: '枚举所有点对 (i, j) (i < j) 存入 vector，按距离平方降序排序，平方相等时按 i 升序、j 升序。',
    pitfall: '用整数距离平方比较防止浮点精度误差；输出 `fixed << setprecision(2)`。'
  },
  '4': {
    tier: 'P1', day: 1, slot: 'Day 1 下午', module: 'm0', tags: ['map', '字符串'],
    sourceLabel: '作业 Ch8-C（待补交）', pastBadge: '', needsSubmit: true,
    hint: '跳过 `-`，按字母表映射成 7 位数字并插 `-` 成 `xxx-xxxx`，放入 map<string,int> 计数（自动按字典序排列），只输出次数 > 1 的项。',
    pitfall: '若全部号码都只出现 1 次，输出 `No duplicates.`（别漏末尾句号！）。'
  },
  '21507': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['签到', 'unordered_set'],
    sourceLabel: '往年 20A', pastBadge: '期末签到',
    hint: '每组用 unordered_set<int> 记录出现过的数字，未出现就输出并加入 set。',
    pitfall: '多组 T 每次要清空 set；注意输入规模大时关流同步，输出避免多余尾空格。'
  },
  '23512': {
    tier: 'P1', day: 1, slot: 'Day 1 上午', module: 'm1', tags: ['签到', '栈'],
    sourceLabel: '往年 21A', pastBadge: '期末签到',
    hint: '扫字符串：遇左括号入栈；遇右括号时若栈空直接 Impossible，否则弹栈顶左括号，若与当前右括号不同类则替换次数 ans++。结束时若栈非空也 Impossible。',
    pitfall: '字符串长度可能较大，注意不要做多余拷贝；判断匹配时注意 4 种括号一一对应。'
  },
  '1806': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['签到', 'unordered_map'],
    sourceLabel: '往年 22D', pastBadge: '期末签到',
    hint: '先用 getline 读词典直到空行，用 stringstream 拆出英文和外语存入 unordered_map<string,string>；随后每行查 map，找不到输出 `eh`。',
    pitfall: '词典和查询之间由一个空行分隔，注意 Windows/Linux 换行符（去掉行尾 `\\r` 最稳妥）。'
  },
  '27333': {
    tier: 'P1', day: 0, slot: 'Day 0 今晚热身', module: 'm0', tags: ['签到', '贪心/哈希'],
    sourceLabel: '往年 23B', pastBadge: '期末签到',
    hint: '存在长度 >= 3 的回文子序列，当且仅当存在某个元素首次出现下标 first[x] 与当前下标 i 满足 i - first[x] >= 2！（夹着中间任意一个元素构成 x y x）。',
    pitfall: '多组数据每组必须重置 first 数组；输出全大写 `YES` / `NO`！'
  },
  '30306': {
    tier: 'P1', day: 2, slot: 'Day 2 上午', module: 'm4', tags: ['并查集', '连通块大小'],
    sourceLabel: '往年 25B', pastBadge: '25 期末',
    hint: '并查集维护每个根的大小 sz[root] 和当前连通点对总数 ans。加边 (u, v) 时若 find(u) != find(v)，则 ans += 1LL * sz[ru] * sz[rv] 后合并两集合，每次输出 ans。',
    pitfall: 'ans 必须开 long long！自环或重复边（find(u)==find(v)）时 ans 不变但仍要输出。'
  },
  '25398': {
    tier: 'P1', day: 1, slot: 'Day 1 下午', module: 'm2', tags: ['KMP', '循环节'],
    sourceLabel: '往年 22A', pastBadge: '22 期末',
    hint: '同 1408 跑前缀函数 pi，最小循环节 p = n - pi[n-1]。若 pi[n-1] > 0 && n % p == 0 说明已是循环串答 0；否则补齐到 p 的倍数，答 p - n % p。',
    pitfall: '特判无真前后缀（pi[n-1] == 0）或长度为 1 时，p = n，必须补满整整 n 个（用 `pi[n-1]>0 && n%p==0 ? 0 : p - n%p` 刚好统一处理！）。'
  },
  '963': {
    tier: 'P1', day: 1, slot: 'Day 1 下午', module: 'm2', tags: ['KMP', '循环节'],
    sourceLabel: '往年 24B', pastBadge: '24 期末',
    hint: '跑前缀函数 pi[0..n-1]，遍历每个前缀长度 L = 2..n：令 p = L - pi[L-1]，若 pi[L-1] > 0 && L % p == 0 则输出 `L L/p`。',
    pitfall: '每组先输出 `Test case #k`，每组结束要输出一个空行！N = 0 结束。'
  },
  '184': {
    tier: 'P1', day: 2, slot: 'Day 2 上午', module: 'm4', tags: ['扩展域并查集'],
    sourceLabel: '往年 21D', pastBadge: '21 期末',
    hint: '3 倍扩展域并查集：x 同类、x+N 吃的对象、x+2N 天敌。先判 X>N || Y>N || (d==2 && X==Y) 为假话；再分别检查是否与已有关系冲突，不冲突则同步合并三组域。',
    pitfall: '吃关系是环形 3 周期：X 吃 Y 时合并 (X+N, Y)、(X+2N, Y+N)、(X, Y+2N)。'
  },

  // === P2 (8) ===
  '25397': {
    tier: 'P2', day: 3, slot: 'Day 3 模考 / 下午', module: 'm5', tags: ['Kruskal', '并查集', '冲4必看'],
    sourceLabel: '往年 22C', pastBadge: '22 期末',
    hint: '将树的 N-1 条边按权值升序排序，模拟 Kruskal：合并两连通块 rx, ry 时，除了当前树边 w，跨两块还需补 sz[rx]*sz[ry]-1 条边，为保证唯一 MST 每条新边权取 w+1！累加即可。',
    pitfall: '边权总和远超 int，全程必须用 long long！代码不到 30 行，性价比极高。'
  },
  '30307': {
    tier: 'P2', day: 3, slot: 'Day 3 模考 / 下午', module: 'm8', tags: ['前缀和', '二分', '冲4必看'],
    sourceLabel: '往年 25C', pastBadge: '25 期末',
    hint: '按首字符 c∈a..z 预处理出与 s2 拼接不违禁的所有合法字符列表 valid[c]；据此算出 s1 每个位置贡献长度 2*valid[s1[i]].size() 的前缀和 pref[]；每次询问 k 二分定位所在块 i，再按偏移奇偶取 s1[i] 或 valid[s1[i]][rem/2]。',
    pitfall: '注意询问下标 k 从 0 开始且范围很大，前缀和与 k 全开 long long！'
  },
  '23513': {
    tier: 'P2', day: 3, slot: 'Day 3 下午', module: 'm3', tags: ['递归解析', '二叉树'],
    sourceLabel: '往年 21C', pastBadge: '21 期末',
    hint: '写递归下降解析函数 parse(targetSum)：跳过空白读 `(`，看下一个非空字符若是 `)` 则是空树；否则读整数 val（可能为负！）并递归解析左、右子树。若左右皆空（叶子）且 curSum == target 则命中！',
    pitfall: '空树 `()` 即使目标和为 0 也必须输出 `no`！节点权值可能是负数，不能提前剪枝。'
  },
  '28889': {
    tier: 'P2', day: 3, slot: 'Day 3 下午', module: 'm6', tags: ['坐标旋转', '归并/树状数组'],
    sourceLabel: '往年 24C', pastBadge: '24 期末',
    hint: '|y_i - y_j| <= |x_i - x_j| 等价于 u = x+y 与 v = x-y 的差同号（含 0）。按 (u, v) 升序排序后，统计满足 i < j 且 v_i <= v_j 的顺序对（直接用归并排序求非逆序对，或总对数减去严格逆序对）。',
    pitfall: '完全重合的点 (x_i==x_j, y_i==y_j) 也满足条件计为 1 对；u, v 和答案都要开 long long。'
  },
  '25399': {
    tier: 'P2', day: 3, slot: 'Day 3 下午选做', module: 'm3', tags: ['树形DFS'],
    sourceLabel: '往年 22E', pastBadge: '22 期末',
    hint: '先一次 DFS 算出每个节点的子树大小 sz[u] 与初始不平衡值 |sz[L]-sz[R]|。删除某个叶子时，只有从根到该叶子路径上的祖先子树大小减 1，对应不平衡值变化 ±1，第二次自顶向下 DFS 累加路径增量取最小即可。',
    pitfall: '注意二叉树节点编号 1..n，某个节点可能只有 1 个孩子（另一侧大小为 0），别把只有一个孩子的点误当成叶子。'
  },
  '21515': {
    tier: 'P2', day: 3, slot: 'Day 3 下午选做', module: 'm5', tags: ['二分答案', '01-BFS/Dijkstra'],
    sourceLabel: '往年 20E', pastBadge: '20 期末',
    hint: '二分答案 mid（允许支付的最大边权）：将原图权值 > mid 的边改权为 1（需动用免费名额），<= mid 的边改权为 0，跑 01-BFS 或 Dijkstra 看从 1 到 N 最短路是否 <= K。',
    pitfall: '注意 1 和 N 可能不连通（输出 -1）；答案可能是 0（全部 <= K 条边免费）。'
  },
  '5513': {
    tier: 'P2', day: 3, slot: 'Day 3 选做', module: 'm8', tags: ['map', 'set', '倒排索引'],
    sourceLabel: '作业 Ch10-B', pastBadge: '',
    hint: '逐行读取文本用 stringstream 拆词，用 map<string, set<int>> 记行号、map<string, int> 记词频；最后把词频转进 vector 排序取第 R 名。',
    pitfall: '行号从 1 开始；词频相同时按字典序排序；查不到词输出 -1。'
  },
  '5430': {
    tier: 'P2', day: 3, slot: 'Day 3 选做', module: 'm3', tags: ['表达式树', '大模拟'],
    sourceLabel: '作业 Ch5-B', pastBadge: '',
    hint: '先中缀转后缀并输出；用栈把后缀建表达式树；算树高 h 后在二维字符画布上按满二叉树规则递归填节点和 `/ \\`，去掉每行末尾多余空格；最后递归求值。',
    pitfall: '画图空格与行尾空格极易 WA，时间紧时优先掌握 3882 即可。'
  },

  // === P3 (6) ===
  '23516': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm5', tags: ['压轴', '双维MST'],
    sourceLabel: '往年 21E', pastBadge: '21 压轴',
    hint: '按守卫防御力 v 从小到大逐条加边，动态维护关于攻击力 w 的最小瓶颈生成树（每次成环删去环上最大 w 的边），统计 A*v + B*maxW 最小值。',
    pitfall: '实现复杂，保 3 争 4 阶段建议不死磕。'
  },
  '27351': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm5', tags: ['压轴', '补图BFS'],
    sourceLabel: '往年 23E', pastBadge: '23 压轴',
    hint: '只需数边权为 0 的连通块个数 C，答案即 C - 1。用未访问点集合 set/链表做 BFS：从当前点 u 遍历所有未访问点，排除与 u 有权 1 边的点，其余立刻入队并从未访问集中删除。',
    pitfall: '巧妙但冷门，时间充裕再看。'
  },
  '28985': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm2', tags: ['压轴', '字符串构造'],
    sourceLabel: '往年 24E', pastBadge: '24 压轴',
    hint: '结合 P 中 1 的位置利用最长公共前缀/Border/KMP 检验可行长度并构造 T，边界极多。',
    pitfall: '全站通过率最低的压轴题，战略性放弃。'
  },
  '30269': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm7', tags: ['压轴', '哈夫曼树'],
    sourceLabel: '往年 25E', pastBadge: '25 压轴',
    hint: '小根堆存 (权值 w, 数量 cnt)，每次若队顶 cnt >= 2 就批量两两合并 (2w, cnt/2)，余下 1 个与次小元素合并 1 次。',
    pitfall: '大数据量需要 __int128 / 精细边界处理，容易 WA。'
  },
  '832': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm8', tags: ['高斯消元', '冷门作业'],
    sourceLabel: '作业 Ch10-C', pastBadge: '',
    hint: '对异或线性方程组做模 2 高斯消元，若有矛盾方程无解，否则答案为 2^(自由变元个数)。',
    pitfall: '普通班机考极少单考高斯消元。'
  },
  '612': {
    tier: 'P3', day: 3, slot: '战略放过', module: 'm3', tags: ['四分树', '大模拟'],
    sourceLabel: '作业 Ch10-D', pastBadge: '',
    hint: '二维前缀和快速判断子矩阵是否纯色，分治建四分树后 BFS 生成 01 串，每 4 位转十六进制大写输出。',
    pitfall: '编码细节繁琐，优先级最低。'
  }
};

function walkMd(dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(walkMd(full));
    else if (ent.name.endsWith('.md') && ent.name !== 'README.md') out.push(full);
  }
  return out;
}

function parseProblemMd(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8').replace(/\r\n/g, '\n');
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : path.basename(filePath, '.md');

  const getField = (name) => {
    const re = new RegExp(`^-\\s*\\*\\*${name}\\*\\*：(.+)$`, 'm');
    const m = raw.match(re);
    return m ? m[1].trim() : '';
  };

  const type = getField('类型');
  const chapter = getField('章节');
  const globalId = getField('全局题号');
  const localCode = getField('题号');
  const contests = getField('所属题集');
  const url = getField('题目链接');
  const timeLimit = getField('时间限制');
  const memLimit = getField('内存限制');
  const stats = getField('全站提交/尝试/通过');

  // Split sections by ## Heading
  const sections = {};
  const parts = raw.split(/\n(?=##\s+)/);
  for (const p of parts.slice(1)) {
    const m = p.match(/^##\s+([^\n]+)\n([\s\S]*)$/);
    if (m) {
      sections[m[1].trim()] = m[2].trim();
    }
  }

  const extractCode = (s = '') => {
    const m = s.match(/```[^\n]*\n([\s\S]*?)```/);
    return m ? m[1].replace(/\n$/, '') : s.trim();
  };

  const meta = META[globalId];
  if (!meta) {
    throw new Error(`Missing curated META for globalId=${globalId} (${title})`);
  }

  const submitLinks = resolveSubmitLinks(globalId, url);
  const primaryUrl = submitLinks[0]?.url || url;

  return {
    id: globalId,
    title,
    type,
    chapter,
    localCode: localCode.split('（')[0].trim(),
    contests,
    url: primaryUrl,
    submitLinks,
    timeLimit,
    memLimit,
    stats,
    ...meta,
    description: sections['描述'] || '',
    input: sections['输入'] || '',
    output: sections['输出'] || '',
    sampleInput: extractCode(sections['样例输入'] || ''),
    sampleOutput: extractCode(sections['样例输出'] || ''),
    officialHint: sections['提示'] || ''
  };
}

const files = walkMd(bankRoot);
const problems = files.map(parseProblemMd);

const tierOrder = { P0: 0, P1: 1, P2: 2, P3: 3 };
problems.sort((a, b) => {
  if (tierOrder[a.tier] !== tierOrder[b.tier]) return tierOrder[a.tier] - tierOrder[b.tier];
  if (a.day !== b.day) return a.day - b.day;
  return a.id.localeCompare(b.id, undefined, { numeric: true });
});

const outDir = path.join(siteRoot, 'data');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'problems.js');
fs.writeFileSync(
  outFile,
  `// Auto-generated from 2026题库 (${problems.length} problems)\nwindow.DSA_PROBLEMS = ${JSON.stringify(problems, null, 2)};\n`,
  'utf-8'
);

const counts = problems.reduce((acc, p) => {
  acc[p.tier] = (acc[p.tier] || 0) + 1;
  return acc;
}, {});
console.log(`Built ${problems.length} problems -> ${outFile}`, counts);
