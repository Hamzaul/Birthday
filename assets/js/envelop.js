/* ==========================================
   DREAMY PARTICLE SYSTEM
   Three.js hearts and bubbles effect
   ========================================== */

class EnvelopeParticles {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.width = this.container.offsetWidth;
    this.height = this.container.offsetHeight;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    
    this.particles = [];
    this.hearts = [];
    this.bubbles = [];
    
    this.init();
    this.createParticles();
    this.animate();
    this.bindEvents();
  }
  
  init() {
    // Scene
    this.scene = new THREE.Scene();
    
    // Camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.width / this.height,
      0.1,
      1000
    );
    this.camera.position.z = 100;
    
    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.container.appendChild(this.renderer.domElement);
  }
  
  createHeartShape() {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    
    shape.moveTo(x, y + 2);
    shape.bezierCurveTo(x, y + 2.5, x - 2.5, y + 5, x - 5, y + 5);
    shape.bezierCurveTo(x - 8, y + 5, x - 8, y + 2, x - 8, y + 2);
    shape.bezierCurveTo(x - 8, y - 1, x - 5, y - 4, x, y - 7);
    shape.bezierCurveTo(x + 5, y - 4, x + 8, y - 1, x + 8, y + 2);
    shape.bezierCurveTo(x + 8, y + 2, x + 8, y + 5, x + 5, y + 5);
    shape.bezierCurveTo(x + 2.5, y + 5, x, y + 2.5, x, y + 2);
    
    return shape;
  }
  
  createParticles() {
    // Heart particles
    const heartShape = this.createHeartShape();
    const heartGeometry = new THREE.ShapeGeometry(heartShape);
    
    // Maroon color variations
    const colors = [
      0x800000, // Main maroon
      0xa30000, // Lighter red
      0x600000, // Darker maroon
      0xc62a4a, // Rose
      0xff6b6b, // Soft red
    ];
    
    // Create hearts
    for (let i = 0; i < 25; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const material = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.6 + Math.random() * 0.3,
        side: THREE.DoubleSide
      });
      
      const heart = new THREE.Mesh(heartGeometry, material);
      
      // Random starting position
      heart.position.x = (Math.random() - 0.5) * 80;
      heart.position.y = -60 + Math.random() * 30;
      heart.position.z = (Math.random() - 0.5) * 40;
      
      // Scale
      const scale = 0.15 + Math.random() * 0.35;
      heart.scale.set(scale, scale, scale);
      heart.rotation.z = Math.PI; // Flip heart right side up
      
      // Store animation properties
      heart.userData = {
        velocityY: 0.15 + Math.random() * 0.35,
        velocityX: (Math.random() - 0.5) * 0.3,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        wobbleSpeed: 0.5 + Math.random() * 1,
        wobbleAmount: 0.5 + Math.random() * 1,
        initialX: heart.position.x,
        startY: heart.position.y,
        phase: Math.random() * Math.PI * 2
      };
      
      this.scene.add(heart);
      this.hearts.push(heart);
    }
    
    // Create soft bubble particles
    const bubbleGeometry = new THREE.SphereGeometry(1, 16, 16);
    
    for (let i = 0; i < 40; i++) {
      const opacity = 0.1 + Math.random() * 0.3;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const material = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: opacity
      });
      
      const bubble = new THREE.Mesh(bubbleGeometry, material);
      
      bubble.position.x = (Math.random() - 0.5) * 100;
      bubble.position.y = -70 + Math.random() * 40;
      bubble.position.z = (Math.random() - 0.5) * 50;
      
      const scale = 0.3 + Math.random() * 1.2;
      bubble.scale.set(scale, scale, scale);
      
      bubble.userData = {
        velocityY: 0.1 + Math.random() * 0.25,
        velocityX: (Math.random() - 0.5) * 0.2,
        wobbleSpeed: 0.3 + Math.random() * 0.7,
        wobbleAmount: 0.3 + Math.random() * 0.8,
        initialX: bubble.position.x,
        startY: bubble.position.y,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.5 + Math.random() * 1,
        baseScale: scale
      };
      
      this.scene.add(bubble);
      this.bubbles.push(bubble);
    }
    
    // Create sparkle particles (tiny glowing dots)
    const sparkleGeometry = new THREE.BufferGeometry();
    const sparkleCount = 60;
    const positions = new Float32Array(sparkleCount * 3);
    const sparkleColors = new Float32Array(sparkleCount * 3);
    
    for (let i = 0; i < sparkleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = -80 + Math.random() * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      
      // Maroon to pink color range
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        sparkleColors[i * 3] = 0.5; // R
        sparkleColors[i * 3 + 1] = 0; // G
        sparkleColors[i * 3 + 2] = 0; // B
      } else {
        sparkleColors[i * 3] = 1;
        sparkleColors[i * 3 + 1] = 0.4;
        sparkleColors[i * 3 + 2] = 0.4;
      }
    }
    
    sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkleGeometry.setAttribute('color', new THREE.BufferAttribute(sparkleColors, 3));
    
    const sparkleMaterial = new THREE.PointsMaterial({
      size: 1.5,
      transparent: true,
      opacity: 0.6,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    });
    
    this.sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
    this.sparkles.userData = {
      velocities: []
    };
    
    for (let i = 0; i < sparkleCount; i++) {
      this.sparkles.userData.velocities.push({
        y: 0.08 + Math.random() * 0.2,
        x: (Math.random() - 0.5) * 0.15,
        startY: positions[i * 3 + 1]
      });
    }
    
    this.scene.add(this.sparkles);
  }
  
  animate() {
    requestAnimationFrame(() => this.animate());
    
    const time = Date.now() * 0.001;
    
    // Smooth mouse follow
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;
    
    // Animate hearts
    this.hearts.forEach((heart, index) => {
      const data = heart.userData;
      
      // Move up
      heart.position.y += data.velocityY;
      
      // Wobble side to side
      heart.position.x = data.initialX + 
        Math.sin(time * data.wobbleSpeed + data.phase) * data.wobbleAmount * 5;
      
      // Slight rotation
      heart.rotation.z = Math.PI + Math.sin(time * data.rotationSpeed * 10 + data.phase) * 0.3;
      
      // Mouse influence
      heart.position.x += this.mouseX * 0.02;
      
      // Reset when off screen
      if (heart.position.y > 70) {
        heart.position.y = -60 - Math.random() * 20;
        heart.position.x = (Math.random() - 0.5) * 80;
        data.initialX = heart.position.x;
      }
      
      // Fade based on position
      const progress = (heart.position.y + 60) / 130;
      heart.material.opacity = Math.sin(progress * Math.PI) * (0.4 + Math.random() * 0.3);
    });
    
    // Animate bubbles
    this.bubbles.forEach((bubble) => {
      const data = bubble.userData;
      
      bubble.position.y += data.velocityY;
      bubble.position.x = data.initialX + 
        Math.sin(time * data.wobbleSpeed + data.phase) * data.wobbleAmount * 8;
      
      // Pulse scale
      const pulse = 1 + Math.sin(time * data.pulseSpeed + data.phase) * 0.15;
      bubble.scale.set(
        data.baseScale * pulse,
        data.baseScale * pulse,
        data.baseScale * pulse
      );
      
      // Mouse influence
      bubble.position.x += this.mouseX * 0.015;
      
      // Reset
      if (bubble.position.y > 80) {
        bubble.position.y = -70 - Math.random() * 30;
        bubble.position.x = (Math.random() - 0.5) * 100;
        data.initialX = bubble.position.x;
      }
      
      // Fade
      const progress = (bubble.position.y + 70) / 150;
      bubble.material.opacity = Math.sin(progress * Math.PI) * 0.25;
    });
    
    // Animate sparkles
    const positions = this.sparkles.geometry.attributes.position.array;
    const velocities = this.sparkles.userData.velocities;
    
    for (let i = 0; i < velocities.length; i++) {
      positions[i * 3 + 1] += velocities[i].y;
      positions[i * 3] += velocities[i].x + this.mouseX * 0.01;
      
      // Reset
      if (positions[i * 3 + 1] > 70) {
        positions[i * 3 + 1] = -80;
        positions[i * 3] = (Math.random() - 0.5) * 120;
      }
    }
    this.sparkles.geometry.attributes.position.needsUpdate = true;
    
    // Sparkle twinkle
    this.sparkles.material.opacity = 0.4 + Math.sin(time * 2) * 0.2;
    
    // Gentle camera sway
    this.camera.position.x = Math.sin(time * 0.3) * 2 + this.mouseX * 0.5;
    this.camera.position.y = Math.cos(time * 0.2) * 2 + this.mouseY * 0.3;
    
    this.renderer.render(this.scene, this.camera);
  }
  
  bindEvents() {
    // Mouse move for interactivity
    const envelope = document.getElementById('floatingEnvelope');
    
    if (envelope) {
      envelope.addEventListener('mouseenter', () => {
        this.boostParticles();
      });
      
      envelope.addEventListener('mousemove', (e) => {
        const rect = envelope.getBoundingClientRect();
        this.targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        this.targetMouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 20;
      });
      
      envelope.addEventListener('mouseleave', () => {
        this.targetMouseX = 0;
        this.targetMouseY = 0;
      });
    }
    
    // Resize handler
    window.addEventListener('resize', () => this.onResize());
  }
  
  boostParticles() {
    // Speed up particles temporarily on hover
    this.hearts.forEach(heart => {
      heart.userData.velocityY *= 1.5;
      setTimeout(() => {
        heart.userData.velocityY /= 1.5;
      }, 500);
    });
    
    this.bubbles.forEach(bubble => {
      bubble.userData.velocityY *= 1.3;
      setTimeout(() => {
        bubble.userData.velocityY /= 1.3;
      }, 500);
    });
  }
  
  onResize() {
    this.width = this.container.offsetWidth;
    this.height = this.container.offsetHeight;
    
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    
    this.renderer.setSize(this.width, this.height);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion) {
    new EnvelopeParticles('envelopeParticles');
  }
});