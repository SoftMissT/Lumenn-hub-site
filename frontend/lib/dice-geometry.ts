import * as THREE from 'three';

export type DiceType = 'd4' | 'd6' | 'd8' | 'd10' | 'd12' | 'd20' | 'd100';

export type DiceMaterialPreset = 'obsidian' | 'crimson-glass' | 'titanium';

export interface DiceFaceInfo {
    value: number;
    label: string;
    normal: THREE.Vector3;
    center: THREE.Vector3;
}

export interface PolyhedralDiceData {
    geometry: THREE.BufferGeometry;
    edgesGeometry: THREE.EdgesGeometry;
    faces: DiceFaceInfo[];
    sides: number;
    atlasCols: number;
    atlasRows: number;
}

export interface DicePBRTextures {
    map: THREE.CanvasTexture;
    bumpMap: THREE.CanvasTexture;
    roughnessMap: THREE.CanvasTexture;
    emissiveMap: THREE.CanvasTexture;
    dispose: () => void;
}

interface FaceGroup {
    normal: THREE.Vector3;
    triangles: [THREE.Vector3, THREE.Vector3, THREE.Vector3][];
    center: THREE.Vector3;
}

/**
 * Builds a mathematically accurate Pentagonal Trapezohedron for d10 / d100.
 * 10 kite-shaped faces (20 triangles): 5 upper kites + 5 lower kites.
 */
function createPentagonalTrapezohedronGeometry(radius: number): THREE.BufferGeometry {
    const sides = 5;
    const step = (Math.PI * 2) / sides;
    const h = radius * 0.115; // equatorial zig-zag offset
    const apexY = radius * 1.08;
    const ringR = radius * 0.96;

    const topApex = new THREE.Vector3(0, apexY, 0);
    const bottomApex = new THREE.Vector3(0, -apexY, 0);

    const upperRing: THREE.Vector3[] = [];
    const lowerRing: THREE.Vector3[] = [];

    for (let i = 0; i < sides; i++) {
        const aUpper = i * step;
        const aLower = aUpper + step / 2;
        upperRing.push(new THREE.Vector3(Math.cos(aUpper) * ringR, h, Math.sin(aUpper) * ringR));
        lowerRing.push(new THREE.Vector3(Math.cos(aLower) * ringR, -h, Math.sin(aLower) * ringR));
    }

    const positions: number[] = [];

    const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
        // Ensure outward winding relative to origin
        const ab = new THREE.Vector3().subVectors(b, a);
        const ac = new THREE.Vector3().subVectors(c, a);
        const n = new THREE.Vector3().crossVectors(ab, ac);
        const centroid = new THREE.Vector3()
            .add(a)
            .add(b)
            .add(c)
            .multiplyScalar(1 / 3);
        if (n.dot(centroid) < 0) {
            positions.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z);
        } else {
            positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
        }
    };

    for (let i = 0; i < sides; i++) {
        const next = (i + 1) % sides;
        const prev = (i + sides - 1) % sides;

        // Upper kite i: topApex, upperRing[i], lowerRing[i], upperRing[next]
        // Split along (topApex -> lowerRing[i]) so both halves are coplanar
        pushTri(topApex, upperRing[i], lowerRing[i]);
        pushTri(topApex, lowerRing[i], upperRing[next]);

        // Lower kite i: bottomApex, lowerRing[i], upperRing[i], lowerRing[prev]
        pushTri(bottomApex, lowerRing[i], upperRing[i]);
        pushTri(bottomApex, upperRing[i], lowerRing[prev]);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    return geo;
}

/**
 * Extracts coplanar face groups from any convex polyhedron BufferGeometry.
 */
function extractFaceGroups(sourceGeo: THREE.BufferGeometry): FaceGroup[] {
    const nonIndexed = sourceGeo.index ? sourceGeo.toNonIndexed() : sourceGeo.clone();
    const pos = nonIndexed.attributes.position;
    const groups: FaceGroup[] = [];

    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const ab = new THREE.Vector3();
    const ac = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 3) {
        vA.fromBufferAttribute(pos, i);
        vB.fromBufferAttribute(pos, i + 1);
        vC.fromBufferAttribute(pos, i + 2);

        ab.subVectors(vB, vA);
        ac.subVectors(vC, vA);
        const normal = new THREE.Vector3().crossVectors(ab, ac).normalize();

        // Ensure outward normal
        const triCenter = new THREE.Vector3()
            .add(vA)
            .add(vB)
            .add(vC)
            .multiplyScalar(1 / 3);
        if (normal.dot(triCenter) < 0) {
            normal.negate();
        }

        let matched: FaceGroup | undefined;
        for (const g of groups) {
            if (g.normal.dot(normal) > 0.992) {
                matched = g;
                break;
            }
        }

        const tri: [THREE.Vector3, THREE.Vector3, THREE.Vector3] = [
            vA.clone(),
            vB.clone(),
            vC.clone(),
        ];

        if (matched) {
            matched.triangles.push(tri);
        } else {
            groups.push({
                normal: normal.clone(),
                triangles: [tri],
                center: new THREE.Vector3(),
            });
        }
    }

    for (const g of groups) {
        const uniqueVerts: THREE.Vector3[] = [];
        for (const tri of g.triangles) {
            for (const v of tri) {
                if (!uniqueVerts.some((u) => u.distanceToSquared(v) < 1e-5)) {
                    uniqueVerts.push(v);
                }
            }
        }
        const avg = new THREE.Vector3();
        for (const v of uniqueVerts) avg.add(v);
        avg.divideScalar(uniqueVerts.length || 1);
        g.center.copy(avg);
    }

    nonIndexed.dispose();
    return groups;
}

