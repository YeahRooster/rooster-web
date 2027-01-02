import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';

/* ==========================================================================
   POSADOR 3D ROOSTER - MOTOR DE FIGURA HUMANA ARTICULADA, FORMAS Y OBJETOS
   ========================================================================== */

const JOINT_LABELS = {
  hips: 'Cadera / Raíz (Mover Cuerpo)',
  abdomen: 'Cintura / Abdomen',
  chest: 'Pecho / Caja Torácica',
  neck: 'Cuello',
  head: 'Cabeza',
  clavicleL: 'Clavícula Izquierda',
  clavicleR: 'Clavícula Derecha',
  shoulderL: 'Hombro Izquierdo',
  shoulderR: 'Hombro Derecho',
  elbowL: 'Codo Izquierdo',
  elbowR: 'Codo Derecho',
  wristL: 'Muñeca / Mano Izquierda',
  wristR: 'Muñeca / Mano Derecha',
  hipL: 'Muslo / Cadera Izquierda',
  hipR: 'Muslo / Cadera Derecha',
  kneeL: 'Rodilla Izquierda',
  kneeR: 'Rodilla Derecha',
  ankleL: 'Tobillo / Pie Izquierdo',
  ankleR: 'Tobillo / Pie Derecho',
  toeL: 'Dedos Pie Izquierdo',
  toeR: 'Dedos Pie Derecho'
};

const BODY_PRESETS = {
  standard: { height: 100, shoulders: 100, hips: 100, bulk: 100, head: 100 },
  heroic:   { height: 107, shoulders: 122, hips: 94,  bulk: 118, head: 90 },
  manga:    { height: 112, shoulders: 96,  hips: 95,  bulk: 86,  head: 96 },
  teen:     { height: 90,  shoulders: 90,  hips: 92,  bulk: 88,  head: 114 },
  heavy:    { height: 98,  shoulders: 118, hips: 124, bulk: 136, head: 96 },
  chibi:    { height: 76,  shoulders: 84,  hips: 88,  bulk: 95,  head: 160 }
};

const HAND_POSES = {
  relaxed: {
    thumb:  [[18, 12, -18], [16, 0, -10]],
    index:  [[0, 0, 18], [0, 0, 22]],
    middle: [[0, 0, 26], [0, 0, 30]],
    ring:   [[0, 0, 34], [0, 0, 36]],
    pinky:  [[0, 0, 40], [0, 0, 42]]
  },
  open: {
    thumb:  [[8, 22, -32], [4, 0, -6]],
    index:  [[-6, 0, 2], [0, 0, 3]],
    middle: [[0, 0, 2], [0, 0, 2]],
    ring:   [[5, 0, 3], [0, 0, 3]],
    pinky:  [[11, 0, 5], [0, 0, 4]]
  },
  fist: {
    thumb:  [[34, -14, 24], [28, 0, 26]],
    index:  [[0, 0, 86], [0, 0, 88]],
    middle: [[0, 0, 90], [0, 0, 90]],
    ring:   [[0, 0, 92], [0, 0, 90]],
    pinky:  [[0, 0, 94], [0, 0, 90]]
  },
  grip: {
    thumb:  [[30, -10, 16], [24, 0, 18]],
    index:  [[0, 0, 72], [0, 0, 74]],
    middle: [[0, 0, 76], [0, 0, 78]],
    ring:   [[0, 0, 80], [0, 0, 80]],
    pinky:  [[0, 0, 82], [0, 0, 82]]
  },
  pistol: {
    thumb:  [[24, -8, 12], [18, 0, 14]],
    index:  [[-5, 0, 10], [0, 0, 18]],
    middle: [[0, 0, 78], [0, 0, 82]],
    ring:   [[0, 0, 82], [0, 0, 84]],
    pinky:  [[0, 0, 85], [0, 0, 85]]
  },
  point: {
    thumb:  [[32, -10, 20], [24, 0, 22]],
    index:  [[-3, 0, 2], [0, 0, 2]],
    middle: [[0, 0, 86], [0, 0, 88]],
    ring:   [[0, 0, 90], [0, 0, 90]],
    pinky:  [[0, 0, 92], [0, 0, 90]]
  }
};

