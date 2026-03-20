/* ============================================
   🎂 BIRTHDAY WEBSITE - MAIN APP CONTROLLER
   Complete Integration & Polish
   ============================================ */

// === APP CONFIGURATION ===
const APP_CONFIG = {
  // Personalization
  birthdayPerson: "My Love",
  subtitle: "Today marks another beautiful chapter in your amazing journey. May this year bring you endless joy, love, and all the happiness your heart can hold! 💕",
  birthdayDate: new Date(2026, 2, 21), // March 21, 2026 (Month is 0-indexed)
  
  // Particles
  particles: ['💖', '✨', '🌟', '💫', '🎀', '🎈', '💝', '🦋', '🌸', '🎊'],
  
  // Animation speeds
  typingSpeed: 80,
  
  // Blow detection
  blowThreshold: 130,
  blowDuration: 300,
  blowFrequencyMax: 500,
  
  // Feature flags
  enableMicrophone: true,
  enableSound: true,
  enableParticles: true,
  showLoadingScreen: true
};

// === APP STATE ===
const AppState = {
  // Core state
  isLoaded: false,
  isCandleLit: true,
  
  // Microphone
  isMicEnabled: false,
  isListening: false,
  audioContext: null,
  analyser: null,
  mediaStream: null,
  blowStartTime: null,
  blowDetectionId: null,
  
  // 3D Cake
  cake3D: null,
  
  // UI
  currentSection: 'hero',
  isDarkMode: false,
  isSoundEnabled: true,
  isMobileMenuOpen: false,
  
  // Confetti
  confettiParticles: [],
  animationFrameId: null,
  
  // Preferences (persisted)
  preferences: {
    theme: 'light',
    sound: true,
    reducedMotion: false
  }
};

// === DOM ELEMENTS CACHE ===
let DOM = {};

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎂 Birthday App: Initializing...');
  
  // Cache DOM elements
  cacheDOM();
  
  // Load preferences
  loadPreferences();
  
  // Check for reduced motion preference
  checkReducedMotion();
  
  // Initialize loading screen
  if (APP_CONFIG.showLoadingScreen) {
    initLoadingScreen();
  } else {
    hideLoadingScreen();
    initApp();
  }
});

// === CACHE DOM ELEMENTS ===
function cacheDOM() {
  DOM = {
    // Loading
    loadingScreen: document.getElementById('loadingScreen'),
    loadingProgress: document.getElementById('loadingProgress'),
    
    // Cursor & Effects
    cursorGlow: document.getElementById('cursorGlow'),
    particles: document.getElementById('particles'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    
    // Header
    header: document.getElementById('header'),
    mainNav: document.getElementById('mainNav'),
    mobileNav: document.getElementById('mobileNav'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    themeToggle: document.getElementById('themeToggle'),
    soundToggle: document.getElementById('soundToggle'),
    
    // Mic
    micBanner: document.getElementById('micBanner'),
    micBannerClose: document.getElementById('micBannerClose'),
    enableMicBtn: document.getElementById('enableMicBtn'),
    skipMicBtn: document.getElementById('skipMicBtn'),
    micIndicatorHeader: document.getElementById('micIndicatorHeader'),
    blowVisualizer: document.getElementById('blowVisualizer'),
    blowInstructions: document.getElementById('blowInstructions'),
    birthdaySong: document.getElementById('birthdaySong'),
    
    // Hero
    heroName: document.getElementById('heroName'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    blowCandleBtn: document.getElementById('blowCandleBtn'),
    rotateCakeBtn: document.getElementById('rotateCakeBtn'),
    relightBtn: document.getElementById('relightBtn'),
    candleStatus: document.getElementById('candleStatus'),
    cakeCanvas: document.getElementById('cakeCanvas'),
    
    // Countdown
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    
    // Modals
    wishModal: document.getElementById('wishModal'),
    closeModal: document.getElementById('closeModal'),
    modalConfetti: document.getElementById('modalConfetti'),
    
    // Other
    scrollProgress: document.getElementById('scrollProgress'),
    backToTop: document.getElementById('backToTop'),
    celebrateBtn: document.getElementById('celebrateBtn'),
    toastContainer: document.getElementById('toastContainer'),
    celebrationOverlay: document.getElementById('celebrationOverlay')
  };
  
  console.log('✅ DOM elements cached');
}

// === LOADING SCREEN ===
function initLoadingScreen() {
  let progress = 0;
  const loadingInterval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadingInterval);
      
      setTimeout(() => {
        hideLoadingScreen();
        initApp();
      }, 500);
    }
    
    if (DOM.loadingProgress) {
      DOM.loadingProgress.style.width = `${progress}%`;
    }
  }, 200);
}

