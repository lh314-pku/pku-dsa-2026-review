// Auto-generated from 2026题库 (45 problems)
window.DSA_PROBLEMS = [
  {
    "id": "1408",
    "title": "字符串乘方",
    "type": "作业题",
    "chapter": "第四章 字符串",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第四章 字符串；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/4B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/4B/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/25A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/string/0404/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter4/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "3000ms",
    "memLimit": "65536kB",
    "stats": "679 / 403 / 402",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m2",
    "tags": [
      "KMP",
      "循环节"
    ],
    "sourceLabel": "作业 Ch4-B",
    "pastBadge": "25A 真题",
    "hint": "求前缀函数 pi[0..n-1]，最小循环节长度 p = n - pi[n-1]。当且仅当 n % p == 0 时整个串由该循环节整除重复构成，答案 n / p，否则为 1。",
    "pitfall": "以单独的 \".\" 结束输入；|s| <= 10^6 要注意 IO 速度；千万别误用未覆盖末位的 next[0..n-1]！",
    "description": "给定两个字符串a和b,我们定义a*b为他们的连接。例如，如果a=”abc” 而b=”def”， 则a*b=”abcdef”。 如果我们将连接考虑成乘法，一个非负整数的乘方将用一种通常的方式定义：a^0=””(空字符串)，a^(n+1)=a*(a^n)。",
    "input": "每一个测试样例是一行可打印的字符作为输入，用s表示。s的长度至少为1，且不会超过一百万。最后的测试样例后面将是一个点号作为一行。",
    "output": "对于每一个s，你应该打印最大的n，使得存在一个a，让s=a^n",
    "sampleInput": "abcd\naaaa\nababab\n.",
    "sampleOutput": "1\n4\n3",
    "officialHint": "本问题输入量很大，请用scanf代替cin，从而避免超时。"
  },
  {
    "id": "3866",
    "title": "滑动窗口",
    "type": "作业题",
    "chapter": "第三章 栈与队列",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第三章 栈与队列；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/3A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/3A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/stack/0301/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026chapter3/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "12000ms",
    "memLimit": "65536kB",
    "stats": "762 / 408 / 406",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m1",
    "tags": [
      "单调队列",
      "deque"
    ],
    "sourceLabel": "作业 Ch3-A",
    "pastBadge": "",
    "hint": "用 deque 存下标维护单调递增队列（求最小值）和单调递减队列（求最大值）。核心：入队前弹出队尾所有“又老又差”的下标，再弹出队头 <= i - k 的过期下标，i >= k - 1 时队头即答案。",
    "pitfall": "n <= 10^6 必须关闭流同步（ios::sync_with_stdio(false); cin.tie(nullptr);）或用 scanf/printf，否则容易 TLE。",
    "description": "给定一个长度为n（n<=10^6）的数组。有一个大小为k的滑动窗口从数组的最左端移动到最右端。你可以看到窗口中的k个数字。窗口每次向右滑动一个数字的距离。\n下面是一个例子：\n数组是 [1 3 -1 -3 5 3 6 7]， k = 3。\n\n| 窗口位置 | 最小值 | 最大值 |\n| --- | --- | --- |\n| [1  3  -1] -3  5  3  6  7 | -1 | 3 |\n| 1 [3  -1  -3] 5  3  6  7 | -3 | 3 |\n| 1  3 [-1  -3  5] 3  6  7 | -3 | 5 |\n| 1  3  -1 [-3  5  3] 6  7 | -3 | 5 |\n| 1  3  -1  -3 [5  3  6] 7 | 3 | 6 |\n| 1  3  -1  -3  5 [3  6  7] | 3 | 7 |",
    "input": "输入包括两行。\n第一行包括n和k，分别表示数组的长度和窗口的大小。\n第二行包括n个数字。",
    "output": "输出包括两行。\n第一行包括窗口从左至右移动的每个位置的最小值。\n第二行包括窗口从左至右移动的每个位置的最大值。",
    "sampleInput": "8 3\n1 3 -1 -3 5 3 6 7",
    "sampleOutput": "-1 -3 -3 -3 3 3\n3 3 5 5 6 7",
    "officialHint": ""
  },
  {
    "id": "3882",
    "title": "中缀表达式的值",
    "type": "作业题",
    "chapter": "第三章 栈与队列",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第三章 栈与队列；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/3C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/3C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/stack/0302/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026chapter3/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "200ms",
    "memLimit": "1024kB",
    "stats": "1026 / 404 / 399",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m1",
    "tags": [
      "双栈",
      "表达式求值"
    ],
    "sourceLabel": "作业 Ch3-C",
    "pastBadge": "",
    "hint": "维护数字栈 num 和运算符栈 op。遇数字拼完整整数入 num；遇 ( 入 op；遇 ) 算到 (；遇运算符时只要栈顶优先级 >= 当前优先级就先算栈顶（先弹右操作数 b 再弹左操作数 a）。",
    "pitfall": "同级运算符必须用 >= 保证左结合；减法和除法注意操作数顺序是 a - b 和 a / b；多位数不要漏拼。",
    "description": "人们熟悉的四则运算表达式称为中缀表达式，例如(23+34*45/(5+6+7))。在程序设计语言中，可以利用堆栈的方法把中缀表达式转换成保值的后缀表达式（又称逆波兰表示法），并最终变为计算机可以直接执行的指令，得到表达式的值。\n\n给定一个中缀表达式，编写程序，利用堆栈的方法，计算表达式的值。",
    "input": "第一行为测试数据的组数N\n接下来的N行，每行是一个中缀表达式。表达式中只含数字、四则运算符和圆括号，操作数都是正整数，数和运算符、括号之间没有空格。中缀表达式的字符串长度不超过600。",
    "output": "对每一组测试数据输出一行，为表达式的值",
    "sampleInput": "3\n3+5*8\n(3+5)*8\n(23+34*45/(5+6+7))",
    "sampleOutput": "43\n64\n108",
    "officialHint": "注意：运算过程均为整数运算（除法运算'/'即按照C++定义的int除以int的结果，测试数据不会出现除数为0的情况），输出结果也为整数（可能为负）。\n中间计算结果可能为负。"
  },
  {
    "id": "5444",
    "title": "堆栈基本操作",
    "type": "作业题",
    "chapter": "第三章 栈与队列",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第三章 栈与队列；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/3B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/3B/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/23D/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/stack/0306/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026chapter3/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65535kB",
    "stats": "695 / 405 / 405",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m1",
    "tags": [
      "栈模拟"
    ],
    "sourceLabel": "作业 Ch3-B",
    "pastBadge": "23D 真题",
    "hint": "按 1..n 顺序入栈贪心模拟：对目标序列每个数 x，若栈空或栈顶 != x 就持续 push(cur++)，直到栈顶 == x 弹出；若 cur > n 仍匹配不上则非法。",
    "pitfall": "必须把 PUSH/POP 操作先存进 vector，全部合法再统一输出，绝不能边跑边输出；还要注意目标元素越界（<1 或 >n）。",
    "description": "依次读入序列元素1,2,...,n进栈，每进一个元素，机器可要求下一个元素进栈或弹栈，如此进行。给定一个输入序列，判断栈空时弹出的元素构成的序列是否可能等于给定的序列，如果是则输出栈的操作过程，否则输出“NO”。",
    "input": "输入分两行\n第一行为n的值（即序列元素个数）\n第二行为给定的输入序列（序列元素均为整型）",
    "output": "如果输入序列能够由题目规定的操作得到，则输出对栈的操作过程\n否则直接输出“NO”",
    "sampleInput": "7\n4 5 3 6 2 7 1",
    "sampleOutput": "PUSH 1\nPUSH 2\nPUSH 3\nPUSH 4\nPOP 4\nPUSH 5\nPOP 5\nPOP 3\nPUSH 6\nPOP 6\nPOP 2\nPUSH 7\nPOP 7\nPOP 1",
    "officialHint": "给定序列中有可能有不在1...n之间的数字"
  },
  {
    "id": "5467",
    "title": "多项式加法",
    "type": "作业题",
    "chapter": "第二章 线性表",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第二章 线性表；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/2B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/2B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/linearlist/0205/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter2/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "5000kB",
    "stats": "1362 / 416 / 416",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m0",
    "tags": [
      "map",
      "模拟"
    ],
    "sourceLabel": "作业 Ch2-B",
    "pastBadge": "",
    "hint": "用 map<int, int, greater<int>> 按幂次降序累加系数。读入两行多项式时遇到幂次 < 0 结束，注意同一多项式内可能多次出现相同幂次，都要 +=。最后只输出系数非 0 的项。",
    "pitfall": "同一多项式内部有重复幂次必须累加；系数抵消为 0 的项不输出；输出格式 `[ 系数 幂次 ]` 注意空格。",
    "description": "我们经常遇到两多项式相加的情况，在这里，我们就需要用程序来模拟实现把两个多项式相加到一起。首先，我们会有两个多项式，每个多项式是独立的一行，每个多项式由系数、幂数这样的多个整数对来表示。\n\n如多项式2x^20- x^17+ 5x^9- 7x^7+ 16x^5+ 10x^4 + 22x^2- 15\n\n对应的表达式为：2 20 -1 17 5 9 - 7 7 16 5 10 4 22 2 -15 0。  \n\n 为了标记每行多项式的结束，在表达式后面加上了一个幂数为负数的整数对。\n\n同时输入表达式的幂数大小顺序是随机的。\n\n我们需要做的就是把所给的两个多项式加起来。",
    "input": "输入包括多行。\n第一行整数n,表示有多少组的多项式需要求和。(1 < n < 100)\n下面为2n行整数，每一行都是一个多项式的表达式。表示n组需要相加的多项式。\n每行长度小于300。",
    "output": "输出包括n行，每行为1组多项式相加的结果。\n在每一行的输出结果中，多项式的每一项用“[x y]”形式的字符串表示，x是该项的系数、y 是该项的幂数。要求按照每一项的幂从高到低排列，即先输出幂数高的项、再输出幂数低的项。\n系数为零的项不要输出。",
    "sampleInput": "2\n-1 17 2 20 5 9 -7 7 10 4 22 2 -15 0 16 5 0 -1\n2 19 7 7 3 17 4 4 15 10 -10 5 13 2 -7 0 8 -8\n-1 17 2 23 22 2 6 8 -4 7 -18 0 1 5 21 4 0 -1\n12 7 -7 5 3 17 23 4 15 10 -10 5 13 5 2 19 9 -7",
    "sampleOutput": "[ 2 20 ] [ 2 19 ] [ 2 17 ] [ 15 10 ] [ 5 9 ] [ 6 5 ] [ 14 4 ] [ 35 2 ] [ -22 0 ]\n[ 2 23 ] [ 2 19 ] [ 2 17 ] [ 15 10 ] [ 6 8 ] [ 8 7 ] [ -3 5 ] [ 44 4 ] [ 22 2 ] [ -18 0 ]",
    "officialHint": "第一组样例数据的第二行末尾的8 -8，因为幂次-8为负数，所以这一行数据结束，8 -8不要参与计算。"
  },
  {
    "id": "5472",
    "title": "求逆序对数",
    "type": "作业题",
    "chapter": "第八章 内排序",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第八章 内排序；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/8A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/8A/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/22B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/sort/0809/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter8/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "500ms",
    "memLimit": "65536kB",
    "stats": "510 / 267 / 267",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m6",
    "tags": [
      "归并排序",
      "逆序对"
    ],
    "sourceLabel": "作业 Ch8-A（待补交）",
    "pastBadge": "22B 真题",
    "needsSubmit": true,
    "hint": "标准归并排序：合并 [l, mid] 与 [mid+1, r] 时，每当 a[i] > a[j]，累加逆序对 mid - i + 1。",
    "pitfall": "逆序对总数养成习惯开 long long；归并完别忘把 tmp[l..r] 拷回 a[l..r]；以 N = 0 结束。",
    "description": "对于一个长度为N的整数序列A，满足i < j 且 Ai > Aj.的数对(i,j)称为整数序列A的一个逆序\n\n请求出整数序列A的所有逆序对个数",
    "input": "输入包含多组测试数据，每组测试数据有两行\n第一行为整数N(1 <= N <= 20000)，当输入0时结束\n第二行为N个整数，表示长为N的整数序列",
    "output": "每组数据对应一行，输出逆序对的个数",
    "sampleInput": "5\n1 2 3 4 5\n5\n5 4 3 2 1\n1\n1\n0",
    "sampleOutput": "0\n10\n0",
    "officialHint": ""
  },
  {
    "id": "27329",
    "title": "这也是逆序对?",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "23C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/23C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/23C/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "131072kB",
    "stats": "143 / 68 / 67",
    "tier": "P0",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m6",
    "tags": [
      "排序",
      "双指针",
      "逆序对变形"
    ],
    "sourceLabel": "往年 23C = 25D",
    "pastBadge": "复现 2 次",
    "hint": "把 a[i]+a[j] > b[i]+b[j] 移项为 (a[i]-b[i]) + (a[j]-b[j]) > 0。设 d[i] = a[i]-b[i]，因对称性排序不影响对数！升序排 d 后双指针 l=0, r=n-1：若 d[l]+d[r] > 0 则 ans += r - l, r--，否则 l++。",
    "pitfall": "a[i], b[i] <= 10^9 且对数可达 n*(n-1)/2，数组 d 和答案 ans 必须全开 long long！",
    "description": "给定长度为 n 数组 a, b。\n\n询问有多少个 1 <= i < j <= n，满足 a[i] + a[j] > b[i] + b[j]。",
    "input": "第一行一个数字 n。\n\n第二行，一行 n 个数字，第 i 个数字表示 a[i](1 <= a[i] <= 10^9)。\n\n第三行，一行 n 个数字，第 i 个数字表示 b[i](1 <= b[i] <= 10^9)。",
    "output": "满足条件的 (i,j) 的对数。",
    "sampleInput": "5\n4 8 2 6 2\n4 5 4 1 3\n=========\n4\n1 3 2 4\n1 3 2 4",
    "sampleOutput": "7\n=========\n0",
    "officialHint": "Subtask1 (30%): n <= 1000。\n\nSubtask2 (70%): n <= 200000。"
  },
  {
    "id": "37",
    "title": "拼写检查",
    "type": "作业题",
    "chapter": "第十～十二章",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第十～十二章；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/21B/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/21B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/linearlist/0201/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter101112/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "2000ms",
    "memLimit": "65536kB",
    "stats": "230 / 148 / 147",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 下午",
    "module": "m8",
    "tags": [
      "字符串",
      "模拟"
    ],
    "sourceLabel": "作业 Ch10-A",
    "pastBadge": "21B 真题",
    "hint": "先把词典存入 vector（保持原顺序）和 unordered_set（快速判完全一致）。对每个查询词：若在 set 中输出 is correct；否则遍历词典 vector，逐个判断编辑距离是否为 1（等长差1字符，或差1长度可删1字符匹配）。",
    "pitfall": "相似词必须按词典原输入顺序输出，绝不能排序！注意 `#` 分别结束词典和查询两部分。",
    "description": "现在有一些英语单词需要做拼写检查，你的工具是一本词典。需要检查的单词，有的是词典中的单词，有的与词典中的单词相似，你的任务是发现这两种情况。单词A与单词B相似的情况有三种：\n1、删除单词A的一个字母后得到单词B；\n2、用任意一个字母替换单词A的一个字母后得到单词B；\n3、在单词A的任意位置增加一个字母后得到单词B。\n你的任务是发现词典中与给定单词相同或相似的单词。",
    "input": "第一部分是词典中的单词，从第一行开始每行一个单词，以\"#\"结束。词典中的单词保证不重复，最多有10000个。\n第二部分是需要查询的单词，每行一个，以\"#\"结束。最多有50个需要查询的单词。\n词典中的单词和需要查询的单词均由小写字母组成，最多包含15个字符。",
    "output": "按照输入的顺序，为每个需要检查的单词输出一行。如果需要检查的单词出现在词典中，输出“?x is correct\"，?x代表需要检查的单词。如果需要检查的单词没有出现在词典中，则输出\"?x: ?x1 ?x2 ...?xn\"，其中?x代表需要检查的单词，?x1...?xn代表词典中与需要检查的单词相似的单词，这些单词中间以空格隔开。如果没有相似的单词，输出\"?x:\"即可。",
    "sampleInput": "i\nis\nhas\nhave\nbe\nmy\nmore\ncontest\nme\ntoo\nif\naward\n#\nme\naware\nm\ncontest\nhav\noo\nor\ni\nfi\nmre\n#",
    "sampleOutput": "me is correct\naware: award\nm: i my me\ncontest is correct\nhav: has have\noo: too\nor:\ni is correct\nfi: i\nmre: more me",
    "officialHint": ""
  },
  {
    "id": "705",
    "title": "发现它，抓住它",
    "type": "作业题",
    "chapter": "第六章 树",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第六章 树；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/6B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/6B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/tree/0603/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter6/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "546 / 371 / 371",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m4",
    "tags": [
      "扩展域并查集"
    ],
    "sourceLabel": "作业 Ch6-B",
    "pastBadge": "高危未考作业",
    "hint": "开 2*N 扩展域并查集：x 表示同类，x+N 表示敌对团伙。收到 D a b 时合并 (a, b+N) 与 (b, a+N)；查询 A a b 时分别判 find(a)==find(b) 与 find(a)==find(b+N)。",
    "pitfall": "多组数据 T 每次必须重新初始化 1..2N；输出英文句子大小写和标点必须逐字对齐样例。",
    "description": "一个城市中有两个犯罪团伙A和B，你需要帮助警察判断任意两起案件是否是同一个犯罪团伙所为，警察所获得的信息是有限的。假设现在有N起案件（N<=100000），编号为1到N，每起案件由团伙A或团伙B所为。你将按时间顺序获得M条信息（M<=100000），这些信息分为两类：\n1. D [a] [b]其中[a]和[b]表示两起案件的编号，这条信息表明它们属于不同的团伙所为\n\n2. A [a] [b]\n其中[a]和[b]表示两起案件的编号，这条信息需要你回答[a]和[b]是否是同一个团伙所为\n注意你获得信息的时间是有先后顺序的，在回答的时候只能根据已经接收到的信息做出判断。",
    "input": "第一行是测试数据的数量T（1<=T<=20）。\n每组测试数据的第一行包括两个数N和M，分别表示案件的数量和信息的数量，其后M行表示按时间顺序收到的M条信息。",
    "output": "对于每条需要回答的信息，你需要输出一行答案。如果是同一个团伙所为，回答\"In the same gang.\"，如果不是，回答\"In different gangs.\"，如果不确定，回答”Not sure yet.\"。",
    "sampleInput": "1\n5 5\nA 1 2\nD 1 2\nA 1 2\nD 2 4\nA 1 4",
    "sampleOutput": "Not sure yet.\nIn different gangs.\nIn the same gang.",
    "officialHint": ""
  },
  {
    "id": "4865",
    "title": "拓扑排序",
    "type": "作业题",
    "chapter": "第七章 图",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第七章 图；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/7C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/7C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/graph/0719/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter7/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "1000kB",
    "stats": "417 / 356 / 356",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 下午",
    "module": "m5",
    "tags": [
      "拓扑排序",
      "小根堆"
    ],
    "sourceLabel": "作业 Ch7-C",
    "pastBadge": "高危未考作业",
    "hint": "Kahn 拓扑排序 + 小根堆 priority_queue<int, vector<int>, greater<int>>，每次弹编号最小且入度为 0 的点，并把邻接点入度减一。",
    "pitfall": "输出每个顶点带小写 v 前缀，如 `v1 v3 v2 v6 v4 v5`！编号从 1 开始。",
    "description": "给出一个图的结构，输出其拓扑排序序列，要求在同等条件下，编号小的顶点在前",
    "input": "若干行整数，第一行有2个数，分别为顶点数v和弧数a，接下来有a行，每一行有2个数，分别是该条弧所关联的两个顶点编号",
    "output": "若干个空格隔开的顶点构成的序列(用小写字母)",
    "sampleInput": "6 8\n1 2\n1 3\n1 4\n3 2\n3 5\n4 5\n6 4\n6 5",
    "sampleOutput": "v1 v3 v2 v6 v4 v5",
    "officialHint": ""
  },
  {
    "id": "5414",
    "title": "由中根序列和后根序列重建二叉树",
    "type": "作业题",
    "chapter": "第五章 二叉树",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第五章 二叉树；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/5A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/5A/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/24A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/binarytree/0510/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter5/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "500ms",
    "memLimit": "65535kB",
    "stats": "487 / 392 / 392",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m3",
    "tags": [
      "二叉树",
      "递归建树"
    ],
    "sourceLabel": "作业 Ch5-A",
    "pastBadge": "24A 真题",
    "hint": "后序最后一位 post[postR] 是根；在中序 [inL, inR] 找到根的位置 pos，左子树长度 leftLen = pos - inL，递归先输出根、再递归左子树 [inL, pos-1] & [postL, postL+leftLen-1]、再右子树。",
    "pitfall": "输入是两行不定长整数，必须用 getline + stringstream 读入，不要假定已知节点个数！",
    "description": "我们知道如何按照三种深度优先次序来周游一棵二叉树，来得到中根序列、前根序列和后根序列。反过来，如果给定二叉树的中根序列和后根序列，或者给定中根序列和前根序列，可以重建一二叉树。本题输入一棵二叉树的中根序列和后根序列，要求在内存中重建二叉树，最后输出这棵二叉树的前根序列。\n\n用不同的整数来唯一标识二叉树的每一个结点，下面的二叉树\n\n![](http://media.openjudge.cn/images/upload/1351670567.png)\n\n中根序列是9 5 32 67\n\n后根序列9 32 67 5\n\n前根序列5 9 67 32",
    "input": "两行。第一行是二叉树的中根序列，第二行是后根序列。每个数字表示的结点之间用空格隔开。结点数字范围0～65535。暂不必考虑不合理的输入数据。",
    "output": "一行。由输入中的中根序列和后根序列重建的二叉树的前根序列。每个数字表示的结点之间用空格隔开。",
    "sampleInput": "9 5 32 67\n9 32 67 5",
    "sampleOutput": "5 9 67 32",
    "officialHint": ""
  },
  {
    "id": "5442",
    "title": "兔子与星空",
    "type": "作业题",
    "chapter": "第七章 图",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第七章 图；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/7A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/7A/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/20D/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/graph/0714/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter7/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "10000kB",
    "stats": "410 / 360 / 360",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 下午",
    "module": "m5",
    "tags": [
      "MST",
      "Kruskal",
      "并查集"
    ],
    "sourceLabel": "作业 Ch7-A",
    "pastBadge": "20D 真题",
    "hint": "把所有无向边存进结构体数组，按权值升序 sort，用并查集逐边合并，若两点不连通则累加边权。",
    "pitfall": "输入格式比较特殊：每行先给字母和边数 k，再给 k 对 (目标字母, 权值)，注意字母转 0..n-1。",
    "description": "很久很久以前，森林里住着一群兔子。兔子们无聊的时候就喜欢研究星座。如图所示，天空中已经有了n颗星星，其中有些星星有边相连。兔子们希望删除掉一些边，然后使得保留下的边仍能是n颗星星连通。他们希望计算，保留的边的权值之和最小是多少？\n\n![](http://media.openjudge.cn/images/upload/1353513346.jpg)",
    "input": "第一行只包含一个表示星星个数的数n，n不大于26，并且这n个星星是由大写字母表里的前n个字母表示。接下来的n-1行是由字母表的前n-1个字母开头。最后一个星星表示的字母不用输入。对于每一行，以每个星星表示的字母开头，然后后面跟着一个数字，表示有多少条边可以从这个星星到后面字母表中的星星。如果k是大于0，表示该行后面会表示k条边的k个数据。每条边的数据是由表示连接到另一端星星的字母和该边的权值组成。权值是正整数的并且小于100。该行的所有数据字段分隔单一空白。该星星网络将始终连接所有的星星。该星星网络将永远不会超过75条边。没有任何一个星星会有超过15条的边连接到其他星星（之前或之后的字母）。在下面的示例输入，数据是与上面的图相一致的。",
    "output": "输出是一个整数，表示最小的权值和",
    "sampleInput": "9\nA 2 B 12 I 25\nB 3 C 10 H 40 I 8\nC 2 D 18 G 55\nD 1 E 44\nE 2 F 60 G 38\nF 0\nG 1 H 35\nH 1 I 35",
    "sampleOutput": "216",
    "officialHint": "考虑看成最小生成树问题，注意输入表示。"
  },
  {
    "id": "5443",
    "title": "兔子与樱花",
    "type": "作业题",
    "chapter": "第七章 图",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第七章 图；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/7B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/7B/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/23A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/graph/0713/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter7/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65535kB",
    "stats": "428 / 360 / 359",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 下午",
    "module": "m5",
    "tags": [
      "最短路",
      "Dijkstra/Floyd"
    ],
    "sourceLabel": "作业 Ch7-B",
    "pastBadge": "23A 真题",
    "hint": "用 map<string,int> 把地点名映射到编号。P < 30，每次查询跑一次 Dijkstra（记录 pre[] 前驱数组）或直接 Floyd + 路径还原都很稳。",
    "pitfall": "两点间可能有重边，建图取 min！起点等于终点时只输出一个地点名，不要多打印箭头。",
    "description": "很久很久之前，森林里住着一群兔子。有一天，兔子们希望去赏樱花，但当他们到了上野公园门口却忘记了带地图。现在兔子们想求助于你来帮他们找到公园里的最短路。",
    "input": "输入分为三个部分。\n第一个部分有P+1行（P<30），第一行为一个整数P，之后的P行表示上野公园的地点, 字符串长度不超过20。\n第二个部分有Q+1行（Q<50），第一行为一个整数Q，之后的Q行每行分别为两个字符串与一个整数，表示这两点有直线的道路，并显示二者之间的矩离（单位为米）。\n第三个部分有R+1行（R<20），第一行为一个整数R，之后的R行每行为两个字符串，表示需要求的路线。",
    "output": "输出有R行，分别表示每个路线最短的走法。其中两个点之间，用->(矩离)->相隔。",
    "sampleInput": "6\nGinza\nSensouji\nShinjukugyoen\nUenokouen\nYoyogikouen\nMeijishinguu\n6\nGinza Sensouji 80\nShinjukugyoen Sensouji 40\nGinza Uenokouen 35\nUenokouen Shinjukugyoen 85\nSensouji Meijishinguu 60\nMeijishinguu Yoyogikouen 35\n2\nUenokouen Yoyogikouen\nMeijishinguu Meijishinguu",
    "sampleOutput": "Uenokouen->(35)->Ginza->(80)->Sensouji->(60)->Meijishinguu->(35)->Yoyogikouen\nMeijishinguu",
    "officialHint": ""
  },
  {
    "id": "21509",
    "title": "序列的中位数",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "20C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/20C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/20C/",
        "kind": "open"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "131072kB",
    "stats": "344 / 140 / 136",
    "tier": "P0",
    "day": 2,
    "slot": "Day 2 下午",
    "module": "m7",
    "tags": [
      "对顶堆",
      "中位数"
    ],
    "sourceLabel": "往年 20C = 24D",
    "pastBadge": "复现 2 次",
    "hint": "左大根堆 lo 存较小一半，右小根堆 hi 存较大一半。每次读入 x：lo.push(x); hi.push(lo.top()); lo.pop(); 若 lo.size() < hi.size() 则把 hi.top() 挪回 lo。奇数位直接输出 lo.top()。",
    "pitfall": "N <= 10^5 要关流同步并用 `\\n`；小根堆语法 `priority_queue<int, vector<int>, greater<int>>` 别写反！",
    "description": "给出一个长度为N的非负整数序列A，对于所有1≤k≤(N+1)/2，输出A_1, A_1∼A_3, …, A_1∼A_2k−1的中位数。即前1,3,5,...个数的中位数。中位数是指将一组数据从小到大排列后，位于中间的那个数。",
    "input": "第1行为一个正整数N，表示了序列长度。第2行包含N个非负整数A_i(A_i ≤ 10^9)。",
    "output": "共(N+1)/2行，分别为前1,3,5,...个数的中位数。",
    "sampleInput": "7\n1 3 5 7 9 11 6",
    "sampleOutput": "1\n3\n5\n6",
    "officialHint": "对于20%的数据，N ≤ 100；\n对于40%的数据，N ≤ 3000；\n对于100%的数据，N ≤ 100000;"
  },
  {
    "id": "938",
    "title": "全在其中",
    "type": "作业题",
    "chapter": "第四章 字符串",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第四章 字符串；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/4A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/4A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/string/0403/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter4/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "582 / 408 / 408",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "签到",
      "双指针"
    ],
    "sourceLabel": "作业 Ch4-A",
    "pastBadge": "",
    "hint": "双指针 i 扫 s、j 扫 t：若 s[i] == t[j] 则 i++，j 每次都 ++，最后看 i == s.size()。",
    "pitfall": "多组 EOF 输入；输出是首字母大写的 Yes / No。",
    "description": "你设计了一个新的加密技术，可以用一种聪明的方式在一个字符串的字符间插入随机的字符串从而对信息进行编码。由于专利问题，我们将不会详细讨论如何在原有信息中产生和插入字符串。不过，为了验证你的方法，有必要写一个程序来验证原来的信息是否全在最后的字符串之中。\n\n给定两个字符串s和t，你需要判断s是否是t的“子列”。也就是说，如果你去掉t中的某些字符，剩下字符将连接而成为s。",
    "input": "输入包括多个测试样例。每一个都是由空格分隔的由字母数字ASCII字符组成的两个特定的字符串s和t。s和t的长度不超过100000。",
    "output": "对于每个测试样例，如果s是t的“子列”，则输出”Yes”，否则输出”No”",
    "sampleInput": "sequence subsequence\nperson compression\nVERDI vivaVittorioEmanueleReDiItalia\ncaseDoesMatter CaseDoesMatter",
    "sampleOutput": "Yes\nNo\nYes\nNo",
    "officialHint": ""
  },
  {
    "id": "1806",
    "title": "词典",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "22D",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/22D/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/22D/",
        "kind": "open"
      }
    ],
    "timeLimit": "3000ms",
    "memLimit": "65536kB",
    "stats": "113 / 85 / 85",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "签到",
      "unordered_map"
    ],
    "sourceLabel": "往年 22D",
    "pastBadge": "期末签到",
    "hint": "先用 getline 读词典直到空行，用 stringstream 拆出英文和外语存入 unordered_map<string,string>；随后每行查 map，找不到输出 `eh`。",
    "pitfall": "词典和查询之间由一个空行分隔，注意 Windows/Linux 换行符（去掉行尾 `\\r` 最稳妥）。",
    "description": "你旅游到了一个国外的城市。那里的人们说的外国语言你不能理解。不过幸运的是，你有一本词典可以帮助你。",
    "input": "首先输入一个词典，词典中包含不超过100000个词条，每个词条占据一行。每一个词条包括一个英文单词和一个外语单词，两个单词之间用一个空格隔开。而且在词典中不会有某个外语单词出现超过两次。词典之后是一个空行，然后给出一个由外语单词组成的文档，文档不超过100000行，而且每行只包括一个外语单词。输入中出现单词只包括小写字母，而且长度不会超过10。",
    "output": "在输出中，你需要把输入文档翻译成英文，每行输出一个英文单词。如果某个外语单词不在词典中，就把这个单词翻译成“eh”。",
    "sampleInput": "dog ogday\ncat atcay\npig igpay\nfroot ootfray\nloops oopslay\n\natcay\nittenkay\noopslay",
    "sampleOutput": "cat\neh\nloops",
    "officialHint": "输入比较大，推荐使用C语言的I / O函数。"
  },
  {
    "id": "1936",
    "title": "字符串插入",
    "type": "作业题",
    "chapter": "第二章 线性表",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第二章 线性表；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/2A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/2A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/linearlist/0203/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter2/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "718 / 417 / 417",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "签到",
      "字符串"
    ],
    "sourceLabel": "作业 Ch2-A",
    "pastBadge": "",
    "hint": "扫描 str 找 ASCII 码最大字符的第一个位置 pos（用严格 >），再用 str.insert(pos + 1, substr) 输出。",
    "pitfall": "多组输入 while(cin >> str >> sub)；有多个最大字符时只取第一个（必须用 > 而不是 >=）。",
    "description": "有两个字符串str和substr，str的字符个数不超过10，substr的字符个数为3。（字符个数不包括字符串结尾处的'\\0'。）将substr插入到str中ASCII码最大的那个字符后面，若有多个最大则只考虑第一个。",
    "input": "输入包括若干行，每一行为一组测试数据，格式为\nstr substr",
    "output": "对于每一组测试数据，输出插入之后的字符串。",
    "sampleInput": "abcab eee\n12343 555",
    "sampleOutput": "abceeeab\n12345553",
    "officialHint": ""
  },
  {
    "id": "7207",
    "title": "神奇的幻方",
    "type": "作业题",
    "chapter": "第二章 线性表",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第二章 线性表；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/2C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/2C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/linearlist/0217/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter2/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65535kB",
    "stats": "574 / 414 / 414",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "模拟",
      "二维数组"
    ],
    "sourceLabel": "作业 Ch2-C",
    "pastBadge": "",
    "hint": "令 M = 2*N - 1，把 1 放在 (0, M/2)，之后每次尝试往右上方 (r-1, c+1) 走（越界回绕），若在右上角或目标格已填则改为正下方 (r+1, c)。",
    "pitfall": "巨坑：输入是 N，但要求构造的是 (2N-1) x (2N-1) 的幻方，不是 N x N！",
    "description": "幻方是一个很神奇的N*N矩阵，它的每行、每列与对角线，加起来的数字和都是相同的。\n我们可以通过以下方法构建一个幻方。（阶数为奇数）\n1.第一个数字写在第一行的中间\n2.下一个数字，都写在上一个数字的右上方：\n    a.如果该数字在第一行，则下一个数字写在最后一行，列数为该数字的右一列\n    b.如果该数字在最后一列，则下一个数字写在第一列，行数为该数字的上一行\n    c.如果该数字在右上角，或者该数字的右上方已有数字，则下一个数字写在该数字的下方",
    "input": "一个数字N（N<=20）",
    "output": "按上方法构造的2N-1 * 2N-1的幻方",
    "sampleInput": "3",
    "sampleOutput": "17 24 1 8 15\n23 5 7 14 16\n4 6 13 20 22\n10 12 19 21 3\n11 18 25 2 9",
    "officialHint": ""
  },
  {
    "id": "21507",
    "title": "数字去重",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "20A",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/20A/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/20A/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "131072kB",
    "stats": "370 / 162 / 161",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "签到",
      "unordered_set"
    ],
    "sourceLabel": "往年 20A",
    "pastBadge": "期末签到",
    "hint": "每组用 unordered_set<int> 记录出现过的数字，未出现就输出并加入 set。",
    "pitfall": "多组 T 每次要清空 set；注意输入规模大时关流同步，输出避免多余尾空格。",
    "description": "给定n个数，要求把其中重复的去掉，只保留第一次出现的数。",
    "input": "本题有多组数据。\n第⼀⾏一个整数T，表示数据组数。 对于每组数据:\n第一⾏一个整数n；\n第二⾏n个数，表示给定的数。",
    "output": "对于每组数据，输出⼀行，为去重后剩下的数，两个数之间⽤⼀个空格隔开。\n注意按数字在输⼊入中出现 的先后顺序输出。",
    "sampleInput": "2\n11\n1 2 18 3 3 19 2 3 6 5 4\n6\n1 2 3 4 5 6",
    "sampleOutput": "1 2 18 3 19 6 5 4\n1 2 3 4 5 6",
    "officialHint": "对于50%的数据，n ≤ 5 × 10^5;\n对于100%的数据，n ≤ 10^6;\n由于输入数据较大，建议使用scanf读入。"
  },
  {
    "id": "27333",
    "title": "回文子序列",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "23B",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/23B/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/23B/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "131072kB",
    "stats": "201 / 77 / 76",
    "tier": "P1",
    "day": 0,
    "slot": "Day 0 今晚热身",
    "module": "m0",
    "tags": [
      "签到",
      "贪心/哈希"
    ],
    "sourceLabel": "往年 23B",
    "pastBadge": "期末签到",
    "hint": "存在长度 >= 3 的回文子序列，当且仅当存在某个元素首次出现下标 first[x] 与当前下标 i 满足 i - first[x] >= 2！（夹着中间任意一个元素构成 x y x）。",
    "pitfall": "多组数据每组必须重置 first 数组；输出全大写 `YES` / `NO`！",
    "description": "给定一个长度为 n 的整数序列 a，判断序列 a 是否存在一个长度至少为 3 的子序列，使得该子序列为回文子序列。",
    "input": "本题有多组测试数据。第一行一个数字 T(T <= 20) 表示测试数据组数。\n\n对于每一组测试数据，第一行一个数字 n 表示序列长度。\n\n第二行，一行 n 个数字，第 i 个数字表示序列 a 的第 i 个元素 a[i](1 <= a[i] <= 200000)",
    "output": "对于每组数据，一行一个字符串表示答案。如果存在长度至少为 3 的回文子序列，输出 `YES`。否则输出 `NO`\n\n注意, 输出的内容不包含引号, 同时输出是**大小写敏感**的!",
    "sampleInput": "5\n3\n1 2 1\n5\n1 2 2 3 2\n3\n1 1 2\n4\n1 2 2 1\n10\n1 1 2 2 3 3 4 4 5 5",
    "sampleOutput": "YES\nYES\nNO\nYES\nNO",
    "officialHint": "Subtask1 (20%): n <= 10。\n\nSubtask2 (40%): Σ n <= 5000。\n\nSubtask3 (40%): Σ n <= 500000。"
  },
  {
    "id": "4",
    "title": "方便记忆的电话号码",
    "type": "作业题",
    "chapter": "第八章 内排序",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第八章 内排序；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/8C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/8C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/sort/0802/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter8/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "2000ms",
    "memLimit": "65536kB",
    "stats": "429 / 261 / 261",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m0",
    "tags": [
      "map",
      "字符串"
    ],
    "sourceLabel": "作业 Ch8-C（待补交）",
    "pastBadge": "",
    "needsSubmit": true,
    "hint": "跳过 `-`，按字母表映射成 7 位数字并插 `-` 成 `xxx-xxxx`，放入 map<string,int> 计数（自动按字典序排列），只输出次数 > 1 的项。",
    "pitfall": "若全部号码都只出现 1 次，输出 `No duplicates.`（别漏末尾句号！）。",
    "description": "英文字母（除Q和Z外）和电话号码存在着对应关系，如下所示：\nA,B,C -> 2\nD,E,F -> 3\nG,H,I -> 4\nJ,K,L -> 5\nM,N,O -> 6\nP,R,S -> 7\nT,U,V -> 8\nW,X,Y -> 9\n标准的电话号码格式是xxx-xxxx，其中x表示0-9中的一个数字。有时为了方便记忆电话号码，我们会将电话号码的数字转变为英文字母，如把263-7422记成America。有时，我们还加上“-”作为分隔符，如把449-6753记成Hi-World。当然，我们未必要将所有的数字都转变为字母，比如474-6635可以记成iPhone-5。\n总之，一个方便记忆的电话号码由数字和除Q、Z外的英文字母组成，并且可以在任意位置插入任意多的“-”符号。\n现在 ，我们有一个列表，记录着许多方便记忆的电话号码。不同的方便记忆的电话号码可能对应相同的标准号码，你的任务就是找出它们。",
    "input": "第一行是一个正整数n（n <= 100000），表示列表中的电话号码数。\n其后n行，每行是一个方便记忆的电话号码，它由数字和除Q、Z外的英文字母、“-”符号组成，其中数字和字母的总数一定为7，字符串总长度不超过200。",
    "output": "输出包括若干行，每行包括一个标准电话号码（xxx-xxxx）以及它重复出现的次数k（k >= 2），中间用空格分隔。输出的标准电话号码需按照升序排序。\n\n如果没有重复出现的标准电话号码，则输出一行“No duplicates.”。",
    "sampleInput": "12\n4873279\nITS-EASY\n888-4567\n3-10-10-10\n888-GLOP\nTUT-GLOP\n967-11-11\n310-GINO\nF101010\n888-1200\n-4-8-7-3-2-7-9-\n487-3279",
    "sampleOutput": "310-1010 2\n487-3279 4\n888-4567 3",
    "officialHint": ""
  },
  {
    "id": "963",
    "title": "前缀中的周期",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "24B",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/24B/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/24B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/linearlist/0204/",
        "kind": "permanent"
      }
    ],
    "timeLimit": "3000ms",
    "memLimit": "65536kB",
    "stats": "145 / 74 / 74",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m2",
    "tags": [
      "KMP",
      "循环节"
    ],
    "sourceLabel": "往年 24B",
    "pastBadge": "24 期末",
    "hint": "跑前缀函数 pi[0..n-1]，遍历每个前缀长度 L = 2..n：令 p = L - pi[L-1]，若 pi[L-1] > 0 && L % p == 0 则输出 `L L/p`。",
    "pitfall": "每组先输出 `Test case #k`，每组结束要输出一个空行！N = 0 结束。",
    "description": "一个字符串的前缀是从第一个字符开始的连续若干个字符，例如\"abaab\"共有5个前缀，分别是a, ab, aba, abaa,  abaab。\n\n我们希望知道一个N位字符串S的前缀是否具有循环节。换言之，对于每一个从头开始的长度为 i （i 大于1）的前缀，是否由重复出现的子串A组成，即 AAA...A （A重复出现K次,K 大于 1）。如果存在，请找出最短的循环节对应的K值（也就是这个前缀串的所有可能重复节中，最大的K值）。",
    "input": "输入包括多组测试数据。每组测试数据包括两行。\n    第一行包括字符串S的长度N（2 <= N <= 1 000 000）。\n第二行包括字符串S。\n    输入数据以只包括一个0的行作为结尾。",
    "output": "对于每组测试数据，第一行输出 \"Test case #“ 和测试数据的编号。\n接下来的每一行，输出前缀长度i和重复测数K，中间用一个空格隔开。前缀长度需要升序排列。\n    在每组测试数据的最后输出一个空行。",
    "sampleInput": "3\naaa\n12\naabaabaabaab\n0",
    "sampleOutput": "Test case #1\n2 2\n3 3\n\nTest case #2\n2 2\n6 2\n9 3\n12 4",
    "officialHint": ""
  },
  {
    "id": "2703",
    "title": "距离排序",
    "type": "作业题",
    "chapter": "第八章 内排序",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第八章 内排序；2026普通班上机练习（作业）；2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicerh/8B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/8B/",
        "kind": "open"
      },
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/20B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/sort/0810/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter8/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "407 / 265 / 264",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m0",
    "tags": [
      "结构体排序",
      "模拟"
    ],
    "sourceLabel": "作业 Ch8-B（待补交）",
    "pastBadge": "20B 真题",
    "needsSubmit": true,
    "hint": "枚举所有点对 (i, j) (i < j) 存入 vector，按距离平方降序排序，平方相等时按 i 升序、j 升序。",
    "pitfall": "用整数距离平方比较防止浮点精度误差；输出 `fixed << setprecision(2)`。",
    "description": "给出三维空间中的n个点（不超过10个）,求出n个点两两之间的距离,并按距离由大到小依次输出两个点的坐标及它们之间的距离。",
    "input": "输入包括两行，第一行包含一个整数n表示点的个数，第二行包含每个点的坐标(坐标都是整数)。点的坐标的范围是0到100，输入数据中不存在坐标相同的点。",
    "output": "对于大小为n的输入数据，输出n*(n-1)/2行格式如下的距离信息：\n(x1,y1,z1)-(x2,y2,z2)=距离\n其中距离保留到数点后面2位。\n(用cout输出时保留到小数点后2位的方法:cout<<fixed<<setprecision(2)<<x)",
    "sampleInput": "4\n0 0 0 1 0 0 1 1 0 1 1 1",
    "sampleOutput": "(0,0,0)-(1,1,1)=1.73\n(0,0,0)-(1,1,0)=1.41\n(1,0,0)-(1,1,1)=1.41\n(0,0,0)-(1,0,0)=1.00\n(1,0,0)-(1,1,0)=1.00\n(1,1,0)-(1,1,1)=1.00",
    "officialHint": "用cout输出时保留到小数点后2位的方法:cout<<fixed<<setprecision(2)<<x\n\n注意：\n冒泡排序满足下面的性质,选择排序和快速排序(qsort或sort)需要对下面的情况进行额外处理\n使用冒泡排序时要注意边界情况的处理,保证比较的两个数都在数组范围内\n\n1. 对于一行输出中的两个点(x1,y1,z1)和(x2,y2,z2)，点(x1,y1,z1)在输入数据中应出现在点(x2,y2,z2)的前面。\n\n比如输入：\n2\n0 0 0 1 1 1\n输出是：\n(0,0,0)-(1,1,1)=1.73\n但是如果输入：\n2\n1 1 1 0 0 0\n输出应该是：\n(1,1,1)-(0,0,0)=1.73"
  },
  {
    "id": "5349",
    "title": "合格的字符串",
    "type": "作业题",
    "chapter": "第四章 字符串",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第四章 字符串；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/4C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/4C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/string/0406/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter4/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65535kB",
    "stats": "530 / 400 / 400",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m1",
    "tags": [
      "字符串",
      "模拟"
    ],
    "sourceLabel": "作业 Ch4-C",
    "pastBadge": "",
    "hint": "把模板拆成若干个“允许字符集合”（普通字符集合大小为 1，[...] 内为一个集合），统一转小写后逐位检查学生字符串长度和每位是否匹配。",
    "pitfall": "匹配时不区分大小写（转 tolower），但输出时必须输出学生的原始字符串（保留原大小写）！行号从 1 开始。",
    "description": "老师给小学生门布置了一些作业，让它们按照一个模版写一些字符串交上来，\n\n同学们把作业交上来了，问题来了，这么多的作业老师批改不过来，现在请你帮老师\n\n写一个程序，帮助老师确定各个字符串是否合格。\n\n    首先老师有一个匹配模版，比如是“aa[123]bb”这一个字符串，同学们交的各种\n\n作业字符串如aa1bb、aa2bb、aa3bb都算是正确匹配看，而aacbb就是错误的字符串。\n\n（即待查字符串对应于模版方括号内的部分，应该为方括号内字符串的一个子字符）。\n\n    我们需要做的就是按照模版，找出正确的字符串和所在的行。",
    "input": "输入的第一行为一个整数n，表示有多少个学生的作业，即有多少行需要检查的字符串。（1<=n<=50)\n中间为n行字符串，代表着n个学生们写的作业。每个字符串长度小于50。\n最后一行为1行字符串，代表着老师给的匹配模板。",
    "output": "输出合格的字符串的行号和该字符串。（中间以空格隔开）",
    "sampleInput": "4\nAab\na2B\nab\nABB\na[a2b]b",
    "sampleOutput": "1 Aab\n2 a2B\n4 ABB",
    "officialHint": "被检测的字符串中只有数字和字母。"
  },
  {
    "id": "23512",
    "title": "括号替换",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "21A",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/21A/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/21A/",
        "kind": "open"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "262144kB",
    "stats": "250 / 126 / 126",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 上午",
    "module": "m1",
    "tags": [
      "签到",
      "栈"
    ],
    "sourceLabel": "往年 21A",
    "pastBadge": "期末签到",
    "hint": "扫字符串：遇左括号入栈；遇右括号时若栈空直接 Impossible，否则弹栈顶左括号，若与当前右括号不同类则替换次数 ans++。结束时若栈非空也 Impossible。",
    "pitfall": "字符串长度可能较大，注意不要做多余拷贝；判断匹配时注意 4 种括号一一对应。",
    "description": "给定字符串S，S中包含4种括号 <>, {}, [], ()，每种括号又可分为左括号和右括号。\n\n对于字符串S，我们定义了替换操作：使用以上四种括号中的一种左括号替换另一种左括号(或者一种右括号替换另一种右括号)。但是，我们不能用左括号替换右括号。\n\n例如：可以使用 \"<\" 替换 \"{\" ，但是不能用 \"<\" 替换 \")\" 或 \">\"。\n\n接下来我们定义regular bracket sequence(RBS): 首先，空字符串是RBS。\n\n如果 s1，s2 是RBS，则 s2， {s1}s2，[s1]s2，(s1)s2 也是RBS。\n\n例如：字符串 \"[[(){}]<>]\" 是RBS，但是字符串 \"[)()\" 和字符串 \"][()()\" 不是RBS。\n\n请对于给定的字符串S，判断至少需要多少次替换，可以将S变为RBS。",
    "input": "输入1行，为字符串S，仅包含上述4种括号且S不为空串。\nS的⻓度不超过10^6。",
    "output": "如果可以通过替换操作使得S变为RBS，则输出变为RBS所需要的最少替换次数。\n如果不能通过替换操作使得S变为RBS，则输出\"Impossible\"。",
    "sampleInput": "样例输入1:\n[<}){}\n\n样例输入2:\n{()}[]\n\n样例入3:\n]]",
    "sampleOutput": "样例输出1:\n2\n\n样例输出2:\n0\n\n样例输出3:\nImpossible",
    "officialHint": ""
  },
  {
    "id": "25398",
    "title": "循环串",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "22A",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/22A/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/22A/",
        "kind": "open"
      }
    ],
    "timeLimit": "30000ms",
    "memLimit": "524288kB",
    "stats": "241 / 98 / 97",
    "tier": "P1",
    "day": 1,
    "slot": "Day 1 下午",
    "module": "m2",
    "tags": [
      "KMP",
      "循环节"
    ],
    "sourceLabel": "往年 22A",
    "pastBadge": "22 期末",
    "hint": "同 1408 跑前缀函数 pi，最小循环节 p = n - pi[n-1]。若 pi[n-1] > 0 && n % p == 0 说明已是循环串答 0；否则补齐到 p 的倍数，答 p - n % p。",
    "pitfall": "特判无真前后缀（pi[n-1] == 0）或长度为 1 时，p = n，必须补满整整 n 个（用 `pi[n-1]>0 && n%p==0 ? 0 : p - n%p` 刚好统一处理！）。",
    "description": "给出一个字符串，现在可以在字符串的两边加上任意的字符，希望将该串变成一个循环串。求最小的需要添加的字符的数量。\n\n一个字符串 A 是循环串，当且仅当存在一个长度大于等于1的字符串S，A可以由大于等于 2 个 S 重复拼接形成。例如，A=abcdabcd时，A可以拆成两个 S=abcd；A=qweqweqwe 时，A可以拆分成三个 S=qwe",
    "input": "输入包括一行，一个字符串 A\n保证输入的字符串仅包含小写字符，且串的长度不超过 100,000",
    "output": "输出一个整数，表示需要添加的最少字符数量",
    "sampleInput": "sycstudiosyc",
    "sampleOutput": "6",
    "officialHint": "样例解释：在最右边或最左边加入 studio 这六个字符"
  },
  {
    "id": "184",
    "title": "食物链",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "21D",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/21D/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/21D/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/tree/0616/",
        "kind": "permanent"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "163 / 92 / 90",
    "tier": "P1",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m4",
    "tags": [
      "扩展域并查集"
    ],
    "sourceLabel": "往年 21D",
    "pastBadge": "21 期末",
    "hint": "3 倍扩展域并查集：x 同类、x+N 吃的对象、x+2N 天敌。先判 X>N || Y>N || (d==2 && X==Y) 为假话；再分别检查是否与已有关系冲突，不冲突则同步合并三组域。",
    "pitfall": "吃关系是环形 3 周期：X 吃 Y 时合并 (X+N, Y)、(X+2N, Y+N)、(X, Y+2N)。",
    "description": "动物王国中有三类动物A,B,C，这三类动物的食物链构成了有趣的环形。A吃B， B吃C，C吃A。\n现有N个动物，以1－N编号。每个动物都是A,B,C中的一种，但是我们并不知道它到底是哪一种。\n有人用两种说法对这N个动物所构成的食物链关系进行描述：\n第一种说法是\"1 X Y\"，表示X和Y是同类。\n第二种说法是\"2 X Y\"，表示X吃Y。\n此人对N个动物，用上述两种说法，一句接一句地说出K句话，这K句话有的是真的，有的是假的。当一句话满足下列三条之一时，这句话就是假话，否则就是真话。\n1）\t当前的话与前面的某些真的话冲突，就是假话；\n2）\t当前的话中X或Y比N大，就是假话；\n3）\t当前的话表示X吃X，就是假话。\n你的任务是根据给定的N（1 <= N <= 50,000）和K句话（0 <= K <= 100,000），输出假话的总数。",
    "input": "第一行是两个整数N和K，以一个空格分隔。\n以下K行每行是三个正整数 D，X，Y，两数之间用一个空格隔开，其中D表示说法的种类。\n  若D=1，则表示X和Y是同类。\n  若D=2，则表示X吃Y。",
    "output": "只有一个整数，表示假话的数目。",
    "sampleInput": "100 7\n1 101 1 \n2 1 2\n2 2 3 \n2 3 3 \n1 1 3 \n2 3 1 \n1 5 5",
    "sampleOutput": "3",
    "officialHint": ""
  },
  {
    "id": "1526",
    "title": "宗教信仰",
    "type": "作业题",
    "chapter": "第六章 树",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第六章 树；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/6C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/6C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/tree/0614/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter6/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "5000ms",
    "memLimit": "65536kB",
    "stats": "462 / 368 / 368",
    "tier": "P1",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m4",
    "tags": [
      "并查集",
      "模板"
    ],
    "sourceLabel": "作业 Ch6-C",
    "pastBadge": "",
    "hint": "基础并查集：初始连通块数 ans = n，每条同信仰关系合并两个不同集合时 ans--。",
    "pitfall": "多组以 `0 0` 结束；输出 `Case X: ans`。",
    "description": "世界上有许多宗教，你感兴趣的是你学校里的同学信仰多少种宗教。\n你的学校有n名学生（0 < n <= 50000），你不太可能询问每个人的宗教信仰，因为他们不太愿意透露。但是当你同时找到2名学生，他们却愿意告诉你他们是否信仰同一宗教，你可以通过很多这样的询问估算学校里的宗教数目的上限。你可以认为每名学生只会信仰最多一种宗教。",
    "input": "输入包括多组数据。\n每组数据的第一行包括n和m，0 <= m <= n(n-1)/2，其后m行每行包括两个数字i和j，表示学生i和学生j信仰同一宗教，学生被标号为1至n。输入以一行 n = m = 0 作为结束。",
    "output": "对于每组数据，先输出它的编号（从1开始），接着输出学生信仰的不同宗教的数目上限。",
    "sampleInput": "10 9\n1 2\n1 3\n1 4\n1 5\n1 6\n1 7\n1 8\n1 9\n1 10\n10 4\n2 3\n4 5\n4 8\n5 8\n0 0",
    "sampleOutput": "Case 1: 1\nCase 2: 7",
    "officialHint": ""
  },
  {
    "id": "2721",
    "title": "文本二叉树",
    "type": "作业题",
    "chapter": "第五章 二叉树",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第五章 二叉树；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/5C/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/5C/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/binarytree/0512/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter5/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "572 / 388 / 385",
    "tier": "P1",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m3",
    "tags": [
      "二叉树",
      "建树与遍历"
    ],
    "sourceLabel": "作业 Ch5-C",
    "pastBadge": "",
    "hint": "数每行 `-` 的个数得深度 d，用 last[d] 存该深度最近节点。新节点挂在 last[d-1] 的左槽（若未占）或右槽；即使字符是 `*` 也要占掉对应槽位，但不更新 last[d]。",
    "pitfall": "`*` 只是空节点占位符，遍历时不输出；每组以 `0` 结束，组与组之间输出空行。",
    "description": "![](http://media.openjudge.cn/images/3720.jpg)\n如上图，一棵每个节点都是一个字母，且字母互不相同的二叉树，可以用以下若干行文本表示:\n\nA\n-B\n--*\n--C\n-D\n--E\n---*\n---F\n\n在这若干行文本中：\n\n1) 每个字母代表一个节点。该字母在文本中是第几行，就称该节点的行号是几。根在第1行\n2) 每个字母左边的'-'字符的个数代表该结点在树中的层次（树根位于第0层）\n3) 若某第 i 层的非根节点在文本中位于第n行，则其父节点必然是第 i-1 层的节点中，行号小于n,且行号与n的差最小的那个\n4) 若某文本中位于第n行的节点(层次是i) 有两个子节点，则第n+1行就是其左子节点，右子节点是n+1行以下第一个层次为i+1的节点\n5) 若某第 i 层的节点在文本中位于第n行，且其没有左子节点而有右子节点，那么它的下一行就是 i+1个'-' 字符再加上一个 '*'\n\n给出一棵树的文本表示法，要求输出该数的前序、后序、中序遍历结果",
    "input": "第一行是树的数目 n\n\n接下来是n棵树，每棵树以'0'结尾。'0'不是树的一部分\n每棵树不超过100个节点",
    "output": "对每棵树，分三行先后输出其前序、后序、中序遍历结果\n两棵树之间以空行分隔",
    "sampleInput": "2\nA\n-B\n--*\n--C\n-D\n--E\n---*\n---F\n0\nA\n-B\n-C\n0",
    "sampleOutput": "ABCDEF\nCBFEDA\nBCAEFD\n\nABC\nBCA\nBAC",
    "officialHint": ""
  },
  {
    "id": "6308",
    "title": "树的转换",
    "type": "作业题",
    "chapter": "第六章 树",
    "localCode": "A",
    "contests": "2026数据结构与算法A-作业：第六章 树；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/6A/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/6A/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/tree/0613/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter6/A/",
        "kind": "homework"
      }
    ],
    "timeLimit": "5000ms",
    "memLimit": "65536kB",
    "stats": "567 / 371 / 371",
    "tier": "P1",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m3",
    "tags": [
      "树转换",
      "DFS"
    ],
    "sourceLabel": "作业 Ch6-A",
    "pastBadge": "",
    "hint": "原树高度 h1 直接扫 d/u 维护当前深度取 max；左儿子右兄弟二叉树高度 h2 写递归 dfs(binDepth)：在当前层维护第 childCnt 个孩子，递归 dfs(binDepth + childCnt)。",
    "pitfall": "多组以 `#` 结束；输出格式 `Tree k: h1 => h2` 注意编号和空格。",
    "description": "我们都知道用“左儿子右兄弟”的方法可以将一棵一般的树转换为二叉树，如：\n\n    0                             0\n  / | \\                          /\n 1  2  3       ===>             1\n   / \\                           \\\n  4   5                           2\n                                 / \\\n                                4   3\n                                 \\\n                                  5现在请你将一些一般的树用这种方法转换为二叉树，并输出转换前和转换后树的高度。",
    "input": "输入包括多行，最后一行以一个#表示结束。\n每行是一个由“u”和“d”组成的字符串，表示一棵树的深度优先搜索信息。比如，dudduduudu可以用来表示上文中的左树，因为搜索过程为：0 Down to 1 Up to 0 Down to 2 Down to 4 Up to 2 Down to 5 Up to 2 Up to 0 Down to 3 Up to 0。\n你可以认为每棵树的结点数至少为2，并且不超过10000。",
    "output": "对于每棵树，按如下格式输出转换前和转换后树的高度：\nTree t: h1 => h2\n其中t是树的编号（从1开始），h1是转换前树的高度，h2是转换后树的高度。",
    "sampleInput": "dudduduudu\nddddduuuuu\ndddduduuuu\ndddduuduuu\n#",
    "sampleOutput": "Tree 1: 2 => 4\nTree 2: 5 => 5\nTree 3: 4 => 5\nTree 4: 4 => 4",
    "officialHint": ""
  },
  {
    "id": "30306",
    "title": "动态图连通性",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "25B",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/25B/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/25B/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "512000kB",
    "stats": "200 / 79 / 78",
    "tier": "P1",
    "day": 2,
    "slot": "Day 2 上午",
    "module": "m4",
    "tags": [
      "并查集",
      "连通块大小"
    ],
    "sourceLabel": "往年 25B",
    "pastBadge": "25 期末",
    "hint": "并查集维护每个根的大小 sz[root] 和当前连通点对总数 ans。加边 (u, v) 时若 find(u) != find(v)，则 ans += 1LL * sz[ru] * sz[rv] 后合并两集合，每次输出 ans。",
    "pitfall": "ans 必须开 long long！自环或重复边（find(u)==find(v)）时 ans 不变但仍要输出。",
    "description": "有一个  个点的无向图，初始没有边。现在执行  次加边操作：每次操作给出两个点  并在图中加入无向边 。你需要在每次操作后输出图中有多少对  满足 ，且  连通（即图中存在  到  的路径）.",
    "input": "第一行两个正整数 .\n接下来  行每行两个正整数 , 表示加入的边, 保证 .",
    "output": "行, 每行一个整数, 第  行的表示第  次加边后的答案.",
    "sampleInput": "5 5\n4 1\n5 2\n4 5\n5 4\n4 3",
    "sampleOutput": "1\n2\n6\n6\n10",
    "officialHint": "对所有数据 .\n对 30% 的数据: .\n对 60% 的数据: ."
  },
  {
    "id": "5430",
    "title": "表达式·表达式树·表达式求值",
    "type": "作业题",
    "chapter": "第五章 二叉树",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第五章 二叉树；2026普通班上机练习（作业）",
    "url": "http://dsa.openjudge.cn/2026practicerh/5B/",
    "submitLinks": [
      {
        "label": "2026上机练习(作业)",
        "url": "http://dsa.openjudge.cn/2026practicerh/5B/",
        "kind": "open"
      },
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/tree/0609/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter5/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65535kB",
    "stats": "727 / 389 / 384",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 选做",
    "module": "m3",
    "tags": [
      "表达式树",
      "大模拟"
    ],
    "sourceLabel": "作业 Ch5-B",
    "pastBadge": "",
    "hint": "先中缀转后缀并输出；用栈把后缀建表达式树；算树高 h 后在二维字符画布上按满二叉树规则递归填节点和 `/ \\`，去掉每行末尾多余空格；最后递归求值。",
    "pitfall": "画图空格与行尾空格极易 WA，时间紧时优先掌握 3882 即可。",
    "description": "众所周知，任何一个表达式，都可以用一棵表达式树来表示。例如，表达式a+b*c，可以表示为如下的表达式树：\n\n   +\n  / \\\n a   *\n    / \\\n    b c\n\n现在，给你一个中缀表达式，这个中缀表达式用变量来表示（不含数字），请你将这个中缀表达式用表达式二叉树的形式输出出来。",
    "input": "输入分为三个部分。\n第一部分为一行，即中缀表达式(长度不大于50)。中缀表达式可能含有小写字母代表变量（a-z），也可能含有运算符（+、-、*、/、小括号），不含有数字，也不含有空格。\n第二部分为一个整数n(n < 10)，表示中缀表达式的变量数。\n第三部分有n行，每行格式为C　x，C为变量的字符，x为该变量的值。",
    "output": "输出分为三个部分，第一个部分为该表达式的逆波兰式，即该表达式树的后根遍历结果。占一行。\n第二部分为表达式树的显示，如样例输出所示。如果该二叉树是一棵满二叉树，则最底部的叶子结点，分别占据横坐标的第1、3、5、7……个位置（最左边的坐标是1），然后它们的父结点的横坐标，在两个子结点的中间。如果不是满二叉树，则没有结点的地方，用空格填充（但请略去所有的行末空格）。每一行父结点与子结点中隔开一行，用斜杠（/）与反斜杠（\\）来表示树的关系。/出现的横坐标位置为父结点的横坐标偏左一格，\\出现的横坐标位置为父结点的横坐标偏右一格。也就是说，如果树高为m，则输出就有2m-1行。\n第三部分为一个整数，表示将值代入变量之后，该中缀表达式的值。需要注意的一点是，除法代表整除运算，即舍弃小数点后的部分。同时，测试数据保证不会出现除以0的现象。",
    "sampleInput": "a+b*c\n3\na 2\nb 7\nc 5",
    "sampleOutput": "abc*+\n   +\n  / \\\n a   *\n    / \\\n    b c\n37",
    "officialHint": ""
  },
  {
    "id": "5513",
    "title": "倒排文档",
    "type": "作业题",
    "chapter": "第十～十二章",
    "localCode": "B",
    "contests": "2026数据结构与算法A-作业：第十～十二章",
    "url": "http://dsa.openjudge.cn/index/1106/",
    "submitLinks": [
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/index/1106/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter101112/B/",
        "kind": "homework"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "600000kB",
    "stats": "251 / 137 / 137",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 选做",
    "module": "m8",
    "tags": [
      "map",
      "set",
      "倒排索引"
    ],
    "sourceLabel": "作业 Ch10-B",
    "pastBadge": "",
    "hint": "逐行读取文本用 stringstream 拆词，用 map<string, set<int>> 记行号、map<string, int> 记词频；最后把词频转进 vector 排序取第 R 名。",
    "pitfall": "行号从 1 开始；词频相同时按字典序排序；查不到词输出 -1。",
    "description": "倒排索引的概念很简单：就是将文件中的单词作为关键字，然后建立单词与文件的映射关系。当然，你还可以添加文件中单词出现的频数等信息。倒排索引是搜索引擎中一个很基本的概念，几乎所有的搜索引擎都会使用到倒排索引。\n    建立倒排索引的过程，需要对文件进行顺序的扫描，在这个过程中，我们一般还会统计一下词的分布情况，比如想知道频次排名第X的词（如果两个词的词频相同，则按照字母顺序排序）会出现多少次？（类似Zipf定律）",
    "input": "第一行需要查询的单词W\n第二行文本的总行数N\n第三行频次排名R\n剩下为文本（每个单词之间靠空格隔开）",
    "output": "第一行输出该词所在的行数序号（多个的话，按照从小到大排序输出，中间空格隔开，序号从一开始记），如果没有出现，输出 -1\n第二行输出频次排名R的单词出现的次数。",
    "sampleInput": "I\n4\n3\nI am a student .\nI live in Beijing and I love Bejing\nI also love travelling, life in there\nBeijing is beautiful",
    "sampleOutput": "1 2 3\n2",
    "officialHint": "对于词频的分布如下，可见，排名第3的词，出现的次数为2\nI,4\nBeijing,2\nin,2\nlove,2\n.,1\nBejing,1\na,1\nalso,1\nam,1\nand,1\nbeautiful,1\nis,1\nlife,1\nlive,1\nstudent,1\nthere,1\ntravelling,,1"
  },
  {
    "id": "21515",
    "title": "电话线路",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "20E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/20E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/20E/",
        "kind": "open"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "131072kB",
    "stats": "145 / 82 / 80",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 下午选做",
    "module": "m5",
    "tags": [
      "二分答案",
      "01-BFS/Dijkstra"
    ],
    "sourceLabel": "往年 20E",
    "pastBadge": "20 期末",
    "hint": "二分答案 mid（允许支付的最大边权）：将原图权值 > mid 的边改权为 1（需动用免费名额），<= mid 的边改权为 0，跑 01-BFS 或 Dijkstra 看从 1 到 N 最短路是否 <= K。",
    "pitfall": "注意 1 和 N 可能不连通（输出 -1）；答案可能是 0（全部 <= K 条边免费）。",
    "description": "有N座通信基站，P条双向电缆，第i条电缆连接基站A_i和B_i。特别地，1号基站是通信公司的总站，N号基站位于一座农场中。现在，农场主希望对通信线路进行升级，其中升级第i条电缆需要花费L_i。\n\n电话公司正在举行优惠活动。农场主可以指定一条从1号基站到N号基站的路径，然后，农场主可以指定路径上不超过K条电缆，先由电话公司免费提供升级服务。农场主只需要支付在该路径上剩余的电缆中，升级价格最贵的那条电缆的花费即可。支付完成后，其余电缆也将由电话公司免费升级。求至少用多少钱能完成升级。",
    "input": "第一行三个整数， N，P，K。\n接下来P行，每行三个整数A_i，B_i，L_i。",
    "output": "若不存在从1到N的路径，输出-1。否则输出所需最小费用。",
    "sampleInput": "5 7 1\n1 2 5\n3 1 4\n2 4 8\n3 2 3\n5 2 9\n3 4 7\n4 5 6",
    "sampleOutput": "4",
    "officialHint": "0 ≤ K < N ≤ 1000\n1 ≤ P ≤ 2000"
  },
  {
    "id": "23513",
    "title": "树上求和",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "21C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/21C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/21C/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "65536kB",
    "stats": "219 / 81 / 71",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 下午",
    "module": "m3",
    "tags": [
      "递归解析",
      "二叉树"
    ],
    "sourceLabel": "往年 21C",
    "pastBadge": "21 期末",
    "hint": "写递归下降解析函数 parse(targetSum)：跳过空白读 `(`，看下一个非空字符若是 `)` 则是空树；否则读整数 val（可能为负！）并递归解析左、右子树。若左右皆空（叶子）且 curSum == target 则命中！",
    "pitfall": "空树 `()` 即使目标和为 0 也必须输出 `no`！节点权值可能是负数，不能提前剪枝。",
    "description": "LISP 是最早的高级编程语言之一。 列表是 LISP 中的基本数据结构，可以轻松地用于表示其他重要的数据结构，例如树。\n\n二叉树可以表示为具有以下形式的 LISP S-表达式。\n\n空树（empty tree）可表示为：\"()\"\n\n一棵树（tree）可表示为：\"empty tree ｜ (integer tree tree)\"，其中integer为一个整数，表示根结点的属性。\n\n ![](http://media.openjudge.cn/images/upload/7341/1638356777.png)\n\n例如，上图的树由表达式 (5 (4 (11 (7 () ()) (2 () ()) ) ()) (8 (13 () ()) (4 () (1 () ()) ) ) ) 表示。\n\n请注意，在此形式下，树的所有叶子都具有 (integer () () ) 形式。\n\n给定一棵结点属性为整数的二叉树，请你编写一个程序来确定是否存在一条从根到叶子的路径，路径上的结点的属性之和为指定整数。 例如，在上面显示的树中，正好有四个从根到叶的路径。 路径上结点的属性之和为 27、22、 26 和 18。\n\n注意：由于空树没有根到叶的路径，因此任何关于是否存在总和为空树中指定整数的路径的查询都必须否定。",
    "input": "输入由一系列测试用例组成。\n每个测试用例都包含一个整数，后跟一个或多个空格，然后是一个格式为如上所述的 S 表达式的二叉树。\n所有的二叉树 S-表达式都是合法的，但表达式可能分布在多行中并且可能包含多余的空格。\n一个输入文中会有一个或多个测试用例，输入在文件尾终止。",
    "output": "输入文件中的每个测试用例应该有一行对应的输出。\n对于每对 (I, T) (I 表示整数，T 表示树)，如果 T 中存在根到叶的路径，其路径上结点属性总和为 I，则输出是字符串yes。\n如果 T 中没有结点属性总和为 I 的路径则输出no 。",
    "sampleInput": "22 (5(4(11(7()())(2()()))()) (8(13()())(4()(1()()))))\n20 (5(4(11(7()())(2()()))()) (8(13()())(4()(1()()))))\n10 (3\n        (2 (4 () () )\n            (8 () () ) )\n        (1 (6 () () )\n            (4 () () ) ) )\n5 ()",
    "sampleOutput": "yes\nno\nyes\nno",
    "officialHint": "树上结点不超过50, 000个。\n两个空格间的字符串最大长度不超过400, 000。"
  },
  {
    "id": "25397",
    "title": "最小完全图",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "22C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/22C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/22C/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "524288kB",
    "stats": "153 / 74 / 71",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 模考 / 下午",
    "module": "m5",
    "tags": [
      "Kruskal",
      "并查集",
      "冲4必看"
    ],
    "sourceLabel": "往年 22C",
    "pastBadge": "22 期末",
    "hint": "将树的 N-1 条边按权值升序排序，模拟 Kruskal：合并两连通块 rx, ry 时，除了当前树边 w，跨两块还需补 sz[rx]*sz[ry]-1 条边，为保证唯一 MST 每条新边权取 w+1！累加即可。",
    "pitfall": "边权总和远超 int，全程必须用 long long！代码不到 30 行，性价比极高。",
    "description": "对于一棵树 T，你需要给它加一些边，使得它成为一张完全图 G（完全图指的是每两个点之间有一条边的无向图），使它的每条边边权都是整数，边权总和最小，且 G 的唯一最小生成树是 T。\n\n对于 20% 的数据，N≤10。\n对于 50% 的数据，N≤1000。\n对于 100% 的数据，N≤100000, 1≤d[i]≤100000.",
    "input": "第一行 N 表示树 T 的点数\n接下来 N-1 行每行三个整数 s[i] t[i] d[i]，表示 T 中有一条连接 s[i] 和 t[i] 且权值为 d[i] 的无向边。\n数据保证输入构成一棵树。",
    "output": "输出仅一个数，表示最小的完全图 G 的边权和。",
    "sampleInput": "4\n1 2 1\n1 3 1\n1 4 2",
    "sampleOutput": "12",
    "officialHint": "样例解释：添加 d(2,3)=2, d(3,4)=3, d(2,4)=3 即可。\n注意答案可能会大于 32 位整数的存储范围。"
  },
  {
    "id": "25399",
    "title": "平衡二叉树",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "22E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/22E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/22E/",
        "kind": "open"
      }
    ],
    "timeLimit": "5000ms",
    "memLimit": "524288kB",
    "stats": "99 / 54 / 53",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 下午选做",
    "module": "m3",
    "tags": [
      "树形DFS"
    ],
    "sourceLabel": "往年 22E",
    "pastBadge": "22 期末",
    "hint": "先一次 DFS 算出每个节点的子树大小 sz[u] 与初始不平衡值 |sz[L]-sz[R]|。删除某个叶子时，只有从根到该叶子路径上的祖先子树大小减 1，对应不平衡值变化 ±1，第二次自顶向下 DFS 累加路径增量取最小即可。",
    "pitfall": "注意二叉树节点编号 1..n，某个节点可能只有 1 个孩子（另一侧大小为 0），别把只有一个孩子的点误当成叶子。",
    "description": "对于一个二叉树，定义一个结点的不平衡值为左右子树大小之差。\n\n现给定一个二叉树，你需要删除一个叶子节点并最小化余下的二叉树所有结点的不平衡值之和",
    "input": "第1行一个整数 n（在 2 ~ 50,000之间），表示二叉树的节点个数。\n\n第2行到第n行，每行两个数a[i] b[i]，表示a[i]是b[i]的父节点。保证1号节点为二叉树的根。",
    "output": "一个整数，表示最小化的二叉树的不平衡值。",
    "sampleInput": "6\n1 2\n1 3\n3 4\n4 5\n4 6",
    "sampleOutput": "5",
    "officialHint": ""
  },
  {
    "id": "28889",
    "title": "宇宙文明冲突计数",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "24C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/24C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/24C/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "131072kB",
    "stats": "110 / 55 / 48",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 下午",
    "module": "m6",
    "tags": [
      "坐标旋转",
      "归并/树状数组"
    ],
    "sourceLabel": "往年 24C",
    "pastBadge": "24 期末",
    "hint": "|y_i - y_j| <= |x_i - x_j| 等价于 u = x+y 与 v = x-y 的差同号（含 0）。按 (u, v) 升序排序后，统计满足 i < j 且 v_i <= v_j 的顺序对（直接用归并排序求非逆序对，或总对数减去严格逆序对）。",
    "pitfall": "完全重合的点 (x_i==x_j, y_i==y_j) 也满足条件计为 1 对；u, v 和答案都要开 long long。",
    "description": "故事背景\n\n宇宙是一个充满未知和危险的黑暗森林。在这个宇宙中，文明之间的相互发现往往意味着生存的威胁。而在遥远的宇宙深处，存在着一个高度发达的观测者文明。这个文明拥有先进的科技，能够精确地观测和记录其他文明在宇宙中的坐标。他们相信，通过分析这些坐标，可以预测不同文明之间的潜在冲突。\n\n观测者文明的科学家们发现了一个有趣的现象：如果两个文明在二维平面上的连线斜率的绝对值不大于 1，那么这两个文明之间的互相发现从而产生冲突的可能性会大大增加。这个发现对于观测者文明来说至关重要，因为它可以帮助他们更好地理解和预测宇宙中的文明动态。\n\n为了进一步研究这一现象，观测者文明的科学家们需要一个算法来快速计算出在给定的二维平面上，满足这一条件的文明对数。现在，作为观测者文明的一名编程专家，你的任务是开发这个算法，帮助科学家们更好地理解和预测宇宙中的文明动态。\n\n题目描述\n\n给定二维平面上的 n 个文明坐标，每个文明用一对整数坐标 (x_i, y_i) 表示，其中 i 从 1 到 n。你需要编写一个程序，计算并输出所有满足以下条件的文明对 (i, j) 的数量：文明 i 和文明 j 之间的连线斜率的绝对值不大于 1。即对于任意两个不同的文明 (x_i, y_i) 和 (x_j, y_j)，满足 |(y_i - y_j) / (x_i - x_j)| ≤ 1。",
    "input": "第一行包含一个整数  n ，表示文明的数量。\n接下来的 n 行，每行包含两个整数 x_i 和 y_i，表示第 i 个文明的坐标。",
    "output": "输出一个整数，表示满足条件的文明对数量。",
    "sampleInput": "4\n0 0\n1 1\n1 0\n0 1\n===========\n4\n0 0\n0 0\n1 1\n1 2",
    "sampleOutput": "4\n===========\n3",
    "officialHint": "两个文明二维坐标的重合情况（即 x_i = x_j, y_i = y_j）也视作满足条件。\n斜率不存在的情况，（即 x_i = x_j, y_i ≠ y_j），视作不满足条件。\n样例解释 1：在给定的四个文明中，满足条件的文明对有：(0,0) 和 (1,1)，(0,0) 和 (1,0)，(1,1) 和 (0,1)，(1,0) 和 (0,1)。\n样例解释 2：在给定的四个文明中，满足条件的文明对有：(0,0) 和 (0,0)，(0,0) 和 (1,1)，(0,0) 和 (1,1)。\n\n对于 70% 的数据，1 ≤ n ≤ 1000；\n对于 100% 的数据，1 ≤ n ≤ 2 * 10^5，0 ≤ x_i, y_i ≤ 10^9。"
  },
  {
    "id": "30307",
    "title": "带禁用词的字符串构造",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "25C",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/25C/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/25C/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "512000kB",
    "stats": "169 / 63 / 53",
    "tier": "P2",
    "day": 3,
    "slot": "Day 3 模考 / 下午",
    "module": "m8",
    "tags": [
      "前缀和",
      "二分",
      "冲4必看"
    ],
    "sourceLabel": "往年 25C",
    "pastBadge": "25 期末",
    "hint": "按首字符 c∈a..z 预处理出与 s2 拼接不违禁的所有合法字符列表 valid[c]；据此算出 s1 每个位置贡献长度 2*valid[s1[i]].size() 的前缀和 pref[]；每次询问 k 二分定位所在块 i，再按偏移奇偶取 s1[i] 或 valid[s1[i]][rem/2]。",
    "pitfall": "注意询问下标 k 从 0 开始且范围很大，前缀和与 k 全开 long long！",
    "description": "给定只包含小写字母的字符串 ，以及  个禁止出现的长度为 2 的字符串（称为禁用组合）。\n\n构造字符串  的方式如下：\n\n-  起始是空串；\n\n- 按顺序枚举  的每个字符 ，依次与  的每个字符  组合成串 ；\n\n- 若  不在禁用组合中，则将该串按加入到  的末尾。\n\n给定  个询问，每个询问给出 ，求  的第  个字符，保证所有询问都不会越界。",
    "input": "第一行包含四个整数 , 其中  分别为  的长度..\n第二行包含  个小写字符, 表示字符串 .\n第三行包含  个小写字符, 表示字符串 .\n接下来  行每行有两个小写字符, 用一个空格分开, 表示  组禁用组合.\n接下来  行每行一个正整数, 第  个表示第  次询问对应的 . 注意字符串的下标从 0 开始. 记  的长度为 , 保证 .",
    "output": "共  行, 每行一个字符, 第  行的表示第  次询问的答案.",
    "sampleInput": "4 2 2 10\ncbaa\nac\nb c\na a\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9",
    "sampleOutput": "c\na\nc\nc\nb\na\na\nc\na\nc",
    "officialHint": "对所有数据, , , .\n对 60% 的数据: .\n对另外 20% 的数据: ."
  },
  {
    "id": "612",
    "title": "四分树",
    "type": "作业题",
    "chapter": "第十～十二章",
    "localCode": "D",
    "contests": "2026数据结构与算法A-作业：第十～十二章",
    "url": "http://dsa.openjudge.cn/advance/5/",
    "submitLinks": [
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/advance/5/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter101112/D/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "154 / 115 / 113",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m3",
    "tags": [
      "四分树",
      "大模拟"
    ],
    "sourceLabel": "作业 Ch10-D",
    "pastBadge": "",
    "hint": "二维前缀和快速判断子矩阵是否纯色，分治建四分树后 BFS 生成 01 串，每 4 位转十六进制大写输出。",
    "pitfall": "编码细节繁琐，优先级最低。",
    "description": "一幅如图2(a)所示的二进制图片常常会用一个二进制矩阵来表示。所谓二进制矩阵是指矩阵中的每一个数不是0就是1。图2(b)展示图2(a)用二进制矩阵表示的情况。\n\n![](http://media.openjudge.cn/images/1610_1.jpg)\n\n图2：(a)二进制图片(b)图片的矩阵表示(c)四分树划分(d)四分树表示\n\n \n\n为了保存图2(b)这样的矩阵，经常使用四分树来完成。对于一个N * N的矩阵，N <= 512且N = 2^i（i为正整数），如果这个矩阵中的数不全一样，那么我们会把这个矩阵分成4个N/2 * N/2的矩阵，如图2(c)所示。之后，我们再对这4个N/2 * N/2的矩阵划分，同样地，如果里面的数不全一样则划分成N/4 * N/4的矩阵。图2(c)里面右边的两个N/2 * N/2的矩阵就被这样再度划分了。如此可以持续进行划分，直到里面的数全一样。图2(c)展示了完全划分完毕的样子。\n\n我们一般都将二进制图片存成图2(d)这样的四分树的形式，这棵树是通过图2(c)里面的划分得到的。图2(d)里面的每一个结点都代表图2(c)里面的矩阵，而树的根结点代表整个大的矩阵。如果树中一个结点的值为1，则代表这个结点对应的矩阵需要划分成4个小矩阵。否则，这个结点将包含两个数。第一个数为0，表示不用再划分，第二个数为0或者1，表示整个矩阵都是这个值。整棵树可以用它的宽度优先遍历得到的结果来表示，如图2(d)中的树可以表示成(1)(0,0)(1)(0,1)(1)(0,0)(0,1)(1)(0,0)(0,0)(0,0)(0,1)(0,1)(0,0)(0,1)(0,0)(0,1)。删掉括号和逗号，我们可以得到一个更简短的纯二进制编码100101100011000000010100010001来编码这张图片，它的16进制形式为258C0511。\n\n现在请你编写一个程序，求出给定图片的16进制形式的编码。",
    "input": "第1行包含一个数k，1 <= k <= 100，表示数据的组数。\n对于每一组数据，第1行包含一个数N表示图片的大小为N * N，其中N <= 512且N = 2^i（i为正整数）。\n接下来跟着一个N * N的矩阵代表一张二进制图片。每两个0和1之间至少有一个空格。",
    "output": "每张图片通过四分树得到的16进制编码。",
    "sampleInput": "3\n2\n0 0\n0 0\n4\n0 0 1 1\n0 0 1 1\n1 1 0 0\n1 1 0 0\n8\n0 0 0 0 0 0 1 1\n0 0 0 0 0 0 1 1\n0 0 0 0 0 1 0 0\n0 0 0 0 0 1 0 0\n1 1 1 1 0 0 0 0\n1 1 1 1 0 0 0 0\n1 1 1 1 1 1 1 1\n1 1 1 1 1 1 1 1",
    "sampleOutput": "0\n114\n258C0511",
    "officialHint": ""
  },
  {
    "id": "832",
    "title": "开关问题",
    "type": "作业题",
    "chapter": "第十～十二章",
    "localCode": "C",
    "contests": "2026数据结构与算法A-作业：第十～十二章",
    "url": "http://dsa.openjudge.cn/advance/2/",
    "submitLinks": [
      {
        "label": "常驻章节练习(永久可交)",
        "url": "http://dsa.openjudge.cn/advance/2/",
        "kind": "permanent"
      },
      {
        "label": "2026原作业入口",
        "url": "http://dsa.openjudge.cn/2026dsachapter101112/C/",
        "kind": "homework"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "65536kB",
    "stats": "191 / 124 / 122",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m8",
    "tags": [
      "高斯消元",
      "冷门作业"
    ],
    "sourceLabel": "作业 Ch10-C",
    "pastBadge": "",
    "hint": "对异或线性方程组做模 2 高斯消元，若有矛盾方程无解，否则答案为 2^(自由变元个数)。",
    "pitfall": "普通班机考极少单考高斯消元。",
    "description": "有N个相同的开关，每个开关都与某些开关有着联系，每当你打开或者关闭某个开关的时候，其他的与此开关相关联的开关也会相应地发生变化，即这些相联系的开关的状态如果原来为开就变为关，如果为关就变为开。你的目标是经过若干次开关操作后使得最后N个开关达到一个特定的状态。对于任意一个开关，最多只能进行一次开关操作。你的任务是，计算有多少种可以达到指定状态的方法。（不计开关操作的顺序）",
    "input": "输入第一行有一个数K，表示以下有K组测试数据。\n每组测试数据的格式如下：\n第一行 一个数N（0 < N < 29）\n第二行 N个0或者1的数，表示开始时N个开关状态。\n第三行 N个0或者1的数，表示操作结束后N个开关的状态。\n接下来 每行两个数I  J，表示如果操作第 I 个开关，第J个开关的状态也会变化。每组数据以 0 0 结束。",
    "output": "如果有可行方法，输出总数，否则输出“Oh,it's impossible~!!” 不包括引号",
    "sampleInput": "2\n3\n0 0 0\n1 1 1\n1 2\n1 3\n2 1\n2 3\n3 1\n3 2\n0 0\n3\n0 0 0\n1 0 1\n1 2\n2 1\n0 0",
    "sampleOutput": "4\nOh,it's impossible~!!",
    "officialHint": "第一组数据的说明：\n一共以下四种方法：\n操作开关1\n操作开关2\n操作开关3\n操作开关1、2、3 （不记顺序）"
  },
  {
    "id": "23516",
    "title": "魔塔",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "21E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/21E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/21E/",
        "kind": "open"
      }
    ],
    "timeLimit": "1000ms",
    "memLimit": "262144kB",
    "stats": "150 / 46 / 44",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m5",
    "tags": [
      "压轴",
      "双维MST"
    ],
    "sourceLabel": "往年 21E",
    "pastBadge": "21 压轴",
    "hint": "按守卫防御力 v 从小到大逐条加边，动态维护关于攻击力 w 的最小瓶颈生成树（每次成环删去环上最大 w 的边），统计 A*v + B*maxW 最小值。",
    "pitfall": "实现复杂，保 3 争 4 阶段建议不死磕。",
    "description": "negii在玩一个叫魔塔的游戏，这里我们的游戏略有不同。\n\n这里的地图是一个由n个点，m条边构成的无向连通图。negii现在在起点的位置，他需要到达每一个点之后才算游戏通关。\n\n但是，每一条边上都有一个守卫，需要杀死他之后才能通过。\n\n每个守卫都有一定的攻击力和防御力，negii需要保证的是他的攻击力不小于对方的防御力，并且他的防御力不小于对方的攻击力，这样他才能打败当前的守卫。\n\n游戏最开始，negii的攻击力和防御力都为0，他需要通过金币购买来提升能力，negii每提升一点攻击力需要花费A个金币，每提升一点防御力需要B个金币，现在他想知道最少他需要花费多少金币才能通关。",
    "input": "第一行，两个数 n, m。\n第一行，两个数 A, B。\n接下来m行，每行4个数x,y,v,w，表示x,y之间存在一条有着防御力为v，攻击力为w的守卫的边。",
    "output": "一行，输出一个数，表示答案。\n如果不存在，请输出-1。",
    "sampleInput": "3 3\n2 1\n1 2 10 5\n1 2 4 10\n1 3 5 1",
    "sampleOutput": "20",
    "officialHint": "对于前40%：n<=100，m<=1500\n对于前70%：数据保证没有重边\n对于100%：2<=n<=200，1<=m<=50000，A,B,v,w<=10^9"
  },
  {
    "id": "27351",
    "title": "01最小生成树",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "23E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/23E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/23E/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "131072kB",
    "stats": "99 / 50 / 47",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m5",
    "tags": [
      "压轴",
      "补图BFS"
    ],
    "sourceLabel": "往年 23E",
    "pastBadge": "23 压轴",
    "hint": "只需数边权为 0 的连通块个数 C，答案即 C - 1。用未访问点集合 set/链表做 BFS：从当前点 u 遍历所有未访问点，排除与 u 有权 1 边的点，其余立刻入队并从未访问集中删除。",
    "pitfall": "巧妙但冷门，时间充裕再看。",
    "description": "给定一张 n 个点的完全图. 图中所有边的边权均为 0/1, 且有且仅有 m 条边边权为 1.\n\n求解该完全图的最小生成树, 你只需要输出最小生成树的边权和即可.",
    "input": "第一行两个数字 n, m 表示点数,以及边权为 1 的边数。(m <= min{200000, n(n-1)/2})\n\n接下来 m 行, 一行两个数字 a[i],b[i], 表示连接 a[i],b[i] 的边,其边权为 1(1 <= a[i] < b[i] <= n). 保证输入的边两两不同.",
    "output": "一行一个数字,表示最小生成树的边权和.",
    "sampleInput": "6 11\n1 3\n1 4\n1 5\n1 6\n2 3\n2 4\n2 5\n2 6\n3 4\n3 5\n3 6\n===========\n3 0",
    "sampleOutput": "2\n===========\n0",
    "officialHint": "Subtask1 (20%): n <= 300。\n\nSubtask2 (80%): n <= 100000。"
  },
  {
    "id": "28985",
    "title": "匹配",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "24E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/24E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/24E/",
        "kind": "open"
      }
    ],
    "timeLimit": "10000ms",
    "memLimit": "524288kB",
    "stats": "67 / 31 / 26",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m2",
    "tags": [
      "压轴",
      "字符串构造"
    ],
    "sourceLabel": "往年 24E",
    "pastBadge": "24 压轴",
    "hint": "结合 P 中 1 的位置利用最长公共前缀/Border/KMP 检验可行长度并构造 T，边界极多。",
    "pitfall": "全站通过率最低的压轴题，战略性放弃。",
    "description": "给定一个字符串 S 和一个与 S 等长的 01 串 P，请构造一个非空字符串 T，满足以下条件：\n\n• 对于 1 ≤ i ≤ |S| - |T| + 1，P[i] = 1 当且仅当 T 作为子串恰好从 S 的下标 i 开始出现；\n\n• 对于 |S| - |T| + 1 < i ≤ |S|，P[i] = 0。\n\n若满足条件的 T 存在，输出任意一个长度不超过 10^6+1 的 T（这样的 T 一定存在），否则输出 -1。",
    "input": "第一行一个由小写英文字母构成的字符串 S (1 ≤ |S| ≤ 10^6)。\n第二行一个与 S 等长的 01 串 P。",
    "output": "输出一个字符串 T 或 -1。如果有多种可能的 T，你可以任意输出一种。T必须仅包含英文小写字母。",
    "sampleInput": "样例1：\nbaaababaab\n0001010000\n\n样例2：\nzqjzqj\n000000\n\n样例3：\nzqjzqj\n100001",
    "sampleOutput": "样例1：\naba\n\n样例2：\ntest\n\n样例3：\n-1",
    "officialHint": "对于第一组样例，T 只可能是 aba。\n对于第二组样例，T 不是 S 的子串即可。\n对于第三组样例，没有合法的 T，因此答案为 -1。\n\n在本题中：\n对于 30% 的测试点： |S| ≤ 10，且 S 只包含 a 或 b。\n对于 50% 的测试点： |S| ≤ 100。\n对于 70% 的测试点： |S| ≤ 1000。\n对于 100% 的测试点： |S| ≤ 10^6。"
  },
  {
    "id": "30269",
    "title": "哈夫曼树 I",
    "type": "练习题",
    "chapter": "上机练习题",
    "localCode": "25E",
    "contests": "2026普通班上机练习题",
    "url": "http://dsa.openjudge.cn/2026practicer/25E/",
    "submitLinks": [
      {
        "label": "2026上机练习题",
        "url": "http://dsa.openjudge.cn/2026practicer/25E/",
        "kind": "open"
      }
    ],
    "timeLimit": "30000ms",
    "memLimit": "524288kB",
    "stats": "135 / 54 / 47",
    "tier": "P3",
    "day": 3,
    "slot": "战略放过",
    "module": "m7",
    "tags": [
      "压轴",
      "哈夫曼树"
    ],
    "sourceLabel": "往年 25E",
    "pastBadge": "25 压轴",
    "hint": "小根堆存 (权值 w, 数量 cnt)，每次若队顶 cnt >= 2 就批量两两合并 (2w, cnt/2)，余下 1 个与次小元素合并 1 次。",
    "pitfall": "大数据量需要 __int128 / 精细边界处理，容易 WA。",
    "description": "已知集合  中有一些元素可能重复多次，因此我们可以用  个二元组  对其进行描述：每个二元组  表示  中有  个 。\n\n定义  的一棵编码树为一棵叶节点个数恰好为  的满二叉树 。 的每个叶节点有权值，且每个权值与  中元素一一对应。该编码树的总权值为 ，其中  为所有叶节点， 为叶子  的深度（根的深度为 ）， 为叶子  的权值。\n\n根据课上知识，哈夫曼树为总权值最小的编码树。\n\n现在对于给定的  个二元组  所描述的 ​，求它的哈夫曼树总权值。",
    "input": "第一行，一个整数 。\n\n接下来  行，每行两个整数 。",
    "output": "一行，一个整数，表示答案。",
    "sampleInput": "3\n1 3\n2 2\n3 1",
    "sampleOutput": "25",
    "officialHint": "对于  的数据，， 互不相同。\n\n。\n\n。\n\n。\n\n 无特殊限制。"
  }
];
