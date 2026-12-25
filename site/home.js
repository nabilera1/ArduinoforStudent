/* 첫 화면: 손잡이로 LED 를 켜는 회로와 장 목록 */
(function () {
  const $ = (s) => document.querySelector(s), knob = $('#knob');
  function draw() {
    const raw = Number(knob.value), pwm = Math.trunc(raw * 255 / 1023), on = pwm / 255;
    $('#dial').setAttribute('transform', `rotate(${-135 + raw / 1023 * 270} 92 236)`);
    $('#glow').setAttribute('opacity', on.toFixed(2)); $('#bulb').setAttribute('fill', `color-mix(in srgb, #FF6A00 ${Math.round(25 + on * 75)}%, #fff)`);
    $('#v-raw').textContent = raw; $('#v-pwm').textContent = pwm; $('#v-pct').textContent = Math.round(on * 100) + '%';
  }
  knob.addEventListener('input', draw); draw();
  $('#groups').innerHTML = GROUPS.map(([name, desc, ids]) => `<section class="group"><header><h3>${name}</h3><p>${desc}</p></header><ul>${ids.map((i) => { const c = CHAPTERS.find((x) => x[2] === i); return `<li><a href="site/read.html?p=pages/${i}.md"><b>${c[0]}</b><span>${c[1]}<small>${c[3]}</small></span></a></li>`; }).join('')}</ul></section>`).join('');
})();
