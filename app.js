// ============ ICONS ============
const ICONS = {
  server:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><circle cx="7" cy="6.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="7" cy="17.5" r="0.9" fill="currentColor" stroke="none"/></svg>',
  router:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="14" width="20" height="7" rx="1.5"/><path d="M7 14V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"/><circle cx="7" cy="17.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="12" cy="17.5" r="0.9" fill="currentColor" stroke="none"/></svg>',
  client:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>',
  cable:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="9" width="8" height="6" rx="3"/><rect x="14" y="9" width="8" height="6" rx="3"/><path d="M10 12h4"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z"/></svg>',
  shieldcheck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M16 16l2-2M19 19l2-2"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15 14.2c2.4.4 4.5 2.4 4.9 5.8"/></svg>',
  cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17a4 4 0 0 1-.5-7.97A5 5 0 0 1 16.5 8 4.5 4.5 0 0 1 17 17H7z"/></svg>',
  terminal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="4" width="19" height="16" rx="1.8"/><path d="M6.5 9l3 3-3 3M12.5 15h5"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="1.8"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>',
  building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>',
  landmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-6 9 6"/><path d="M4 10h16v9H4z"/><path d="M9 19v-7M15 19v-7"/></svg>',
  graduation:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8l10-4 10 4-10 4-10-4z"/><path d="M6 10v5c0 2 3 3.5 6 3.5s6-1.5 6-3.5v-5"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3L2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 3.5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z"/></svg>',
  fileshare:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>',
  radio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  printer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="8" width="14" height="7" rx="1"/><path d="M7 8V4h10v4M7 15v4h10v-4"/></svg>',
  backup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v12M7 11l5 5 5-5"/><path d="M5 19h14"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach(el => {
  const name = el.getAttribute('data-icon');
  if (ICONS[name]) el.innerHTML = ICONS[name];
});

// ============ THREE.JS PARTICLE NETWORK ============
(function initThreeBackground() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('three-bg');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.z = 300;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Dashboard telemetry aesthetic: more visible, brighter, aligned
  const COUNT = 90;
  const SPREAD = 560;
  const LINE_DIST = 120;

  const positions = [];
  const velocities = [];
  const dotGeo = new THREE.BufferGeometry();
  const posArr = new Float32Array(COUNT * 3);

  for (let i = 0; i < COUNT; i++) {
    const x = (Math.random() - 0.5) * SPREAD;
    const y = (Math.random() - 0.5) * SPREAD;
    const z = (Math.random() - 0.5) * 220;
    positions.push(x, y, z);
    posArr[i * 3] = x;
    posArr[i * 3 + 1] = y;
    posArr[i * 3 + 2] = z;
    velocities.push(
      (Math.random() - 0.5) * 0.25,
      (Math.random() - 0.5) * 0.25,
      (Math.random() - 0.5) * 0.08
    );
  }

  dotGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  const dotMat = new THREE.PointsMaterial({
    color: 0x00e0ff, size: 2.4, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const dots = new THREE.Points(dotGeo, dotMat);
  scene.add(dots);

  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00e0ff, transparent: true, opacity: 0.22,
    blending: THREE.AdditiveBlending, depthWrite: false
  });

  let lines = null;

  function updateLines() {
    if (lines) scene.remove(lines);
    const linePositions = [];
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < LINE_DIST) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);
  }

  let frameCount = 0;
  function animate() {
    requestAnimationFrame(animate);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] += velocities[i * 3];
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];
      for (let a = 0; a < 3; a++) {
        const lim = a === 2 ? 100 : SPREAD / 2;
        if (Math.abs(positions[i * 3 + a]) > lim) velocities[i * 3 + a] *= -1;
      }
      posArr[i * 3] = positions[i * 3];
      posArr[i * 3 + 1] = positions[i * 3 + 1];
      posArr[i * 3 + 2] = positions[i * 3 + 2];
    }
    dotGeo.attributes.position.needsUpdate = true;
    frameCount++;
    if (frameCount % 3 === 0) updateLines();
    scene.rotation.y += 0.0004;
    renderer.render(scene, camera);
  }

  updateLines();
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

