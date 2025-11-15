document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      var targetId = href.slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        var rect = target.getBoundingClientRect();
        var offset = window.scrollY + rect.top - 12;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  function typeWrite(el, text, speed) {
    if (typeof speed === 'undefined') speed = 40;
    return new Promise(function (resolve) {
      el.textContent = '';
      var i = 0;
      var typer = setInterval(function () {
        el.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
          clearInterval(typer);
          resolve();
        }
      }, speed);
    });
  }

  (function () {
    var olaEl = document.querySelector('.ola');
    var nameEl = document.querySelector('h1');
    var descEl = document.querySelector('.descricao');
    var descSpeed = 35, olaSpeed = 45, nameSpeed = 65;
    if (olaEl) {
      var t = olaEl.textContent.trim();
      olaEl.textContent = '';
      typeWrite(olaEl, t, olaSpeed).catch(function () { });
    }
    if (nameEl) {
      var t2 = nameEl.textContent.trim();
      nameEl.textContent = '';
      typeWrite(nameEl, t2, nameSpeed).catch(function () { });
    }
    if (descEl) {
      var t3 = descEl.textContent.trim();
      descEl.textContent = '';
      typeWrite(descEl, t3, descSpeed).catch(function () { });
    }
  })();

  var header = document.querySelector('header');
  var originalPadding = header ? getComputedStyle(header).padding : '';
  window.addEventListener('scroll', function () {
    if (!header) return;
    if (window.scrollY > 20) {
      header.style.padding = '0.4rem 0';
      header.style.boxShadow = '0 6px 18px rgba(0,0,0,0.45)';
      header.style.transition = 'padding 200ms ease, box-shadow 200ms ease';
    } else {
      header.style.padding = originalPadding;
      header.style.boxShadow = '';
    }
  });

  // --- tema claro / escuro ---
  (function themeInit() {
    var KEY = 'site_theme';
    var btn = document.getElementById('themeToggle');
    function applyTheme(name) {
      if (name === 'light') {
        document.body.classList.add('lightmode');
        document.body.classList.remove('darkmode');
        if (btn) { btn.textContent = 'Modo claro'; btn.setAttribute('aria-pressed','true'); }
      } else {
        document.body.classList.remove('lightmode');
        document.body.classList.add('darkmode');
        if (btn) { btn.textContent = 'Modo escuro'; btn.setAttribute('aria-pressed','false'); }
      }
      try { localStorage.setItem(KEY, name); } catch (e) {}
    }

    // inicializa: preferência salva -> usar; caso contrário, usar light por padrão
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) {}
    applyTheme(stored === 'dark' ? 'dark' : 'light');

    // toggle via botão
    if (btn) {
      btn.addEventListener('click', function () {
        var isLight = document.body.classList.contains('lightmode');
        applyTheme(isLight ? 'dark' : 'light');
      });
    }

    // atalho de teclado 't' também alterna
    document.addEventListener('keydown', function (e) {
      if (e.key && e.key.toLowerCase() === 't') {
        var isLight = document.body.classList.contains('lightmode');
        applyTheme(isLight ? 'dark' : 'light');
      }
    });
  })();

  var cvBtn = document.querySelector('.curriculo-btn');
  if (cvBtn) {
    cvBtn.addEventListener('click', function (e) {
      var href = cvBtn.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        var tip = document.createElement('div');
        tip.textContent = 'Adicione o arquivo do currículo (curriculo.pdf) na pasta do projeto e atualize o href do botão.';
        Object.assign(tip.style, { position: 'fixed', right: '1rem', bottom: '1rem', background: '#222', color: '#fff', padding: '0.6rem 0.9rem', borderRadius: '0.5rem', zIndex: 9999 });
        document.body.appendChild(tip);
        setTimeout(function () { tip.remove(); }, 4500);
      }
    });
  }

  var navInner = document.querySelector('.nav-inner');
  var menuToggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('main-menu');

  if (menuToggle && navInner && menu) {
    function setMenuOpen(open) {
      navInner.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(!!open));
      if (open && window.innerWidth <= 900) document.body.classList.add('no-scroll'); else document.body.classList.remove('no-scroll');
    }

    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var opened = navInner.classList.contains('menu-open');
      setMenuOpen(!opened);
    });

    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenuOpen(false); }); });

    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenuOpen(false); });

    document.addEventListener('click', function (e) {
      if (!navInner.classList.contains('menu-open')) return;
      if (!navInner.contains(e.target)) setMenuOpen(false);
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 900) setMenuOpen(false);
      }, 120);
    });
  }

  var navLinks = document.querySelectorAll('.menu a[href^="#"]');
  var sections = Array.prototype.map.call(navLinks, function (a) {
    var id = a.getAttribute('href').slice(1);
    return document.getElementById(id);
  }).filter(Boolean);

  if (sections.length) {
    function clearActive() {
      document.querySelectorAll('.menu a, .menu li').forEach(function (el) {
        el.classList.remove('active');
        el.removeAttribute('aria-current');
      });
    }

    function setActiveLink(link) {
      clearActive();
      if (!link) return;
      link.classList.add('active');
      if (link.parentElement) link.parentElement.classList.add('active');
      link.setAttribute('aria-current', 'true');
    }

    var ignoreObserver = false;
    function temporarilyIgnoreObserver(ms) {
      ignoreObserver = true;
      clearTimeout(temporarilyIgnoreObserver._t);
      temporarilyIgnoreObserver._t = setTimeout(function () { ignoreObserver = false; }, ms || 800);
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setActiveLink(link);
        temporarilyIgnoreObserver(900);
      });
    });

    var observer = new IntersectionObserver(function (entries) {
      if (ignoreObserver) return;
      var visible = entries.filter(function (e) { return e.isIntersecting; });
      if (visible.length === 0) {
        clearActive();
        return;
      }
      visible.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      var id = visible[0].target.id;
      var link = document.querySelector('.menu a[href="#' + id + '"]');
      setActiveLink(link);
    }, { root: null, rootMargin: '-40% 0px -40% 0px', threshold: [0.25, 0.5, 0.75] });

    sections.forEach(function (s) { observer.observe(s); });

    document.addEventListener('click', function () {
      if (ignoreObserver) {
        ignoreObserver = false;
        clearTimeout(temporarilyIgnoreObserver._t);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) {
        ignoreObserver = false;
        clearTimeout(temporarilyIgnoreObserver._t);
      }
    });
  }

  (function () {
    var bars = document.querySelectorAll('.skill-bar > div[data-width]');
    if (!bars || !bars.length) return;
    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.width = el.getAttribute('data-width');
          o.unobserve(el);
        }
      });
    }, { threshold: 0.35 });
    bars.forEach(function (b) { obs.observe(b); });
  })();

  // --- contato: máscara e envio para localStorage ---
  function mascaraTelefone(el) {
    if (!el) return;
    var v = el.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0,11);
    // formata (99)99999-9999 ou (99)9999-9999 conforme comprimento
    if (v.length <= 10) {
      v = v.replace(/^(\d{0,2})(\d{0,4})(\d{0,4}).*/, function(m,a,b,c){ return (a? '('+a+')' : '') + (b? b : '') + (c? '-' + c : ''); });
    } else {
      v = v.replace(/^(\d{0,2})(\d{0,5})(\d{0,4}).*/, function(m,a,b,c){ return (a? '('+a+')' : '') + (b? b : '') + (c? '-' + c : ''); });
    }
    el.value = v;
  }

  var telEl = document.getElementById('contato-telefone');
  if (telEl) {
    telEl.addEventListener('input', function () { mascaraTelefone(telEl); });
    telEl.addEventListener('blur', function () { mascaraTelefone(telEl); });
  }

  var contatoForm = document.getElementById('contatoForm');
  var statusEl = document.getElementById('contato-status');
  var limparBtn = document.getElementById('contatoLimpar');

  if (limparBtn) {
    limparBtn.addEventListener('click', function () {
      if (!contatoForm) return;
      contatoForm.reset();
      if (statusEl) statusEl.textContent = '';
    });
  }

  if (contatoForm) {
    contatoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('contato-nome').value.trim();
      var telefone = document.getElementById('contato-telefone').value.trim();
      var email = document.getElementById('contato-email').value.trim();
      var mensagem = document.getElementById('contato-mensagem').value.trim();

      if (!nome || !telefone || !email || !mensagem) {
        if (statusEl) statusEl.textContent = 'Preencha todos os campos obrigatórios.';
        return;
      }

      // simples validação de email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (statusEl) statusEl.textContent = 'E‑mail inválido.';
        return;
      }

      var contato = { nome: nome, telefone: telefone, email: email, mensagem: mensagem, criadoEm: new Date().toISOString() };
      var key = 'contatos';
      var arr = JSON.parse(localStorage.getItem(key) || '[]');
      arr.push(contato);
      localStorage.setItem(key, JSON.stringify(arr));

      contatoForm.reset();
      if (statusEl) {
        statusEl.textContent = 'Mensagem enviada (salva localmente).';
        setTimeout(function () { statusEl.textContent = ''; }, 4200);
      }

      // abre modal de confirmação
      abrirConfirm();
    });
  }

  // --- modal de confirmação ---
  function abrirConfirm() {
    var m = document.getElementById('confirmModal');
    if (!m) return;
    if (typeof m.showModal === 'function') m.showModal(); else m.style.display = 'block';
  }
  function fecharConfirm() {
    var m = document.getElementById('confirmModal');
    if (!m) return;
    if (typeof m.close === 'function') m.close(); else m.style.display = 'none';
  }

  // botões do modal
  var btnClose = document.getElementById('confirmClose');
  var btnOk = document.getElementById('confirmOk');
  if (btnClose) btnClose.addEventListener('click', fecharConfirm);
  if (btnOk) btnOk.addEventListener('click', fecharConfirm);

  // fecha ao clicar no backdrop e com Esc
  document.addEventListener('click', function (e) {
    var m = document.getElementById('confirmModal');
    if (!m || !m.open) return;
    if (e.target === m) fecharConfirm();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var m = document.getElementById('confirmModal');
      if (m && m.open) fecharConfirm();
    }
  });

  // expõe caso queira chamar externamente
  window.abrirConfirm = abrirConfirm;
  window.fecharConfirm = fecharConfirm;

  // --- interações perceptíveis: mouse-parallax (hero) + reveal on scroll ---
  (function initMouseParallax() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var container = document.querySelector('.intro');
    var foto = document.querySelector('.foto');
    var text = document.querySelector('.text');
    if (!container || !foto) return;
    var raf = false;
    container.addEventListener('mousemove', function (e) {
      if (raf) return;
      raf = true;
      window.requestAnimationFrame(function () {
        var r = container.getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width) - 0.5; // -0.5 .. 0.5
        var py = ((e.clientY - r.top) / r.height) - 0.5;
        var tx = Math.round(px * 14); // deslocamento X para a imagem
        var ty = Math.round(py * 10); // deslocamento Y para a imagem
        var rot = (px * 3).toFixed(2); // rotação leve
        foto.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) rotate(' + rot + 'deg)';
        if (text) text.style.transform = 'translate3d(' + (-tx * 0.45) + 'px,' + (-ty * 0.45) + 'px,0)';
        raf = false;
      });
    }, { passive: true });
    container.addEventListener('mouseleave', function () {
      foto.style.transform = '';
      if (text) text.style.transform = '';
    });
  })();

  (function initScrollReveal() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var targets = document.querySelectorAll('.project-card, .skill, .about-card, .contact-inner .form-row');
    if (!targets.length) return;
    targets.forEach(function (t) { t.classList.add('reveal-hidden'); });
    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          o.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    targets.forEach(function (t) { obs.observe(t); });
  })();
});