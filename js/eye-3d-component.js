// ========================================
// 3D Eye Component using React & Three.js
// ========================================

const { useEffect, useRef, useState, createElement: h } = React;

// 3D Eye Component
function Eye3DComponent() {
    const containerRef = useRef(null);
    const rendererRef = useRef(null);
    const irisGroupRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const targetLook = useRef({ x: 0, y: 0 });
    const currentLook = useRef({ x: 0, y: 0 });
    const isBlinking = useRef(false);
    const blinkProgress = useRef(0);
    const upperLidRef = useRef(null);
    const lowerLidRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // Scene setup
        const scene = new THREE.Scene();
        scene.background = null; // Transparent background

        // Camera - positioned to look directly at eye
        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
        camera.position.set(0, 0, 4);
        camera.lookAt(0, 0, 0);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            powerPreference: "high-performance"
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const frontLight = new THREE.DirectionalLight(0xffffff, 0.8);
        frontLight.position.set(0, 0, 5);
        scene.add(frontLight);

        const topLight = new THREE.DirectionalLight(0xffffff, 0.4);
        topLight.position.set(0, 5, 2);
        scene.add(topLight);

        const sideLight = new THREE.PointLight(0x06b6d4, 0.6, 10);
        sideLight.position.set(-3, 1, 3);
        scene.add(sideLight);

        // ========== EYE CONSTRUCTION ==========

        // Eyeball Group (for rotation)
        const eyeGroup = new THREE.Group();
        scene.add(eyeGroup);

        // Sclera (white of eye) - using a sphere with the front cut out
        const scleraGeometry = new THREE.SphereGeometry(1.2, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.6);
        const scleraMaterial = new THREE.MeshPhongMaterial({
            color: 0xfffef8,
            shininess: 10,
            side: THREE.DoubleSide
        });
        const sclera = new THREE.Mesh(scleraGeometry, scleraMaterial);
        sclera.rotation.x = Math.PI * 0.5;
        sclera.position.z = -0.3;
        eyeGroup.add(sclera);

        // Full eyeball base
        const eyeballGeometry = new THREE.SphereGeometry(1.15, 64, 64);
        const eyeballMaterial = new THREE.MeshPhongMaterial({
            color: 0xfff8f0,
            shininess: 5
        });
        const eyeball = new THREE.Mesh(eyeballGeometry, eyeballMaterial);
        eyeGroup.add(eyeball);

        // Iris Group (moves with eye direction)
        const irisGroup = new THREE.Group();
        irisGroup.position.z = 0.85;
        irisGroupRef.current = irisGroup;
        eyeGroup.add(irisGroup);

        // Iris outer ring
        const irisOuterGeometry = new THREE.RingGeometry(0.2, 0.55, 64);
        const irisOuterMaterial = new THREE.MeshPhongMaterial({
            color: 0x0891b2,
            side: THREE.DoubleSide,
            shininess: 60
        });
        const irisOuter = new THREE.Mesh(irisOuterGeometry, irisOuterMaterial);
        irisGroup.add(irisOuter);

        // Iris middle ring
        const irisMiddleGeometry = new THREE.RingGeometry(0.15, 0.35, 64);
        const irisMiddleMaterial = new THREE.MeshPhongMaterial({
            color: 0x22d3ee,
            side: THREE.DoubleSide,
            shininess: 80
        });
        const irisMiddle = new THREE.Mesh(irisMiddleGeometry, irisMiddleMaterial);
        irisMiddle.position.z = 0.01;
        irisGroup.add(irisMiddle);

        // Iris inner glow ring
        const irisInnerGeometry = new THREE.RingGeometry(0.12, 0.2, 64);
        const irisInnerMaterial = new THREE.MeshPhongMaterial({
            color: 0x67e8f9,
            side: THREE.DoubleSide,
            shininess: 100
        });
        const irisInner = new THREE.Mesh(irisInnerGeometry, irisInnerMaterial);
        irisInner.position.z = 0.02;
        irisGroup.add(irisInner);

        // Pupil (black center)
        const pupilGeometry = new THREE.CircleGeometry(0.15, 64);
        const pupilMaterial = new THREE.MeshBasicMaterial({
            color: 0x000000,
            side: THREE.DoubleSide
        });
        const pupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        pupil.position.z = 0.03;
        irisGroup.add(pupil);

        // Main highlight (bright white reflection)
        const highlightGeometry = new THREE.CircleGeometry(0.08, 32);
        const highlightMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.95
        });
        const highlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        highlight.position.set(-0.12, 0.12, 0.04);
        irisGroup.add(highlight);

        // Secondary highlight
        const highlight2Geometry = new THREE.CircleGeometry(0.035, 32);
        const highlight2Material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.7
        });
        const highlight2 = new THREE.Mesh(highlight2Geometry, highlight2Material);
        highlight2.position.set(0.08, -0.06, 0.04);
        irisGroup.add(highlight2);

        // Cornea (transparent dome over iris)
        const corneaGeometry = new THREE.SphereGeometry(0.6, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.5);
        const corneaMaterial = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.15,
            shininess: 100,
            side: THREE.DoubleSide
        });
        const cornea = new THREE.Mesh(corneaGeometry, corneaMaterial);
        cornea.rotation.x = -Math.PI * 0.5;
        cornea.position.z = 0.5;
        irisGroup.add(cornea);

        // ========== EYELIDS ==========
        
        // Upper eyelid
        const lidShape = new THREE.Shape();
        lidShape.moveTo(-1.8, 0);
        lidShape.quadraticCurveTo(0, 0.8, 1.8, 0);
        lidShape.lineTo(1.8, 1.5);
        lidShape.lineTo(-1.8, 1.5);
        lidShape.lineTo(-1.8, 0);

        const lidGeometry = new THREE.ShapeGeometry(lidShape);
        const lidMaterial = new THREE.MeshPhongMaterial({
            color: 0xe8d4c4,
            side: THREE.DoubleSide
        });
        
        const upperLid = new THREE.Mesh(lidGeometry, lidMaterial);
        upperLid.position.set(0, 0.6, 1.1);
        upperLidRef.current = upperLid;
        scene.add(upperLid);

        // Lower eyelid
        const lowerLidShape = new THREE.Shape();
        lowerLidShape.moveTo(-1.8, 0);
        lowerLidShape.quadraticCurveTo(0, -0.5, 1.8, 0);
        lowerLidShape.lineTo(1.8, -1.2);
        lowerLidShape.lineTo(-1.8, -1.2);
        lowerLidShape.lineTo(-1.8, 0);

        const lowerLidGeometry = new THREE.ShapeGeometry(lowerLidShape);
        const lowerLid = new THREE.Mesh(lowerLidGeometry, lidMaterial.clone());
        lowerLid.position.set(0, -0.6, 1.1);
        lowerLidRef.current = lowerLid;
        scene.add(lowerLid);

        // ========== ANIMATION LOOP ==========
        
        let animationId;
        const clock = new THREE.Clock();

        const animate = () => {
            animationId = requestAnimationFrame(animate);
            const delta = clock.getDelta();
            const time = clock.getElapsedTime();

            // Smooth eye tracking with easing
            currentLook.current.x += (targetLook.current.x - currentLook.current.x) * 0.12;
            currentLook.current.y += (targetLook.current.y - currentLook.current.y) * 0.12;

            // Apply look direction to iris group
            if (irisGroupRef.current) {
                const maxMove = 0.25;
                irisGroupRef.current.position.x = currentLook.current.x * maxMove;
                irisGroupRef.current.position.y = currentLook.current.y * maxMove;
            }

            // Blinking animation
            if (isBlinking.current) {
                blinkProgress.current += 0.12;
                const blink = Math.sin(blinkProgress.current * Math.PI);
                
                if (upperLidRef.current) {
                    upperLidRef.current.position.y = 0.6 - blink * 0.7;
                }
                if (lowerLidRef.current) {
                    lowerLidRef.current.position.y = -0.6 + blink * 0.5;
                }

                if (blinkProgress.current >= 1) {
                    isBlinking.current = false;
                    blinkProgress.current = 0;
                    if (upperLidRef.current) upperLidRef.current.position.y = 0.6;
                    if (lowerLidRef.current) lowerLidRef.current.position.y = -0.6;
                }
            }

            // Subtle idle breathing animation
            eyeGroup.scale.x = 1 + Math.sin(time * 1.5) * 0.005;
            eyeGroup.scale.y = 1 + Math.sin(time * 1.5) * 0.005;

            renderer.render(scene, camera);
        };
        animate();

        // ========== AUTO BLINK ==========
        
        const scheduleNextBlink = () => {
            const delay = 2500 + Math.random() * 3000;
            setTimeout(() => {
                if (!isBlinking.current) {
                    triggerBlink();
                    // Sometimes double blink
                    if (Math.random() > 0.7) {
                        setTimeout(() => triggerBlink(), 250);
                    }
                }
                scheduleNextBlink();
            }, delay);
        };
        scheduleNextBlink();

        // ========== EVENT HANDLERS ==========

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            targetLook.current = { x: x * 1.8, y: y * 1.8 };
        };

        const handleMouseLeave = () => {
            targetLook.current = { x: 0, y: 0 };
        };

        const handleClick = () => {
            runDemoAnimation();
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseleave', handleMouseLeave);
        container.addEventListener('click', handleClick);

        // Resize handler
        const handleResize = () => {
            const w = container.clientWidth;
            const h = container.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseLeave);
            container.removeEventListener('click', handleClick);
            window.removeEventListener('resize', handleResize);
            renderer.dispose();
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    // Trigger blink
    function triggerBlink() {
        if (!isBlinking.current) {
            isBlinking.current = true;
            blinkProgress.current = 0;
        }
    }

    // Demo animation sequence
    async function runDemoAnimation() {
        if (isAnimating) return;
        setIsAnimating(true);

        const lookSequence = [
            { x: -1.8, y: 0, duration: 400 },
            { x: 1.8, y: 0, duration: 400 },
            { x: 0, y: 0, duration: 200, blink: true },
            { x: 0, y: 1.5, duration: 400 },
            { x: 0, y: -1.5, duration: 400 },
            { x: 0, y: 0, duration: 200 },
            { x: -1.2, y: 1.2, duration: 350 },
            { x: 1.2, y: 1.2, duration: 350 },
            { x: 1.2, y: -1.2, duration: 350 },
            { x: -1.2, y: -1.2, duration: 350 },
            { x: 0, y: 0, duration: 300, blink: true }
        ];

        for (const step of lookSequence) {
            targetLook.current = { x: step.x, y: step.y };
            if (step.blink) {
                triggerBlink();
            }
            await new Promise(r => setTimeout(r, step.duration));
        }

        // Circle motion
        const startTime = Date.now();
        const circleDuration = 1500;
        
        await new Promise(resolve => {
            const circleAnimation = () => {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / circleDuration;
                
                if (progress < 1) {
                    const angle = progress * Math.PI * 2;
                    targetLook.current = {
                        x: Math.cos(angle) * 1.5,
                        y: Math.sin(angle) * 1.5
                    };
                    requestAnimationFrame(circleAnimation);
                } else {
                    targetLook.current = { x: 0, y: 0 };
                    resolve();
                }
            };
            circleAnimation();
        });

        triggerBlink();
        await new Promise(r => setTimeout(r, 300));
        triggerBlink();

        setIsAnimating(false);
    }

    return h('div', {
        ref: containerRef,
        style: { width: '100%', height: '100%' }
    });
}

// Render the React component
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('eye-3d-container');
    if (container) {
        if (ReactDOM.createRoot) {
            const root = ReactDOM.createRoot(container);
            root.render(h(Eye3DComponent));
        } else {
            ReactDOM.render(h(Eye3DComponent), container);
        }
    }
});

// Export for external use
window.Eye3DComponent = Eye3DComponent;
