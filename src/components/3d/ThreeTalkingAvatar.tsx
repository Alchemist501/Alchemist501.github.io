import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Loader2, Maximize2, Volume2, Sparkles, User, Cpu } from "lucide-react";

interface ThreeTalkingAvatarProps {
  isSpeaking?: boolean;
  className?: string;
  onToggleVideoMode?: () => void;
  hasVideoAvailable?: boolean;
}

export const ThreeTalkingAvatar: React.FC<ThreeTalkingAvatarProps> = ({
  isSpeaking = false,
  className = "",
  onToggleVideoMode,
  hasVideoAvailable = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  // References to animate in render loop
  const animRefs = useRef<{
    headGroup: THREE.Group | null;
    jawPivot: THREE.Group | null;
    upperLip: THREE.Mesh | null;
    lowerLip: THREE.Mesh | null;
    leftEyelid: THREE.Mesh | null;
    rightEyelid: THREE.Mesh | null;
    leftPiston: THREE.Mesh | null;
    rightPiston: THREE.Mesh | null;
    torsoGroup: THREE.Group | null;
    hudRings: THREE.Group | null;
    particles: THREE.Points | null;
    renderer: THREE.WebGLRenderer | null;
    scene: THREE.Scene | null;
    camera: THREE.PerspectiveCamera | null;
    clock: THREE.Clock | null;
    targetMouse: { x: number; y: number };
    currentMouse: { x: number; y: number };
  }>({
    headGroup: null,
    jawPivot: null,
    upperLip: null,
    lowerLip: null,
    leftEyelid: null,
    rightEyelid: null,
    leftPiston: null,
    rightPiston: null,
    torsoGroup: null,
    hudRings: null,
    particles: null,
    renderer: null,
    scene: null,
    camera: null,
    clock: null,
    targetMouse: { x: 0, y: 0 },
    currentMouse: { x: 0, y: 0 },
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 550;

    // 1. Scene, Camera, Clock
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020705, 0.22);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 0.45, 2.7);

    const clock = new THREE.Clock();

    // 2. Renderer with Antialiasing
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 3. Lighting (Cyberpunk Neon Key & Rim Lights)
    const ambientLight = new THREE.AmbientLight(0x062816, 2.2);
    scene.add(ambientLight);

    // Front-top Cyber Green Key Light
    const keyLight = new THREE.DirectionalLight(0x00ff88, 3.5);
    keyLight.position.set(1.5, 3, 2.5);
    scene.add(keyLight);

    // Cyan Rim Light (back-left silhouette)
    const rimLight = new THREE.DirectionalLight(0x00e5ff, 4.0);
    rimLight.position.set(-2.5, 2, -2);
    scene.add(rimLight);

    // Violet Accent Fill (right bottom)
    const fillLight = new THREE.DirectionalLight(0x9d00ff, 2.0);
    fillLight.position.set(2.5, -1, 1.5);
    scene.add(fillLight);

    // Stage Spot Light directly on face
    const spotLight = new THREE.SpotLight(0x00ffaa, 3.0, 10, Math.PI / 5, 0.5);
    spotLight.position.set(0, 2, 3);
    spotLight.target.position.set(0, 0.4, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // 4. Materials
    const skinMaterial = new THREE.MeshStandardMaterial({
      color: 0x111d17,
      roughness: 0.35,
      metalness: 0.85,
    });

    const cyberArmorMaterial = new THREE.MeshStandardMaterial({
      color: 0x050f0a,
      roughness: 0.2,
      metalness: 0.95,
    });

    const neonGreenMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ff66,
      emissive: 0x00ff41,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });

    const neonCyanMaterial = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 1.8,
      roughness: 0.1,
    });

    const mouthCavityMaterial = new THREE.MeshBasicMaterial({
      color: 0x020503,
    });

    const teethMaterial = new THREE.MeshStandardMaterial({
      color: 0xddf0e6,
      roughness: 0.3,
      metalness: 0.4,
    });

    const lipMaterial = new THREE.MeshStandardMaterial({
      color: 0x1f382b,
      roughness: 0.4,
      metalness: 0.6,
      emissive: 0x00ff66,
      emissiveIntensity: 0.15,
    });

    // 5. Construct Avatar Skeleton & Meshes

    // Root Presenter Pivot
    const presenterRoot = new THREE.Group();
    presenterRoot.position.set(0, -0.35, 0);
    scene.add(presenterRoot);

    // --- Torso & Shoulders ---
    const torsoGroup = new THREE.Group();
    presenterRoot.add(torsoGroup);

    // Chest Armor Plate
    const chestGeo = new THREE.CylinderGeometry(0.55, 0.42, 0.75, 8);
    const chestMesh = new THREE.Mesh(chestGeo, cyberArmorMaterial);
    chestMesh.position.set(0, 0.1, 0);
    chestMesh.scale.set(1.1, 1, 0.65);
    torsoGroup.add(chestMesh);

    // Neon Core Reactor in Chest
    const coreGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 16);
    const coreMesh = new THREE.Mesh(coreGeo, neonGreenMaterial);
    coreMesh.rotation.x = Math.PI / 2;
    coreMesh.position.set(0, 0.22, 0.35);
    torsoGroup.add(coreMesh);

    // Shoulder Pads
    const shoulderGeo = new THREE.BoxGeometry(0.35, 0.2, 0.35);
    const leftShoulder = new THREE.Mesh(shoulderGeo, cyberArmorMaterial);
    leftShoulder.position.set(-0.68, 0.38, 0);
    leftShoulder.rotation.z = -0.2;
    torsoGroup.add(leftShoulder);

    const rightShoulder = new THREE.Mesh(shoulderGeo, cyberArmorMaterial);
    rightShoulder.position.set(0.68, 0.38, 0);
    rightShoulder.rotation.z = 0.2;
    torsoGroup.add(rightShoulder);

    // Collar / Neck Base
    const collarGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.18, 12);
    const collar = new THREE.Mesh(collarGeo, cyberArmorMaterial);
    collar.position.set(0, 0.52, 0);
    torsoGroup.add(collar);

    // --- Neck & Head ---
    const neckGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.32, 12);
    const neck = new THREE.Mesh(neckGeo, skinMaterial);
    neck.position.set(0, 0.68, 0);
    torsoGroup.add(neck);

    // Head Group (Rotates to track mouse)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.95, 0);
    torsoGroup.add(headGroup);

    // Hydraulic Pistons on Neck (Sides)
    const pistonGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.32, 8);
    const leftPiston = new THREE.Mesh(pistonGeo, neonGreenMaterial);
    leftPiston.position.set(-0.2, -0.22, 0.02);
    headGroup.add(leftPiston);

    const rightPiston = new THREE.Mesh(pistonGeo, neonGreenMaterial);
    rightPiston.position.set(0.2, -0.22, 0.02);
    headGroup.add(rightPiston);

    // --- Cranium / Upper Head ---
    // Sculpted Cranium
    const craniumGeo = new THREE.SphereGeometry(0.42, 24, 20);
    craniumGeo.scale(0.95, 1.15, 1.05);
    const cranium = new THREE.Mesh(craniumGeo, skinMaterial);
    cranium.position.set(0, 0.16, -0.04);
    headGroup.add(cranium);

    // Cyber Visor / Forehead Crest
    const crestGeo = new THREE.BoxGeometry(0.62, 0.14, 0.45);
    const crest = new THREE.Mesh(crestGeo, cyberArmorMaterial);
    crest.position.set(0, 0.48, 0.05);
    headGroup.add(crest);

    // Temple Cyber Line Plates
    const templeGeo = new THREE.BoxGeometry(0.04, 0.28, 0.38);
    const leftTemple = new THREE.Mesh(templeGeo, neonCyanMaterial);
    leftTemple.position.set(-0.43, 0.2, 0);
    headGroup.add(leftTemple);

    const rightTemple = new THREE.Mesh(templeGeo, neonCyanMaterial);
    rightTemple.position.set(0.43, 0.2, 0);
    headGroup.add(rightTemple);

    // --- Eyes (Glowing Cyber Eyes with Pupil & Eyelids) ---
    const eyeSocketGeo = new THREE.BoxGeometry(0.22, 0.1, 0.1);

    // Eye Bases
    const eyeGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00ffcc });

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.16, 0.22, 0.36);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.16, 0.22, 0.36);
    headGroup.add(rightEye);

    // Eyelids (for blinking animation)
    const eyelidGeo = new THREE.BoxGeometry(0.15, 0.09, 0.05);
    const leftEyelid = new THREE.Mesh(eyelidGeo, cyberArmorMaterial);
    leftEyelid.position.set(-0.16, 0.28, 0.39);
    headGroup.add(leftEyelid);

    const rightEyelid = new THREE.Mesh(eyelidGeo, cyberArmorMaterial);
    rightEyelid.position.set(0.16, 0.28, 0.39);
    headGroup.add(rightEyelid);

    // --- Cheeks & Upper Lip (Maxilla) ---
    const cheekGeo = new THREE.BoxGeometry(0.18, 0.18, 0.2);
    const leftCheek = new THREE.Mesh(cheekGeo, skinMaterial);
    leftCheek.position.set(-0.22, 0.08, 0.3);
    headGroup.add(leftCheek);

    const rightCheek = new THREE.Mesh(cheekGeo, skinMaterial);
    rightCheek.position.set(0.22, 0.08, 0.3);
    headGroup.add(rightCheek);

    // Nose
    const noseGeo = new THREE.ConeGeometry(0.06, 0.18, 4);
    const nose = new THREE.Mesh(noseGeo, skinMaterial);
    nose.position.set(0, 0.12, 0.44);
    nose.rotation.x = -0.3;
    headGroup.add(nose);

    // Upper Lip Mesh
    const upperLipGeo = new THREE.BoxGeometry(0.26, 0.045, 0.08);
    const upperLip = new THREE.Mesh(upperLipGeo, lipMaterial);
    upperLip.position.set(0, -0.015, 0.41);
    headGroup.add(upperLip);

    // Upper Teeth (visible when talking)
    const upperTeethGeo = new THREE.BoxGeometry(0.18, 0.03, 0.04);
    const upperTeeth = new THREE.Mesh(upperTeethGeo, teethMaterial);
    upperTeeth.position.set(0, -0.035, 0.39);
    headGroup.add(upperTeeth);

    // Oral Cavity (Dark interior)
    const cavityGeo = new THREE.BoxGeometry(0.24, 0.14, 0.16);
    const cavity = new THREE.Mesh(cavityGeo, mouthCavityMaterial);
    cavity.position.set(0, -0.08, 0.34);
    headGroup.add(cavity);

    // --- ARTICULATED JAW & LOWER LIP (PIVOTED FOR REALISTIC LIP-SYNC) ---
    // The jaw pivot is placed at the TMJ (ear hinge: z = 0, y = 0)
    const jawPivot = new THREE.Group();
    jawPivot.position.set(0, -0.03, 0.15);
    headGroup.add(jawPivot);

    // Lower Lip
    const lowerLipGeo = new THREE.BoxGeometry(0.24, 0.05, 0.08);
    const lowerLip = new THREE.Mesh(lowerLipGeo, lipMaterial);
    lowerLip.position.set(0, -0.055, 0.25);
    jawPivot.add(lowerLip);

    // Lower Teeth (moves with jaw)
    const lowerTeethGeo = new THREE.BoxGeometry(0.16, 0.03, 0.04);
    const lowerTeeth = new THREE.Mesh(lowerTeethGeo, teethMaterial);
    lowerTeeth.position.set(0, -0.03, 0.23);
    jawPivot.add(lowerTeeth);

    // Chin and Mandible
    const chinGeo = new THREE.BoxGeometry(0.28, 0.18, 0.3);
    const chin = new THREE.Mesh(chinGeo, skinMaterial);
    chin.position.set(0, -0.15, 0.18);
    jawPivot.add(chin);

    // Luminous Cyber Jawlines (Accentuate speech movement visually)
    const jawlineGeo = new THREE.BoxGeometry(0.03, 0.03, 0.28);
    const leftJawline = new THREE.Mesh(jawlineGeo, neonGreenMaterial);
    leftJawline.position.set(-0.16, -0.12, 0.15);
    leftJawline.rotation.y = 0.25;
    jawPivot.add(leftJawline);

    const rightJawline = new THREE.Mesh(jawlineGeo, neonGreenMaterial);
    rightJawline.position.set(0.16, -0.12, 0.15);
    rightJawline.rotation.y = -0.25;
    jawPivot.add(rightJawline);

    // --- 3D Holographic Orbiting HUD Rings ---
    const hudGroup = new THREE.Group();
    hudGroup.position.set(0, 0.95, 0);
    presenterRoot.add(hudGroup);

    const ringGeo1 = new THREE.RingGeometry(0.85, 0.87, 48);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00ff66, side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    hudGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(1.05, 1.07, 48);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x00e5ff, side: THREE.DoubleSide, transparent: true, opacity: 0.25 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    hudGroup.add(ring2);

    // Floating Data Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 4.5;
      particlePos[i + 1] = Math.random() * 3.5 - 0.5;
      particlePos[i + 2] = (Math.random() - 0.5) * 3;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00ff88,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Save references
    animRefs.current = {
      headGroup,
      jawPivot,
      upperLip,
      lowerLip,
      leftEyelid,
      rightEyelid,
      leftPiston,
      rightPiston,
      torsoGroup,
      hudRings: hudGroup,
      particles,
      renderer,
      scene,
      camera,
      clock,
      targetMouse: { x: 0, y: 0 },
      currentMouse: { x: 0, y: 0 },
    };

    setIsLoading(false);

    // 6. Mouse Listener for 3D Head Tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      animRefs.current.targetMouse = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 7. Render Animation Loop
    let animationFrameId: number;
    let blinkTimer = 0;
    let isBlinking = false;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth mouse damping for head tracking
      const { targetMouse, currentMouse } = animRefs.current;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.08;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.08;

      if (headGroup) {
        // Head looks at cursor
        headGroup.rotation.y = currentMouse.x * 0.42;
        headGroup.rotation.x = -currentMouse.y * 0.32;

        // Subtle idle head breathing motion
        headGroup.rotation.z = Math.sin(time * 1.2) * 0.03;
      }

      if (torsoGroup) {
        // Subtle torso breathing
        torsoGroup.position.y = Math.sin(time * 1.5) * 0.015;
        torsoGroup.rotation.y = currentMouse.x * 0.12;
      }

      // --- REALISTIC LIP & MOUTH MOVEMENTS (LIP-SYNC) ---
      if (jawPivot && upperLip && lowerLip) {
        if (isSpeaking) {
          // Dynamic Multi-Frequency Speech Phoneme Synthesis:
          // Combines syllabic cadence (11 rad/s) + vowel alternation (7 rad/s) + consonant spikes
          const syllable = Math.sin(time * 14);
          const vowel = Math.cos(time * 8.5);
          const accent = Math.sin(time * 22);

          // Jaw drops up to 0.32 radians (~18 degrees open)
          const targetJawAngle = Math.max(0.04, (syllable * 0.14 + vowel * 0.1 + accent * 0.06) + 0.12);
          jawPivot.rotation.x = THREE.MathUtils.lerp(jawPivot.rotation.x, targetJawAngle, 0.45);

          // Lower lip moves down and stretches
          lowerLip.scale.y = 1 + targetJawAngle * 0.8;
          upperLip.position.y = -0.015 + Math.sin(time * 16) * 0.008;

          // Head gives slight affirmative nodding cadence while speaking
          if (headGroup) {
            headGroup.position.y = 0.95 + Math.sin(time * 10) * 0.012;
          }
        } else {
          // Idle: Closed mouth
          jawPivot.rotation.x = THREE.MathUtils.lerp(jawPivot.rotation.x, 0, 0.2);
          lowerLip.scale.y = THREE.MathUtils.lerp(lowerLip.scale.y, 1, 0.2);
          upperLip.position.y = THREE.MathUtils.lerp(upperLip.position.y, -0.015, 0.2);
          if (headGroup) {
            headGroup.position.y = THREE.MathUtils.lerp(headGroup.position.y, 0.95, 0.1);
          }
        }
      }

      // --- EYE BLINKING ANIMATION ---
      blinkTimer += delta;
      if (blinkTimer > 3.8 && !isBlinking) {
        isBlinking = true;
        blinkTimer = 0;
      }

      if (leftEyelid && rightEyelid) {
        if (isBlinking) {
          // Close eyelids
          leftEyelid.scale.y = 2.6;
          rightEyelid.scale.y = 2.6;
          leftEyelid.position.y = 0.22;
          rightEyelid.position.y = 0.22;

          if (blinkTimer > 0.16) {
            isBlinking = false;
            blinkTimer = 0;
          }
        } else {
          // Open eyes
          leftEyelid.scale.y = THREE.MathUtils.lerp(leftEyelid.scale.y, 1, 0.3);
          rightEyelid.scale.y = THREE.MathUtils.lerp(rightEyelid.scale.y, 1, 0.3);
          leftEyelid.position.y = THREE.MathUtils.lerp(leftEyelid.position.y, 0.28, 0.3);
          rightEyelid.position.y = THREE.MathUtils.lerp(rightEyelid.position.y, 0.28, 0.3);
        }
      }

      // Rotate HUD rings
      if (hudGroup) {
        hudGroup.rotation.z += 0.008;
        hudGroup.rotation.x = Math.sin(time * 0.5) * 0.1;
      }

      // Slowly float particles upwards
      if (particles) {
        const positions = particles.geometry.attributes.position.array as Float32Array;
        for (let i = 1; i < positions.length; i += 3) {
          positions[i] += 0.003;
          if (positions[i] > 3) positions[i] = -0.5;
        }
        particles.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Handle Resize
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isSpeaking]);

  return (
    <div className={`relative w-full h-[480px] sm:h-[540px] lg:h-[600px] select-none rounded-3xl overflow-hidden border-2 border-primary/50 bg-black/90 shadow-[0_0_60px_rgba(0,255,65,0.25)] flex items-center justify-center ${className}`}>
      {/* 3D Cyber Stage Platform Floor Glow */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-primary/25 via-cyan-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-4 w-80 h-16 rounded-[100%] bg-primary/35 blur-2xl pointer-events-none" />

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md">
          <Loader2 className="w-10 h-10 text-primary animate-spin mb-3" />
          <span className="font-mono text-xs text-primary/80 uppercase tracking-widest">
            INITIALIZING 3D TALKING MESH...
          </span>
        </div>
      )}

      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full relative z-0 flex items-center justify-center cursor-crosshair" />

      {/* Cyber Status Overlay (Top) */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 font-mono text-xs bg-black/80 border border-primary/40 px-3.5 py-1.5 rounded-full backdrop-blur-md">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="text-white font-bold tracking-wider">3D TALKING AVATAR // LIVE LIP-SYNC</span>
      </div>

      {/* Speaking Indicator & Audio Equalizer (Bottom) */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 font-mono text-xs bg-black/85 border border-primary/40 px-3.5 py-1.5 rounded-full backdrop-blur-md">
        <span className="text-primary text-[11px] font-semibold">
          {isSpeaking ? "SPEECH PHONEMES ACTIVE" : "CURSOR TRACKING // READY"}
        </span>
        <div className="flex items-end gap-1 h-3.5">
          {[0.4, 0.9, 0.6, 1, 0.7, 0.8, 0.3].map((h, i) => (
            <span
              key={i}
              style={{
                height: isSpeaking ? `${h * 100}%` : "25%",
                transition: "height 0.15s ease",
              }}
              className="w-1 bg-primary rounded-sm inline-block"
            />
          ))}
        </div>
      </div>

      {/* Switch to Video Option if user wants or provides AI-video */}
      {onToggleVideoMode && (
        <button
          onClick={onToggleVideoMode}
          className="absolute top-4 right-4 z-20 flex items-center gap-1.5 font-mono text-[11px] bg-black/80 hover:bg-primary/20 border border-primary/40 hover:border-primary text-primary px-3 py-1.5 rounded-full transition-colors backdrop-blur-md cursor-pointer"
          title="Switch to AI Video Mode"
        >
          <User className="w-3.5 h-3.5" />
          <span>{hasVideoAvailable ? "Switch to Video" : "Upload AI Video"}</span>
        </button>
      )}
    </div>
  );
};