function hideLoadingScreen() {
  if (DOM.loadingScreen) {
    DOM.loadingScreen.classList.add('hidden');
    setTimeout(() => {
      DOM.loadingScreen.style.display = 'none';
    }, 500);
  }
}

// === MAIN INITIALIZATION ===
function initApp() {
  console.log('🎂 Birthday App: Starting...');
  
  // Core features
  init3DCake();
  initCursorGlow();
  initParticles();
  initTypewriter();
  initCountdown();
  
  // UI features
  initThemeToggle();
  initSoundToggle();
  initMobileMenu();
  initScrollProgress();
  initBackToTop();
  initNavHighlight();
  initSmoothScroll();
  initRevealAnimations();
  
  // Interactive features
  initMicrophoneBanner();
  initCandleInteraction();
  initCelebrationButton();
  initTiltEffect();
  
  // Event listeners
  initEventListeners();
  
  // Mark as loaded
  AppState.isLoaded = true;
  document.body.classList.add('loaded');
  
  console.log('✅ Birthday App: Ready!');
  showToast('Welcome! 🎂 Happy Birthday!', 'success');
}

// === 3D CAKE ===
function init3DCake() {
  if (typeof BirthdayCake3D !== 'undefined' && DOM.cakeCanvas) {
    try {
      AppState.cake3D = new BirthdayCake3D('cakeCanvas');
      console.log('✅ 3D Cake initialized');
    } catch (error) {
      console.error('❌ 3D Cake error:', error);
    }
  }
}

