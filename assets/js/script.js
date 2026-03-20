/* ============================================
   🎂 BIRTHDAY WEBSITE - MAIN SCRIPT
   With Automatic Microphone Blow Detection
   FIXED VERSION
   ============================================ */

// === CONFIGURATION ===
const CONFIG = {
  birthdayPerson: "My Love",
  subtitle: "Today marks another beautiful chapter in your amazing journey. May this year bring you endless joy, love, and all the happiness your heart can hold! 💕",
  birthdayDate: new Date(2025, 0, 15),
  particles: ['💖', '✨', '🌟', '💫', '🎀', '🎈', '💝', '🦋'],
  typingSpeed: 80,
  blowThreshold: 130,
  blowDuration: 300,
  blowFrequencyMax: 500
};

// === STATE ===
let state = {
  cake3D: null,
  isCandleLit: true,
  isMicEnabled: false,
  isListening: false,
  audioContext: null,
  analyser: null,
  microphone: null,
  mediaStream: null,
  blowStartTime: null,
  confettiParticles: [],
  animationFrameId: null,
  blowDetectionId: null
};

// === WAIT FOR DOM TO BE READY ===
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎂 Birthday Website Loaded!');
  
  // Initialize everything
  init();
});

// === MAIN INIT FUNCTION ===
function init() {
  // Get all DOM elements first
  const elements = getElements();
  
  // Check if elements exist
  console.log('📦 Elements loaded:', {
    micBanner: !!elements.micBanner,
    enableMicBtn: !!elements.enableMicBtn,
    skipMicBtn: !!elements.skipMicBtn,
    blowCandleBtn: !!elements.blowCandleBtn
  });
  
  // Initialize components
  initCake3D();
  initCursorGlow(elements);
  initParticles(elements);
  initTypewriter(elements);
  initThemeToggle(elements);
  initCountdown(elements);
  initRippleEffect();
  
  // Setup event listeners DIRECTLY
  setupMicBannerEvents(elements);
  setupCakeEvents(elements);
  setupModalEvents(elements);
  
  // Show mic banner (don't auto-check permission, let user click)
  showMicBanner(elements);
}

// === GET ALL DOM ELEMENTS ===
function getElements() {
  return {
    cursorGlow: document.getElementById('cursorGlow'),
    particles: document.getElementById('particles'),
    heroName: document.getElementById('heroName'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    blowCandleBtn: document.getElementById('blowCandleBtn'),
    rotateCakeBtn: document.getElementById('rotateCakeBtn'),
    relightBtn: document.getElementById('relightBtn'),
    blowInstructions: document.getElementById('blowInstructions'),
    blowVisualizer: document.getElementById('blowVisualizer'),
    candleStatus: document.getElementById('candleStatus'),
    wishModal: document.getElementById('wishModal'),
    closeModal: document.getElementById('closeModal'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    themeToggle: document.getElementById('themeToggle'),
    micBanner: document.getElementById('micBanner'),
    enableMicBtn: document.getElementById('enableMicBtn'),
    skipMicBtn: document.getElementById('skipMicBtn'),
    micIndicatorHeader: document.getElementById('micIndicatorHeader'),
    countdown: {
      days: document.getElementById('days'),
      hours: document.getElementById('hours'),
      minutes: document.getElementById('minutes'),
      seconds: document.getElementById('seconds')
    }
  };
}

// === SHOW MIC BANNER ===
function showMicBanner(elements) {
  if (elements.micBanner) {
    elements.micBanner.classList.remove('hidden');
    console.log('🎤 Mic banner shown');
  }
}

// === SETUP MIC BANNER EVENTS ===
function setupMicBannerEvents(elements) {
  const { enableMicBtn, skipMicBtn, micBanner } = elements;
  
  // Enable Microphone Button
  if (enableMicBtn) {
    enableMicBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('🎤 Enable Mic button clicked!');
      
      // Disable button to prevent double clicks
      enableMicBtn.disabled = true;
      enableMicBtn.innerHTML = '<span>Enabling...</span>';
      
      // Enable microphone
      enableMicrophone(elements)
        .then(() => {
          console.log('✅ Microphone enabled successfully');
        })
        .catch((error) => {
          console.error('❌ Microphone error:', error);
          enableMicBtn.disabled = false;
          enableMicBtn.innerHTML = '<span>Try Again</span>';
          alert('Could not access microphone. Please allow permission or use the manual blow button.');
        });
    });
    
    console.log('✅ Enable mic button listener attached');
  } else {
    console.error('❌ Enable mic button not found!');
  }
  
  // Skip Button
  if (skipMicBtn) {
    skipMicBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('⏭️ Skip button clicked!');
      
      // Hide the banner
      if (micBanner) {
        micBanner.style.opacity = '0';
        micBanner.style.pointerEvents = 'none';
        
        setTimeout(() => {
          micBanner.classList.add('hidden');
          micBanner.style.display = 'none';
        }, 500);
      }
    });
    
    console.log('✅ Skip button listener attached');
  } else {
    console.error('❌ Skip button not found!');
  }
}