/* Biblioteca de Poses Curadas (grados Euler XYZ)
   Recordatorio ejes:
   - Columna/Cabeza (+Y arriba): rx > 0 inclina adelante, rx < 0 arquea atrás.
   - Brazos/Piernas (-Y abajo): rx < 0 levanta hacia adelante (+Z), rx > 0 lleva atrás (-Z).
   - Rodilla: rx > 0 flexiona pierna hacia atrás. Codo: rx < 0 flexiona antebrazo hacia adelante.
   - Z lateral brazos/piernas: Izquierda (+X) rz > 0 abre afuera; Derecha (-X) rz < 0 abre afuera.
*/
const POSE_LIBRARY = {
  tpose: {
    joints: {
      hips: [0, 0, 0], abdomen: [0, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0],
      clavicleL: [0, 0, 4], clavicleR: [0, 0, -4],
      shoulderL: [0, 0, 82], shoulderR: [0, 0, -82],
      elbowL: [0, 0, 0], elbowR: [0, 0, 0],
      wristL: [0, 0, 0], wristR: [0, 0, 0],
      hipL: [0, 0, 4], hipR: [0, 0, -4],
      kneeL: [0, 0, 0], kneeR: [0, 0, 0],
      ankleL: [0, 0, 0], ankleR: [0, 0, 0],
      toeL: [0, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'open', handR: 'open'
  },
  contrapposto: {
    joints: {
      hips: [0, -8, -5],
      abdomen: [2, 4, 4],
      chest: [-3, 6, 4],
      neck: [2, -4, -2],
      head: [3, -6, -2],
      clavicleL: [0, 0, 2], clavicleR: [0, 0, -3],
      shoulderL: [6, 6, 11], shoulderR: [-6, -8, -13],
      elbowL: [-14, 0, 0], elbowR: [-22, 0, 0],
      wristL: [0, 0, -4], wristR: [0, 0, 6],
      hipL: [-12, 8, 9], hipR: [4, -4, 3],
      kneeL: [20, 0, 0], kneeR: [3, 0, 0],
      ankleL: [6, 0, -4], ankleR: [-3, 0, 3],
      toeL: [-8, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  walk: {
    joints: {
      hips: [3, -10, -2],
      abdomen: [3, 6, 1],
      chest: [4, 10, 2],
      neck: [-2, -5, 0],
      head: [-2, -4, 0],
      clavicleL: [0, 4, 2], clavicleR: [0, -4, -2],
      shoulderL: [26, 0, 10], shoulderR: [-28, 0, -10],
      elbowL: [-18, 0, 0], elbowR: [-34, 0, 0],
      wristL: [0, 0, 0], wristR: [0, 0, 0],
      hipL: [-30, 4, 3], hipR: [22, -3, -3],
      kneeL: [14, 0, 0], kneeR: [34, 0, 0],
      ankleL: [-12, 0, 0], ankleR: [18, 0, 0],
      toeL: [0, 0, 0], toeR: [-22, 0, 0]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  run: {
    joints: {
      hips: [16, -14, -3],
      abdomen: [10, 10, 2],
      chest: [12, 16, 2],
      neck: [-10, -6, 0],
      head: [-12, -6, 0],
      clavicleL: [0, 6, 4], clavicleR: [0, -8, -4],
      shoulderL: [52, 0, 14], shoulderR: [-64, 10, -14],
      elbowL: [-88, 0, 0], elbowR: [-96, 0, 0],
      wristL: [0, 0, 0], wristR: [0, 0, 0],
      hipL: [-68, 4, 4], hipR: [46, -4, -4],
      kneeL: [52, 0, 0], kneeR: [76, 0, 0],
      ankleL: [-10, 0, 0], ankleR: [28, 0, 0],
      toeL: [0, 0, 0], toeR: [-25, 0, 0]
    },
    handL: 'fist', handR: 'fist'
  },
  jump: {
    liftY: 0.34,
    joints: {
      hips: [-10, -14, 4],
      abdomen: [-8, 8, -2],
      chest: [-10, 12, -2],
      neck: [-6, -8, 0],
      head: [-8, -10, 0],
      clavicleL: [0, 0, 12], clavicleR: [0, 0, -14],
      shoulderL: [-132, -15, 28], shoulderR: [-98, 18, -38],
      elbowL: [-28, 0, 0], elbowR: [-46, 0, 0],
      wristL: [-10, 0, 0], wristR: [-8, 0, 0],
      hipL: [-78, 10, 10], hipR: [26, -8, -10],
      kneeL: [98, 0, 0], kneeR: [54, 0, 0],
      ankleL: [24, 0, 0], ankleR: [32, 0, 0],
      toeL: [12, 0, 0], toeR: [15, 0, 0]
    },
    handL: 'open', handR: 'fist'
  },
  sword_guard: {
    joints: {
      hips: [8, -28, -3],
      abdomen: [6, 12, 2],
      chest: [8, 18, 2],
      neck: [-6, -8, 0],
      head: [-4, 14, -3],
      clavicleL: [0, 8, 6], clavicleR: [0, -10, -6],
      shoulderL: [-46, 26, 26], shoulderR: [-62, -22, -24],
      elbowL: [-68, 0, -18], elbowR: [-72, 18, 16],
      wristL: [8, -15, -10], wristR: [14, 12, -18],
      hipL: [-38, 16, 14], hipR: [24, -22, -14],
      kneeL: [46, 0, 0], kneeR: [26, 0, 0],
      ankleL: [8, 0, -8], ankleR: [-14, 0, 10],
      toeL: [-10, 0, 0], toeR: [-6, 0, 0]
    },
    handL: 'open', handR: 'grip'
  },
  aim_gun: {
    joints: {
      hips: [4, -22, -2],
      abdomen: [4, 10, 0],
      chest: [6, 14, 2],
      neck: [-4, -2, 0],
      head: [2, 2, -4],
      clavicleL: [0, 12, 4], clavicleR: [0, 6, -4],
      shoulderL: [-66, 36, 14], shoulderR: [-86, 10, -8],
      elbowL: [-42, 15, -14], elbowR: [-8, 0, 0],
      wristL: [0, -25, 0], wristR: [4, -6, 0],
      hipL: [-24, 12, 10], hipR: [16, -18, -10],
      kneeL: [26, 0, 0], kneeR: [18, 0, 0],
      ankleL: [4, 0, -6], ankleR: [-10, 0, 8],
      toeL: [0, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'grip', handR: 'pistol'
  },
  flashlight_explore: {
    joints: {
      hips: [10, 12, 2],
      abdomen: [8, -6, -1],
      chest: [8, -8, -1],
      neck: [-8, 6, 2],
      head: [-6, 8, 2],
      clavicleL: [0, 0, 5], clavicleR: [0, 6, -5],
      shoulderL: [-28, 12, 22], shoulderR: [-68, 12, -14],
      elbowL: [-54, 0, -8], elbowR: [-62, 10, 8],
      wristL: [0, -20, 0], wristR: [10, 0, -14],
      hipL: [14, 6, 8], hipR: [-26, -8, -8],
      kneeL: [28, 0, 0], kneeR: [32, 0, 0],
      ankleL: [-10, 0, -4], ankleR: [6, 0, 4],
      toeL: [-8, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'open', handR: 'grip'
  },
  sit: {
    joints: {
      hips: [-4, 0, 0],
      abdomen: [8, 0, 0],
      chest: [6, 4, 0],
      neck: [-6, -4, 0],
      head: [-2, -6, 2],
      clavicleL: [0, 0, 2], clavicleR: [0, 0, -2],
      shoulderL: [-26, 12, 10], shoulderR: [-30, -14, -10],
      elbowL: [-58, 0, -16], elbowR: [-64, 0, 18],
      wristL: [10, -35, 0], wristR: [10, 35, 0],
      hipL: [-88, 8, 8], hipR: [-88, -8, -8],
      kneeL: [88, 0, 0], kneeR: [86, 0, 0],
      ankleL: [2, 0, 0], ankleR: [4, 0, 0],
      toeL: [0, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  hero_landing: {
    joints: {
      hips: [28, -18, -6],
      abdomen: [22, 8, 3],
      chest: [20, 14, 4],
      neck: [-28, -8, 0],
      head: [-26, -8, -2],
      clavicleL: [0, 0, 8], clavicleR: [0, 10, -8],
      shoulderL: [36, -15, 38], shoulderR: [-58, 16, -10],
      elbowL: [-32, 0, 0], elbowR: [-22, 0, 0],
      wristL: [-15, 0, 0], wristR: [12, 0, 0],
      hipL: [-102, 16, 18], hipR: [20, -16, -14],
      kneeL: [108, 0, 0], kneeR: [96, 0, 0],
      ankleL: [-8, 0, -8], ankleR: [36, 0, 6],
      toeL: [0, 0, 0], toeR: [-42, 0, 0]
    },
    handL: 'open', handR: 'fist'
  },
  combat_kick: {
    joints: {
      hips: [-14, 34, 18],
      abdomen: [8, -14, -8],
      chest: [12, -20, -8],
      neck: [4, -14, 4],
      head: [2, -18, 6],
      clavicleL: [0, 6, 8], clavicleR: [0, -8, -8],
      shoulderL: [-58, 22, 28], shoulderR: [-42, -24, -42],
      elbowL: [-92, 0, -15], elbowR: [-82, 0, 16],
      wristL: [0, 0, 0], wristR: [0, 0, 0],
      hipL: [-10, 18, 8], hipR: [-102, -18, -32],
      kneeL: [16, 0, 0], kneeR: [12, 0, 0],
      ankleL: [0, 0, -10], ankleR: [24, 0, 0],
      toeL: [0, 0, 0], toeR: [14, 0, 0]
    },
    handL: 'fist', handR: 'fist'
  },
  thinking: {
    joints: {
      hips: [0, -6, -4],
      abdomen: [3, 3, 3],
      chest: [4, 5, 3],
      neck: [6, -5, -3],
      head: [8, -6, -4],
      clavicleL: [0, 4, 2], clavicleR: [0, 8, -4],
      shoulderL: [-24, 24, 8], shoulderR: [-66, 20, -10],
      elbowL: [-78, 0, -42], elbowR: [-118, 12, 18],
      wristL: [0, -50, 0], wristR: [-12, 30, 10],
      hipL: [-10, 6, 7], hipR: [3, -4, 2],
      kneeL: [18, 0, 0], kneeR: [2, 0, 0],
      ankleL: [5, 0, -3], ankleR: [-2, 0, 2],
      toeL: [0, 0, 0], toeR: [0, 0, 0]
    },
    handL: 'relaxed', handR: 'point'
  }
};

/* ==========================================================================
   GEOMETRY HELPERS: LOFTED ANATOMICAL VOLUMES (SMOOTH SCULPTED MANNEQUIN)
   ========================================================================== */

/**
 * Crea una malla anatómica suave interpolando anillos elípticos a lo largo del eje Y.
 * slices: Array de { y, rx, rz, cz = 0, cx = 0 }
 */
function createLoftedGeometry(slices, radialSegments = 24) {
  const ringCount = slices.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < ringCount; i++) {
    const s = slices[i];
    const v = i / (ringCount - 1);
    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const x = (s.cx || 0) + Math.sin(theta) * s.rx;
      const z = (s.cz || 0) + Math.cos(theta) * s.rz;
      positions.push(x, s.y, z);
      uvs.push(u, v);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Tapas suaves superior e inferior
  const bottomCenterIndex = positions.length / 3;
  const first = slices[0];
  positions.push(first.cx || 0, first.y, first.cz || 0);
  uvs.push(0.5, 0);
  for (let j = 0; j < radialSegments; j++) {
    indices.push(bottomCenterIndex, j + 1, j);
  }

  const topCenterIndex = positions.length / 3;
  const last = slices[ringCount - 1];
  positions.push(last.cx || 0, last.y, last.cz || 0);
  uvs.push(0.5, 1);
  const lastRingOffset = (ringCount - 1) * stride;
  for (let j = 0; j < radialSegments; j++) {
    indices.push(topCenterIndex, lastRingOffset + j, lastRingOffset + j + 1);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/* ==========================================================================
   3D HANDHELD PROPS BUILDER (LINTERNA CON LUZ REAL, ESPADA, ARMA, ESCUDO...)
   ========================================================================== */
function buildPropObject(propType, side = -1) {
  const root = new THREE.Group();
  root.name = `prop_${propType}`;

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2a303c, roughness: 0.35, metalness: 0.75 });
  const brightSteel = new THREE.MeshStandardMaterial({ color: 0xdce4ef, roughness: 0.22, metalness: 0.88 });
  const goldBrass = new THREE.MeshStandardMaterial({ color: 0xd4a537, roughness: 0.32, metalness: 0.78 });
  const leatherGrip = new THREE.MeshStandardMaterial({ color: 0x4b2e1e, roughness: 0.8, metalness: 0.08 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4d2b, roughness: 0.7, metalness: 0.05 });

  if (propType === 'flashlight') {
    // Linterna táctica: tubo a lo largo de +Z inclinado levemente hacia adelante (-Y)
    const holder = new THREE.Group();
    // Tubo de agarre centrado en la palma (eje cilindro original es Y -> rotamos X +90° para que apunte a +Z, e inclinamos hacia -Y)
    holder.rotation.x = THREE.MathUtils.degToRad(145); // apunta hacia adelante (-Y) y arriba (+Z) naturalmente

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.018, 0.19, 20), darkMetal);
    body.castShadow = true;
    holder.add(body);

    // Anillo amarillo Rooster
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0205, 0.0205, 0.014, 20),
      new THREE.MeshStandardMaterial({ color: 0xffd500, roughness: 0.4, metalness: 0.3 })
    );
    ring.position.y = 0.06;
    holder.add(ring);

    // Cabezal reflector
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.021, 0.055, 22), darkMetal);
    head.position.y = 0.115;
    head.castShadow = true;
    holder.add(head);

    // Lente emisiva
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xfff8d6,
      emissive: 0xffe885,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.029, 20), lensMat);
    lens.rotation.x = -Math.PI / 2;
    lens.position.y = 0.143;
    holder.add(lens);

    // Cono volumétrico sutil del haz de luz
    const coneGeom = new THREE.ConeGeometry(0.36, 1.45, 24, 1, true);
    coneGeom.translate(0, -0.725, 0);
    coneGeom.rotateX(Math.PI); // vértice en (0,0,0) abriendo hacia +Y
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xfff1a8,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beamCone = new THREE.Mesh(coneGeom, coneMat);
    beamCone.position.y = 0.145;
    beamCone.name = 'flashlightCone';
    holder.add(beamCone);

    // SpotLight real que ilumina la escena y proyecta sombra!
    const spot = new THREE.SpotLight(0xfff3c4, 4.5, 9.0, Math.PI / 5.5, 0.45, 1.1);
    spot.position.set(0, 0.145, 0);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.0005;
    const target = new THREE.Object3D();
    target.position.set(0, 2.2, 0);
    holder.add(target);
    spot.target = target;
    spot.name = 'flashlightSpot';
    holder.add(spot);

    root.userData.flashlightSpot = spot;
    root.userData.flashlightCone = beamCone;
    root.userData.flashlightLensMat = lensMat;
    root.add(holder);
  } else if (propType === 'sword') {
    // Espada larga: empuñadura sale por el lado del pulgar (+Z) con leve ángulo heroico hacia adelante (-Y)
    const holder = new THREE.Group();
    holder.rotation.x = THREE.MathUtils.degToRad(112);

    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.013, 0.16, 16), leatherGrip);
    grip.castShadow = true;
    holder.add(grip);

    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.021, 16, 14), goldBrass);
    pommel.position.y = -0.09;
    pommel.castShadow = true;
    holder.add(pommel);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.02, 0.19), goldBrass);
    guard.position.y = 0.088;
    guard.castShadow = true;
    holder.add(guard);

    // Hoja ahusada con bisel
    const bladeGeom = createLoftedGeometry([
      { y: 0.098, rx: 0.0055, rz: 0.032 },
      { y: 0.55,  rx: 0.0045, rz: 0.026 },
      { y: 0.78,  rx: 0.0032, rz: 0.018 },
      { y: 0.88,  rx: 0.0008, rz: 0.001 }
    ], 4);
    const blade = new THREE.Mesh(bladeGeom, brightSteel);
    blade.castShadow = true;
    holder.add(blade);

    root.add(holder);
  } else if (propType === 'gun') {
    // Pistola de referencia: cañón apunta exactamente en dirección del antebrazo/índice (-Y) y mira hacia +Z
    const holder = new THREE.Group();

    // Empuñadura inclinada dentro de la palma (va hacia -Z)
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.044, 0.115), darkMetal);
    grip.position.set(0, -0.005, -0.015);
    grip.rotation.x = THREE.MathUtils.degToRad(16);
    grip.castShadow = true;
    holder.add(grip);

    // Corredera / cañón apuntando a -Y (adelante cuando se levanta el brazo)
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.195, 0.038), darkMetal);
    slide.position.set(0, -0.068, 0.038);
    slide.castShadow = true;
    holder.add(slide);

    const barrelTip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 14), brightSteel);
    barrelTip.position.set(0, -0.17, 0.038);
    holder.add(barrelTip);

    // Arco guardamonte
    const triggerGuard = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.045, 0.028), darkMetal);
    triggerGuard.position.set(0, -0.048, 0.01);
    holder.add(triggerGuard);

    root.add(holder);
  } else if (propType === 'staff') {
    // Bastón largo / Lanza para poses dinámicas y perspectiva
    const holder = new THREE.Group();
    holder.rotation.x = THREE.MathUtils.degToRad(105);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.014, 1.75, 16), woodMat);
    shaft.position.y = 0.22;
    shaft.castShadow = true;
    holder.add(shaft);

    const spearCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.017, 0.05, 16), goldBrass);
    spearCollar.position.y = 1.1;
    holder.add(spearCollar);

    const spearTip = new THREE.Mesh(
      createLoftedGeometry([
        { y: 1.12, rx: 0.006, rz: 0.028 },
        { y: 1.24, rx: 0.004, rz: 0.02 },
        { y: 1.34, rx: 0.001, rz: 0.001 }
      ], 4),
      brightSteel
    );
    spearTip.castShadow = true;
    holder.add(spearTip);

    root.add(holder);
  } else if (propType === 'shield') {
    // Escudo redondo montado hacia el dorso exterior del antebrazo/mano
    const holder = new THREE.Group();
    const outDir = side; // +1 para mano izquierda (+X exterior), -1 para derecha (-X exterior)
    const shieldBody = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.022, 28), woodMat);
    shieldBody.rotation.z = Math.PI / 2;
    shieldBody.position.set(outDir * 0.055, 0.03, 0.01);
    shieldBody.castShadow = true;
    holder.add(shieldBody);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.015, 12, 32), brightSteel);
    rim.rotation.y = Math.PI / 2;
    rim.position.set(outDir * 0.058, 0.03, 0.01);
    rim.castShadow = true;
    holder.add(rim);

    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.058, 18, 14), goldBrass);
    boss.scale.set(0.55, 1, 1);
    boss.position.set(outDir * 0.07, 0.03, 0.01);
    boss.castShadow = true;
    holder.add(boss);

    root.add(holder);
  } else if (propType === 'pencil') {
    // Lápiz / Pincel de artista
    const holder = new THREE.Group();
    holder.rotation.x = THREE.MathUtils.degToRad(130);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.28, 6),
      new THREE.MeshStandardMaterial({ color: 0xffd500, roughness: 0.45 })
    );
    body.position.y = 0.05;
    body.castShadow = true;
    holder.add(body);

    const coneWood = new THREE.Mesh(
      new THREE.ConeGeometry(0.01, 0.035, 12),
      new THREE.MeshStandardMaterial({ color: 0xe6c29f, roughness: 0.7 })
    );
    coneWood.position.y = 0.207;
    holder.add(coneWood);

    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.015, 12), darkMetal);
    lead.position.y = 0.224;
    holder.add(lead);

    root.add(holder);
  } else if (propType === 'book') {
    const holder = new THREE.Group();
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(0.034, 0.22, 0.165),
      new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.65 })
    );
    cover.position.set(0, -0.04, 0.04);
    cover.castShadow = true;
    holder.add(cover);

    const pages = new THREE.Mesh(
      new THREE.BoxGeometry(0.026, 0.208, 0.156),
      new THREE.MeshStandardMaterial({ color: 0xf5f0e1, roughness: 0.85 })
    );
    pages.position.set(0, -0.04, 0.044);
    holder.add(pages);
    root.add(holder);
  } else if (propType === 'mug') {
    const holder = new THREE.Group();
    holder.rotation.x = THREE.MathUtils.degToRad(90);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.095, 20), mugMat);
    cup.position.set(0, 0.02, 0.055);
    cup.castShadow = true;
    holder.add(cup);

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.006, 10, 18), mugMat);
    handle.position.set(0, 0.02, 0.015);
    handle.rotation.y = Math.PI / 2;
    holder.add(handle);
    root.add(holder);
  }

  return root;
}

