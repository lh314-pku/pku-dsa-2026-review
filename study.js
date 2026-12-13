(() => {
  const $ = s => document.querySelector(s);
  const chapters = window.DSA_LECTURES;
  const reader = $('#reader');
  const quick = $('#conceptMain').parentElement;
  const names = ['读写与容器','线性表与栈队','KMP 与周期','二叉树与树转换','并查集','图论','排序与偏序计数','堆、检索与索引'];
  const problems = Object.fromEntries(window.DSA_PROBLEMS.map(p => [p.id, p]));
  let ch = 0, part = 0;
  function mode(read) {
    reader.hidden = !read;
    quick.hidden = read;
    $('#readMode').classList.toggle('selected',read);
    $('#quickMode').classList.toggle('selected',!read);
  }
  function open(k, i) {
    ch = k; part = i;
    const c = chapters[k], s = c.sections[i];
    const nav = names.map((n,j) => '<button class="concept-nav-btn '+(k===j?'active':'')+'" data-ch="'+j+'">0'+j+'　'+n+'</button>').join('');
    const select = c.sections.map((t,j) => '<option value="'+j+'" '+(i===j?'selected':'')+'>'+t.title+'</option>').join('');
    const links = s.ids.map(id => '<button class="mini-btn" data-open-prob="'+id+'">'+problems[id].title+' ↗</button>').join(' ');
    reader.innerHTML = '<aside class="concept-sidebar">'+nav+'</aside><article class="concept-main notes">'+
      '<small>第 '+k+' 章　 /　 '+(i+1)+' of '+c.sections.length+'</small><select aria-label="选择小节" id="sections">'+select+'</select>'+
      '<h2>'+s.title+'</h2>'+links+(i===0?c.intro:'')+s.html+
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
  $('#goRead').onclick = () => { $('[data-tab="concepts"]').click(); open(ch,part); };
  document.addEventListener('click',e=>{
    const b = e.target.closest('button');
    if (!b) return;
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
  open(0,0);
})();
