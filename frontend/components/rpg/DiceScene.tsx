'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX } from 'lucide-react';
import {
    buildPolyhedralDice,
    createDicePBRTextures,
    getTargetQuaternionForFace,
    randomInt,
    type DiceMaterialPreset,
    type DicePBRTextures,
    type DiceType,
    type PolyhedralDiceData,
} from '@/lib/dice-geometry';
import { playBounceImpact, playRollSettle, playRollStart } from '@/lib/dice-audio';

interface DiceSceneProps {
    diceType: DiceType;
    materialPreset: DiceMaterialPreset;
    throwTrigger: number;
    muted: boolean;
    onToggleMute: () => void;
    onResult?: (value: number, isCrit: boolean, isFumble: boolean) => void;
    onClickRoll?: () => void;
}

const ROLL_DURATION = 1.4;
const REST_Y = 1.08;

function applyMaterialPreset(
    mat: THREE.MeshPhysicalMaterial,
    preset: DiceMaterialPreset,
    textures: DicePBRTextures
) {
    mat.map = textures.map;
    mat.bumpMap = textures.bumpMap;
    mat.roughnessMap = textures.roughnessMap;
    mat.emissiveMap = textures.emissiveMap;
    mat.color.set('#ffffff');
    mat.emissive.set('#ffffff');
    mat.roughness = 1.0;

    if (preset === 'obsidian') {
        mat.metalness = 0.24;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.08;
        mat.iridescence = 0.38;
        mat.iridescenceIOR = 1.32;
        mat.iridescenceThicknessMinimum = 140;
        mat.iridescenceThicknessMaximum = 420;
        mat.bumpScale = 0.042;
        mat.emissiveIntensity = 0.85;
        mat.transmission = 0;
        mat.thickness = 0;
        mat.ior = 1.5;
        mat.anisotropy = 0;
    } else if (preset === 'crimson-glass') {
        mat.metalness = 0.05;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.04;
        mat.transmission = 0.58;
        mat.thickness = 1.6;
        mat.ior = 1.52;
        mat.attenuationColor.set('#E50914');
        mat.attenuationDistance = 1.9;
        mat.iridescence = 0.18;
        mat.iridescenceIOR = 1.4;
        mat.iridescenceThicknessMinimum = 120;
        mat.iridescenceThicknessMaximum = 320;
        mat.bumpScale = 0.036;
        mat.emissiveIntensity = 0.9;
        mat.anisotropy = 0;
    } else {
        mat.metalness = 0.88;
        mat.clearcoat = 0.35;
        mat.clearcoatRoughness = 0.18;
        mat.anisotropy = 0.55;
        mat.iridescence = 0.12;
        mat.iridescenceIOR = 1.3;
        mat.iridescenceThicknessMinimum = 100;
        mat.iridescenceThicknessMaximum = 260;
        mat.bumpScale = 0.048;
        mat.emissiveIntensity = 0.72;
        mat.transmission = 0;
        mat.thickness = 0;
        mat.ior = 1.5;
    }
    mat.needsUpdate = true;
}