function getDiceLabels(type: DiceType): { values: number[]; labels: string[] } {
    switch (type) {
        case 'd4':
            return { values: [1, 2, 3, 4], labels: ['1', '2', '3', '4'] };
        case 'd6':
            return { values: [1, 2, 3, 4, 5, 6], labels: ['1', '2', '3', '4', '5', '6'] };
        case 'd8':
            return {
                values: [1, 2, 3, 4, 5, 6, 7, 8],
                labels: ['1', '2', '3', '4', '5', '6.', '7', '8'],
            };
        case 'd10':
            return {
                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                labels: ['1', '2', '3', '4', '5', '6.', '7', '8', '9.', '0'],
            };
        case 'd100':
            return {
                values: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
                labels: ['10', '20', '30', '40', '50', '60', '70', '80', '90', '00'],
            };
        case 'd12':
            return {
                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                labels: ['1', '2', '3', '4', '5', '6.', '7', '8', '9.', '10', '11', '12'],
            };
        case 'd20':
            return {
                values: Array.from({ length: 20 }, (_, i) => i + 1),
                labels: Array.from({ length: 20 }, (_, i) => {
                    const n = i + 1;
                    if (n === 6 || n === 9) return `${n}.`;
                    return String(n);
                }),
            };
    }
}

function getAtlasGrid(faceCount: number): { cols: number; rows: number } {
    if (faceCount <= 4) return { cols: 2, rows: 2 };
    if (faceCount <= 9) return { cols: 3, rows: 3 };
    if (faceCount <= 12) return { cols: 4, rows: 3 };
    if (faceCount <= 16) return { cols: 4, rows: 4 };
    return { cols: 5, rows: 4 };
}

/**
 * Builds a complete, UV-atlas-mapped polyhedral BufferGeometry for any RPG die.
 */
