const WHATSAPP_NUMBER = '919004080764';
const EMAIL_ADDRESS = 'aaakashjaiii9004@gmail.com';

// Main Showreel + 17 sample clips
const VIDEOS = [
  { id: 0,  file: 'Portfolio.mp4',            title: 'Main Showreel — 4UxTHUNDER',  category: 'featured', label: 'Showreel', size: '51.7 MB', role: 'Lead Edit · Sound · Color · Flow', tools: ['Premiere Pro', 'After Effects', 'Sound Design'], note: 'Official main portfolio showreel with full audio.' },
  { id: 1,  file: 'Sample Media Clip 1.mp4',  title: 'Clip 01 — BGMI Reel Opener',  category: 'bgmi',     label: 'BGMI',     size: '15.8 MB', role: 'Lead Edit · Pacing · Hook',     tools: ['Premiere Pro', 'Sound Design'],   note: 'Primary showreel opener built for immediate retention.' },
  { id: 2,  file: 'Sample Media Clip 2.mp4',  title: 'Clip 02 — Fast Cut Sequence', category: 'reels',    label: 'Reels',    size: '10.1 MB', role: 'Cut · Transitions · Rhythm',     tools: ['Premiere Pro', 'CapCut'],         note: 'Short-form cut paced for Reels & Shorts retention.' },
  { id: 3,  file: 'Sample Media Clip 3.mp4',  title: 'Clip 03 — Clutch Highlight',  category: 'bgmi',     label: 'BGMI',     size: '12.1 MB', role: 'Montage · Sync · Grade',         tools: ['Premiere Pro', 'After Effects'],  note: 'High-energy esports moment from your media vault.' },
  { id: 4,  file: 'Sample Media Clip 4.mp4',  title: 'Clip 04 — Momentum Cut',      category: 'featured', label: 'Featured', size: '9.6 MB',  role: 'Edit · Flow · Transitions',      tools: ['Premiere Pro'],                   note: 'Smooth transition sequence with crisp timing.' },
  { id: 5,  file: 'Sample Media Clip 5.mp4',  title: 'Clip 05 — Creator B-Roll',    category: 'reels',    label: 'Reels',    size: '7.1 MB',  role: 'B-Roll · Pacing · Captions',     tools: ['CapCut', 'Premiere Pro'],         note: 'Tight storytelling cut suited for creator reels.' },
  { id: 6,  file: 'Sample Media Clip 6.mp4',  title: 'Clip 06 — Teaser Hook',       category: 'bgmi',     label: 'BGMI',     size: '3.4 MB',  role: 'Hook · SFX · Timing',            tools: ['Premiere Pro'],                   note: 'Short teaser hook engineered for quick replay.' },
  { id: 7,  file: 'Sample Media Clip 7.mp4',  title: 'Clip 07 — Beat-Sync Flow',    category: 'reels',    label: 'Reels',    size: '7.7 MB',  role: 'Sync · Speed Ramp · Cut',        tools: ['Premiere Pro', 'CapCut'],         note: 'Rhythm-focused cut designed for audio-driven edits.' },
  { id: 8,  file: 'Sample Media Clip 8.mp4',  title: 'Clip 08 — Athlete Flow',      category: 'fitness',  label: 'Fitness',  size: '15.2 MB', role: 'Story Edit · Color · Energy',    tools: ['Premiere Pro', 'DaVinci Resolve'],note: 'Featured fitness & movement showreel sequence.' },
  { id: 9,  file: 'Sample Media Clip 9.mp4',  title: 'Clip 09 — Training Pulse',    category: 'fitness',  label: 'Fitness',  size: '5.5 MB',  role: 'Short Cut · Pacing',             tools: ['CapCut', 'Premiere Pro'],         note: 'Compact high-tempo gym & athlete clip edit.' },
  { id: 10, file: 'Sample Media Clip 10.mp4', title: 'Clip 10 — Creator Feature',   category: 'featured', label: 'Featured', size: '19.8 MB', role: 'Full Edit · Pacing · Polish',    tools: ['Premiere Pro', 'After Effects'],  note: 'Longer showcase edit demonstrating full structure.' },
  { id: 11, file: 'Sample Media Clip 11.mp4', title: 'Clip 11 — Arena Energy',      category: 'bgmi',     label: 'BGMI',     size: '11.5 MB', role: 'Montage · Impact · Grade',       tools: ['Premiere Pro'],                   note: 'Bold esports clip with strong contrast & energy.' },
  { id: 12, file: 'Sample Media Clip 12.mp4', title: 'Clip 12 — Conditioning Cut',  category: 'fitness',  label: 'Fitness',  size: '8.8 MB',  role: 'Edit · Framing · Flow',          tools: ['Premiere Pro'],                   note: 'Steady-paced athletic storytelling clip.' },
  { id: 13, file: 'Sample Media Clip 13.mp4', title: 'Clip 13 — Spotlight Edit',    category: 'featured', label: 'Featured', size: '11.4 MB', role: 'Editorial · Motion · Clean Cut', tools: ['Premiere Pro', 'DaVinci Resolve'],note: 'Clean framing and polished motion cut.' },
  { id: 14, file: 'Sample Media Clip 14.mp4', title: 'Clip 14 — Social Hook',       category: 'reels',    label: 'Reels',    size: '5.6 MB',  role: 'Retention Hook · Loop Cut',      tools: ['CapCut'],                         note: 'Built for smooth loop playback on social feeds.' },
  { id: 15, file: 'Sample Media Clip 15.mp4', title: 'Clip 15 — Sprint Frame',      category: 'fitness',  label: 'Fitness',  size: '5.9 MB',  role: 'Cut · Speed Control',            tools: ['Premiere Pro'],                   note: 'Crisp athletic sequence for promo reels.' },
  { id: 16, file: 'Sample Media Clip 16.mp4', title: 'Clip 16 — Micro Transition',  category: 'reels',    label: 'Reels',    size: '3.2 MB',  role: 'Micro Cut · Transition',         tools: ['After Effects', 'Premiere Pro'],  note: 'Fast accent clip for montage transitions.' },
  { id: 17, file: 'Sample Media Clip 17.mp4', title: 'Clip 17 — Finale Reel',       category: 'featured', label: 'Featured', size: '5.9 MB',  role: 'Closing Cut · Polish',           tools: ['Premiere Pro'],                   note: 'Closing piece wrapping up the 17-video showcase.' }
];