/* ==========================================================================
   ARTICULATED HUMAN MANNEQUIN CLASS (HOMBRE / MUJER + MORPHS + HANDS + PROPS)
   ========================================================================== */
class ArticulatedMannequin {
  constructor(id, initialGender = 'male') {
    this.id = id;
    this.gender = initialGender; // 'male' | 'female'
    this.materialPreset = 'clay';
    this.showGuides = true;
    this.morphs = { height: 100, shoulders: 100, hips: 100, bulk: 100, head: 100 };

    this.handPoseL = 'relaxed';
    this.handPoseR = 'relaxed';

    this.props = {
      right: { type: 'none', flipped: false, scale: 100, tilt: 0, obj: null },
      left:  { type: 'none', flipped: false, scale: 100, tilt: 0, obj: null }
    };

    this.root = new THREE.Group();
    this.root.name = `mannequin_${id}`;

    this.joints = {};
    this.pickables = [];
    this.guideMeshes = [];
    this.partMeshes = [];
    this.jointBallMeshes = [];
    this.fingers = { left: {}, right: {} };

    this.materials = this.createMaterials();
    this.buildSkeletonAndMeshes();
    this.applyPosePreset('contrapposto');
    this.snapToFloor();
  }

  createMaterials() {
    return {
      primary: new THREE.MeshStandardMaterial({ color: 0xd5d0c8, roughness: 0.62, metalness: 0.04 }),
      secondary: new THREE.MeshStandardMaterial({ color: 0xc2bcb2, roughness: 0.58, metalness: 0.05 }),
      joint: new THREE.MeshStandardMaterial({ color: 0x9b958c, roughness: 0.5, metalness: 0.1 }),
      guide: new THREE.MeshBasicMaterial({ color: 0x2b3346 }),
      accentGuide: new THREE.MeshBasicMaterial({ color: 0xd9a400 }),
      highlight: new THREE.MeshStandardMaterial({
        color: 0xffe066,
        emissive: 0xffb700,
        emissiveIntensity: 0.28,
        roughness: 0.45
      })
    };
  }

  setMaterialPreset(preset) {
    this.materialPreset = preset;
    const p = this.materials.primary;
    const s = this.materials.secondary;
    const j = this.materials.joint;

    p.flatShading = false;
    s.flatShading = false;

    if (preset === 'clay') {
      p.color.setHex(0xd6d1c9); p.roughness = 0.64; p.metalness = 0.04; p.emissive.setHex(0x000000);
      s.color.setHex(0xd6d1c9); s.roughness = 0.64; s.metalness = 0.04; s.emissive.setHex(0x000000);
      j.color.setHex(0xa39d93); j.roughness = 0.5;
    } else if (preset === 'wood') {
      p.color.setHex(0xc89b6e); p.roughness = 0.52; p.metalness = 0.03; p.emissive.setHex(0x000000);
      s.color.setHex(0xba8d60); s.roughness = 0.52; s.metalness = 0.03; s.emissive.setHex(0x000000);
      j.color.setHex(0x8c6239); j.roughness = 0.48;
    } else if (preset === 'anatomy') {
      p.color.setHex(0xdce3ec); p.roughness = 0.55; p.metalness = 0.05; p.emissive.setHex(0x000000);
      s.color.setHex(0x9fb3c8); s.roughness = 0.55; s.metalness = 0.05; s.emissive.setHex(0x000000);
      j.color.setHex(0x627d98); j.roughness = 0.45;
    } else if (preset === 'silhouette') {
      p.color.setHex(0x050608); p.roughness = 1.0; p.metalness = 0.0; p.emissive.setHex(0x000000);
      s.color.setHex(0x050608); s.roughness = 1.0; s.metalness = 0.0; s.emissive.setHex(0x000000);
      j.color.setHex(0x050608); j.roughness = 1.0;
    }
    p.needsUpdate = true;
    s.needsUpdate = true;
    j.needsUpdate = true;
  }

  setGuidesVisible(visible) {
    this.showGuides = visible;
    this.guideMeshes.forEach((m) => { m.visible = visible; });
  }