// === SETUP CAKE EVENTS ===
function setupCakeEvents(elements) {
  const { blowCandleBtn, rotateCakeBtn, relightBtn } = elements;
  
  // Blow Candle Button
  if (blowCandleBtn) {
    blowCandleBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('💨 Blow candle button clicked!');
      triggerCandleBlow(elements);
    });
    console.log('✅ Blow candle button listener attached');
  }
  
  // Rotate Cake Button
  if (rotateCakeBtn) {
    rotateCakeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('🔄 Rotate cake button clicked!');
      if (state.cake3D) {
        state.cake3D.toggleAutoRotate();
      }
    });
    console.log('✅ Rotate cake button listener attached');
  }
  
  // Relight Button
  if (relightBtn) {
    relightBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('🕯️ Relight button clicked!');
      relightCandle(elements);
    });
    console.log('✅ Relight button listener attached');
  }
}

// === SETUP MODAL EVENTS ===
function setupModalEvents(elements) {
  const { wishModal, closeModal } = elements;
  
  if (closeModal) {
    closeModal.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('❌ Close modal clicked!');
      closeWishModal(elements);
    });
  }
  
  if (wishModal) {
    wishModal.addEventListener('click', function(e) {
      if (e.target === wishModal) {
        closeWishModal(elements);
      }
    });
  }
}

// === ENABLE MICROPHONE ===
async function enableMicrophone(elements) {
  const { micBanner, micIndicatorHeader } = elements;
  
  try {
    console.log('🎤 Requesting microphone access...');
    
    // Request microphone access
    state.mediaStream = await navigator.mediaDevices.getUserMedia({ 
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      }
    });
    
    console.log('✅ Microphone access granted!');
    
    // Create audio context
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    state.audioContext = new AudioContext();
    state.analyser = state.audioContext.createAnalyser();
    state.analyser.fftSize = 2048;
    state.analyser.smoothingTimeConstant = 0.3;
    
    // Connect microphone to analyser
    state.microphone = state.audioContext.createMediaStreamSource(state.mediaStream);
    state.microphone.connect(state.analyser);
    
    state.isMicEnabled = true;
    state.isListening = true;
    
    // Update UI
    if (micIndicatorHeader) {
      micIndicatorHeader.classList.add('active');
    }
    
    // Hide banner with animation
    if (micBanner) {
      micBanner.style.opacity = '0';
      micBanner.style.pointerEvents = 'none';
      
      setTimeout(() => {
        micBanner.classList.add('hidden');
        micBanner.style.display = 'none';
      }, 500);
    }
    
    // Start continuous blow detection
    startBlowDetection(elements);
    
    console.log('🎤 Microphone enabled - Listening for blow...');
    
    return true;
    
  } catch (error) {
    console.error('❌ Microphone error:', error);
    state.isMicEnabled = false;
    
    if (micIndicatorHeader) {
      micIndicatorHeader.classList.remove('active');
    }
    
    throw error;
  }
}