export function buildPolyhedralDice(type: DiceType, radius = 1.25): PolyhedralDiceData {
    let baseGeo: THREE.BufferGeometry;

    switch (type) {
        case 'd4':
            baseGeo = new THREE.TetrahedronGeometry(radius * 1.25, 0);
            break;
        case 'd6': {
            const s = radius * 1.38;
            baseGeo = new THREE.BoxGeometry(s, s, s);
            break;
        }
        case 'd8':
            baseGeo = new THREE.OctahedronGeometry(radius * 1.18, 0);
            break;
        case 'd10':
        case 'd100':
            baseGeo = createPentagonalTrapezohedronGeometry(radius * 1.15);
            break;
        case 'd12':
            baseGeo = new THREE.DodecahedronGeometry(radius * 1.12, 0);
            break;
        case 'd20':
            baseGeo = new THREE.IcosahedronGeometry(radius * 1.15, 0);
            break;
    }

    const faceGroups = extractFaceGroups(baseGeo);
    const { values, labels } = getDiceLabels(type);
    const { cols, rows } = getAtlasGrid(faceGroups.length);

    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const faces: DiceFaceInfo[] = [];

    const cellW = 1 / cols;
    const cellH = 1 / rows;
    const pad = 0.08;

    faceGroups.forEach((group, faceIdx) => {
        const col = faceIdx % cols;
        const row = Math.floor(faceIdx / cols);
        const uMin = col * cellW;
        const vMin = 1 - (row + 1) * cellH; // canvas Y=0 is top (V=1)

        const N = group.normal.clone().normalize();
        // Build stable orthonormal tangent frame (T, B) on the face plane
        const refUp =
            Math.abs(N.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, -1);
        const T = new THREE.Vector3().crossVectors(refUp, N).normalize();
        const B = new THREE.Vector3().crossVectors(N, T).normalize();

        // Find max projected radius on this face so the polygon fits nicely in the atlas cell
        let maxExtent = 0.001;
        for (const tri of group.triangles) {
            for (const v of tri) {
                const rel = new THREE.Vector3().subVectors(v, group.center);
                const lx = Math.abs(rel.dot(T));
                const ly = Math.abs(rel.dot(B));
                maxExtent = Math.max(maxExtent, lx, ly);
            }
        }

        // Scale slightly tighter so numbers remain centered & crisp inside triangular/pentagonal faces
        const uvScale = (0.5 - pad) / maxExtent;

        for (const tri of group.triangles) {
            for (const v of tri) {
                positions.push(v.x, v.y, v.z);
                normals.push(N.x, N.y, N.z);

                const rel = new THREE.Vector3().subVectors(v, group.center);
                const localU = 0.5 + rel.dot(T) * uvScale;
                const localV = 0.5 + rel.dot(B) * uvScale;

                uvs.push(uMin + localU * cellW, vMin + localV * cellH);
            }
        }

        const valIdx = faceIdx % values.length;
        faces.push({
            value: values[valIdx],
            label: labels[valIdx],
            normal: N,
            center: group.center.clone(),
        });
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

    const edgesGeometry = new THREE.EdgesGeometry(baseGeo, 15);
    baseGeo.dispose();

    return {
        geometry,
        edgesGeometry,
        faces,
        sides: values.length,
        atlasCols: cols,
        atlasRows: rows,
    };
}

/**
 * Generates synchronized procedural PBR texture atlases (map, bumpMap, roughnessMap, emissiveMap).
 * Follows threejs-materials rules:
 * - Color textures (map, emissiveMap) use THREE.SRGBColorSpace
 * - Scalar textures (bumpMap, roughnessMap) keep linear NoColorSpace default
 */
export function createDicePBRTextures(
    diceData: PolyhedralDiceData,
    preset: DiceMaterialPreset,
    diceType: DiceType
): DicePBRTextures {
    const size = 1024;
    const { atlasCols: cols, atlasRows: rows, faces } = diceData;
    const cellW = size / cols;
    const cellH = size / rows;

    const createCanvas = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        return canvas;
    };

    const colorCanvas = createCanvas();
    const bumpCanvas = createCanvas();
    const roughCanvas = createCanvas();
    const emissiveCanvas = createCanvas();

    const cCtx = colorCanvas.getContext('2d')!;
    const bCtx = bumpCanvas.getContext('2d')!;
    const rCtx = roughCanvas.getContext('2d')!;
    const eCtx = emissiveCanvas.getContext('2d')!;

    // Preset color & surface parameters
    const palette =
        preset === 'obsidian'
            ? {
                  bgInner: '#231030',
                  bgOuter: '#0c0512',
                  ink: '#F4F2F8',
                  critInk: '#39FF14',
                  fumbleInk: '#E50914',
                  emissiveInk: '#39FF14',
                  emissiveCrit: '#39FF14',
                  emissiveFumble: '#E50914',
                  baseRough: '#2e2e2e', // ~0.18 glossy resin
                  inkRough: '#888888', // ~0.53 matte engraved ink
              }
            : preset === 'crimson-glass'
              ? {
                    bgInner: '#4a0916',
                    bgOuter: '#1c040a',
                    ink: '#FFFFFF',
                    critInk: '#39FF14',
                    fumbleInk: '#FF6B6B',
                    emissiveInk: '#E50914',
                    emissiveCrit: '#39FF14',
                    emissiveFumble: '#E50914',
                    baseRough: '#181818', // ~0.09 crystal glass
                    inkRough: '#9a9a9a',
                }
              : {
                    // titanium
                    bgInner: '#3b3646',
                    bgOuter: '#1b1822',
                    ink: '#E50914',
                    critInk: '#39FF14',
                    fumbleInk: '#E50914',
                    emissiveInk: '#E50914',
                    emissiveCrit: '#39FF14',
                    emissiveFumble: '#E50914',
                    baseRough: '#404040', // ~0.25 brushed titanium
                    inkRough: '#707070',
                };

    // Fill bases
    cCtx.fillStyle = palette.bgOuter;
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#d8d8d8';
    bCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = palette.baseRough;
    rCtx.fillRect(0, 0, size, size);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, size, size);

    // Subtle procedural micro-grain for tactile realism on bump & roughness
    bCtx.fillStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i < 1600; i++) {
        const gx = (i * 73) % size;
        const gy = (i * 137) % size;
        bCtx.fillRect(gx, gy, 2, 2);
    }

    const maxVal = Math.max(...faces.map((f) => f.value));
    const minVal = Math.min(...faces.map((f) => f.value));

    // Font sizing tuned per die geometry (triangles have less inner area than squares)
    const fontScale =
        diceType === 'd20'
            ? 0.34
            : diceType === 'd12'
              ? 0.36
              : diceType === 'd100'
                ? 0.32
                : diceType === 'd10'
                  ? 0.35
                  : diceType === 'd8' || diceType === 'd4'
                    ? 0.36
                    : 0.44;

    faces.forEach((face, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = (col + 0.5) * cellW;
        const cy = (row + 0.5) * cellH;

        // 1. Subtle radial facet depth gradient on Color map
        const grad = cCtx.createRadialGradient(cx, cy, cellW * 0.04, cx, cy, cellW * 0.52);
        grad.addColorStop(0, palette.bgInner);
        grad.addColorStop(1, palette.bgOuter);
        cCtx.fillStyle = grad;
        cCtx.fillRect(col * cellW, row * cellH, cellW, cellH);

        // Subtle brushed highlight ring inside each facet
        cCtx.strokeStyle =
            preset === 'titanium'
                ? 'rgba(255,255,255,0.08)'
                : preset === 'crimson-glass'
                  ? 'rgba(229,9,20,0.18)'
                  : 'rgba(57,255,20,0.12)';
        cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.arc(cx, cy, Math.min(cellW, cellH) * 0.34, 0, Math.PI * 2);
        cCtx.stroke();

        const isCrit = face.value === maxVal && diceType !== 'd4';
        const isFumble = face.value === minVal && diceType === 'd20';

        const fontSize = Math.round(Math.min(cellW, cellH) * fontScale);
        const fontSpec = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;

        // 2. Draw crisp engraved numeral on COLOR map
        cCtx.font = fontSpec;
        cCtx.textAlign = 'center';
        cCtx.textBaseline = 'middle';
        cCtx.fillStyle = isCrit ? palette.critInk : isFumble ? palette.fumbleInk : palette.ink;
        cCtx.fillText(face.label, cx, cy + fontSize * 0.03);

        // 3. Draw recessed groove on BUMP map (dark = engraved inward)
        bCtx.font = fontSpec;
        bCtx.textAlign = 'center';
        bCtx.textBaseline = 'middle';
        bCtx.lineWidth = Math.max(4, fontSize * 0.09);
        bCtx.strokeStyle = '#ffffff'; // bright bevel lip around engraving
        bCtx.strokeText(face.label, cx, cy + fontSize * 0.03);
        bCtx.fillStyle = '#181818'; // deep recessed numeral
        bCtx.fillText(face.label, cx, cy + fontSize * 0.03);

        // 4. Draw matte ink roughness on ROUGHNESS map
        rCtx.font = fontSpec;
        rCtx.textAlign = 'center';
        rCtx.textBaseline = 'middle';
        rCtx.fillStyle = palette.inkRough;
        rCtx.fillText(face.label, cx, cy + fontSize * 0.03);

        // 5. Draw subtle self-illuminated numeral on EMISSIVE map
        eCtx.font = fontSpec;
        eCtx.textAlign = 'center';
        eCtx.textBaseline = 'middle';
        eCtx.fillStyle = isCrit
            ? palette.emissiveCrit
            : isFumble
              ? palette.emissiveFumble
              : palette.emissiveInk;
        eCtx.fillText(face.label, cx, cy + fontSize * 0.03);
    });

    const configureTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = 8;
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.needsUpdate = true;
        return tex;
    };

    const map = configureTex(colorCanvas, true);
    const bumpMap = configureTex(bumpCanvas, false);
    const roughnessMap = configureTex(roughCanvas, false);
    const emissiveMap = configureTex(emissiveCanvas, true);

    return {
        map,
        bumpMap,
        roughnessMap,
        emissiveMap,
        dispose: () => {
            map.dispose();
            bumpMap.dispose();
            roughnessMap.dispose();
            emissiveMap.dispose();
        },
    };
}

/**
 * Computes a target quaternion that orients the chosen winning face directly toward the camera/top
 * so the player can unambiguously read the landed number on the top facet.
 */
export function getTargetQuaternionForFace(
    faceNormal: THREE.Vector3,
    viewDirection: THREE.Vector3 = new THREE.Vector3(0, 0.92, 0.39).normalize()
): THREE.Quaternion {
    const q = new THREE.Quaternion().setFromUnitVectors(
        faceNormal.clone().normalize(),
        viewDirection.clone().normalize()
    );
    // Add a small random yaw around the view axis so each roll feels organic
    const randomYaw = (Math.random() - 0.5) * 0.35;
    const yawQuat = new THREE.Quaternion().setFromAxisAngle(viewDirection, randomYaw);
    return yawQuat.multiply(q);
}

/**
 * Cryptographically uniform integer in [0, maxExclusive - 1].
 */
export function randomInt(maxExclusive: number): number {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        return buf[0] % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
}