// ============ GSAP SLIDE ANIMATIONS ============
const PRESENTER_COLOR = {
  Oris: 'var(--c1)',
  Lolo: 'var(--c2)',
  Juan: 'var(--c3)',
  Vale: 'var(--c4)',
  Mati: 'var(--c5)'
};

const slides = Array.from(document.querySelectorAll('.slide'));
const total = slides.length;
let current = 0;
const fragState = {};
const fill = document.getElementById('trace-fill');
const dot = document.getElementById('trace-dot');
const hudSection = document.getElementById('hud-section');
const hudCount = document.getElementById('hud-count');
const hudPresenter = document.getElementById('hud-presenter');
const fragHint = document.getElementById('fragHint');

function pad(n) { return n < 10 ? '0' + n : '' + n; }
function fragsOf(i) { return Array.from(slides[i].querySelectorAll('.fragment')); }

function applyFragments(i) {
  const frags = fragsOf(i);
  const revealed = fragState[i] || 0;
  frags.forEach((f, idx) => {
    const shouldReveal = idx < revealed;
    const wasRevealed = f.classList.contains('revealed');
    f.classList.toggle('revealed', shouldReveal);
    if (shouldReveal && !wasRevealed && typeof gsap !== 'undefined') {
      gsap.fromTo(f, { opacity: 0, y: 14, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' });
    }
  });
  return frags;
}

function updateFragHint(i) {
  const frags = fragsOf(i);
  if (!frags.length) { fragHint.style.display = 'none'; fragHint.innerHTML = ''; return; }
  const revealed = fragState[i] || 0;
  fragHint.style.display = 'flex';
  const dots = frags.map((_, idx) => `<span class="fdot ${idx < revealed ? 'on' : ''}"></span>`).join('');
  const label = revealed < frags.length ? 'clic para revelar el siguiente paso' : 'paso a paso completo';
  fragHint.innerHTML = dots + `<span class="flabel">${label}</span>`;
}

function animateSlideIn(slideEl) {
  if (typeof gsap === 'undefined') { slideEl.style.opacity = 1; return; }
  const tl = gsap.timeline();
  tl.fromTo(slideEl, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
  const eyebrow = slideEl.querySelector('.eyebrow');
  if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 0.12);
  const title = slideEl.querySelector('.title');
  if (title) tl.fromTo(title, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.18);
  const lead = slideEl.querySelector('.lead');
  if (lead) tl.fromTo(lead, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.28);
  const cards = slideEl.querySelectorAll('.card, .img-card, .toc-row, .chip');
  if (cards.length) {
    tl.fromTo(cards, { opacity: 0, y: 18, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out' }, 0.34);
  }
  const lists = slideEl.querySelectorAll('.plainlist li');
  if (lists.length) {
    tl.fromTo(lists, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, 0.28);
  }
}

function render() {
  slides.forEach((s, i) => {
    const isActive = i === current;
    const wasActive = s.classList.contains('active');
    s.classList.toggle('active', isActive);
    if (isActive && !wasActive) animateSlideIn(s);
  });
  applyFragments(current);
  updateFragHint(current);
  const pct = total > 1 ? (current / (total - 1)) * 100 : 0;
  if (typeof gsap !== 'undefined') {
    gsap.to(fill, { width: pct + '%', duration: 0.6, ease: 'power3.out' });
    gsap.to(dot, { left: pct + '%', duration: 0.6, ease: 'power3.out' });
  } else {
    fill.style.width = pct + '%';
    dot.style.left = pct + '%';
  }
  hudSection.textContent = slides[current].getAttribute('data-section');
  hudCount.textContent = pad(current + 1) + ' / ' + total;
  const presenter = slides[current].getAttribute('data-presenter');
  if (presenter) {
    hudPresenter.style.display = 'inline-flex';
    hudPresenter.textContent = presenter;
    const c = PRESENTER_COLOR[presenter] || 'var(--muted)';
    hudPresenter.style.color = c;
    hudPresenter.style.borderColor = c;
  } else {
    hudPresenter.style.display = 'none';
  }
}

function next() {
  const frags = fragsOf(current);
  const revealed = fragState[current] || 0;
  if (revealed < frags.length) {
    fragState[current] = revealed + 1;
    applyFragments(current);
    updateFragHint(current);
    return;
  }
  if (current < total - 1) {
    current++;
    fragState[current] = 0;
    render();
  }
}

function prev() {
  const revealed = fragState[current] || 0;
  if (revealed > 0) {
    fragState[current] = revealed - 1;
    applyFragments(current);
    updateFragHint(current);
    return;
  }
  if (current > 0) {
    current--;
    fragState[current] = fragsOf(current).length;
    render();
  }
}

function goTo(i) {
  current = Math.max(0, Math.min(total - 1, i));
  fragState[current] = fragsOf(current).length;
  render();
}

document.getElementById('nextBtn').addEventListener('click', e => { e.stopPropagation(); next(); });
document.getElementById('prevBtn').addEventListener('click', e => { e.stopPropagation(); prev(); });
document.getElementById('fsBtn').addEventListener('click', e => {
  e.stopPropagation();
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  else document.exitFullscreen();
});

document.addEventListener('keydown', e => {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') goTo(0);
  else if (e.key === 'End') goTo(total - 1);
  else if (e.key.toLowerCase() === 'f') {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen();
  }
});

document.body.addEventListener('click', e => {
  if (e.target.closest('.nav-btn') || e.target.closest('.fs-btn')) return;
  const x = e.clientX, w = window.innerWidth;
  if (x > w / 2) next(); else prev();
});

render();

// ============ INFRASTRUCTURE ANIMATIONS ============
function initNetworkAnimations() {
  if (typeof gsap === 'undefined') return;

  // Cliente-Servidor Animation
  const csPackets = document.querySelectorAll('.cs-packet');
  if (csPackets.length) {
    const server = { x: 200, y: 180 };
    const clients = [
      { x: 80, y: 80 }, { x: 320, y: 80 },
      { x: 80, y: 280 }, { x: 320, y: 280 },
      { x: 200, y: 40 }
    ];
    
    csPackets.forEach((p, i) => {
      const c = clients[i];
      gsap.timeline({ repeat: -1, delay: i * 0.4 })
        .set(p, { attr: { cx: c.x, cy: c.y }, opacity: 1 })
        .to(p, { attr: { cx: server.x, cy: server.y }, duration: 0.8, ease: "power1.inOut" })
        .to(p, { opacity: 0, duration: 0.1 })
        .to(p, { opacity: 1, duration: 0.1 }, "+=0.3") // processing time
        .to(p, { attr: { cx: c.x, cy: c.y }, duration: 0.8, ease: "power1.inOut" })
        .to(p, { opacity: 0, duration: 0.1 })
        .to({}, { duration: 1 }); // wait before next request
    });
  }

  // P2P Animation
  const p2pPackets = document.querySelectorAll('.p2p-packet');
  if (p2pPackets.length) {
    const nodes = [
      { x: 200, y: 50 }, { x: 330, y: 130 },
      { x: 280, y: 280 }, { x: 120, y: 280 }, { x: 70, y: 130 }
    ];
    
    // Each packet travels randomly between nodes
    p2pPackets.forEach((p, i) => {
      const tl = gsap.timeline({ repeat: -1, delay: i * 0.6 });
      let currentIdx = i;
      
      for(let j=0; j<4; j++) {
        let nextIdx = (currentIdx + Math.floor(Math.random() * 4) + 1) % nodes.length;
        if(j===0) {
          tl.set(p, { attr: { cx: nodes[currentIdx].x, cy: nodes[currentIdx].y }, opacity: 1 });
        } else {
          tl.to(p, { opacity: 1, duration: 0.1 });
        }
        tl.to(p, { attr: { cx: nodes[nextIdx].x, cy: nodes[nextIdx].y }, duration: 1.2, ease: "none" })
          .to(p, { opacity: 0, duration: 0.1 })
          .to({}, { duration: 0.4 });
        currentIdx = nextIdx;
      }
    });
  }
}

// Start animations after a brief delay to ensure DOM is ready
setTimeout(initNetworkAnimations, 500);