  registerPart(mesh, jointKey, useSecondary = false) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.mannequinId = this.id;
    mesh.userData.jointKey = jointKey;
    mesh.userData.baseMatKey = useSecondary ? 'secondary' : 'primary';
    this.pickables.push(mesh);
    this.partMeshes.push(mesh);
    return mesh;
  }

  registerJointBall(radius, jointKey) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 18, 14), this.materials.joint);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.mannequinId = this.id;
    m.userData.jointKey = jointKey;
    m.userData.baseMatKey = 'joint';
    this.pickables.push(m);
    this.jointBallMeshes.push(m);
    return m;
  }

  addGuide(mesh, parent) {
    this.guideMeshes.push(mesh);
    mesh.visible = this.showGuides;
    parent.add(mesh);
  }

  /**
   * Construye o reconstruye las mallas anatómicas preservando exactamente todas las rotaciones,
   * posiciones y objetos equipados.
   */
  rebuildGeometryPreservingPose() {
    const savedState = this.serializeState();
    const prevPos = this.root.position.clone();

    // Limpiar jerarquía previa
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }
    this.joints = {};
    this.pickables = [];
    this.guideMeshes = [];
    this.partMeshes = [];
    this.jointBallMeshes = [];
    this.fingers = { left: {}, right: {} };

    this.buildSkeletonAndMeshes();
    this.applySerializedState(savedState);
    this.root.position.copy(prevPos);
  }

  buildSkeletonAndMeshes() {
    const isFemale = this.gender === 'female';

    const hScale = this.morphs.height / 100;
    const shScale = this.morphs.shoulders / 100;
    const hipScale = this.morphs.hips / 100;
    const bulk = this.morphs.bulk / 100;
    const headScale = this.morphs.head / 100;

    // Dimensiones anatómicas base (~1.74m hombre, ~1.66m mujer antes de morphs)
    const baseScale = isFemale ? 0.96 : 1.0;
    const legLenScale = hScale * baseScale;
    const torsoScale = (0.4 + 0.6 * hScale) * baseScale;

    const thighLen = 0.43 * legLenScale;
    const calfLen = 0.41 * legLenScale;
    const ankleHeight = 0.075 * baseScale;
    const hipPivotY = ankleHeight + calfLen + thighLen;

    const pelvisH = 0.16 * torsoScale;
    const abdomenH = 0.145 * torsoScale;
    const chestH = (isFemale ? 0.255 : 0.275) * torsoScale;
    const neckH = 0.085 * torsoScale;

    const hipHalfSpan = (isFemale ? 0.098 : 0.088) * hipScale;
    const shoulderOutX = (isFemale ? 0.158 : 0.194) * shScale;

    // 1. HIPS (ROOT JOINT)
    const hips = new THREE.Group();
    hips.name = 'hips';
    hips.position.set(0, hipPivotY, 0);
    this.root.add(hips);
    this.joints.hips = hips;

    // Malla anatómica de Pelvis
    const pW = (isFemale ? 0.154 : 0.138) * hipScale * (0.65 + 0.35 * bulk);
    const pD = (isFemale ? 0.112 : 0.102) * (0.6 + 0.4 * bulk);
    const pelvisGeom = createLoftedGeometry([
      { y: -0.055 * torsoScale, rx: pW * 0.56, rz: pD * 0.68, cz: -0.006 },
      { y: -0.01 * torsoScale,  rx: pW * 0.96, rz: pD * 0.98, cz: -0.008 },
      { y: pelvisH * 0.52,      rx: pW * 1.02, rz: pD * 0.95, cz: -0.004 },
      { y: pelvisH * 0.92,      rx: pW * (isFemale ? 0.78 : 0.88), rz: pD * 0.84, cz: 0 }
    ]);
    const pelvisMesh = this.registerPart(new THREE.Mesh(pelvisGeom, this.materials.secondary), 'hips', true);
    hips.add(pelvisMesh);

    // Guía central de pelvis
    const pelvisGuide = new THREE.Mesh(new THREE.BoxGeometry(0.007, pelvisH * 1.1, pD * 1.98), this.materials.guide);
    pelvisGuide.position.y = pelvisH * 0.4;
    this.addGuide(pelvisGuide, hips);

    // 2. ABDOMEN / CINTURA
    const abdomen = new THREE.Group();
    abdomen.name = 'abdomen';
    abdomen.position.set(0, pelvisH * 0.86, 0);
    hips.add(abdomen);
    this.joints.abdomen = abdomen;

    abdomen.add(this.registerJointBall(0.068 * bulk, 'abdomen'));

    const waistW = (isFemale ? 0.108 : 0.126) * (0.55 + 0.45 * bulk) * (0.5 * shScale + 0.5 * hipScale);
    const waistD = (isFemale ? 0.084 : 0.095) * (0.55 + 0.45 * bulk);
    const abdGeom = createLoftedGeometry([
      { y: 0.0,            rx: waistW * 1.04, rz: waistD * 1.02 },
      { y: abdomenH * 0.5, rx: waistW * (isFemale ? 0.94 : 1.0), rz: waistD * 0.97 },
      { y: abdomenH,       rx: waistW * 1.08, rz: waistD * 1.04 }
    ]);
    abdomen.add(this.registerPart(new THREE.Mesh(abdGeom, this.materials.primary), 'abdomen'));

    // 3. CHEST / CAJA TORÁCICA
    const chest = new THREE.Group();
    chest.name = 'chest';
    chest.position.set(0, abdomenH * 0.95, 0);
    abdomen.add(chest);
    this.joints.chest = chest;

    chest.add(this.registerJointBall(0.072 * bulk, 'chest'));

    const ribBotW = waistW * 1.08;
    const ribTopW = (isFemale ? 0.148 : 0.178) * shScale * (0.65 + 0.35 * bulk);
    const ribD = (isFemale ? 0.102 : 0.116) * (0.65 + 0.35 * bulk);
    const chestGeom = createLoftedGeometry([
      { y: 0.0,          rx: ribBotW,        rz: ribD * 0.86, cz: 0.002 },
      { y: chestH * 0.38, rx: (ribBotW + ribTopW) * 0.52, rz: ribD * 1.0, cz: 0.008 },
      { y: chestH * 0.78, rx: ribTopW,       rz: ribD * 1.02, cz: 0.006 },
      { y: chestH * 0.98, rx: ribTopW * 0.82, rz: ribD * 0.78, cz: -0.004 }
    ]);
    chest.add(this.registerPart(new THREE.Mesh(chestGeom, this.materials.secondary), 'chest', true));

    // Volumen anatómico pectoral / busto según género
    if (isFemale) {
      [-1, 1].forEach((s) => {
        const bust = new THREE.Mesh(new THREE.SphereGeometry(0.056 * (0.7 + 0.3 * bulk), 18, 16), this.materials.secondary);
        bust.scale.set(1.02, 0.94, 0.92);
        bust.position.set(s * 0.058 * shScale, chestH * 0.58, ribD * 0.68);
        this.registerPart(bust, 'chest', true);
        chest.add(bust);
      });
    } else {
      const pecGeom = new THREE.BoxGeometry(ribTopW * 1.42, chestH * 0.34, ribD * 0.45);
      const pec = new THREE.Mesh(pecGeom, this.materials.secondary);
      pec.position.set(0, chestH * 0.65, ribD * 0.65);
      // Suavizar visualmente usando escala redondeada con esfera aplastada
      const pecLoft = createLoftedGeometry([
        { y: chestH * 0.46, rx: ribTopW * 0.78, rz: ribD * 0.42, cz: ribD * 0.56 },
        { y: chestH * 0.66, rx: ribTopW * 0.86, rz: ribD * 0.48, cz: ribD * 0.62 },
        { y: chestH * 0.84, rx: ribTopW * 0.72, rz: ribD * 0.32, cz: ribD * 0.52 }
      ]);
      chest.add(this.registerPart(new THREE.Mesh(pecLoft, this.materials.secondary), 'chest', true));
    }

    // Guía esternón y línea clavicular en el pecho
    const sternumGuide = new THREE.Mesh(new THREE.BoxGeometry(0.007, chestH * 0.95, 0.012), this.materials.accentGuide);
    sternumGuide.position.set(0, chestH * 0.5, ribD * 1.03);
    this.addGuide(sternumGuide, chest);

    const clavicleBarGuide = new THREE.Mesh(new THREE.BoxGeometry(ribTopW * 1.7, 0.007, 0.012), this.materials.guide);
    clavicleBarGuide.position.set(0, chestH * 0.84, ribD * 0.88);
    this.addGuide(clavicleBarGuide, chest);

    // 4. NECK & HEAD
    const neck = new THREE.Group();
    neck.name = 'neck';
    neck.position.set(0, chestH * 0.96, -0.006);
    chest.add(neck);
    this.joints.neck = neck;

    const neckR = (isFemale ? 0.043 : 0.052) * (0.65 + 0.35 * bulk);
    const neckGeom = createLoftedGeometry([
      { y: -0.01,     rx: neckR * 1.15, rz: neckR * 1.12 },
      { y: neckH * 0.5, rx: neckR * 0.96, rz: neckR * 0.98 },
      { y: neckH,     rx: neckR * 0.94, rz: neckR * 0.96 }
    ]);
    neck.add(this.registerPart(new THREE.Mesh(neckGeom, this.materials.primary), 'neck'));

    const head = new THREE.Group();
    head.name = 'head';
    head.position.set(0, neckH * 0.95, 0.006);
    neck.add(head);
    this.joints.head = head;

    const hS = headScale * baseScale;
    const headH = 0.225 * hS;
    const skullW = (isFemale ? 0.076 : 0.081) * hS;
    const jawW = (isFemale ? 0.042 : 0.054) * hS;
    const skullD = 0.096 * hS;

    const headGeom = createLoftedGeometry([
      { y: -0.005 * hS,  rx: jawW * 0.52,  rz: skullD * 0.46, cz: 0.024 * hS }, // mentón
      { y: headH * 0.16, rx: jawW,         rz: skullD * 0.78, cz: 0.014 * hS }, // mandíbula
      { y: headH * 0.42, rx: skullW * 0.97, rz: skullD * 0.98, cz: 0.004 * hS }, // pómulos / ojos
      { y: headH * 0.68, rx: skullW * 1.02, rz: skullD * 1.02, cz: -0.006 * hS }, // cráneo
      { y: headH * 0.90, rx: skullW * 0.82, rz: skullD * 0.84, cz: -0.010 * hS },
      { y: headH * 1.0,  rx: skullW * 0.32, rz: skullD * 0.34, cz: -0.010 * hS }
    ], 28);
    head.add(this.registerPart(new THREE.Mesh(headGeom, this.materials.primary), 'head'));

    // Puente nasal sutil para leer dirección del rostro incluso sin guías
    const noseGeom = new THREE.ConeGeometry(0.013 * hS, 0.042 * hS, 4);
    const nose = new THREE.Mesh(noseGeom, this.materials.primary);
    nose.rotation.x = THREE.MathUtils.degToRad(72);
    nose.rotation.y = Math.PI / 4;
    nose.position.set(0, headH * 0.4, skullD * 0.96);
    this.registerPart(nose, 'head');
    head.add(nose);

    // Orejas simplificadas de estudio
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.02 * hS, 12, 10), this.materials.secondary);
      ear.scale.set(0.35, 1.15, 0.65);
      ear.position.set(s * skullW * 0.99, headH * 0.43, -0.004 * hS);
      this.registerPart(ear, 'head', true);
      head.add(ear);
    });

    // Cruz anatómica del rostro (Loomis Cross: línea vertical central + línea de cejas/ojos)
    const faceVertRing = new THREE.Mesh(
      new THREE.TorusGeometry(skullD * 0.97, 0.0032 * hS, 8, 36, Math.PI * 0.92),
      this.materials.accentGuide
    );
    faceVertRing.rotation.y = Math.PI / 2;
    faceVertRing.rotation.z = -Math.PI * 0.44;
    faceVertRing.position.set(0, headH * 0.5, 0.004 * hS);
    this.addGuide(faceVertRing, head);

    const browRing = new THREE.Mesh(
      new THREE.TorusGeometry(skullW * 0.99, 0.0032 * hS, 8, 36, Math.PI * 1.05),
      this.materials.guide
    );
    browRing.rotation.x = Math.PI / 2;
    browRing.rotation.z = -Math.PI * 0.025;
    browRing.position.set(0, headH * 0.47, 0.004 * hS);
    this.addGuide(browRing, head);

    // 5. BRAZOS Y MANOS (Izquierda side=+1, Derecha side=-1)
    const upperArmLen = 0.285 * torsoScale;
    const forearmLen = 0.255 * torsoScale;
    const limbBulk = 0.62 + 0.38 * bulk;

    [
      { side: 1, suffix: 'L', handKey: 'left' },
      { side: -1, suffix: 'R', handKey: 'right' }
    ].forEach(({ side, suffix, handKey }) => {
      const clavicle = new THREE.Group();
      clavicle.name = `clavicle${suffix}`;
      clavicle.position.set(side * 0.035 * shScale, chestH * 0.84, 0.005);
      chest.add(clavicle);
      this.joints[`clavicle${suffix}`] = clavicle;

      const clavSpan = shoulderOutX - 0.035 * shScale;
      const clavBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018 * limbBulk, 0.021 * limbBulk, clavSpan, 12),
        this.materials.primary
      );
      clavBar.rotation.z = -side * (Math.PI / 2);
      clavBar.position.set(side * clavSpan * 0.5, 0, 0);
      clavicle.add(this.registerPart(clavBar, `clavicle${suffix}`));

      // Hombro
      const shoulder = new THREE.Group();
      shoulder.name = `shoulder${suffix}`;
      shoulder.position.set(side * clavSpan, 0, -0.008);
      clavicle.add(shoulder);
      this.joints[`shoulder${suffix}`] = shoulder;

      const deltoidR = (isFemale ? 0.044 : 0.053) * limbBulk;
      shoulder.add(this.registerJointBall(deltoidR * 0.96, `shoulder${suffix}`));

      const uArmR = (isFemale ? 0.039 : 0.047) * limbBulk;
      const upperArmGeom = createLoftedGeometry([
        { y: -upperArmLen,        rx: uArmR * 0.78, rz: uArmR * 0.82 },
        { y: -upperArmLen * 0.55, rx: uArmR * 0.96, rz: uArmR * 1.0 },
        { y: -upperArmLen * 0.16, rx: deltoidR * 1.04, rz: deltoidR * 1.0 },
        { y: 0.01,                rx: deltoidR * 0.82, rz: deltoidR * 0.82 }
      ]);
      shoulder.add(this.registerPart(new THREE.Mesh(upperArmGeom, this.materials.primary), `shoulder${suffix}`));

      // Codo
      const elbow = new THREE.Group();
      elbow.name = `elbow${suffix}`;
      elbow.position.set(0, -upperArmLen, 0);
      shoulder.add(elbow);
      this.joints[`elbow${suffix}`] = elbow;

      elbow.add(this.registerJointBall(uArmR * 0.78, `elbow${suffix}`));

      const fArmR = (isFemale ? 0.034 : 0.041) * limbBulk;
      const forearmGeom = createLoftedGeometry([
        { y: -forearmLen,        rx: fArmR * 0.58, rz: fArmR * 0.76 }, // muñeca elíptica
        { y: -forearmLen * 0.6,  rx: fArmR * 0.82, rz: fArmR * 0.88 },
        { y: -forearmLen * 0.22, rx: fArmR * 1.05, rz: fArmR * 1.02 }, // músculo supinador
        { y: 0.0,                rx: fArmR * 0.86, rz: fArmR * 0.88 }
      ]);
      elbow.add(this.registerPart(new THREE.Mesh(forearmGeom, this.materials.primary), `elbow${suffix}`));

      // Muñeca y Mano Articulada
      const wrist = new THREE.Group();
      wrist.name = `wrist${suffix}`;
      wrist.position.set(0, -forearmLen, 0);
      elbow.add(wrist);
      this.joints[`wrist${suffix}`] = wrist;

      wrist.add(this.registerJointBall(0.022 * baseScale, `wrist${suffix}`));

      const hScl = baseScale;
      const palmLen = 0.082 * hScl;
      const palmGeom = createLoftedGeometry([
        { y: -palmLen,       rx: 0.014 * hScl, rz: 0.038 * hScl },
        { y: -palmLen * 0.4, rx: 0.016 * hScl, rz: 0.039 * hScl },
        { y: 0.0,            rx: 0.015 * hScl, rz: 0.029 * hScl }
      ]);
      wrist.add(this.registerPart(new THREE.Mesh(palmGeom, this.materials.secondary), `wrist${suffix}`, true));

      // Socket en la palma para Objetos Equipados (Espada, Linterna, Arma, Escudo, etc.)
      const propSocket = new THREE.Group();
      propSocket.name = `propSocket${suffix}`;
      propSocket.position.set(-side * 0.028 * hScl, -0.052 * hScl, 0.004 * hScl);
      wrist.add(propSocket);
      this.joints[`propSocket${suffix}`] = propSocket;

      // Dedos articulados (pulgar + 4 dedos)
      const fingerSpecs = [
        { name: 'index',  z:  0.027 * hScl, len1: 0.040 * hScl, len2: 0.032 * hScl, r: 0.0072 * hScl },
        { name: 'middle', z:  0.009 * hScl, len1: 0.044 * hScl, len2: 0.035 * hScl, r: 0.0075 * hScl },
        { name: 'ring',   z: -0.009 * hScl, len1: 0.041 * hScl, len2: 0.032 * hScl, r: 0.0070 * hScl },
        { name: 'pinky',  z: -0.026 * hScl, len1: 0.033 * hScl, len2: 0.025 * hScl, r: 0.0062 * hScl }
      ];

      fingerSpecs.forEach((f) => {
        const f1 = new THREE.Group();
        f1.position.set(0, -palmLen, f.z);
        wrist.add(f1);

        const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(f.r, f.r * 0.9, f.len1, 10), this.materials.secondary);
        seg1.position.y = -f.len1 * 0.5;
        f1.add(this.registerPart(seg1, `wrist${suffix}`, true));

        const f2 = new THREE.Group();
        f2.position.set(0, -f.len1, 0);
        f1.add(f2);

        const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(f.r * 0.88, f.r * 0.68, f.len2, 10), this.materials.secondary);
        seg2.position.y = -f.len2 * 0.5;
        f2.add(this.registerPart(seg2, `wrist${suffix}`, true));

        this.fingers[handKey][f.name] = [f1, f2];
      });

      // Pulgar (nace en el borde frontal +Z de la palma)
      const t1 = new THREE.Group();
      t1.position.set(-side * 0.006 * hScl, -palmLen * 0.36, 0.032 * hScl);
      wrist.add(t1);
      const tSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0085 * hScl, 0.0075 * hScl, 0.034 * hScl, 10), this.materials.secondary);
      tSeg1.position.y = -0.017 * hScl;
      t1.add(this.registerPart(tSeg1, `wrist${suffix}`, true));

      const t2 = new THREE.Group();
      t2.position.set(0, -0.034 * hScl, 0);
      t1.add(t2);
      const tSeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0075 * hScl, 0.006 * hScl, 0.028 * hScl, 10), this.materials.secondary);
      tSeg2.position.y = -0.014 * hScl;
      t2.add(this.registerPart(tSeg2, `wrist${suffix}`, true));

      this.fingers[handKey].thumb = [t1, t2];
    });

    // 6. PIERNAS Y PIES (Izquierda side=+1, Derecha side=-1)
    [
      { side: 1, suffix: 'L' },
      { side: -1, suffix: 'R' }
    ].forEach(({ side, suffix }) => {
      const hipJ = new THREE.Group();
      hipJ.name = `hip${suffix}`;
      hipJ.position.set(side * hipHalfSpan, 0, 0);
      hips.add(hipJ);
      this.joints[`hip${suffix}`] = hipJ;

      const thighTopR = (isFemale ? 0.072 : 0.068) * limbBulk * (0.5 + 0.5 * hipScale);
      const kneeR = (isFemale ? 0.046 : 0.050) * limbBulk;
      hipJ.add(this.registerJointBall(thighTopR * 0.85, `hip${suffix}`));

      const thighGeom = createLoftedGeometry([
        { y: -thighLen,        rx: kneeR * 0.96,     rz: kneeR * 1.02 },
        { y: -thighLen * 0.55, rx: thighTopR * 0.88, rz: thighTopR * 0.94, cz: 0.005 },
        { y: -thighLen * 0.16, rx: thighTopR * 1.02, rz: thighTopR * 1.02, cz: -0.004 },
        { y: 0.015,            rx: thighTopR * 0.86, rz: thighTopR * 0.88 }
      ]);
      hipJ.add(this.registerPart(new THREE.Mesh(thighGeom, this.materials.primary), `hip${suffix}`));

      // Rodilla
      const knee = new THREE.Group();
      knee.name = `knee${suffix}`;
      knee.position.set(0, -thighLen, 0);
      hipJ.add(knee);
      this.joints[`knee${suffix}`] = knee;

      knee.add(this.registerJointBall(kneeR * 0.94, `knee${suffix}`));

      const calfMaxR = (isFemale ? 0.048 : 0.052) * limbBulk;
      const ankleR = (isFemale ? 0.029 : 0.033) * limbBulk;
      const calfGeom = createLoftedGeometry([
        { y: -calfLen,        rx: ankleR,          rz: ankleR * 1.12 },
        { y: -calfLen * 0.65, rx: calfMaxR * 0.76, rz: calfMaxR * 0.82, cz: -0.004 },
        { y: -calfLen * 0.30, rx: calfMaxR * 1.0,  rz: calfMaxR * 1.06, cz: -0.010 }, // gemelo
        { y: 0.0,             rx: kneeR * 0.92,    rz: kneeR * 0.96 }
      ]);
      knee.add(this.registerPart(new THREE.Mesh(calfGeom, this.materials.primary), `knee${suffix}`));

      // Tobillo y Pie
      const ankle = new THREE.Group();
      ankle.name = `ankle${suffix}`;
      ankle.position.set(0, -calfLen, 0);
      knee.add(ankle);
      this.joints[`ankle${suffix}`] = ankle;

      ankle.add(this.registerJointBall(ankleR * 0.95, `ankle${suffix}`));

      // Talón y empeine (de y = 0 hasta y = -ankleHeight)
      const footW = (isFemale ? 0.041 : 0.046) * baseScale;
      const heelToBallZ = 0.125 * baseScale;
      const footShape = createLoftedGeometry([
        { y: -ankleHeight,        rx: footW * 0.98, rz: heelToBallZ * 0.62, cz: heelToBallZ * 0.28 },
        { y: -ankleHeight * 0.52, rx: footW * 0.86, rz: heelToBallZ * 0.54, cz: heelToBallZ * 0.20 },
        { y: 0.0,                 rx: ankleR * 0.95, rz: ankleR * 1.15, cz: -0.005 }
      ]);
      ankle.add(this.registerPart(new THREE.Mesh(footShape, this.materials.secondary), `ankle${suffix}`, true));

      // Antepié / Dedos articulados para pararse en puntas de pie o correr
      const toe = new THREE.Group();
      toe.name = `toe${suffix}`;
      toe.position.set(0, -ankleHeight * 0.8, heelToBallZ * 0.84);
      ankle.add(toe);
      this.joints[`toe${suffix}`] = toe;

      const toeBox = new THREE.Mesh(
        new THREE.BoxGeometry(footW * 1.85, ankleHeight * 0.38, 0.072 * baseScale),
        this.materials.secondary
      );
      toeBox.position.set(0, -ankleHeight * 0.01, 0.032 * baseScale);
      toe.add(this.registerPart(toeBox, `toe${suffix}`, true));
    });

    this.setMaterialPreset(this.materialPreset);
    this.setHandPose('left', this.handPoseL);
    this.setHandPose('right', this.handPoseR);
    this.refreshHandProp('right');
    this.refreshHandProp('left');
  }

  setHandPose(handKey, poseName) {
    const pose = HAND_POSES[poseName] || HAND_POSES.relaxed;
    if (handKey === 'left') this.handPoseL = poseName;
    else this.handPoseR = poseName;

    // Mano Izquierda (+X, palma mira -X): cerrar dedos hacia palma (-X) = rot.z NEGATIVO
    // Mano Derecha (-X, palma mira +X): cerrar dedos hacia palma (+X) = rot.z POSITIVO
    const curlSign = handKey === 'right' ? 1 : -1;
    const fMap = this.fingers[handKey];
    if (!fMap) return;

    ['thumb', 'index', 'middle', 'ring', 'pinky'].forEach((fname) => {
      const chain = fMap[fname];
      const angles = pose[fname];
      if (!chain || !angles) return;
      chain.forEach((segGroup, idx) => {
        const [rx, ry, rz] = angles[idx];
        segGroup.rotation.set(
          THREE.MathUtils.degToRad(rx),
          THREE.MathUtils.degToRad(ry * curlSign),
          THREE.MathUtils.degToRad(rz * curlSign)
        );
      });
    });
  }

  equipProp(handKey, propType) {
    const slot = this.props[handKey];
    slot.type = propType;
    slot.flipped = false;
    slot.tilt = 0;

    // Ajustar pose de mano automáticamente para que sostenga el objeto con naturalidad
    if (propType === 'gun') {
      this.setHandPose(handKey, 'pistol');
    } else if (propType === 'none') {
      this.setHandPose(handKey, 'relaxed');
    } else if (propType === 'book') {
      this.setHandPose(handKey, 'open');
    } else {
      this.setHandPose(handKey, 'grip');
    }

    this.refreshHandProp(handKey);
  }

  refreshHandProp(handKey) {
    const suffix = handKey === 'right' ? 'R' : 'L';
    const side = handKey === 'right' ? -1 : 1;
    const socket = this.joints[`propSocket${suffix}`];
    if (!socket) return;

    while (socket.children.length > 0) {
      socket.remove(socket.children[0]);
    }

    const slot = this.props[handKey];
    slot.obj = null;
    if (!slot || slot.type === 'none') return;

    const propObj = buildPropObject(slot.type, side);
    const scl = (slot.scale || 100) / 100;
    propObj.scale.setScalar(scl);

    // Ángulo de inclinación y agarre invertido (180°)
    const flipRad = slot.flipped ? Math.PI : 0;
    const tiltRad = THREE.MathUtils.degToRad(slot.tilt || 0);
    propObj.rotation.x = flipRad + tiltRad;

    socket.add(propObj);
    slot.obj = propObj;
  }

  applyPosePreset(poseKey) {
    const preset = POSE_LIBRARY[poseKey] || POSE_LIBRARY.contrapposto;
    Object.keys(JOINT_LABELS).forEach((jKey) => {
      const joint = this.joints[jKey];
      if (!joint) return;
      const degs = preset.joints[jKey] || [0, 0, 0];
      joint.rotation.set(
        THREE.MathUtils.degToRad(degs[0]),
        THREE.MathUtils.degToRad(degs[1]),
        THREE.MathUtils.degToRad(degs[2])
      );
    });

    if (preset.handL) this.setHandPose('left', preset.handL);
    if (preset.handR) this.setHandPose('right', preset.handR);

    this.snapToFloor();
    if (preset.liftY) {
      this.joints.hips.position.y += preset.liftY;
    }
  }

  mirrorPose() {
    const pairs = [
      ['clavicleL', 'clavicleR'],
      ['shoulderL', 'shoulderR'],
      ['elbowL', 'elbowR'],
      ['wristL', 'wristR'],
      ['hipL', 'hipR'],
      ['kneeL', 'kneeR'],
      ['ankleL', 'ankleR'],
      ['toeL', 'toeR']
    ];
    const centerJoints = ['hips', 'abdomen', 'chest', 'neck', 'head'];

    const mirrorQuat = (q) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);

    centerJoints.forEach((k) => {
      const j = this.joints[k];
      if (j) j.quaternion.copy(mirrorQuat(j.quaternion));
    });

    pairs.forEach(([kL, kR]) => {
      const jL = this.joints[kL];
      const jR = this.joints[kR];
      if (!jL || !jR) return;
      const qL = mirrorQuat(jL.quaternion);
      const qR = mirrorQuat(jR.quaternion);
      jL.quaternion.copy(qR);
      jR.quaternion.copy(qL);
    });

    this.joints.hips.position.x = -this.joints.hips.position.x;

    const tmpHand = this.handPoseL;
    this.setHandPose('left', this.handPoseR);
    this.setHandPose('right', tmpHand);
  }

  snapToFloor() {
    this.root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    let hasMeshes = false;
    this.partMeshes.forEach((m) => {
      box.expandByObject(m);
      hasMeshes = true;
    });
    if (hasMeshes && Number.isFinite(box.min.y)) {
      this.joints.hips.position.y -= box.min.y;
      this.root.updateMatrixWorld(true);
    }
  }

  highlightJoint(activeJointKey) {
    this.partMeshes.forEach((m) => {
      const isSel = m.userData.jointKey === activeJointKey;
      m.material = isSel ? this.materials.highlight : this.materials[m.userData.baseMatKey];
    });
    this.jointBallMeshes.forEach((m) => {
      const isSel = m.userData.jointKey === activeJointKey;
      m.material = isSel ? this.materials.highlight : this.materials.joint;
    });
  }

  serializeState() {
    const jointData = {};
    Object.keys(this.joints).forEach((k) => {
      if (k.startsWith('propSocket')) return;
      const j = this.joints[k];
      jointData[k] = [j.rotation.x, j.rotation.y, j.rotation.z];
    });
    return {
      gender: this.gender,
      morphs: { ...this.morphs },
      hipsPos: this.joints.hips ? this.joints.hips.position.toArray() : [0, 0.91, 0],
      rootPos: this.root.position.toArray(),
      joints: jointData,
      handPoseL: this.handPoseL,
      handPoseR: this.handPoseR,
      props: {
        right: { type: this.props.right.type, flipped: this.props.right.flipped, scale: this.props.right.scale, tilt: this.props.right.tilt },
        left:  { type: this.props.left.type,  flipped: this.props.left.flipped,  scale: this.props.left.scale,  tilt: this.props.left.tilt }
      }
    };
  }

  applySerializedState(data) {
    if (!data) return;
    Object.keys(data.joints || {}).forEach((k) => {
      const j = this.joints[k];
      if (j) {
        const [rx, ry, rz] = data.joints[k];
        j.rotation.set(rx, ry, rz);
      }
    });
    if (data.hipsPos && this.joints.hips) {
      this.joints.hips.position.fromArray(data.hipsPos);
    }
    if (data.rootPos) {
      this.root.position.fromArray(data.rootPos);
    }
    if (data.handPoseL) this.setHandPose('left', data.handPoseL);
    if (data.handPoseR) this.setHandPose('right', data.handPoseR);
    if (data.props) {
      ['right', 'left'].forEach((hk) => {
        if (data.props[hk]) {
          Object.assign(this.props[hk], data.props[hk]);
          this.refreshHandProp(hk);
        }
      });
    }
  }
}