// === CURSOR GLOW ===
function initCursorGlow() {
  if (!DOM.cursorGlow) return;
  
  // Only on devices with fine pointer (mouse)
  if (window.matchMedia('(pointer: fine)').matches && !AppState.preferences.reducedMotion) {
    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    // Smooth follow effect
    function animateCursor() {
      const dx = mouseX - currentX;
      const dy = mouseY - currentY;
      
      currentX += dx * 0.1;
      currentY += dy * 0.1;
      
      DOM.cursorGlow.style.left = `${currentX}px`;
      DOM.cursorGlow.style.top = `${currentY}px`;
      
      requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
  } else {
    DOM.cursorGlow.style.display = 'none';
  }
}

// === FLOATING PARTICLES ===
function initParticles() {
  if (!DOM.particles || !APP_CONFIG.enableParticles || AppState.preferences.reducedMotion) return;
  
  const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = APP_CONFIG.particles[Math.floor(Math.random() * APP_CONFIG.particles.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${16 + Math.random() * 20}px`;
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particle.style.opacity = 0.6 + Math.random() * 0.4;
    
    DOM.particles.appendChild(particle);
    
    // Remove after animation
    const duration = parseFloat(particle.style.animationDuration) * 1000;
    setTimeout(() => particle.remove(), duration + 2000);
  };
  
  // Initial particles
  for (let i = 0; i < 10; i++) {
    setTimeout(createParticle, i * 300);
  }
  
  // Continuous particles
  setInterval(createParticle, 3000);
}

// === TYPEWRITER EFFECT ===
function initTypewriter() {
  if (!DOM.heroName || !DOM.heroSubtitle) return;
  
  const name = APP_CONFIG.birthdayPerson;
  const subtitle = APP_CONFIG.subtitle;
  
  let nameIndex = 0;
  let subtitleIndex = 0;
  
  const typeName = () => {
    if (nameIndex < name.length) {
      DOM.heroName.textContent += name.charAt(nameIndex);
      nameIndex++;
      setTimeout(typeName, APP_CONFIG.typingSpeed);
    } else {
      DOM.heroName.classList.add('typed');
      setTimeout(typeSubtitle, 500);
    }
  };
  
  const typeSubtitle = () => {
    if (subtitleIndex < subtitle.length) {
      DOM.heroSubtitle.textContent += subtitle.charAt(subtitleIndex);
      subtitleIndex++;
      setTimeout(typeSubtitle, 25);
    }
  };
  
  // Start after a delay
  setTimeout(typeName, 800);
}

// === COUNTDOWN TIMER ===
function initCountdown() {
  function updateCountdown() {
    const now = new Date();
    let targetDate = new Date(APP_CONFIG.birthdayDate);
    
    // If birthday passed, show celebration or next year
    if (now > targetDate) {
      const isBirthdayToday = 
        now.getDate() === targetDate.getDate() && 
        now.getMonth() === targetDate.getMonth();
      
      if (isBirthdayToday) {
        // It's birthday today!
        if (DOM.days) DOM.days.textContent = '🎉';
        if (DOM.hours) DOM.hours.textContent = '🎂';
        if (DOM.minutes) DOM.minutes.textContent = '🎁';
        if (DOM.seconds) DOM.seconds.textContent = '✨';
        return;
      }
      
      // Set to next year
      targetDate.setFullYear(targetDate.getFullYear() + 1);
    }
    
    const diff = targetDate - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    if (DOM.days) DOM.days.textContent = String(days).padStart(2, '0');
    if (DOM.hours) DOM.hours.textContent = String(hours).padStart(2, '0');
    if (DOM.minutes) DOM.minutes.textContent = String(minutes).padStart(2, '0');
    if (DOM.seconds) DOM.seconds.textContent = String(seconds).padStart(2, '0');
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// === THEME TOGGLE ===
function initThemeToggle() {
  if (!DOM.themeToggle) return;
  
  // Apply saved theme
  const savedTheme = AppState.preferences.theme;
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
  AppState.isDarkMode = savedTheme === 'dark';
  
  DOM.themeToggle.addEventListener('click', () => {
    const newTheme = AppState.isDarkMode ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    AppState.isDarkMode = !AppState.isDarkMode;
    AppState.preferences.theme = newTheme;
    
    updateThemeIcon(newTheme);
    savePreferences();
    
    showToast(`${newTheme === 'dark' ? '🌙' : '☀️'} ${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode enabled`);
  });
}

function updateThemeIcon(theme) {
  const icon = DOM.themeToggle?.querySelector('.theme-icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// === SOUND TOGGLE ===
function initSoundToggle() {
  if (!DOM.soundToggle) return;
  
  updateSoundIcon();
  
  DOM.soundToggle.addEventListener('click', () => {
    AppState.isSoundEnabled = !AppState.isSoundEnabled;
    AppState.preferences.sound = AppState.isSoundEnabled;
    
    updateSoundIcon();
    savePreferences();
    
    showToast(`🔊 Sound ${AppState.isSoundEnabled ? 'enabled' : 'disabled'}`);
  });
}

function updateSoundIcon() {
  const icon = DOM.soundToggle?.querySelector('.sound-icon');
  if (icon) {
    icon.textContent = AppState.isSoundEnabled ? '🔊' : '🔇';
  }
}

// === MOBILE MENU ===
function initMobileMenu() {
  if (!DOM.mobileMenuBtn || !DOM.mobileNav) return;
  
  DOM.mobileMenuBtn.addEventListener('click', () => {
    AppState.isMobileMenuOpen = !AppState.isMobileMenuOpen;
    
    DOM.mobileMenuBtn.classList.toggle('active', AppState.isMobileMenuOpen);
    DOM.mobileMenuBtn.setAttribute('aria-expanded', AppState.isMobileMenuOpen);
    
    DOM.mobileNav.classList.toggle('active', AppState.isMobileMenuOpen);
    DOM.mobileNav.setAttribute('aria-hidden', !AppState.isMobileMenuOpen);
    
    document.body.style.overflow = AppState.isMobileMenuOpen ? 'hidden' : '';
  });
  
  // Close on link click
  DOM.mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      DOM.mobileMenuBtn.classList.remove('active');
      DOM.mobileNav.classList.remove('active');
      DOM.mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      AppState.isMobileMenuOpen = false;
    });
  });
  
  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && AppState.isMobileMenuOpen) {
      DOM.mobileMenuBtn.click();
    }
  });
}

// === SCROLL PROGRESS ===
function initScrollProgress() {
  if (!DOM.scrollProgress) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    DOM.scrollProgress.style.width = `${progress}%`;
  }, { passive: true });
}

// === BACK TO TOP ===
function initBackToTop() {
  if (!DOM.backToTop) return;
  
  window.addEventListener('scroll', () => {
    DOM.backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  
  DOM.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// === NAV HIGHLIGHT ===
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 140;
    let currentSection = 'hero';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('data-section') === currentSection
      );
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('load', updateActiveNav);
  updateActiveNav();
}

// === SMOOTH SCROLL ===
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// === REVEAL ANIMATIONS ===
function initRevealAnimations() {
  if (AppState.preferences.reducedMotion) return;
  
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  revealElements.forEach(el => observer.observe(el));
}

// === MICROPHONE BANNER ===
function initMicrophoneBanner() {
  if (!APP_CONFIG.enableMicrophone) {
    DOM.micBanner?.classList.add('hidden');
    return;
  }
  
  // Show banner
  setTimeout(() => {
    DOM.micBanner?.classList.remove('hidden');
  }, 2000);
  
  // Enable button
  DOM.enableMicBtn?.addEventListener('click', async () => {
    DOM.enableMicBtn.disabled = true;
    DOM.enableMicBtn.innerHTML = '<span>Enabling...</span>';
    
    try {
      await enableMicrophone();
      hideMicBanner();
      showToast('🎤 Microphone enabled! Blow to extinguish the candle.', 'success');
    } catch (error) {
      console.error('Mic error:', error);
      DOM.enableMicBtn.disabled = false;
      DOM.enableMicBtn.innerHTML = '<span class="btn-icon">🎤</span><span>Try Again</span>';
      showToast('Could not access microphone. Use the blow button instead.', 'error');
    }
  });
  
  // Skip button
  DOM.skipMicBtn?.addEventListener('click', hideMicBanner);
  DOM.micBannerClose?.addEventListener('click', hideMicBanner);
}

function hideMicBanner() {
  if (DOM.micBanner) {
    DOM.micBanner.classList.add('hidden');
    setTimeout(() => {
      DOM.micBanner.style.display = 'none';
    }, 500);
  }
}

// === ENABLE MICROPHONE ===
async function enableMicrophone() {
  AppState.mediaStream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: false,
      noiseSuppression: false,
      autoGainControl: false
    }
  });
  
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  AppState.audioContext = new AudioContext();
  AppState.analyser = AppState.audioContext.createAnalyser();
  AppState.analyser.fftSize = 2048;
  AppState.analyser.smoothingTimeConstant = 0.3;
  
  const source = AppState.audioContext.createMediaStreamSource(AppState.mediaStream);
  source.connect(AppState.analyser);
  
  AppState.isMicEnabled = true;
  AppState.isListening = true;
  
  DOM.micIndicatorHeader?.classList.add('active');
  
  startBlowDetection();
  
  console.log('✅ Microphone enabled');
}

// === BLOW DETECTION ===
function startBlowDetection() {
  if (!AppState.analyser || !AppState.isCandleLit) return;
  
  const bufferLength = AppState.analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  const frequencyData = new Uint8Array(bufferLength);
  
  const detectBlow = () => {
    if (!AppState.isListening || !AppState.isCandleLit) {
      AppState.blowDetectionId = requestAnimationFrame(detectBlow);
      return;
    }
    
    AppState.analyser.getByteTimeDomainData(dataArray);
    AppState.analyser.getByteFrequencyData(frequencyData);
    
    // Calculate volume
    let sum = 0;
    for (let i = 0; i < bufferLength; i++) {
      const value = dataArray[i] - 128;
      sum += value * value;
    }
    const volume = Math.sqrt(sum / bufferLength);
    const normalizedVolume = Math.min(volume * 3, 100);
    
    // Calculate low frequency energy
    const nyquist = AppState.audioContext.sampleRate / 2;
    const lowFreqBins = Math.floor(APP_CONFIG.blowFrequencyMax / nyquist * bufferLength);
    
    let lowFreqEnergy = 0;
    for (let i = 0; i < lowFreqBins; i++) {
      lowFreqEnergy += frequencyData[i];
    }
    lowFreqEnergy = lowFreqEnergy / lowFreqBins;
    
    // Update visualizer
    updateBlowVisualizer(normalizedVolume);
    
    // Detect blow
    const isBlowing = volume > 20 && lowFreqEnergy > APP_CONFIG.blowThreshold;
    
    if (isBlowing) {
      DOM.micIndicatorHeader?.classList.add('listening');
      DOM.blowVisualizer?.classList.add('active');
      
      if (!AppState.blowStartTime) {
        AppState.blowStartTime = Date.now();
      } else if (Date.now() - AppState.blowStartTime >= APP_CONFIG.blowDuration) {
        blowOutCandle();
        AppState.blowStartTime = null;
      }
    } else {
      DOM.micIndicatorHeader?.classList.remove('listening');
      DOM.blowVisualizer?.classList.remove('active');
      AppState.blowStartTime = null;
    }
    
    AppState.blowDetectionId = requestAnimationFrame(detectBlow);
  };
  
  detectBlow();
}

function updateBlowVisualizer(volume) {
  if (!DOM.blowVisualizer) return;
  
  const bars = DOM.blowVisualizer.querySelectorAll('.visualizer-bar');
  const normalized = Math.min(volume / 50, 1);
  
  bars.forEach((bar, index) => {
    const offset = Math.abs(index - 2) * 0.15;
    const height = 8 + (normalized * 22) * (1 - offset);
    bar.style.height = `${height}px`;
    bar.style.background = normalized > 0.6 ? 'var(--success)' : normalized > 0.3 ? 'var(--accent)' : 'var(--primary)';
  });
}

// === CANDLE INTERACTION ===
function initCandleInteraction() {
  // Blow button
  DOM.blowCandleBtn?.addEventListener('click', blowOutCandle);
  
  // Rotate button
  DOM.rotateCakeBtn?.addEventListener('click', () => {
    if (AppState.cake3D) {
      AppState.cake3D.toggleAutoRotate();
      showToast('🔄 Auto-rotation toggled');
    }
  });
  
  // Relight button
  DOM.relightBtn?.addEventListener('click', relightCandle);
  
  // Mic indicator toggle
  DOM.micIndicatorHeader?.addEventListener('click', toggleMicrophone);
}

async function toggleMicrophone() {
  if (AppState.isMicEnabled) {
    // Disable
    if (AppState.blowDetectionId) {
      cancelAnimationFrame(AppState.blowDetectionId);
    }
    if (AppState.mediaStream) {
      AppState.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (AppState.audioContext) {
      AppState.audioContext.close();
    }
    
    AppState.isMicEnabled = false;
    AppState.isListening = false;
    DOM.micIndicatorHeader?.classList.remove('active', 'listening');
    showToast('🎤 Microphone disabled');
  } else {
    // Enable
    try {
      await enableMicrophone();
      showToast('🎤 Microphone enabled');
    } catch (error) {
      showToast('Could not enable microphone', 'error');
    }
  }
}

// === BLOW OUT CANDLE ===
function blowOutCandle() {
  if (!AppState.isCandleLit) return;
  
  console.log('🕯️ Blowing out candle...');
  AppState.isCandleLit = false;
  
  playBirthdaySong();

  
  
  // Blow out 3D candle
  if (AppState.cake3D) {
    AppState.cake3D.blowOutCandle();
  }
  
  // Update UI
  if (DOM.blowCandleBtn) DOM.blowCandleBtn.style.display = 'none';
  if (DOM.relightBtn) DOM.relightBtn.style.display = 'inline-flex';
  
  if (DOM.blowInstructions) {
    DOM.blowInstructions.classList.add('blown');
    const icon = DOM.blowInstructions.querySelector('.blow-icon');
    const text = DOM.blowInstructions.querySelector('.blow-text strong');
    const subtext = DOM.blowInstructions.querySelector('.blow-text span');
    
    if (icon) icon.textContent = '✅';
    if (text) text.textContent = 'Candle extinguished!';
    if (subtext) subtext.textContent = 'You did it! Make a wish! ✨';
  }
  
  if (DOM.candleStatus) {
    DOM.candleStatus.classList.add('extinguished');
    const icon = DOM.candleStatus.querySelector('.status-icon');
    const text = DOM.candleStatus.querySelector('.status-text');
    
    if (icon) icon.textContent = '💨';
    if (text) text.textContent = 'Candle blown out - Make your wish!';
  }
  
  // Trigger celebration
  setTimeout(() => {
    triggerConfetti();
    showWishModal();
  }, 800);
}

// === RELIGHT CANDLE ===
function relightCandle() {
  console.log('🕯️ Relighting candle...');
  AppState.isCandleLit = true;
  
  // Relight 3D candle
  if (AppState.cake3D) {
    AppState.cake3D.relightCandle();
  }
  
  // Update UI
  if (DOM.blowCandleBtn) DOM.blowCandleBtn.style.display = 'inline-flex';
  if (DOM.relightBtn) DOM.relightBtn.style.display = 'none';
  
  if (DOM.blowInstructions) {
    DOM.blowInstructions.classList.remove('blown');
    const icon = DOM.blowInstructions.querySelector('.blow-icon');
    const text = DOM.blowInstructions.querySelector('.blow-text strong');
    const subtext = DOM.blowInstructions.querySelector('.blow-text span');
    
    if (icon) icon.textContent = '💨';
    if (text) text.textContent = 'Blow to extinguish!';
    if (subtext) subtext.textContent = 'Blow on your microphone or click the button below';
  }
  
  if (DOM.candleStatus) {
    DOM.candleStatus.classList.remove('extinguished');
    const icon = DOM.candleStatus.querySelector('.status-icon');
    const text = DOM.candleStatus.querySelector('.status-text');
    
    if (icon) icon.textContent = '🕯️';
    if (text) text.textContent = 'Candle is lit - Make a wish and blow!';
  }
  
  // Restart blow detection
  if (AppState.isMicEnabled) {
    startBlowDetection();
  }
  
  showToast('🕯️ Candle relit! Try again.');
}

// === CONFETTI ===
function triggerConfetti() {
  if (!DOM.confettiCanvas) return;
  
  const canvas = DOM.confettiCanvas;
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const colors = ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#34d399', '#f472b6', '#ff0000', '#00ff00'];
  const confettiCount = 250;
  
  AppState.confettiParticles = [];
  
  for (let i = 0; i < confettiCount; i++) {
    AppState.confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 10,
      h: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      opacity: 1
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let active = 0;
    
    AppState.confettiParticles.forEach(p => {
      if (p.y < canvas.height + 50 && p.opacity > 0) {
        active++;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        
        p.y += p.speed;
        p.x += Math.sin(p.angle) * 2;
        p.angle += p.spin;
        
        if (p.y > canvas.height - 200) {
          p.opacity -= 0.02;
        }
      }
    });
    
    if (active > 0) {
      AppState.animationFrameId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  
  animate();
}

// === WISH MODAL ===
function showWishModal() {
  if (!DOM.wishModal) return;
  
  DOM.wishModal.classList.add('active');
  DOM.wishModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  
  // Add modal confetti
  addModalConfetti();
  
  // Focus trap
  const closeBtn = DOM.closeModal;
  closeBtn?.focus();
}

function closeWishModal() {
  if (!DOM.wishModal) return;
  
  DOM.wishModal.classList.remove('active');
  DOM.wishModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  
  // Clear confetti
  if (AppState.animationFrameId) {
    cancelAnimationFrame(AppState.animationFrameId);
  }
  if (DOM.confettiCanvas) {
    const ctx = DOM.confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, DOM.confettiCanvas.width, DOM.confettiCanvas.height);
  }
}

function addModalConfetti() {
  if (!DOM.modalConfetti) return;
  
  DOM.modalConfetti.innerHTML = '';
  const emojis = ['🎉', '🎊', '✨', '💖', '🌟', '🎈', '🎁', '💫'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    confetti.className = 'modal-confetti-piece';
    confetti.style.cssText = `
      position: absolute;
      font-size: ${12 + Math.random() * 16}px;
      left: ${Math.random() * 100}%;
      top: -20px;
      animation: confettiFall ${2 + Math.random() * 2}s ease-out forwards;
      animation-delay: ${Math.random() * 0.5}s;
    `;
    DOM.modalConfetti.appendChild(confetti);
  }
}

// === CELEBRATION BUTTON ===
function initCelebrationButton() {
  DOM.celebrateBtn?.addEventListener('click', () => {
    triggerMassiveCelebration();
  });
  
  DOM.closeModal?.addEventListener('click', closeWishModal);
  
  DOM.wishModal?.addEventListener('click', (e) => {
    if (e.target === DOM.wishModal) {
      closeWishModal();
    }
  });
}

function triggerMassiveCelebration() {
  console.log('🎉 Starting massive celebration!');
  
  // Play sound
  playSound('celebrate');
  
  // Trigger massive confetti
  triggerConfetti();
  
  // Show fireworks
  triggerFireworks();
  
  // Show celebration message
  showCelebrationPopup();
}

function triggerFireworks() {
  // Add firework effects
  const container = DOM.celebrationOverlay || document.body;
  container.classList.add('active');
  
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      createFirework(container);
    }, i * 300);
  }
  
  setTimeout(() => {
    container.classList.remove('active');
  }, 5000);
}

function createFirework(container) {
  const firework = document.createElement('div');
  firework.className = 'firework';
  firework.style.left = `${20 + Math.random() * 60}%`;
  firework.style.top = `${20 + Math.random() * 40}%`;
  
  container.appendChild(firework);
  
  setTimeout(() => firework.remove(), 1500);
}

function showCelebrationPopup() {
  const popup = document.createElement('div');
  popup.className = 'celebration-popup';
  popup.innerHTML = `
    <div class="celebration-popup-content glass-effect">
      <div class="popup-emoji">🎉🎂🎈</div>
      <h2>Happy Birthday!</h2>
      <p>Wishing you the most amazing year ahead!</p>
    </div>
  `;
  
  document.body.appendChild(popup);
  
  popup.addEventListener('click', () => {
    popup.classList.add('fade-out');
    setTimeout(() => popup.remove(), 300);
  });
  
  setTimeout(() => {
    popup.classList.add('fade-out');
    setTimeout(() => popup.remove(), 300);
  }, 4000);
}

// === TILT EFFECT ===
function initTiltEffect() {
  if (AppState.preferences.reducedMotion) return;
  
  const tiltElements = document.querySelectorAll('[data-tilt]');
  
  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// === SOUND ===
function playSound(type) {
  if (!AppState.isSoundEnabled) return;
  
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    if (type === 'blow') {
      // Wind/blow sound
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
      }
      
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 500;
      
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      source.start();
    } else if (type === 'celebrate') {
      // Celebration sound (ascending notes)
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.1);
        gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + i * 0.1 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.1 + 0.3);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start(audioCtx.currentTime + i * 0.1);
        osc.stop(audioCtx.currentTime + i * 0.1 + 0.4);
      });
    }
  } catch (e) {
    console.log('Sound not available');
  }
}

// === TOAST NOTIFICATIONS ===
function showToast(message, type = 'info') {
  if (!DOM.toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Close">×</button>
  `;
  
  DOM.toastContainer.appendChild(toast);
  
  // Animate in
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });
  
  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => {
    removeToast(toast);
  });
  
  // Auto remove
  setTimeout(() => removeToast(toast), 4000);
}

function removeToast(toast) {
  toast.classList.remove('show');
  toast.classList.add('hide');
  setTimeout(() => toast.remove(), 300);
}

// === PREFERENCES ===
function loadPreferences() {
  try {
    const saved = localStorage.getItem('birthday-preferences');
    if (saved) {
      AppState.preferences = { ...AppState.preferences, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.log('Could not load preferences');
  }
  
  AppState.isSoundEnabled = AppState.preferences.sound;
}

function savePreferences() {
  try {
    localStorage.setItem('birthday-preferences', JSON.stringify(AppState.preferences));
  } catch (e) {
    console.log('Could not save preferences');
  }
}

function checkReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  AppState.preferences.reducedMotion = prefersReducedMotion;
  
  if (prefersReducedMotion) {
    document.body.classList.add('reduced-motion');
  }
}

// === GLOBAL EVENT LISTENERS ===
function initEventListeners() {
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (DOM.wishModal?.classList.contains('active')) {
        closeWishModal();
      }
    }
  });
  
  // Resize handler
  window.addEventListener('resize', () => {
    if (DOM.confettiCanvas) {
      DOM.confettiCanvas.width = window.innerWidth;
      DOM.confettiCanvas.height = window.innerHeight;
    }
  });
  
  // Page visibility
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (AppState.audioContext?.state === 'running') {
        AppState.audioContext.suspend();
      }
    } else {
      if (AppState.audioContext?.state === 'suspended') {
        AppState.audioContext.resume();
      }
    }
  });
  
  // Reset preferences button
  document.getElementById('resetPrefsBtn')?.addEventListener('click', () => {
    localStorage.removeItem('birthday-preferences');
    location.reload();
  });
}

// === EXPORT FOR GLOBAL ACCESS ===
window.BirthdayApp = {
  triggerConfetti,
  triggerMassiveCelebration,
  showToast,
  blowOutCandle,
  relightCandle
};

console.log('🎂 Birthday App Script Loaded');

// === BLOW SOUND ===
function playBirthdaySong() {
  if (!DOM.birthdaySong) return;

  try {
    DOM.birthdaySong.currentTime = 0;
    DOM.birthdaySong.play().catch(() => {
      console.log('Birthday song could not autoplay');
    });
  } catch (error) {
    console.log('Birthday song error:', error);
  }
}