/* ============================================
   🖼️ GALLERY & MEMORIES - INTERACTIVE SCRIPT
   ============================================ */

// === GALLERY DATA ===
const GALLERY_DATA = {
  memories: [
    {
      id: 1,
      src: 'assets/images/1.png',
      thumb: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=200',
      title: 'First Adventure Together',
      caption: 'The day we explored the mountains and found ourselves',
      date: 'March 15, 2023',
      category: 'adventures',
      featured: true,
      favorite: true
    },
    {
      id: 2,
      src: 'assets/images/2.png',
      thumb: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=200',
      title: 'Birthday Celebration',
      caption: 'Celebrating another year of beautiful memories',
      date: 'June 20, 2023',
      category: 'celebrations',
      featured: true,
      favorite: false
    },
    {
      id: 3,
      src: 'assets/images/D.png',
      thumb: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=200',
      title: 'Sunset Walk',
      caption: 'Golden hour magic by the beach',
      date: 'July 5, 2023',
      category: 'everyday',
      featured: false,
      favorite: true
    },
    {
      id: 4,
      src: 'assets/images/A.png',
      thumb: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=200',
      title: 'Coffee Date',
      caption: 'Simple moments, infinite happiness',
      date: 'July 12, 2023',
      category: 'everyday',
      featured: false,
      favorite: false
    },
    {
      id: 5,
      src: 'assets/images/11.png',
      thumb: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=200',
      title: 'Road Trip',
      caption: 'Adventures on the open road',
      date: 'August 1, 2023',
      category: 'adventures',
      featured: true,
      favorite: true
    },
    {
      id: 6,
      src: 'assets/images/B.png',
      thumb: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=200',
      title: 'Anniversary Dinner',
      caption: 'A night to remember forever',
      date: 'September 10, 2023',
      category: 'celebrations',
      featured: true,
      favorite: true
    },
    {
      id: 7,
      src: 'assets/images/E.png',
      thumb: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      title: 'Morning Coffee',
      caption: 'Starting each day with love',
      date: 'October 3, 2023',
      category: 'everyday',
      featured: false,
      favorite: false
    },
    {
      id: 8,
      src: 'assets/images/F.png',
      thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200',
      title: 'Mountain Escape',
      caption: 'Finding peace at the summit',
      date: 'October 20, 2023',
      category: 'adventures',
      featured: false,
      favorite: true
    },
    {
      id: 9,
      src: 'assets/images/9.png',
      thumb: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=200',
      title: 'New Year Eve',
      caption: 'Welcoming new beginnings together',
      date: 'December 31, 2023',
      category: 'celebrations',
      featured: true,
      favorite: true
    },
    {
      id: 10,
      src: 'assets/images/10.png',
      thumb: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=200',
      title: 'Stargazing Night',
      caption: 'Counting stars and dreams',
      date: 'January 15, 2024',
      category: 'everyday',
      featured: false,
      favorite: true
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
      thumb: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=200',
      title: 'Party Time',
      caption: 'Dancing through the night',
      date: 'February 14, 2024',
      category: 'celebrations',
      featured: false,
      favorite: false
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
      thumb: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200',
      title: 'Lake Adventure',
      caption: 'Peaceful waters, peaceful hearts',
      date: 'March 5, 2024',
      category: 'adventures',
      featured: true,
      favorite: false
    }
  ],
  timeline: [
    {
      title: 'The day i fell in love',
      description: 'Our paths crossed for the first time. Little did we know this moment would change everything.',
      emoji: '✨',
      image: 'assets/images/1.png'
    },
    {  
      title: 'Our classroom',
      description: 'That beautiful days, when we used to talk for hours, laugh together and fight over silly things.',
      emoji: '🏔️',
      image: 'assets/images/2.png'
    },
    {
      title: 'The day i asked you for your hair',
      description: 'dont know why but but i asked for a strand of your hair. I wanted to keep a piece of you with me, a tangible reminder of the connection we shared.',
      emoji: '☀️',
      image: 'assets/images/3.png'
    },
    {
      title: 'You left School',
      description: 'When i found out you left school, i was devastated. I felt like a part of me was missing, and the thought of not seeing you every day was unbearable.',
      emoji: '💪',
      image: 'assets/images/4.png'
    },
    {
      title: 'Your New School',
      description: 'The day full of excitement and nervousness, but i was happy that i get to see you again.',
      emoji: '🎄',
      image: 'assets/images/5.png'
    },
    {
      title: 'Talks and Laughs',
      description: 'I always thought that what will i say if you ask me why this coincidence happened everyday.',
      emoji: '🎂',
      image: 'assets/images/6.png'
    },
    {
      title: 'The Happiest Day',
      description: 'The day you call me and ask me to drop you tuetion, it felt like i won everything in the world, i was so happy that i couldnt stop smiling for days.',
      emoji: '🎄',
      image: 'assets/images/7.png'
    },
    {
      title: 'The day I Hear the voice of an Angel',
      description: 'I still remember that beautiful voice and the song "Muskurane ki Wajah Tum Ho" melting in my ear and giving peace to my mind',
      emoji: '🎄',
      image: 'assets/images/8.png'
    },
    {
      title: 'The Day we separate',
      description: 'I was very dumb that i didnt undersand your situation and left you alone to hold the situaton alone.',
      emoji: '🎄',
      image: 'assets/images/9.png'
    },
    {
      title: 'A Message that changed everything',
      description: 'I got a message on instagram. it was you. My world, My Love.',
      emoji: '🎄',
      image: 'assets/images/10.png'
    },
    {
      title: 'My Dream',
      description: 'My Dream is to be with you, to be your support, to be your love, to be your everything. I want to spend my life with you and make you happy.',
      emoji: '🎄',
      image: 'assets/images/11.png'
    }

  ]
};