export default function DiceScene({
    diceType,
    materialPreset,
    throwTrigger,
    muted,
    onToggleMute,
    onResult,
    onClickRoll,
}: DiceSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const mutedRef = useRef(muted);
    const presetRef = useRef(materialPreset);
    const diceTypeRef = useRef(diceType);
    const onResultRef = useRef(onResult);
    const onClickRollRef = useRef(onClickRoll);

    useEffect(() => {
        mutedRef.current = muted;
    }, [muted]);

    useEffect(() => {
        presetRef.current = materialPreset;
    }, [materialPreset]);

    useEffect(() => {
        diceTypeRef.current = diceType;
    }, [diceType]);

    useEffect(() => {
        onResultRef.current = onResult;
    }, [onResult]);

    useEffect(() => {
        onClickRollRef.current = onClickRoll;
    }, [onClickRoll]);

    // Persistent refs for Three.js objects updated when diceType / materialPreset / throwTrigger change
    const sceneApiRef = useRef<{
        rebuildDice: (type: DiceType, preset: DiceMaterialPreset) => void;
        triggerRoll: () => void;
    } | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#0F0714');
        scene.fog = new THREE.Fog('#0F0714', 13, 28);

        const camera = new THREE.PerspectiveCamera(
            36,
            container.clientWidth / Math.max(1, container.clientHeight),
            0.1,
            60
        );
        camera.position.set(0, 6.2, 8.2);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.minPolarAngle = Math.PI / 5.5;
        controls.maxPolarAngle = Math.PI / 2.4;
        controls.target.set(0, 1.0, 0);
        controls.update();

        // Procedural Studio PMREM Environment (zero external network fetches)
        const pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        const envRT = pmrem.fromScene(roomEnv, 0.04);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.75;
        roomEnv.dispose();
        pmrem.dispose();

        // Studio Lighting
        scene.add(new THREE.AmbientLight('#dcd0ee', 0.35));
        scene.add(new THREE.HemisphereLight('#f5efff', '#1B0D22', 0.55));

        const keyLight = new THREE.DirectionalLight('#ffffff', 2.2);
        keyLight.position.set(4.5, 9, 4.5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 24;
        keyLight.shadow.camera.left = -5.5;
        keyLight.shadow.camera.right = 5.5;
        keyLight.shadow.camera.top = 5.5;
        keyLight.shadow.camera.bottom = -5.5;
        scene.add(keyLight);

        const neonRim = new THREE.PointLight('#39FF14', 14, 15);
        neonRim.position.set(-4.5, 3.4, -2.5);
        scene.add(neonRim);

        const crimsonRim = new THREE.PointLight('#E50914', 16, 15);
        crimsonRim.position.set(4.5, 3.0, 2.5);
        scene.add(crimsonRim);

        // Obsidian-Plum Dice Tray
        const trayGroup = new THREE.Group();
        const trayFloorGeo = new THREE.CircleGeometry(5.2, 64);
        const trayFloorMat = new THREE.MeshStandardMaterial({
            color: '#120819',
            roughness: 0.82,
            metalness: 0.18,
        });
        const trayFloor = new THREE.Mesh(trayFloorGeo, trayFloorMat);
        trayFloor.rotation.x = -Math.PI / 2;
        trayFloor.receiveShadow = true;
        trayGroup.add(trayFloor);

        const innerRingGeo = new THREE.RingGeometry(1.95, 1.98, 64);
        const innerRingMat = new THREE.MeshBasicMaterial({
            color: '#381E44',
            transparent: true,
            opacity: 0.8,
        });
        const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
        innerRing.rotation.x = -Math.PI / 2;
        innerRing.position.y = 0.008;
        trayGroup.add(innerRing);

        const outerRingGeo = new THREE.RingGeometry(3.35, 3.375, 64);
        const outerRingMat = new THREE.MeshBasicMaterial({
            color: '#39FF14',
            transparent: true,
            opacity: 0.22,
            toneMapped: false,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = 0.01;
        trayGroup.add(outerRing);

        const rimGeo = new THREE.TorusGeometry(5.2, 0.14, 16, 64);
        const rimMat = new THREE.MeshStandardMaterial({
            color: '#24112E',
            roughness: 0.35,
            metalness: 0.75,
        });
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.12;
        rim.receiveShadow = true;
        trayGroup.add(rim);
        scene.add(trayGroup);

        // Impact Shockwave Ring
        const shockGeo = new THREE.RingGeometry(0.82, 0.94, 48);
        const shockMat = new THREE.MeshBasicMaterial({
            color: '#39FF14',
            transparent: true,
            opacity: 0,
            toneMapped: false,
        });
        const shockwave = new THREE.Mesh(shockGeo, shockMat);
        shockwave.rotation.x = -Math.PI / 2;
        shockwave.position.y = 0.025;
        shockwave.visible = false;
        scene.add(shockwave);

        // Dice Group & Materials
        const diceGroup = new THREE.Group();
        diceGroup.position.set(0, REST_Y, 0);
        scene.add(diceGroup);

        const diceMat = new THREE.MeshPhysicalMaterial();
        const edgeMat = new THREE.LineBasicMaterial({
            color: '#39FF14',
            transparent: true,
            opacity: 0.55,
            toneMapped: false,
        });

        let currentData: PolyhedralDiceData | null = null;
        let currentTextures: DicePBRTextures | null = null;
        let diceMesh: THREE.Mesh | null = null;
        let edgeLines: THREE.LineSegments | null = null;

        // Roll Animation State
        const anim = {
            rolling: false,
            elapsed: 0,
            idleTime: 0,
            launchOffset: new THREE.Vector2(0, 0),
            spinAxis: new THREE.Vector3(1, 0.7, 0.4).normalize(),
            spinSpeed: 16,
            targetQuat: new THREE.Quaternion(),
            pendingValue: 20,
            pendingCrit: false,
            pendingFumble: false,
            resultEmitted: false,
            impactFlash: 0,
            lastBounceIdx: -1,
            hasRolledOnce: false,
        };

        const tmpQuat = new THREE.Quaternion();
        const spinQuat = new THREE.Quaternion();

        const rebuildDice = (type: DiceType, preset: DiceMaterialPreset) => {
            if (diceMesh) {
                diceGroup.remove(diceMesh);
                diceMesh = null;
            }
            if (edgeLines) {
                diceGroup.remove(edgeLines);
                edgeLines = null;
            }
            if (currentData) {
                currentData.geometry.dispose();
                currentData.edgesGeometry.dispose();
            }
            if (currentTextures) {
                currentTextures.dispose();
            }

            currentData = buildPolyhedralDice(type, 1.05);
            currentTextures = createDicePBRTextures(currentData, preset, type);
            applyMaterialPreset(diceMat, preset, currentTextures);

            edgeMat.color.set(
                preset === 'obsidian'
                    ? '#39FF14'
                    : preset === 'crimson-glass'
                      ? '#E50914'
                      : '#B8AFC4'
            );
            edgeMat.opacity = preset === 'obsidian' ? 0.55 : 0.45;
            shockMat.color.set(preset === 'crimson-glass' ? '#E50914' : '#39FF14');

            diceMesh = new THREE.Mesh(currentData.geometry, diceMat);
            diceMesh.castShadow = true;
            diceMesh.receiveShadow = true;
            diceGroup.add(diceMesh);

            edgeLines = new THREE.LineSegments(currentData.edgesGeometry, edgeMat);
            edgeLines.scale.setScalar(1.003);
            diceGroup.add(edgeLines);

            const maxFace = currentData.faces.reduce(
                (best, f) => (f.value > best.value ? f : best),
                currentData.faces[0]
            );
            const q = getTargetQuaternionForFace(
                maxFace.normal,
                new THREE.Vector3(0, 0.62, 0.78).normalize()
            );
            anim.rolling = false;
            anim.hasRolledOnce = false;
            anim.targetQuat.copy(q);
            diceGroup.position.set(0, REST_Y, 0);
            diceGroup.quaternion.copy(q);
        };

        const triggerRoll = () => {
            if (!currentData) return;
            const faceIdx = randomInt(currentData.faces.length);
            const chosenFace = currentData.faces[faceIdx];
            const maxVal = Math.max(...currentData.faces.map((f) => f.value));
            const minVal = Math.min(...currentData.faces.map((f) => f.value));

            const targetQ = getTargetQuaternionForFace(
                chosenFace.normal,
                new THREE.Vector3(0, 0.62, 0.78).normalize()
            );

            anim.rolling = true;
            anim.hasRolledOnce = true;
            anim.elapsed = 0;
            anim.resultEmitted = false;
            anim.lastBounceIdx = 0;
            anim.pendingValue = chosenFace.value;
            anim.pendingCrit = chosenFace.value === maxVal && diceTypeRef.current !== 'd4';
            anim.pendingFumble = chosenFace.value === minVal && diceTypeRef.current === 'd20';
            anim.targetQuat.copy(targetQ);

            const angle = Math.random() * Math.PI * 2;
            const dist = 1.4 + Math.random() * 0.7;
            anim.launchOffset.set(Math.cos(angle) * dist, Math.sin(angle) * dist);
            anim.spinAxis
                .set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
                .normalize();
            if (anim.spinAxis.lengthSq() < 0.01) anim.spinAxis.set(1, 0.6, 0.3).normalize();
            anim.spinSpeed = 14 + Math.random() * 8;

            playRollStart(presetRef.current, mutedRef.current);
        };

        rebuildDice(diceTypeRef.current, presetRef.current);
        sceneApiRef.current = { rebuildDice, triggerRoll };

        // Raycast click on die to roll (distinguish click vs orbit drag)
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        let downX = 0;
        let downY = 0;

        const onPointerDown = (e: PointerEvent) => {
            downX = e.clientX;
            downY = e.clientY;
        };

        const onPointerUp = (e: PointerEvent) => {
            const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
            if (moved > 6 || !diceMesh) return;
            const rect = renderer.domElement.getBoundingClientRect();
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointer, camera);
            if (raycaster.intersectObject(diceMesh, false).length > 0) {
                onClickRollRef.current?.();
            }
        };

        renderer.domElement.addEventListener('pointerdown', onPointerDown);
        renderer.domElement.addEventListener('pointerup', onPointerUp);

        // ResizeObserver for crisp responsive framing
        const ro = new ResizeObserver(() => {
            if (!container) return;
            const w = container.clientWidth;
            const h = Math.max(1, container.clientHeight);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });
        ro.observe(container);

        // Pure Three.js r187 THREE.Timer (zero deprecated THREE.Clock!)
        const timer = new THREE.Timer();
        timer.connect(document);

        renderer.setAnimationLoop(() => {
            timer.update();
            const delta = Math.min(timer.getDelta(), 0.05);

            if (anim.rolling) {
                anim.elapsed += delta;
                const t = Math.min(anim.elapsed / ROLL_DURATION, 1);

                let bounceY = 0;
                let bounceIdx = 0;
                if (t < 0.48) {
                    const u = t / 0.48;
                    bounceY = Math.sin(u * Math.PI) * 2.35;
                    bounceIdx = 0;
                } else if (t < 0.78) {
                    const u = (t - 0.48) / 0.3;
                    bounceY = Math.sin(u * Math.PI) * 0.92;
                    bounceIdx = 1;
                } else if (t < 0.95) {
                    const u = (t - 0.78) / 0.17;
                    bounceY = Math.sin(u * Math.PI) * 0.28;
                    bounceIdx = 2;
                } else {
                    bounceY = 0;
                    bounceIdx = 3;
                }

                if (bounceIdx > anim.lastBounceIdx && bounceIdx > 0) {
                    anim.lastBounceIdx = bounceIdx;
                    const intensity = bounceIdx === 1 ? 1.0 : bounceIdx === 2 ? 0.62 : 0.32;
                    anim.impactFlash = intensity;
                    playBounceImpact(presetRef.current, intensity, mutedRef.current);
                }

                const horizEase = 1 - Math.pow(1 - t, 2.6);
                const px = anim.launchOffset.x * (1 - horizEase);
                const pz = anim.launchOffset.y * (1 - horizEase);
                diceGroup.position.set(px, REST_Y + bounceY, pz);

                if (t < 0.62) {
                    const spinAmount = anim.spinSpeed * delta * (1 - t * 0.45);
                    spinQuat.setFromAxisAngle(anim.spinAxis, spinAmount);
                    diceGroup.quaternion.premultiply(spinQuat).normalize();
                } else {
                    const settleT = (t - 0.62) / 0.38;
                    const smooth = 1 - Math.pow(1 - settleT, 3);
                    tmpQuat.copy(diceGroup.quaternion);
                    diceGroup.quaternion
                        .copy(tmpQuat)
                        .slerp(anim.targetQuat, Math.min(1, smooth * 0.28 + delta * 6));
                }

                if (t >= 1) {
                    diceGroup.position.set(0, REST_Y, 0);
                    diceGroup.quaternion.copy(anim.targetQuat);
                    anim.rolling = false;
                    if (!anim.resultEmitted) {
                        anim.resultEmitted = true;
                        playRollSettle(anim.pendingCrit, anim.pendingFumble, mutedRef.current);
                        onResultRef.current?.(
                            anim.pendingValue,
                            anim.pendingCrit,
                            anim.pendingFumble
                        );
                    }
                }
            } else {
                anim.idleTime += delta;
                diceGroup.position.y = REST_Y + Math.sin(anim.idleTime * 1.8) * 0.045;
                if (!anim.hasRolledOnce) {
                    diceGroup.rotation.y += delta * 0.36;
                    diceGroup.rotation.x += delta * 0.12;
                }
            }

            if (anim.impactFlash > 0.01) {
                anim.impactFlash = Math.max(0, anim.impactFlash - delta * 2.8);
                const s = 1 + (1 - anim.impactFlash) * 2.3;
                shockwave.scale.set(s, s, 1);
                shockMat.opacity = anim.impactFlash * 0.65;
                shockwave.visible = true;
            } else {
                shockwave.visible = false;
            }

            controls.update();
            renderer.render(scene, camera);
        });

        return () => {
            sceneApiRef.current = null;
            renderer.setAnimationLoop(null);
            timer.disconnect();
            ro.disconnect();
            controls.dispose();
            renderer.domElement.removeEventListener('pointerdown', onPointerDown);
            renderer.domElement.removeEventListener('pointerup', onPointerUp);

            if (currentData) {
                currentData.geometry.dispose();
                currentData.edgesGeometry.dispose();
            }
            if (currentTextures) currentTextures.dispose();

            diceMat.dispose();
            edgeMat.dispose();
            trayFloorGeo.dispose();
            trayFloorMat.dispose();
            innerRingGeo.dispose();
            innerRingMat.dispose();
            outerRingGeo.dispose();
            outerRingMat.dispose();
            rimGeo.dispose();
            rimMat.dispose();
            shockGeo.dispose();
            shockMat.dispose();
            envRT.dispose();
            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    // Rebuild geometry/material when user switches polyhedron or PBR preset
    useEffect(() => {
        sceneApiRef.current?.rebuildDice(diceType, materialPreset);
    }, [diceType, materialPreset]);

    // Trigger roll when throwTrigger increments
    const lastThrowRef = useRef(0);
    useEffect(() => {
        if (throwTrigger === 0 || throwTrigger === lastThrowRef.current) return;
        lastThrowRef.current = throwTrigger;
        sceneApiRef.current?.triggerRoll();
    }, [throwTrigger]);

    return (
        <div className="relative w-full h-105 md:h-125 rounded-2xl overflow-hidden border border-stroke bg-bg shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            {/* Subtle HUD top bar */}
            <div className="pointer-events-none absolute top-3.5 left-4 z-10 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
                    THREE.JS PBR ENGINE · {diceType.toUpperCase()}
                </span>
            </div>

            <div className="absolute top-3 right-3.5 z-10 flex items-center gap-3">
                <span className="pointer-events-none hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    ARRASTE PARA GIRAR · CLIQUE PARA ROLAR
                </span>
                <button
                    type="button"
                    onClick={onToggleMute}
                    aria-label={muted ? 'Ativar som dos dados' : 'Silenciar som dos dados'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stroke bg-surface/85 backdrop-blur-sm text-[10px] font-mono uppercase tracking-[0.15em] text-text-secondary hover:text-white hover:border-neon-green/50 transition-colors cursor-pointer"
                >
                    {muted ? (
                        <>
                            <VolumeX className="w-3.5 h-3.5 text-crimson" />
                            <span>Mudo</span>
                        </>
                    ) : (
                        <>
                            <Volume2 className="w-3.5 h-3.5 text-neon-green" />
                            <span>Som</span>
                        </>
                    )}
                </button>
            </div>

            <div
                ref={containerRef}
                className="w-full h-full cursor-grab active:cursor-grabbing"
            />
        </div>
    );
}
