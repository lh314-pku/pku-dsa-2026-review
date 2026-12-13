(() => {
  const $ = s => document.querySelector(s);
  const chapters = window.DSA_LECTURES;
  const reader = $('#reader');
  const quick = $('#conceptMain').parentElement;
  const names = ['读写与容器','线性表与栈队','KMP 与周期','二叉树与树转换','并查集','图论','排序与偏序计数','堆、检索与索引'];
  const problems = Object.fromEntries(window.DSA_PROBLEMS.map(p => [p.id, p]));
  let ch = 0, part = 0;
  const exam = window.DSA_EXAM;
  const overview = $('#overview');
  const priority = [['集合去重',0,1],['滑动窗口',1,2],['KMP 周期',2,1],['连通块',4,0],['排序双指针',6,1],['对顶堆',7,0]];
  function guide() {
    mode(true);
    reader.hidden = true;
    overview.hidden = false;
    $('#overviewMode').classList.add('selected');
    $('#readMode').classList.remove('selected');
    window.scrollTo(0,0);
  }
  overview.innerHTML = '<small>考前先过一遍　 /　 8 章 · 27 个考点</small><h2>看到什么条件，选什么算法？</h2>'+
    '<p>时间紧就先练下方六项。选它们是因为模板短、复用多。其余考点按章查阅，点开例题就能核对推导和代码。</p>'+
    '<div class="study-nav">'+priority.map(([title,k,i])=>'<button data-lesson="'+k+':'+i+'">'+title+' →</button>').join('')+'</div>'+
    exam.map((group,k)=>'<h3>第 '+k+' 章　'+names[k]+'</h3>'+group.map(([title,rule,cue],i)=>
      '<div class="topic"><strong>'+title+'</strong><p>'+rule+'</p><div>'+cue+'</div><button class="mini-btn" data-lesson="'+k+':'+i+'">例题 · '+problems[chapters[k].sections[i].ids[0]].title+' →</button></div>').join('')).join('');
  $('#overviewMode').onclick = guide;
  function mode(read) {
    overview.hidden = true;
    $('#overviewMode').classList.remove('selected');
    reader.hidden = !read;
    quick.hidden = read;
    $('#readMode').classList.toggle('selected',read);
    $('#quickMode').classList.toggle('selected',!read);
  }
  function open(k, i) {
    ch = k; part = i;
    const c = chapters[k], s = c.sections[i];
    const nav = names.map((n,j) => '<button class="concept-nav-btn '+(k===j?'active':'')+'" data-ch="'+j+'">0'+j+'　'+n+'</button>').join('');
    const select = c.sections.map((t,j) => '<option value="'+j+'" '+(i===j?'selected':'')+'>'+(exam[k][j]?.[0] || t.title)+'</option>').join('');
    const ids = s.ids;
    const links = ids.map(id => '<button class="mini-btn" data-open-prob="'+id+'">打开《'+problems[id].title+'》 ↗</button>').join(' ');
    const lesson = exam[k][i];
    const lead = lesson ? '<h2>'+lesson[0]+'</h2><p>'+lesson[1]+'</p><aside><strong>考场判断　</strong>'+lesson[2]+'</aside>'+
      '<h3>例题 · '+problems[ids[0]].title+'</h3><p>'+lesson[3]+'</p><p><strong>手推　</strong>'+lesson[4]+'</p>'+links+
      '<h3 class="deep-title">详细推导与写法</h3>' : '<h2>'+s.title+'</h2>';
    reader.innerHTML = '<aside class="concept-sidebar">'+nav+'</aside><article class="concept-main notes">'+
      '<small>第 '+k+' 章　 /　 '+(i+1)+' of '+c.sections.length+'</small><select aria-label="选择小节" id="sections">'+select+'</select>'+
      lead+(i===0?c.intro:'')+s.html+
      '<div class="study-nav"><button id="prev" '+(!k&&!i?'disabled':'')+'>← 上一节</button><button id="practice">对应速查与练习</button><button id="next">'+(k===7&&i===c.sections.length-1?'进入题库':'下一节 →')+'</button></div></article>';
    $('#sections').onchange = e => open(k,Number(e.target.value));
    $('#prev').onclick = () => i ? open(k,i-1) : open(k-1,chapters[k-1].sections.length-1);
    $('#next').onclick = () => i+1<c.sections.length ? open(k,i+1) : k<7 ? open(k+1,0) : $('[data-tab="problems"]').click();
    $('#practice').onclick = () => $('#conceptSidebar [data-concept="m'+(k===7&&i>0?8:k)+'"]').click();
    mode(true);
    reader.querySelector('.active').scrollIntoView({block:'nearest',inline:'nearest'});
    window.scrollTo(0,0);
  }
  $('#readMode').onclick = () => open(ch,part);
  $('#quickMode').onclick = () => mode(false);
  $('#goRead').onclick = () => { $('[data-tab="concepts"]').click(); guide(); };
  document.addEventListener('click',e=>{
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.lesson) open(...b.dataset.lesson.split(':').map(Number));
    if (b.matches('[data-ch]')) open(Number(b.dataset.ch),0);
    if (b.matches('[data-concept],[data-jump-concept]')) {
      mode(false);
      const m = Number((b.dataset.concept || b.dataset.jumpConcept).slice(1));
      ch = Math.min(m,7); part = m===8?1:0;
      window.scrollTo(0,0);
    }
    if (b.matches('[data-fold]')) {
      const pre = b.parentElement.nextElementSibling;
      pre.hidden = !pre.hidden;
      b.textContent = pre.hidden?'展开代码':'收起代码';
    }
  });
  const days = $('#days');
  days.innerHTML = ['全部计划','12.12','12.13','12.14','12.15'].map((x,i)=>'<button data-day="'+i+'">'+x+'</button>').join('');
  days.onclick = e => {
    const b = e.target.closest('[data-day]');
    if(!b) return;
    [...days.children].forEach(t=>t.classList.toggle('selected',t===b));
    $('#scheduleList').className = 'schedule-list day-'+b.dataset.day;
  };
  days.firstChild.click();
  function reset(status) {
    $('#filterStatus').value = status;
    $('#filterSource').value = $('#filterModule').value = 'ALL';
    $('#searchInput').value = '';
    $('[data-tier="ALL"]').click();
    $('#searchInput').dispatchEvent(new Event('input'));
  }
  $('#resetFilters').onclick = () => reset('ALL');
  $('#goRetry').onclick = () => { reset('stuck'); $('[data-tab="problems"]').click(); };
  const count = () => $('#resultCount').textContent = document.querySelectorAll('#problemTableBody tr td:first-child:not([colspan])').length+' / 45 题';
  new MutationObserver(count).observe($('#problemTableBody'), {childList:true});
  count();
  guide();
})();
