(() => {
  const {drills, practice, answer} = window.DSA_RECALL;
  const guide = window.DSA_RECALL_GUIDE;
  const $ = s => document.querySelector(s);
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const keys = {learn:'dsa-recall-v1', test:'dsa-recall-test-v1'};
  const stores = {};
  for (const k of Object.keys(keys)) {
    try { stores[k] = JSON.parse(localStorage.getItem(keys[k])) || {}; }
    catch { stores[k] = {}; }
  }
  let mode='learn', index=0, review=false;
  const entry = i => stores[mode][i] ||= {status:0};
  const labels = ['未练习','待复习','已掌握'];
  function save() {
    try {
      localStorage.setItem(keys[mode],JSON.stringify(stores[mode]));
      $('#saveInfo').textContent='已保存到本机';
    } catch { $('#saveInfo').textContent='无法保存，请下载草稿'; }
  }
  function download(name,text) {
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    a.download=name; a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  }
  function list() {
    const count = s => drills.filter((_,i)=>entry(i).status===s).length;
    const test = mode==='test';
    $('#recallBar').innerHTML = '<strong>'+count(2)+' / 9 已掌握</strong><button id="onlyReview" class="'+(review?'selected':'')+'">'+(review?'显示全部':'待复习 · '+count(1))+'</button><button id="draftFile">下载'+(test?'默写':'练习')+'代码</button><button id="blankFile">空白版</button>'+(test?'':'<button id="answerFile">参考解.cpp</button>');
    $('#recallList').innerHTML = drills.map((d,i)=>review && entry(i).status!==1?'':'<button class="concept-nav-btn '+(index===i?'active':'')+'" data-recall="'+i+'"><span class="concept-nav-badge">0'+(i+1)+' · '+labels[entry(i).status]+'</span><span class="concept-nav-title">'+d.name+'</span></button>').join('') || '暂无待复习算法';
    $('#onlyReview').onclick=()=>{
      review=!review;
      const first=drills.findIndex((_,i)=>entry(i).status===1);
      if(review && first>=0) index=first;
      render();
    };
    $('#blankFile').onclick=()=>download('recall_blank.cpp',practice);
    if(!test) $('#answerFile').onclick=()=>download('recall_answer.cpp',answer);
    $('#draftFile').onclick=()=>download(filename(),drills.reduce((s,d,i)=>s.replace(d.blank,()=>entry(i).code?.trim() || d.blank),practice));
  }
  const filename=()=>mode==='test'?'recall_test.cpp':'recall_practice.cpp';
  function change(next,i=index) {
    mode=next; index=i; review=false;
    document.querySelectorAll('#recallModes button').forEach(b=>{
      b.classList.toggle('selected',b.dataset.mode===mode);
      b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
    });
    const sheet=mode==='sheet';
    $('#recallSheet').hidden=!sheet;
    $('#recallBar').hidden=sheet;
    $('#recallList').parentElement.hidden=sheet;
    if(!sheet) render();
  }
  $('#recallModes').onclick=e=>{
    const b=e.target.closest('[data-mode]');
    if(b) change(b.dataset.mode);
  };
  $('#recallList').onclick=e=>{
    const b=e.target.closest('[data-recall]');
    if(b){index=Number(b.dataset.recall);render();}
  };
  $('#recallSheet').innerHTML=`
    <header><div><small>数算 A　/　C++17　·　闭卷自检</small><h2>九组算法一页记</h2></div>
      <button class="btn" id="printSheet">打印 / 存为 PDF</button></header>
    <p>先遮住关键行，看到题意就口述步骤，再点「默写」从空白开始。每题写完，拿最后一行的边界条件检查。</p>
    <div class="memory-grid">${guide.map((g,i)=>`
      <section><small>0${i+1}　·　${g.cost}</small><h3>${g.name}</h3>
      <div>${g.cue}</div><strong>${g.memory}</strong>
      <code>${escape(g.line)}</code><div>易错　${g.trap}</div>
      <footer><button class="mini-btn" data-learn="${i}">看讲解</button>
      <button class="mini-btn" data-test="${i}">默写 →</button></footer></section>`).join('')}</div>
    <p>选图算法先问目标。全网造价看 Kruskal，非负权单源距离看 Dijkstra，小图多次问路看 Floyd。</p>`;
  $('#printSheet').onclick=()=>window.print();
  $('#recallSheet').onclick=e=>{
    const b=e.target.closest('[data-learn],[data-test]');
    if(!b)return;
    change(b.hasAttribute('data-test')?'test':'learn',Number(b.dataset.test??b.dataset.learn));
    window.scrollTo(0,0);
  };
  function explain(g) {
    return `<section class="recall-guide">
      <div><strong>${g.memory}</strong><small>${g.cost}</small></div>
      <p>${g.why}</p><ol><li>${g.a}</li><li>${g.b}</li><li>${g.c}</li></ol>
      <p><b>手推　</b>${g.trace}</p>
      <p><code>${escape(g.line)}</code>　${g.trap}</p>
      <details><summary>闭眼想一想　${g.ask}</summary>${g.reply}</details>
    </section>`;
  }
  function render() {
    list();
    const d=drills[index], state=entry(index), g=guide[index], test=mode==='test';
    $('#recallEditor').innerHTML = `
      <small>第 ${index+1} 组 · ${test?'闭卷默写':'练习编写'} · GNU C++17</small><h2>${d.name}</h2>
      ${test?'<p class="recall-message">这里单独保存默写草稿。写完后点「完成并核对」查看答案，可继续修改。</p>':explain(g)}
      <p><strong>编写要求　</strong>${escape(d.spec)}</p>
      <details><summary>查看函数签名与已提供的类型</summary><pre class="code-pre" id="provided"></pre></details>
      <div class="study-nav">
        ${test?'<button id="restart">重新默写</button>':'<button id="skeleton">填入函数框架</button>'}
        <button id="reveal">${test?'完成并核对':'查看参考答案'}</button>
        ${test?'':'<button id="tryRecall">切到闭卷默写 →</button>'}
        <small id="saveInfo" role="status">草稿保存在本机</small>
      </div>
      <div class="recall-pair">
        <textarea id="myCode" aria-label="编写完整函数" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
        <div id="comparison" hidden><strong>参考解 · 行号对照</strong><pre class="code-pre" id="solution"></pre><p>${d.tip}</p></div>
      </div>
      <div class="study-nav" id="rate"></div>
      <details><summary>如何在本地自动评测</summary>
      <p>下载当前模式的代码。未写的题保留占位函数。第 6 组依赖同一模式的第 3 组 join。网页不运行 C++，请在下载目录打开 PowerShell 执行以下命令。</p>
      <pre class="code-pre">g++ -std=c++17 ${filename()} -o recall.exe
.\\recall.exe</pre></details>`;
    $('#provided').textContent=practice.slice(practice.indexOf('#include'),practice.indexOf('// 1. '))+d.sig+';';
    const box=$('#myCode'), button=$('#reveal'), panel=$('#comparison');
    box.placeholder=test?'从空白开始，写出完整函数。需要时可在上方查看签名。':d.sig+' {\n    // 在这里默写完整函数\n}';
    box.value=state.code || '';
    box.oninput=()=>{state.code=box.value;save();button.disabled=test && !box.value.trim() && panel.hidden;};
    button.disabled=test && !box.value.trim();
    box.onkeydown=e=>{
      if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();box.setRangeText('    ',box.selectionStart,box.selectionEnd,'end');box.oninput();}
    };
    if(test) {
      $('#restart').onclick=()=>{
        if(box.value && !confirm('清空本题的默写草稿？练习编写中的代码会保留。'))return;
        state.code='';state.status=0;save();render();$('#myCode').focus();
      };
    } else {
      $('#tryRecall').onclick=()=>{change('test');window.scrollTo(0,0);};
      $('#skeleton').onclick=()=>{
        if(box.value.trim()&&!confirm('用函数框架替换这道题的练习草稿？'))return;
        box.value=d.sig+' {\n    \n}';box.oninput();box.focus();box.setSelectionRange(box.value.length-2,box.value.length-2);
      };
    }
    button.onclick=()=>{
      panel.hidden=!panel.hidden;
      $('#solution').textContent=panel.hidden?'':d.solution.split('\n').map((l,i)=>String(i+1).padStart(2)+'  '+l).join('\n');
      button.textContent=panel.hidden?(test?'完成并核对':'查看参考答案'):'收起参考答案';
      button.disabled=test && !box.value.trim() && panel.hidden;
      box.focus({preventScroll:true});
    };
    $('#rate').innerHTML=labels.map((l,i)=>'<button class="'+(state.status===i?'selected':'')+'" data-rate="'+i+'">'+l+'</button>').join('')+'<button id="nextTask">下一题 →</button>';
    $('#rate').onclick=e=>{
      if(e.target.dataset.rate!==undefined){
        state.status=Number(e.target.dataset.rate);save();
        if(review && state.status!==1) review=false;
        render();
      }else if(e.target.id==='nextTask'){
        const indices=drills.map((_,i)=>i).filter(i=>!review||entry(i).status===1);
        index=indices.find(i=>i>index)??indices[0]??index;render();
        window.scrollTo(0,0);
      }
    };
  }
  const routes={'#recall':'learn','#recall-test':'test','#recall-sheet':'sheet'};
  function route(){
    if(!Object.hasOwn(routes,location.hash))return;
    $('[data-tab="recall"]').click();
    change(routes[location.hash]);
  }
  change('learn');
  window.addEventListener('hashchange',route);
  route();
})();
