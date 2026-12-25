/* 장마다 하나씩 있는 모의 실험. 실제 스케치(code/)와 같은 계산을 한다.
   값은 이해를 돕기 위해 만든 것이며 실제 센서를 잰 것이 아니다.
   input: 만질 것들 / every: loop 한 바퀴의 간격(ms) / tick: 한 바퀴에 하는 일 */
(function () {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), jit = (a) => (Math.random() * 2 - 1) * a;
  const adc = (v, a = 2) => clamp(Math.round(v + jit(a)), 0, 1023);
  const range = (k, label, min, max, v, left, right, step = 1) => ({ t: 'range', k, label, min, max, v, left, right, step });
  const check = (k, label, v = false) => ({ t: 'check', k, label, v });
  const pick = (k, label, options) => ({ t: 'pick', k, label, options, v: options[0] });
  const hold = (k, label) => ({ t: 'hold', k, label, v: false }), hit = (k, label) => ({ t: 'hit', k, label, v: 0 });
  const light = range('x', '주변 밝기', 0, 100, 55, '깜깜함', '아주 밝음');
  // LDR: 밝을수록 저항이 작아진다. 10kΩ 과 5V 를 나누어 갖는다
  const ldr = (x) => { const r = 10 * Math.pow(10, (50 - x) / 50 * 1.2); return 1023 * 10 / (10 + r); };
  const one = (name, v) => ({ line: String(v), vars: [[name, v]] });
  const lamp = (on, off) => ({
    input: [{ ...light }, range('on', '켜는 기준 (보다 작으면)', 100, 500, on, '100', '500', 10), range('off', '끄는 기준 (보다 크면)', 500, 900, off, '500', '900', 10), check('single', '기준을 500 하나만 쓰기 (비교용)')],
    every: 200, cols: ['raw', 'lamp_on'],
    tick(i, s) {
      const raw = adc(ldr(i.x), 14), a = i.single ? 500 : i.on, b = i.single ? 500 : i.off, before = s.on || false;
      if (!s.on && raw < a) s.on = true; else if (s.on && raw > b) s.on = false;
      if (before !== Boolean(s.on)) s.n = (s.n || 0) + 1;
      return { line: `${raw},${s.on ? 1 : 0}`, vars: [['raw', raw], ['lampOn', s.on ? 'true' : 'false'], ['상태가 바뀐 횟수', s.n || 0]], led: s.on ? 1 : 0 };
    },
    tip: '밝기를 49 근처에 두고 기다려 보세요. 기준을 하나만 쓰면 바뀐 횟수가 빠르게 늘어납니다.',
  });
  const SIM = {
    '00_start': { input: [range('on', '켜 두는 시간 (ms)', 10, 2000, 1000, '10', '2000', 10), range('off', '꺼 두는 시간 (ms)', 10, 2000, 1000, '10', '2000', 10)], every: 20,
      tick(i, s) { const now = performance.now(); s.at ??= now; if (now - s.at > (s.led ? i.on : i.off)) { s.led = !s.led; s.at = now; } return { vars: [['지금 실행 중', s.led ? `digitalWrite(HIGH) 다음의 delay(${i.on})` : `digitalWrite(LOW) 다음의 delay(${i.off})`]], led: s.led ? 1 : 0 }; }, tip: '두 시간을 모두 10으로 줄이면 어떻게 보이나요?' },
    '01_pot': { input: [range('x', '손잡이', 0, 1023, 512, '왼쪽 끝', '오른쪽 끝')], every: 100, cols: ['raw'], tick(i) { const raw = adc(i.x, 1), pwm = Math.trunc(raw * 255 / 1023); return { line: `${raw}`, vars: [['raw', raw], ['전압', (raw * 5 / 1024).toFixed(2) + ' V'], ['pwm', pwm]], led: pwm / 255 }; }, tip: 'raw가 512일 때 pwm은 얼마인가요? 왜 절반쯤일까요?' },
    '02_ldr': { input: [{ ...light }], every: 200, cols: ['raw'], tick(i) { const raw = adc(ldr(i.x), 3); return { line: `${raw}`, vars: [['raw', raw], ['전압', (raw * 5 / 1024).toFixed(2) + ' V']] }; }, tip: '밝기를 똑같이 10씩 올려도 raw가 똑같이 커지지는 않습니다.' },
    '03_button': { input: [hold('p', '버튼 누르고 있기')], every: 100, cols: ['closed'], tick(i) { const c = i.p ? 1 : 0; return { line: `${c}`, vars: [['digitalRead(2)', c ? 'LOW' : 'HIGH'], ['closed', c]] }; }, tip: '누르면 핀은 LOW인데 출력은 1입니다. 어느 줄에서 바뀌었나요?' },
    '04_tilt': { input: [range('a', '기울인 각도', -90, 90, 0, '왼쪽', '오른쪽')], every: 100, cols: ['closed'], tick(i) { const c = i.a + jit(3) > 25 ? 1 : 0; return { line: `${c}`, vars: [['closed', c]] }; }, tip: '25도 근처에 두면 값이 번갈아 나옵니다. 각도를 알 수는 없습니다.' },
    '05_reed': { input: [range('d', '자석까지의 거리 (mm)', 0, 40, 30, '붙음', '40mm')], every: 100, cols: ['closed'], tick(i, s) { if (i.d < 10) s.c = 1; else if (i.d > 14) s.c = 0; return { line: `${s.c || 0}`, vars: [['closed', s.c || 0]] }; }, tip: '다가갈 때 닫히는 거리와 멀어질 때 열리는 거리가 같은가요?' },
    '06_dht': { input: [range('t', '실제 온도 (°C)', 5, 45, 24, '5', '45'), range('h', '실제 습도 (%)', 20, 90, 45, '20', '90'), check('off', 'DATA 선 빼기')], every: 2000, cols: ['temperature_c', 'humidity_pct'], tick(i) { if (i.off) return { line: 'ERROR', vars: [['t', 'NaN'], ['h', 'NaN']] }; const t = Math.round(i.t + jit(0.7)).toFixed(2), h = Math.round(i.h + jit(1.5)).toFixed(2); return { line: `${t},${h}`, vars: [['t', t], ['h', h]] }; }, tip: '2초에 한 줄씩 나옵니다. 선을 뺐을 때 0이 아니라 ERROR인 까닭은 무엇일까요?' },
    '07_lm35': { input: [range('t', '실제 온도 (°C)', 2, 60, 24, '2', '60', 0.1)], every: 500, cols: ['temperature_c'], tick(i) { const raw = adc(i.t * 0.01 / 5 * 1024, 0.6), v = raw * 5 / 1024; return { line: (v * 100).toFixed(2), vars: [['실제 온도', i.t.toFixed(1)], ['raw', raw], ['voltage', v.toFixed(4)], ['c', (v * 100).toFixed(2)]] }; }, tip: '실제 온도를 0.1도씩 올려 보세요. 출력은 약 0.49도씩 건너뜁니다.' },
    '08_ultrasonic': { input: [range('d', '판까지의 거리 (cm)', 2, 60, 20, '2', '60', 0.5), check('no', '반사가 없음 (비스듬한 천)')], every: 200, cols: ['distance_cm'], tick(i) { if (i.no) return { line: 'TIMEOUT', vars: [['us', 0]] }; const us = Math.max(1, Math.round(i.d * 2 / 0.0343 + jit(12))); return { line: (us * 0.0343 / 2).toFixed(2), vars: [['us', us], ['왕복 거리', (us * 0.0343).toFixed(2) + ' cm'], ['한쪽 거리', (us * 0.0343 / 2).toFixed(2) + ' cm']] }; }, tip: '반사가 없을 때 us는 0입니다. 그대로 계산하면 거리는 얼마가 될까요?' },
    '09_pir': { input: [pick('w', '센서 앞', ['빈 공간', '지나가는 사람', '가만히 선 사람'])], every: 200, cols: ['state'], tick(i, s) { const now = performance.now(); if (i.w === '지나가는 사람') s.until = now + 3000; const v = now < (s.until || 0) ? 1 : 0; return { line: `${v}`, vars: [['state', v]] }; }, tip: '사람이 가만히 서 있으면 몇 초 뒤 0이 됩니다. 사람이 없는 것일까요?' },
    '10_obstacle': { input: [range('d', '물체까지의 거리 (cm)', 1, 30, 25, '1', '30'), pick('c', '물체의 색', ['흰 종이', '검은 종이'])], every: 200, cols: ['state'], tick(i) { const near = i.d + jit(0.6) < (i.c === '흰 종이' ? 12 : 4); return { line: near ? '0' : '1', vars: [['되돌아온 빛', near ? '기준보다 많음' : '기준보다 적음'], ['state', near ? 0 : 1]] }; }, tip: '감지할 때 0이 나오는 모듈입니다. 같은 거리에서 색만 바꿔 보세요.' },
    '11_line': { input: [range('x', '센서의 위치', 0, 100, 10, '흰 바닥', '흰 바닥')], every: 200, cols: ['state'], line: true, tick(i) { const x = i.x + jit(2.5), dark = x > 40 && x < 60; return { line: dark ? '0' : '1', vars: [['바닥', dark ? '검은 선' : '흰 종이'], ['state', dark ? 0 : 1]] }; }, tip: '검은 선은 40과 60 사이에 있습니다. 경계에 세워 두면 어떻게 되나요? 이 모형은 흰색에서 1입니다.' },
    '12_sound': { input: [range('s', '주변 소리', 0, 100, 10, '조용함', '시끄러움'), hit('clap', '손뼉 치기')], every: 50, cols: ['peak_to_peak'], tick(i, s) { const clap = i.clap !== s.k; s.k = i.clap; const a = (4 + i.s * 1.6 + (clap ? 330 : 0)) * (0.75 + Math.random() * 0.4), hi = adc(512 + a), lo = adc(512 - a); return { line: `${hi - lo}`, vars: [['high', hi], ['low', lo], ['high - low', hi - lo]] }; }, tip: '손뼉은 한 줄에만 나타납니다. 이 수를 dB라고 부를 수 없는 까닭은 무엇일까요?' },
    '13_soil': { input: [range('w', '흙의 젖은 정도', 0, 100, 20, '바싹 마름', '흠뻑 젖음')], every: 200, cols: ['raw'], tick(i) { return one('raw', adc(800 - i.w * 4, 4)); }, tip: '이 모형은 젖을수록 값이 작아집니다. 내 센서도 그런지 확인해야 합니다.' },
    '14_rain': { input: [range('n', '판 위의 물방울 수', 0, 12, 0, '마름', '12방울')], every: 200, cols: ['raw'], tick(i) { return one('raw', adc(1012 * Math.exp(-i.n * 0.11), 5)); }, tip: '첫 방울과 열째 방울의 변화량이 같은가요?' },
    '15_flame': { input: [pick('l', '센서 앞', ['광원 없음', '리모컨 누르기', '창가 햇빛'])], every: 200, cols: ['raw'], tick(i) { return one('raw', i.l === '광원 없음' ? adc(1008, 4) : i.l === '창가 햇빛' ? adc(420, 25) : Math.random() < 0.5 ? adc(300, 60) : adc(1000, 10)); }, tip: '햇빛에도 값이 크게 바뀝니다. 이 값만 보고 불이 났다고 할 수 있을까요?' },
    '16_gas': { input: [hit('re', '전원을 다시 넣기')], every: 1000, cols: ['raw'], tick(i, s) { const now = performance.now(); if (s.k !== i.re) { s.k = i.re; s.at = now; } const sec = (now - s.at) / 1000, raw = adc(140 + 170 * Math.exp(-sec / 12), 2); return { line: `${raw}`, vars: [['전원을 넣은 뒤', Math.round(sec) + '초'], ['raw', raw]] }; }, tip: '예열을 빨리 감아 보여 줍니다. 실제로는 제조사가 정한 시간만큼 기다립니다. 언제부터 비교해도 될까요?' },
    '17_touch': { input: [hold('p', '손가락 대고 있기'), pick('m', '동작 방식', ['순간형', '토글형'])], every: 200, cols: ['state'], tick(i, s) { if (i.p && !s.p) s.tog = !s.tog; s.p = i.p; const v = (i.m === '순간형' ? i.p : s.tog) ? 1 : 0; return { line: `${v}`, vars: [['state', v]] }; }, tip: '토글형에서는 손을 떼도 값이 남습니다.' },
    '18_hall': { input: [range('d', '자석까지의 거리 (mm)', 0, 40, 35, '붙음', '40mm'), pick('p', '가까이 댄 극', ['S극', 'N극'])], every: 200, cols: ['state'], tick(i) { const on = i.p === 'S극' && i.d + jit(0.5) < 10; return { line: on ? '0' : '1', vars: [['state', on ? 0 : 1]] }; }, tip: '한쪽 극에만 반응하는 모듈입니다. 자석을 뒤집어 보세요.' },
    '19_vibration': { input: [hit('tap', '책상 톡 치기'), check('bad', '구간의 끝에서 한 번만 읽기 (비교용)')], every: 100, cols: ['detected_window'], tick(i, s) { const hits = i.tap - (s.k ?? i.tap); s.k = i.tap; s.real = (s.real || 0) + hits; const v = hits && (!i.bad || Math.random() < 0.1) ? 1 : 0; s.got = (s.got || 0) + v; return { line: `${v}`, vars: [['detected', v ? 'true' : 'false'], ['친 횟수', s.real], ['기록된 1의 개수', s.got]] }; }, tip: '한 번만 읽도록 바꾸고 열 번 쳐 보세요. 몇 번이나 기록되나요?' },
    '20_joystick': { input: [range('x', 'X 방향', 0, 1023, 512, '왼쪽', '오른쪽'), range('y', 'Y 방향', 0, 1023, 510, '위', '아래'), hold('p', '스틱 누르고 있기')], every: 100, cols: ['x', 'y', 'pressed'], tick(i) { const x = adc(i.x, 1.5), y = adc(i.y, 1.5), p = i.p ? 1 : 0; return { line: `${x},${y},${p}`, vars: [['x', x], ['y', y], ['pressed', p]], dot: [x, y] }; }, tip: '쉼표가 두 개면 값은 몇 개인가요?' },
    '21_buzzer': { input: [pick('f', '주파수 (Hz)', ['440', '660', '880']), check('snd', '소리 켜기')], every: 500, cols: ['command_hz'], tick(i) { return { line: i.f, vars: [['FREQUENCY', i.f + ' Hz'], ['한 번 떠는 시간', (1000 / i.f).toFixed(2) + ' ms']], tone: i.snd ? Number(i.f) : 0, ms: 100 }; }, tip: '440과 880을 번갈아 들어 보세요. 같은 "라"인데 무엇이 다른가요?' },
    '22_servo': { input: [pick('a', '각도 목록', ['30, 90, 150', '60, 90, 120']), range('w', 'delay (ms)', 100, 2000, 1000, '100', '2000', 100)], every: 100, cols: ['command_deg'], tick(i, s) { const now = performance.now(); if (now - (s.at ?? -1e9) < i.w) return { angle: s.a, vars: s.v }; s.at = now; s.n = ((s.n ?? -1) + 1) % 3; s.a = Number(i.a.split(', ')[s.n]); s.v = [['i', s.n], ['angle', s.a]]; return { line: `${s.a}`, angle: s.a, vars: s.v }; }, tip: '출력된 각도는 명령한 값입니다. 실제 각도를 알려면 무엇이 더 필요할까요?' },
    '23_rgb': { input: [range('r', '빨강', 0, 255, 255, '0', '255'), range('g', '초록', 0, 255, 80, '0', '255'), range('b', '파랑', 0, 255, 0, '0', '255')], every: 1000, now: true, cols: ['r', 'g', 'b'], tick(i) { return { line: `${i.r},${i.g},${i.b}`, vars: [['r', i.r], ['g', i.g], ['b', i.b]], rgb: [i.r, i.g, i.b] }; }, tip: '노란색을 만들려면 어떤 두 색을 섞어야 할까요?' },
    '24_ph': { input: [range('p', '용액의 실제 pH', 2, 12, 7, '산성', '염기성', 0.1), check('raw', '보정하지 않은 전극')], every: 1000, cols: ['ph'], tick(i) { const real = i.p + jit(0.03), v = i.raw ? 7 + (real - 7) * 0.88 + 0.35 : real; return { line: v.toFixed(2), vars: [['용액의 실제 pH', i.p.toFixed(1)], ['출력', v.toFixed(2)]] }; }, tip: '보정하지 않으면 pH 7과 pH 4에서 각각 얼마나 어긋나나요? 어긋난 정도가 다르므로 표준액이 두 개 필요합니다.' },
    '26_project': lamp(400, 600),
    '27_plant': { input: [range('w', '흙의 젖은 정도', 0, 100, 50, '바싹 마름', '흠뻑 젖음'), range('c', '확인이 필요한 기준', 10, 60, 30, '10', '60', 5), check('same', '두 기준값이 같음 (보정 실수)')], every: 1000, now: true, cols: ['raw', 'relative_index', 'needs_check'], tick(i) { if (i.same) return { line: 'ERROR', vars: [['WET_RAW - DRY_RAW', 0]], led: 0 }; const raw = adc(820 - i.w * 4.4, 3), r = clamp(100 * (raw - 800) / (400 - 800), 0, 100), n = r < i.c ? 1 : 0; return { line: `${raw},${r.toFixed(1)},${n}`, vars: [['raw', raw], ['relative', r.toFixed(1)], ['needsCheck', n ? 'true' : 'false']], led: n }; }, tip: 'LED가 켜지는 순간의 젖은 정도와 상대 지수가 같은 수인가요?' },
    '28_distance': { input: [range('d', '물건까지의 거리 (cm)', 2, 60, 35, '2', '60', 0.5), check('no', '반사가 없음'), check('snd', '소리 켜기')], every: 200, cols: ['distance_cm'], tick(i) { if (i.no) return { line: 'TIMEOUT', vars: [['us', 0], ['판단', '알 수 없음']], led: 0 }; const us = Math.max(1, Math.round(i.d * 2 / 0.0343 + jit(12))), cm = us * 0.0343 / 2, near = cm < 20; return { line: cm.toFixed(2), vars: [['us', us], ['cm', cm.toFixed(2)], ['판단', near ? '가까움, 소리 냄' : '멀리 있음']], tone: near && i.snd ? 880 : 0, ms: 80, bell: near }; }, tip: '20cm에 세워 두고 판단이 몇 번이나 바뀌는지 보세요. 26장의 방법으로 고칠 수 있을까요?' },
    '29_design': lamp(300, 700),
  };

  // ---- 화면
  let audio = null;
  const beep = (f, ms) => { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = 0.04; o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + ms / 1000); } catch (_) { /* 소리를 못 내는 브라우저 */ } };
  window.hasSim = (id) => id === '25_python' || Boolean(SIM[id]);
  window.mountSim = function (box, id) {
    if (id === '25_python') return parser(box);
    const m = SIM[id], v = {}, s = {}, hist = [], rec = [];
    let timer = null, recording = false, t0 = 0;
    m.input.forEach((c) => { v[c.k] = c.v; });
    const ctl = (c) => c.t === 'range' ? `<label class="rg"><span>${c.label}</span><output data-o="${c.k}">${c.v}</output><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"><small>${c.left}</small><small>${c.right}</small></label>`
      : c.t === 'check' ? `<label class="ck"><input type="checkbox" data-k="${c.k}"><span>${c.label}</span></label>`
        : c.t === 'pick' ? `<fieldset><legend>${c.label}</legend>${c.options.map((o, i) => `<label><input type="radio" name="${id}-${c.k}" data-k="${c.k}" value="${o}"${i ? '' : ' checked'}><span>${o}</span></label>`).join('')}</fieldset>`
          : `<button type="button" class="btn ${c.t}" data-k="${c.k}">${c.label}</button>`;
    box.innerHTML = `<div class="sim"><div class="sim-in">${m.input.map(ctl).join('')}<div class="show" aria-hidden="true"></div><p class="tip">${m.tip}</p></div>
      <div class="sim-out"><dl class="vars"></dl>${m.cols ? `<div class="mon"><b>시리얼 모니터</b><pre></pre></div><svg class="plot" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
      <div class="btns"><button type="button" class="btn small rec">기록 시작</button><button type="button" class="btn small csv" disabled>CSV 내려받기</button><span class="n" aria-live="polite"></span></div>` : ''}</div></div>`;
    const $ = (q) => box.querySelector(q), show = $('.show');
    function step() {
      const r = m.tick(v, s);
      if (r.vars) $('.vars').innerHTML = r.vars.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
      const parts = [];
      if (r.led !== undefined) parts.push(`<i class="led" style="--on:${r.led}"></i>`);
      if (r.rgb) parts.push(`<i class="led rgb" style="background:rgb(${r.rgb})"></i>`);
      if (r.angle !== undefined) parts.push(`<i class="servo"><i style="transform:rotate(${90 - r.angle}deg)"></i></i>`);
      if (r.dot) parts.push(`<i class="pad"><i style="left:${r.dot[0] / 10.23}%;top:${r.dot[1] / 10.23}%"></i></i>`);
      if (r.bell !== undefined) parts.push(`<i class="bell${r.bell ? ' on' : ''}">♪</i>`);
      if (m.line) parts.push(`<i class="floor"><i style="left:${v.x}%"></i></i>`);
      show.innerHTML = parts.join('');
      if (r.tone) beep(r.tone, r.ms);
      if (!r.line || !m.cols) return;
      hist.push(r.line); if (hist.length > 60) hist.shift();
      $('.mon pre').textContent = hist.slice(-7).join('\n');
      const y = hist.map((l) => parseFloat(l)), ok = y.filter(Number.isFinite), lo = Math.min(...ok), hi = Math.max(...ok), gap = Math.max(hi - lo, Math.abs(hi) * 0.05, 1);
      let pen = false;                       // 오류값에서는 선을 끊는다
      $('.plot path').setAttribute('d', y.map((n, i) => { if (!Number.isFinite(n)) { pen = false; return ''; } const c = `${pen ? 'L' : 'M'}${(i + 60 - y.length) * 5.08},${(62 - (n - (hi + lo - gap) / 2) / gap * 54).toFixed(1)}`; pen = true; return c; }).join(''));
      if (recording) { rec.push([((performance.now() - t0) / 1000).toFixed(2), r.line + ','.repeat(Math.max(0, m.cols.length - r.line.split(',').length))].join(',')); $('.n').textContent = `${rec.length}줄`; if (rec.length >= 2000) $('.rec').click(); }
    }
    box.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; v[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? Number(e.target.value) : e.target.value; const o = $(`[data-o="${k}"]`); if (o) o.textContent = e.target.value; if (m.now) step(); });
    box.querySelectorAll('.hold').forEach((b) => {
      const set = (on) => { v[b.dataset.k] = on; b.classList.toggle('down', on); b.setAttribute('aria-pressed', on); };
      b.addEventListener('pointerdown', (e) => { set(true); b.setPointerCapture(e.pointerId); });
      ['pointerup', 'pointercancel', 'blur'].forEach((n) => b.addEventListener(n, () => set(false)));
      b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true); } }); b.addEventListener('keyup', () => set(false));
    });
    box.querySelectorAll('.hit').forEach((b) => b.addEventListener('click', () => { v[b.dataset.k]++; }));
    if (m.cols) {
      $('.rec').addEventListener('click', () => { recording = !recording; if (recording) { rec.length = 0; t0 = performance.now(); $('.n').textContent = '0줄'; } $('.rec').textContent = recording ? '기록 멈추기' : '기록 시작'; $('.csv').disabled = recording || !rec.length; });
      $('.csv').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([['time_s', ...m.cols].join(',') + '\n' + rec.join('\n') + '\n'], { type: 'text/csv' })); a.download = `sim_${id}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
    }
    const run = (on) => { clearInterval(timer); timer = on ? setInterval(step, m.every) : null; };
    step();
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => run(e.isIntersecting)).observe(box); else run(true);
  };

  // 25장: 한 줄씩 검사하는 Python 의 parse_line 과 같은 순서
  function parser(box) {
    const esc = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    box.innerHTML = '<div class="sim"><div class="sim-in"><label class="rg"><span>보드가 보냈다고 할 줄들</span></label><textarea rows="8" spellcheck="false">512\n0\nERROR\nnan\n\n768\n24.0,45.0</textarea><p class="tip">줄을 고쳐 보세요. inf, 5 12, -3 은 어떻게 될까요?</p></div><div class="sim-out"><table class="chk"><thead><tr><th>받은 글자</th><th>판정</th></tr></thead><tbody></tbody></table><p class="sum" aria-live="polite"></p></div></div>';
    const area = box.querySelector('textarea');
    const go = () => {
      const good = [], rows = area.value.split('\n').slice(0, 40).map((l) => {
        const p = l.trim().split(',');
        let why = '';
        if (p.length !== 1) why = `열이 ${p.length}개라서 버림`;
        else if (/^[+-]?(nan|inf(inity)?)$/i.test(p[0].trim())) why = 'float은 되지만 유한한 수가 아니라 버림';
        else if (!/^[+-]?(\d[\d_]*\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(p[0].trim())) why = 'float으로 바꿀 수 없어 버림';
        else good.push(Number(p[0].replace(/_/g, '')));
        return `<tr class="${why ? 'no' : 'ok'}"><td><code>${esc(l) || '(빈 줄)'}</code></td><td>${why || '기록함'}</td></tr>`;
      });
      box.querySelector('tbody').innerHTML = rows.join('');
      box.querySelector('.sum').textContent = good.length ? `유효한 값 ${good.length}개, 평균 ${(good.reduce((a, b) => a + b) / good.length).toFixed(2)}` : '유효값 없음';
    };
    area.addEventListener('input', go); go();
  }
})();
