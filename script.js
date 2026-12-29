// Animated Abyssal Background (God Rays + Drifting Bioluminescent Plankton)
(function initAbyssCanvas() {
  const canvas = document.getElementById('abyss-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  const motes = Array.from({ length: 54 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.2 + Math.random() * 2.8,
    spd: 0.012 + Math.random() * 0.028,
    phase: Math.random() * Math.PI * 2,
    color: i % 4 === 0 ? 'rgba(255, 183, 3, 0.42)' : (i % 7 === 0 ? 'rgba(224, 123, 224, 0.35)' : 'rgba(46, 196, 182, 0.40)')
  }));

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  let t = 0;
  function frame() {
    t += 0.012;
    ctx.clearRect(0, 0, w, h);

    // Subtle volumetric god rays
    for (let i = 0; i < 4; i++) {
      const rx = w * (0.14 + i * 0.24) + Math.sin(t * 0.5 + i) * 32;
      const grad = ctx.createLinearGradient(rx, 0, rx + 110, h);
      grad.addColorStop(0, 'rgba(126, 249, 255, 0.055)');
      grad.addColorStop(1, 'rgba(126, 249, 255, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + 120, 0);
      ctx.lineTo(rx + 280, h);
      ctx.lineTo(rx + 60, h);
      ctx.closePath();
      ctx.fill();
    }

    // Floating plankton & bubbles
    for (const m of motes) {
      m.y -= m.spd * 0.008;
      if (m.y < -0.02) m.y = 1.02;
      const px = m.x * w + Math.sin(t + m.phase) * 18;
      const py = m.y * h;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

// Interactive 6-Biome Cartography Explorer
const BIOMES = {
  hub: {
    badge: 'HUB CENTRAL · ZONA SEGURA',
    title: 'O Sino de Mergulho',
    desc: 'Refúgio suspenso por correntes colossais. Converse com o Velho Calisto, grave seu progresso atomicamente, combine Amuletos nos Entalhes do traje e ative Bênçãos Roguelite na Fenda Abissal.',
    highlights: [
      '✦ Descanso, restauração de Casco/O₂ e salvamento atômico com backup .bak',
      '✦ Sistema de Amuletos com Entalhes (Bússola, Lâmina de Maré, Casco de Bronze)',
      '✦ Escotilha de atalho loop-back conectada diretamente aos Aquedutos de Bronze'
    ]
  },
  pier: {
    badge: 'SETOR INICIAL · TUTORIAL ORGÂNICO',
    title: 'Cais Quebrado',
    desc: 'Docas oxidadas onde Nereo, o Cartógrafo, desenha as primeiras cartas cercado por pergaminhos flutuantes. Aprenda pogo jump sobre espinhos, parry contra a Sentinela de Bronze e nado em correnteza.',
    highlights: [
      '✦ Missão I: Derrote a Sentinela de Bronze para desbloquear o Arpão de Ancoragem',
      '✦ Tanque de mergulho com shader de caústicas e correnteza física',
      '✦ Barreira de coral rachado guardando um Baú de Relíquias'
    ]
  },
  coral: {
    badge: 'SETOR VERTICAL · CORAIS CRISTALINOS',
    title: 'Galeria dos Corais de Vidro',
    desc: 'Catedral vertical de corais quebradiços, correntes ascendentes e Medusas Abissais flutuantes perfeitas para encadear pogo jumps no ar.',
    highlights: [
      '✦ Missão II: Absorva o Propulsor de Cavitação no topo da galeria',
      '✦ Prismas de Coral blindados que disparam feixes aparavéis e refletíveis',
      '✦ Parede secreta revelada pelo Sino de Ressonância guardando Fragmento de Casco'
    ]
  },
  aqueduct: {
    badge: 'CÂMARA DRENÁVEL EM TEMPO REAL',
    title: 'Aquedutos de Bronze',
    desc: 'Imensa cisterna mecânica governada pela Válvula Principal. Alterne o nível da água ao vivo para transformar túneis inundados em corredores secos e liberar passagens inferiores.',
    highlights: [
      '✦ Missão III: Drene os Aquedutos para desbloquear o Sino de Ressonância',
      '✦ Degraus escaláveis nos dois poços + Atalho Loop-Back direto ao Hub',
      '✦ Cilindro de O₂ Permanente (+35 Oxigênio Máx) e Baú Submerso'
    ]
  },
  fossa: {
    badge: 'ARENA DO SUBCHEFE · 1º FAROL',
    title: 'Fossa do 1º Farol Abissal',
    desc: 'Coliseu submerso guardado pelo Guardião do Aqueduto Abissal — um colosso de bronze com 5 padrões de ataque, saltos sísmicos com ondas de choque e Fúria Abissal na Fase 2.',
    highlights: [
      '✦ Missão IV: Vença o Guardião e restaure o 1º Farol Abissal',
      '✦ Recompensa: Escafandro de Pressão + abertura do Portão do Santuário',
      '✦ Combate técnico que recompensa Parry, Pogo e Foco de Pressão'
    ]
  },
  sanctuary: {
    badge: '6º BIOMA · CÂMARA DO CHEFE FINAL',
    title: 'Santuário do Leviatã',
    desc: 'A grande catedral de três arcos no coração da cidadela. Enfrente O Leviatã de Bronze — uma serpente mecânica colossal de 9 segmentos que ondula pelo salão disparando tempestades sonar.',
    highlights: [
      '✦ Missão V: Silencie O Leviatã de Bronze e liberte A Cidadela Submersa',
      '✦ Arena vertical com âncoras de bronze para combates aéreos intensos',
      '✦ Tesouro Real do Leviatã e encerramento épico da expedição'
    ]
  }
};

document.querySelectorAll('.biome-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.biome;
    const data = BIOMES[key];
    if (!data) return;
    document.querySelectorAll('.biome-tab').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById('biome-badge').textContent = data.badge;
    document.getElementById('biome-title').textContent = data.title;
    document.getElementById('biome-desc').textContent = data.desc;
    const ul = document.getElementById('biome-highlights');
    ul.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
  });
});

// Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCap = document.getElementById('lightbox-cap');
document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lbImg.src = item.dataset.src;
    lbImg.alt = item.dataset.cap || '';
    lbCap.textContent = item.dataset.cap || '';
    lightbox.hidden = false;
  });
});
document.getElementById('lightbox-close')?.addEventListener('click', () => { lightbox.hidden = true; });
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.hidden = true; });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox && !lightbox.hidden) lightbox.hidden = true; });

// Download confirmation toast
const toast = document.getElementById('download-toast');
let toastTimer = null;
['hero-download-btn', 'main-download-btn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    if (!toast) return;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
  });
});