// === GALLERY STATE ===
let galleryState = {
  currentFilter: 'all',
  currentView: 'masonry',
  displayedItems: 8,
  currentLightboxIndex: 0,
  filteredMemories: [],
  favorites: new Set()
};

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initMobileMenu();
  initRevealAnimations();
  initCounterAnimations();
  initCarousel();
  initTimeline();
  initGallery();
  initLightbox();
  initSmoothScroll();
  initNavHighlight();
  initCelebrateButton();
  
  console.log('🖼️ Gallery initialized!');
});

// === SCROLL PROGRESS BAR ===
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

// === MOBILE MENU ===
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  
  if (!menuBtn || !mobileNav) return;
  
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close menu when clicking a link
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// === REVEAL ANIMATIONS ===
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => observer.observe(el));
}

// === COUNTER ANIMATIONS ===
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-count'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// === CAROUSEL ===
function initCarousel() {
  const trackContainer = document.querySelector('.carousel-track-container');
  const track = document.getElementById('carouselTrack');
  const indicators = document.getElementById('carouselIndicators');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  
  if (!trackContainer || !track) return;
  
  const featuredMemories = GALLERY_DATA.memories.filter(m => m.featured);
  let currentIndex = 0;

    let isDown = false;
  let startX;
  let scrollLeft;

  trackContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    trackContainer.classList.add('dragging');
    startX = e.pageX - trackContainer.offsetLeft;
    scrollLeft = trackContainer.scrollLeft;
  });

  trackContainer.addEventListener('mouseleave', () => {
    isDown = false;
    trackContainer.classList.remove('dragging');
  });

  trackContainer.addEventListener('mouseup', () => {
    isDown = false;
    trackContainer.classList.remove('dragging');
  });

  trackContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - trackContainer.offsetLeft;
    const walk = (x - startX) * 1.2;
    trackContainer.scrollLeft = scrollLeft - walk;
  });
  
  // Populate carousel
  featuredMemories.forEach((memory, index) => {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.innerHTML = `
      <img src="${memory.src}" alt="${memory.title}" loading="lazy">
      <div class="carousel-item-overlay">
        <div class="carousel-item-title">${memory.title}</div>
        <div class="carousel-item-date">${memory.date}</div>
      </div>
      ${memory.favorite ? '<div class="carousel-item-badge">❤️ Favorite</div>' : ''}
    `;
    item.addEventListener('click', () => openLightbox(GALLERY_DATA.memories.indexOf(memory)));
    track.appendChild(item);
  });
  
  // Create indicators
  featuredMemories.forEach((_, index) => {
    const indicator = document.createElement('button');
    indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
    indicator.addEventListener('click', () => goToSlide(index));
    indicators.appendChild(indicator);
  });
  
  function goToSlide(index) {
    const items = track.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth + 24; // Include gap
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    updateIndicators();
  }
  
  function updateIndicators() {
    indicators.querySelectorAll('.carousel-indicator').forEach((ind, i) => {
      ind.classList.toggle('active', i === currentIndex);
    });
  }
  
  function nextSlide() {
    const maxIndex = featuredMemories.length - 1;
    goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }
  
  function prevSlide() {
    const maxIndex = featuredMemories.length - 1;
    goToSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
  }
  
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Auto-play
  let autoPlay = setInterval(nextSlide, 5000);
  
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(nextSlide, 5000);
  });
  
  // Touch support
  let touchStartX = 0;
  let touchEndX = 0;
  
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
  
  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }
}

