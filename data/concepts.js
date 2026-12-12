// 9 crash-course modules aligned with PKU DSA(A) slides (Ch 2-12)
window.DSA_CONCEPTS = [
  {
    id: 'm0',
    badge: '模块 0 · Day 0 必看',
    title: 'C++ STL 机考速通与读写避坑',
    slideRef: '基础工具（贯通全卷 & 第 2/8 章基础题）',
    readTime: '10 分钟',
    summary: '机考不考手写红黑树或哈希表，把 STL 容器接口、自定义 sort 和 4 种输入套路练熟，能省一半代码量和 80% 的低级 Bug。',
    problemIds: ['1936', '7207', '938', '21507', '1806', '27333', '5467', '2703', '4'],
    sections: [
      {
        heading: '高频 STL 容器 30 秒速查',
        type: 'table',
        headers: ['容器', '头文件', '核心写法 / 坑点', '典型考题'],
        rows: [
          ['vector<T>', '<vector>', 'push_back / assign(n, val) / clear()', '动态数组、邻接表'],
          ['string', '<string>', 'substr(pos, len) / insert(pos, s) / find()', '字符串插入、模拟'],
          ['stack / queue', '<stack> / <queue>', 'pop() 不返回值！必须先 top()/front() 再 pop()', '括号匹配、出栈模拟'],
          ['deque<T>', '<deque>', 'push_back / pop_back / pop_front / front / back', '滑动窗口单调队列'],
          ['priority_queue', '<queue>', '默认大根堆；小根堆必须写 greater<int>', '对顶堆中位数、Dijkstra、拓扑'],
          ['map<K,V>', '<map>', '自动按 K 升序；降序写 map<int,int,greater<int>>', '多项式加法、电话号码'],
          ['unordered_set/map', '<unordered_set/map>', '平均 O(1) 查重与映射，注意多组数据 clear()', '数字去重、词典翻译']
        ]
      },
      {
        heading: '机考 4 种输入套路 & 自定义 sort 铁律',
        type: 'bullets',
        items: [
          '<strong>快读防 TLE</strong>：只要 n ≥ 10⁵，main 开头写 <code>ios::sync_with_stdio(false); cin.tie(nullptr);</code>，换行用 <code>\'\\n\'</code> 别用 <code>endl</code>。',
          '<strong>cin 混用 getline 必踩坑</strong>：<code>cin &gt;&gt; n</code> 后紧接 <code>getline</code>，必须先写 <code>cin.ignore();</code> 吃掉残留换行符！',
          '<strong>不定长一行整数</strong>（如 5414 中后建树）：用 <code>getline(cin, line)</code> + <code>stringstream ss(line); while (ss &gt;&gt; x)</code>。',
          '<strong>sort 严格弱序铁律</strong>：自定义比较函数在两元素相等时<strong>必须返回 false</strong>（绝不能写 &lt;= 或 &gt;=，否则运行时崩溃！）。'
        ]
      }
    ],
    codeTitle: '常用读写、小根堆与自定义 sort 骨架',
    code: `#include <bits/stdc++.h>
using namespace std;

struct Edge { int u, v, w; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // 1. 小根堆（千万别写反！）
    priority_queue<int, vector<int>, greater<int>> minHeap;

    // 2. 降序 map（多项式加法）
    map<int, int, greater<int>> poly;

    // 3. 读不定长一行整数
    string line;
    getline(cin, line);
    stringstream ss(line);
    vector<int> arr;
    int x;
    while (ss >> x) arr.push_back(x);

    // 4. 严格弱序 sort（相等时必须返回 false）
    vector<Edge> edges;
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) {
        if (a.w != b.w) return a.w < b.w;
        return a.u < b.u;
    });
    return 0;
}`,
    blankLines: [11, 14, 18, 25]
  },
  {
    id: 'm1',
    badge: '模块 1 · 课件第 3 章',
    title: '栈模拟、单调队列与双栈表达式',
    slideRef: '对齐课件《第3章 栈与队列.pptx》3.1 火车进出栈 / 表达式求值',
    readTime: '15 分钟',
    summary: '第 3 章作业 3 题全在 P0！核心掌握「贪心入栈模拟」、「单调队列淘汰又老又差元素」和「双栈运算符优先级」。',
    problemIds: ['23512', '5444', '3866', '3882', '5349'],
    interactive: 'sliding',
    sections: [
      {
        heading: '1. 合法出栈序列贪心模拟（5444 堆栈基本操作）',
        type: 'bullets',
        items: [
          '入栈顺序固定为 <code>1, 2, ..., n</code>。维护下一个待入栈数字 <code>cur = 1</code>。',
          '对目标出栈序列的每个数 <code>x</code>：只要栈空或 <code>st.top() != x</code> 且 <code>cur <= n</code>，就不停 <code>push(cur++)</code>。',
          '若此时 <code>st.top() == x</code> 则弹栈；否则序列非法输出 <code>NO</code>。',
          '<strong>关键避坑</strong>：把所有 <code>PUSH/POP</code> 操作先存到 <code>vector&lt;string&gt;</code>，全部合法再统一输出！'
        ]
      },
      {
        heading: '2. 单调队列为什么是 O(n)？（3866 滑动窗口）',
        type: 'bullets',
        items: [
          '求窗口最小值时，如果下标 <code>p &lt; q</code> 且 <code>a[q] &lt;= a[p]</code>：那么 <code>q</code> 既比 <code>p</code> 更新（更晚过期），又比 <code>p</code> 更小——<strong><code>p</code> 永远不可能成为最小值，直接从队尾踢掉！</strong>',
          '双端队列 <code>deque&lt;int&gt;</code> 存<strong>下标</strong>，保证队列内下标递增、对应数值单调递增。',
          '每次循环固定 4 步：① 踢队尾比当前差的元素 ② 当前下标入队尾 ③ 踢队头滑出窗口的下标（<code>dq.front() &lt;= i - k</code>） ④ <code>i &gt;= k - 1</code> 时队头即答案。'
        ]
      },
      {
        heading: '3. 双栈求中缀表达式（3882）',
        type: 'bullets',
        items: [
          '维护数字栈 <code>num</code> 和运算符栈 <code>op</code>，定义优先级：<code>+-</code> 为 1，<code>*/</code> 为 2，<code>(</code> 为 0。',
          '遇运算符 <code>c</code> 时，循环 <code>while (!op.empty() &amp;&amp; prio(op.top()) &gt;= prio(c))</code> 先算栈顶（<strong>&gt;= 保证同级从左往右算</strong>）。',
          '弹出计算时：<strong>先弹右操作数 <code>b</code>，再弹左操作数 <code>a</code></strong>，计算 <code>a op b</code> 压回 <code>num</code>！'
        ]
      }
    ],
    codeTitle: '单调队列求滑动窗口最小值模板（O(n)）',
    code: `deque<int> dq; // 存下标，对应 a[dq] 单调递增
for (int i = 0; i < n; i++) {
    // 1. 队尾“又老又大”的永远没用了，直接踢出
    while (!dq.empty() && a[dq.back()] >= a[i]) {
        dq.pop_back();
    }
    // 2. 当前下标入队尾
    dq.push_back(i);
    // 3. 队头滑出窗口 [i-k+1, i]，踢出
    if (dq.front() <= i - k) {
        dq.pop_front();
    }
    // 4. 窗口形成后，队头即为最小值
    if (i >= k - 1) {
        ansMin.push_back(a[dq.front()]);
    }
}`,
    blankLines: [4, 10, 15]
  },
  {
    id: 'm2',
    badge: '模块 2 · 课件第 4 章',
    title: '字符串与 KMP 前缀函数 / 周期定理',
    slideRef: '对齐课件《第4章 字符串.pptx》slide 35–53（含两种 next 写法差异！）',
    readTime: '15 分钟',
    summary: '近 4 年期末考了 3 次（22A / 24B / 25A）！只需 6 行前缀函数代码 + 1 条周期公式，直接通吃 3 道核心题。',
    problemIds: ['1408', '963', '25398', '28985'],
    interactive: 'kmp',
    sections: [
      {
        heading: '1. 前缀函数 pi[i] 是什么？',
        type: 'bullets',
        items: [
          '定义：<code>pi[i]</code> = 子串 <code>s[0..i]</code> 中，<strong>最长的“真前缀 = 真后缀”的长度</strong>（不能等于子串自身）。',
          '例如 <code>s = "ababa"</code>：<code>pi = [0, 0, 1, 2, 3]</code>（前 5 位里 <code>"aba" == "aba"</code> 长度为 3）。',
          '<strong>为什么 O(n)？</strong> 已知 <code>j = pi[i-1]</code>，新字符 <code>s[i]</code> 若与 <code>s[j]</code> 不等，就把已匹配前缀缩短成它的次长公共前后缀 <code>j = pi[j - 1]</code>，直到相等或 <code>j == 0</code>。'
        ]
      },
      {
        heading: '2. 为什么机考推荐 pi[0]=0 而不是课件的 next[0]=-1？',
        type: 'callout',
        tone: 'warn',
        text: '王乐业老师课件 slide 41 的非优化特征向量 next[0] = -1 相当于把 pi 整体右移 1 位，且 while(j < m-1) 少算了最后一位 next[m]，拿去算整串循环节极易越界或少算末位！机考请直接用 slide 53 的 pi[0] = 0 版本：6 行写完、零越界、pi[n-1] 直接覆盖整串！'
      },
      {
        heading: '3. KMP 周期定理（1 条公式打通 3 题）',
        type: 'bullets',
        items: [
          '对长度 <code>L</code> 的前缀，最小循环节长度 <code>p = L - pi[L - 1]</code>（因为前 <code>k</code> 位等于后 <code>k</code> 位，错开 <code>p</code> 位完全重合）。',
          '<strong>1408 字符串乘方 (25A)</strong>：若 <code>n % p == 0</code> 答案 <code>n / p</code>，否则 <code>1</code>。',
          '<strong>24B 前缀中的周期</strong>：遍历 <code>L = 2..n</code>，若 <code>pi[L-1] &gt; 0 &amp;&amp; L % p == 0</code>，输出 <code>L</code> 和 <code>L / p</code>。',
          '<strong>22A 循环串</strong>：若 <code>pi[n-1] &gt; 0 &amp;&amp; n % p == 0</code> 答案 <code>0</code>；否则补齐到 <code>p</code> 的倍数，答案 <code>p - n % p</code>（自动处理 <code>pi[n-1]==0</code> 需补满 <code>n</code> 个的情况！）。'
        ]
      }
    ],
    codeTitle: 'KMP 前缀函数 pi[] 6 行核心模板',
    code: `vector<int> buildPi(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1, j = 0; i < n; i++) {
        while (j > 0 && s[i] != s[j]) {
            j = pi[j - 1];
        }
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}
// 最小循环节 p = n - pi[n - 1];
// 1408 乘方次数: (n % p == 0) ? (n / p) : 1;
// 22A 最少补字: (pi[n - 1] > 0 && n % p == 0) ? 0 : (p - n % p);`,
    blankLines: [5, 6, 8, 9]
  },
  {
    id: 'm3',
    badge: '模块 3 · 课件第 5~6 章',
    title: '二叉树重建、深度建树与左儿子右兄弟',
    slideRef: '对齐课件《第5章 二叉树.pptx》5.2 &《第6章 树.pptx》6.1',
    readTime: '15 分钟',
    summary: '理解「中序切分左右子树」和「左儿子右兄弟 DFS 深度关系」，5414 / 2721 / 6308 / 21C 全都迎刃而解。',
    problemIds: ['5414', '2721', '6308', '23513', '25399', '5430', '612'],
    sections: [
      {
        heading: '1. 中序 + 后序重建二叉树（5414 · 24A 真题）',
        type: 'bullets',
        items: [
          '<strong>后序</strong>（左-右-根）的最后一个元素 <code>post[postR]</code> 一定是当前子树的根。',
          '在<strong>中序</strong>（左-根-右）的 <code>[inL, inR]</code> 中找到根的位置 <code>pos</code>，立刻得出左子树节点数 <code>leftLen = pos - inL</code>。',
          '切分后序区间：左子树后序 <code>[postL, postL + leftLen - 1]</code>，右子树后序 <code>[postL + leftLen, postR - 1]</code>。',
          '只需输出前序时，甚至不用真的 <code>new</code> 节点，按「打印根 → 递归左 → 递归右」直接输出！'
        ]
      },
      {
        heading: '2. 按缩进深度建树（2721 文本二叉树）',
        type: 'bullets',
        items: [
          '数每行开头的 <code>-</code> 个数得深度 <code>d</code>，维护 <code>last[d]</code> 表示深度 <code>d</code> 最近出现的非空节点。',
          '当前节点的父亲必是 <code>last[d - 1]</code>：若父亲左槽没填过就放左边，否则放右边（注意 <code>*</code> 空节点也要占掉对应左右槽位！）。'
        ]
      },
      {
        heading: '3. 一般树转二叉树「左儿子右兄弟」（6308 树的转换）',
        type: 'bullets',
        items: [
          '在一般树中，节点 <code>u</code> 的第 <code>1, 2, ..., m</code> 个孩子，转成二叉树后变成一串往右下延伸的链：第 1 个孩子在 <code>u</code> 左下方（深度 +1），第 <code>k</code> 个孩子深度 = <strong><code>binDepth(u) + k</code></strong>！',
          '扫 <code>d/u</code> 字符串时，递归函数里记 <code>childCnt = 0</code>，每遇 <code>\'d\'</code> 就 <code>childCnt++</code> 并递归 <code>dfs(binDepth + childCnt)</code>，遇 <code>\'u\'</code> 返回即可，15 行搞定！'
        ]
      }
    ],
    codeTitle: '中序+后序直接输出前序模板（5414）',
    code: `void buildPre(int inL, int inR, int postL, int postR) {
    if (inL > inR) return;
    int root = post[postR];
    ans.push_back(root); // 前序：先记录根

    int pos = inL;
    while (in[pos] != root) pos++;
    int leftLen = pos - inL;

    buildPre(inL, pos - 1, postL, postL + leftLen - 1);
    buildPre(pos + 1, inR, postL + leftLen, postR - 1);
}`,
    blankLines: [3, 8, 10, 11]
  },
  {
    id: 'm4',
    badge: '模块 4 · 课件第 6 章 6.2',
    title: '并查集与扩展域并查集（敌对/食物链）',
    slideRef: '对齐课件《第6章 树.pptx》6.2 父指针表示法与 Union/Find 路径压缩',
    readTime: '15 分钟',
    summary: '一套 12 行并查集骨架，加上“身份分身（扩展域）”思维，直接打通宗教信仰、动态图连通性、发现它抓住它、食物链 4 题！',
    problemIds: ['1526', '30306', '705', '184'],
    interactive: 'dsu',
    sections: [
      {
        heading: '1. 基础并查集 + 维护连通块大小 sz[]',
        type: 'bullets',
        items: [
          '<code>fa[x]</code> 指向父亲，路径压缩 <code>return fa[x] == x ? x : fa[x] = find(fa[x]);</code> 让单次查询均摊接近 O(1)。',
          '顺手维护 <code>sz[root]</code>（集合元素数）：合并两个不同根 <code>rx, ry</code> 时，新增连通点对数恰好为 <code>1LL * sz[rx] * sz[ry]</code>（直接秒杀 <strong>25B 动态图连通性</strong>！）。'
        ]
      },
      {
        heading: '2. 扩展域并查集（比带权并查集好写 10 倍！）',
        type: 'bullets',
        items: [
          '<strong>2 倍域（705 发现它，抓住它）</strong>：开 <code>2*N</code> 个点，<code>x</code> 代表同伙，<code>x+N</code> 代表敌对团伙。收到 <code>D a b</code>（敌对）→ 合并 <code>(a, b+N)</code> 和 <code>(b, a+N)</code>！这样敌人的敌人自动合并成同伙！',
          '<strong>3 倍域（21D 食物链）</strong>：开 <code>3*N</code> 个点，<code>x</code> 同类、<code>x+N</code> 捕食域（x 吃谁）、<code>x+2N</code> 天敌域（谁吃 x）。',
          '若 <code>X</code> 吃 <code>Y</code>：先检是否与“同类”或“Y 吃 X”矛盾（<code>find(X)==find(Y) || find(X)==find(Y+2N)</code>）；不矛盾则合并 <code>(X+N, Y)</code>、<code>(X+2N, Y+N)</code>、<code>(X, Y+2N)</code>。'
        ]
      }
    ],
    codeTitle: '带 sz 的并查集 + 2 倍扩展域骨架',
    code: `int fa[MAXN * 2], sz[MAXN * 2];

void init(int n) {
    for (int i = 1; i <= n; i++) {
        fa[i] = i;
        sz[i] = 1;
    }
}
int find(int x) {
    return fa[x] == x ? x : fa[x] = find(fa[x]);
}
bool unite(int x, int y) {
    int rx = find(x), ry = find(y);
    if (rx == ry) return false;
    fa[rx] = ry;
    sz[ry] += sz[rx];
    return true;
}
// 705 发现它，抓住它：init(2 * N);
// 敌对 D a b: unite(a, b + N); unite(b, a + N);
// 查询 A a b: 同伙 find(a)==find(b) | 敌对 find(a)==find(b+N)`,
    blankLines: [10, 15, 16, 20]
  },
  {
    id: 'm5',
    badge: '模块 5 · 课件第 7 章',
    title: '图论三大件：拓扑排序 / Kruskal / 最短路',
    slideRef: '对齐课件《第7章 图.pptx》7.4 遍历与拓扑 / 7.5 最短路 / 7.6 最小生成树',
    readTime: '20 分钟',
    summary: '第 7 章三大经典算法在历年期末反复出现（20D/20E/22C/23A），每个模板都只有 15~20 行，性价比极高。',
    problemIds: ['5442', '4865', '5443', '25397', '21515', '23516', '27351'],
    sections: [
      {
        heading: '1. 最小字典序拓扑排序（4865 拓扑排序 · 高危未考作业）',
        type: 'bullets',
        items: [
          'Kahn 算法：统计每个点的入度 <code>deg[v]</code>，把所有入度为 0 的点放入<strong>小根堆</strong>（保证同等条件下编号小的先出）。',
          '每次弹出堆顶 <code>u</code>，遍历出边 <code>u -> v</code>，执行 <code>if (--deg[v] == 0) pq.push(v);</code>。'
        ]
      },
      {
        heading: '2. Kruskal 最小生成树（5442 兔子与星空 & 22C 最小完全图）',
        type: 'bullets',
        items: [
          '把所有边按权值从小到大排序，依次用并查集尝试合并端点：若两点尚不连通，就选中该边并累加边权。',
          '<strong>22C 最小完全图（冲 4 必看！）</strong>：按树边权升序模拟 Kruskal 合并 <code>rx, ry</code> 时，跨越两块除了这条树边外还有 <code>sz[rx]*sz[ry]-1</code> 条完全图边，为了保证原树是<strong>唯一</strong> MST，这些边最小都必须取 <code>w + 1</code>！'
        ]
      },
      {
        heading: '3. 最短路 Dijkstra / Floyd 与路径还原（5443 兔子与樱花）',
        type: 'bullets',
        items: [
          '无负权边用堆优化 Dijkstra（<code>priority_queue</code> 存 <code>{dist, u}</code> 小根堆）；核心防错：弹出时若 <code>d &gt; dist[u]</code> 直接 <code>continue</code>！',
          '<strong>路径还原</strong>：松弛成功 <code>dist[u] + w &lt; dist[v]</code> 时顺手记 <code>pre[v] = u</code>，最后从终点顺着 <code>pre</code> 倒推回起点再 <code>reverse</code>。',
          '<strong>20E 电话线路</strong>：二分最大花费 <code>mid</code>，把 <code>w &gt; mid</code> 的边权改成 1、<code>w &lt;= mid</code> 改成 0，跑 01-BFS / Dijkstra 判最短路是否 ≤ K。'
        ]
      }
    ],
    codeTitle: '堆优化 Dijkstra + 路径还原模板（5443）',
    code: `const int INF = 0x3f3f3f3f;
vector<int> dist(n, INF), pre(n, -1);
using P = pair<int, int>; // {距离, 点编号}
priority_queue<P, vector<P>, greater<P>> pq;

dist[start] = 0;
pq.push({0, start});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue; // 忽略过期的旧距离
    for (auto [v, w] : g[u]) {
        if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            pre[v] = u;
            pq.push({dist[v], v});
        }
    }
}`,
    blankLines: [4, 10, 13, 14]
  },
  {
    id: 'm6',
    badge: '模块 6 · 课件第 8 章',
    title: '归并排序求逆序对 & 偏序计数变形',
    slideRef: '对齐课件《第8章 内排序.pptx》8.5 归并排序',
    readTime: '15 分钟',
    summary: '归并求逆序对既是 Ch8 作业（22B 真题），更是 23C=25D（复现 2 次）与 24C 宇宙文明冲突计数的核心思想来源。',
    problemIds: ['5472', '27329', '28889'],
    sections: [
      {
        heading: '1. 归并排序为什么能顺手数逆序对？（5472）',
        type: 'bullets',
        items: [
          '分治把数组切成已排好序的左半 <code>[l, mid]</code> 与右半 <code>[mid+1, r]</code>。',
          '双指针合并时：若 <code>a[i] &lt;= a[j]</code> 不产生逆序对；一旦 <strong><code>a[i] &gt; a[j]</code></strong>，由于左半有序，从 <code>i</code> 到 <code>mid</code> 的所有数都大于 <code>a[j]</code>，立刻累加 <strong><code>mid - i + 1</code></strong>！',
          '<strong>铁律</strong>：逆序对总数最多 <code>n(n-1)/2</code>，一律开 <code>long long</code>；合并完别忘把 <code>tmp[l..r]</code> 拷回 <code>a[l..r]</code>！'
        ]
      },
      {
        heading: '2. 两大历年真题神变形',
        type: 'bullets',
        items: [
          '<strong>23C = 25D 这也是逆序对?（复现 2 次！）</strong>：<code>a[i]+a[j] &gt; b[i]+b[j]</code> 移项为 <code>(a[i]-b[i]) + (a[j]-b[j]) &gt; 0</code>！令 <code>d[i] = a[i]-b[i]</code>，因下标对称直接给 <code>d</code> 排序，再用首尾双指针 <code>l, r</code>：若 <code>d[l]+d[r] &gt; 0</code> 则 <code>ans += r - l; r--;</code> 否则 <code>l++</code>！',
          '<strong>24C 宇宙文明冲突计数</strong>：<code>|y_i - y_j| &lt;= |x_i - x_j|</code> 等价于旋转坐标 <code>u = x + y</code>、<code>v = x - y</code> 满足 <code>(u_i - u_j)</code> 与 <code>(v_i - v_j)</code> 同号（含 0）。按 <code>(u, v)</code> 升序排序后，统计满足 <code>i &lt; j</code> 且 <code>v_i &lt;= v_j</code> 的顺序对即可！'
        ]
      }
    ],
    codeTitle: '归并排序求逆序对标准骨架（5472）',
    code: `long long invCnt = 0;
void mergeSort(int l, int r) {
    if (l >= r) return;
    int mid = (l + r) >> 1;
    mergeSort(l, mid);
    mergeSort(mid + 1, r);

    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else {
            invCnt += (mid - i + 1); // 左半剩余元素全 > a[j]
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int p = l; p <= r; p++) a[p] = tmp[p];
}`,
    blankLines: [10, 12, 18]
  },
  {
    id: 'm7',
    badge: '模块 7 · 课件第 5/8 章堆',
    title: '对顶堆动态维护中位数',
    slideRef: '对齐课件《第5章 二叉树.pptx》最大/最小堆 &《第8章》堆排序',
    readTime: '10 分钟',
    summary: '20C = 24D《序列的中位数》考过两次！掌握 4 行无分支平衡写法，考场 5 分钟稳拿 AC。',
    problemIds: ['21509', '30269'],
    interactive: 'median',
    sections: [
      {
        heading: '沙漏直觉：左大根堆 + 右小根堆',
        type: 'bullets',
        items: [
          '把已读入的数想象成有序排列并从中间劈开：<strong>较小的一半</strong>放进大根堆 <code>lo</code>（堆顶是左半最大），<strong>较大的一半</strong>放进小根堆 <code>hi</code>（堆顶是右半最小）。',
          '始终保持两条不变量：① <code>lo.top() &lt;= hi.top()</code>；② <code>lo.size() == hi.size()</code> 或 <code>lo.size() == hi.size() + 1</code>。',
          '每读到奇数个数时，<strong><code>lo.top()</code> 必定就是当前中位数</strong>！',
          '<strong>零分支必背技巧</strong>：新数 <code>x</code> 先无脑进 <code>lo</code> → 把 <code>lo.top()</code> 过一手扔给 <code>hi</code>（自动维护有序性）→ 若 <code>lo.size() &lt; hi.size()</code> 就从 <code>hi</code> 挪回 1 个给 <code>lo</code>（自动维护大小平衡）！'
        ]
      }
    ],
    codeTitle: '对顶堆动态中位数 10 行无脑模板（20C / 24D）',
    code: `priority_queue<int> lo;                            // 大根堆：较小的一半
priority_queue<int, vector<int>, greater<int>> hi; // 小根堆：较大的一半

for (int i = 1; i <= n; i++) {
    int x;
    cin >> x;
    lo.push(x);
    hi.push(lo.top()); lo.pop(); // 保证 lo.top() <= hi.top()
    if (lo.size() < hi.size()) { // 保证 lo 比 hi 多 0 或 1 个
        lo.push(hi.top()); hi.pop();
    }
    if (i & 1) cout << lo.top() << '\\n';
}`,
    blankLines: [2, 8, 9, 10]
  },
  {
    id: 'm8',
    badge: '模块 8 · 课件第 10~11 章',
    title: '检索、编辑距离=1、前缀和二分与倒排索引',
    slideRef: '对齐课件《第10章 检索.pptx》&《第11章 索引.pptx》11.3 倒排索引',
    readTime: '10 分钟',
    summary: '覆盖拼写检查（21B 真题）、带禁用词的字符串构造（25C 冲 4 好题）和倒排文档（Ch10 作业）。',
    problemIds: ['37', '30307', '5513', '832'],
    sections: [
      {
        heading: '1. 编辑距离 = 1 直接双指针判定（37 拼写检查 · 21B）',
        type: 'bullets',
        items: [
          '千万别写 O(L²) 的编辑距离 DP！只需分两种情况判断字符串 <code>a</code> 和 <code>b</code> 是否相差 1 次操作：',
          '① <strong>长度相等</strong>：逐位比对，不同字符数恰好等于 1。',
          '② <strong>长度相差 1</strong>（设 <code>a</code> 短、<code>b</code> 长）：双指针跳过最多 1 个 <code>b</code> 中字符，看 <code>a</code> 能否完全匹配完。',
          '遍历词典 <code>vector</code> 保持原输入顺序输出即可！'
        ]
      },
      {
        heading: '2. 字符分桶 + 前缀和二分定位（25C 带禁用词的字符串构造）',
        type: 'bullets',
        items: [
          '只有 26 个小写字母！预先对每个字母 <code>c</code> 算出与 <code>s2</code> 拼接不违禁的所有合法字符列表 <code>valid[c]</code>。',
          '扫 <code>s1</code>，位置 <code>i</code> 贡献 <code>2 * valid[s1[i]].size()</code> 个字符，记前缀和 <code>pref[i]</code>（开 <code>long long</code>）。',
          '每次询问 <code>k</code>（0-indexed）：用 <code>upper_bound(pref, k)</code> 找到所在块 <code>i</code>，块内偏移 <code>rem = k - prevPref</code>：<code>rem % 2 == 0</code> 答 <code>s1[i]</code>，否则答 <code>valid[s1[i]][rem / 2]</code>！'
        ]
      },
      {
        heading: '3. 倒排索引（5513 倒排文档）',
        type: 'bullets',
        items: [
          '用 <code>map&lt;string, set&lt;int&gt;&gt;</code> 存「单词 → 出现行号集合」（自动去重升序），<code>map&lt;string, int&gt;</code> 存词频，排序取第 R 名即可。'
        ]
      }
    ],
    codeTitle: '编辑距离 = 1 简洁判定函数（37 拼写检查）',
    code: `bool isSimilar(const string& a, const string& b) {
    int la = a.size(), lb = b.size();
    if (abs(la - lb) > 1) return false;
    if (la == lb) {
        int diff = 0;
        for (int i = 0; i < la; i++)
            if (a[i] != b[i]) diff++;
        return diff == 1;
    }
    const string& s = (la < lb) ? a : b; // 短串
    const string& t = (la < lb) ? b : a; // 长串
    int i = 0, j = 0, skip = 0;
    while (i < (int)s.size() && j < (int)t.size()) {
        if (s[i] == t[j]) { i++; j++; }
        else {
            if (++skip > 1) return false;
            j++;
        }
    }
    return true;
}`,
    blankLines: [6, 7, 15, 16]
  }
];