// Featured best-work indices (Main Showreel, Clip 01, Clip 08)
const FEATURED_INDICES = [0, 1, 8];

// Web Dev Portfolio showcase items
const DEV_PROJECTS = [
  {
    id: 'arenapulse',
    tag: 'BGMI ESPORTS HUB',
    title: 'ArenaPulse',
    theme: 'theme-cyan',
    headline: 'Custom rooms, brackets & live drops.',
    stats: ['16 teams ready', 'Match HUD UI'],
    summary: 'Concept tournament hub for Indian BGMI squads featuring clean brackets, team cards, and responsive schedules.',
    stack: ['HTML5', 'CSS Grid', 'JavaScript', 'Responsive UI'],
    features: [
      'Cyber dark-mode bracket layout engineered for fast mobile reading.',
      'Team roster cards and match status badges with zero bloat.',
      'Ready to wire directly to live streams or WhatsApp room invites.'
    ]
  },
  {
    id: 'irontrack',
    tag: 'FITNESS WEB APP',
    title: 'IronTrack',
    theme: 'theme-emerald',
    headline: 'Track lifts, PRs & daily streaks.',
    stats: ['Streak counter', 'PR dashboard'],
    summary: 'Minimal athlete training dashboard concept built for tracking workouts, personal records, and weekly consistency.',
    stack: ['JavaScript', 'LocalStorage', 'CSS Variables', 'UI/UX'],
    features: [
      'Fast mobile-first workout logging tailored for gym sessions.',
      'Instant PR highlights and habit streak tracking.',
      'Offline-ready browser storage with clean visual hierarchy.'
    ]
  },
  {
    id: 'thundercut',
    tag: 'VIDEO PORTFOLIO',
    title: 'ThunderCut Engine',
    theme: 'theme-violet',
    headline: 'Video-first creator portfolio UI.',
    stats: ['17 local videos', 'Cinema lightbox'],
    summary: 'Custom dark esports portfolio architecture built for editors and creators who want instant video playback and WhatsApp conversion.',
    stack: ['HTML5 Video', 'Range Streaming', 'Lightbox UX', 'Accessibility'],
    features: [
      'Curated best-work-first showcase paired with a filterable 17-video vault.',
      'Grid & List toggle plus keyboard-navigable full-screen player.',
      'One-click WhatsApp and Gmail inquiry flow built right in.'
    ]
  },
  {
    id: 'senslab',
    tag: 'BGMI / FPS UTILITY',
    title: 'SensLab',
    theme: 'theme-orange',
    headline: 'Sensitivity & gyro reference lab.',
    stats: ['Gyro & ADS', 'Instant preset'],
    summary: 'Clean utility concept helping BGMI and FPS players save, compare, and share sensitivity and HUD presets.',
    stack: ['JavaScript', 'Presets Logic', 'Dark Theme', 'Fast Load'],
    features: [
      'Simple comparison cards for ADS, camera, and gyroscope profiles.',
      'Copyable share codes and clean mobile layout.',
      'Designed with crisp monospace numeric readouts.'
    ]
  }
];