/* ==========================================================================
   MAIN POSER STUDIO APPLICATION
   ========================================================================== */
const canvas = document.getElementById('poserCanvas');
const canvasPanel = document.getElementById('canvasPanel');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true,
  alpha: false
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111520);
scene.fog = new THREE.Fog(0x111520, 7, 19);

const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 60);
camera.position.set(1.35, 1.38, 3.05);

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.08;
orbit.target.set(0, 0.96, 0);
orbit.minDistance = 0.55;
orbit.maxDistance = 12;
orbit.maxPolarAngle = Math.PI * 0.92;

// Piso con receptor de sombra y Grilla de perspectiva
const floorGroup = new THREE.Group();
scene.add(floorGroup);

const shadowFloor = new THREE.Mesh(
  new THREE.CircleGeometry(7, 48),
  new THREE.MeshStandardMaterial({ color: 0x141926, roughness: 0.92, metalness: 0.02 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.receiveShadow = true;
floorGroup.add(shadowFloor);

const gridHelper = new THREE.GridHelper(6, 24, 0x3b4764, 0x202738);
gridHelper.position.y = 0.002;
floorGroup.add(gridHelper);

// Iluminación de Estudio 360°
const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e2436, 0.55);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff9eb, 2.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 14;
const dCam = 2.6;
keyLight.shadow.camera.left = -dCam;
keyLight.shadow.camera.right = dCam;
keyLight.shadow.camera.top = dCam;
keyLight.shadow.camera.bottom = -dCam;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.05);
rimLight.position.set(-2.4, 2.3, -2.8);
scene.add(rimLight);

const lightState = { azimuth: 42, elevation: 48, intensity: 100, ambient: 55, rim: true };

function updateStudioLights() {
  const az = THREE.MathUtils.degToRad(lightState.azimuth);
  const el = THREE.MathUtils.degToRad(lightState.elevation);
  const r = 4.6;
  keyLight.position.set(
    r * Math.cos(el) * Math.sin(az),
    Math.max(0.2, r * Math.sin(el)),
    r * Math.cos(el) * Math.cos(az)
  );
  keyLight.intensity = (lightState.intensity / 100) * 2.2;
  hemiLight.intensity = (lightState.ambient / 100) * 1.0;
  rimLight.visible = lightState.rim;
}
updateStudioLights();

// TransformControls (Aros 3D tipo Magic Poser)
const transformCtrl = new TransformControls(camera, renderer.domElement);
transformCtrl.setMode('rotate');
transformCtrl.setSpace('local');
transformCtrl.setSize(0.78);
scene.add(transformCtrl);

let isDraggingGizmo = false;
transformCtrl.addEventListener('dragging-changed', (e) => {
  isDraggingGizmo = e.value;
  orbit.enabled = !e.value;
  if (e.value) {
    pushUndoSnapshot();
  } else {
    syncJointSlidersFromCurrent();
  }
});

transformCtrl.addEventListener('change', () => {
  if (isDraggingGizmo) {
    syncJointSlidersFromCurrent();
  }
});

// Personajes en escena (Muñeco 1 y opcional Muñeco 2)
const mannequins = [new ArticulatedMannequin(0, 'male')];
scene.add(mannequins[0].root);

let activeCharIdx = 0;
let activeJointKey = 'chest';
let activeSceneProp = null;
let gizmoVisible = true;
let flashlightEnabled = true;
let flashlightPower = 100;

// Objetos de apoyo en escena (Banco/Cubo para sentarse y Esfera)
const sceneProps = { bench: null, sphere: null };
const scenePropPickables = [];

function toggleBenchProp() {
  const btn = document.getElementById('btnToggleBench');
  if (sceneProps.bench) {
    if (activeSceneProp === sceneProps.bench) selectJoint(activeCharIdx, 'hips');
    scene.remove(sceneProps.bench);
    const idx = scenePropPickables.indexOf(sceneProps.bench);
    if (idx >= 0) scenePropPickables.splice(idx, 1);
    sceneProps.bench = null;
    btn.classList.remove('active');
    return;
  }
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.46, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x3b4459, roughness: 0.72 })
  );
  bench.position.set(0, 0.23, -0.08);
  bench.castShadow = true;
  bench.receiveShadow = true;
  bench.userData.isSceneProp = true;
  bench.userData.propLabel = 'Banco / Cubo de Escena';
  scene.add(bench);
  sceneProps.bench = bench;
  scenePropPickables.push(bench);
  btn.classList.add('active');
  showToast('📦 Banco agregado (ideal para la pose Sentado)');
}