window.DSA_SCHEDULE = [
  {
    day: 0,
    date: 'Day 0 · 12/12（周六晚）',
    hours: '1.5 ~ 2 小时',
    theme: '破冰热身：戒掉 AI 补全，激活 STL 与裸写手感',
    conceptIds: ['m0'],
    goal: '关掉 IDE 自动补全，用 6 道短题找回纯手写 C++ 读写与常见容器手感。',
    problemIds: ['1936', '7207', '938', '21507', '1806', '27333']
  },
  {
    day: 1,
    date: 'Day 1 · 12/13（周日）',
    hours: '5 ~ 6 小时',
    theme: '栈队攻坚 + KMP 一套打三 + 排序逆序对（顺手交完 Ch8 作业！）',
    conceptIds: ['m1', 'm2', 'm6'],
    goal: '上午吃透栈/单调队列/双栈表达式；下午用 1 套 KMP 打通 3 题，并用归并排序+移项补交 Ch8 全部 3 题 + 拿下 2 次复现神题 23C。',
    problemIds: ['23512', '5467', '5444', '3866', '3882', '5349', '1408', '963', '25398', '2703', '4', '5472', '27329']
  },
  {
    day: 2,
    date: 'Day 2 · 12/14（周一）',
    hours: '5 ~ 6 小时',
    theme: '树与二叉树 + 并查集全家桶 + 图论三大件 + 对顶堆',
    conceptIds: ['m3', 'm4', 'm5', 'm7', 'm8'],
    goal: '晨间先盲默 KMP 与归并排序 20 分钟；全天打通剩余全部 P0+P1，两天刷完 31 题稳坐「保 3」底盘！',
    problemIds: ['5414', '2721', '6308', '1526', '30306', '705', '184', '5442', '4865', '5443', '21509', '37']
  },
  {
    day: 3,
    date: 'Day 3 · 12/15（周二）',
    hours: '4 ~ 6 小时',
    theme: '2 小时全真限时模考 + P2 精选冲第 4 题 + P0 红灯题二刷',
    conceptIds: ['m5', 'm6', 'm8'],
    goal: '上午严格断网定时模考；下午挑 2~3 道高性价比 P2 冲第 4 题；晚上只二刷前两天卡壳过的 P0 红灯题。',
    problemIds: ['25397', '30307', '23513', '28889', '25399', '21515']
  }
];

window.DSA_MOCK_EXAMS = [
  {
    id: 'sim2026',
    name: '2026 高仿真押题套卷（推荐）',
    desc: '完全模拟「1 签到 + 1 未考高危作业 + 1 往年复现 + 2 冲刺题」结构，限时 120 分钟。',
    durationMin: 120,
    problemIds: ['23512', '4865', '21509', '25397', '30307']
  },
  {
    id: 'real2025',
    name: '2025 期末真题原卷',
    desc: '去年普通班期末 5 题原卷（作业原题 A + 并查集签到 B + 二分构造 C + 往年复现 D + 压轴 E）。',
    durationMin: 120,
    problemIds: ['1408', '30306', '30307', '27329', '30269']
  },
  {
    id: 'real2024',
    name: '2024 期末真题原卷',
    desc: '前年普通班期末 5 题原卷（作业原题 A + KMP B + 偏序计数 C + 往年复现 D + 压轴 E）。',
    durationMin: 120,
    problemIds: ['5414', '963', '28889', '21509', '28985']
  }
];