function videoUrl(filename) {
  if (filename === 'Portfolio.mp4') return 'videos/Portfolio.mp4';
  return `videos/${filename.replace(/ /g, '-X0')}`;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

// Header scroll style
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
}, { passive: true });

// Hero Showreel Monitor
const heroVideo = document.getElementById('heroVideo');
const heroTabs = Array.from(document.querySelectorAll('.m-tab'));
const heroCounter = document.getElementById('heroCounter');
const heroPrevBtn = document.getElementById('heroPrevBtn');
const heroNextBtn = document.getElementById('heroNextBtn');
const soundToggle = document.getElementById('soundToggle');
const heroExpandBtn = document.getElementById('heroExpandBtn');

let heroIndex = 0;

function updateSoundUi() {
  const soundOn = !heroVideo.muted;
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  soundToggle.innerHTML = soundOn ? '&#128266; Sound ON' : '&#128263; Tap for Sound';
  soundToggle.classList.toggle('hud-btn-cyan', soundOn);
}

function tryPlayHeroWithSoundFallback() {
  heroVideo.muted = false;
  updateSoundUi();
  const playPromise = heroVideo.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Browsers block unmuted autoplay before first interaction; start muted and unmute on first click
      heroVideo.muted = true;
      updateSoundUi();
      heroVideo.play().catch(() => {});
    });
  }
}

function setHeroClip(index) {
  heroIndex = (index + VIDEOS.length) % VIDEOS.length;
  const clip = VIDEOS[heroIndex];
  const wasMuted = heroVideo.muted;
  heroVideo.src = videoUrl(clip.file);
  heroVideo.muted = wasMuted;
  heroVideo.play().catch(() => {});
  heroCounter.textContent = heroIndex === 0 ? 'MAIN REEL' : `CLIP ${pad2(heroIndex)} / ${VIDEOS.length - 1}`;

  heroTabs.forEach((tab) => {
    const match = Number(tab.dataset.index) === heroIndex;
    tab.classList.toggle('is-active', match);
    tab.setAttribute('aria-selected', String(match));
  });
}

heroTabs.forEach((tab) => tab.addEventListener('click', () => {
  heroVideo.muted = false;
  updateSoundUi();
  setHeroClip(Number(tab.dataset.index));
}));
heroPrevBtn.addEventListener('click', () => setHeroClip(heroIndex - 1));
heroNextBtn.addEventListener('click', () => setHeroClip(heroIndex + 1));

soundToggle.addEventListener('click', () => {
  heroVideo.muted = !heroVideo.muted;
  updateSoundUi();
  if (!heroVideo.muted) heroVideo.play().catch(() => {});
});

