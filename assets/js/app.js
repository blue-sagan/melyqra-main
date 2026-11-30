/* =========================================================================
   MELYQRATECH — interactions, motion, network visual, form
   ========================================================================= */
'use strict';

(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---- copyright year ---- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Nairobi clock in the header ---- */
  (function () {
    var el = $('#clock');
    if (!el) return;
    var fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit',
      second: '2-digit', hour12: false
    });
    function tick() { el.textContent = 'NBO ' + fmt.format(new Date()) + ' EAT'; }
    tick();
    window.setInterval(tick, 1000);
  })();

  /* ---- scroll progress line ---- */
  (function () {
    var bar = $('#progress');
    if (!bar) return;
    var raf = null;
    function upd() {
      raf = null;
      var d = document.documentElement;
      var max = d.scrollHeight - d.clientHeight;
      bar.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + '%';
    }
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = window.requestAnimationFrame(upd);
    }, { passive: true });
    upd();
  })();

  /* ---- header: solid background once scrolled ---- */
  (function () {
    var head = $('.site-head');
    if (!head) return;
    var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();

  /* ---- mobile navigation ---- */
  (function () {
    var toggle = $('#navToggle');
    var nav = $('.nav');
    if (!toggle || !nav) return;
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });
    $$('a', nav).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  })();

  /* ---- reveal on scroll ---- */
  (function () {
    var els = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ---- animated statistics ---- */
  (function () {
    var els = $$('.count');
    var set = function (el, v) { el.textContent = String(v).padStart(2, '0'); };
    var run = function (el) {
      var to = +el.dataset.to;
      if (reduceMotion) { set(el, to); return; }
      var t0 = performance.now(), dur = 1100;
      (function f(t) {
        var p = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        set(el, Math.round(to * eased));
        if (p < 1) window.requestAnimationFrame(f);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (e) { set(e, 0); io.observe(e); });
  })();

  /* ---- active navigation state ---- */
  (function () {
    var links = $$('.nav-links a');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (l) {
      var id = l.getAttribute('href');
      if (id && id.charAt(0) === '#') {
        var sec = document.getElementById(id.slice(1));
        if (sec) map[id.slice(1)] = l;
      }
    });
    var sections = Object.keys(map).map(function (id) { return document.getElementById(id); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove('active'); });
          var link = map[en.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  })();

  /* ---- hero network visual (canvas) ---- */
  (function () {
    var canvas = $('#network');
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var nodes = [];
    var raf = null;
    var w = 0, h = 0;

    var COLORS = ['59,130,246', '34,211,238', '124,92,255', '91,149,255'];

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(46, Math.max(18, (w * h) / 14000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.26,
          vy: (Math.random() - 0.5) * 0.26,
          r: Math.random() * 1.8 + 1,
          c: COLORS[i % COLORS.length]
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var maxDist = 140;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x, dy = n.y - m.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var a = (1 - dist / maxDist) * 0.32;
            ctx.strokeStyle = 'rgba(91,149,255,' + a + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(' + n.c + ',0.9)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = window.requestAnimationFrame(draw);
    }

    var onResize = window.debounce ? null : null;
    resize();
    draw();
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (raf) window.cancelAnimationFrame(raf);
        resize();
        draw();
      }, 180);
    });
  })();

  /* ---- contact form ---- */
  (function () {
    var form = $('#contact-form');
    if (!form) return;
    var success = $('#formSuccess');

    var validators = {
      name: function (v) { return v.trim().length >= 2; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      interest: function (v) { return v.trim().length > 0; },
      message: function (v) { return v.trim().length >= 10; }
    };

    function validateField(field) {
      var input = field.querySelector('input, textarea, select');
      if (!input || !validators[input.name]) return true;
      var ok = validators[input.name](input.value);
      field.classList.toggle('invalid', !ok);
      return ok;
    }

    $$('input, textarea, select', form).forEach(function (input) {
      var field = input.closest('.field');
      if (!field) return;
      input.addEventListener('blur', function () { validateField(field); });
      input.addEventListener('input', function () {
        if (field.classList.contains('invalid')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = $$('.field', form);
      var allOk = fields.map(validateField).every(function (ok) { return ok; });
      if (!allOk) {
        var firstBad = $('.field.invalid', form);
        if (firstBad) {
          var inp = firstBad.querySelector('input, textarea, select');
          if (inp) inp.focus();
        }
        return;
      }

      var name = (form.querySelector('[name="name"]') || {}).value || 'there';
      var email = (form.querySelector('[name="email"]') || {}).value || '';
      var interest = (form.querySelector('[name="interest"]') || {}).value || '';
      var message = (form.querySelector('[name="message"]') || {}).value || '';
      var whatsappLink = $('#whatsappBriefLink');
      if (whatsappLink) {
        var brief = [
          'Hello MelyqraTech, I would like to discuss a project.',
          'Name: ' + name,
          'Email: ' + email,
          'Service: ' + interest,
          'Project brief: ' + message
        ].join('\n');
        whatsappLink.href = 'https://wa.me/254747325843?text=' + encodeURIComponent(brief);
      }

      form.style.display = 'none';
      if (success) {
        success.classList.add('show');
        success.querySelector('.ok-name').textContent = name.split(' ')[0];
        var interestEl = success.querySelector('.ok-interest');
        if (interestEl) interestEl.textContent = interest;
        var msgEl = success.querySelector('.ok-message');
        if (msgEl) msgEl.textContent = message;
      }
    });
  })();

  /* ---- service worker: offline app shell ---- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {
        /* unsupported context (e.g. file://) — the page still works */
      });
    });
  }
})();