function toggleSphereProp() {
  const btn = document.getElementById('btnToggleSphere');
  if (sceneProps.sphere) {
    if (activeSceneProp === sceneProps.sphere) selectJoint(activeCharIdx, 'hips');
    scene.remove(sceneProps.sphere);
    const idx = scenePropPickables.indexOf(sceneProps.sphere);
    if (idx >= 0) scenePropPickables.splice(idx, 1);
    sceneProps.sphere = null;
    btn.classList.remove('active');
    return;
  }
  const sph = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 28, 22),
    new THREE.MeshStandardMaterial({ color: 0x8b98b1, roughness: 0.48 })
  );
  sph.position.set(0.55, 0.22, 0.25);
  sph.castShadow = true;
  sph.receiveShadow = true;
  sph.userData.isSceneProp = true;
  sph.userData.propLabel = 'Esfera de Volumen';
  scene.add(sph);
  sceneProps.sphere = sph;
  scenePropPickables.push(sph);
  btn.classList.add('active');
}

// Undo / Redo History
const undoStack = [];
const redoStack = [];

function captureFullSceneSnapshot() {
  return mannequins.map((m) => m.serializeState());
}

function pushUndoSnapshot() {
  undoStack.push(captureFullSceneSnapshot());
  if (undoStack.length > 35) undoStack.shift();
  redoStack.length = 0;
}

function restoreSceneSnapshot(snap) {
  if (!snap) return;
  snap.forEach((charState, idx) => {
    const m = mannequins[idx];
    if (!m) return;
    if (m.gender !== charState.gender || JSON.stringify(m.morphs) !== JSON.stringify(charState.morphs)) {
      m.gender = charState.gender;
      m.morphs = { ...charState.morphs };
      m.rebuildGeometryPreservingPose();
    }
    m.applySerializedState(charState);
  });
  selectJoint(activeCharIdx, activeJointKey);
  syncSidebarToActiveCharacter();
}

function undoAction() {
  if (undoStack.length === 0) return;
  redoStack.push(captureFullSceneSnapshot());
  const prev = undoStack.pop();
  restoreSceneSnapshot(prev);
  showToast('↶ Deshacer');
}

function redoAction() {
  if (redoStack.length === 0) return;
  undoStack.push(captureFullSceneSnapshot());
  const next = redoStack.pop();
  restoreSceneSnapshot(next);
  showToast('↷ Rehacer');
}

function updateFlashlightsInScene() {
  mannequins.forEach((m) => {
    ['right', 'left'].forEach((hk) => {
      const obj = m.props[hk]?.obj;
      if (!obj) return;
      const spot = obj.userData.flashlightSpot;
      const cone = obj.userData.flashlightCone;
      const lensMat = obj.userData.flashlightLensMat;
      if (spot) {
        spot.visible = flashlightEnabled;
        spot.intensity = flashlightEnabled ? (flashlightPower / 100) * 5.2 : 0;
      }
      if (cone) {
        cone.visible = flashlightEnabled && flashlightPower > 0;
        cone.material.opacity = Math.min(0.24, 0.11 * (flashlightPower / 100));
      }
      if (lensMat) {
        lensMat.emissiveIntensity = flashlightEnabled ? 2.2 * (flashlightPower / 100) : 0.1;
      }
    });
  });
}

// Selección de articulación u objeto
function selectJoint(charIdx, jointKey) {
  activeSceneProp = null;
  activeCharIdx = Math.min(charIdx, mannequins.length - 1);
  activeJointKey = jointKey;

  mannequins.forEach((m, idx) => {
    m.highlightJoint(idx === activeCharIdx ? activeJointKey : null);
  });

  const activeMannequin = mannequins[activeCharIdx];
  const targetJoint = activeMannequin.joints[activeJointKey];

  if (targetJoint && gizmoVisible) {
    transformCtrl.attach(targetJoint);
    // Si está en modo mover ('translate') y tocó una articulación interna que no sea cadera, volver a rotar
    if (transformCtrl.getMode() === 'translate' && activeJointKey !== 'hips') {
      setGizmoMode('rotate');
    }
  } else {
    transformCtrl.detach();
  }

  document.getElementById('selectedJointBadge').textContent =
    `${mannequins.length > 1 ? `[M${activeCharIdx + 1}] ` : ''}${JOINT_LABELS[activeJointKey] || activeJointKey}`;

  document.querySelectorAll('#jointQuickSelector .j-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.joint === activeJointKey);
  });

  document.getElementById('btnSelectChar0').classList.toggle('active', activeCharIdx === 0);
  document.getElementById('btnSelectChar1').classList.toggle('active', activeCharIdx === 1);

  syncJointSlidersFromCurrent();
}

function selectSceneProp(propMesh) {
  activeSceneProp = propMesh;
  mannequins.forEach((m) => m.highlightJoint(null));
  if (gizmoVisible) {
    transformCtrl.attach(propMesh);
    setGizmoMode('translate');
  }
  document.getElementById('selectedJointBadge').textContent = propMesh.userData.propLabel || 'Objeto de Escena';
}

function setGizmoMode(mode) {
  if (mode === 'translate' && !activeSceneProp && activeJointKey !== 'hips') {
    // Al activar Mover Cuerpo, seleccionamos automáticamente la raíz (Cadera) para mover todo el muñeco
    selectJoint(activeCharIdx, 'hips');
  }
  transformCtrl.setMode(mode);
  transformCtrl.setSpace(mode === 'translate' ? 'world' : 'local');
  document.getElementById('btnModeRotate').classList.toggle('active', mode === 'rotate');
  document.getElementById('btnModeTranslate').classList.toggle('active', mode === 'translate');
}

function syncJointSlidersFromCurrent() {
  const m = mannequins[activeCharIdx];
  const j = m?.joints[activeJointKey];
  if (!j) return;
  const rx = Math.round(THREE.MathUtils.radToDeg(j.rotation.x));
  const ry = Math.round(THREE.MathUtils.radToDeg(j.rotation.y));
  const rz = Math.round(THREE.MathUtils.radToDeg(j.rotation.z));

  document.getElementById('sliderRotX').value = rx;
  document.getElementById('sliderRotY').value = ry;
  document.getElementById('sliderRotZ').value = rz;
  document.getElementById('valRotX').textContent = `${rx}°`;
  document.getElementById('valRotY').textContent = `${ry}°`;
  document.getElementById('valRotZ').textContent = `${rz}°`;
}

function syncSidebarToActiveCharacter() {
  const m = mannequins[activeCharIdx];
  if (!m) return;

  // Género
  document.querySelectorAll('.gender-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.gender === m.gender);
  });

  // Morphs
  const morphMap = [
    ['Height', m.morphs.height],
    ['Shoulders', m.morphs.shoulders],
    ['Hips', m.morphs.hips],
    ['Bulk', m.morphs.bulk],
    ['Head', m.morphs.head]
  ];
  morphMap.forEach(([label, val]) => {
    document.getElementById(`sliderMorph${label}`).value = val;
    document.getElementById(`valMorph${label}`).textContent = `${val}%`;
  });

  // Manos
  document.getElementById('selectHandRight').value = m.handPoseR;
  document.getElementById('selectHandLeft').value = m.handPoseL;

  // Props derecha e izquierda
  document.querySelectorAll('#rightPropGrid .prop-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.prop === m.props.right.type);
  });
  document.querySelectorAll('#leftPropGrid .prop-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.prop === m.props.left.type);
  });

  document.getElementById('rightPropControls').style.display = m.props.right.type !== 'none' ? 'block' : 'none';
  document.getElementById('leftPropControls').style.display = m.props.left.type !== 'none' ? 'block' : 'none';

  document.getElementById('sliderRightPropScale').value = m.props.right.scale;
  document.getElementById('sliderRightPropTilt').value = m.props.right.tilt;
  document.getElementById('valRightPropTilt').textContent = `${m.props.right.tilt}°`;

  document.getElementById('sliderLeftPropScale').value = m.props.left.scale;
  document.getElementById('sliderLeftPropTilt').value = m.props.left.tilt;
  document.getElementById('valLeftPropTilt').textContent = `${m.props.left.tilt}°`;

  syncJointSlidersFromCurrent();
}

// Raycasting (Clic directo sobre partes del muñeco en el lienzo 3D)
const raycaster = new THREE.Raycaster();
const pointerDownPos = new THREE.Vector2();

canvas.addEventListener('pointerdown', (e) => {
  pointerDownPos.set(e.clientX, e.clientY);
});

