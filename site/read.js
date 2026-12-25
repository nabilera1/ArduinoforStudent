/* 저장소의 md 원고를 읽어 보여 주는 화면. 원고를 고쳐 올리면 함께 바뀐다 */
(async function () {
  const ask = new URLSearchParams(location.search).get('p') || '', path = /^(pages|worksheets|answers|teacher|slides)\/[\w-]+\.md$/.test(ask) ? ask : 'pages/00_start.md';
  const [dir, file] = path.split('/'), id = file.slice(0, -3), k = CHAPTERS.findIndex((c) => c[2] === id), ch = CHAPTERS[k], doc = document.getElementById('doc');
  document.querySelector(`.nav [data-k="${path}"]`)?.classList.add('on');
  if (dir === 'pages') document.querySelector('.nav [data-k="chapters"]').classList.add('on');
  document.getElementById('side').innerHTML = GROUPS.map(([g, , ids]) => `<b>${g}</b><ul>${ids.map((i) => { const c = CHAPTERS.find((x) => x[2] === i); return `<li><a href="${readUrl(`pages/${i}.md`)}"${i === id && dir === 'pages' ? ' aria-current="page"' : ''}><span>${c[0]}</span>${c[1]}</a></li>`; }).join('')}</ul>`).join('');
  // 0~1023 의 물결표가 취소선이 되지 않게, ~~ 두 개일 때만 취소선으로 읽는다
  marked.use({ tokenizer: { del(src) { const m = /^~~(?=\S)([\s\S]*?\S)~~/.exec(src); return m ? { type: 'del', raw: m[0], text: m[1], tokens: this.lexer.inlineTokens(m[1]) } : undefined; } } });
  let text;
  try { const r = await fetch('../' + path); if (!r.ok) throw new Error(r.status); text = await r.text(); } catch (_) { doc.innerHTML = `<h1>원고를 불러오지 못했습니다</h1><p><a href="${REPO}/blob/main/${path}">깃허브에서 보기</a></p>`; return; }
  const title = dir === 'pages' && ch ? ch[1] : (text.match(/^##? (.*)$/m) || [, id])[1];
  document.title = title + ' | 중고등학생을 위한 아두이노 입문';
  const tabs = ch && dir !== 'teacher' ? `<nav class="tabs" aria-label="이 장의 자료">${[['pages', '본문'], ['worksheets', '활동지'], ['answers', '정답']].map(([d, t]) => `<a href="${readUrl(`${d}/${id}.md`)}"${d === dir ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a href="${REPO}/raw/main/slides/${id}.pptx">PPT 내려받기</a>${dir === 'worksheets' ? '<button type="button" class="link" onclick="print()">인쇄하기</button>' : ''}</nav>` : dir === 'worksheets' ? '<nav class="tabs"><button type="button" class="link" onclick="print()">인쇄하기</button></nav>' : '';
  if (dir !== 'pages') text = text.replace(/^##? .*\n+/, '');
  doc.innerHTML = `<h1>${dir === 'pages' && ch ? `<small>${ch[0]}</small>` : ''}${title}</h1>${tabs}${marked.parse(text)}`;
  // 원고 안의 상대 주소를 사이트 주소로 바꾼다
  const abs = (u) => { const out = [dir]; u.split('/').forEach((x) => { if (x === '..') out.pop(); else if (x !== '.') out.push(x); }); return out.join('/'); };
  doc.querySelectorAll('img').forEach((i) => { const u = i.getAttribute('src'); if (!/^https?:/.test(u)) i.src = '../' + abs(u); i.loading = 'lazy'; });
  doc.querySelectorAll('a').forEach((a) => { const u = a.getAttribute('href') || ''; if (/^(https?:|#|\.\.\/site|mailto:|\?)/.test(u) || a.closest('.tabs')) return; const t = abs(u); a.href = t.endsWith('.md') ? readUrl(t) : '../' + t; });
  doc.querySelectorAll('table').forEach((t) => { const w = document.createElement('div'); w.className = 'scroll'; t.replaceWith(w); w.append(t); });
  doc.querySelectorAll('pre code').forEach((c) => {
    const lang = (c.className.match(/language-(\w+)/) || [])[1], text = c.textContent;
    if (lang === 'cpp' || lang === 'python') c.innerHTML = hljs.highlight(text, { language: lang }).value;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = '복사';
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); b.textContent = '복사했습니다'; } catch (_) { b.textContent = '직접 골라 복사하세요'; } setTimeout(() => { b.textContent = '복사'; }, 1500); });
    const w = document.createElement('div'); w.className = 'code'; c.parentNode.replaceWith(w); const pre = document.createElement('pre'); pre.append(c); w.append(pre, b);
  });
  if (dir === 'pages' && ch) {
    if (hasSim(id)) {
      const lab = document.createElement('section');
      lab.className = 'lab'; lab.innerHTML = '<h2>부품 없이 먼저 만져 보기</h2><p>스케치와 같은 계산을 하는 모형입니다. 실제 센서를 잰 값이 아닌 <b>모의 값</b>입니다.</p><div></div>';
      doc.querySelector('h2').before(lab); mountSim(lab.lastChild, id);
    }
    const p = CHAPTERS[k - 1], n = CHAPTERS[k + 1], nav = document.createElement('nav');
    nav.className = 'pager'; nav.setAttribute('aria-label', '앞뒤 장');
    nav.innerHTML = (p ? `<a href="${readUrl(`pages/${p[2]}.md`)}"><small>이전</small>${p[0]}. ${p[1]}</a>` : '<span></span>') + (n ? `<a href="${readUrl(`pages/${n[2]}.md`)}"><small>다음</small>${n[0]}. ${n[1]}</a>` : '');
    doc.append(nav);
  }
})();
