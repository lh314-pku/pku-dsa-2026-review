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