canvas.addEventListener('pointerup', (e) => {
  if (isDraggingGizmo) return;
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 5) return; // Fue arrastre de cámara OrbitControls

  const rect = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((e.clientX - rect.left) / rect.width) * 2 - 1,
    -((e.clientY - rect.top) / rect.height) * 2 + 1
  );
  raycaster.setFromCamera(ndc, camera);

  const allTargets = [];
  mannequins.forEach((m) => allTargets.push(...m.pickables));
  allTargets.push(...scenePropPickables);

  const hits = raycaster.intersectObjects(allTargets, false);
  if (hits.length > 0) {
    const obj = hits[0].object;
    if (obj.userData.isSceneProp) {
      selectSceneProp(obj);
    } else if (obj.userData.jointKey) {
      const cIdx = mannequins.findIndex((m) => m.id === obj.userData.mannequinId);
      selectJoint(cIdx >= 0 ? cIdx : 0, obj.userData.jointKey);
      syncSidebarToActiveCharacter();
    }
  }
});

// Toast Notification
let toastTimer = null;
function showToast(msg) {
  const pill = document.getElementById('toastPill');
  pill.textContent = msg;
  pill.style.display = 'block';
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { pill.style.display = 'none'; }, 1900);
}

/* ==========================================================================
   UI EVENT WIRING
   ========================================================================== */

// Pestañas laterales
document.querySelectorAll('.stab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.stab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// Selector Hombre / Mujer (ambos paneles sincronizados)
document.querySelectorAll('.gender-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const g = btn.dataset.gender;
    const m = mannequins[activeCharIdx];
    if (m.gender === g) return;
    pushUndoSnapshot();
    m.gender = g;
    m.rebuildGeometryPreservingPose();
    updateFlashlightsInScene();
    selectJoint(activeCharIdx, activeJointKey);
    syncSidebarToActiveCharacter();
    showToast(g === 'female' ? '♀ Anatomía Mujer activada' : '♂ Anatomía Hombre activada');
  });
});

// 2° Muñeco en Escena
document.getElementById('btnToggleSecondChar').addEventListener('click', () => {
  const btn = document.getElementById('btnToggleSecondChar');
  const tab1 = document.getElementById('btnSelectChar1');
  if (mannequins.length === 1) {
    // Agregar segundo muñeco del género opuesto para escenas de dos personajes
    const secondGender = mannequins[0].gender === 'male' ? 'female' : 'male';
    const m2 = new ArticulatedMannequin(1, secondGender);
    mannequins[0].root.position.x = -0.38;
    m2.root.position.x = 0.38;
    scene.add(m2.root);
    mannequins.push(m2);
    tab1.style.display = 'inline-block';
    btn.textContent = '✕ Quitar 2°';
    btn.classList.add('remove-mode');
    selectJoint(1, 'chest');
    syncSidebarToActiveCharacter();
    showToast('👥 2° Muñeco agregado a la escena');
  } else {
    const removed = mannequins.pop();
    scene.remove(removed.root);
    mannequins[0].root.position.x = 0;
    tab1.style.display = 'none';
    btn.textContent = '+ 2° Muñeco';
    btn.classList.remove('remove-mode');
    selectJoint(0, 'chest');
    syncSidebarToActiveCharacter();
  }
});

document.getElementById('btnSelectChar0').addEventListener('click', () => {
  selectJoint(0, activeJointKey);
  syncSidebarToActiveCharacter();
});
document.getElementById('btnSelectChar1').addEventListener('click', () => {
  if (mannequins[1]) {
    selectJoint(1, activeJointKey);
    syncSidebarToActiveCharacter();
  }
});

// Biblioteca de Poses Predefinidas
document.querySelectorAll('#posePresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#posePresetGrid .pose-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    pushUndoSnapshot();
    const poseKey = chip.dataset.pose;
    const m = mannequins[activeCharIdx];
    m.applyPosePreset(poseKey);

    // Si elige Espada, Apuntando o Linterna y la mano está vacía, equipar automáticamente el objeto ideal!
    if (poseKey === 'sword_guard' && m.props.right.type === 'none') {
      m.equipProp('right', 'sword');
    } else if (poseKey === 'aim_gun' && m.props.right.type === 'none') {
      m.equipProp('right', 'gun');
    } else if (poseKey === 'flashlight_explore' && m.props.right.type === 'none') {
      m.equipProp('right', 'flashlight');
    } else if (poseKey === 'sit') {
      if (!sceneProps.bench) toggleBenchProp();
      m.joints.hips.position.y = 0.50;
      m.joints.hips.position.z = -0.04;
    }

    updateFlashlightsInScene();
    selectJoint(activeCharIdx, activeJointKey);
    syncSidebarToActiveCharacter();
  });
});

document.getElementById('btnResetPose').addEventListener('click', () => {
  pushUndoSnapshot();
  mannequins[activeCharIdx].applyPosePreset('contrapposto');
  syncSidebarToActiveCharacter();
});

// Poses Guardadas Personalizadas (localStorage)
const SAVED_POSES_KEY = 'rooster_poser3d_saved_poses_v1';

function loadSavedPosesFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_POSES_KEY) || '[]');
  } catch {
    return [];
  }
}

function renderSavedPosesList() {
  const listEl = document.getElementById('savedPosesList');
  const saved = loadSavedPosesFromStorage();
  listEl.innerHTML = '';
  if (saved.length === 0) {
    const empty = document.createElement('span');
    empty.style.fontSize = '10.5px';
    empty.style.color = '#64748b';
    empty.textContent = 'Todavía no guardaste poses propias.';
    listEl.appendChild(empty);
    return;
  }
  saved.forEach((item, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'saved-pose-item';

    const btnLoad = document.createElement('button');
    btnLoad.type = 'button';
    btnLoad.className = 'saved-pose-load';
    btnLoad.textContent = item.name;
    btnLoad.addEventListener('click', () => {
      pushUndoSnapshot();
      mannequins[activeCharIdx].applySerializedState(item.state);
      updateFlashlightsInScene();
      syncSidebarToActiveCharacter();
      showToast(`Pose "${item.name}" aplicada`);
    });

    const btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'saved-pose-del';
    btnDel.textContent = '✕';
    btnDel.title = 'Eliminar pose';
    btnDel.addEventListener('click', () => {
      const next = loadSavedPosesFromStorage();
      next.splice(idx, 1);
      localStorage.setItem(SAVED_POSES_KEY, JSON.stringify(next));
      renderSavedPosesList();
    });

    wrap.appendChild(btnLoad);
    wrap.appendChild(btnDel);
    listEl.appendChild(wrap);
  });
}
renderSavedPosesList();

document.getElementById('btnSaveCustomPose').addEventListener('click', () => {
  const saved = loadSavedPosesFromStorage();
  const defaultName = `Pose ${saved.length + 1}`;
  const name = window.prompt('Nombre para guardar esta pose:', defaultName);
  if (!name || !name.trim()) return;
  saved.push({
    name: name.trim().slice(0, 22),
    state: mannequins[activeCharIdx].serializeState()
  });
  localStorage.setItem(SAVED_POSES_KEY, JSON.stringify(saved));
  renderSavedPosesList();
  showToast('💾 Pose guardada en tu navegador');
});

// Selector rápido de articulaciones y sliders Euler
document.querySelectorAll('#jointQuickSelector .j-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectJoint(activeCharIdx, btn.dataset.joint);
  });
});

['X', 'Y', 'Z'].forEach((axis) => {
  const slider = document.getElementById(`sliderRot${axis}`);
  slider.addEventListener('pointerdown', () => pushUndoSnapshot());
  slider.addEventListener('input', () => {
    const j = mannequins[activeCharIdx]?.joints[activeJointKey];
    if (!j) return;
    const deg = Number(slider.value);
    j.rotation[axis.toLowerCase()] = THREE.MathUtils.degToRad(deg);
    document.getElementById(`valRot${axis}`).textContent = `${deg}°`;
  });
});

document.getElementById('btnResetJoint').addEventListener('click', () => {
  const j = mannequins[activeCharIdx]?.joints[activeJointKey];
  if (!j) return;
  pushUndoSnapshot();
  j.rotation.set(0, 0, 0);
  syncJointSlidersFromCurrent();
});

// Manos
document.getElementById('selectHandRight').addEventListener('change', (e) => {
  pushUndoSnapshot();
  mannequins[activeCharIdx].setHandPose('right', e.target.value);
});
document.getElementById('selectHandLeft').addEventListener('change', (e) => {
  pushUndoSnapshot();
  mannequins[activeCharIdx].setHandPose('left', e.target.value);
});

// Barra flotante: Rotar / Mover / Apoyar al Piso / Espejar / Ocultar Aros
document.getElementById('btnModeRotate').addEventListener('click', () => setGizmoMode('rotate'));
document.getElementById('btnModeTranslate').addEventListener('click', () => setGizmoMode('translate'));

document.getElementById('btnSnapFloor').addEventListener('click', () => {
  pushUndoSnapshot();
  mannequins[activeCharIdx].snapToFloor();
  showToast('⤓ Pies apoyados en el piso');
});

document.getElementById('btnMirrorPose').addEventListener('click', () => {
  pushUndoSnapshot();
  mannequins[activeCharIdx].mirrorPose();
  syncSidebarToActiveCharacter();
  showToast('⇄ Pose espejada');
});

document.getElementById('btnToggleGizmo').addEventListener('click', () => {
  gizmoVisible = !gizmoVisible;
  document.getElementById('btnToggleGizmo').classList.toggle('active', !gizmoVisible);
  if (!gizmoVisible) {
    transformCtrl.detach();
    mannequins.forEach((m) => m.highlightJoint(null));
    showToast('👁️ Aros ocultos (vista limpia para dibujar)');
  } else {
    selectJoint(activeCharIdx, activeJointKey);
    showToast('👁️ Aros 3D visibles');
  }
});

// Complexión y Morphs (Darle Forma al Cuerpo)
document.querySelectorAll('#bodyPresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#bodyPresetGrid .pose-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const preset = BODY_PRESETS[chip.dataset.body] || BODY_PRESETS.standard;
    pushUndoSnapshot();
    const m = mannequins[activeCharIdx];
    m.morphs = { ...preset };
    m.rebuildGeometryPreservingPose();
    m.snapToFloor();
    updateFlashlightsInScene();
    selectJoint(activeCharIdx, activeJointKey);
    syncSidebarToActiveCharacter();
  });
});

const morphSliders = [
  ['Height', 'height'],
  ['Shoulders', 'shoulders'],
  ['Hips', 'hips'],
  ['Bulk', 'bulk'],
  ['Head', 'head']
];

morphSliders.forEach(([uiKey, propKey]) => {
  const el = document.getElementById(`sliderMorph${uiKey}`);
  el.addEventListener('pointerdown', () => pushUndoSnapshot());
  el.addEventListener('input', () => {
    const val = Number(el.value);
    document.getElementById(`valMorph${uiKey}`).textContent = `${val}%`;
    const m = mannequins[activeCharIdx];
    m.morphs[propKey] = val;
    m.rebuildGeometryPreservingPose();
    updateFlashlightsInScene();
    selectJoint(activeCharIdx, activeJointKey);
  });
});

document.getElementById('btnResetMorphs').addEventListener('click', () => {
  pushUndoSnapshot();
  const m = mannequins[activeCharIdx];
  m.morphs = { ...BODY_PRESETS.standard };
  m.rebuildGeometryPreservingPose();
  m.snapToFloor();
  updateFlashlightsInScene();
  selectJoint(activeCharIdx, activeJointKey);
  syncSidebarToActiveCharacter();
});

// Material y Guías
document.querySelectorAll('#materialGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#materialGrid .pose-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    mannequins.forEach((m) => m.setMaterialPreset(chip.dataset.mat));
  });
});

document.getElementById('chkShowGuides').addEventListener('change', (e) => {
  mannequins.forEach((m) => m.setGuidesVisible(e.target.checked));
});

