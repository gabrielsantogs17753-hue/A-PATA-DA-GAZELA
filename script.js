/* ═══════════════════════════════════════════════════════════
   A PATA DA GAZELA — José de Alencar
   script.js — Lógica Principal
   ═══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════
   SISTEMA DE LOGIN
══════════════════════════════════════════ */

let generatedPassword = null;

// Gera senha de 6 dígitos
function generatePassword() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Exibe os dígitos com animação escalonada
function renderDigits(password) {
  const container = document.getElementById('password-digits');
  container.innerHTML = '';
  password.split('').forEach((digit, i) => {
    const el = document.createElement('div');
    el.className = 'password-digit';
    el.textContent = digit;
    el.style.animationDelay = `${i * 0.08}s`;
    container.appendChild(el);
  });
}

// Clique em "Gerar Minha Senha"
document.getElementById('btn-generate').addEventListener('click', function () {
  generatedPassword = generatePassword();
  renderDigits(generatedPassword);

  document.getElementById('password-display').classList.add('show');
  document.getElementById('login-input-area').classList.add('show');

  // Muda texto do botão
  this.querySelector('span').textContent = '↻ Gerar Nova Senha';

  // Limpa os inputs de código
  document.querySelectorAll('.code-input').forEach(inp => {
    inp.value = '';
    inp.classList.remove('error');
  });
  document.getElementById('login-error').classList.remove('show');

  // Foca no primeiro input
  setTimeout(() => {
    document.querySelectorAll('.code-input')[0].focus();
  }, 300);
});

// Navegação entre inputs de código
const codeInputs = document.querySelectorAll('.code-input');

codeInputs.forEach((input, index) => {
  input.addEventListener('input', function () {
    const val = this.value.replace(/\D/g, '');
    this.value = val.slice(-1); // só 1 dígito

    if (val && index < codeInputs.length - 1) {
      codeInputs[index + 1].focus();
    }

    // Se todos preenchidos, tenta validar automaticamente
    const allFilled = [...codeInputs].every(i => i.value.length === 1);
    if (allFilled) {
      setTimeout(validateLogin, 300);
    }
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace' && !this.value && index > 0) {
      codeInputs[index - 1].focus();
    }
  });

  // Aceita colar senha completa
  input.addEventListener('paste', function (e) {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
    if (pasted.length === 6) {
      codeInputs.forEach((inp, i) => {
        inp.value = pasted[i] || '';
      });
      setTimeout(validateLogin, 300);
    }
  });
});

// Validação da senha
function validateLogin() {
  const entered = [...codeInputs].map(i => i.value).join('');
  const errorEl = document.getElementById('login-error');

  if (!generatedPassword) {
    errorEl.textContent = 'Gere uma senha primeiro.';
    errorEl.classList.add('show');
    return;
  }

  if (entered === generatedPassword) {
    // SUCESSO
    document.getElementById('login-screen').classList.add('hidden');
    setTimeout(() => {
      document.getElementById('login-screen').style.display = 'none';
    }, 900);
  } else {
    // ERRO
    codeInputs.forEach(inp => {
      inp.classList.add('error');
      setTimeout(() => inp.classList.remove('error'), 600);
    });
    errorEl.textContent = 'Senha incorreta. Tente novamente.';
    errorEl.classList.add('show');

    setTimeout(() => {
      codeInputs.forEach(inp => inp.value = '');
      codeInputs[0].focus();
    }, 700);
  }
}

document.getElementById('btn-enter').addEventListener('click', validateLogin);

/* ══════════════════════════════════════════
   NAVEGAÇÃO ENTRE SEÇÕES
══════════════════════════════════════════ */

const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.section;

    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    sections.forEach(s => {
      s.classList.remove('active');
      if (s.id === 'sec-' + target) {
        s.classList.add('active');
        window.scrollTo({
          top: document.querySelector('nav').offsetTop - 10,
          behavior: 'smooth'
        });
        animateCards(s);
      }
    });

    if (target === 'autor') {
      setTimeout(triggerTimeline, 200);
    }
  });
});

// Botões hero que saltam direto para seção
document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', () => {
    const target = el.dataset.nav;
    const btn = document.querySelector(`.nav-btn[data-section="${target}"]`);
    if (btn) btn.click();
  });
});

/* ══════════════════════════════════════════
   BOTÕES GEOMÉTRICOS DE CONTEÚDO
══════════════════════════════════════════ */

document.querySelectorAll('.geo-content-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const panelId = this.dataset.panel;
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const isOpen = panel.classList.contains('open');

    // Fecha todos os painéis do mesmo grid
    const grid = this.closest('.geo-cards-grid');
    grid.querySelectorAll('.geo-content-panel').forEach(p => p.classList.remove('open'));
    grid.querySelectorAll('.geo-content-btn').forEach(b => b.classList.remove('selected'));

    if (!isOpen) {
      panel.classList.add('open');
      this.classList.add('selected');
    }
  });
});

/* ══════════════════════════════════════════
   ACORDEÃO DE CAPÍTULOS
══════════════════════════════════════════ */

document.querySelectorAll('.chapter-item').forEach(item => {
  item.addEventListener('click', () => {
    const desc = item.querySelector('.chapter-desc');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.chapter-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.chapter-desc').classList.remove('open');
    });

    if (!isOpen) {
      item.classList.add('open');
      desc.classList.add('open');
    }
  });
});

/* ══════════════════════════════════════════
   TIMELINE ANIMADA
══════════════════════════════════════════ */

function triggerTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  items.forEach((item, i) => {
    setTimeout(() => {
      item.classList.add('visible');
    }, i * 150);
  });
}

const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) triggerTimeline();
  });
}, { threshold: 0.2 });

const tl = document.getElementById('timeline-autor');
if (tl) timelineObserver.observe(tl);

/* ══════════════════════════════════════════
   ANIMAÇÃO DE ENTRADA DOS CARDS
══════════════════════════════════════════ */

function animateCards(section) {
  const cards = section.querySelectorAll(
    '.card, .character-card, .theme-item, .info-pill, .chapter-item, .glossary-term, .mini-quote, .geo-content-btn'
  );
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'none';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 70 + 80);
  });
}

// Anima a seção inicial
window.addEventListener('load', () => {
  const active = document.querySelector('.section.active');
  if (active) animateCards(active);
});

/* ══════════════════════════════════════════
   SCROLL TO TOP
══════════════════════════════════════════ */

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════════
   HERO SCROLL HINT
══════════════════════════════════════════ */

document.querySelector('.hero-scroll')?.addEventListener('click', () => {
  document.querySelector('nav').scrollIntoView({ behavior: 'smooth' });
});