// === BLOW DETECTION SYSTEM ===
function startBlowDetection(elements) {
  if (!state.analyser || !state.isCandleLit) return;
  
  const bufferLength = state.analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  const frequencyData = new Uint8Array(bufferLength);
  
  const detectBlow = () => {
    if (!state.isListening || !state.isCandleLit) {
      state.blowDetectionId = requestAnimationFrame(detectBlow);
      return;
    }
    
    // Get time domain data (volume)
    state.analyser.getByteTimeDomainData(dataArray);
    
    // Get frequency data
    state.analyser.getByteFrequencyData(frequencyData);
    
    // Calculate volume
    let sum = 0;
    for (let i = 0; i < bufferLength; i++) {
      const value = dataArray[i] - 128;
      sum += value * value;
    }
    const volume = Math.sqrt(sum / bufferLength);
    const normalizedVolume = Math.min(volume * 3, 100);
    
    // Calculate low frequency energy (blow is typically low frequency)
    const nyquist = state.audioContext.sampleRate / 2;
    const lowFreqBins = Math.floor(CONFIG.blowFrequencyMax / nyquist * bufferLength);
    
    let lowFreqEnergy = 0;
    for (let i = 0; i < lowFreqBins; i++) {
      lowFreqEnergy += frequencyData[i];
    }
    lowFreqEnergy = lowFreqEnergy / lowFreqBins;
    
    // Update visualizer
    updateVisualizer(elements, normalizedVolume, lowFreqEnergy);
    
    // Detect blow pattern (high volume + low frequency dominant)
    const isBlowing = volume > 20 && lowFreqEnergy > CONFIG.blowThreshold;
    
    if (isBlowing) {
      if (elements.micIndicatorHeader) {
        elements.micIndicatorHeader.classList.add('listening');
      }
      if (elements.blowVisualizer) {
        elements.blowVisualizer.classList.add('active');
      }
      
      if (!state.blowStartTime) {
        state.blowStartTime = Date.now();
      } else if (Date.now() - state.blowStartTime >= CONFIG.blowDuration) {
        // Sustained blow detected - extinguish candle!
        console.log('🎉 Blow detected! Extinguishing candle...');
        triggerCandleBlow(elements);
        state.blowStartTime = null;
      }
    } else {
      if (elements.micIndicatorHeader) {
        elements.micIndicatorHeader.classList.remove('listening');
      }
      if (elements.blowVisualizer) {
        elements.blowVisualizer.classList.remove('active');
      }
      state.blowStartTime = null;
    }
    
    state.blowDetectionId = requestAnimationFrame(detectBlow);
  };
  
  detectBlow();
}

function updateVisualizer(elements, volume, lowFreq) {
  if (!elements.blowVisualizer) return;
  
  const bars = elements.blowVisualizer.querySelectorAll('.visualizer-bar');
  const normalized = Math.min(volume / 50, 1);
  
  bars.forEach((bar, index) => {
    const offset = Math.abs(index - 2) * 0.15;
    const height = 8 + (normalized * 22) * (1 - offset);
    bar.style.height = `${height}px`;
    
    // Change color based on intensity
    if (normalized > 0.6) {
      bar.style.background = 'var(--success)';
    } else if (normalized > 0.3) {
      bar.style.background = 'var(--accent)';
    } else {
      bar.style.background = 'var(--primary)';
    }
  });
}

function stopBlowDetection() {
  if (state.blowDetectionId) {
    cancelAnimationFrame(state.blowDetectionId);
    state.blowDetectionId = null;
  }
}

// === TRIGGER CANDLE BLOW ===
function triggerCandleBlow(elements) {
  if (!state.isCandleLit) return;
  
  console.log('🕯️ Blowing out candle...');
  state.isCandleLit = false;
  
  // Blow out 3D cake candle
  if (state.cake3D) {
    state.cake3D.blowOutCandle();
  }
  
  // Update UI
  if (elements.blowCandleBtn) {
    elements.blowCandleBtn.style.display = 'none';
  }
  if (elements.relightBtn) {
    elements.relightBtn.style.display = 'inline-flex';
  }
  
  if (elements.blowInstructions) {
    elements.blowInstructions.classList.add('blown');
    const blowIcon = elements.blowInstructions.querySelector('.blow-icon');
    const blowTextStrong = elements.blowInstructions.querySelector('.blow-text strong');
    const blowTextSpan = elements.blowInstructions.querySelector('.blow-text span');
    
    if (blowIcon) blowIcon.textContent = '✅';
    if (blowTextStrong) blowTextStrong.textContent = 'Candle extinguished!';
    if (blowTextSpan) blowTextSpan.textContent = 'You did it! Make a wish! ✨';
  }
  
  if (elements.candleStatus) {
    elements.candleStatus.classList.add('extinguished');
    const statusIcon = elements.candleStatus.querySelector('.status-icon');
    const statusText = elements.candleStatus.querySelector('.status-text');
    
    if (statusIcon) statusIcon.textContent = '💨';
    if (statusText) statusText.textContent = 'Candle blown out - Make your wish!';
  }
  
  // Play sound
  playSound('blow');
  
  // Trigger celebration after delay
  setTimeout(() => {
    triggerConfetti(elements);
    showWishModal(elements);
  }, 800);
}

