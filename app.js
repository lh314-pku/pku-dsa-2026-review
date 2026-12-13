(() => {
  const STORAGE_KEY = 'pku_dsa_2026_review_v1';
  const PROBLEMS = window.DSA_PROBLEMS || [];
  const CONCEPTS = window.DSA_CONCEPTS || [];
  const SCHEDULE = window.DSA_SCHEDULE || [];
  const MOCK_EXAMS = window.DSA_MOCK_EXAMS || [];

  const probById = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]));
  const conceptById = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));

  // --- Persistent State ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { status: {}, notes: {}, theme: 'light', activeConcept: 'm0', activeMock: 'sim2026' };
  }
  const state = loadState();
  state.status ||= {};
  state.notes ||= {};

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // --- Helpers ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sourceText(label = '') {
    return label.replace(/往年 /g, '').replace(/2([0-5])([A-E])/g, '202$1 年 $2 题')
      .replace(/ = /g, '、').replace(/作业 Ch(\d+)-([A-Z])/, '第 $1 章作业 · $2 题')
      .replace('高危未考作业', '作业练习').replace(/^(2[0-5]) 期末$/, '20$1 年期末');
  }

  function formatMdLite(text = '') {
    // Clean image markdown links from openjudge if any, keep readable text
    return esc(text)
      .replace(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$1" target="_blank" rel="noopener">[查看原题配图 ↗]</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function getStatus(id) {
    return state.status[id] || 'todo';
  }
  function statusIcon(s) {
    if (s === 'ac') return '✅';
    if (s === 'stuck') return '🟡';
    return '⬜';
  }
  function statusText(s) {
    if (s === 'ac') return '已 AC';
    if (s === 'stuck') return '需二刷';
    return '未开始';
  }
  function cycleStatus(id) {
    const cur = getStatus(id);
    const next = cur === 'todo' ? 'ac' : cur === 'ac' ? 'stuck' : 'todo';
    setStatus(id, next);
  }
  function setStatus(id, s) {
    if (s === 'todo') delete state.status[id];
    else state.status[id] = s;
    saveState();
    renderAll();
    if (currentDrawerId === id) updateDrawerStatusUI(id);
  }

  // --- Theme ---
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    $('#btnTheme').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }
  $('#btnTheme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });
  applyTheme();

  // --- Countdown to 2026-12-16 10:10:00+08:00 ---
  const EXAM_TIME = new Date('2026-12-16T10:10:00+08:00').getTime();
  function updateCountdown() {
    const diff = EXAM_TIME - Date.now();
    const el = $('#countdownText');
    if (diff <= 0) {
      el.textContent = '考试进行中 / 已结束 · 稳住心态！';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.textContent = `距机考 ${d} 天 ${h} 时 ${m} 分`;
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // --- Tabs ---
  let activeTab = 'plan';
  function switchTab(tab) {
    activeTab = tab;
    $$('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.nav-tab').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // --- Export / Import ---
  $('#btnExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `pku-dsa-2026-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('已导出复习进度 JSON');
  });

  $('#inputImport').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported && typeof imported === 'object') {
          state.status = imported.status || {};
          state.notes = imported.notes || {};
          saveState();
          renderAll();
          showToast('已成功导入进度！');
        }
      } catch {
        showToast('导入失败：JSON 格式无效');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // --- TAB 1: PLAN & STATS ---
  function renderStats() {
    const count = (pred) => {
      const list = PROBLEMS.filter(pred);
      const ac = list.filter((p) => getStatus(p.id) === 'ac').length;
      return { total: list.length, ac };
    };
    const p0 = count((p) => p.tier === 'P0');
    const core = count((p) => p.tier === 'P0' || p.tier === 'P1');
    const ch8 = count((p) => p.needsSubmit);
    const stuckList = PROBLEMS.filter((p) => getStatus(p.id) === 'stuck');

    const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

    $('#statsGrid').innerHTML = `
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">P0 核心母题（必脱AI手写）</span><span class="badge badge-P0">P0</span></div>
        <div class="stat-num">${p0.ac} <span style="font-size:15px;color:var(--muted)">/ ${p0.total}</span></div>
        <div class="stat-sub">完成率 ${pct(p0.ac, p0.total)}% · 含往年重复考题</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct(p0.ac, p0.total)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">「保 3」核心题池 (P0 + P1)</span><span class="badge badge-P1">31题</span></div>
        <div class="stat-num">${core.ac} <span style="font-size:15px;color:var(--muted)">/ ${core.total}</span></div>
        <div class="stat-sub">覆盖 Ch2~8 全作业 + 往年签到/模板</div>
        <div class="progress-track"><div class="progress-fill ac" style="width:${pct(core.ac, core.total)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">第 8 章未交作业顺手补齐</span><span class="badge badge-submit">待提交</span></div>
        <div class="stat-num">${ch8.ac} <span style="font-size:15px;color:var(--muted)">/ ${ch8.total}</span></div>
        <div class="stat-sub">求逆序对数 · 距离排序 · 方便记忆的电话号码</div>
        <div class="progress-track"><div class="progress-fill ac" style="width:${pct(ch8.ac, ch8.total)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span class="stat-label">🟡 卡壳红灯题（次日二刷）</span><span class="badge badge-tag">错题本</span></div>
        <div class="stat-num">${stuckList.length}</div>
        <div class="stat-sub">${stuckList.length ? '点击「45题库 → 需二刷」集中消灭' : '暂无红灯题，遇到卡壳超 15m 记得标记！'}</div>
        <div class="progress-track"><div class="progress-fill stuck" style="width:${Math.min(100, stuckList.length * 14)}%"></div></div>
      </div>
    `;
  }

  function renderSchedule() {
    $('#scheduleList').innerHTML = SCHEDULE.map((day) => {
      const done = day.problemIds.filter((id) => getStatus(id) === 'ac').length;
      const conceptBtns = day.conceptIds
        .map((cid) => {
          const c = conceptById[cid];
          return c ? `<button class="concept-jump" data-jump-concept="${cid}">📖 先看：${esc(c.title)}</button>` : '';
        })
        .join('');

      const pills = day.problemIds
        .map((id) => {
          const p = probById[id];
          if (!p) return '';
          const st = getStatus(id);
          return `
            <div class="prob-pill status-${st}" data-open-prob="${id}">
              <div class="prob-pill-left">
                <button class="status-toggle" data-cycle-prob="${id}" title="切换完成状态">${statusIcon(st)}</button>
                <div style="min-width:0">
                  <div class="prob-pill-name">${esc(p.title)}</div>
                  <div class="prob-pill-meta">${esc(sourceText(p.sourceLabel))}${p.pastBadge ? ` · ${esc(sourceText(p.pastBadge))}` : ''}</div>
                </div>
              </div>
              <span class="badge badge-${p.tier}">${p.tier}</span>
            </div>
          `;
        })
        .join('');

      return `
        <div class="day-card">
          <div class="day-head">
            <div>
              <div class="day-title">${esc(day.date)} — ${esc(day.theme)}</div>
            </div>
            <div class="day-hours">${esc(day.hours)} · 已 AC ${done}/${day.problemIds.length}</div>
          </div>
          <p class="day-goal">${esc(day.goal)}</p>
          <div class="day-concepts">
            <span>配套知识点：</span>
            ${conceptBtns}
          </div>
          <div class="day-prob-grid">${pills}</div>
        </div>
      `;
    }).join('');
  }

  // --- TAB 2: CONCEPTS + INTERACTIVE LABS + BLIND RECALL ---
  let blindMode = false;
  function renderConcepts() {
    const activeId = state.activeConcept || 'm0';
    $('#conceptSidebar').innerHTML = CONCEPTS.map((c) => `
      <button class="concept-nav-btn ${c.id === activeId ? 'active' : ''}" data-concept="${c.id}">
        <span class="concept-nav-badge">${esc(c.badge)} · ${esc(c.readTime)}</span>
        <span class="concept-nav-title">${esc(c.title)}</span>
      </button>
    `).join('');

    const c = conceptById[activeId] || CONCEPTS[0];
    const sectionsHtml = c.sections.map((sec) => {
      if (sec.type === 'table') {
        return `
          <div class="concept-section">
            <h3>${esc(sec.heading)}</h3>
            <div style="overflow-x:auto">
              <table class="stl-table">
                <thead><tr>${sec.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${sec.rows.map((r) => `<tr>${r.map((cell, i) => `<td>${i <= 1 ? `<code>${esc(cell)}</code>` : esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          </div>
        `;
      }
      if (sec.type === 'callout') {
        return `
          <div class="concept-section">
            <h3>${esc(sec.heading)}</h3>
            <div class="callout-warn">${esc(sec.text)}</div>
          </div>
        `;
      }
      return `
        <div class="concept-section">
          <h3>${esc(sec.heading)}</h3>
          <ul>${sec.items.map((it) => `<li>${it}</li>`).join('')}</ul>
        </div>
      `;
    }).join('');

    const codeLines = c.code.split('\n').map((line, idx) => {
      const lineNum = idx + 1;
      const isBlank = blindMode && (c.blankLines || []).includes(lineNum);
      return `<div class="code-line ${isBlank ? 'blanked' : ''}" data-code-line="${lineNum}"><span class="line-no">${lineNum}</span><span class="line-text">${esc(line) || ' '}</span></div>`;
    }).join('');

    const probChips = c.problemIds.map((id) => {
      const p = probById[id];
      if (!p) return '';
      const st = getStatus(id);
      return `
        <div class="prob-pill status-${st}" data-open-prob="${id}">
          <div class="prob-pill-left">
            <button class="status-toggle" data-cycle-prob="${id}">${statusIcon(st)}</button>
            <div style="min-width:0">
              <div class="prob-pill-name">${esc(p.title)}</div>
              <div class="prob-pill-meta">${esc(sourceText(p.sourceLabel))}</div>
            </div>
          </div>
          <span class="badge badge-${p.tier}">${p.tier}</span>
        </div>
      `;
    }).join('');

    let labHtml = '';
    if (c.interactive === 'kmp') labHtml = `<div class="lab-box" id="labKmp"></div>`;
    if (c.interactive === 'sliding') labHtml = `<div class="lab-box" id="labSliding"></div>`;
    if (c.interactive === 'median') labHtml = `<div class="lab-box" id="labMedian"></div>`;
    if (c.interactive === 'dsu') labHtml = `<div class="lab-box" id="labDsu"></div>`;

    $('#conceptMain').innerHTML = `
      <div class="concept-header">
        <span class="badge badge-pku">${esc(c.badge)} · 预计阅读 ${esc(c.readTime)}</span>
        <h2>${esc(c.title)}</h2>
        <div class="concept-slide-ref">📚 ${esc(c.slideRef)}</div>
        <p class="concept-summary">${esc(c.summary)}</p>
      </div>

      ${sectionsHtml}
      ${labHtml}

      <div class="code-card">
        <div class="code-bar">
          <span>💻 ${esc(c.codeTitle)}</span>
          <div class="code-actions">
            <button class="code-btn ${blindMode ? 'active' : ''}" id="btnBlindToggle">${blindMode ? '👁️ 退出盲默（显示全部）' : '🙈 遮住关键行自测'}</button>
            <button class="code-btn" id="btnCopyTemplate">复制模板</button>
          </div>
        </div>
        <pre class="code-pre" id="conceptCodePre">${codeLines}</pre>
      </div>

      <div class="concept-section">
        <h3>🎯 趁热打铁：立刻脱 AI 手敲对应真题</h3>
        <div class="day-prob-grid">${probChips}</div>
      </div>
    `;

    // Bind code actions
    $('#btnBlindToggle')?.addEventListener('click', () => {
      blindMode = !blindMode;
      renderConcepts();
    });
    $('#btnCopyTemplate')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(c.code).then(() => showToast('模板已复制（记得盲敲再巩固！）'));
    });
    $$('.code-line.blanked').forEach((el) => {
      el.addEventListener('click', () => {
        el.classList.remove('blanked');
        el.classList.add('revealed');
      });
    });

    // Mount interactive labs
    if (c.interactive === 'kmp') mountKmpLab();
    if (c.interactive === 'sliding') mountSlidingLab();
    if (c.interactive === 'median') mountMedianLab();
    if (c.interactive === 'dsu') mountDsuLab();
  }

  // --- Interactive Lab 1: KMP pi[] & Period ---
  function mountKmpLab() {
    const box = $('#labKmp');
    if (!box) return;
    box.innerHTML = `
      <div class="lab-head">
        <span class="lab-title">🔬 交互实验室：KMP 前缀函数 pi[] & 周期定理实时推演</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="mini-btn" data-kmp-sample="ababab">试: ababab</button>
          <button class="mini-btn" data-kmp-sample="aabaabaab">试: aabaabaab</button>
          <button class="mini-btn" data-kmp-sample="ababa">试: ababa</button>
          <button class="mini-btn" data-kmp-sample="abcab">试: abcab</button>
        </div>
      </div>
      <div class="lab-controls">
        <label>输入字符串 s：</label>
        <input class="lab-input" id="kmpInput" value="ababab" maxlength="24" />
      </div>
      <div class="kmp-cells" id="kmpCells"></div>
      <div class="lab-result" id="kmpResult"></div>
    `;

    function updateKmp(s) {
      s = s.trim();
      if (!s) {
        $('#kmpCells').innerHTML = '';
        $('#kmpResult').textContent = '请输入至少 1 个字符。';
        return;
      }
      const n = s.length;
      const pi = Array(n).fill(0);
      for (let i = 1, j = 0; i < n; i++) {
        while (j > 0 && s[i] !== s[j]) j = pi[j - 1];
        if (s[i] === s[j]) j++;
        pi[i] = j;
      }
      $('#kmpCells').innerHTML = s.split('').map((ch, i) => `
        <div class="cell ${i === n - 1 ? 'is-best' : ''}">
          <span class="idx">i=${i}</span>
          <span class="val">${esc(ch)}</span>
          <span class="sub">pi=${pi[i]}</span>
        </div>
      `).join('');

      const p = n - pi[n - 1];
      const powerAns = n % p === 0 ? n / p : 1;
      const addAns = (pi[n - 1] > 0 && n % p === 0) ? 0 : (p - (n % p));
      const prefixes = [];
      for (let L = 2; L <= n; L++) {
        const pl = L - pi[L - 1];
        if (pi[L - 1] > 0 && L % pl === 0) prefixes.push(`前 ${L} 位: 周期×${L / pl}`);
      }
      $('#kmpResult').innerHTML = `
        <div><strong>最小循环节长度</strong>：<code>p = n - pi[n-1] = ${n} - ${pi[n - 1]} = ${p}</code>（循环节 <code>"${esc(s.slice(0, p))}"</code>）</div>
        <div>• <strong>《字符串乘方》</strong>：答案 = <strong>${powerAns}</strong></div>
        <div>• <strong>《循环串》</strong>：最少补 <strong>${addAns}</strong> 个字符</div>
        <div>• <strong>《前缀中的周期》</strong>：${prefixes.length ? prefixes.join('，') : '无周期前缀'}</div>
      `;
    }

    const inp = $('#kmpInput');
    inp.addEventListener('input', () => updateKmp(inp.value));
    $$('[data-kmp-sample]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        inp.value = btn.dataset.kmpSample;
        updateKmp(inp.value);
      });
    });
    updateKmp(inp.value);
  }

  // --- Interactive Lab 2: Monotonic Queue ---
  function mountSlidingLab() {
    const box = $('#labSliding');
    if (!box) return;
    const arr = [1, 3, -1, -3, 5, 3, 6, 7];
    const k = 3;
    let step = 0;

    // Precompute states
    const states = [];
    const dq = [];
    for (let i = 0; i < arr.length; i++) {
      const poppedBack = [];
      while (dq.length && arr[dq[dq.length - 1]] >= arr[i]) {
        poppedBack.push(dq.pop());
      }
      dq.push(i);
      let poppedFront = null;
      if (dq[0] <= i - k) poppedFront = dq.shift();
      states.push({
        i,
        dq: [...dq],
        poppedBack,
        poppedFront,
        minVal: i >= k - 1 ? arr[dq[0]] : null
      });
    }

    box.innerHTML = `
      <div class="lab-head">
        <span class="lab-title">🔬 交互动画：单调队列求滑动窗口最小值（k = 3）</span>
        <div style="display:flex;gap:6px;">
          <button class="mini-btn" id="dqPrev">← 上一步</button>
          <button class="mini-btn btn-primary" id="dqNext">下一步 →</button>
          <button class="mini-btn" id="dqReset">重置</button>
        </div>
      </div>
      <div class="dq-cells" id="dqCells"></div>
      <div class="lab-result" id="dqLog"></div>
    `;

    function renderStep() {
      const st = states[step];
      const winL = Math.max(0, st.i - k + 1);
      $('#dqCells').innerHTML = arr.map((v, idx) => {
        const inWin = idx >= winL && idx <= st.i;
        const inDq = st.dq.includes(idx);
        const isBest = st.dq[0] === idx;
        return `
          <div class="cell ${inWin ? 'in-win' : ''} ${inDq ? 'is-dq' : ''} ${isBest ? 'is-best' : ''}">
            <span class="idx">i=${idx}</span>
            <span class="val">${v}</span>
            <span class="sub">${isBest ? '队头(min)' : inDq ? '队内' : '&nbsp;'}</span>
          </div>
        `;
      }).join('');

      const dqDesc = st.dq.map((idx) => `i=${idx}(值${arr[idx]})`).join(' → ');
      $('#dqLog').innerHTML = `
        <div><strong>步骤 ${step + 1}/${states.length}（读入 a[${st.i}] = ${arr[st.i]}）</strong></div>
        <div>① 淘汰队尾（>= ${arr[st.i]}）：${st.poppedBack.length ? st.poppedBack.map((x) => `踢出 i=${x}(${arr[x]})`).join('、') : '无'}</div>
        <div>② 队头过期检查（<= ${st.i - k}）：${st.poppedFront !== null ? `滑出窗口，踢出队头 i=${st.poppedFront}` : '未过期'}</div>
        <div>③ 当前单调队列：<code>[ ${dqDesc} ]</code>${st.minVal !== null ? ` ｜ <strong>窗口 [${winL}..${st.i}] 最小值 = ${st.minVal}</strong>` : '（窗口未满 k=3）'}</div>
      `;
    }

    $('#dqPrev').addEventListener('click', () => { step = Math.max(0, step - 1); renderStep(); });
    $('#dqNext').addEventListener('click', () => { step = Math.min(states.length - 1, step + 1); renderStep(); });
    $('#dqReset').addEventListener('click', () => { step = 0; renderStep(); });
    renderStep();
  }

  // --- Interactive Lab 3: Dual Heap Median ---
  function mountMedianLab() {
    const box = $('#labMedian');
    if (!box) return;
    let lo = []; // max-heap (sorted desc for display)
    let hi = []; // min-heap (sorted asc for display)
    let seq = [];
    const sample = [1, 3, 5, 7, 9, 11, 6];
    let sampleIdx = 0;

    function pushNum(x) {
      seq.push(x);
      lo.push(x);
      lo.sort((a, b) => b - a);
      hi.push(lo.shift());
      hi.sort((a, b) => a - b);
      if (lo.length < hi.length) {
        lo.push(hi.shift());
        lo.sort((a, b) => b - a);
      }
      renderHeaps();
    }

    box.innerHTML = `
      <div class="lab-head">
        <span class="lab-title">🔬 交互沙盒：对顶堆动态维护中位数《序列的中位数》</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="mini-btn btn-primary" id="medStepSample">喂入样例下一个数</button>
          <button class="mini-btn" id="medReset">清空重置</button>
        </div>
      </div>
      <div class="lab-controls">
        <input class="lab-input" id="medInput" type="number" placeholder="输入任意整数" style="width:140px;" />
        <button class="mini-btn" id="medPush">插入</button>
        <span class="muted" id="medSeqText">已读序列：空</span>
      </div>
      <div class="heap-cols">
        <div class="heap-box">
          <h4>◀ 左半大根堆 lo（较小的一半，红底为堆顶）</h4>
          <div class="heap-items" id="heapLo"></div>
        </div>
        <div class="heap-box">
          <h4>▶ 右半小根堆 hi（较大的一半，红底为堆顶）</h4>
          <div class="heap-items" id="heapHi"></div>
        </div>
      </div>
      <div class="lab-result" id="medResult">点击「喂入样例下一个数」观察 4 行平衡逻辑！</div>
    `;

    function renderHeaps() {
      $('#medSeqText').textContent = `已读 ${seq.length} 个数：[${seq.join(', ')}]`;
      $('#heapLo').innerHTML = lo.length ? lo.map((v, i) => `<span class="heap-chip ${i === 0 ? 'top' : ''}">${v}</span>`).join('') : '<span class="muted">空</span>';
      $('#heapHi').innerHTML = hi.length ? hi.map((v, i) => `<span class="heap-chip ${i === 0 ? 'top' : ''}">${v}</span>`).join('') : '<span class="muted">空</span>';
      if (!seq.length) {
        $('#medResult').textContent = '点击「喂入样例下一个数」或手动输入整数，观察两堆如何保持有序且大小差 ≤ 1。';
      } else if (seq.length % 2 === 1) {
        $('#medResult').innerHTML = `当前已读 <strong>${seq.length}（奇数）</strong>个数 → 直接输出左大根堆顶 <code>lo.top() = <strong>${lo[0]}</strong></code>！`;
      } else {
        $('#medResult').innerHTML = `当前已读 <strong>${seq.length}（偶数）</strong>个数 → <code>lo.size() == hi.size() == ${lo.length}</code>，暂不输出，等待下一个数。`;
      }
    }

    $('#medStepSample').addEventListener('click', () => {
      if (sampleIdx >= sample.length) { showToast('样例 7 个数已喂完，可清空重试或自行输入'); return; }
      pushNum(sample[sampleIdx++]);
    });
    $('#medPush').addEventListener('click', () => {
      const v = Number($('#medInput').value);
      if (Number.isNaN(v) || $('#medInput').value === '') return;
      pushNum(v);
      $('#medInput').value = '';
    });
    $('#medReset').addEventListener('click', () => {
      lo = []; hi = []; seq = []; sampleIdx = 0; renderHeaps();
    });
    renderHeaps();
  }

  // --- Interactive Lab 4: 2-Domain Extended DSU ---
  function mountDsuLab() {
    const box = $('#labDsu');
    if (!box) return;
    const N = 4;
    let fa = [];
    function resetDsu() {
      fa = Array.from({ length: 2 * N + 1 }, (_, i) => i);
    }
    function find(x) { return fa[x] === x ? x : (fa[x] = find(fa[x])); }
    function unite(x, y) { const rx = find(x), ry = find(y); if (rx !== ry) fa[rx] = ry; }
    resetDsu();

    box.innerHTML = `
      <div class="lab-head">
        <span class="lab-title">🔬 交互演示：2 倍扩展域并查集（《发现它，抓住它》，N=4）</span>
        <button class="mini-btn" id="dsuReset">重置</button>
      </div>
      <div class="lab-controls">
        <span>事件 a：</span>
        <select id="dsuA" class="lab-input"><option>1</option><option>2</option><option>3</option><option>4</option></select>
        <span>事件 b：</span>
        <select id="dsuB" class="lab-input"><option>1</option><option selected>2</option><option>3</option><option>4</option></select>
        <button class="mini-btn btn-primary" id="dsuDiff">声明 D a b（不同团伙）</button>
        <button class="mini-btn" id="dsuAsk">查询 A a b</button>
      </div>
      <div class="lab-result" id="dsuOut">试试先声明「D 1 2」，再声明「D 2 3」，最后查询「A 1 3」——看敌人的敌人怎么自动变成同伙！</div>
      <div class="dsu-demo-grid" id="dsuGroups"></div>
    `;

    function renderGroups() {
      const groups = {};
      for (let x = 1; x <= 2 * N; x++) {
        const r = find(x);
        groups[r] ||= [];
        groups[r].push(x <= N ? `${x}(同)` : `${x - N}(敌)`);
      }
      $('#dsuGroups').innerHTML = Object.entries(groups)
        .filter(([, list]) => list.length > 1)
        .map(([r, list]) => `<div class="dsu-card"><strong>连通集合 #${r}</strong><div>${list.join(' , ')}</div></div>`)
        .join('') || '<div class="dsu-card muted">尚未建立敌对关系（当前 1..8 各自独立）</div>';
    }

    $('#dsuDiff').addEventListener('click', () => {
      const a = Number($('#dsuA').value), b = Number($('#dsuB').value);
      if (a === b) { $('#dsuOut').textContent = '请选择两个不同的案件编号。'; return; }
      unite(a, b + N);
      unite(b, a + N);
      $('#dsuOut').innerHTML = `执行 <code>unite(${a}, ${b}+N)</code> &amp; <code>unite(${b}, ${a}+N)</code>，已把 ${a} 与 ${b} 互挂到对方敌对域！`;
      renderGroups();
    });
    $('#dsuAsk').addEventListener('click', () => {
      const a = Number($('#dsuA').value), b = Number($('#dsuB').value);
      if (find(a) === find(b)) $('#dsuOut').innerHTML = `<strong>查询 A ${a} ${b}</strong>：<code>find(${a}) == find(${b})</code> → <strong>In the same gang.（同伙！）</strong>`;
      else if (find(a) === find(b + N)) $('#dsuOut').innerHTML = `<strong>查询 A ${a} ${b}</strong>：<code>find(${a}) == find(${b}+N)</code> → <strong>In different gangs.（不同团伙！）</strong>`;
      else $('#dsuOut').innerHTML = `<strong>查询 A ${a} ${b}</strong>：尚无推导路径 → <strong>Not sure yet.</strong>`;
    });
    $('#dsuReset').addEventListener('click', () => {
      resetDsu();
      $('#dsuOut').textContent = '已重置。试试 D 1 2 → D 2 3 → A 1 3！';
      renderGroups();
    });
    renderGroups();
  }

  // --- TAB 3: 45 PROBLEMS TABLE ---
  let filterTier = 'ALL';
  const modSelect = $('#filterModule');
  CONCEPTS.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.badge.split('·')[0].trim()} · ${c.title}`;
    modSelect.appendChild(opt);
  });

  function renderProblemsTable() {
    const src = $('#filterSource').value;
    const stFilter = $('#filterStatus').value;
    const mod = $('#filterModule').value;
    const q = $('#searchInput').value.trim().toLowerCase();

    const list = PROBLEMS.filter((p) => {
      if (filterTier !== 'ALL' && p.tier !== filterTier) return false;
      if (src === 'SUBMIT' && !p.needsSubmit) return false;
      if (src !== 'ALL' && src !== 'SUBMIT' && p.type !== src) return false;
      if (stFilter !== 'ALL' && getStatus(p.id) !== stFilter) return false;
      if (mod !== 'ALL' && p.module !== mod) return false;
      if (q) {
        const hay = `${sourceText(p.sourceLabel)} ${sourceText(p.pastBadge)} ${p.id} ${p.title} ${p.sourceLabel} ${p.pastBadge} ${p.tags.join(' ')} ${p.chapter}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!list.length) {
      $('#problemTableBody').innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--muted)">没有匹配筛选条件的题目</td></tr>`;
      return;
    }

    $('#problemTableBody').innerHTML = list.map((p) => {
      const st = getStatus(p.id);
      const hasNote = Boolean((state.notes[p.id] || '').trim());
      return `
        <tr>
          <td>
            <button class="mini-btn" data-cycle-prob="${p.id}">${statusIcon(st)} ${statusText(st)}</button>
          </td>
          <td><span class="badge badge-${p.tier}">${p.tier}</span></td>
          <td>
            <button class="prob-title-btn" data-open-prob="${p.id}">${esc(p.title)}</button>
            <div class="prob-subline">
              <span>${esc(sourceText(p.sourceLabel))}</span>
              ${p.pastBadge ? `<span class="badge badge-past">${esc(sourceText(p.pastBadge))}</span>` : ''}
              ${p.needsSubmit ? `<span class="badge badge-submit">Ch8 待补交</span>` : ''}
              ${hasNote ? `<span title="已有卡壳笔记">📝</span>` : ''}
            </div>
          </td>
          <td>
            <div class="tag-list">
              ${p.tags.map((t) => `<span class="badge badge-tag">${esc(t)}</span>`).join('')}
            </div>
          </td>
          <td style="font-size:12.5px;color:var(--muted)">${esc(p.slot)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="mini-btn btn-primary" data-open-prob="${p.id}">看题/计时</button>
              <a class="mini-btn" href="${esc(p.url)}" target="_blank" rel="noopener">OJ ↗</a>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  $$('#tierFilters .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterTier = btn.dataset.tier;
      $$('#tierFilters .chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderProblemsTable();
    });
  });
  ['filterSource', 'filterStatus', 'filterModule'].forEach((id) => {
    $(`#${id}`).addEventListener('change', renderProblemsTable);
  });
  $('#searchInput').addEventListener('input', renderProblemsTable);

  // --- TAB 4: MOCK EXAM ---
  let mockSecLeft = 120 * 60;
  let mockTimer = null;

  function renderMockClock() {
    const h = Math.floor(mockSecLeft / 3600);
    const m = Math.floor((mockSecLeft % 3600) / 60);
    const s = mockSecLeft % 60;
    $('#mockClock').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  $('#btnMockStart').addEventListener('click', () => {
    if (mockTimer) return;
    mockTimer = setInterval(() => {
      if (mockSecLeft > 0) {
        mockSecLeft--;
        renderMockClock();
      } else {
        clearInterval(mockTimer);
        mockTimer = null;
        showToast('⏰ 2 小时模拟考时间到！立即停笔复盘！');
      }
    }, 1000);
    showToast('模拟考计时已开始！严禁使用 AI 补全！');
  });
  $('#btnMockPause').addEventListener('click', () => {
    clearInterval(mockTimer);
    mockTimer = null;
  });
  $('#btnMockReset').addEventListener('click', () => {
    clearInterval(mockTimer);
    mockTimer = null;
    mockSecLeft = 120 * 60;
    renderMockClock();
  });

  function renderMockTab() {
    const activeMockId = state.activeMock || 'sim2026';
    const strict = $('#chkExamStrict').checked;

    $('#mockPresets').innerHTML = MOCK_EXAMS.map((m) => `
      <button class="preset-card ${m.id === activeMockId ? 'active' : ''}" data-mock-id="${m.id}">
        <strong>${esc(m.name)}</strong>
        <span>${esc(m.desc)}</span>
      </button>
    `).join('');

    const exam = MOCK_EXAMS.find((m) => m.id === activeMockId) || MOCK_EXAMS[0];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    $('#mockPaper').innerHTML = exam.problemIds.map((id, idx) => {
      const p = probById[id];
      if (!p) return '';
      const st = getStatus(id);
      return `
        <div class="mock-row">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="mock-letter">${letters[idx]}</div>
            <div>
              <button class="prob-title-btn" data-open-prob="${id}" data-mock-open="1">${esc(p.title)}</button>
              <div class="prob-subline">
                <span>限时 ${esc(p.timeLimit)} · 内存 ${esc(p.memLimit)}</span>
                ${strict ? '<span class="badge badge-tag">严考模式已隐藏考点</span>' : p.tags.map((t) => `<span class="badge badge-tag">${esc(t)}</span>`).join('')}
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="mini-btn" data-cycle-prob="${id}">${statusIcon(st)} ${statusText(st)}</button>
            <button class="btn btn-primary" data-open-prob="${id}" data-mock-open="1">打开原题</button>
            <a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">去 OJ 提交 ↗</a>
          </div>
        </div>
      `;
    }).join('');
  }
  $('#chkExamStrict').addEventListener('change', renderMockTab);

  // --- PROBLEM DRAWER & 15-MIN REDLINE TIMER ---
  let currentDrawerId = null;
  let redlineSec = 0;
  let redlineTimer = null;

  function renderRedlineClock() {
    const m = Math.floor(redlineSec / 60);
    const s = redlineSec % 60;
    $('#redlineClock').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    $('#redlineBox').classList.toggle('warn', redlineSec >= 15 * 60);
  }
  function stopRedline() {
    clearInterval(redlineTimer);
    redlineTimer = null;
    $('#btnRedlineToggle').textContent = '开始';
  }
  $('#btnRedlineToggle').addEventListener('click', () => {
    if (redlineTimer) {
      stopRedline();
    } else {
      $('#btnRedlineToggle').textContent = '暂停';
      redlineTimer = setInterval(() => {
        redlineSec++;
        renderRedlineClock();
        if (redlineSec === 15 * 60) {
          showToast('⏰ 已到 15 分钟红线！可看一眼思路，合上后隔 10 分钟盲打！');
        }
      }, 1000);
    }
  });
  $('#btnRedlineReset').addEventListener('click', () => {
    stopRedline();
    redlineSec = 0;
    renderRedlineClock();
  });

  function updateDrawerStatusUI(id) {
    const st = getStatus(id);
    $$('#drawerStatusBtns button').forEach((b) => b.classList.toggle('active', b.dataset.status === st));
  }

  function openDrawer(id, fromMock = false) {
    const p = probById[id];
    if (!p) return;
    currentDrawerId = id;
    stopRedline();
    redlineSec = 0;
    renderRedlineClock();

    const strictMock = fromMock && $('#chkExamStrict').checked;
    const concept = conceptById[p.module];

    $('#drawerBadges').innerHTML = strictMock
      ? `<span class="badge badge-pku">严考模式（隐藏提示）</span>`
      : `
        <span class="badge badge-${p.tier}">${p.tier}</span>
        <span class="badge badge-tag">${esc(sourceText(p.sourceLabel))}</span>
        ${p.pastBadge ? `<span class="badge badge-past">${esc(sourceText(p.pastBadge))}</span>` : ''}
        ${p.tags.map((t) => `<span class="badge badge-tag">${esc(t)}</span>`).join('')}
      `;
    $('#drawerTitle').textContent = `${p.title}`;
    updateDrawerStatusUI(id);

    const noteVal = state.notes[id] || '';
    const submitBtns = (p.submitLinks || [{ label: '去 OpenJudge 提交', url: p.url, kind: 'open' }])
      .map((l) => `<a class="oj-link-pill kind-${esc(l.kind || 'open')}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
      .join('');
    const judgeCmd = `node judge.mjs ${p.id} sol.cpp`;

    $('#drawerBody').innerHTML = `
      <div class="meta-strip">
        <span>⏱ 限时：${esc(p.timeLimit)}</span>
        <span>💾 内存：${esc(p.memLimit)}</span>
        <span>📊 全站提交/尝试/通过：${esc(p.stats)}</span>
      </div>

      <div class="submit-box">
        <div class="submit-row">
          <span class="submit-label">🌐 OpenJudge 可提交入口：</span>
          <div class="submit-links">${submitBtns}</div>
        </div>
        <div class="submit-row">
          <span class="submit-label">🧪 本地无限次离线评测：</span>
          <code class="judge-cmd">${esc(judgeCmd)}</code>
          <button class="mini-btn" id="btnCopyJudgeCmd">复制命令</button>
        </div>
        <div class="submit-tip">💡 作业题集已截止或不能重复提交时，请优先用「2026上机练习」或「常驻章节练习(永久可交)」；同题集若提示相同代码不能重复提交，改一行注释即可，或直接用本地 <code>judge.mjs</code> 无限次测样例+边界！</div>
      </div>

      <div class="drawer-sec">
        <h4>题目描述</h4>
        <div class="md-text">${formatMdLite(p.description)}</div>
      </div>

      <div class="drawer-sec">
        <h4>输入格式</h4>
        <div class="md-text">${formatMdLite(p.input)}</div>
      </div>

      <div class="drawer-sec">
        <h4>输出格式</h4>
        <div class="md-text">${formatMdLite(p.output)}</div>
      </div>

      <div class="drawer-sec">
        <div class="sample-grid">
          <div class="sample-box">
            <div class="sample-head">
              <span>样例输入</span>
              <button class="mini-btn" id="btnCopySampleIn">复制样例</button>
            </div>
            <pre class="sample-pre">${esc(p.sampleInput || '(无)')}</pre>
          </div>
          <div class="sample-box">
            <div class="sample-head">
              <span>样例输出</span>
              <button class="mini-btn" id="btnCopySampleOut">复制输出</button>
            </div>
            <pre class="sample-pre">${esc(p.sampleOutput || '(无)')}</pre>
          </div>
        </div>
      </div>

      ${p.officialHint ? `
        <div class="drawer-sec">
          <h4>原题提示 / 数据范围</h4>
          <div class="md-text">${formatMdLite(p.officialHint)}</div>
        </div>
      ` : ''}

      <div class="spoiler-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>🧠 思路提示 & 避坑清单（先独立想满 15 分钟再点开！）</strong>
          <div style="display:flex;gap:6px;">
            ${!strictMock && concept ? `<button class="mini-btn" data-jump-concept="${concept.id}">看对应知识点 📖</button>` : ''}
            <button class="mini-btn btn-primary" id="btnRevealHint">${strictMock ? '严考模式：强制解锁提示' : '查看思路 & 避坑'}</button>
          </div>
        </div>
        <div class="spoiler-content" id="spoilerContent" hidden>
          <div><strong>核心思路：</strong>${esc(p.hint)}</div>
          <div class="spoiler-pitfall"><strong>⚠️ 必避坑点：</strong>${esc(p.pitfall)}</div>
        </div>
      </div>

      <div class="drawer-sec">
        <h4>📝 我的卡壳记录 / 易错点笔记（自动保存到本地）</h4>
        <textarea class="note-area" id="drawerNote" placeholder="记录你这次卡壳的那 1 行代码、边界错因或 AC 用时，明天盲默复习就看这里！">${esc(noteVal)}</textarea>
      </div>
    `;

    $('#btnCopyJudgeCmd')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(judgeCmd).then(() => showToast(`已复制：${judgeCmd}`));
    });
    $('#btnCopySampleIn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(p.sampleInput).then(() => showToast('已复制样例输入！'));
    });
    $('#btnCopySampleOut')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(p.sampleOutput).then(() => showToast('已复制样例输出！'));
    });
    $('#btnRevealHint')?.addEventListener('click', () => {
      const box = $('#spoilerContent');
      box.hidden = !box.hidden;
      $('#btnRevealHint').textContent = box.hidden ? '查看思路 & 避坑' : '收起思路（准备盲敲）';
    });
    $('#drawerNote')?.addEventListener('input', (e) => {
      state.notes[id] = e.target.value;
      saveState();
    });

    $('#drawerBackdrop').hidden = false;
    $('#drawerBody').scrollTop = 0;
    $('#problemDrawer').classList.add('open');
    $('#problemDrawer').setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    stopRedline();
    currentDrawerId = null;
    $('#problemDrawer').classList.remove('open');
    $('#problemDrawer').setAttribute('aria-hidden', 'true');
    $('#drawerBackdrop').hidden = true;
    renderProblemsTable();
  }

  $('#btnCloseDrawer').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentDrawerId) closeDrawer();
  });
  $$('#drawerStatusBtns button').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (currentDrawerId) setStatus(currentDrawerId, btn.dataset.status);
    });
  });

  // --- Global Event Delegation ---
  document.addEventListener('click', (e) => {
    const cycleBtn = e.target.closest('[data-cycle-prob]');
    if (cycleBtn) {
      e.stopPropagation();
      cycleStatus(cycleBtn.dataset.cycleProb);
      return;
    }
    const jumpBtn = e.target.closest('[data-jump-concept]');
    if (jumpBtn) {
      e.stopPropagation();
      state.activeConcept = jumpBtn.dataset.jumpConcept;
      saveState();
      if (currentDrawerId) closeDrawer();
      switchTab('concepts');
      renderConcepts();
      return;
    }
    const conceptBtn = e.target.closest('[data-concept]');
    if (conceptBtn) {
      state.activeConcept = conceptBtn.dataset.concept;
      saveState();
      renderConcepts();
      return;
    }
    const mockBtn = e.target.closest('[data-mock-id]');
    if (mockBtn) {
      state.activeMock = mockBtn.dataset.mockId;
      saveState();
      renderMockTab();
      return;
    }
    const openEl = e.target.closest('[data-open-prob]');
    if (openEl) {
      openDrawer(openEl.dataset.openProb, Boolean(openEl.dataset.mockOpen));
    }
  });

  function renderAll() {
    renderStats();
    renderSchedule();
    renderConcepts();
    renderProblemsTable();
    renderMockTab();
  }

  renderMockClock();
  renderAll();
})();