// === TIMELINE ===
function initTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;
  
  GALLERY_DATA.timeline.forEach((item, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = `timeline-item reveal-${index % 2 === 0 ? 'left' : 'right'}`;
    
    timelineItem.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-emoji">${item.emoji}</div>
        <span class="timeline-date">${item.date}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-description">${item.description}</p>
        ${item.image ? `<img src="${item.image}" alt="${item.title}" class="timeline-image" loading="lazy">` : ''}
      </div>
    `;
    
    container.appendChild(timelineItem);
  });
  
  // Re-init reveal for new elements
  initRevealAnimations();
}

// === GALLERY ===
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const viewBtns = document.querySelectorAll('.view-btn');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  
  if (!grid) return;
  
  galleryState.filteredMemories = [...GALLERY_DATA.memories];
  
  renderGallery();
  
  // Filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      galleryState.currentFilter = filter;
      galleryState.displayedItems = 8;
      
      if (filter === 'all') {
        galleryState.filteredMemories = [...GALLERY_DATA.memories];
      } else if (filter === 'favorites') {
        galleryState.filteredMemories = GALLERY_DATA.memories.filter(m => m.favorite || galleryState.favorites.has(m.id));
      } else {
        galleryState.filteredMemories = GALLERY_DATA.memories.filter(m => m.category === filter);
      }
      
      renderGallery();
    });
  });
  
  // View buttons
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const view = btn.getAttribute('data-view');
      galleryState.currentView = view;
      
      grid.classList.remove('masonry', 'grid', 'polaroid');
      grid.classList.add(view);
      
      renderGallery();
    });
  });
  
  // Load more
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      galleryState.displayedItems += 4;
      renderGallery();
      
      if (galleryState.displayedItems >= galleryState.filteredMemories.length) {
        loadMoreBtn.style.display = 'none';
      }
    });
  }
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const itemsToShow = galleryState.filteredMemories.slice(0, galleryState.displayedItems);
  
  itemsToShow.forEach((memory, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal-scale';
    item.setAttribute('data-id', memory.id);
    item.setAttribute('data-caption', memory.title);
    
    // Random heights for masonry
    if (galleryState.currentView === 'masonry') {
      const spans = [20, 25, 30, 35][Math.floor(Math.random() * 4)];
      item.style.setProperty('--row-span', spans);
    }
    
    const isFavorite = memory.favorite || galleryState.favorites.has(memory.id);
    
    item.innerHTML = `
      <img src="${memory.src}" alt="${memory.title}" loading="lazy">
      <div class="gallery-item-overlay">
        <div class="gallery-item-title">${memory.title}</div>
        <div class="gallery-item-meta">
          <span>${memory.date}</span>
          <span>•</span>
          <span>${memory.category}</span>
        </div>
      </div>
      <div class="gallery-item-actions">
        <button class="gallery-action-btn favorite ${isFavorite ? 'active' : ''}" data-id="${memory.id}" title="Favorite">
          <svg viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="gallery-action-btn expand" title="View">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
          </svg>
        </button>
      </div>
      ${memory.featured ? '<div class="gallery-item-badge">⭐ Featured</div>' : ''}
    `;
    
    // Click handlers
    item.querySelector('.expand')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const memoryIndex = GALLERY_DATA.memories.indexOf(memory);
      openLightbox(memoryIndex);
    });
    
    item.querySelector('.favorite')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(memory.id);
    });
    
    item.addEventListener('click', () => {
      const memoryIndex = GALLERY_DATA.memories.indexOf(memory);
      openLightbox(memoryIndex);
    });
    
    grid.appendChild(item);
    
    // Trigger reveal animation with delay
    setTimeout(() => {
      item.classList.add('revealed');
    }, index * 100);
  });
  
  // Update load more button visibility
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = 
      galleryState.displayedItems >= galleryState.filteredMemories.length ? 'none' : 'flex';
  }
}

function toggleFavorite(id) {
  if (galleryState.favorites.has(id)) {
    galleryState.favorites.delete(id);
  } else {
    galleryState.favorites.add(id);
  }
  
  // Update UI
  const btn = document.querySelector(`.gallery-action-btn.favorite[data-id="${id}"]`);
  if (btn) {
    btn.classList.toggle('active');
    const svg = btn.querySelector('svg');
    if (svg) {
      svg.setAttribute('fill', btn.classList.contains('active') ? 'currentColor' : 'none');
    }
  }
  
  // Trigger heart animation
  createHeartBurst(btn);
}

function createHeartBurst(element) {
  if (!element) return;
  
  const rect = element.getBoundingClientRect();
  const hearts = ['❤️', '💕', '💖', '💗'];
  
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top + rect.height / 2}px;
      font-size: 20px;
      pointer-events: none;
      z-index: 10000;
      animation: heartBurst 0.8s ease-out forwards;
    `;
    
    const angle = (i / 6) * Math.PI * 2;
    const distance = 50 + Math.random() * 30;
    heart.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    heart.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 800);
  }
  
  // Add keyframe animation if not exists
  if (!document.getElementById('heart-burst-style')) {
    const style = document.createElement('style');
    style.id = 'heart-burst-style';
    style.textContent = `
      @keyframes heartBurst {
        0% { transform: translate(0, 0) scale(1); opacity: 1; }
        100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// === LIGHTBOX ===
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const zoomBtn = document.getElementById('lightboxZoom');
  const favoriteBtn = document.getElementById('lightboxFavorite');
  const shareBtn = document.getElementById('lightboxShare');
  
  if (!lightbox) return;
  
  // Close lightbox
  closeBtn?.addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-backdrop')?.addEventListener('click', closeLightbox);
  
  // Navigation
  prevBtn?.addEventListener('click', () => navigateLightbox(-1));
  nextBtn?.addEventListener('click', () => navigateLightbox(1));
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        navigateLightbox(-1);
        break;
      case 'ArrowRight':
        navigateLightbox(1);
        break;
    }
  });
  
  // Zoom functionality
  let isZoomed = false;
  zoomBtn?.addEventListener('click', () => {
    const img = document.getElementById('lightboxImage');
    isZoomed = !isZoomed;
    img.style.transform = isZoomed ? 'scale(1.5)' : 'scale(1)';
    img.style.cursor = isZoomed ? 'zoom-out' : 'zoom-in';
    zoomBtn.classList.toggle('active', isZoomed);
  });
  
  // Favorite in lightbox
  favoriteBtn?.addEventListener('click', () => {
    const memory = GALLERY_DATA.memories[galleryState.currentLightboxIndex];
    if (memory) {
      toggleFavorite(memory.id);
      favoriteBtn.classList.toggle('active');
    }
  });
  
  // Share functionality
  shareBtn?.addEventListener('click', async () => {
    const memory = GALLERY_DATA.memories[galleryState.currentLightboxIndex];
    if (!memory) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: memory.title,
          text: memory.caption,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  });
  
  // Touch swipe for lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  lightbox.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 50) {
      navigateLightbox(diff > 0 ? 1 : -1);
    }
  }, { passive: true });
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const title = document.getElementById('lightboxTitle');
  const caption = document.getElementById('lightboxCaption');
  const date = document.getElementById('lightboxDate');
  const category = document.getElementById('lightboxCategory');
  const thumbnails = document.getElementById('lightboxThumbnails');
  const favoriteBtn = document.getElementById('lightboxFavorite');
  
  if (!lightbox || !image) return;
  
  galleryState.currentLightboxIndex = index;
  const memory = GALLERY_DATA.memories[index];
  
  // Show lightbox
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Load image
  image.classList.remove('loaded');
  image.src = memory.src;
  image.alt = memory.title;
  image.onload = () => image.classList.add('loaded');
  
  // Update info
  if (title) title.textContent = memory.title;
  if (caption) caption.textContent = memory.caption;
  if (date) date.textContent = memory.date;
  if (category) category.textContent = memory.category;
  
  // Update favorite button
  const isFavorite = memory.favorite || galleryState.favorites.has(memory.id);
  favoriteBtn?.classList.toggle('active', isFavorite);
  
  // Populate thumbnails
  if (thumbnails) {
    thumbnails.innerHTML = '';
    GALLERY_DATA.memories.forEach((m, i) => {
      const thumb = document.createElement('div');
      thumb.className = `lightbox-thumbnail ${i === index ? 'active' : ''}`;
      thumb.innerHTML = `<img src="${m.thumb}" alt="${m.title}">`;
      thumb.addEventListener('click', () => openLightbox(i));
      thumbnails.appendChild(thumb);
    });
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function navigateLightbox(direction) {
  let newIndex = galleryState.currentLightboxIndex + direction;
  
  if (newIndex < 0) {
    newIndex = GALLERY_DATA.memories.length - 1;
  } else if (newIndex >= GALLERY_DATA.memories.length) {
    newIndex = 0;
  }
  
  openLightbox(newIndex);
}

// === SMOOTH SCROLL ===
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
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

// === NAV HIGHLIGHT ===
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });
}

// === CELEBRATE BUTTON ===
function initCelebrateButton() {
  const celebrateBtn = document.getElementById('celebrateBtn');
  if (!celebrateBtn) return;
  
  celebrateBtn.addEventListener('click', () => {
    // Trigger massive confetti
    triggerMassiveConfetti();
    
    // Play celebration sound (if available)
    playBlowSound();
    
    // Show celebration message
    showCelebrationMessage();
  });
}

function triggerMassiveConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const colors = ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#34d399', '#f472b6', '#ff0000', '#00ff00'];
  const confettiCount = 500;
  const particles = [];
  
  for (let i = 0; i < confettiCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 12,
      h: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 3 + Math.random() * 6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      opacity: 1
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    
    particles.forEach(p => {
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
        p.x += Math.sin(p.angle) * 2;
        p.angle += p.spin;
        
        if (p.y > canvas.height - 200) {
          p.opacity -= 0.02;
        }
      }
    });
    
    if (activeParticles > 0) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  
  animate();
}

function showCelebrationMessage() {
  const message = document.createElement('div');
  message.className = 'celebration-popup';
  message.innerHTML = `
    <div class="celebration-content">
      <div class="celebration-emoji">🎉🎂🎈</div>
      <h2>Happy Birthday!</h2>
      <p>Wishing you the most amazing year ahead!</p>
    </div>
  `;
  
  message.style.cssText = `
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10003;
    background: rgba(0, 0, 0, 0.8);
    animation: fadeIn 0.5s ease;
  `;
  
  message.querySelector('.celebration-content').style.cssText = `
    background: white;
    padding: 48px;
    border-radius: 24px;
    text-align: center;
    animation: scaleIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  `;
  
  message.querySelector('.celebration-emoji').style.cssText = `
    font-size: 64px;
    margin-bottom: 16px;
  `;
  
  message.querySelector('h2').style.cssText = `
    font-size: 32px;
    background: linear-gradient(135deg, #ff6b9d, #a855f7);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  `;
  
  document.body.appendChild(message);
  
  message.addEventListener('click', () => {
    message.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => message.remove(), 300);
  });
  
  // Add animations
  if (!document.getElementById('celebration-styles')) {
    const style = document.createElement('style');
    style.id = 'celebration-styles';
    style.textContent = `
      @keyframes scaleIn {
        from { transform: scale(0.5); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      @keyframes fadeOut {
        to { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// Helper function for sound
function playBlowSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create celebration sound
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
    oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
    oscillator.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
    
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.5);
  } catch (e) {
    console.log('Audio not available');
  }
}

// Export for use in main script
window.GalleryManager = {
  openLightbox,
  closeLightbox,
  triggerMassiveConfetti
};