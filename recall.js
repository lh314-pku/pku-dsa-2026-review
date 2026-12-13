(() => {
  const {drills,practice,answer} = window.DSA_RECALL;
  const $ = s => document.querySelector(s);
  const key = 'dsa-recall-v1';
  let saved = {}, index = 0, review = false;
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const entry = i => saved[i] ||= {status:0};
  const labels = ['未练习','待复习','已掌握'];
  function save() {
    try { localStorage.setItem(key,JSON.stringify(saved)); $('#saveInfo').textContent='已保存到本机'; }
    catch { $('#saveInfo').textContent='无法保存，请下载草稿'; }
  }
  function download(name,text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    a.download = name; a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  }
  function list() {
    const count = s => drills.filter((_,i)=>entry(i).status===s).length;
    $('#recallBar').innerHTML = '<strong>闭卷默写　'+count(2)+' / 9 已掌握</strong><button id="onlyReview" class="'+(review?'selected':'')+'">'+(review?'显示全部':'待复习 · '+count(1))+'</button><button id="draftFile">下载我的练习.cpp</button><button id="blankFile">空白版</button><button id="answerFile">参考解.cpp</button>';
    $('#recallList').innerHTML = drills.map((d,i)=>review && entry(i).status!==1?'':'<button class="concept-nav-btn '+(index===i?'active':'')+'" data-recall="'+i+'"><span class="concept-nav-badge">0'+(i+1)+' · '+labels[entry(i).status]+'</span><span class="concept-nav-title">'+d.name+'</span></button>').join('') || '暂无待复习算法';
    $('#onlyReview').onclick=()=>{
      review=!review;
      const first=drills.findIndex((_,i)=>entry(i).status===1);
      if(review && first>=0) index=first;
      render();
    };
    $('#blankFile').onclick=()=>download('recall_blank.cpp',practice);
    $('#answerFile').onclick=()=>download('recall_answer.cpp',answer);
    $('#draftFile').onclick=()=>download('recall_practice.cpp',drills.reduce((s,d,i)=>s.replace(d.blank,()=>entry(i).code?.trim() || d.blank),practice));
  }
  $('#recallList').onclick=e=>{
    const b=e.target.closest('[data-recall]');
    if(b){index=Number(b.dataset.recall);render();}
  };
  function render() {
    list();
    const d=drills[index], state=entry(index);
    $('#recallEditor').innerHTML = `
      <small>第 ${index+1} 组 · GNU C++17</small><h2>${d.name}</h2>
      <p>${d.spec}</p>
      <details><summary>已提供的类型与变量</summary>
        <pre class="code-pre" id="provided"></pre></details>
      <div class="study-nav"><button id="skeleton">填入函数框架</button><button id="reveal">查看参考答案</button><small id="saveInfo">草稿保存在本机</small></div>
      <div class="recall-pair">
        <textarea id="myCode" aria-label="默写完整函数" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
        <div id="comparison" hidden><strong>参考解 · 行号对照</strong><pre class="code-pre" id="solution"></pre><p>${d.tip}</p></div>
      </div>
      <div class="study-nav" id="rate"></div>
      <details open><summary>如何在本地自动评测</summary>
      <p>写完整函数，保留签名。点上方「下载我的练习.cpp」，未填写的题保留占位函数。在下载目录打开 PowerShell，运行以下两行。网页不执行代码，掌握程度由你自评。</p>
      <pre class="code-pre">g++ -std=c++17 recall_practice.cpp -o recall.exe
.\\recall.exe</pre>
      <p>第 6 组复用第 3 组的 join。若编译报错，先检查函数签名及括号。仅运行自己信任的代码。</p></details>`;
    $('#provided').textContent=practice.slice(practice.indexOf('#include'),practice.indexOf('// 1. '));
    const box=$('#myCode');
    box.placeholder=d.sig+' {\n    // 在这里默写完整函数\n}';
    box.value=state.code || '';
    const lines=s=>s.split('\n').map((l,i)=>String(i+1).padStart(2)+'  '+l).join('\n');
    $('#solution').textContent=lines(d.solution);
    box.oninput=()=>{state.code=box.value;save();};
    box.onkeydown=e=>{
      if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();box.setRangeText('    ',box.selectionStart,box.selectionEnd,'end');box.oninput();}
    };
    $('#skeleton').onclick=()=>{
      if(box.value.trim()&&!confirm('用函数框架替换这道题的草稿？'))return;
      box.value=d.sig+' {\n    \n}';box.oninput();box.focus();box.setSelectionRange(box.value.length-2,box.value.length-2);
    };
    $('#reveal').onclick=()=>{
      const panel=$('#comparison');
      panel.hidden=!panel.hidden;
      $('#reveal').textContent=panel.hidden?'查看参考答案':'收起参考答案';
      if(!panel.hidden){
        const mine=document.createElement('pre');
        mine.className='code-pre';mine.id='mineLines';mine.textContent=lines(box.value);
        box.hidden=true;box.after(mine);
      }else{ $('#mineLines').remove();box.hidden=false; }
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
      }
    };
  }
  render();
})();
