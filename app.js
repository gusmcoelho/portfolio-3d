(() => {
  'use strict';

  // ==================== PROFILE & PORTFOLIO DATA ====================
  const TOTAL_DURATION = 43.75;

  const ACTS = [
    { id: 1, start: 0.0, end: 10.0, label: '01 · IDENTIDADE' },
    { id: 2, start: 10.0, end: 20.1, label: '02 · FORMAÇÃO & BASE' },
    { id: 3, start: 20.1, end: 31.0, label: '03 · STACK & IA' },
    { id: 4, start: 31.0, end: 39.2, label: '04 · PROJETOS REAIS' },
    { id: 5, start: 39.2, end: 43.75, label: '05 · PORTFÓLIO INTERATIVO' }
  ];

  const PROJECTS = [
    {
      id: 'GusmoERP',
      name: 'GusmoERP',
      tech: 'Java',
      color: '#f59e0b',
      badge: 'SISTEMA EMPRESARIAL',
      short: 'Clientes, produtos, estoque, vendas, compras e financeiro.',
      desc: 'Sistema de gestão empresarial completo desenvolvido em Java para controle integrado de clientes, catálogo, estoque, vendas, compras e módulo financeiro.',
      url: 'https://github.com/gusmcoelho/GusmoERP'
    },
    {
      id: 'quantocusta',
      name: 'quantocusta',
      tech: 'TypeScript',
      color: '#22d3ee',
      badge: 'CLOUD & WORKER',
      short: 'Comparador global Steam & assinaturas de IA via Cloudflare.',
      desc: 'Aplicação estática + proxy serverless via Cloudflare Worker que compara preços regionais de jogos na Steam e assinaturas de IA (Claude, ChatGPT, Gemini).',
      url: 'https://github.com/gusmcoelho/quantocusta'
    },
    {
      id: 'DashboardBI',
      name: 'DashboardBI',
      tech: 'JavaScript',
      color: '#34d399',
      badge: 'EMPRESA JÚNIOR FATEC',
      short: 'Visualização de indicadores e métricas gerenciais.',
      desc: 'Painel analítico de Business Intelligence desenvolvido para a Empresa Júnior da FATEC-SP, transformando dados operacionais em gráficos claros de decisão.',
      url: 'https://github.com/gusmcoelho/DashboardBI'
    },
    {
      id: 'validadados-br',
      name: 'validadados-br',
      tech: 'TypeScript',
      color: '#a78bfa',
      badge: 'ZERO DEPENDENCIES',
      short: 'Biblioteca para validação de CPF, CNPJ e chaves PIX.',
      desc: 'Biblioteca TypeScript leve e sem dependências externas para validação algorítmica e formatação padronizada de documentos brasileiros (CPF, CNPJ e PIX).',
      url: 'https://github.com/gusmcoelho/validadados-br'
    },
    {
      id: 'gustavo-ia',
      name: 'gustavo-ia',
      tech: 'Web & IA',
      color: '#38bdf8',
      badge: 'CHATBOT GRATUITO',
      short: 'Chatbot web 100% gratuito sem APIs pagas ou modelos locais.',
      desc: 'Interface web conversacional inteligente projetada para rodar sem custo de APIs pagas ou processamento pesado local.',
      url: 'https://github.com/gusmcoelho/gustavo-ia'
    },
    {
      id: 'telegram-metadata-remover',
      name: 'telegram-metadata-remover',
      tech: 'Python · Bot',
      color: '#fb7185',
      badge: 'AUTOMAÇÃO TELEGRAM',
      short: 'Bot lossless para remoção de metadados C2PA e EXIF.',
      desc: 'Bot de automação no Telegram que remove metadados EXIF, prompts embutidos e assinaturas C2PA mantendo a qualidade original da mídia.',
      url: 'https://github.com/gusmcoelho/telegram-metadata-remover'
    }
  ];

  const MILESTONES = [
    { title: 'FATEC-SP', sub: 'Gestão da TI · 5º/6º Sem.', tag: '2024 – PRESENTE', color: '#f59e0b' },
    { title: 'LEAN SIX SIGMA', sub: 'Certificação White Belt', tag: 'MELHORIA CONTÍNUA', color: '#22d3ee' },
    { title: 'LGPD COMPLIANCE', sub: 'Fundação Bradesco', tag: 'SEGURANÇA DE DADOS', color: '#34d399' },
    { title: 'BASE & IDIOMAS', sub: 'Alura · CENAIC · Inglês Avançado', tag: 'ASSIS, SÃO PAULO', color: '#a78bfa' }
  ];

  const TECH_NODES = [
    { label: 'JAVA', sub: 'OOP & ERP', color: '#f59e0b' },
    { label: 'PYTHON', sub: 'Bots & Scripts', color: '#38bdf8' },
    { label: 'JS / TS', sub: 'Web & Workers', color: '#facc15' },
    { label: 'HTML5 & CSS3', sub: 'UI Responsiva', color: '#fb7185' },
    { label: 'IA & PROMPTS', sub: 'Vibe Coding', color: '#34d399' }
  ];

  // ==================== DOM ELEMENTS ====================
  const stage = document.getElementById('stage');
  const canvas = document.getElementById('scene-canvas');
  const audioEl = document.getElementById('narration-audio');
  const startOverlay = document.getElementById('start-overlay');
  const startBtn = document.getElementById('start-btn');
  const startExploreBtn = document.getElementById('start-explore-btn');
  const actPill = document.getElementById('act-pill');
  const subWrap = document.getElementById('subtitle-wrap');
  const orbitHint = document.getElementById('orbit-hint');
  const playerHud = document.getElementById('player-hud');
  const playBtn = document.getElementById('play-btn');
  const progressWrap = document.getElementById('progress-wrap');
  const progressFill = document.getElementById('progress-fill');
  const timeLabel = document.getElementById('time-label');
  const portfolioDock = document.getElementById('portfolio-dock');
  const replayDockBtn = document.getElementById('replay-dock-btn');
  const skipBtn = document.getElementById('skip-btn');
  const ambientBtn = document.getElementById('ambient-btn');
  const detailDrawer = document.getElementById('detail-drawer');
  const drawerEyebrow = document.getElementById('drawer-eyebrow');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const drawerClose = document.getElementById('drawer-close');
  const toastEl = document.getElementById('toast');
  const viewBtns = Array.from(document.querySelectorAll('.view-btn'));
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn[data-panel]'));

  // ==================== MATH HELPERS ====================
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutBack = (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    t = clamp(t, 0, 1);
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ==================== WEBAUDIO AMBIENT & CHIMES ====================
  let audioCtx = null;
  let masterGain = null;
  let isMuted = false;

  function initWebAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.045;
      masterGain.connect(audioCtx.destination);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.connect(masterGain);

      [65.41, 98.0, 146.83].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        const g = audioCtx.createGain();
        g.gain.value = idx === 0 ? 0.55 : 0.22;
        osc.connect(g);
        g.connect(filter);
        osc.start();
      });
    } catch (_) {
      audioCtx = null;
    }
  }

  function playChime(freq = 587.33) {
    if (!audioCtx || isMuted) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.25);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.055, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    } catch (_) {}
  }

  function setMuted(muted) {
    isMuted = muted;
    audioEl.muted = muted;
    ambientBtn.textContent = muted ? 'Mudo' : 'Som';
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.045, audioCtx.currentTime, 0.08);
    }
  }

  ambientBtn.addEventListener('click', () => {
    initWebAudio();
    setMuted(!isMuted);
  });

  // ==================== KARAOKE SUBTITLES ====================
  let PHRASES = [];
  let activePhraseIdx = -1;

  function buildPhrases(data) {
    const words = (data && data.words) || [];
    const out = [];
    for (let i = 0; i < words.length;) {
      const chunk = [];
      while (i < words.length && chunk.length < 4) {
        chunk.push(words[i]);
        const w = words[i].word;
        i++;
        if (
          w.endsWith('.') ||
          w.endsWith('?') ||
          w.endsWith('!') ||
          w.endsWith(',') ||
          w.endsWith(':') ||
          (i < words.length && words[i].start - chunk[chunk.length - 1].end > 0.28)
        ) {
          break;
        }
      }
      out.push({
        start: chunk[0].start,
        end: chunk[chunk.length - 1].end + 0.34,
        words: chunk
      });
    }
    PHRASES = out;
  }

  if (window.PORTFOLIO_AUDIO_DATA) {
    buildPhrases(window.PORTFOLIO_AUDIO_DATA);
  }
  fetch('assets/words.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && data.words) buildPhrases(data);
    })
    .catch(() => {});

  function updateSubtitles(t, isInteractive) {
    if (isInteractive || !PHRASES.length || startOverlay.classList.contains('dismissed') === false) {
      if (activePhraseIdx !== -1) {
        activePhraseIdx = -1;
        subWrap.innerHTML = '';
      }
      return;
    }

    let idx = -1;
    for (let i = 0; i < PHRASES.length; i++) {
      if (t >= PHRASES[i].start - 0.08 && t <= PHRASES[i].end) {
        idx = i;
        break;
      }
    }

    if (idx !== activePhraseIdx) {
      activePhraseIdx = idx;
      if (idx === -1) {
        subWrap.innerHTML = '';
      } else {
        const spans = PHRASES[idx].words
          .map((w, k) => `<span class="sub-word" data-k="${k}">${w.word}</span>`)
          .join(' ');
        subWrap.innerHTML = `<div class="subtitle-pill">${spans}</div>`;
      }
    }

    if (idx !== -1) {
      const spans = subWrap.querySelectorAll('.sub-word');
      PHRASES[idx].words.forEach((w, k) => {
        const el = spans[k];
        if (!el) return;
        if (t >= w.start && t <= w.end + 0.09) {
          el.classList.add('active');
          el.classList.remove('spoken');
        } else if (t > w.end + 0.09) {
          el.classList.remove('active');
          el.classList.add('spoken');
        } else {
          el.classList.remove('active', 'spoken');
        }
      });
    }
  }

  // ==================== THREE.JS SCENE SETUP ====================
  if (typeof THREE === 'undefined') {
    showToast('Erro ao carregar Three.js');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    showToast('WebGL indisponível neste dispositivo');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040711);
  scene.fog = new THREE.FogExp2(0x040711, 0.036);

  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 100);
  camera.position.set(0, 2.3, 7.6);

  // ==================== LIGHTING ====================
  const hemiLight = new THREE.HemisphereLight(0x52c7ff, 0x0b1020, 0.8);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff0d4, 1.35);
  keyLight.position.set(4.5, 8.5, 6.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -7;
  keyLight.shadow.camera.right = 7;
  keyLight.shadow.camera.top = 7;
  keyLight.shadow.camera.bottom = -7;
  keyLight.shadow.bias = -0.0008;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.15);
  rimLight.position.set(-6.5, 4.2, -5.0);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xf59e0b, 1.8, 12);
  coreLight.position.set(0, 1.65, 0.4);
  scene.add(coreLight);

  const monitorLight = new THREE.PointLight(0x38bdf8, 1.1, 9);
  monitorLight.position.set(0, 2.2, -0.7);
  scene.add(monitorLight);

  // ==================== PROCEDURAL CANVAS TEXTURES ====================
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function makeRadarTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const ctx = c.getContext('2d');
    const cx = 512;
    const cy = 512;

    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 500);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.55, '#070b18');
    grad.addColorStop(1, '#040711');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle grid
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 1024; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
    }

    // Concentric rings
    [130, 225, 335, 455].forEach((r, idx) => {
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(245, 158, 11, 0.35)' : 'rgba(34, 211, 238, 0.25)';
      ctx.lineWidth = idx === 3 ? 3 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Ticks
    for (let a = 0; a < 72; a++) {
      const ang = (a / 72) * Math.PI * 2;
      const r1 = a % 6 === 0 ? 430 : 444;
      const r2 = 455;
      ctx.strokeStyle = a % 6 === 0 ? 'rgba(245, 158, 11, 0.7)' : 'rgba(148, 163, 184, 0.3)';
      ctx.lineWidth = a % 6 === 0 ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeProjectCardTexture(proj, hovered = false) {
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 480;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#060a16';
    drawRoundRect(ctx, 8, 8, 752, 464, 34);
    ctx.fill();

    // Accent glow bar
    const grad = ctx.createLinearGradient(0, 0, 768, 480);
    grad.addColorStop(0, proj.color + '44');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0.1)');
    ctx.fillStyle = grad;
    drawRoundRect(ctx, 16, 16, 736, 448, 28);
    ctx.fill();

    ctx.strokeStyle = hovered ? '#ffffff' : proj.color;
    ctx.lineWidth = hovered ? 6 : 4;
    drawRoundRect(ctx, 12, 12, 744, 456, 30);
    ctx.stroke();

    // Top eyebrow pill
    ctx.fillStyle = proj.color + '29';
    drawRoundRect(ctx, 44, 44, 290, 44, 22);
    ctx.fill();
    ctx.strokeStyle = proj.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = proj.color;
    ctx.font = 'bold 21px "JetBrains Mono", monospace';
    ctx.fillText(proj.badge, 66, 73);

    // Language badge on top-right
    ctx.fillStyle = 'rgba(248, 250, 252, 0.1)';
    drawRoundRect(ctx, 548, 44, 176, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.fillText(proj.tech.toUpperCase(), 636, 73);
    ctx.textAlign = 'left';

    // Project Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 62px "Space Grotesk", sans-serif';
    ctx.fillText(proj.name, 44, 185);

    // Description wrapped
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 28px "Inter", sans-serif';
    const words = proj.short.split(' ');
    let line = '';
    let y = 248;
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > 660) {
        ctx.fillText(line, 44, y);
        line = w;
        y += 40;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 44, y);

    // Footer bar
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, 378);
    ctx.lineTo(724, 378);
    ctx.stroke();

    ctx.fillStyle = proj.color;
    ctx.font = 'bold 23px "JetBrains Mono", monospace';
    ctx.fillText('github.com/gusmcoelho/' + proj.name, 44, 424);

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'right';
    ctx.fillText('ABRIR ↗', 720, 424);
    ctx.textAlign = 'left';

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function makeMilestoneTexture(item) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070c1b';
    drawRoundRect(ctx, 8, 8, 496, 240, 26);
    ctx.fill();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = item.color;
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText(item.tag, 32, 54);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px "Space Grotesk", sans-serif';
    ctx.fillText(item.title, 32, 120);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px "Inter", sans-serif';
    ctx.fillText(item.sub, 32, 174);

    // Progress accent line
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    drawRoundRect(ctx, 32, 204, 448, 12, 6);
    ctx.fill();
    ctx.fillStyle = item.color;
    drawRoundRect(ctx, 32, 204, item.title === 'FATEC-SP' ? 373 : 448, 12, 6);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeTechTexture(node) {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 192;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070b18';
    drawRoundRect(ctx, 8, 8, 368, 176, 26);
    ctx.fill();
    ctx.strokeStyle = node.color;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = node.color;
    ctx.textAlign = 'center';
    ctx.font = 'bold 44px "Space Grotesk", sans-serif';
    ctx.fillText(node.label, 192, 95);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillText(node.sub, 192, 144);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeKeyboardTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090e1c';
    ctx.fillRect(0, 0, 512, 192);
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 15; col++) {
        const isAccent = (r === 2 && col > 4 && col < 10) || (r === 4 && col >= 4 && col <= 10);
        ctx.fillStyle = isAccent ? 'rgba(245, 158, 11, 0.72)' : 'rgba(34, 211, 238, 0.42)';
        drawRoundRect(ctx, 18 + col * 32, 16 + r * 33, 25, 25, 5);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Dynamic Curved Holo-Monitor CanvasTexture
  const monCanvas = document.createElement('canvas');
  monCanvas.width = 1024;
  monCanvas.height = 440;
  const monCtx = monCanvas.getContext('2d');
  const monTexture = new THREE.CanvasTexture(monCanvas);
  monTexture.encoding = THREE.sRGBEncoding;
  let lastMonRender = -1;

  function updateMonitorScreen(t, actId) {
    if (Math.abs(t - lastMonRender) < 0.08 && lastMonRender >= 0) return;
    lastMonRender = t;
    const ctx = monCtx;
    ctx.fillStyle = '#050914';
    ctx.fillRect(0, 0, 1024, 440);

    // Subtle scanlines & header bar
    ctx.fillStyle = '#0d152a';
    ctx.fillRect(0, 0, 1024, 54);
    ['#ef4444', '#f59e0b', '#10b981'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(32 + i * 24, 27, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText('gustavo@assis-sp:~/portfolio-3d — zsh', 120, 34);

    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'right';
    ctx.fillText(ACTS[actId - 1].label, 990, 34);
    ctx.textAlign = 'left';

    // Animated telemetry & code per Act
    const linesByAct = {
      1: [
        { c: '#22d3ee', txt: 'const developer = {' },
        { c: '#f8fafc', txt: '  name: "Gustavo Moreira",' },
        { c: '#f59e0b', txt: '  role: "Sistemas · Automações · Vibe Coding",' },
        { c: '#34d399', txt: '  location: "Assis, São Paulo — BR",' },
        { c: '#22d3ee', txt: '};' },
        { c: '#94a3b8', txt: '> status: construindo soluções reais...' }
      ],
      2: [
        { c: '#f59e0b', txt: 'EDUCATION // FATEC-SP (Gestão da Tecnologia e Informação)' },
        { c: '#34d399', txt: 'PROGRESS  [████████████████░░░░] 5º / 6º Semestre' },
        { c: '#22d3ee', txt: 'PROCESS   Lean Six Sigma (White Belt)' },
        { c: '#a78bfa', txt: 'SECURITY  LGPD · Fundação Bradesco' },
        { c: '#f8fafc', txt: 'LANGS     Português (Nativo) · Inglês (Avançado)' }
      ],
      3: [
        { c: '#f59e0b', txt: 'import java.erp.GusmoCore;' },
        { c: '#38bdf8', txt: 'from automation import TelegramBot, DataPipeline' },
        { c: '#facc15', txt: 'export const cloudWorker = await vibeCode({ promptEngine: true });' },
        { c: '#34d399', txt: '> AI_CORE: Neural Prompt Pipeline ACTIVE' },
        { c: '#22d3ee', txt: '> STACK: Java · Python · HTML5 · CSS3 · JS · IA' }
      ],
      4: [
        { c: '#f59e0b', txt: '[DEPLOYED] GusmoERP               :: Java · Gestão Completa' },
        { c: '#22d3ee', txt: '[DEPLOYED] quantocusta            :: TS + Cloudflare Worker' },
        { c: '#34d399', txt: '[DEPLOYED] DashboardBI            :: JS · FATEC Empresa Jr.' },
        { c: '#a78bfa', txt: '[DEPLOYED] validadados-br         :: TS · CPF/CNPJ/PIX Zero-Deps' },
        { c: '#fb7185', txt: '[DEPLOYED] gustavo-ia & tg-bot    :: Web IA & Automação' }
      ],
      5: [
        { c: '#34d399', txt: '● SISTEMA ONLINE · PRONTO PARA NOVOS DESAFIOS' },
        { c: '#f8fafc', txt: '  GitHub    github.com/gusmcoelho' },
        { c: '#22d3ee', txt: '  LinkedIn  linkedin.com/in/gusmcoelho' },
        { c: '#f59e0b', txt: '  E-mail    Gustavomoreiraw@gmail.com' },
        { c: '#94a3b8', txt: '> Arraste a cena 3D ou clique em um projeto em órbita!' }
      ]
    };

    const lines = linesByAct[actId] || linesByAct[1];
    lines.forEach((ln, idx) => {
      ctx.fillStyle = ln.c;
      ctx.font = '600 24px "JetBrains Mono", monospace';
      ctx.fillText(ln.txt, 38, 114 + idx * 48);
    });

    // Animated waveform bar at bottom
    const pulse = (Math.sin(t * 5) + 1) * 0.5;
    for (let i = 0; i < 42; i++) {
      const h = 10 + Math.abs(Math.sin(t * 4.5 + i * 0.45)) * 34 * (0.5 + pulse * 0.5);
      ctx.fillStyle = i % 3 === 0 ? '#f59e0b' : '#22d3ee';
      ctx.fillRect(38 + i * 23, 412 - h, 14, h);
    }

    monTexture.needsUpdate = true;
  }

  // ==================== BUILD 3D ENVIRONMENT ====================
  // 1. Arena Floor + Radar Disc
  const floorPlane = new THREE.Mesh(
    new THREE.CircleGeometry(18, 64),
    new THREE.MeshStandardMaterial({ color: 0x050914, roughness: 0.72, metalness: 0.3 })
  );
  floorPlane.rotation.x = -Math.PI / 2;
  floorPlane.receiveShadow = true;
  scene.add(floorPlane);

  const radarDisc = new THREE.Mesh(
    new THREE.CircleGeometry(6.2, 64),
    new THREE.MeshBasicMaterial({ map: makeRadarTexture(), transparent: true, opacity: 0.95 })
  );
  radarDisc.rotation.x = -Math.PI / 2;
  radarDisc.position.y = 0.01;
  scene.add(radarDisc);

  // Gyroscope floor rings
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.55, 0.028, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.65 })
  );
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 0.04;
  scene.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(5.1, 0.022, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.4 })
  );
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 0.03;
  scene.add(ring2);

  // Outer architectural pillars
  const pillarGroup = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0b1224, roughness: 0.5, metalness: 0.6 });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.35;
    const dist = 10.5 + (i % 2) * 1.4;
    const h = 5.5 + (i % 3) * 1.6;
    const g = new THREE.Group();
    g.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
    g.lookAt(0, 0, 0);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, h, 0.75), pillarMat);
    body.position.y = h / 2;
    g.add(body);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, h * 0.82, 0.06),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf59e0b : 0x22d3ee })
    );
    strip.position.set(0, h * 0.48, 0.38);
    g.add(strip);

    pillarGroup.add(g);
  }
  scene.add(pillarGroup);

  // 2. Curved Ultrawide Holo-Monitor Backdrop
  const monitorGeo = new THREE.PlaneGeometry(4.1, 1.76, 28, 1);
  const posAttr = monitorGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    posAttr.setZ(i, x * x * 0.095);
  }
  monitorGeo.computeVertexNormals();

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, 2.15, -1.55);

  const monitorScreen = new THREE.Mesh(
    monitorGeo,
    new THREE.MeshBasicMaterial({ map: monTexture })
  );
  monitorGroup.add(monitorScreen);

  const monitorFrame = new THREE.Mesh(
    monitorGeo,
    new THREE.MeshStandardMaterial({ color: 0x111a2e, metalness: 0.8, roughness: 0.25, side: THREE.BackSide })
  );
  monitorFrame.position.z = -0.025;
  monitorGroup.add(monitorFrame);

  // Stand column
  const standPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.14, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.3 })
  );
  standPillar.position.set(0, -1.1, -0.05);
  monitorGroup.add(standPillar);
  scene.add(monitorGroup);

  // 3. Cyber Desk + Keyboard + Coffee Mug
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, 0, 0.58);

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.09, 1.05),
    new THREE.MeshStandardMaterial({ color: 0x0e172a, metalness: 0.72, roughness: 0.28 })
  );
  deskTop.position.y = 0.82;
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  const deskTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.77, 0.025, 1.07),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  deskTrim.position.y = 0.805;
  deskGroup.add(deskTrim);

  [-1.08, 1.08].forEach((lx) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.82, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x091020, metalness: 0.65, roughness: 0.4 })
    );
    leg.position.set(lx, 0.41, 0);
    leg.castShadow = true;
    deskGroup.add(leg);
  });

  // Glowing keyboard
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.025, 0.36),
    new THREE.MeshBasicMaterial({ map: makeKeyboardTexture() })
  );
  keyboard.position.set(0, 0.878, -0.06);
  deskGroup.add(keyboard);

  // Coffee mug (signature detail!)
  const mugGroup = new THREE.Group();
  mugGroup.position.set(0.92, 0.87, 0.08);
  const mugBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.075, 0.16, 18),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.2 })
  );
  mugBody.position.y = 0.08;
  mugBody.castShadow = true;
  mugGroup.add(mugBody);

  const coffeeTop = new THREE.Mesh(
    new THREE.CircleGeometry(0.074, 16),
    new THREE.MeshBasicMaterial({ color: 0x3e1f0d })
  );
  coffeeTop.rotation.x = -Math.PI / 2;
  coffeeTop.position.y = 0.161;
  mugGroup.add(coffeeTop);
  deskGroup.add(mugGroup);
  scene.add(deskGroup);

  // 4. Rigged 3D Developer Avatar (Pivot-Based)
  const devGroup = new THREE.Group();
  devGroup.position.set(0, 0, -0.28);

  // Ergonomic Chair Back
  const chairBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.05, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.3 })
  );
  chairBack.position.set(0, 1.12, -0.34);
  chairBack.castShadow = true;
  devGroup.add(chairBack);

  const chairTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1.08, 0.06),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 })
  );
  chairTrim.position.set(0, 1.12, -0.38);
  devGroup.add(chairTrim);

  // Body Pivot
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 0.82, 0);
  devGroup.add(bodyPivot);

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.72, 16),
    new THREE.MeshStandardMaterial({ color: 0x161f33, roughness: 0.65, metalness: 0.15 })
  );
  torso.position.y = 0.32;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Amber Hoodie Stripe
  const chestStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.08, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  chestStripe.position.set(0, 0.44, 0.24);
  bodyPivot.add(chestStripe);

  // Head Pivot
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.76, 0.02);
  bodyPivot.add(headPivot);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.46, 0.44),
    new THREE.MeshStandardMaterial({ color: 0xe6b593, roughness: 0.65 })
  );
  head.position.y = 0.22;
  head.castShadow = true;
  headPivot.add(head);

  // Stylized dark hair
  const hairTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.16, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 })
  );
  hairTop.position.set(0, 0.46, -0.01);
  headPivot.add(hairTop);

  const hairFront = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.11, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 })
  );
  hairFront.position.set(0, 0.43, 0.18);
  hairFront.rotation.x = 0.18;
  headPivot.add(hairFront);

  // Eyes (animated blinking)
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.03), eyeMat);
  eyeL.position.set(-0.1, 0.24, 0.222);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.1;
  headPivot.add(eyeL, eyeR);

  // Sleek cyan-rimmed dev glasses
  const glassMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true });
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.02), glassMat);
  frameL.position.set(-0.1, 0.24, 0.235);
  const frameR = frameL.clone();
  frameR.position.x = 0.1;
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.018, 0.02),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  bridge.position.set(0, 0.25, 0.235);
  headPivot.add(frameL, frameR, bridge);

  // Headset
  const headsetBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.27, 0.025, 8, 24, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
  );
  headsetBand.position.y = 0.28;
  headPivot.add(headsetBand);

  [-0.255, 0.255].forEach((ex) => {
    const earCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0xf59e0b, emissiveIntensity: 0.35 })
    );
    earCup.rotation.z = Math.PI / 2;
    earCup.position.set(ex, 0.23, 0);
    headPivot.add(earCup);
  });

  // Pivoted Arms
  function createArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 0.56, 0.05);
    const upper = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.34, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x161f33, roughness: 0.65 })
    );
    upper.position.y = -0.15;
    upper.castShadow = true;
    pivot.add(upper);

    const hand = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.12, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xe6b593, roughness: 0.6 })
    );
    hand.position.set(0, -0.32, 0.12);
    pivot.add(hand);

    bodyPivot.add(pivot);
    return pivot;
  }

  const armLPivot = createArm(-1);
  const armRPivot = createArm(1);
  scene.add(devGroup);

  // 5. Act II Milestone Monoliths
  const milestoneGroup = new THREE.Group();
  const milestoneMeshes = MILESTONES.map((item) => {
    const mat = new THREE.MeshBasicMaterial({
      map: makeMilestoneTexture(item),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.84), mat);
    mesh.scale.setScalar(0.001);
    milestoneGroup.add(mesh);
    return mesh;
  });
  scene.add(milestoneGroup);

  // 6. Act III Tech Nodes + Neural AI Core
  const aiCoreGroup = new THREE.Group();
  aiCoreGroup.position.set(0, 3.72, -0.35);

  const aiIco = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.2
    })
  );
  aiCoreGroup.add(aiIco);

  const aiWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.62, 1),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.5 })
  );
  aiCoreGroup.add(aiWire);

  const aiGyro1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.018, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85 })
  );
  const aiGyro2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.98, 0.014, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.7 })
  );
  aiGyro2.rotation.x = Math.PI / 3;
  aiCoreGroup.add(aiGyro1, aiGyro2);
  scene.add(aiCoreGroup);

  const techMeshes = TECH_NODES.map((node) => {
    const mat = new THREE.MeshBasicMaterial({
      map: makeTechTexture(node),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.63), mat);
    mesh.scale.setScalar(0.001);
    scene.add(mesh);
    return mesh;
  });

  // 7. Act IV & V Interactive Project Monoliths (Top 4 on 3D Orbit Stage)
  const clickableCards = [];
  const projectMeshes = PROJECTS.slice(0, 4).map((proj) => {
    const texNormal = makeProjectCardTexture(proj, false);
    const texHover = makeProjectCardTexture(proj, true);
    const mat = new THREE.MeshBasicMaterial({
      map: texNormal,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.18), mat);
    mesh.userData = { project: proj, texNormal, texHover, hovered: false };
    mesh.scale.setScalar(0.001);
    scene.add(mesh);
    clickableCards.push(mesh);
    return mesh;
  });

  // 8. Starfield, Data Sparks & Coffee Steam
  const starCount = 720;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const palette = [new THREE.Color(0xf8fafc), new THREE.Color(0xf59e0b), new THREE.Color(0x22d3ee)];
  for (let i = 0; i < starCount; i++) {
    const r = 8 + Math.random() * 19;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) * 0.8 + 0.3;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const col = palette[i % 5 === 0 ? 1 : i % 3 === 0 ? 2 : 0];
    starCol[i * 3] = col.r;
    starCol[i * 3 + 1] = col.g;
    starCol[i * 3 + 2] = col.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.82 })
  );
  scene.add(stars);

  // Coffee steam particles
  const steamGroup = new THREE.Group();
  steamGroup.position.set(0.92, 1.08, 0.66);
  const steamDots = [];
  for (let i = 0; i < 8; i++) {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.4 })
    );
    dot.userData = { phase: i / 8 };
    steamGroup.add(dot);
    steamDots.push(dot);
  }
  scene.add(steamGroup);

  // ==================== RESPONSIVE VIEWPORT & PORTRAIT FACTOR ====================
  let portraitFactor = 0;
  let currentStageAspect = 16 / 9;

  function syncViewportLayout() {
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || window.innerHeight;
    currentStageAspect = w / Math.max(h, 1);
    portraitFactor = clamp((1.05 - currentStageAspect) / 0.5, 0, 1);

    stage.classList.toggle('is-portrait', currentStageAspect < 0.95);
    renderer.setSize(w, h, false);
    camera.aspect = currentStageAspect;
    camera.fov = lerp(45, 58, portraitFactor);
    camera.updateProjectionMatrix();
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncViewportLayout).observe(stage);
  }
  window.addEventListener('resize', syncViewportLayout);
  syncViewportLayout();

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      stage.dataset.view = mode;
      viewBtns.forEach((b) => b.classList.toggle('active', b === btn));
      requestAnimationFrame(syncViewportLayout);
    });
  });

  // ==================== PLAYBACK & INTERACTIVE STATE ====================
  let isPlaying = false;
  let isInteractive = false;
  let elapsed = 0;
  let lastActId = 1;
  let clock = new THREE.Clock();

  // Interactive Orbit controls state
  let orbitTheta = 0.0;
  let orbitPhi = 0.24;
  let orbitRadiusDesk = 7.4;
  let orbitRadiusMob = 8.9;
  let pointerDown = false;
  let dragDistance = 0;
  let lastPtrX = 0;
  let lastPtrY = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(-99, -99);
  const camPosCurrent = new THREE.Vector3(0, 2.3, 7.6);
  const camTargetCurrent = new THREE.Vector3(0, 1.45, -0.2);
  const camPosGoal = new THREE.Vector3();
  const camTargetGoal = new THREE.Vector3();

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function enterInteractiveMode() {
    isInteractive = true;
    isPlaying = false;
    elapsed = TOTAL_DURATION;
    audioEl.pause();
    playerHud.classList.add('hidden');
    portfolioDock.classList.remove('hidden');
    orbitHint.classList.remove('hidden');
    skipBtn.classList.add('hidden');
    actPill.textContent = '05 · PORTFÓLIO INTERATIVO';
    updateSubtitles(elapsed, true);
    orbitTheta = 0.0;
    orbitPhi = 0.22;
    playChime(659.25);
  }

  function startPlayback(fromStart = true) {
    initWebAudio();
    startOverlay.classList.add('dismissed');
    isInteractive = false;
    playerHud.classList.remove('hidden');
    portfolioDock.classList.add('hidden');
    orbitHint.classList.add('hidden');
    skipBtn.classList.remove('hidden');
    closeDrawer();

    if (fromStart) {
      elapsed = 0;
      lastActId = 1;
      try {
        audioEl.currentTime = 0;
      } catch (_) {}
    }

    isPlaying = true;
    playBtn.textContent = 'Pausar';
    audioEl.play().catch(() => {});
  }

  startBtn.addEventListener('click', () => startPlayback(true));
  startExploreBtn.addEventListener('click', () => {
    initWebAudio();
    startOverlay.classList.add('dismissed');
    enterInteractiveMode();
  });

  skipBtn.addEventListener('click', () => {
    enterInteractiveMode();
  });

  replayDockBtn.addEventListener('click', () => {
    startPlayback(true);
  });

  playBtn.addEventListener('click', () => {
    initWebAudio();
    if (elapsed >= TOTAL_DURATION) {
      startPlayback(true);
      return;
    }
    if (isPlaying) {
      isPlaying = false;
      audioEl.pause();
      playBtn.textContent = 'Play';
    } else {
      isPlaying = true;
      audioEl.play().catch(() => {});
      playBtn.textContent = 'Pausar';
    }
  });

  progressWrap.addEventListener('click', (e) => {
    const rect = progressWrap.getBoundingClientRect();
    const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    elapsed = ratio * TOTAL_DURATION;
    if (audioEl.duration) {
      try {
        audioEl.currentTime = Math.min(elapsed, audioEl.duration - 0.05);
      } catch (_) {}
    }
  });

  // ==================== INTERACTIVE DRAWER ====================
  function closeDrawer() {
    detailDrawer.classList.add('hidden');
    dockBtns.forEach((b) => b.classList.remove('active'));
  }

  drawerClose.addEventListener('click', closeDrawer);

  function openProjectDrawer(proj) {
    drawerEyebrow.textContent = `${proj.badge} · ${proj.tech.toUpperCase()}`;
    drawerTitle.textContent = proj.name;
    drawerBody.innerHTML = `
      <div class="info-card">
        <h3>Visão Geral</h3>
        <p>${proj.desc}</p>
      </div>
      <div class="info-card">
        <h3>Stack & Contexto</h3>
        <div class="tag-row">
          <span class="chip amber">${proj.tech}</span>
          <span class="chip">GitHub Público</span>
          <span class="chip">Gustavo Moreira</span>
        </div>
      </div>
      <div class="action-links">
        <a class="cta-link primary" href="${proj.url}" target="_blank" rel="noopener noreferrer">
          Abrir Repositório no GitHub ↗
        </a>
        <button type="button" class="cta-link" id="drawer-all-projects">Ver todos (6)</button>
        <button type="button" class="cta-link" id="drawer-go-contact">Falar com Gustavo</button>
      </div>
    `;
    detailDrawer.classList.remove('hidden');

    const btnAll = document.getElementById('drawer-all-projects');
    const btnContact = document.getElementById('drawer-go-contact');
    if (btnAll) btnAll.addEventListener('click', () => openSectionDrawer('projects'));
    if (btnContact) btnContact.addEventListener('click', () => openSectionDrawer('contact'));
  }

  function openSectionDrawer(panel) {
    dockBtns.forEach((b) => b.classList.toggle('active', b.dataset.panel === panel));
    if (panel === 'about') {
      drawerEyebrow.textContent = 'PERFIL PROFISSIONAL';
      drawerTitle.textContent = 'Gustavo Moreira';
      drawerBody.innerHTML = `
        <div class="info-card">
          <h3>Resumo</h3>
          <p>Desenvolvedor de Sistemas em <strong>Assis, São Paulo</strong>, focado em automações, inteligência artificial e <strong>Vibe Coding</strong>. Apaixonado por construir soluções práticas de alto impacto.</p>
        </div>
        <div class="info-card">
          <h3>Formação Acadêmica</h3>
          <p><strong>Tecnologia em Gestão da Tecnologia e Informação</strong><br/>Faculdade de Tecnologia de São Paulo (FATEC-SP) · 2024 – Presente (<strong>5º de 6 semestres</strong>).</p>
        </div>
        <div class="info-card">
          <h3>Idiomas</h3>
          <div class="tag-row">
            <span class="chip amber">Português (Nativo)</span>
            <span class="chip">Inglês (Avançado)</span>
          </div>
        </div>
      `;
    } else if (panel === 'stack') {
      drawerEyebrow.textContent = 'COMPETÊNCIAS & CERTIFICAÇÕES';
      drawerTitle.textContent = 'Stack Técnica';
      drawerBody.innerHTML = `
        <div class="info-card">
          <h3>Linguagens & Web</h3>
          <div class="tag-row">
            <span class="chip amber">Java</span>
            <span class="chip amber">Python</span>
            <span class="chip">JavaScript</span>
            <span class="chip">HTML5 & CSS3</span>
            <span class="chip">TypeScript</span>
          </div>
        </div>
        <div class="info-card">
          <h3>Áreas de Foco</h3>
          <div class="tag-row">
            <span class="chip">Inteligência Artificial</span>
            <span class="chip">Engenharia de Prompt</span>
            <span class="chip">Desenvolvimento Web</span>
            <span class="chip">Gestão de TI</span>
            <span class="chip amber">Vibe Coding</span>
          </div>
        </div>
        <div class="info-card">
          <h3>Cursos & Certificações</h3>
          <p>• <strong>White Belt Lean Six Sigma</strong> — Melhoria de processos<br/>
          • <strong>LGPD</strong> — Fundação Bradesco<br/>
          • <strong>Lógica e Programação</strong> — Alura<br/>
          • <strong>Software, Hardware & Digitação</strong> — CENAIC</p>
        </div>
      `;
    } else if (panel === 'projects') {
      drawerEyebrow.textContent = 'REPOSITÓRIOS PÚBLICOS NO GITHUB';
      drawerTitle.textContent = 'Projetos em Destaque';
      drawerBody.innerHTML = PROJECTS.map(
        (p) => `
          <a class="repo-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
            <div class="repo-head">
              <span class="repo-name">${p.name}</span>
              <span class="repo-lang">${p.tech}</span>
            </div>
            <p>${p.short}</p>
          </a>
        `
      ).join('');
    } else if (panel === 'contact') {
      drawerEyebrow.textContent = 'CONEXÃO DIRETA';
      drawerTitle.textContent = 'Vamos Conversar?';
      drawerBody.innerHTML = `
        <div class="info-card">
          <h3>Disponível para Projetos & Oportunidades</h3>
          <p>Assis, São Paulo · Atuação presencial, híbrida ou remota em Desenvolvimento de Sistemas, Automações e Vibe Coding.</p>
        </div>
        <div class="action-links">
          <a class="cta-link primary" href="mailto:Gustavomoreiraw@gmail.com">Enviar E-mail ↗</a>
          <button type="button" class="cta-link" id="copy-email-btn">Copiar E-mail</button>
          <a class="cta-link" href="https://linkedin.com/in/gusmcoelho" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a class="cta-link" href="https://github.com/gusmcoelho" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      `;
      setTimeout(() => {
        const copyBtn = document.getElementById('copy-email-btn');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText('Gustavomoreiraw@gmail.com').then(
                () => showToast('E-mail copiado!'),
                () => showToast('Gustavomoreiraw@gmail.com')
              );
            } else {
              showToast('Gustavomoreiraw@gmail.com');
            }
          });
        }
      }, 0);
    }
    detailDrawer.classList.remove('hidden');
  }

  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.dataset.panel;
      if (btn.classList.contains('active') && !detailDrawer.classList.contains('hidden')) {
        closeDrawer();
      } else {
        openSectionDrawer(panel);
      }
    });
  });

  // ==================== POINTER ORBIT & RAYCAST ====================
  function updatePointerNDC(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  canvas.addEventListener('pointerdown', (e) => {
    pointerDown = true;
    dragDistance = 0;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    updatePointerNDC(e.clientX, e.clientY);
  });

  window.addEventListener('pointermove', (e) => {
    updatePointerNDC(e.clientX, e.clientY);
    if (!pointerDown) return;
    const dx = e.clientX - lastPtrX;
    const dy = e.clientY - lastPtrY;
    dragDistance += Math.hypot(dx, dy);
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;

    if (isInteractive) {
      orbitTheta -= dx * 0.0075;
      orbitPhi = clamp(orbitPhi + dy * 0.0055, 0.06, 0.72);
      orbitHint.classList.add('hidden');
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!pointerDown) return;
    pointerDown = false;
    if (dragDistance < 8 && isInteractive) {
      updatePointerNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(clickableCards, false);
      if (hits.length > 0 && hits[0].object.material.opacity > 0.3) {
        playChime(783.99);
        openProjectDrawer(hits[0].object.userData.project);
      }
    }
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!isInteractive) return;
      e.preventDefault();
      orbitRadiusDesk = clamp(orbitRadiusDesk + e.deltaY * 0.004, 5.2, 11.5);
      orbitRadiusMob = clamp(orbitRadiusMob + e.deltaY * 0.004, 6.2, 12.8);
    },
    { passive: false }
  );

  // ==================== CINEMATIC ANIMATION LOOP ====================
  function getActId(t) {
    for (let i = 0; i < ACTS.length; i++) {
      if (t <= ACTS[i].end) return ACTS[i].id;
    }
    return 5;
  }

  function animateScene(t, realTime) {
    const actId = isInteractive ? 5 : getActId(t);
    if (actId !== lastActId && isPlaying) {
      lastActId = actId;
      actPill.textContent = ACTS[actId - 1].label;
      playChime(440 + actId * 66);
    }

    // 1. Character pivot rigging (breathing, blinking, typing, waving)
    const blinkCycle = realTime % 3.8;
    const blinkScale = blinkCycle > 3.66 ? 0.14 : 1;
    eyeL.scale.y = blinkScale;
    eyeR.scale.y = blinkScale;

    bodyPivot.position.y = 0.82 + Math.sin(realTime * 2.2) * 0.015;
    headPivot.rotation.y = Math.sin(realTime * 0.85) * 0.16;
    headPivot.rotation.z = Math.sin(realTime * 0.65) * 0.05;

    if (t < 2.6 && !isInteractive) {
      // Friendly wave outward at intro
      armRPivot.rotation.x = -1.72;
      armRPivot.rotation.z = 0.52 + Math.sin(realTime * 9.0) * 0.24;
      armLPivot.rotation.x = -0.65;
    } else if (t >= 20.1 && t < 31.0 && !isInteractive) {
      // Energetic fast typing in Act III
      armLPivot.rotation.x = -0.82 + Math.sin(realTime * 18) * 0.12;
      armRPivot.rotation.x = -0.82 + Math.cos(realTime * 18) * 0.12;
      armRPivot.rotation.z = 0;
    } else {
      armLPivot.rotation.x = -0.74 + Math.sin(realTime * 6.5) * 0.05;
      armRPivot.rotation.x = -0.74 + Math.cos(realTime * 6.5) * 0.05;
      armRPivot.rotation.z = 0;
    }

    // 2. Floor rings, stars, coffee steam
    ring1.rotation.z = realTime * 0.25;
    ring2.rotation.z = -realTime * 0.16;
    stars.rotation.y = realTime * 0.025;

    steamDots.forEach((dot) => {
      const p = (realTime * 0.45 + dot.userData.phase) % 1;
      dot.position.y = p * 0.45;
      dot.position.x = Math.sin(p * 6 + dot.userData.phase * 10) * 0.04;
      dot.material.opacity = Math.sin(p * Math.PI) * 0.45;
      dot.scale.setScalar(0.7 + p * 0.8);
    });

    // 3. Curved Monitor update
    updateMonitorScreen(realTime, actId);

    // 4. Act II Milestone Monoliths (peak 10.0 -> 20.1s)
    const mIn = smoothstep(9.9, 10.9, t);
    const mOut = 1 - smoothstep(19.6, 20.7, t);
    const mVis = isInteractive ? 0 : mIn * mOut;

    milestoneMeshes.forEach((mesh, idx) => {
      const side = idx % 2 === 0 ? -1 : 1;
      const row = Math.floor(idx / 2);
      const xDesk = side * (2.65 + row * 0.35);
      const yDesk = 2.05 - row * 0.92;
      const zDesk = 0.55 - row * 0.45;

      const xMob = side * 1.15;
      const yMob = 3.25 - row * 1.15;
      const zMob = 0.65 + row * 0.2;

      mesh.position.set(
        lerp(xDesk, xMob, portraitFactor),
        lerp(yDesk, yMob, portraitFactor) + Math.sin(realTime * 2.1 + idx) * 0.05,
        lerp(zDesk, zMob, portraitFactor)
      );
      mesh.lookAt(camera.position.x * 0.35, mesh.position.y, camera.position.z);
      const s = easeOutBack(mVis) * lerp(1.0, 0.84, portraitFactor);
      mesh.scale.setScalar(Math.max(0.001, s));
      mesh.material.opacity = mVis;
    });

    // 5. Act III Tech Orbit + AI Core (peak 20.1 -> 31.0s)
    const tIn = smoothstep(20.0, 21.1, t);
    const tOut = 1 - smoothstep(30.4, 31.5, t);
    const tVis = isInteractive ? 0 : tIn * tOut;

    const aiSurge = isInteractive ? 0.35 : smoothstep(26.5, 29.8, t) * (1 - smoothstep(30.2, 31.6, t));
    aiCoreGroup.scale.setScalar(lerp(0.76, 1.02, aiSurge));
    coreLight.intensity = 1.6 + aiSurge * 1.9 + Math.sin(realTime * 3.5) * 0.2;
    aiIco.rotation.y = realTime * (0.9 + aiSurge * 1.6);
    aiIco.rotation.x = realTime * 0.6;
    aiIco.scale.setScalar(0.85 + aiSurge * 0.25 + Math.sin(realTime * 4) * 0.04);
    aiWire.rotation.y = -realTime * 0.55;
    aiGyro1.rotation.y = realTime * 1.1;
    aiGyro1.rotation.x = Math.sin(realTime * 0.7) * 0.5;
    aiGyro2.rotation.z = -realTime * 0.9;

    const techDeskSlots = [
      [-3.05, 2.38, 0.45],
      [-1.82, 3.32, -0.05],
      [0, 0.54, 1.52],
      [1.82, 3.32, -0.05],
      [3.05, 2.38, 0.45]
    ];
    const techMobSlots = [
      [-1.25, 3.45, 0.45],
      [1.25, 3.45, 0.45],
      [-1.25, 2.38, 0.9],
      [1.25, 2.38, 0.9],
      [0, 0.58, 1.55]
    ];

    techMeshes.forEach((mesh, idx) => {
      const td = techDeskSlots[idx];
      const tm = techMobSlots[idx];
      mesh.position.set(
        lerp(td[0], tm[0], portraitFactor),
        lerp(td[1], tm[1], portraitFactor) + Math.sin(realTime * 2.2 + idx * 1.1) * 0.07,
        lerp(td[2], tm[2], portraitFactor)
      );
      mesh.lookAt(camera.position.x * 0.35, mesh.position.y, camera.position.z);
      const s = easeOutBack(clamp(tVis * 1.25, 0, 1)) * lerp(0.96, 0.76, portraitFactor);
      mesh.scale.setScalar(Math.max(0.001, s));
      mesh.material.opacity = clamp(tVis * 1.1, 0, 1);
    });

    // 6. Act IV & V Interactive Project Monoliths (31.0s -> Interactive)
    const pVis = isInteractive ? 1 : smoothstep(30.9, 32.3, t);
    const deskSlots = [
      [-3.38, 1.38, 1.1],
      [-2.08, 2.58, 0.55],
      [2.08, 2.58, 0.55],
      [3.38, 1.38, 1.1]
    ];
    const mobSlots = [
      [-1.18, 3.35, 0.85],
      [1.18, 3.35, 0.85],
      [-1.18, 0.72, 1.48],
      [1.18, 0.72, 1.48]
    ];

    // Raycast hover highlight in interactive mode
    let hoveredCard = null;
    if (isInteractive && !pointerDown) {
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(clickableCards, false);
      if (hits.length > 0 && hits[0].object.material.opacity > 0.3) {
        hoveredCard = hits[0].object;
      }
    }
    canvas.style.cursor = hoveredCard ? 'pointer' : isInteractive ? 'grab' : 'default';

    projectMeshes.forEach((mesh, idx) => {
      const d = deskSlots[idx];
      const m = mobSlots[idx];
      mesh.position.set(
        lerp(d[0], m[0], portraitFactor),
        lerp(d[1], m[1], portraitFactor) + Math.sin(realTime * 1.9 + idx * 1.3) * 0.055,
        lerp(d[2], m[2], portraitFactor)
      );
      mesh.lookAt(camera.position.x * 0.3, mesh.position.y, camera.position.z);

      const isHov = mesh === hoveredCard;
      if (isHov !== mesh.userData.hovered) {
        mesh.userData.hovered = isHov;
        mesh.material.map = isHov ? mesh.userData.texHover : mesh.userData.texNormal;
        mesh.material.needsUpdate = true;
      }

      const hoverBoost = isHov ? 1.09 : 1.0;
      const baseScale = lerp(0.98, 0.74, portraitFactor);
      const s = easeOutBack(pVis) * baseScale * hoverBoost;
      mesh.scale.setScalar(Math.max(0.001, s));
      mesh.material.opacity = pVis;
    });

    // 7. Cinematic Camera per Act + Smooth Orbit Blending
    if (isInteractive) {
      const radius = lerp(orbitRadiusDesk, orbitRadiusMob, portraitFactor);
      const cx = Math.sin(orbitTheta) * Math.cos(orbitPhi) * radius;
      const cy = 1.55 + Math.sin(orbitPhi) * radius * 0.68;
      const cz = Math.cos(orbitTheta) * Math.cos(orbitPhi) * radius;
      camPosGoal.set(cx, cy, cz);
      camTargetGoal.set(0, lerp(1.55, 1.95, portraitFactor), -0.1);
      camera.position.lerp(camPosGoal, 0.08);
      camTargetCurrent.lerp(camTargetGoal, 0.08);
      camera.lookAt(camTargetCurrent);
      return;
    }

    if (actId === 1) {
      const p = smoothstep(0.0, 9.5, t);
      camPosGoal.set(
        lerp(-1.4, 1.3, p) * lerp(1, 0.45, portraitFactor),
        lerp(1.65, 2.35, p),
        lerp(lerp(4.7, 7.2, portraitFactor), lerp(6.7, 8.8, portraitFactor), p)
      );
      camTargetGoal.set(0, lerp(1.42, 1.75, portraitFactor), -0.2);
    } else if (actId === 2) {
      const p = smoothstep(10.0, 19.5, t);
      camPosGoal.set(
        Math.sin(p * Math.PI) * lerp(-1.1, -0.5, portraitFactor),
        lerp(2.1, 2.35, portraitFactor),
        lerp(6.9, 8.6, portraitFactor)
      );
      camTargetGoal.set(0, lerp(1.55, 2.1, portraitFactor), -0.25);
    } else if (actId === 3) {
      const p = smoothstep(20.1, 30.5, t);
      camPosGoal.set(
        Math.sin(p * Math.PI * 1.2) * lerp(1.8, 0.8, portraitFactor),
        lerp(2.45, 2.7, portraitFactor),
        lerp(6.4, 8.3, portraitFactor)
      );
      camTargetGoal.set(0, lerp(2.0, 2.35, portraitFactor), -0.2);
    } else {
      const p = smoothstep(31.0, 43.75, t);
      camPosGoal.set(
        Math.sin(p * Math.PI) * lerp(0.85, 0.3, portraitFactor),
        lerp(2.35, 2.5, portraitFactor),
        lerp(7.5, 9.15, portraitFactor)
      );
      camTargetGoal.set(0, lerp(1.62, 1.95, portraitFactor), -0.15);
    }

    camPosCurrent.lerp(camPosGoal, 0.055);
    camTargetCurrent.lerp(camTargetGoal, 0.055);
    camera.position.copy(camPosCurrent);
    camera.lookAt(camTargetCurrent);
  }

  // ==================== MAIN TICK ====================
  let realTime = 0;

  function tick() {
    requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);
    realTime += dt;

    if (isPlaying && !isInteractive) {
      if (!audioEl.paused && !audioEl.ended && audioEl.duration) {
        elapsed = audioEl.currentTime;
      } else {
        elapsed = Math.min(TOTAL_DURATION, elapsed + dt);
      }
      if (elapsed >= TOTAL_DURATION || audioEl.ended) {
        enterInteractiveMode();
      }
    }

    animateScene(elapsed, realTime);
    updateSubtitles(elapsed, isInteractive);

    const pct = clamp((elapsed / TOTAL_DURATION) * 100, 0, 100);
    progressFill.style.width = `${pct.toFixed(2)}%`;
    progressWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
    timeLabel.textContent = `${formatTime(elapsed)} / ${formatTime(TOTAL_DURATION)}`;

    renderer.render(scene, camera);
  }

  // Debug hook for visual verification across acts & viewports
  window.__PORTFOLIO_DEBUG__ = {
    jumpTo(sec) {
      startOverlay.classList.add('dismissed');
      isInteractive = false;
      isPlaying = false;
      elapsed = clamp(sec, 0, TOTAL_DURATION);
      lastActId = getActId(elapsed);
      actPill.textContent = ACTS[lastActId - 1].label;
      playerHud.classList.remove('hidden');
      portfolioDock.classList.add('hidden');
      skipBtn.classList.remove('hidden');
      // Snap camera smoothly by running several steps
      for (let i = 0; i < 40; i++) animateScene(elapsed, realTime + i * 0.016);
      updateSubtitles(elapsed, false);
      renderer.render(scene, camera);
    },
    enterInteractive() {
      startOverlay.classList.add('dismissed');
      enterInteractiveMode();
      for (let i = 0; i < 40; i++) animateScene(TOTAL_DURATION, realTime + i * 0.016);
      renderer.render(scene, camera);
    },
    setView(mode) {
      stage.dataset.view = mode;
      viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
      syncViewportLayout();
      for (let i = 0; i < 40; i++) animateScene(elapsed, realTime + i * 0.016);
      renderer.render(scene, camera);
    }
  };

  requestAnimationFrame(tick);
})();