// Objetos en Mano Derecha e Izquierda
document.querySelectorAll('.prop-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const handKey = btn.dataset.hand;
    const propType = btn.dataset.prop;
    pushUndoSnapshot();
    const m = mannequins[activeCharIdx];
    m.equipProp(handKey, propType);

    // Si equipa linterna, activar luz ambiental más atmosférica opcionalmente o encender haz
    if (propType === 'flashlight') {
      flashlightEnabled = true;
      document.getElementById('chkFlashlightBeam').checked = true;
      showToast('🔦 Linterna equipada con haz de luz 3D activo');
    }
    updateFlashlightsInScene();
    syncSidebarToActiveCharacter();
  });
});

document.getElementById('btnFlipRightProp').addEventListener('click', () => {
  const m = mannequins[activeCharIdx];
  m.props.right.flipped = !m.props.right.flipped;
  m.refreshHandProp('right');
  updateFlashlightsInScene();
});

document.getElementById('sliderRightPropScale').addEventListener('input', (e) => {
  const m = mannequins[activeCharIdx];
  m.props.right.scale = Number(e.target.value);
  m.refreshHandProp('right');
  updateFlashlightsInScene();
});

document.getElementById('sliderRightPropTilt').addEventListener('input', (e) => {
  const m = mannequins[activeCharIdx];
  m.props.right.tilt = Number(e.target.value);
  document.getElementById('valRightPropTilt').textContent = `${m.props.right.tilt}°`;
  m.refreshHandProp('right');
  updateFlashlightsInScene();
});

document.getElementById('btnFlipLeftProp').addEventListener('click', () => {
  const m = mannequins[activeCharIdx];
  m.props.left.flipped = !m.props.left.flipped;
  m.refreshHandProp('left');
  updateFlashlightsInScene();
});

document.getElementById('sliderLeftPropScale').addEventListener('input', (e) => {
  const m = mannequins[activeCharIdx];
  m.props.left.scale = Number(e.target.value);
  m.refreshHandProp('left');
  updateFlashlightsInScene();
});

document.getElementById('sliderLeftPropTilt').addEventListener('input', (e) => {
  const m = mannequins[activeCharIdx];
  m.props.left.tilt = Number(e.target.value);
  document.getElementById('valLeftPropTilt').textContent = `${m.props.left.tilt}°`;
  m.refreshHandProp('left');
  updateFlashlightsInScene();
});

document.getElementById('chkFlashlightBeam').addEventListener('change', (e) => {
  flashlightEnabled = e.target.checked;
  updateFlashlightsInScene();
});

document.getElementById('sliderFlashlightPower').addEventListener('input', (e) => {
  flashlightPower = Number(e.target.value);
  document.getElementById('valFlashlightPower').textContent = `${flashlightPower}%`;
  updateFlashlightsInScene();
});

document.getElementById('btnToggleBench').addEventListener('click', toggleBenchProp);
document.getElementById('btnToggleSphere').addEventListener('click', toggleSphereProp);

// Lente (FOV con compensación Dolly-Zoom para mantener encuadre mientras cambia el escorzo)
function setCameraFovWithDolly(newFov) {
  const oldFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
  const newFovRad = THREE.MathUtils.degToRad(newFov * 0.5);
  const offset = camera.position.clone().sub(orbit.target);
  const ratio = Math.tan(oldFovRad) / Math.tan(newFovRad);
  offset.multiplyScalar(ratio);
  camera.position.copy(orbit.target.clone().add(offset));
  camera.fov = newFov;
  camera.updateProjectionMatrix();

  const mmEquiv = Math.round(24 / (2 * Math.tan(newFovRad)));
  const label = newFov >= 55 ? 'Escorzo' : (newFov <= 26 ? 'Retrato' : 'Natural');
  document.getElementById('sliderCameraFov').value = newFov;
  document.getElementById('valCameraFov').textContent = `${newFov}° (~${mmEquiv}mm ${label})`;
  document.getElementById('telemetryFov').textContent = `${newFov}° · ${mmEquiv}mm`;
}

document.getElementById('sliderCameraFov').addEventListener('input', (e) => {
  setCameraFovWithDolly(Number(e.target.value));
});

document.querySelectorAll('[data-fov]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-fov]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    setCameraFovWithDolly(Number(btn.dataset.fov));
  });
});

// Ángulos rápidos de cámara
const CAM_PRESETS = {
  'front':          [0, 1.12, 3.3],
  'threequarter-r': [1.45, 1.32, 3.0],
  'threequarter-l': [-1.45, 1.32, 3.0],
  'profile-r':      [3.25, 1.12, 0.05],
  'high':           [1.1, 3.25, 2.25],
  'low':            [0.95, 0.25, 2.35],
  'back':           [0, 1.18, -3.3]
};

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const pos = CAM_PRESETS[btn.dataset.cam] || CAM_PRESETS['threequarter-r'];
    const fovRatio = Math.tan(THREE.MathUtils.degToRad(19)) / Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    orbit.target.set(0, 0.96, 0);
    camera.position.set(pos[0] * fovRatio, 0.96 + (pos[1] - 0.96) * fovRatio, pos[2] * fovRatio);
    orbit.update();
  });
});

document.getElementById('btnResetCamera').addEventListener('click', () => {
  orbit.target.set(0, 0.96, 0);
  camera.fov = 38;
  camera.updateProjectionMatrix();
  camera.position.set(1.45, 1.32, 3.0);
  orbit.update();
  document.getElementById('sliderCameraFov').value = 38;
  document.getElementById('valCameraFov').textContent = '38° (Estándar)';
  document.getElementById('telemetryFov').textContent = '38° · 50mm';
});

// Zoom buttons
document.getElementById('btnZoomIn').addEventListener('click', () => {
  const dir = camera.position.clone().sub(orbit.target).multiplyScalar(0.84);
  camera.position.copy(orbit.target.clone().add(dir));
});
document.getElementById('btnZoomOut').addEventListener('click', () => {
  const dir = camera.position.clone().sub(orbit.target).multiplyScalar(1.18);
  camera.position.copy(orbit.target.clone().add(dir));
});
document.getElementById('btnZoomReset').addEventListener('click', () => {
  document.getElementById('btnResetCamera').click();
});

// Controles de Iluminación 360°
document.querySelectorAll('#lightPresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#lightPresetGrid .pose-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const lp = chip.dataset.lpreset;
    if (lp === 'studio')   Object.assign(lightState, { azimuth: 42, elevation: 48, intensity: 100, ambient: 55, rim: true });
    if (lp === 'dramatic') Object.assign(lightState, { azimuth: 92, elevation: 20, intensity: 145, ambient: 15, rim: true });
    if (lp === 'zenith')   Object.assign(lightState, { azimuth: 15, elevation: 85, intensity: 135, ambient: 25, rim: false });
    if (lp === 'night')    Object.assign(lightState, { azimuth: 140, elevation: 30, intensity: 12, ambient: 14, rim: true });

    document.getElementById('sliderLightAz').value = lightState.azimuth;
    document.getElementById('valLightAz').textContent = `${lightState.azimuth}°`;
    document.getElementById('sliderLightEl').value = lightState.elevation;
    document.getElementById('valLightEl').textContent = `${lightState.elevation}°`;
    document.getElementById('sliderLightInt').value = lightState.intensity;
    document.getElementById('valLightInt').textContent = `${lightState.intensity}%`;
    document.getElementById('sliderAmbInt').value = lightState.ambient;
    document.getElementById('valAmbInt').textContent = `${lightState.ambient}%`;
    document.getElementById('chkRimLight').checked = lightState.rim;
    updateStudioLights();
  });
});

document.getElementById('sliderLightAz').addEventListener('input', (e) => {
  lightState.azimuth = Number(e.target.value);
  document.getElementById('valLightAz').textContent = `${lightState.azimuth}°`;
  updateStudioLights();
});
document.getElementById('sliderLightEl').addEventListener('input', (e) => {
  lightState.elevation = Number(e.target.value);
  document.getElementById('valLightEl').textContent = `${lightState.elevation}°`;
  updateStudioLights();
});
document.getElementById('sliderLightInt').addEventListener('input', (e) => {
  lightState.intensity = Number(e.target.value);
  document.getElementById('valLightInt').textContent = `${lightState.intensity}%`;
  updateStudioLights();
});
document.getElementById('sliderAmbInt').addEventListener('input', (e) => {
  lightState.ambient = Number(e.target.value);
  document.getElementById('valAmbInt').textContent = `${lightState.ambient}%`;
  updateStudioLights();
});
document.getElementById('chkRimLight').addEventListener('change', (e) => {
  lightState.rim = e.target.checked;
  updateStudioLights();
});
document.getElementById('chkShowGrid').addEventListener('change', (e) => {
  floorGroup.visible = e.target.checked;
});

// Undo / Redo Buttons & Atajos de Teclado (Ctrl+Z, Ctrl+Y, R, G, H)
document.getElementById('btnUndo').addEventListener('click', undoAction);
document.getElementById('btnRedo').addEventListener('click', redoAction);

window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    if (e.shiftKey) redoAction();
    else undoAction();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    redoAction();
  } else if (e.key.toLowerCase() === 'r') {
    setGizmoMode('rotate');
  } else if (e.key.toLowerCase() === 'g') {
    setGizmoMode('translate');
  } else if (e.key.toLowerCase() === 'h') {
    document.getElementById('btnToggleGizmo').click();
  }
});

// Captura PNG HD limpia (oculta los aros y resaltado amarillo solo en ese fotograma)
document.getElementById('btnCapture').addEventListener('click', () => {
  const prevAttached = transformCtrl.object;
  transformCtrl.detach();
  mannequins.forEach((m) => m.highlightJoint(null));

  renderer.render(scene, camera);
  const dataUrl = canvas.toDataURL('image/png');

  if (prevAttached && gizmoVisible) {
    transformCtrl.attach(prevAttached);
    if (!activeSceneProp) mannequins[activeCharIdx].highlightJoint(activeJointKey);
  }

  const link = document.createElement('a');
  link.download = `rooster-pose-3d-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
  showToast('📷 Referencia descargada en PNG HD');
});

// Panel Foto de Referencia dividida (Split View)
const refSplitPanel = document.getElementById('refSplitPanel');
const btnToggleSplit = document.getElementById('btnToggleSplit');
const fileInputRef = document.getElementById('fileInputRef');
const refDropzone = document.getElementById('refDropzone');
const refDisplayImg = document.getElementById('refDisplayImg');
const btnChangeRef = document.getElementById('btnChangeRef');

function toggleSplitPanel(forceState) {
  const open = typeof forceState === 'boolean' ? forceState : !refSplitPanel.classList.contains('open');
  refSplitPanel.classList.toggle('open', open);
  btnToggleSplit.classList.toggle('active', open);
  setTimeout(handleResize, 30);
}

btnToggleSplit.addEventListener('click', () => toggleSplitPanel());
document.getElementById('btnCloseSplit').addEventListener('click', () => toggleSplitPanel(false));
refDropzone.addEventListener('click', () => fileInputRef.click());
btnChangeRef.addEventListener('click', () => fileInputRef.click());

function loadReferenceFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    refDisplayImg.src = ev.target.result;
    refDisplayImg.style.display = 'block';
    refDropzone.style.display = 'none';
    btnChangeRef.style.display = 'inline-block';
  };
  reader.readAsDataURL(file);
}

fileInputRef.addEventListener('change', (e) => loadReferenceFile(e.target.files?.[0]));
refSplitPanel.addEventListener('dragover', (e) => e.preventDefault());
refSplitPanel.addEventListener('drop', (e) => {
  e.preventDefault();
  loadReferenceFile(e.dataTransfer?.files?.[0]);
});

// Mobile Drawer Toggle
document.getElementById('btnMobileToggle').addEventListener('click', () => {
  document.getElementById('controlSidebar').classList.toggle('mobile-open');
});

// Resize & Render Loop (con ResizeObserver para iframes en pestañas ocultas/visibles)
function handleResize() {
  if (!canvasPanel || !renderer || !camera) return;
  const w = canvasPanel.clientWidth;
  const h = canvasPanel.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

window.addEventListener('resize', handleResize);
if (window.ResizeObserver && canvasPanel) {
  new ResizeObserver(() => handleResize()).observe(canvasPanel);
}
handleResize();
selectJoint(0, 'chest');
syncSidebarToActiveCharacter();

function animate() {
  requestAnimationFrame(animate);
  orbit.update();
  renderer.render(scene, camera);
}
animate();
