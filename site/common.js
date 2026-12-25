/* 모든 화면이 함께 쓰는 머리글과 바닥글 */
(function () {
  const root = document.body.dataset.root || '', here = document.body.dataset.page || '';
  const read = (p) => `${root}site/read.html?p=${p}`;
  window.readUrl = read;
  const menu = [['chapters', '30개 장', root + 'index.html#chapters'], ['teacher/course-plan.md', '30차시 운영안', read('teacher/course-plan.md')], ['teacher/parts-list.md', '부품 목록', read('teacher/parts-list.md')], ['teacher/programming-handout.md', '코드 읽기', read('teacher/programming-handout.md')], ['teacher/rubric.md', '평가', read('teacher/rubric.md')]];
  const header = document.createElement('header');
  header.className = 'top';
  header.innerHTML = `<div class="wrap"><a class="brand" href="${root}index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="5" width="30" height="22" rx="4" fill="#00747A"/><circle cx="8" cy="11" r="2" fill="#fff"/><circle cx="14" cy="11" r="2" fill="#fff"/><circle cx="20" cy="11" r="2" fill="#fff"/><circle cx="23" cy="20" r="4" fill="#FF8A1F"/></svg>아두이노 입문</a>
    <button type="button" class="btn small menu-btn" aria-expanded="false">메뉴</button>
    <nav class="nav" aria-label="주 메뉴">${menu.map(([k, t, h]) => `<a href="${h}" data-k="${k}"${k === here ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
    <button type="button" class="btn small theme-btn" aria-label="밝은 화면과 어두운 화면 바꾸기" title="밝은 화면/어두운 화면"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg></button></div>`;
  document.body.prepend(header);
  const btn = header.querySelector('.menu-btn'), nav = header.querySelector('.nav');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
  header.querySelector('.theme-btn').addEventListener('click', () => { const el = document.documentElement; el.dataset.theme = el.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('arduino-theme', el.dataset.theme); } catch (_) { /* 저장이 막힌 브라우저 */ } });
  const footer = document.createElement('footer');
  footer.className = 'foot';
  footer.innerHTML = `<div class="wrap"><div>김동균(nabilera1@naver.com)<br>웹사이트 : <a href="https://teacher.wikidocs.net/">teacher.wikidocs.net</a><br>블로그 : <a href="https://blog.naver.com/nabilera1">blog.naver.com/nabilera1</a></div><div class="foot-links"><a href="${REPO}">깃허브 저장소</a><a href="${REPO}/archive/refs/heads/main.zip">전체 자료 내려받기(zip)</a></div></div>`;
  document.body.append(footer);
})();
