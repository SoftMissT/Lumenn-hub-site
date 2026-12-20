import * as THREE from "three";

const FACE_UVS: [number, number][][] = [
  [[0.25, 0], [0.5, 0], [0.5, 0.25], [0.25, 0.25]],
  [[0, 0.25], [0.25, 0.25], [0.25, 0.5], [0, 0.5]],
  [[0.25, 0.25], [0.5, 0.25], [0.5, 0.5], [0.25, 0.5]],
  [[0.5, 0.25], [0.75, 0.25], [0.75, 0.5], [0.5, 0.5]],
  [[0.75, 0.25], [1, 0.25], [1, 0.5], [0.75, 0.5]],
  [[0.25, 0.5], [0.5, 0.5], [0.5, 0.75], [0.25, 0.75]],
];

const PIP_POSITIONS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-0.2, -0.2], [0.2, 0.2]],
  3: [[-0.2, -0.2], [0, 0], [0.2, 0.2]],
  4: [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]],
  5: [[-0.2, -0.2], [0.2, -0.2], [0, 0], [-0.2, 0.2], [0.2, 0.2]],
  6: [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0], [0.2, 0], [-0.2, 0.2], [0.2, 0.2]],
};

const FACE_NORMALS: [number, number, number][] = [
  [0, 0, 1],
  [0, 0, -1],
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
];

const FACE_VALUES = [2, 5, 3, 4, 1, 6];

function createRoundedBoxGeometry(
  size: number = 1,
  segments: number = 10,
  edgeRadius: number = 0.08
): THREE.BufferGeometry {
  const half = size / 2;
  const geometry = new THREE.BoxGeometry(size, size, size, segments, segments, segments);
  const positions = geometry.attributes.position;
  const normals = geometry.attributes.normal;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);

    const nx = normals.getX(i);
    const ny = normals.getY(i);
    const nz = normals.getZ(i);

    const absX = Math.abs(x);
    const absY = Math.abs(y);
    const absZ = Math.abs(z);

    const isEdge =
      (absX > half - edgeRadius && absY > half - edgeRadius) ||
      (absX > half - edgeRadius && absZ > half - edgeRadius) ||
      (absY > half - edgeRadius && absZ > half - edgeRadius);

    if (isEdge) {
      const signX = Math.sign(x) || 1;
      const signY = Math.sign(y) || 1;
      const signZ = Math.sign(z) || 1;

      const clampedX = Math.max(half - edgeRadius, Math.min(half, absX)) * signX;
      const clampedY = Math.max(half - edgeRadius, Math.min(half, absY)) * signY;
      const clampedZ = Math.max(half - edgeRadius, Math.min(half, absZ)) * signZ;

      const dir = new THREE.Vector3(x - clampedX, y - clampedY, z - clampedZ).normalize();
      const roundedX = clampedX + dir.x * edgeRadius;
      const roundedY = clampedY + dir.y * edgeRadius;
      const roundedZ = clampedZ + dir.z * edgeRadius;

      positions.setXYZ(i, roundedX, roundedY, roundedZ);
    }
  }

  geometry.computeVertexNormals();
  return geometry;
}

function createPipGeometry(pipRadius: number = 0.08): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(pipRadius, pipRadius, 0.02, 16);
}

function getFaceCenter(faceIndex: number, size: number): THREE.Vector3 {
  const half = size / 2;
  const n = FACE_NORMALS[faceIndex];
  return new THREE.Vector3(n[0] * half, n[1] * half, n[2] * half);
}

function getFaceOrientation(faceIndex: number): THREE.Quaternion {
  const n = FACE_NORMALS[faceIndex];
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3(n[0], n[1], n[2]);
  const m = new THREE.Matrix4().lookAt(
    new THREE.Vector3(0, 0, 0),
    normal,
    up
  );
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

export function createDiceGeometry(size: number = 1): {
  outerGeometry: THREE.BufferGeometry;
  pipGeometries: { geometry: THREE.BufferGeometry; position: THREE.Vector3; rotation: THREE.Quaternion; faceValue: number }[];
} {
  const outerGeometry = createRoundedBoxGeometry(size, 20, 0.08);
  const pipGeometries: {
    geometry: THREE.BufferGeometry;
    position: THREE.Vector3;
    rotation: THREE.Quaternion;
    faceValue: number;
  }[] = [];

  const pipRadius = size * 0.07;

  for (let face = 0; face < 6; face++) {
    const value = FACE_VALUES[face];
    const pips = PIP_POSITIONS[value];
    const center = getFaceCenter(face, size);
    const orientation = getFaceOrientation(face);

    for (const [px, py] of pips) {
      const pipGeo = createPipGeometry(pipRadius);
      const offset = new THREE.Vector3(px * size * 0.5, py * size * 0.5, 0.01);
      offset.applyQuaternion(orientation);
      const position = center.clone().add(offset);

      pipGeometries.push({
        geometry: pipGeo,
        position,
        rotation: orientation,
        faceValue: value,
      });
    }
  }

  return { outerGeometry, pipGeometries };
}

export function determineTopFace(
  quaternion: { x: number; y: number; z: number; w: number },
  size: number = 1
): number {
  const q = new THREE.Quaternion(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
  const up = new THREE.Vector3(0, 1, 0);

  let maxDot = -Infinity;
  let topFace = 1;

  for (let face = 0; face < 6; face++) {
    const n = FACE_NORMALS[face];
    const normal = new THREE.Vector3(n[0], n[1], n[2]);
    normal.applyQuaternion(q);
    const dot = normal.dot(up);
    if (dot > maxDot) {
      maxDot = dot;
      topFace = FACE_VALUES[face];
    }
  }

  return topFace;
}

export { FACE_VALUES, PIP_POSITIONS };