// Clicking anywhere on the monitor screen unmutes & plays if muted
heroVideo.addEventListener('click', () => {
  if (heroVideo.muted) {
    heroVideo.muted = false;
    updateSoundUi();
    heroVideo.play().catch(() => {});
  } else if (heroVideo.paused) {
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
});

tryPlayHeroWithSoundFallback();

heroExpandBtn.addEventListener('click', () => openVideoModal(heroIndex));

// Render Featured Showcase (Best Work First)
const featuredGrid = document.getElementById('featuredGrid');
FEATURED_INDICES.forEach((idx) => {
  const clip = VIDEOS[idx];
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'feat-card reveal';
  card.innerHTML = `
    <div class="feat-media">
      <video src="${videoUrl(clip.file)}#t=1.0" muted loop playsinline preload="metadata"></video>
      <div class="feat-overlay" aria-hidden="true"></div>
      <span class="feat-tag">${clip.label.toUpperCase()} · #${pad2(clip.id)}</span>
      <span class="feat-play">&#9654; PLAY</span>
    </div>
    <div class="feat-body">
      <span class="feat-role">${clip.role}</span>
      <h3>${clip.title}</h3>
      <p>${clip.note}</p>
      <div class="feat-tools">
        ${clip.tools.map((t) => `<span class="tool-chip">${t}</span>`).join('')}
      </div>
    </div>
  `;
  const v = card.querySelector('video');
  card.addEventListener('mouseenter', () => v.play().catch(() => {}));
  card.addEventListener('mouseleave', () => v.pause());
  card.addEventListener('click', () => openVideoModal(idx));
  featuredGrid.appendChild(card);
});

// Render Full 17-Video Vault
const videoGrid = document.getElementById('videoGrid');
const filterBtns = Array.from(document.querySelectorAll('#videoFilters .filter-pill'));
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');

function renderVault(filter = 'all') {
  const list = filter === 'all' ? VIDEOS : VIDEOS.filter((v) => v.category === filter);
  videoGrid.innerHTML = '';

  list.forEach((clip) => {
    const realIndex = VIDEOS.findIndex((v) => v.id === clip.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'video-card';
    card.innerHTML = `
      <div class="video-thumb">
        <video src="${videoUrl(clip.file)}#t=0.8" muted loop playsinline preload="metadata"></video>
        <span class="cat-badge">${clip.label}</span>
        <span class="index-badge">#${pad2(clip.id)}</span>
      </div>
      <div class="video-body">
        <h3>${clip.title}</h3>
        <span class="video-file">${clip.role} · ${clip.size}</span>
      </div>
    `;
    const v = card.querySelector('video');
    card.addEventListener('mouseenter', () => v.play().catch(() => {}));
    card.addEventListener('mouseleave', () => v.pause());
    card.addEventListener('click', () => openVideoModal(realIndex));
    videoGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderVault(btn.dataset.filter);
  });
});

gridViewBtn.addEventListener('click', () => {
  videoGrid.classList.remove('is-list');
  gridViewBtn.classList.add('is-active');
  listViewBtn.classList.remove('is-active');
});

listViewBtn.addEventListener('click', () => {
  videoGrid.classList.add('is-list');
  listViewBtn.classList.add('is-active');
  gridViewBtn.classList.remove('is-active');
});

// Render Web Dev Portfolio
const devGrid = document.getElementById('devGrid');
DEV_PROJECTS.forEach((project) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'dev-card reveal';
  card.innerHTML = `
    <div class="dev-mock ${project.theme}" aria-hidden="true">
      <div class="mock-bar">
        <div class="mock-dots"><span></span><span></span><span></span></div>
        <span class="mock-tag">${project.tag}</span>
      </div>
      <div>
        <div class="mock-headline">${project.headline}</div>
      </div>
      <div class="mock-stats">
        <span class="mock-pill">${project.stats[0]}</span>
        <span class="mock-pill">${project.stats[1]}</span>
      </div>
    </div>
    <div class="dev-body">
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="tech-tags">
        ${project.stack.map((s) => `<span class="tool-chip">${s}</span>`).join('')}
      </div>
    </div>
  `;
  card.addEventListener('click', () => openDevModal(project));
  devGrid.appendChild(card);
});

// Video Lightbox Modal
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalVideoCategory = document.getElementById('modalVideoCategory');
const modalVideoTitle = document.getElementById('modalVideoTitle');
const modalVideoDesc = document.getElementById('modalVideoDesc');
const modalVideoIndex = document.getElementById('modalVideoIndex');
const modalClipStrip = document.getElementById('modalClipStrip');
const modalPrevBtn = document.getElementById('modalPrevBtn');
const modalNextBtn = document.getElementById('modalNextBtn');

let activeModalIndex = 0;