// === RELIGHT CANDLE ===
function relightCandle(elements) {
  console.log('🕯️ Relighting candle...');
  state.isCandleLit = true;
  
  // Relight 3D cake candle
  if (state.cake3D) {
    state.cake3D.relightCandle();
  }
  
  // Update UI
  if (elements.blowCandleBtn) {
    elements.blowCandleBtn.style.display = 'inline-flex';
  }
  if (elements.relightBtn) {
    elements.relightBtn.style.display = 'none';
  }
  
  if (elements.blowInstructions) {
    elements.blowInstructions.classList.remove('blown');
    const blowIcon = elements.blowInstructions.querySelector('.blow-icon');
    const blowTextStrong = elements.blowInstructions.querySelector('.blow-text strong');
    const blowTextSpan = elements.blowInstructions.querySelector('.blow-text span');
    
    if (blowIcon) blowIcon.textContent = '💨';
    if (blowTextStrong) blowTextStrong.textContent = 'Blow to extinguish!';
    if (blowTextSpan) blowTextSpan.textContent = 'Blow on your microphone or click the button below';
  }
  
  if (elements.candleStatus) {
    elements.candleStatus.classList.remove('extinguished');
    const statusIcon = elements.candleStatus.querySelector('.status-icon');
    const statusText = elements.candleStatus.querySelector('.status-text');
    
    if (statusIcon) statusIcon.textContent = '🕯️';
    if (statusText) statusText.textContent = 'Candle is lit - Make a wish and blow!';
  }
  
  // Restart blow detection
  if (state.isMicEnabled) {
    startBlowDetection(elements);
  }
}

// === INITIALIZE THREE.JS CAKE ===
function initCake3D() {
  if (typeof BirthdayCake3D !== 'undefined') {
    state.cake3D = new BirthdayCake3D('cakeCanvas');
    console.log('✅ 3D Cake initialized');
  } else {
    console.warn('⚠️ BirthdayCake3D not found');
  }
}

// === CUSTOM CURSOR GLOW ===
function initCursorGlow(elements) {
  if (!elements.cursorGlow) return;
  
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      requestAnimationFrame(() => {
        elements.cursorGlow.style.left = `${e.clientX}px`;
        elements.cursorGlow.style.top = `${e.clientY}px`;
      });
    });
  }
}

