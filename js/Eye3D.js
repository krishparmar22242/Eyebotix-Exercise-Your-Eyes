// ========================================
// 3D Eye Component using Three.js
// ========================================

class Eye3D {
    constructor(container) {
        this.container = container;
        this.width = container.clientWidth;
        this.height = container.clientHeight;
        this.targetLook = { x: 0, y: 0 };
        this.currentLook = { x: 0, y: 0 };
        this.isBlinking = false;
        this.blinkProgress = 0;
        this.isAnimating = false;
        
        this.init();
        this.animate();
        this.setupEvents();
        this.startAutoBlink();
    }
    
    init() {
        // Scene
        this.scene = new THREE.Scene();
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(50, this.width / this.height, 0.1, 1000);
        this.camera.position.z = 3;
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true 
        });
        this.renderer.setSize(this.width, this.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);
        this.container.appendChild(this.renderer.domElement);
        
        // Lighting
        this.setupLighting();
        
        // Create eye
        this.createEye();
    }
    
    setupLighting() {
        // Soft ambient
        const ambient = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambient);
        
        // Key light - frontal
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
        keyLight.position.set(3, 2, 5);
        this.scene.add(keyLight);
        
        // Fill light - soft blue from side
        const fillLight = new THREE.DirectionalLight(0x06b6d4, 0.4);
        fillLight.position.set(-4, 0, 3);
        this.scene.add(fillLight);
        
        // Rim light - back accent
        const rimLight = new THREE.PointLight(0x06b6d4, 0.6, 15);
        rimLight.position.set(0, 0, -3);
        this.scene.add(rimLight);
    }
    
    createEye() {
        // Main eye group
        this.eyeGroup = new THREE.Group();
        this.scene.add(this.eyeGroup);
        
        // ========== SCLERA (White of Eye) ==========
        const scleraGeom = new THREE.SphereGeometry(1, 128, 128);
        const scleraMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.15,
            metalness: 0.02,
            envMapIntensity: 1
        });
        const sclera = new THREE.Mesh(scleraGeom, scleraMat);
        this.eyeGroup.add(sclera);
        
        // Add subtle veins texture effect (using wireframe on separate sphere)
        const veinGeom = new THREE.SphereGeometry(1.01, 64, 64);
        const veinMat = new THREE.MeshBasicMaterial({
            color: 0xffcccc,
            transparent: true,
            opacity: 0.02,
            wireframe: false
        });
        // Subtle vein patterns using noise
        const veinTexture = this.createVeinTexture();
        veinMat.map = veinTexture;
        const veins = new THREE.Mesh(veinGeom, veinMat);
        this.eyeGroup.add(veins);
        
        // ========== IRIS GROUP ==========
        this.irisGroup = new THREE.Group();
        this.irisGroup.position.z = 0.98;
        this.eyeGroup.add(this.irisGroup);
        
        // Iris base - deep cyan
        const irisGeom = new THREE.CircleGeometry(0.42, 128);
        const irisMat = new THREE.MeshStandardMaterial({
            color: 0x0891b2,
            roughness: 0.3,
            metalness: 0.1,
            emissive: 0x052f3d,
            emissiveIntensity: 0.2
        });
        const iris = new THREE.Mesh(irisGeom, irisMat);
        this.irisGroup.add(iris);
        
        // Iris pattern - radial striations
        const irisPatternGeom = new THREE.CircleGeometry(0.42, 256);
        const irisPatternMat = new THREE.MeshStandardMaterial({
            color: 0x22d3ee,
            roughness: 0.4,
            metalness: 0,
            transparent: true,
            opacity: 0.3,
            emissive: 0x06b6d4,
            emissiveIntensity: 0.3
        });
        const irisPattern = this.createIrisPattern();
        irisPatternMat.map = irisPattern;
        const irisPatternMesh = new THREE.Mesh(irisPatternGeom, irisPatternMat);
        irisPatternMesh.position.z = 0.02;
        this.irisGroup.add(irisPatternMesh);
        
        // Iris outer ring - darker edge
        const irisRingGeom = new THREE.RingGeometry(0.35, 0.42, 256, 16);
        const irisRingMat = new THREE.MeshStandardMaterial({
            color: 0x0e7490,
            roughness: 0.2,
            metalness: 0.05,
            emissive: 0x01525f,
            emissiveIntensity: 0.3
        });
        const irisRing = new THREE.Mesh(irisRingGeom, irisRingMat);
        irisRing.position.z = 0.01;
        this.irisGroup.add(irisRing);
        
        // ========== PUPIL - Deep Black ==========
        const pupilGeom = new THREE.CircleGeometry(0.14, 128);
        const pupilMat = new THREE.MeshBasicMaterial({
            color: 0x000000
        });
        const pupil = new THREE.Mesh(pupilGeom, pupilMat);
        pupil.position.z = 0.03;
        this.irisGroup.add(pupil);
        
        // ========== HIGHLIGHTS - Specular reflections ==========
        
        // Main highlight (large, soft)
        const highlight1Geom = new THREE.CircleGeometry(0.09, 64);
        const highlight1Mat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.85
        });
        this.highlight1 = new THREE.Mesh(highlight1Geom, highlight1Mat);
        this.highlight1.position.set(-0.12, 0.12, 0.05);
        this.irisGroup.add(this.highlight1);
        
        // Secondary highlight (small, bright)
        const highlight2Geom = new THREE.CircleGeometry(0.035, 32);
        const highlight2Mat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.95
        });
        this.highlight2 = new THREE.Mesh(highlight2Geom, highlight2Mat);
        this.highlight2.position.set(0.08, -0.08, 0.05);
        this.irisGroup.add(this.highlight2);
        
        // Subtle tertiary highlight
        const highlight3Geom = new THREE.CircleGeometry(0.025, 32);
        const highlight3Mat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.5
        });
        const highlight3 = new THREE.Mesh(highlight3Geom, highlight3Mat);
        highlight3.position.set(-0.05, -0.15, 0.05);
        this.irisGroup.add(highlight3);
    }
    
    createVeinTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 512, 512);
        
        // Random vein-like patterns
        ctx.strokeStyle = 'rgba(255, 200, 200, 0.3)';
        ctx.lineWidth = 0.5;
        
        for (let i = 0; i < 30; i++) {
            ctx.beginPath();
            let x = Math.random() * 512;
            let y = Math.random() * 512;
            ctx.moveTo(x, y);
            
            for (let j = 0; j < 50; j++) {
                x += (Math.random() - 0.5) * 30;
                y += (Math.random() - 0.5) * 30;
                ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.magFilter = THREE.LinearFilter;
        return texture;
    }
    
    createIrisPattern() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        const centerX = 256;
        const centerY = 256;
        const radius = 200;
        
        // Transparent background
        ctx.fillStyle = 'rgba(0, 0, 0, 0)';
        ctx.fillRect(0, 0, 512, 512);
        
        // Radial striations
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
        ctx.lineWidth = 2;
        
        for (let i = 0; i < 120; i++) {
            const angle = (i / 120) * Math.PI * 2;
            const innerR = 30 + Math.random() * 40;
            const outerR = radius - Math.random() * 50;
            
            ctx.beginPath();
            ctx.moveTo(
                centerX + Math.cos(angle) * innerR,
                centerY + Math.sin(angle) * innerR
            );
            ctx.lineTo(
                centerX + Math.cos(angle) * outerR,
                centerY + Math.sin(angle) * outerR
            );
            ctx.stroke();
        }
        
        // Add crypts (darker spots)
        for (let i = 0; i < 80; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = 50 + Math.random() * 120;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            const size = 3 + Math.random() * 8;
            
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
            gradient.addColorStop(0, 'rgba(14, 116, 144, 0.6)');
            gradient.addColorStop(1, 'rgba(14, 116, 144, 0.1)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.magFilter = THREE.LinearFilter;
        return texture;
    }
    
    setupEvents() {
        // Mouse tracking
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            this.targetLook = { x: x * 1.5, y: y * 1.5 };
        });
        
        this.container.addEventListener('mouseleave', () => {
            this.targetLook = { x: 0, y: 0 };
        });
        
        this.container.addEventListener('click', () => {
            this.runDemo();
        });
        
        // Resize
        window.addEventListener('resize', () => this.onResize());
    }
    
    onResize() {
        this.width = this.container.clientWidth;
        this.height = this.container.clientHeight;
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.width, this.height);
    }
    
    startAutoBlink() {
        // No blinking needed without eyelids - keep for future use
    }
    
    blink() {
        // No blinking without eyelids
    }
    
    lookAt(x, y, duration = 300) {
        return new Promise(resolve => {
            const startX = this.targetLook.x;
            const startY = this.targetLook.y;
            const startTime = Date.now();
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                
                this.targetLook.x = startX + (x - startX) * ease;
                this.targetLook.y = startY + (y - startY) * ease;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            animate();
        });
    }
    
    async runDemo() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        
        // Movement sequence
        await this.lookAt(-1.5, 0, 300);
        await this.lookAt(1.5, 0, 300);
        await new Promise(r => setTimeout(r, 100));
        
        await this.lookAt(0, 1.2, 300);
        await this.lookAt(0, -1.2, 300);
        await new Promise(r => setTimeout(r, 100));
        
        // Diagonal movements
        await this.lookAt(-1, 1, 250);
        await this.lookAt(1, 1, 250);
        await this.lookAt(1, -1, 250);
        await this.lookAt(-1, -1, 250);
        
        // Circle
        const startTime = Date.now();
        await new Promise(resolve => {
            const circleAnim = () => {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / 1500;
                
                if (progress < 1) {
                    const angle = progress * Math.PI * 2;
                    this.targetLook.x = Math.cos(angle) * 1.2;
                    this.targetLook.y = Math.sin(angle) * 1.2;
                    requestAnimationFrame(circleAnim);
                } else {
                    resolve();
                }
            };
            circleAnim();
        });
        
        // Return to center
        await this.lookAt(0, 0, 300);
        
        this.isAnimating = false;
    }
    
    // External control for exercise player
    setLookDirection(x, y) {
        this.targetLook = { x: x * 1.5, y: y * 1.5 };
    }
    
    // Update eye color (hex color string)
    updateEyeColor(hexColor) {
        if (!this.eyeGroup) return;
        const color = new THREE.Color(hexColor);
        this.eyeGroup.children.forEach(child => {
            if (child.material && child.material.color) {
                // Only update sclera (white part)
                if (child === this.eyeGroup.children[0]) {
                    child.material.color.copy(color);
                }
            }
        });
    }
    
    // Update iris color (hex color string)
    updateIrisColor(hexColor) {
        if (!this.irisGroup) return;
        const color = new THREE.Color(hexColor);
        const lightColor = new THREE.Color(hexColor);
        
        // Brighten the light variant for pattern (cap at reasonable value)
        lightColor.r = Math.min(lightColor.r * 1.5, 1);
        lightColor.g = Math.min(lightColor.g * 1.5, 1);
        lightColor.b = Math.min(lightColor.b * 1.5, 1);
        
        this.irisGroup.children.forEach(child => {
            if (child.material && child.material.name !== 'pupilMat' && 
                child.material.color && child !== this.highlight1 && 
                child !== this.highlight2) {
                
                // Iris base
                if (child.geometry.type === 'CircleGeometry' && 
                    child.material.emissive) {
                    child.material.color.copy(color);
                    // Darken the emissive for depth
                    const darkColor = new THREE.Color(hexColor);
                    darkColor.multiplyScalar(0.3);
                    child.material.emissive.copy(darkColor);
                }
                // Iris ring
                else if (child.geometry.type === 'RingGeometry') {
                    const darkColor = new THREE.Color(hexColor);
                    darkColor.multiplyScalar(0.5);
                    child.material.color.copy(darkColor);
                }
            }
        });
    }
    
    // Update glow intensity
    updateGlowIntensity(intensity) {
        if (!this.irisGroup) return;
        this.irisGroup.children.forEach(child => {
            if (child.material && child.material.emissiveIntensity !== undefined) {
                child.material.emissiveIntensity = intensity;
            }
        });
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Smooth eye tracking
        this.currentLook.x += (this.targetLook.x - this.currentLook.x) * 0.1;
        this.currentLook.y += (this.targetLook.y - this.currentLook.y) * 0.1;
        
        // Apply to iris group
        if (this.irisGroup) {
            const maxMove = 0.2;
            this.irisGroup.position.x = this.currentLook.x * maxMove;
            this.irisGroup.position.y = this.currentLook.y * maxMove;
        }
        
        // Subtle idle animation - gentle pulse
        const time = Date.now() * 0.001;
        if (this.eyeGroup) {
            this.eyeGroup.scale.setScalar(1 + Math.sin(time * 1.5) * 0.008);
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    destroy() {
        this.renderer.dispose();
        if (this.container.contains(this.renderer.domElement)) {
            this.container.removeChild(this.renderer.domElement);
        }
    }
}

// Export globally
window.Eye3D = Eye3D;
