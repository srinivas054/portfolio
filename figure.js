// illustration.js — Flat illustrated avatar (anime-portfolio style) based on reference photo
// Sequence: idle stand -> laptop rises into hands -> typing loop
(function () {
  const mountId = 'figureWrap';
  const mount = document.getElementById(mountId) || document.querySelector('.figure-wrap');
  if (!mount) return;

  const svg = `
  <svg viewBox="0 0 520 720" xmlns="http://www.w3.org/2000/svg" id="srinivas-illo" style="width:100%;height:100%;overflow:visible;">
    <defs>
      <linearGradient id="bgGlow" cx="50%" cy="35%" r="60%" gradientUnits="objectBoundingBox">
        <stop offset="0%" stop-color="#3ee8df" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#3ee8df" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="shirtGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6b3640"/>
        <stop offset="100%" stop-color="#4a2530"/>
      </linearGradient>
      <linearGradient id="shirtShade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000" stop-opacity="0.22"/>
        <stop offset="50%" stop-color="#000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0.22"/>
      </linearGradient>
      <linearGradient id="pantsGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6b7484"/>
        <stop offset="100%" stop-color="#4d5564"/>
      </linearGradient>
      <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#d9a374"/>
        <stop offset="100%" stop-color="#c08a5c"/>
      </linearGradient>
      <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#241c16"/>
        <stop offset="100%" stop-color="#120d09"/>
      </linearGradient>
      <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#3ee8df" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#3ee8df" stop-opacity="0"/>
      </radialGradient>
      <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <!-- ambient glow behind figure -->
    <ellipse cx="260" cy="280" rx="240" ry="260" fill="url(#bgGlow)"/>

    <!-- ground ring -->
    <ellipse class="srn-ring" cx="260" cy="660" rx="120" ry="16" fill="none" stroke="#3ee8df" stroke-width="2" opacity="0.4"/>
    <ellipse cx="260" cy="660" rx="120" ry="16" fill="url(#ringGlow)" opacity="0.5"/>

    <!-- floating particles -->
    <g class="srn-particles" fill="#3ee8df">
      <circle class="srn-p p1" cx="80" cy="220" r="5"/>
      <circle class="srn-p p2" cx="440" cy="260" r="4" fill="#a78bfa"/>
      <circle class="srn-p p3" cx="60" cy="420" r="4" fill="#ff6fb0"/>
      <circle class="srn-p p4" cx="460" cy="440" r="5"/>
      <circle class="srn-p p5" cx="100" cy="540" r="3" fill="#a78bfa"/>
      <circle class="srn-p p6" cx="420" cy="170" r="3"/>
    </g>

    <!-- ===== CHARACTER GROUP ===== -->
    <g id="srn-character" transform="translate(260,330)">
      <!-- subtle idle bob applied via CSS to this whole group -->
      <g class="srn-bob">

        <!-- ===== LEGS ===== -->
        <g class="srn-legs">
          <!-- left leg -->
          <path d="M -38 160 L -46 320 L -50 320 L -52 332 L -28 332 L -32 320 L -22 320 L -16 162 Z" fill="url(#pantsGrad)"/>
          <path d="M -38 160 L -46 320 L -50 320 L -52 332 L -28 332 L -32 320 L -22 320 L -16 162 Z" fill="#000" opacity="0.08"/>
          <!-- crease line -->
          <line x1="-34" y1="170" x2="-38" y2="316" stroke="#000" stroke-opacity="0.15" stroke-width="2"/>
          <!-- right leg -->
          <path d="M 8 162 L 14 320 L 24 320 L 20 332 L 44 332 L 42 320 L 38 320 L 30 160 Z" fill="url(#pantsGrad)"/>
          <line x1="26" y1="170" x2="28" y2="316" stroke="#000" stroke-opacity="0.12" stroke-width="2"/>

          <!-- shoes (added per request) -->
          <g class="srn-shoe-l">
            <path d="M -54 332 Q -56 346 -44 348 L -8 348 Q -2 348 -2 340 Q -2 332 -10 330 L -30 326 Q -42 322 -50 326 Z" fill="#1c2740"/>
            <path d="M -54 332 L -2 332" stroke="#3ee8df" stroke-width="2" opacity="0.7"/>
            <ellipse cx="-28" cy="348" rx="26" ry="4" fill="#000" opacity="0.25"/>
          </g>
          <g class="srn-shoe-r">
            <path d="M 18 332 Q 16 346 28 348 L 64 348 Q 70 348 70 340 Q 70 332 62 330 L 42 326 Q 30 322 22 326 Z" fill="#1c2740"/>
            <path d="M 18 332 L 70 332" stroke="#3ee8df" stroke-width="2" opacity="0.7"/>
            <ellipse cx="44" cy="348" rx="26" ry="4" fill="#000" opacity="0.25"/>
          </g>
        </g>

        <!-- ===== TORSO / SHIRT ===== -->
        <path d="M -42 -10 Q -50 60 -40 162 L 32 162 Q 42 60 36 -10 Q 20 -32 0 -32 Q -22 -32 -42 -10 Z" fill="url(#shirtGrad)"/>
        <path d="M -42 -10 Q -50 60 -40 162 L 32 162 Q 42 60 36 -10 Q 20 -32 0 -32 Q -22 -32 -42 -10 Z" fill="url(#shirtShade)"/>
        <!-- placket -->
        <line x1="-3" y1="-20" x2="-3" y2="158" stroke="#2e161c" stroke-width="2" opacity="0.6"/>
        <!-- buttons -->
        <circle cx="-3" cy="6" r="2" fill="#1c0d10"/>
        <circle cx="-3" cy="40" r="2" fill="#1c0d10"/>
        <circle cx="-3" cy="74" r="2" fill="#1c0d10"/>
        <circle cx="-3" cy="108" r="2" fill="#1c0d10"/>
        <circle cx="-3" cy="142" r="2" fill="#1c0d10"/>
        <!-- collar -->
        <path d="M -20 -28 L -2 -10 L -8 -34 Z" fill="#5a2e38"/>
        <path d="M 20 -28 L 2 -10 L 8 -34 Z" fill="#3f1f27"/>
        <!-- waistband -->
        <rect x="-42" y="150" width="84" height="12" rx="2" fill="#23222a"/>

        <!-- ===== ARMS (pivot groups for animation) ===== -->
        <g class="srn-arm-left">
          <path d="M -38 -8 Q -62 30 -64 78 Q -65 96 -56 100 L -44 96 Q -50 60 -34 6 Z" fill="url(#shirtGrad)"/>
          <!-- rolled sleeve cuff -->
          <path d="M -64 78 Q -66 96 -56 100 L -44 96 Q -48 88 -58 84 Z" fill="#7a3f4a"/>
          <!-- forearm skin -->
          <g class="srn-forearm-left">
            <path d="M -58 92 Q -68 118 -64 142 Q -62 150 -52 150 Q -46 150 -46 142 Q -50 116 -46 96 Z" fill="url(#skinGrad)"/>
            <!-- hand -->
            <ellipse class="srn-hand-l" cx="-54" cy="150" rx="11" ry="9" fill="url(#skinGrad)"/>
          </g>
        </g>

        <g class="srn-arm-right">
          <path d="M 34 -8 Q 60 28 64 76 Q 66 94 56 98 L 44 94 Q 48 58 30 6 Z" fill="url(#shirtGrad)"/>
          <path d="M 64 76 Q 66 94 56 98 L 44 94 Q 48 86 58 82 Z" fill="#3f1f27"/>
          <g class="srn-forearm-right">
            <path d="M 58 90 Q 70 114 66 140 Q 64 148 54 148 Q 48 148 48 140 Q 52 114 46 94 Z" fill="url(#skinGrad)"/>
            <!-- watch -->
            <rect x="44" y="118" width="18" height="10" rx="3" fill="#22312a"/>
            <rect x="47" y="120" width="12" height="6" rx="2" fill="#3a5246"/>
            <ellipse class="srn-hand-r" cx="58" cy="148" rx="11" ry="9" fill="url(#skinGrad)"/>
          </g>
        </g>

        <!-- ===== NECK + HEAD ===== -->
        <rect x="-12" y="-44" width="24" height="22" rx="8" fill="url(#skinGrad)"/>
        <g transform="translate(0,-88)">
          <!-- head base -->
          <ellipse cx="0" cy="0" rx="40" ry="46" fill="url(#skinGrad)"/>
          <!-- ears -->
          <ellipse cx="-38" cy="4" rx="7" ry="11" fill="url(#skinGrad)"/>
          <ellipse cx="38" cy="4" rx="7" ry="11" fill="url(#skinGrad)"/>

          <!-- beard (full jaw, like reference) -->
          <path d="M -32 8 Q -34 38 -10 48 Q 0 52 10 48 Q 34 38 32 8 Q 30 30 18 38 Q 8 44 0 44 Q -8 44 -18 38 Q -30 30 -32 8 Z" fill="#1c140f" opacity="0.92"/>
          <!-- mustache -->
          <path d="M -14 18 Q 0 24 14 18 Q 14 22 0 26 Q -14 22 -14 18 Z" fill="#1c140f" opacity="0.9"/>

          <!-- face front (skin showing through beard outline trim) -->
          <path d="M -28 -4 Q -30 6 -24 14 L -20 4 Z" fill="url(#skinGrad)" opacity="0"/>

          <!-- eyebrows -->
          <path d="M -24 -14 Q -16 -19 -8 -15" stroke="#1c140f" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M 8 -15 Q 16 -19 24 -14" stroke="#1c140f" stroke-width="4" fill="none" stroke-linecap="round"/>

          <!-- eyes -->
          <ellipse class="srn-eye srn-eye-l" cx="-16" cy="-4" rx="5.5" ry="6.5" fill="#1c140f"/>
          <ellipse class="srn-eye srn-eye-r" cx="16" cy="-4" rx="5.5" ry="6.5" fill="#1c140f"/>
          <circle cx="-14" cy="-6" r="1.6" fill="#fff" opacity="0.85"/>
          <circle cx="18" cy="-6" r="1.6" fill="#fff" opacity="0.85"/>

          <!-- nose -->
          <path d="M -2 0 Q -5 10 -2 14 Q 0 16 3 14" stroke="#a8754f" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.7"/>

          <!-- smile -->
          <path class="srn-mouth" d="M -10 26 Q 0 32 10 26" stroke="#3a1f18" stroke-width="2.5" fill="none" stroke-linecap="round"/>

          <!-- hair: back volume -->
          <path d="M -42 -6 Q -46 -52 0 -58 Q 46 -52 42 -6 Q 40 -20 30 -32 Q 16 -46 0 -46 Q -16 -46 -30 -32 Q -40 -20 -42 -6 Z" fill="url(#hairGrad)"/>
          <!-- side coverage -->
          <path d="M -42 -6 Q -44 10 -36 18 Q -34 4 -34 -8 Z" fill="url(#hairGrad)"/>
          <path d="M 42 -6 Q 44 10 36 18 Q 34 4 34 -8 Z" fill="url(#hairGrad)"/>
          <!-- swept-up front quiff (signature detail from photo) -->
          <path d="M -28 -38 Q -20 -62 -2 -64 Q -8 -50 -10 -38 Z" fill="url(#hairGrad)"/>
          <path d="M -10 -42 Q -2 -66 14 -62 Q 4 -50 2 -38 Z" fill="url(#hairGrad)"/>
          <path d="M 4 -40 Q 14 -60 28 -52 Q 16 -44 14 -34 Z" fill="url(#hairGrad)"/>
          <path d="M -32 -30 Q -38 -46 -28 -54 Q -26 -42 -24 -32 Z" fill="url(#hairGrad)"/>
        </g>
      </g>
    </g>

    <!-- ===== LAPTOP (rises in front of torso during sequence) ===== -->
    <g id="srn-laptop" class="srn-laptop" transform="translate(260,498)">
      <g class="srn-laptop-inner">
        <path d="M -58 0 L 58 0 L 50 14 L -50 14 Z" fill="#1c2740"/>
        <path d="M -52 -2 L 52 -2 L 52 -56 L -52 -56 Z" fill="#15203a" transform="rotate(-6)"/>
        <path d="M -47 -8 L 47 -8 L 47 -50 L -47 -50 Z" fill="#3ee8df" opacity="0.85" transform="rotate(-6)" filter="url(#softGlow)"/>
        <path d="M -47 -8 L 47 -8 L 47 -50 L -47 -50 Z" fill="none" stroke="#0a0e17" stroke-width="1" transform="rotate(-6)"/>
      </g>
    </g>
  </svg>`;

  mount.innerHTML = svg;

  // ===== Inject animation CSS =====
  const style = document.createElement('style');
  style.textContent = `
    #srn-character { animation: srnBob 3.2s ease-in-out infinite; }
    @keyframes srnBob {
      0%, 100% { transform: translate(260px,330px) translateY(0); }
      50% { transform: translate(260px,330px) translateY(-6px); }
    }

    .srn-eye { animation: srnBlink 4.5s infinite; transform-origin: center; }
    .srn-eye-r { animation-delay: 0.02s; }
    @keyframes srnBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(0.12); }
    }

    .srn-ring { animation: srnRingPulse 3s ease-in-out infinite; }
    @keyframes srnRingPulse {
      0%, 100% { opacity: 0.25; }
      50% { opacity: 0.5; }
    }

    .srn-p { animation: srnFloat 5s ease-in-out infinite; }
    .p1{animation-duration:4.5s;} .p2{animation-duration:5.5s;animation-delay:.4s;}
    .p3{animation-duration:5s;animation-delay:.8s;} .p4{animation-duration:6s;animation-delay:.2s;}
    .p5{animation-duration:4.8s;animation-delay:1.1s;} .p6{animation-duration:5.3s;animation-delay:.6s;}
    @keyframes srnFloat {
      0%, 100% { transform: translateY(0); opacity: 0.6; }
      50% { transform: translateY(-18px); opacity: 1; }
    }

    /* ===== Sequence: arms + laptop ===== */
    #srn-laptop {
      opacity: 0;
      transform-box: fill-box;
      transform-origin: center;
      transform: translate(260px,498px) scale(0.3) translateY(40px);
      animation: srnLaptopIn 16s ease-in-out infinite;
    }
    @keyframes srnLaptopIn {
      0%   { opacity: 0; transform: translate(260px,498px) scale(0.3) translateY(40px); }
      22%  { opacity: 0; transform: translate(260px,498px) scale(0.3) translateY(40px); }
      32%  { opacity: 1; transform: translate(260px,498px) scale(1) translateY(0px); }
      95%  { opacity: 1; transform: translate(260px,498px) scale(1) translateY(0px); }
      100% { opacity: 1; transform: translate(260px,498px) scale(1) translateY(0px); }
    }

    .srn-laptop-inner { animation: srnTypeGlow 1.4s ease-in-out infinite; animation-delay: 5.2s; }
    @keyframes srnTypeGlow {
      0%, 100% { filter: brightness(1); }
      50% { filter: brightness(1.35); }
    }

    .srn-arm-left {
      transform-box: fill-box; transform-origin: 95% 5%;
      animation: srnArmLeft 16s ease-in-out infinite;
    }
    .srn-arm-right {
      transform-box: fill-box; transform-origin: 5% 5%;
      animation: srnArmRight 16s ease-in-out infinite;
    }
    @keyframes srnArmLeft {
      0%, 22% { transform: rotate(0deg); }
      32%, 95% { transform: rotate(-26deg); }
      100% { transform: rotate(0deg); }
    }
    @keyframes srnArmRight {
      0%, 22% { transform: rotate(0deg); }
      32%, 95% { transform: rotate(26deg); }
      100% { transform: rotate(0deg); }
    }

    .srn-forearm-left {
      transform-box: fill-box; transform-origin: 80% 8%;
      animation: srnForearmL 16s ease-in-out infinite;
    }
    .srn-forearm-right {
      transform-box: fill-box; transform-origin: 20% 8%;
      animation: srnForearmR 16s ease-in-out infinite;
    }
    @keyframes srnForearmL {
      0%, 22%  { transform: rotate(0deg); }
      32%, 95% { transform: rotate(-66deg); }
      100%     { transform: rotate(0deg); }
    }
    @keyframes srnForearmR {
      0%, 22%  { transform: rotate(0deg); }
      32%, 95% { transform: rotate(66deg); }
      100%     { transform: rotate(0deg); }
    }

    .srn-hand-l, .srn-hand-r {
      animation: srnTypeTap 0.55s ease-in-out infinite;
      animation-delay: 5.2s;
      transform-box: fill-box; transform-origin: center;
    }
    .srn-hand-r { animation-delay: 5.45s; }
    @keyframes srnTypeTap {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(2.5px); }
    }

    @media (prefers-reduced-motion: reduce) {
      #srn-character, .srn-eye, .srn-ring, .srn-p, #srn-laptop, .srn-laptop-inner, .srn-arm-left, .srn-arm-right, .srn-forearm-left, .srn-forearm-right {
        animation: none !important;
      }
      #srn-laptop { opacity: 1; transform: translate(260px,498px) scale(1); }
    }
  `;
  document.head.appendChild(style);

  // ===== Optional: drag to gently rotate (Y-skew) for interactivity parity with old version =====
  const svgEl = mount.querySelector('#srinivas-illo');
  let isDragging = false, startX = 0, currentTilt = 0, targetTilt = 0;
  mount.style.cursor = 'grab';
  mount.addEventListener('pointerdown', (e) => { isDragging = true; startX = e.clientX; mount.style.cursor = 'grabbing'; });
  window.addEventListener('pointerup', () => { isDragging = false; mount.style.cursor = 'grab'; targetTilt = 0; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    targetTilt = Math.max(-8, Math.min(8, dx * 0.08));
  });
  function tiltLoop() {
    currentTilt += (targetTilt - currentTilt) * 0.12;
    if (svgEl) svgEl.style.transform = `perspective(800px) rotateY(${currentTilt}deg)`;
    requestAnimationFrame(tiltLoop);
  }
  tiltLoop();
})();