// === FLOATING PARTICLES ===
function initParticles(elements) {
  if (!elements.particles) return;
  
  const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = CONFIG.particles[Math.floor(Math.random() * CONFIG.particles.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${16 + Math.random() * 20}px`;
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    elements.particles.appendChild(particle);

    setTimeout(() => particle.remove(), 20000);
  };

  for (let i = 0; i < 15; i++) {
    setTimeout(createParticle, i * 300);
  }

  setInterval(createParticle, 2000);
}

// === TYPEWRITER EFFECT ===
function initTypewriter(elements) {
  if (!elements.heroName || !elements.heroSubtitle) return;
  
  const name = CONFIG.birthdayPerson;
  const subtitle = CONFIG.subtitle;
  
  let nameIndex = 0;
  let subtitleIndex = 0;

  const typeName = () => {
    if (nameIndex < name.length) {
      elements.heroName.textContent += name.charAt(nameIndex);
      nameIndex++;
      setTimeout(typeName, CONFIG.typingSpeed);
    } else {
      elements.heroName.classList.add('typed');
      setTimeout(typeSubtitle, 500);
    }
  };

  const typeSubtitle = () => {
    if (subtitleIndex < subtitle.length) {
      elements.heroSubtitle.textContent += subtitle.charAt(subtitleIndex);
      subtitleIndex++;
      setTimeout(typeSubtitle, 30);
    }
  };

  setTimeout(typeName, 1000);
}

// === CONFETTI SYSTEM ===
function triggerConfetti(elements) {
  if (!elements.confettiCanvas) return;
  
  const canvas = elements.confettiCanvas;
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const colors = ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#34d399', '#f472b6'];
  const confettiCount = 200;
  
  state.confettiParticles = [];
  
  for (let i = 0; i < confettiCount; i++) {
    state.confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      opacity: 1
    });
  }
  
  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    state.confettiParticles.forEach((p) => {
      if (p.y < canvas.height + 50 && p.opacity > 0) {
        activeParticles++;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        
        p.y += p.speed;
        p.x += Math.sin(p.angle) * 0.5;
        p.angle += p.spin;
        
        if (p.y > canvas.height - 100) {
          p.opacity -= 0.02;
        }
      }
    });
    
    if (activeParticles > 0) {
      state.animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  
  animateConfetti();
  addModalConfetti();
}

function addModalConfetti() {
  const container = document.getElementById('modalConfetti');
  if (!container) return;
  
  container.innerHTML = '';
  
  const emojis = ['🎉', '🎊', '✨', '💖', '🌟', '🎈'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    confetti.style.cssText = `
      position: absolute;
      font-size: ${12 + Math.random() * 16}px;
      left: ${Math.random() * 100}%;
      top: -20px;
      animation: confettiFall ${2 + Math.random() * 2}s ease-out forwards;
      animation-delay: ${Math.random() * 0.5}s;
    `;
    container.appendChild(confetti);
  }
  
  // Add keyframe if not exists
  if (!document.getElementById('confetti-keyframes')) {
    const style = document.createElement('style');
    style.id = 'confetti-keyframes';
    style.textContent = `
      @keyframes confettiFall {
        to {
          transform: translateY(500px) rotate(720deg);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// === WISH MODAL ===
function showWishModal(elements) {
  if (elements.wishModal) {
    elements.wishModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeWishModal(elements) {
  if (elements.wishModal) {
    elements.wishModal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  if (state.animationFrameId) {
    cancelAnimationFrame(state.animationFrameId);
  }
  
  if (elements.confettiCanvas) {
    const ctx = elements.confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, elements.confettiCanvas.width, elements.confettiCanvas.height);
  }
}

// === SOUND EFFECTS ===
function playSound(type) {
  const audio = document.getElementById(`${type}Sound`);
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch((e) => console.log('Audio play failed:', e));
  }
}

// === THEME TOGGLE ===
function initThemeToggle(elements) {
  if (!elements.themeToggle) return;
  
  const savedTheme = localStorage.getItem('birthday-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(elements, savedTheme);
  
  elements.themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('birthday-theme', newTheme);
    updateThemeIcon(elements, newTheme);
  });
}

function updateThemeIcon(elements, theme) {
  const icon = elements.themeToggle?.querySelector('.theme-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// === COUNTDOWN TIMER ===
function initCountdown(elements) {
  if (!elements.countdown.days) return;
  
  function updateCountdown() {
    const now = new Date();
    let targetDate = new Date(CONFIG.birthdayDate);
    
    if (now > targetDate) {
      targetDate.setFullYear(targetDate.getFullYear() + 1);
    }
    
    const diff = targetDate - now;
    
    if (diff <= 0) {
      elements.countdown.days.textContent = '🎉';
      elements.countdown.hours.textContent = '🎂';
      elements.countdown.minutes.textContent = '🎁';
      elements.countdown.seconds.textContent = '✨';
      return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    elements.countdown.days.textContent = String(days).padStart(2, '0');
    elements.countdown.hours.textContent = String(hours).padStart(2, '0');
    elements.countdown.minutes.textContent = String(minutes).padStart(2, '0');
    elements.countdown.seconds.textContent = String(seconds).padStart(2, '0');
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// === RIPPLE EFFECT ===
function initRippleEffect() {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// === WINDOW RESIZE ===
window.addEventListener('resize', () => {
  const canvas = document.getElementById('confettiCanvas');
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

// === KEYBOARD ACCESSIBILITY ===
document.addEventListener('keydown', (e) => {
  const wishModal = document.getElementById('wishModal');
  if (e.key === 'Escape' && wishModal?.classList.contains('active')) {
    closeWishModal(getElements());
  }
});

// === GENERATE BLOW SOUND WITH WEB AUDIO ===
function playBlowSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create white noise for blow sound
    const bufferSize = audioCtx.sampleRate * 0.5; // 0.5 seconds
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }
    
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    
    // Low pass filter for "woosh" effect
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;
    
    // Gain for volume envelope
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    
    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    
    source.start();
    
    console.log('🔊 Blow sound played');
  } catch (e) {
    console.log('⚠️ Could not play sound:', e);
  }
}

// Update playSound function
function playSound(type) {
  if (type === 'blow') {
    playBlowSound();
    return;
  }
  
  const audio = document.getElementById(`${type}Sound`);
  if (audio && audio.src) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}

// === SOUND EFFECTS (FIXED) ===
function playSound(type) {
  const audio = document.getElementById(`${type}Sound`);
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch((e) => {
      console.log('⚠️ Audio not available:', type);
      // Don't show error - audio files are optional
    });
  } else {
    console.log('⚠️ Audio element not found:', type);
  }
}