function buildModalStrip() {
  modalClipStrip.innerHTML = '';
  VIDEOS.forEach((clip, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'strip-btn';
    btn.textContent = `#${pad2(clip.id)}`;
    btn.addEventListener('click', () => loadModalClip(idx));
    modalClipStrip.appendChild(btn);
  });
}

function loadModalClip(index) {
  activeModalIndex = (index + VIDEOS.length) % VIDEOS.length;
  const clip = VIDEOS[activeModalIndex];
  modalVideo.src = videoUrl(clip.file);
  modalVideo.play().catch(() => {});
  modalVideoCategory.textContent = `${clip.label.toUpperCase()} · ${clip.role}`;
  modalVideoTitle.textContent = clip.title;
  modalVideoDesc.textContent = `${clip.file} · ${clip.size} · ${clip.note}`;
  modalVideoIndex.textContent = `${pad2(activeModalIndex + 1)} / ${VIDEOS.length}`;

  Array.from(modalClipStrip.querySelectorAll('.strip-btn')).forEach((b, i) => {
    const active = i === activeModalIndex;
    b.classList.toggle('is-active', active);
    if (active) b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
}

function openVideoModal(index) {
  heroVideo.pause();
  videoModal.hidden = false;
  document.body.style.overflow = 'hidden';
  loadModalClip(index);
}

function closeVideoModal() {
  videoModal.hidden = true;
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  document.body.style.overflow = '';
  heroVideo.play().catch(() => {});
}

modalPrevBtn.addEventListener('click', () => loadModalClip(activeModalIndex - 1));
modalNextBtn.addEventListener('click', () => loadModalClip(activeModalIndex + 1));

// Web Dev Modal
const devModal = document.getElementById('devModal');
const devModalTag = document.getElementById('devModalTag');
const devModalTitle = document.getElementById('devModalTitle');
const devModalSub = document.getElementById('devModalSub');
const devModalDesc = document.getElementById('devModalDesc');
const devModalFeatures = document.getElementById('devModalFeatures');

function openDevModal(project) {
  devModalTag.textContent = project.tag;
  devModalTitle.textContent = project.title;
  devModalSub.textContent = project.stack.join(' · ');
  devModalDesc.textContent = project.summary;
  devModalFeatures.innerHTML = project.features.map((f) => `<li>${f}</li>`).join('');
  devModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDevModal() {
  devModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-close="videoModal"]').forEach((el) => el.addEventListener('click', closeVideoModal));
document.querySelectorAll('[data-close="devModal"]').forEach((el) => el.addEventListener('click', closeDevModal));

window.addEventListener('keydown', (e) => {
  if (!videoModal.hidden) {
    if (e.key === 'Escape') closeVideoModal();
    if (e.key === 'ArrowLeft') loadModalClip(activeModalIndex - 1);
    if (e.key === 'ArrowRight') loadModalClip(activeModalIndex + 1);
  } else if (!devModal.hidden && e.key === 'Escape') {
    closeDevModal();
  }
});

// Direct WhatsApp + Gmail Contact Form
const contactForm = document.getElementById('contactForm');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const formHint = document.getElementById('formHint');

function buildInquiry() {
  const name = document.getElementById('senderName').value.trim();
  const service = document.getElementById('serviceType').value;
  const details = document.getElementById('projectDetails').value.trim();
  if (!name || !details) {
    formHint.textContent = 'Please enter your name and short project details first.';
    formHint.style.color = '#00e5ff';
    return null;
  }
  const message = `Hi Akash (4UxTHUNDER),\n\nMy name is ${name}.\nI need: ${service}.\n\nDetails:\n${details}`;
  return { name, service, message };
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = buildInquiry();
  if (!data) return;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  formHint.textContent = 'Opening WhatsApp with your message ready!';
  formHint.style.color = '#86efac';
});

sendEmailBtn.addEventListener('click', () => {
  const data = buildInquiry();
  if (!data) return;
  const subject = encodeURIComponent(`4UxTHUNDER Inquiry — ${data.service} (${data.name})`);
  const body = encodeURIComponent(data.message);
  window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  formHint.textContent = 'Opening your email app addressed to aaakashjaiii9004@gmail.com.';
  formHint.style.color = '#86efac';
});

// Init + Scroll Reveal
buildModalStrip();
renderVault('all');

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}
