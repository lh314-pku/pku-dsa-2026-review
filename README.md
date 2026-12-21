# 集合论与图论 · 2026 秋图论部分

[图论入门与复习](https://lh314-pku.github.io/pku-dsa-2026-review/graph/)　[图论 PDF](graph/review.pdf)　[分章习题](https://lh314-pku.github.io/pku-dsa-2026-review/graph/#hw7)　[回放索引](https://lh314-pku.github.io/pku-dsa-2026-review/graph/#listen)

覆盖教学单元 6–14 和 33 道指定习题，另附课堂回放定位、推导演示与自测。星号是学习建议。讲义、回放和个人作业原件均不随站发布。用 Node.js 22+ 和 marked 17 执行 `node graph/build.cjs` 可重建网页，打印全书可同步生成 A4 PDF。进度在浏览器本地独立保存。

# 北大数算 A · 2026 秋复习笔记

[期末笔试](https://lh314-pku.github.io/pku-dsa-2026-review/final/)　[全书 PDF](final/review.pdf)　[机考复习](https://lh314-pku.github.io/pku-dsa-2026-review/)

期末笔记按 2026 秋考纲整理，第 7–12 章为主，前六章仅补充必要基础。各节注明本学期讲义页码。星标包括大纲中的绿色文字。往年卷按题号整理思路与推导，解答供自查，未经任课教师批改。

网页支持全文搜索、逐步演示、章节打印、本地进度和再练清单。直接打开 `final/index.html` 即可离线阅读。复习进度只保存在当前浏览器中，与机考复习分开。

正文和构建文件在 `final/`。用 Node.js 22+ 及 marked 17 执行 `node final/build.cjs` 即可从 `final/notes/` 生成自包含页面。修改笔记后，请用网页「打印 → 全书」另存为 A4 PDF，并同步更新 `final/review.pdf`。

---

# 2026 北大《数据结构与算法A》机考 3.5 天冲刺复习工作台

面向 2026 秋普通班机考（保 3 争 4）的纯静态交互式复习网站，可直接部署于 GitHub Pages：

- **📅 3.5 天作战计划**：P0/P1/P2/P3 进度看板、Day 0~Day 3 分日任务、戒 AI 三步训练法、6 大考前自杀坑清单；
- **📚 翘课急救 · 9 大知识点精讲**：对齐课程第 2~12 章核心知识点，内置 **KMP 周期推演 / 单调队列动画 / 对顶堆沙盒 / 扩展域并查集** 4 个交互实验室 + **🙈 关键行盲默遮罩**；
- **✅ 45 题四级分层题库**：完整收录 45 道核心题题面与可一键复制样例、折叠式思路避坑提示、单题 15 分钟红线计时器、本地持久化打卡与卡壳笔记（支持 JSON 导入/导出）；
- **🧪 2 小时全真模拟考**：内置 2026 高仿真押题卷 + 2024/2025 真题原卷，支持严考模式隐藏考点与 120 分钟倒计时。

## 本地预览

直接用任意静态服务器打开本目录，例如：

```bash
node -e "const h=require('http'),f=require('fs'),p=require('path'),m={'.html':'text/html;charset=utf-8','.css':'text/css;charset=utf-8','.js':'text/javascript;charset=utf-8'};h.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/')u='/index.html';let fp=p.join('.',u);f.readFile(fp,(e,d)=>{if(e){r.writeHead(404);r.end('404')}else{r.writeHead(200,{'Content-Type':m[p.extname(fp)]||'application/octet-stream'});r.end(d)}})}).listen(4173,()=>console.log('http://localhost:4173'))"
```
