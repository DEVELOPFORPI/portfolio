(function () {
  // 마우스를 따라 움직이는 흰 빛(마우스가 있는 화면에서만)
  var light = document.querySelector('.light');
  if (light && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      light.style.setProperty('--x', e.clientX + 'px');
      light.style.setProperty('--y', e.clientY + 'px');
    }, { passive: true });
  }

  // 상세의 왼쪽 칸이 화면보다 길면(업데이트 기록이 길 때), 끝까지 보인 뒤에 붙도록
  var side = document.querySelector('.detail .intro');
  if (side && 'ResizeObserver' in window) {
    var fit = function () {
      side.style.setProperty('--stick', Math.min(0, window.innerHeight - side.offsetHeight) + 'px');
    };
    new ResizeObserver(fit).observe(side);
    window.addEventListener('resize', fit);
    fit();
  }

  // 왼쪽 메뉴(About·Experience·Projects): 지금 보고 있는 칸에 선을 길게
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  }).filter(Boolean);
  if (!sections.length) return;

  function setActive(section) {
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + section.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // 스크롤 위치로 고르기: 맨 위면 첫 칸, 맨 아래면 마지막 칸, 그 밖엔 화면 위쪽 35% 선을 지난 마지막 칸
  function pick() {
    var doc = document.documentElement;
    if (window.scrollY < 8) return sections[0];
    if (doc.scrollHeight > window.innerHeight + 2 && window.innerHeight + window.scrollY >= doc.scrollHeight - 2) return sections[sections.length - 1];
    var mark = window.innerHeight * 0.35;
    var active = sections[0];
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= mark) active = s;
    });
    return active;
  }

  // 메뉴를 눌러 움직이는 동안에는 누른 칸을 그대로 표시(페이지가 짧아 끝까지 못 가도)
  var moving = false;
  var release = null;
  function stopMoving() { moving = false; }
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      setActive(target);
      moving = true;
      clearTimeout(release);
      release = setTimeout(stopMoving, 1200);
    });
  });
  window.addEventListener('scrollend', function () {
    if (!moving) return;
    clearTimeout(release);
    release = setTimeout(stopMoving, 60);
  });

  var waiting = false;
  function update() {
    if (moving) return;
    setActive(pick());
  }
  window.addEventListener('scroll', function () {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
