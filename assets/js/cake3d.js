/* ============================================
   🎂 THREE.JS REALISTIC 3D BIRTHDAY CAKE
   Compatible with Three.js r128
   ============================================ */

class BirthdayCake3D {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.error('❌ Canvas not found:', canvasId);
      return;
    }
    
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.cake = null;
    this.flame = null;
    this.flameLight = null;
    this.candleGroup = null;
    this.isFlameOn = true;
    this.clock = new THREE.Clock();
    this.smokeParticles = [];
    
    try {
      this.init();
      this.createCake();
      this.createLighting();
      this.animate();
      this.setupEventListeners();
      console.log('✅ 3D Cake initialized successfully!');
    } catch (error) {
      console.error('❌ Error initializing 3D cake:', error);
    }
  }

  init() {
    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = null; // Transparent background

    // Camera
    const aspect = this.canvas.clientWidth / this.canvas.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.set(0, 3, 8);
    this.camera.lookAt(0, 1, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Orbit Controls for 360 rotation
    if (typeof THREE.OrbitControls !== 'undefined') {
      this.controls = new THREE.OrbitControls(this.camera, this.canvas);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;
      this.controls.minDistance = 5;
      this.controls.maxDistance = 15;
      this.controls.minPolarAngle = Math.PI / 6;
      this.controls.maxPolarAngle = Math.PI / 2.2;
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 1;
    } else {
      console.warn('⚠️ OrbitControls not loaded');
    }
  }

  createCake() {
    this.cake = new THREE.Group();

    // === PLATE ===
    const plateGeometry = new THREE.CylinderGeometry(3.2, 3.5, 0.2, 64);
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.2
    });
    const plate = new THREE.Mesh(plateGeometry, plateMaterial);
    plate.position.y = -0.1;
    plate.receiveShadow = true;
    this.cake.add(plate);

    // Plate rim
    const rimGeometry = new THREE.TorusGeometry(3.35, 0.08, 16, 64);
    const rimMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.8,
      roughness: 0.2
    });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0;
    this.cake.add(rim);

    // === BOTTOM LAYER ===
    const bottomLayer = this.createCakeLayer(2.8, 1.2, 0xffb6c1, 0.6);
    bottomLayer.position.y = 0.6;
    this.cake.add(bottomLayer);

    // Bottom layer decorations
    this.addLayerDecorations(bottomLayer, 2.85, 0.6, 12, 0xff69b4);

    // === MIDDLE LAYER ===
    const middleLayer = this.createCakeLayer(2.2, 1.0, 0xffc0cb, 1.2);
    middleLayer.position.y = 1.7;
    this.cake.add(middleLayer);

    // Frosting drips on middle layer
    this.addFrostingDrips(middleLayer, 2.25, 1.2);

    // === TOP LAYER ===
    const topLayer = this.createCakeLayer(1.6, 0.8, 0xffd1dc, 1.7);
    topLayer.position.y = 2.6;
    this.cake.add(topLayer);

    // Top frosting swirls
    this.addFrostingSwirls(3.0);

    // === CANDLE ===
    this.createCandle();

    // === DECORATIONS ===
    this.addCherries();
    this.addSprinkles();
    
    // Add cake to scene
    this.scene.add(this.cake);
  }

  createCakeLayer(radius, height, color, frostingOffset) {
    const layer = new THREE.Group();

    // Sponge cake
    const cakeGeometry = new THREE.CylinderGeometry(radius, radius, height, 64);
    const cakeMaterial = new THREE.MeshStandardMaterial({
      color: color,
      roughness: 0.8,
      metalness: 0.0
    });
    const cake = new THREE.Mesh(cakeGeometry, cakeMaterial);
    cake.castShadow = true;
    cake.receiveShadow = true;
    layer.add(cake);

    // Top frosting
    const frostingGeometry = new THREE.CylinderGeometry(radius + 0.05, radius + 0.05, 0.15, 64);
    const frostingMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.0
    });
    const frosting = new THREE.Mesh(frostingGeometry, frostingMaterial);
    frosting.position.y = height / 2 + 0.075;
    frosting.castShadow = true;
    layer.add(frosting);

    return layer;
  }

  addLayerDecorations(layer, radius, height, count, color) {
    const decorGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    const decorMaterial = new THREE.MeshStandardMaterial({
      color: color,
      roughness: 0.3,
      metalness: 0.1
    });

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const decor = new THREE.Mesh(decorGeometry, decorMaterial);
      decor.position.x = Math.cos(angle) * radius;
      decor.position.z = Math.sin(angle) * radius;
      decor.position.y = 0;
      decor.castShadow = true;
      layer.add(decor);
    }
  }

  // FIXED: Using Cylinder + Sphere instead of CapsuleGeometry
  addFrostingDrips(layer, radius, baseHeight) {
    const dripCount = 16;
    
    for (let i = 0; i < dripCount; i++) {
      const angle = (i / dripCount) * Math.PI * 2;
      const dripHeight = 0.3 + Math.random() * 0.4;
      
      const dripMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.2,
        metalness: 0.0
      });
      
      // Create drip using cylinder
      const dripGeometry = new THREE.CylinderGeometry(0.06, 0.08, dripHeight, 8);
      const drip = new THREE.Mesh(dripGeometry, dripMaterial);
      
      // Add rounded bottom using sphere
      const bottomSphere = new THREE.SphereGeometry(0.06, 8, 8);
      const bottom = new THREE.Mesh(bottomSphere, dripMaterial);
      bottom.position.y = -dripHeight / 2;
      drip.add(bottom);
      
      // Add rounded top using sphere
      const topSphere = new THREE.SphereGeometry(0.08, 8, 8);
      const top = new THREE.Mesh(topSphere, dripMaterial);
      top.position.y = dripHeight / 2;
      drip.add(top);
      
      drip.position.x = Math.cos(angle) * radius;
      drip.position.z = Math.sin(angle) * radius;
      drip.position.y = -dripHeight / 2;
      drip.castShadow = true;
      layer.add(drip);
    }
  }

  addFrostingSwirls(yPosition) {
    const swirlCount = 5;
    const swirlMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.0
    });

    for (let i = 0; i < swirlCount; i++) {
      const angle = (i / swirlCount) * Math.PI * 2;
      const radius = 0.8;
      
      // Create swirl shape
      const swirlGroup = new THREE.Group();
      
      // Base cone
      const coneGeometry = new THREE.ConeGeometry(0.2, 0.4, 16);
      const cone = new THREE.Mesh(coneGeometry, swirlMaterial);
      cone.position.y = 0.2;
      swirlGroup.add(cone);
      
      // Top sphere
      const sphereGeometry = new THREE.SphereGeometry(0.12, 16, 16);
      const sphere = new THREE.Mesh(sphereGeometry, swirlMaterial);
      sphere.position.y = 0.45;
      swirlGroup.add(sphere);
      
      swirlGroup.position.x = Math.cos(angle) * radius;
      swirlGroup.position.z = Math.sin(angle) * radius;
      swirlGroup.position.y = yPosition;
      swirlGroup.castShadow = true;
      
      this.cake.add(swirlGroup);
    }
  }

  createCandle() {
    this.candleGroup = new THREE.Group();

    // Candle body
    const candleGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.2, 32);
    const candleMaterial = new THREE.MeshStandardMaterial({
      color: 0xff69b4,
      roughness: 0.3,
      metalness: 0.1
    });
    const candle = new THREE.Mesh(candleGeometry, candleMaterial);
    candle.position.y = 0.6;
    candle.castShadow = true;
    this.candleGroup.add(candle);

    // Candle stripes
    const stripeGeometry = new THREE.CylinderGeometry(0.105, 0.105, 0.1, 32);
    const stripeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.1
    });

    for (let i = 0; i < 5; i++) {
      const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
      stripe.position.y = 0.2 + i * 0.25;
      this.candleGroup.add(stripe);
    }

    // Wick
    const wickGeometry = new THREE.CylinderGeometry(0.015, 0.02, 0.15, 8);
    const wickMaterial = new THREE.MeshStandardMaterial({
      color: 0x333333,
      roughness: 0.9,
      metalness: 0.0
    });
    const wick = new THREE.Mesh(wickGeometry, wickMaterial);
    wick.position.y = 1.25;
    this.candleGroup.add(wick);

    // Flame
    this.createFlame();

    // Position candle on top of cake
    this.candleGroup.position.y = 3.0;
    this.cake.add(this.candleGroup);
  }

  createFlame() {
    // Flame group
    this.flame = new THREE.Group();

    // Outer flame
    const outerFlameGeometry = new THREE.ConeGeometry(0.12, 0.4, 16, 1, true);
    const outerFlameMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const outerFlame = new THREE.Mesh(outerFlameGeometry, outerFlameMaterial);
    outerFlame.position.y = 0.2;
    this.flame.add(outerFlame);

    // Middle flame
    const middleFlameGeometry = new THREE.ConeGeometry(0.08, 0.3, 16, 1, true);
    const middleFlameMaterial = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    const middleFlame = new THREE.Mesh(middleFlameGeometry, middleFlameMaterial);
    middleFlame.position.y = 0.15;
    this.flame.add(middleFlame);

    // Inner flame (brightest)
    const innerFlameGeometry = new THREE.ConeGeometry(0.04, 0.2, 16, 1, true);
    const innerFlameMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffcc,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide
    });
    const innerFlame = new THREE.Mesh(innerFlameGeometry, innerFlameMaterial);
    innerFlame.position.y = 0.1;
    this.flame.add(innerFlame);

    // Flame glow (point light)
    this.flameLight = new THREE.PointLight(0xff9900, 2, 5);
    this.flameLight.position.y = 0.2;
    this.flame.add(this.flameLight);

    // Position flame above wick
    this.flame.position.y = 1.3;
    this.candleGroup.add(this.flame);
  }

  addCherries() {
    const cherryGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const cherryMaterial = new THREE.MeshStandardMaterial({
      color: 0xdc143c,
      roughness: 0.3,
      metalness: 0.1
    });

    const positions = [
      { x: 0.5, z: 0.5 },
      { x: -0.6, z: 0.3 },
      { x: 0.2, z: -0.6 },
      { x: -0.3, z: -0.4 }
    ];

    positions.forEach(pos => {
      const cherry = new THREE.Mesh(cherryGeometry, cherryMaterial);
      cherry.position.set(pos.x, 3.15, pos.z);
      cherry.castShadow = true;

      // Cherry stem
      const stemGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8);
      const stemMaterial = new THREE.MeshStandardMaterial({
        color: 0x228b22,
        roughness: 0.8
      });
      const stem = new THREE.Mesh(stemGeometry, stemMaterial);
      stem.position.y = 0.15;
      stem.rotation.z = Math.random() * 0.3 - 0.15;
      cherry.add(stem);

      this.cake.add(cherry);
    });
  }

  // FIXED: Using Cylinder instead of CapsuleGeometry for sprinkles
  addSprinkles() {
    const colors = [0xff6b6b, 0x4ecdc4, 0xffe66d, 0x95e1d3, 0xf38181, 0xaa96da];
    
    for (let i = 0; i < 60; i++) {
      // Use cylinder with rounded ends (small spheres)
      const sprinkleGroup = new THREE.Group();
      
      const cylinderGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8);
      const sprinkleMaterial = new THREE.MeshStandardMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        roughness: 0.5,
        metalness: 0.2
      });
      
      const cylinder = new THREE.Mesh(cylinderGeometry, sprinkleMaterial);
      sprinkleGroup.add(cylinder);
      
      // Add rounded ends
      const endGeometry = new THREE.SphereGeometry(0.03, 8, 8);
      const topEnd = new THREE.Mesh(endGeometry, sprinkleMaterial);
      topEnd.position.y = 0.04;
      sprinkleGroup.add(topEnd);
      
      const bottomEnd = new THREE.Mesh(endGeometry, sprinkleMaterial);
      bottomEnd.position.y = -0.04;
      sprinkleGroup.add(bottomEnd);
      
      // Random position on cake surface
      const layer = Math.floor(Math.random() * 3);
      let radius, yPos;
      
      switch(layer) {
        case 0: radius = 2.6 + Math.random() * 0.3; yPos = 0.3 + Math.random() * 0.8; break;
        case 1: radius = 2.0 + Math.random() * 0.3; yPos = 1.4 + Math.random() * 0.6; break;
        case 2: radius = 1.4 + Math.random() * 0.3; yPos = 2.3 + Math.random() * 0.5; break;
      }
      
      const angle = Math.random() * Math.PI * 2;
      sprinkleGroup.position.x = Math.cos(angle) * radius;
      sprinkleGroup.position.z = Math.sin(angle) * radius;
      sprinkleGroup.position.y = yPos;
      
      sprinkleGroup.rotation.x = Math.random() * Math.PI;
      sprinkleGroup.rotation.z = Math.random() * Math.PI;
      
      this.cake.add(sprinkleGroup);
    }
  }

  createLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    // Main directional light
    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(5, 10, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 50;
    this.scene.add(mainLight);

    // Fill light
    const fillLight = new THREE.DirectionalLight(0xffeedd, 0.4);
    fillLight.position.set(-5, 5, -5);
    this.scene.add(fillLight);

    // Rim light
    const rimLight = new THREE.DirectionalLight(0xffc0cb, 0.3);
    rimLight.position.set(0, 5, -10);
    this.scene.add(rimLight);
  }

  blowOutCandle() {
    if (!this.isFlameOn) return;
    
    this.isFlameOn = false;
    
    // Animate flame out
    const duration = 500;
    const startTime = Date.now();
    
    const animateOut = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Scale down flame
      const scale = 1 - progress;
      this.flame.scale.set(scale, scale, scale);
      this.flame.position.y = 1.3 + progress * 0.1;
      
      // Dim light
      this.flameLight.intensity = 2 * (1 - progress);
      
      if (progress < 1) {
        requestAnimationFrame(animateOut);
      } else {
        this.flame.visible = false;
        this.createSmokeEffect();
      }
    };
    
    animateOut();
    
    return true;
  }

  createSmokeEffect() {
    const smokeCount = 15;
    const smokeMaterial = new THREE.MeshBasicMaterial({
      color: 0xcccccc,
      transparent: true,
      opacity: 0.6
    });

    for (let i = 0; i < smokeCount; i++) {
      setTimeout(() => {
        const smokeGeometry = new THREE.SphereGeometry(0.05 + Math.random() * 0.05, 8, 8);
        const smoke = new THREE.Mesh(smokeGeometry, smokeMaterial.clone());
        
        smoke.position.copy(this.candleGroup.position);
        smoke.position.y += 1.35;
        smoke.position.x += (Math.random() - 0.5) * 0.1;
        smoke.position.z += (Math.random() - 0.5) * 0.1;
        
        this.scene.add(smoke);
        this.smokeParticles.push({
          mesh: smoke,
          velocity: new THREE.Vector3(
            (Math.random() - 0.5) * 0.02,
            0.03 + Math.random() * 0.02,
            (Math.random() - 0.5) * 0.02
          ),
          life: 1.0
        });
      }, i * 100);
    }
  }

  relightCandle() {
    if (this.isFlameOn) return;
    
    this.isFlameOn = true;
    this.flame.visible = true;
    this.flame.scale.set(1, 1, 1);
    this.flame.position.y = 1.3;
    this.flameLight.intensity = 2;
    
    // Clear smoke
    this.smokeParticles.forEach(p => {
      this.scene.remove(p.mesh);
    });
    this.smokeParticles = [];
    
    return true;
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    
    const delta = this.clock.getDelta();
    const elapsed = this.clock.getElapsedTime();
    
    // Update controls
    if (this.controls) {
      this.controls.update();
    }
    
    // Animate flame
    if (this.isFlameOn && this.flame) {
      // Flickering effect
      const flicker = Math.sin(elapsed * 15) * 0.05 + Math.sin(elapsed * 23) * 0.03;
      this.flame.scale.x = 1 + flicker;
      this.flame.scale.z = 1 + flicker;
      this.flame.scale.y = 1 + Math.sin(elapsed * 10) * 0.08;
      
      // Slight movement
      this.flame.position.x = Math.sin(elapsed * 8) * 0.02;
      this.flame.position.z = Math.cos(elapsed * 6) * 0.02;
      
      // Light intensity variation
      this.flameLight.intensity = 2 + Math.sin(elapsed * 12) * 0.3;
    }
    
    // Animate smoke particles
    this.smokeParticles = this.smokeParticles.filter(p => {
      p.mesh.position.add(p.velocity);
      p.life -= delta * 0.5;
      p.mesh.material.opacity = p.life * 0.6;
      p.mesh.scale.multiplyScalar(1.02);
      
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        return false;
      }
      return true;
    });
    
    // Render
    this.renderer.render(this.scene, this.camera);
  }

  setupEventListeners() {
    // Resize handler
    window.addEventListener('resize', () => {
      if (!this.canvas) return;
      
      const width = this.canvas.clientWidth;
      const height = this.canvas.clientHeight;
      
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    });

    // Zoom controls
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const resetViewBtn = document.getElementById('resetViewBtn');
    
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        this.camera.position.multiplyScalar(0.9);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        this.camera.position.multiplyScalar(1.1);
      });
    }

    if (resetViewBtn) {
      resetViewBtn.addEventListener('click', () => {
        this.camera.position.set(0, 3, 8);
        if (this.controls) {
          this.controls.reset();
        }
      });
    }
  }

  // Public methods
  isLit() {
    return this.isFlameOn;
  }

  toggleAutoRotate() {
    if (this.controls) {
      this.controls.autoRotate = !this.controls.autoRotate;
      console.log('Auto-rotate:', this.controls.autoRotate);
    }
  }
}

// Export for use in main script
window.BirthdayCake3D = BirthdayCake3D;