import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

/* ==========================================================================
   POSADOR 3D ROOSTER v2 - MODELO HUMANO ORGÁNICO + ARRASTRE DIRECTO (IK)
   ========================================================================== */

const JOINT_LABELS = {
  pelvis: 'Cadera / Mover Cuerpo',
  spine_01: 'Cintura / Abdomen',
  spine_02: 'Torso Medio',
  spine_03: 'Pecho / Torso Superior',
  neck_01: 'Cuello',
  head: 'Cabeza',
  clavicle_l: 'Hombro Sup. Izquierdo',
  clavicle_r: 'Hombro Sup. Derecho',
  upperarm_l: 'Brazo Izquierdo',
  upperarm_r: 'Brazo Derecho',
  lowerarm_l: 'Codo Izquierdo',
  lowerarm_r: 'Codo Derecho',
  hand_l: 'Mano / Muñeca Izquierda',
  hand_r: 'Mano / Muñeca Derecha',
  thigh_l: 'Muslo Izquierdo',
  thigh_r: 'Muslo Derecho',
  calf_l: 'Rodilla Izquierda',
  calf_r: 'Rodilla Derecha',
  foot_l: 'Pie / Tobillo Izquierdo',
  foot_r: 'Pie / Tobillo Derecho',
  ball_l: 'Dedos Pie Izquierdo',
  ball_r: 'Dedos Pie Derecho'
};

// Controles sobre la figura estilo Magic Poser:
// - shape: 'circle'   (●) = Arrastrar posición directa / IK
// - shape: 'triangle' (▲) = Seleccionar para ROTAR miembro (abre aro limpio ↻ + arrastre rotacional)
const CONTROL_DOT_SPECS = [
  // Rotación de Cabeza, Cuello y Pecho (▲)
  { id: 'tri_head',      bone: 'head',       shape: 'triangle', mode: 'rot_head',     offset: [0, 0.09, 0.095], label: 'Rotar Cabeza' },
  { id: 'tri_neck',      bone: 'neck_01',    shape: 'triangle', mode: 'rot_neck',     offset: [0, 0.035, 0.065], label: 'Rotar Cuello' },
  { id: 'tri_chest',     bone: 'spine_03',   shape: 'triangle', mode: 'rot_chest',    offset: [0, 0.11, 0.125], label: 'Rotar Pecho / Torso' },

  // Cadera central (● mover cuerpo)
  { id: 'dot_pelvis',    bone: 'pelvis',     shape: 'circle',   mode: 'pelvis',       offset: [0, 0.02, 0.125], isHip: true, label: 'Mover Cadera / Cuerpo' },

  // Hombros (● ubicados sobre el deltoides, con freno estricto para que NUNCA se hunda el brazo)
  { id: 'dot_sh_l',      bone: 'clavicle_l', anchorBone: 'upperarm_l', shape: 'circle', mode: 'shoulder_shrug', side: 'l', offset: [0.015, 0.02, 0.05], label: 'Hombro Izquierdo (con tope anatómico)' },
  { id: 'dot_sh_r',      bone: 'clavicle_r', anchorBone: 'upperarm_r', shape: 'circle', mode: 'shoulder_shrug', side: 'r', offset: [-0.015, 0.02, 0.05], label: 'Hombro Derecho (con tope anatómico)' },

  // Triángulos ▲ en mitad del Brazo para ROTAR el brazo (igual que Magic Poser)
  { id: 'tri_uarm_l',    bone: 'upperarm_l', midTargetBone: 'lowerarm_l', lerp: 0.48, shape: 'triangle', mode: 'rot_limb', side: 'l', offset: [0, 0, 0.048], label: 'Rotar Brazo Izquierdo' },
  { id: 'tri_uarm_r',    bone: 'upperarm_r', midTargetBone: 'lowerarm_r', lerp: 0.48, shape: 'triangle', mode: 'rot_limb', side: 'r', offset: [0, 0, 0.048], label: 'Rotar Brazo Derecho' },

  // Codos (● mover codo)
  { id: 'dot_elbow_l',   bone: 'lowerarm_l', shape: 'circle',   mode: 'elbow',        side: 'l', offset: [0, 0, 0.032], label: 'Mover Codo Izquierdo' },
  { id: 'dot_elbow_r',   bone: 'lowerarm_r', shape: 'circle',   mode: 'elbow',        side: 'r', offset: [0, 0, 0.032], label: 'Mover Codo Derecho' },

  // Triángulos ▲ en Antebrazo para girar palma / objetos (espada, linterna, arma)
  { id: 'tri_farm_l',    bone: 'lowerarm_l', midTargetBone: 'hand_l', lerp: 0.56, shape: 'triangle', mode: 'rot_forearm', side: 'l', offset: [0, 0, 0.038], label: 'Girar Antebrazo / Palma Izquierda' },
  { id: 'tri_farm_r',    bone: 'lowerarm_r', midTargetBone: 'hand_r', lerp: 0.56, shape: 'triangle', mode: 'rot_forearm', side: 'r', offset: [0, 0, 0.038], label: 'Girar Antebrazo / Palma Derecha' },

  // Muñecas / Manos (● mover mano con IK completo)
  { id: 'dot_hand_l',    bone: 'hand_l',     shape: 'circle',   mode: 'hand_ik',      side: 'l', offset: [0, 0.025, 0.025], label: 'Mover Mano Izquierda' },
  { id: 'dot_hand_r',    bone: 'hand_r',     shape: 'circle',   mode: 'hand_ik',      side: 'r', offset: [0, 0.025, 0.025], label: 'Mover Mano Derecha' },

  // Triángulos ▲ en mitad del Muslo para ROTAR la pierna (igual que Magic Poser)
  { id: 'tri_thigh_l',   bone: 'thigh_l',    midTargetBone: 'calf_l', lerp: 0.46, shape: 'triangle', mode: 'rot_limb', side: 'l', offset: [0, 0, 0.068], label: 'Rotar Pierna / Muslo Izquierdo' },
  { id: 'tri_thigh_r',   bone: 'thigh_r',    midTargetBone: 'calf_r', lerp: 0.46, shape: 'triangle', mode: 'rot_limb', side: 'r', offset: [0, 0, 0.068], label: 'Rotar Pierna / Muslo Derecho' },

  // Rodillas (● mover rodilla)
  { id: 'dot_knee_l',    bone: 'calf_l',     shape: 'circle',   mode: 'knee',         side: 'l', offset: [0, 0, 0.05], label: 'Mover Rodilla Izquierda' },
  { id: 'dot_knee_r',    bone: 'calf_r',     shape: 'circle',   mode: 'knee',         side: 'r', offset: [0, 0, 0.05], label: 'Mover Rodilla Derecha' },

  // Tobillos / Pies (● mover pie con IK completo)
  { id: 'dot_foot_l',    bone: 'foot_l',     shape: 'circle',   mode: 'foot_ik',      side: 'l', offset: [0, 0.02, 0.04], label: 'Mover Pie Izquierdo' },
  { id: 'dot_foot_r',    bone: 'foot_r',     shape: 'circle',   mode: 'foot_ik',      side: 'r', offset: [0, 0.02, 0.04], label: 'Mover Pie Derecho' }
];

const BODY_PRESETS = {
  standard: { height: 100, muscle: 100, weight: 100, age: 100, head: 100 },
  heroic:   { height: 107, muscle: 145, weight: 106, age: 102, head: 93 },
  manga:    { height: 110, muscle: 95,  weight: 82,  age: 92,  head: 102 },
  teen:     { height: 95,  muscle: 86,  weight: 88,  age: 65,  head: 106 },
  heavy:    { height: 100, muscle: 124, weight: 145, age: 106, head: 98 },
  chibi:    { height: 88,  muscle: 85,  weight: 96,  age: 58,  head: 148 }
};

// Ángulos adicionales de flexión de falanges sobre la mano relajada base (grados alrededor de +X local)
const HAND_POSES = {
  relaxed: { thumb: [0, 0, 0],     index: [4, 4, 4],     middle: [6, 6, 6],     ring: [8, 8, 8],     pinky: [10, 10, 10] },
  open:    { thumb: [-14, -10, -6], index: [-12, -12, -8], middle: [-12, -12, -8], ring: [-12, -12, -8], pinky: [-12, -12, -8] },
  fist:    { thumb: [26, 32, 28],  index: [62, 74, 55],  middle: [66, 76, 56],  ring: [68, 76, 56],  pinky: [70, 76, 56] },
  grip:    { thumb: [22, 24, 20],  index: [48, 58, 42],  middle: [52, 62, 45],  ring: [55, 64, 46],  pinky: [58, 65, 46] },
  pistol:  { thumb: [18, 18, 14],  index: [-8, 12, 10],  middle: [56, 66, 48],  ring: [60, 68, 50],  pinky: [62, 68, 50] },
  point:   { thumb: [24, 28, 22],  index: [-12, -12, -8], middle: [64, 74, 54], ring: [66, 75, 55],  pinky: [68, 75, 55] }
};

/* Biblioteca de Poses Cinemáticas (combinando columna natural + objetivos 3D IK exactos en metros) */
const POSE_LIBRARY = {
  neutral_stand: {
    pelvisPos: [0, 0.874, 0.013],
    rot: {
      pelvis: [0, 0, 0],
      spine_01: [0, 0, 0],
      spine_02: [0, 0, 0],
      spine_03: [0, 0, 0],
      neck_01: [0, 0, 0],
      head: [0, 0, 0]
    },
    ik: {
      footR: [-0.11, 0.069, 0.02],
      footL: [0.11, 0.069, 0.02],
      handR: [-0.22, 0.87, 0.04],
      handL: [0.22, 0.87, 0.04]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  contrapposto: {
    pelvisPos: [-0.02, 0.865, 0.01],
    rot: {
      pelvis: [0, -7, -4],
      spine_01: [1, 3, 2],
      spine_02: [0, 3, 2],
      spine_03: [-2, 4, 2],
      neck_01: [1, -3, -1],
      head: [2, -5, -2]
    },
    ik: {
      footR: [-0.09, 0.068, 0.01],
      footL: [0.16, 0.068, 0.11],
      handR: [-0.23, 0.88, 0.06],
      handL: [0.24, 0.90, 0.07]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  tpose: {
    pelvisPos: [0, 0.874, 0.013],
    rot: {},
    ik: {
      footR: [-0.13, 0.069, 0.02],
      footL: [0.13, 0.069, 0.02],
      handR: [-0.63, 1.33, 0.02],
      handL: [0.63, 1.33, 0.02]
    },
    handL: 'open', handR: 'open'
  },
  walk: {
    pelvisPos: [0, 0.85, 0.02],
    rot: {
      pelvis: [3, -9, -2],
      spine_01: [2, 5, 1],
      spine_03: [3, 9, 1],
      head: [-2, -4, 0],
      foot_r: [16, 0, 0],
      foot_l: [-10, 0, 0]
    },
    ik: {
      footL: [0.10, 0.07, 0.30],
      footR: [-0.10, 0.11, -0.27],
      handR: [-0.21, 0.98, 0.24],
      handL: [0.23, 0.94, -0.15]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  run: {
    pelvisPos: [0, 0.80, 0.04],
    rot: {
      pelvis: [14, -14, -2],
      spine_01: [7, 8, 1],
      spine_02: [6, 8, 1],
      spine_03: [8, 10, 1],
      neck_01: [-10, -4, 0],
      head: [-12, -5, 0],
      foot_r: [32, 0, 0]
    },
    ik: {
      footL: [0.10, 0.07, 0.36],
      footR: [-0.10, 0.42, -0.42],
      handR: [-0.18, 1.18, 0.34],
      handL: [0.25, 1.06, -0.22],
      poleArmR: [-0.35, 0.95, -0.15],
      poleArmL: [0.35, 0.95, -0.38]
    },
    handL: 'fist', handR: 'fist'
  },
  jump: {
    liftY: 0.32,
    pelvisPos: [0, 0.84, 0.02],
    rot: {
      pelvis: [-8, -12, 3],
      spine_01: [-5, 6, -1],
      spine_03: [-8, 10, -2],
      head: [-8, -8, 0],
      foot_l: [24, 0, 0],
      foot_r: [28, 0, 0]
    },
    ik: {
      footL: [0.14, 0.36, 0.24],
      footR: [-0.13, 0.20, -0.24],
      handL: [0.30, 1.66, 0.18],
      handR: [-0.34, 1.48, 0.22]
    },
    handL: 'open', handR: 'fist'
  },
  sword_guard: {
    pelvisPos: [0, 0.78, 0.0],
    rot: {
      pelvis: [6, -26, -2],
      spine_01: [4, 10, 1],
      spine_03: [6, 16, 2],
      head: [-4, 12, -2],
      hand_r: [12, 10, -14]
    },
    ik: {
      footL: [0.16, 0.068, 0.28],
      footR: [-0.18, 0.068, -0.24],
      handR: [-0.20, 1.15, 0.38],
      handL: [0.26, 1.14, 0.24],
      poleArmR: [-0.42, 0.96, 0.02]
    },
    handL: 'open', handR: 'grip'
  },
  aim_gun: {
    pelvisPos: [0, 0.84, 0.0],
    rot: {
      pelvis: [3, -20, -1],
      spine_01: [2, 8, 0],
      spine_03: [4, 12, 1],
      head: [2, 2, -3]
    },
    ik: {
      footL: [0.14, 0.068, 0.18],
      footR: [-0.15, 0.068, -0.16],
      handR: [-0.04, 1.35, 0.56],
      handL: [0.01, 1.32, 0.49],
      poleArmL: [0.26, 1.04, 0.18]
    },
    handL: 'grip', handR: 'pistol'
  },
  flashlight_explore: {
    pelvisPos: [0, 0.81, 0.02],
    rot: {
      pelvis: [8, 10, 1],
      spine_01: [5, -4, 0],
      spine_03: [6, -6, -1],
      head: [-6, 6, 2]
    },
    ik: {
      footR: [-0.13, 0.068, 0.22],
      footL: [0.14, 0.068, -0.16],
      handR: [-0.16, 1.22, 0.38],
      handL: [0.25, 1.04, 0.18]
    },
    handL: 'open', handR: 'grip'
  },
  sit: {
    pelvisPos: [0, 0.51, -0.05],
    rot: {
      pelvis: [-6, 0, 0],
      spine_01: [6, 0, 0],
      spine_03: [5, 3, 0],
      head: [-2, -5, 1]
    },
    ik: {
      footL: [0.14, 0.068, 0.36],
      footR: [-0.14, 0.068, 0.36],
      handL: [0.15, 0.59, 0.20],
      handR: [-0.15, 0.59, 0.20],
      poleLegL: [0.16, 0.54, 0.46],
      poleLegR: [-0.16, 0.54, 0.46]
    },
    handL: 'relaxed', handR: 'relaxed'
  },
  hero_landing: {
    pelvisPos: [0, 0.52, 0.04],
    rot: {
      pelvis: [24, -16, -4],
      spine_01: [16, 6, 2],
      spine_02: [12, 6, 1],
      spine_03: [14, 10, 2],
      neck_01: [-24, -6, 0],
      head: [-22, -6, -2],
      foot_r: [32, 0, 0]
    },
    ik: {
      footL: [0.20, 0.068, 0.32],
      footR: [-0.16, 0.09, -0.36],
      handR: [-0.08, 0.11, 0.28],
      handL: [0.36, 0.88, -0.18],
      poleLegL: [0.24, 0.55, 0.48],
      poleLegR: [-0.18, 0.12, -0.05]
    },
    handL: 'open', handR: 'fist'
  },
  combat_kick: {
    pelvisPos: [0, 0.85, 0.0],
    rot: {
      pelvis: [-12, 30, 14],
      spine_01: [6, -10, -6],
      spine_03: [10, -16, -6],
      head: [2, -16, 4],
      foot_r: [18, 0, 0]
    },
    ik: {
      footL: [0.08, 0.068, 0.0],
      footR: [-0.22, 1.08, 0.58],
      handL: [0.16, 1.26, 0.28],
      handR: [-0.30, 1.18, -0.10],
      poleLegR: [-0.32, 0.96, 0.28]
    },
    handL: 'fist', handR: 'fist'
  },
  thinking: {
    pelvisPos: [-0.02, 0.865, 0.01],
    rot: {
      pelvis: [0, -5, -3],
      spine_01: [2, 2, 2],
      spine_03: [3, 4, 2],
      neck_01: [5, -4, -2],
      head: [7, -5, -3]
    },
    ik: {
      footR: [-0.09, 0.068, 0.01],
      footL: [0.15, 0.068, 0.09],
      handR: [-0.03, 1.40, 0.16],
      handL: [0.06, 1.05, 0.15],
      poleArmR: [-0.14, 1.02, 0.22],
      poleArmL: [0.24, 1.00, 0.10]
    },
    handL: 'relaxed', handR: 'point'
  }
};

/* ==========================================================================
   GEOMETRÍAS DE OBJETOS EQUIPABLES EN MANO
   En hand_l (thumbDir = -1) y hand_r (thumbDir = +1):
   - +Y local apunta a lo largo del antebrazo / dedos extendidos
   - +Z local sale de la palma hacia adentro del puño cerrado
   - thumbDir * (+X) apunta hacia el lado del pulgar (arriba del puño)
   ========================================================================== */
function createLoftedGeometry(slices, radialSegments = 16) {
  const ringCount = slices.length;
  const positions = [];
  const indices = [];
  for (let i = 0; i < ringCount; i++) {
    const s = slices[i];
    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      positions.push(
        (s.cx || 0) + Math.sin(theta) * s.rx,
        s.y,
        (s.cz || 0) + Math.cos(theta) * s.rz
      );
    }
  }
  const stride = radialSegments + 1;
  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildPropObject(propType, handKey = 'right') {
  const thumbDir = handKey === 'right' ? 1 : -1;
  const root = new THREE.Group();
  root.name = `prop_${propType}`;

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x262c38, roughness: 0.34, metalness: 0.78 });
  const brightSteel = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 });
  const goldBrass = new THREE.MeshStandardMaterial({ color: 0xd4a537, roughness: 0.3, metalness: 0.8 });
  const leatherGrip = new THREE.MeshStandardMaterial({ color: 0x4b2e1e, roughness: 0.82, metalness: 0.06 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4d2b, roughness: 0.7, metalness: 0.05 });

  if (propType === 'flashlight') {
    // Linterna apuntando hacia adelante (+Y) con leve ángulo natural hacia el pulgar
    const holder = new THREE.Group();
    holder.rotation.z = -thumbDir * THREE.MathUtils.degToRad(26);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.017, 0.18, 20), darkMetal);
    body.castShadow = true;
    holder.add(body);

    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0195, 0.0195, 0.013, 20),
      new THREE.MeshStandardMaterial({ color: 0xffd500, roughness: 0.4, metalness: 0.3 })
    );
    ring.position.y = 0.055;
    holder.add(ring);

    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.02, 0.052, 22), darkMetal);
    head.position.y = 0.11;
    head.castShadow = true;
    holder.add(head);

    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xfff8d6,
      emissive: 0xffe885,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.028, 20), lensMat);
    lens.rotation.x = -Math.PI / 2;
    lens.position.y = 0.137;
    holder.add(lens);

    const coneGeom = new THREE.ConeGeometry(0.38, 1.5, 24, 1, true);
    coneGeom.translate(0, -0.75, 0);
    coneGeom.rotateX(Math.PI);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xfff1a8,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beamCone = new THREE.Mesh(coneGeom, coneMat);
    beamCone.position.y = 0.14;
    holder.add(beamCone);

    const spot = new THREE.SpotLight(0xfff3c4, 4.8, 10.0, Math.PI / 5.2, 0.45, 1.1);
    spot.position.set(0, 0.14, 0);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.0005;
    const target = new THREE.Object3D();
    target.position.set(0, 2.4, 0);
    holder.add(target);
    spot.target = target;
    holder.add(spot);

    root.userData.flashlightSpot = spot;
    root.userData.flashlightCone = beamCone;
    root.userData.flashlightLensMat = lensMat;
    root.add(holder);
  } else if (propType === 'sword') {
    // Espada saliendo por el lado del pulgar (thumbDir * +X) con leve inclinación heroica hacia +Y
    const holder = new THREE.Group();
    holder.rotation.z = -thumbDir * THREE.MathUtils.degToRad(74);

    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.012, 0.155, 16), leatherGrip);
    grip.castShadow = true;
    holder.add(grip);

    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 14), goldBrass);
    pommel.position.y = -0.088;
    pommel.castShadow = true;
    holder.add(pommel);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.018, 0.185), goldBrass);
    guard.position.y = 0.084;
    guard.castShadow = true;
    holder.add(guard);

    const bladeGeom = createLoftedGeometry([
      { y: 0.094, rx: 0.005,  rz: 0.030 },
      { y: 0.54,  rx: 0.0042, rz: 0.025 },
      { y: 0.77,  rx: 0.003,  rz: 0.017 },
      { y: 0.87,  rx: 0.0006, rz: 0.001 }
    ], 4);
    const blade = new THREE.Mesh(bladeGeom, brightSteel);
    blade.castShadow = true;
    holder.add(blade);

    root.add(holder);
  } else if (propType === 'gun') {
    // Pistola: cañón apunta a +Y (dirección del antebrazo/índice) y miras hacia thumbDir * +X
    const holder = new THREE.Group();

    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.042, 0.027), darkMetal);
    grip.position.set(-thumbDir * 0.015, 0.0, 0.0);
    grip.rotation.z = -thumbDir * THREE.MathUtils.degToRad(16);
    grip.castShadow = true;
    holder.add(grip);

    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.19, 0.029), darkMetal);
    slide.position.set(thumbDir * 0.038, 0.068, 0.0);
    slide.castShadow = true;
    holder.add(slide);

    const barrelTip = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.02, 14), brightSteel);
    barrelTip.position.set(thumbDir * 0.038, 0.168, 0.0);
    holder.add(barrelTip);

    const triggerGuard = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.044, 0.012), darkMetal);
    triggerGuard.position.set(thumbDir * 0.01, 0.044, 0.0);
    holder.add(triggerGuard);

    root.add(holder);
  } else if (propType === 'staff') {
    const holder = new THREE.Group();
    holder.rotation.z = -thumbDir * THREE.MathUtils.degToRad(80);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.013, 1.72, 16), woodMat);
    shaft.position.y = 0.2;
    shaft.castShadow = true;
    holder.add(shaft);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.048, 16), goldBrass);
    collar.position.y = 1.07;
    holder.add(collar);

    const tip = new THREE.Mesh(
      createLoftedGeometry([
        { y: 1.09, rx: 0.0055, rz: 0.026 },
        { y: 1.21, rx: 0.0035, rz: 0.018 },
        { y: 1.31, rx: 0.0008, rz: 0.001 }
      ], 4),
      brightSteel
    );
    tip.castShadow = true;
    holder.add(tip);

    root.add(holder);
  } else if (propType === 'shield') {
    // Escudo montado hacia el dorso exterior (-Z de la mano)
    const holder = new THREE.Group();
    const shieldBody = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.022, 28), woodMat);
    shieldBody.rotation.x = Math.PI / 2;
    shieldBody.position.set(0, -0.02, -0.068);
    shieldBody.castShadow = true;
    holder.add(shieldBody);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.014, 12, 32), brightSteel);
    rim.position.set(0, -0.02, -0.072);
    rim.castShadow = true;
    holder.add(rim);

    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 14), goldBrass);
    boss.scale.set(1, 1, 0.55);
    boss.position.set(0, -0.02, -0.082);
    boss.castShadow = true;
    holder.add(boss);

    root.add(holder);
  } else if (propType === 'pencil') {
    const holder = new THREE.Group();
    holder.rotation.z = -thumbDir * THREE.MathUtils.degToRad(52);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.26, 6),
      new THREE.MeshStandardMaterial({ color: 0xffd500, roughness: 0.45 })
    );
    body.position.y = 0.04;
    body.castShadow = true;
    holder.add(body);

    const coneWood = new THREE.Mesh(
      new THREE.ConeGeometry(0.009, 0.032, 12),
      new THREE.MeshStandardMaterial({ color: 0xe6c29f, roughness: 0.7 })
    );
    coneWood.position.y = 0.186;
    holder.add(coneWood);

    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.0038, 0.014, 12), darkMetal);
    lead.position.y = 0.202;
    holder.add(lead);

    root.add(holder);
  } else if (propType === 'book') {
    const holder = new THREE.Group();
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.21, 0.032),
      new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.65 })
    );
    cover.position.set(thumbDir * 0.03, 0.04, 0.025);
    cover.castShadow = true;
    holder.add(cover);

    const pages = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.198, 0.025),
      new THREE.MeshStandardMaterial({ color: 0xf5f0e1, roughness: 0.85 })
    );
    pages.position.set(thumbDir * 0.034, 0.04, 0.025);
    holder.add(pages);
    root.add(holder);
  } else if (propType === 'mug') {
    const holder = new THREE.Group();
    holder.rotation.z = -thumbDir * (Math.PI / 2);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.092, 20), mugMat);
    cup.position.set(0, 0.01, 0.052);
    cup.castShadow = true;
    holder.add(cup);

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.0055, 10, 18), mugMat);
    handle.position.set(0, 0.01, 0.014);
    handle.rotation.y = Math.PI / 2;
    holder.add(handle);
    root.add(holder);
  }

  return root;
}

/* ==========================================================================
   2-BONE ANALYTIC INVERSE KINEMATICS SOLVER (SUAVE Y ESTABLE)
   ========================================================================== */
function solveTwoBoneIK(rootBone, midBone, endBone, targetWorld, fallbackPoleWorld) {
  rootBone.parent.updateMatrixWorld(true);
  rootBone.updateMatrixWorld(true);

  const A = new THREE.Vector3();
  const B = new THREE.Vector3();
  const C = new THREE.Vector3();
  rootBone.getWorldPosition(A);
  midBone.getWorldPosition(B);
  endBone.getWorldPosition(C);

  const L1 = A.distanceTo(B);
  const L2 = B.distanceTo(C);
  if (L1 < 1e-4 || L2 < 1e-4) return;

  const minReach = Math.abs(L1 - L2) + 0.025;
  const maxReach = (L1 + L2) * 0.996;
  const rawVec = targetWorld.clone().sub(A);
  const rawDist = rawVec.length();
  if (rawDist < 1e-5) return;

  const d = THREE.MathUtils.clamp(rawDist, minReach, maxReach);
  const dirAT = rawVec.normalize();
  const T = A.clone().addScaledVector(dirAT, d);

  // Calcular vector polar estable (combinando plano actual con fallback anatómico)
  const curAC = C.clone().sub(A);
  const curACLen = curAC.length();
  let pole = fallbackPoleWorld.clone();

  if (curACLen > 1e-4) {
    const curDir = curAC.divideScalar(curACLen);
    const curMidVec = B.clone().sub(A);
    const perp = curMidVec.sub(curDir.clone().multiplyScalar(curMidVec.dot(curDir)));
    if (perp.lengthSq() > 0.0012) {
      perp.normalize();
      // Evitar que la rodilla/codo se invierta contra el sentido anatómico
      if (perp.dot(fallbackPoleWorld) > -0.25) {
        pole.copy(perp).lerp(fallbackPoleWorld, 0.25).normalize();
      }
    }
  }

  // Ortonormalizar pole respecto a dirAT
  pole.sub(dirAT.clone().multiplyScalar(pole.dot(dirAT)));
  if (pole.lengthSq() < 1e-6) {
    pole.set(0, 0, 1).cross(dirAT);
    if (pole.lengthSq() < 1e-6) pole.set(1, 0, 0).cross(dirAT);
  }
  pole.normalize();

  const cosA = THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

  const Bnew = A.clone()
    .addScaledVector(dirAT, L1 * cosA)
    .addScaledVector(pole, L1 * sinA);

  // 1) Rotar rootBone para llevar B -> Bnew
  const vCur1 = B.clone().sub(A).normalize();
  const vDes1 = Bnew.clone().sub(A).normalize();
  const qSwing1 = new THREE.Quaternion().setFromUnitVectors(vCur1, vDes1);

  const qParent1 = new THREE.Quaternion();
  const qRootWorld = new THREE.Quaternion();
  rootBone.parent.getWorldQuaternion(qParent1);
  rootBone.getWorldQuaternion(qRootWorld);

  rootBone.quaternion.copy(qParent1.invert().multiply(qSwing1).multiply(qRootWorld));
  rootBone.updateMatrixWorld(true);

  // 2) Rotar midBone para llevar C2 -> T
  const B2 = new THREE.Vector3();
  const C2 = new THREE.Vector3();
  midBone.getWorldPosition(B2);
  endBone.getWorldPosition(C2);

  const vCur2 = C2.clone().sub(B2).normalize();
  const vDes2 = T.clone().sub(B2).normalize();
  const qSwing2 = new THREE.Quaternion().setFromUnitVectors(vCur2, vDes2);

  const qParent2 = new THREE.Quaternion();
  const qMidWorld = new THREE.Quaternion();
  midBone.parent.getWorldQuaternion(qParent2);
  midBone.getWorldQuaternion(qMidWorld);

  midBone.quaternion.copy(qParent2.invert().multiply(qSwing2).multiply(qMidWorld));
  midBone.updateMatrixWorld(true);
}

/**
 * Descompone un cuaternión delta local alrededor del eje longitudinal +Y del hueso en Swing * Twist,
 * limita el giro axial (twist) en grados [minTwistDeg, maxTwistDeg] y devuelve el cuaternión resultante.
 */
function clampLocalTwistAroundY(restQuat, currentQuat, minTwistDeg, maxTwistDeg) {
  const qDelta = restQuat.clone().invert().multiply(currentQuat);
  // Proyección del giro sobre (0, 1, 0)
  const twistLen = Math.hypot(qDelta.y, qDelta.w);
  let qTwist = new THREE.Quaternion();
  if (twistLen > 1e-6) {
    qTwist.set(0, qDelta.y / twistLen, 0, qDelta.w / twistLen);
  }
  const qSwing = qDelta.clone().multiply(qTwist.clone().invert());

  let twistAngle = 2 * Math.atan2(qTwist.y, qTwist.w);
  if (twistAngle > Math.PI) twistAngle -= Math.PI * 2;
  if (twistAngle < -Math.PI) twistAngle += Math.PI * 2;

  const clampedRad = THREE.MathUtils.clamp(
    twistAngle,
    THREE.MathUtils.degToRad(minTwistDeg),
    THREE.MathUtils.degToRad(maxTwistDeg)
  );
  const qTwistClamped = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), clampedRad);
  return restQuat.clone().multiply(qSwing).multiply(qTwistClamped);
}

/**
 * Rota parentBone para que childBone apunte directamente hacia targetWorld
 */
function aimBoneAtWorldPoint(parentBone, childBone, targetWorld) {
  parentBone.parent.updateMatrixWorld(true);
  parentBone.updateMatrixWorld(true);

  const P = new THREE.Vector3();
  const C = new THREE.Vector3();
  parentBone.getWorldPosition(P);
  childBone.getWorldPosition(C);

  const vCur = C.sub(P).normalize();
  const vDes = targetWorld.clone().sub(P);
  if (vDes.lengthSq() < 1e-6) return;
  vDes.normalize();

  const qSwing = new THREE.Quaternion().setFromUnitVectors(vCur, vDes);
  const qPar = new THREE.Quaternion();
  const qBoneW = new THREE.Quaternion();
  parentBone.parent.getWorldQuaternion(qPar);
  parentBone.getWorldQuaternion(qBoneW);

  parentBone.quaternion.copy(qPar.invert().multiply(qSwing).multiply(qBoneW));
  parentBone.updateMatrixWorld(true);
}

/* ==========================================================================
   ORGANIC HUMAN CHARACTER CLASS (SKINNEDMESH + SHORTS/BRA + MORPHS + PROPS)
   ========================================================================== */
class OrganicHumanCharacter {
  constructor(id, assets, initialGender = 'male') {
    this.id = id;
    this.assets = assets;
    this.gender = initialGender;
    this.materialPreset = 'magic';
    this.showClothing = true;
    this.morphs = { height: 100, muscle: 100, weight: 100, age: 100, head: 100 };

    this.handPoseL = 'relaxed';
    this.handPoseR = 'relaxed';

    this.props = {
      right: { type: 'none', flipped: false, scale: 100, tilt: 0, obj: null },
      left:  { type: 'none', flipped: false, scale: 100, tilt: 0, obj: null }
    };

    this.root = new THREE.Group();
    this.root.name = `human_char_${id}`;

    this.bones = {};
    this.skinnedMeshes = [];
    this.originalMaterials = new Map();
    this.pelvisUserOffset = new THREE.Vector3();

    this.setupModelFromAssets();
    this.applyMorphTargetsAndJoints();
    this.setMaterialPreset('magic');
    this.applyPosePreset('contrapposto');
  }

  setupModelFromAssets() {
    const cloned = SkeletonUtils.clone(this.assets.bodyScene);
    this.modelRoot = cloned;
    this.root.add(cloned);

    let bodyMesh = null;
    cloned.traverse((obj) => {
      if (obj.isBone) {
        this.bones[obj.name] = obj;
      }
      if (obj.isSkinnedMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        this.skinnedMeshes.push(obj);
        this.originalMaterials.set(obj, obj.material);
        if (obj.name === 'Body' || obj.geometry?.name === 'base') {
          bodyMesh = obj;
        }
      }
    });

    if (!bodyMesh) bodyMesh = this.skinnedMeshes[0];
    this.bodyMesh = bodyMesh;
    this.skeleton = bodyMesh.skeleton;

    // Vincular short deportivo y top femenino al MISMO esqueleto de 53 huesos
    const bindGarment = (srcScene) => {
      const gClone = SkeletonUtils.clone(srcScene);
      let clothMesh = null;
      gClone.traverse((o) => {
        if (o.isSkinnedMesh) clothMesh = o;
      });
      if (!clothMesh) return null;
      clothMesh.castShadow = true;
      clothMesh.receiveShadow = true;
      clothMesh.frustumCulled = false;
      bodyMesh.parent.add(clothMesh);
      clothMesh.bind(this.skeleton, clothMesh.bindMatrix);
      this.skinnedMeshes.push(clothMesh);
      return clothMesh;
    };

    this.shortsMesh = bindGarment(this.assets.shortsScene);
    this.braMesh = bindGarment(this.assets.braScene);

    this.clothMat = new THREE.MeshStandardMaterial({
      color: 0x1b202b,
      roughness: 0.78,
      metalness: 0.04
    });
    if (this.shortsMesh) this.shortsMesh.material = this.clothMat;
    if (this.braMesh) this.braMesh.material = this.clothMat;

    // Guardar cuaterniones de reposo locales y en espacio de personaje (W_rest)
    this.root.updateMatrixWorld(true);
    const rootWorldInv = this.root.matrixWorld.clone().invert();

    Object.values(this.bones).forEach((b) => {
      b.userData.baseLocalPos = b.position.clone();
      b.userData.morphedRestPos = b.position.clone();
      b.userData.restLocalQuat = b.quaternion.clone();

      const mChar = rootWorldInv.clone().multiply(b.matrixWorld);
      const qChar = new THREE.Quaternion();
      mChar.decompose(new THREE.Vector3(), qChar, new THREE.Vector3());
      b.userData.restCharQuat = qChar;
    });

    // Crear sockets de objetos en las palmas de hand_r y hand_l
    ['r', 'l'].forEach((s) => {
      const handBone = this.bones[`hand_${s}`];
      if (!handBone) return;
      const thumbDir = s === 'r' ? 1 : -1;
      const socket = new THREE.Group();
      socket.name = `propSocket_${s}`;
      socket.position.set(thumbDir * 0.004, 0.068, 0.030);
      handBone.add(socket);
      this.bones[`propSocket_${s}`] = socket;
    });

    this.updateClothingVisibility();
  }

  /**
   * Convierte una rotación Q_char definida en ejes limpios del personaje (+X izq, +Y arriba, +Z frente)
   * a la rotación local exacta del hueso: L = L_rest * W_rest^-1 * Q_char * W_rest
   */
  setBoneCharQuat(boneName, qChar) {
    const b = this.bones[boneName];
    if (!b) return;
    const Lrest = b.userData.restLocalQuat;
    const Wrest = b.userData.restCharQuat;
    const WrestInv = Wrest.clone().invert();
    b.quaternion.copy(Lrest).multiply(WrestInv).multiply(qChar).multiply(Wrest);
  }

  setBoneCharEulerDeg(boneName, rxDeg, ryDeg, rzDeg) {
    const e = new THREE.Euler(
      THREE.MathUtils.degToRad(rxDeg),
      THREE.MathUtils.degToRad(ryDeg),
      THREE.MathUtils.degToRad(rzDeg),
      'XYZ'
    );
    this.setBoneCharQuat(boneName, new THREE.Quaternion().setFromEuler(e));
  }

  getBoneCharQuat(boneName) {
    const b = this.bones[boneName];
    if (!b) return new THREE.Quaternion();
    const LrestInv = b.userData.restLocalQuat.clone().invert();
    const Wrest = b.userData.restCharQuat;
    const WrestInv = Wrest.clone().invert();
    return Wrest.clone().multiply(LrestInv).multiply(b.quaternion).multiply(WrestInv);
  }

  getBoneCharEulerDeg(boneName) {
    const q = this.getBoneCharQuat(boneName);
    const e = new THREE.Euler().setFromQuaternion(q, 'XYZ');
    return [
      Math.round(THREE.MathUtils.radToDeg(e.x)),
      Math.round(THREE.MathUtils.radToDeg(e.y)),
      Math.round(THREE.MathUtils.radToDeg(e.z))
    ];
  }

  /**
   * FRENO ANATÓMICO HUMANO: Evita que los hombros se hundan en el pecho,
   * que codos o rodillas se doblen al revés o que extremidades y cuello den giros irreales.
   */
  applyAnatomicalLimits(enabled = true) {
    if (!enabled) return;

    const clampCharBox = (boneName, minX, maxX, minY, maxY, minZ, maxZ) => {
      if (!this.bones[boneName]) return;
      const q = this.getBoneCharQuat(boneName);
      const e = new THREE.Euler().setFromQuaternion(q, 'XYZ');
      const cx = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.x), minX, maxX);
      const cy = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.y), minY, maxY);
      const cz = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.z), minZ, maxZ);
      this.setBoneCharEulerDeg(boneName, cx, cy, cz);
    };

    // 1) Clavículas: tope firme para que el hombro JAMÁS se hunda hacia las costillas
    clampCharBox('clavicle_l', -12, 12, -18, 18, -6, 22);
    clampCharBox('clavicle_r', -12, 12, -18, 18, -22, 6);

    // 2) Columna vertebral, cuello y cabeza
    clampCharBox('spine_01', -18, 28, -22, 22, -18, 18);
    clampCharBox('spine_02', -16, 24, -20, 20, -16, 16);
    clampCharBox('spine_03', -16, 24, -22, 22, -18, 18);
    clampCharBox('neck_01',  -25, 30, -28, 28, -20, 20);
    clampCharBox('head',     -38, 42, -58, 58, -26, 26);

    // 3) Brazos (Hombros): limitar torsión axial y evitar que el húmero se meta dentro de las costillas
    this.root.updateMatrixWorld(true);
    ['l', 'r'].forEach((s) => {
      const sideSign = s === 'l' ? 1 : -1;
      const uArm = this.bones[`upperarm_${s}`];
      const lArm = this.bones[`lowerarm_${s}`];
      const chest = this.bones.spine_03;
      if (uArm && lArm && chest) {
        uArm.quaternion.copy(clampLocalTwistAroundY(uArm.userData.restLocalQuat, uArm.quaternion, -85, 95));
        uArm.updateMatrixWorld(true);

        // Verificar dirección del brazo en el espacio del pecho (anti-hundimiento en costillas y espalda)
        const pShoulder = chest.worldToLocal(uArm.getWorldPosition(new THREE.Vector3()));
        const pElbow = chest.worldToLocal(lArm.getWorldPosition(new THREE.Vector3()));
        const dir = pElbow.clone().sub(pShoulder);
        const len = dir.length();
        if (len > 1e-4) {
          dir.divideScalar(len);
          let corrected = false;
          // Tope trasero natural (~50° detrás de la espalda)
          if (dir.z < -0.76) {
            dir.z = -0.76;
            corrected = true;
          }
          // Tope contra las costillas laterales cuando el brazo baja y no está cruzando por delante del pecho
          if (dir.y < 0.08 && dir.z < 0.25 && sideSign * dir.x < -0.06) {
            dir.x = sideSign * -0.06;
            corrected = true;
          }
          if (corrected) {
            dir.normalize();
            const fixedWorldTarget = chest.localToWorld(pShoulder.clone().addScaledVector(dir, len));
            aimBoneAtWorldPoint(uArm, lArm, fixedWorldTarget);
            uArm.quaternion.copy(clampLocalTwistAroundY(uArm.userData.restLocalQuat, uArm.quaternion, -85, 95));
            uArm.updateMatrixWorld(true);
          }
        }
      }

      // 4) Codos: bisagra pura en +X (sin doblarse al revés jamás) + giro de antebrazo en +Y
      if (lArm) {
        const qDelta = lArm.userData.restLocalQuat.clone().invert().multiply(lArm.quaternion);
        const e = new THREE.Euler().setFromQuaternion(qDelta, 'XZY');
        // En reposo lowerarm ya tiene +43.1° de flexión: [-41°, +104°] = rango total [2°, 147°]
        e.x = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.x), -41, 104));
        e.z = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.z), -6, 6));
        e.y = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.y), -85, 85));
        lArm.quaternion.copy(lArm.userData.restLocalQuat).multiply(new THREE.Quaternion().setFromEuler(e));
        lArm.updateMatrixWorld(true);
      }

      // 5) Muñecas
      const hand = this.bones[`hand_${s}`];
      if (hand) {
        const qDelta = hand.userData.restLocalQuat.clone().invert().multiply(hand.quaternion);
        const e = new THREE.Euler().setFromQuaternion(qDelta, 'XYZ');
        e.x = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.x), -70, 70));
        e.y = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.y), -60, 60));
        e.z = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.z), -40, 40));
        hand.quaternion.copy(hand.userData.restLocalQuat).multiply(new THREE.Quaternion().setFromEuler(e));
      }

      // 6) Muslos / Caderas
      const thigh = this.bones[`thigh_${s}`];
      const calf = this.bones[`calf_${s}`];
      const pel = this.bones.pelvis;
      if (thigh && calf && pel) {
        thigh.quaternion.copy(clampLocalTwistAroundY(thigh.userData.restLocalQuat, thigh.quaternion, -50, 55));
        thigh.updateMatrixWorld(true);

        const pHip = pel.worldToLocal(thigh.getWorldPosition(new THREE.Vector3()));
        const pKnee = pel.worldToLocal(calf.getWorldPosition(new THREE.Vector3()));
        const dir = pKnee.clone().sub(pHip);
        const len = dir.length();
        if (len > 1e-4) {
          dir.divideScalar(len);
          let corrected = false;
          // Evitar cruzar piernas atravesándose entre sí cuando están bajas
          if (dir.z < 0.20 && dir.y < -0.2 && sideSign * dir.x < -0.22) {
            dir.x = sideSign * -0.22;
            corrected = true;
          }
          if (corrected) {
            dir.normalize();
            const fixedKneeW = pel.localToWorld(pHip.clone().addScaledVector(dir, len));
            aimBoneAtWorldPoint(thigh, calf, fixedKneeW);
            thigh.quaternion.copy(clampLocalTwistAroundY(thigh.userData.restLocalQuat, thigh.quaternion, -50, 55));
            thigh.updateMatrixWorld(true);
          }
        }
      }

      // 7) Rodillas: bisagra estricta hacia atrás [0°, 145°] (nunca se quiebra hacia adelante)
      if (calf) {
        const qDelta = calf.userData.restLocalQuat.clone().invert().multiply(calf.quaternion);
        const e = new THREE.Euler().setFromQuaternion(qDelta, 'XZY');
        e.x = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.x), -2, 145));
        e.z = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.z), -5, 5));
        e.y = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.y), -22, 22));
        calf.quaternion.copy(calf.userData.restLocalQuat).multiply(new THREE.Quaternion().setFromEuler(e));
        calf.updateMatrixWorld(true);
      }

      // 8) Tobillos
      const foot = this.bones[`foot_${s}`];
      if (foot) {
        const qDelta = foot.userData.restLocalQuat.clone().invert().multiply(foot.quaternion);
        const e = new THREE.Euler().setFromQuaternion(qDelta, 'XYZ');
        e.x = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.x), -40, 55));
        e.y = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.y), -28, 28));
        e.z = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(e.z), -25, 25));
        foot.quaternion.copy(foot.userData.restLocalQuat).multiply(new THREE.Quaternion().setFromEuler(e));
      }
    });

    this.root.updateMatrixWorld(true);
  }

  updateClothingVisibility() {
    if (this.shortsMesh) this.shortsMesh.visible = this.showClothing;
    if (this.braMesh) this.braMesh.visible = this.showClothing && this.gender === 'female';
  }

  setMaterialPreset(preset) {
    this.materialPreset = preset;
    this.skinnedMeshes.forEach((mesh) => {
      if (mesh === this.shortsMesh || mesh === this.braMesh) {
        if (preset === 'silhouette') {
          mesh.material = new THREE.MeshBasicMaterial({ color: 0x05070a });
        } else {
          mesh.material = this.clothMat;
        }
        return;
      }

      const orig = this.originalMaterials.get(mesh);
      const matName = orig?.name || mesh.name || '';

      if (preset === 'realistic') {
        mesh.visible = true;
        mesh.material = orig;
        return;
      }

      if (matName === 'Eyelash' || matName === 'Cornea' || matName === 'Teeth' || matName === 'Tongue') {
        mesh.visible = false;
        return;
      }

      mesh.visible = true;

      if (preset === 'silhouette') {
        if (matName === 'Eyebrow') {
          mesh.visible = false;
        } else {
          mesh.material = new THREE.MeshBasicMaterial({ color: 0x05070a });
        }
        return;
      }

      if (matName === 'Eyebrow') {
        mesh.material = new THREE.MeshStandardMaterial({
          color: preset === 'magic' ? 0x2c3340 : 0x5c4332,
          map: orig?.map || null,
          alphaMap: orig?.alphaMap || null,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
          roughness: 0.85
        });
        return;
      }

      if (matName === 'Eye') {
        mesh.material = new THREE.MeshStandardMaterial({
          color: preset === 'magic' ? 0xd4d9e2 : 0xc29979,
          roughness: 0.45
        });
        return;
      }

      if (matName === 'Iris') {
        mesh.material = new THREE.MeshStandardMaterial({
          color: preset === 'magic' ? 0x323948 : 0x543c2b,
          roughness: 0.38
        });
        return;
      }

      // Malla principal del cuerpo (conserva normalMap sutil para relieve muscular real)
      const normalMap = orig?.normalMap || null;
      if (preset === 'magic') {
        mesh.material = new THREE.MeshStandardMaterial({
          color: 0xdde1e8,
          roughness: 0.60,
          metalness: 0.03,
          normalMap,
          normalScale: new THREE.Vector2(0.35, 0.35)
        });
      } else if (preset === 'clay') {
        mesh.material = new THREE.MeshStandardMaterial({
          color: 0xc99c78,
          roughness: 0.54,
          metalness: 0.03,
          normalMap,
          normalScale: new THREE.Vector2(0.4, 0.4)
        });
      }
    });
  }

  /**
   * Aplica los morph targets reales (Hombre/Mujer, Altura, Músculo, Peso, Edad + correctivos)
   * y actualiza las articulaciones con base_body.joints.json sin deformar la pose actual.
   */
  applyMorphTargetsAndJoints() {
    const weights = {};
    weights.gender_female = this.gender === 'female' ? 1.0 : 0.0;
    weights.gender_male = this.gender === 'male' ? 1.0 : 0.0;

    const ag = this.morphs.age;
    weights.age_child = ag < 100 ? THREE.MathUtils.clamp((100 - ag) / 52, 0, 0.88) : 0;
    weights.age_old   = ag > 100 ? THREE.MathUtils.clamp((ag - 100) / 50, 0, 0.85) : 0;

    const h = this.morphs.height;
    const rawShort = h < 100 ? (100 - h) / 30 : 0;
    // Evitar doble encogimiento cuando age_child y height_short están activos juntos
    weights.height_short = THREE.MathUtils.clamp(rawShort - weights.age_child * 0.45, 0, 0.78);
    weights.height_tall  = h > 100 ? THREE.MathUtils.clamp((h - 100) / 28, 0, 0.85) : 0;

    const mu = this.morphs.muscle;
    weights.muscle_min = mu < 100 ? THREE.MathUtils.clamp((100 - mu) / 45, 0, 0.95) : 0;
    weights.muscle_max = mu > 100 ? THREE.MathUtils.clamp((mu - 100) / 50, 0, 1.0) : 0;

    const we = this.morphs.weight;
    weights.weight_min = we < 100 ? THREE.MathUtils.clamp((100 - we) / 40, 0, 0.90) : 0;
    weights.weight_max = we > 100 ? THREE.MathUtils.clamp((we - 100) / 50, 0, 0.95) : 0;

    if (this.gender === 'female') {
      weights.proportions_ideal = 0.28;
    }

    // Aplicar influencias + morphs correctivos corr_A__B a cuerpo y ropa
    this.skinnedMeshes.forEach((mesh) => {
      const dict = mesh.morphTargetDictionary;
      const inf = mesh.morphTargetInfluences;
      if (!dict || !inf) return;

      for (let i = 0; i < inf.length; i++) inf[i] = 0;

      Object.entries(weights).forEach(([k, val]) => {
        if (dict[k] !== undefined) inf[dict[k]] = val;
      });

      Object.keys(dict).forEach((k) => {
        if (!k.startsWith('corr_')) return;
        const parts = k.slice(5).split('__');
        if (parts.length === 2) {
          const wA = weights[parts[0]] || 0;
          const wB = weights[parts[1]] || 0;
          if (wA > 0 && wB > 0) {
            inf[dict[k]] = wA * wB;
          }
        }
      });
    });

    // Sincronizar posiciones de articulaciones desde joints.json preservando la pose actual
    const jj = this.assets.jointsData;
    if (jj && jj.bones && jj.morphs) {
      const savedQuats = {};
      Object.entries(this.bones).forEach(([name, b]) => {
        if (name.startsWith('propSocket')) return;
        savedQuats[name] = this.getBoneCharQuat(name);
      });
      const savedPelvisOffset = this.bones.pelvis
        ? this.bones.pelvis.position.clone().sub(this.bones.pelvis.userData.morphedRestPos)
        : new THREE.Vector3();

      const savedRootPos = this.root.position.clone();
      this.root.position.set(0, 0, 0);

      // Poner huesos temporalmente en rotación de reposo para recalcular matrices de enlace
      Object.entries(this.bones).forEach(([name, b]) => {
        if (name.startsWith('propSocket')) return;
        b.quaternion.copy(b.userData.restLocalQuat);
        b.scale.set(1, 1, 1);
      });
      this.root.updateMatrixWorld(true);

      // Recorrer jerarquía de padres a hijos usando traverse sobre Root
      const rootBone = this.bones.Root;
      if (rootBone) {
        rootBone.traverse((b) => {
          if (!b.isBone || !jj.bones[b.name]) return;
          const baseP = jj.bones[b.name];
          const targetCharPos = new THREE.Vector3(baseP[0], baseP[1], baseP[2]);

          Object.entries(weights).forEach(([mName, wVal]) => {
            if (wVal <= 0) return;
            const delta = jj.morphs[mName]?.[b.name];
            if (delta) {
              targetCharPos.x += delta[0] * wVal;
              targetCharPos.y += delta[1] * wVal;
              targetCharPos.z += delta[2] * wVal;
            }
          });

          // También sumar morphs correctivos presentes en jj.morphs
          Object.keys(jj.morphs).forEach((mName) => {
            if (!mName.startsWith('corr_')) return;
            const parts = mName.slice(5).split('__');
            const w = (weights[parts[0]] || 0) * (weights[parts[1]] || 0);
            if (w > 0 && jj.morphs[mName][b.name]) {
              const d = jj.morphs[mName][b.name];
              targetCharPos.x += d[0] * w;
              targetCharPos.y += d[1] * w;
              targetCharPos.z += d[2] * w;
            }
          });

          if (b.parent) {
            b.parent.updateMatrixWorld(false);
            const worldTarget = this.root.localToWorld(targetCharPos.clone());
            b.position.copy(b.parent.worldToLocal(worldTarget));
            b.userData.morphedRestPos = b.position.clone();
            b.updateMatrixWorld(false);
          }
        });
      }

      this.root.updateMatrixWorld(true);
      this.skinnedMeshes.forEach((sm) => sm.skeleton?.calculateInverses());

      // Restaurar posición raíz, rotaciones de la pose y escala de cabeza
      this.root.position.copy(savedRootPos);
      Object.entries(savedQuats).forEach(([name, qChar]) => {
        this.setBoneCharQuat(name, qChar);
      });
      if (this.bones.pelvis) {
        this.bones.pelvis.position.copy(this.bones.pelvis.userData.morphedRestPos).add(savedPelvisOffset);
      }
    }

    if (this.bones.head) {
      this.bones.head.scale.setScalar(this.morphs.head / 100);
    }

    this.updateClothingVisibility();
    this.root.updateMatrixWorld(true);
  }

  setHandPose(handKey, poseName) {
    const pose = HAND_POSES[poseName] || HAND_POSES.relaxed;
    if (handKey === 'left') this.handPoseL = poseName;
    else this.handPoseR = poseName;

    const s = handKey === 'right' ? 'r' : 'l';
    ['thumb', 'index', 'middle', 'ring', 'pinky'].forEach((fname) => {
      const degs = pose[fname];
      if (!degs) return;
      [1, 2, 3].forEach((idx) => {
        const bName = `${fname}_0${idx}_${s}`;
        const bone = this.bones[bName];
        if (!bone) return;
        const curlQuat = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0, 0),
          THREE.MathUtils.degToRad(degs[idx - 1])
        );
        bone.quaternion.copy(bone.userData.restLocalQuat).multiply(curlQuat);
      });
    });
  }

  equipProp(handKey, propType) {
    const slot = this.props[handKey];
    slot.type = propType;
    slot.flipped = false;
    slot.tilt = 0;

    if (propType === 'gun') this.setHandPose(handKey, 'pistol');
    else if (propType === 'none') this.setHandPose(handKey, 'relaxed');
    else if (propType === 'book') this.setHandPose(handKey, 'open');
    else this.setHandPose(handKey, 'grip');

    this.refreshHandProp(handKey);
  }

  refreshHandProp(handKey) {
    const s = handKey === 'right' ? 'r' : 'l';
    const socket = this.bones[`propSocket_${s}`];
    if (!socket) return;

    while (socket.children.length > 0) {
      socket.remove(socket.children[0]);
    }

    const slot = this.props[handKey];
    slot.obj = null;
    if (!slot || slot.type === 'none') return;

    const propObj = buildPropObject(slot.type, handKey);
    propObj.scale.setScalar((slot.scale || 100) / 100);

    const flipRad = slot.flipped ? Math.PI : 0;
    const tiltRad = THREE.MathUtils.degToRad(slot.tilt || 0);
    propObj.rotation.z = flipRad + tiltRad;

    socket.add(propObj);
    slot.obj = propObj;
  }

  resetAllJointsToRest() {
    Object.entries(this.bones).forEach(([name, b]) => {
      if (name.startsWith('propSocket')) return;
      b.quaternion.copy(b.userData.restLocalQuat);
    });
    if (this.bones.pelvis) {
      this.bones.pelvis.position.copy(this.bones.pelvis.userData.morphedRestPos);
    }
    this.root.updateMatrixWorld(true);
  }

  applyPosePreset(poseKey) {
    const preset = POSE_LIBRARY[poseKey] || POSE_LIBRARY.contrapposto;
    this.resetAllJointsToRest();

    const hRatio = this.morphs.height / 100;

    // 1) Posición de pelvis (convertida del espacio del personaje al padre Root)
    if (preset.pelvisPos && this.bones.pelvis) {
      const targetLocalRoot = new THREE.Vector3(
        preset.pelvisPos[0],
        preset.pelvisPos[1] * hRatio,
        preset.pelvisPos[2]
      );
      const worldP = this.root.localToWorld(targetLocalRoot);
      this.bones.pelvis.parent.updateMatrixWorld(true);
      this.bones.pelvis.position.copy(this.bones.pelvis.parent.worldToLocal(worldP));
    }

    // 2) Rotaciones de columna, cuello, cabeza y pies
    Object.entries(preset.rot || {}).forEach(([boneName, degs]) => {
      this.setBoneCharEulerDeg(boneName, degs[0], degs[1], degs[2]);
    });
    this.root.updateMatrixWorld(true);

    // 3) Cinemática Inversa (IK) exacta para manos y pies
    if (preset.ik) {
      const toWorld = (arr) => this.root.localToWorld(
        new THREE.Vector3(arr[0], arr[1] * hRatio, arr[2])
      );
      const fwdPoleL = this.root.localToWorld(new THREE.Vector3(0.18, 0.5, 1.2)).sub(this.root.position).normalize();
      const fwdPoleR = this.root.localToWorld(new THREE.Vector3(-0.18, 0.5, 1.2)).sub(this.root.position).normalize();
      const backPoleL = this.root.localToWorld(new THREE.Vector3(0.45, -0.3, -1.0)).sub(this.root.position).normalize();
      const backPoleR = this.root.localToWorld(new THREE.Vector3(-0.45, -0.3, -1.0)).sub(this.root.position).normalize();

      if (preset.ik.footL) {
        const savedFootQ = this.bones.foot_l.getWorldQuaternion(new THREE.Quaternion());
        const pole = preset.ik.poleLegL
          ? toWorld(preset.ik.poleLegL).sub(this.bones.thigh_l.getWorldPosition(new THREE.Vector3())).normalize()
          : fwdPoleL;
        solveTwoBoneIK(this.bones.thigh_l, this.bones.calf_l, this.bones.foot_l, toWorld(preset.ik.footL), pole);
        const parInv = this.bones.foot_l.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        this.bones.foot_l.quaternion.copy(parInv.multiply(savedFootQ));
      }
      if (preset.ik.footR) {
        const savedFootQ = this.bones.foot_r.getWorldQuaternion(new THREE.Quaternion());
        const pole = preset.ik.poleLegR
          ? toWorld(preset.ik.poleLegR).sub(this.bones.thigh_r.getWorldPosition(new THREE.Vector3())).normalize()
          : fwdPoleR;
        solveTwoBoneIK(this.bones.thigh_r, this.bones.calf_r, this.bones.foot_r, toWorld(preset.ik.footR), pole);
        const parInv = this.bones.foot_r.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        this.bones.foot_r.quaternion.copy(parInv.multiply(savedFootQ));
      }
      if (preset.ik.handL) {
        const pole = preset.ik.poleArmL
          ? toWorld(preset.ik.poleArmL).sub(this.bones.upperarm_l.getWorldPosition(new THREE.Vector3())).normalize()
          : backPoleL;
        solveTwoBoneIK(this.bones.upperarm_l, this.bones.lowerarm_l, this.bones.hand_l, toWorld(preset.ik.handL), pole);
      }
      if (preset.ik.handR) {
        const pole = preset.ik.poleArmR
          ? toWorld(preset.ik.poleArmR).sub(this.bones.upperarm_r.getWorldPosition(new THREE.Vector3())).normalize()
          : backPoleR;
        solveTwoBoneIK(this.bones.upperarm_r, this.bones.lowerarm_r, this.bones.hand_r, toWorld(preset.ik.handR), pole);
      }
    }

    if (preset.handL) this.setHandPose('left', preset.handL);
    if (preset.handR) this.setHandPose('right', preset.handR);

    if (poseKey !== 'sit') {
      this.snapToFloor();
    }
    if (preset.liftY && this.bones.pelvis) {
      this.shiftPelvisWorld(new THREE.Vector3(0, preset.liftY, 0));
    }
  }

  shiftPelvisWorld(deltaWorld) {
    const p = this.bones.pelvis;
    if (!p || !p.parent) return;
    p.parent.updateMatrixWorld(true);
    const curWorld = p.getWorldPosition(new THREE.Vector3());
    curWorld.add(deltaWorld);
    p.position.copy(p.parent.worldToLocal(curWorld));
    this.root.updateMatrixWorld(true);
  }

  snapToFloor() {
    this.root.updateMatrixWorld(true);
    // Medir altura mínima real de tobillos y puntas de los pies
    const lowBones = ['foot_l', 'foot_r', 'ball_l', 'ball_r'];
    let minY = Infinity;
    const tmp = new THREE.Vector3();
    lowBones.forEach((bn) => {
      const b = this.bones[bn];
      if (!b) return;
      b.getWorldPosition(tmp);
      const soleOffset = bn.startsWith('ball') ? 0.012 : 0.066;
      minY = Math.min(minY, tmp.y - soleOffset);
    });
    if (Number.isFinite(minY)) {
      this.shiftPelvisWorld(new THREE.Vector3(0, -minY, 0));
    }
  }

  mirrorPose() {
    const pairs = [
      ['clavicle_l', 'clavicle_r'],
      ['upperarm_l', 'upperarm_r'],
      ['lowerarm_l', 'lowerarm_r'],
      ['hand_l', 'hand_r'],
      ['thigh_l', 'thigh_r'],
      ['calf_l', 'calf_r'],
      ['foot_l', 'foot_r'],
      ['ball_l', 'ball_r']
    ];
    const center = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head'];
    const mirrorQ = (q) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);

    center.forEach((bn) => {
      const q = this.getBoneCharQuat(bn);
      this.setBoneCharQuat(bn, mirrorQ(q));
    });

    pairs.forEach(([bL, bR]) => {
      const qL = mirrorQ(this.getBoneCharQuat(bL));
      const qR = mirrorQ(this.getBoneCharQuat(bR));
      this.setBoneCharQuat(bL, qR);
      this.setBoneCharQuat(bR, qL);
    });

    // Espejar desplazamiento X de la pelvis respecto al centro del muñeco
    if (this.bones.pelvis) {
      this.root.updateMatrixWorld(true);
      const pChar = this.root.worldToLocal(this.bones.pelvis.getWorldPosition(new THREE.Vector3()));
      pChar.x = -pChar.x;
      const pWorld = this.root.localToWorld(pChar);
      this.bones.pelvis.position.copy(this.bones.pelvis.parent.worldToLocal(pWorld));
    }

    const tmpH = this.handPoseL;
    this.setHandPose('left', this.handPoseR);
    this.setHandPose('right', tmpH);
    this.root.updateMatrixWorld(true);
  }

  serializeState() {
    const boneQuats = {};
    Object.keys(JOINT_LABELS).forEach((bn) => {
      boneQuats[bn] = this.getBoneCharQuat(bn).toArray();
    });
    const pelvisCharPos = this.bones.pelvis
      ? this.root.worldToLocal(this.bones.pelvis.getWorldPosition(new THREE.Vector3())).toArray()
      : [0, 0.87, 0];

    return {
      gender: this.gender,
      morphs: { ...this.morphs },
      pelvisCharPos,
      rootPos: this.root.position.toArray(),
      boneQuats,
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
    if (data.gender && data.morphs) {
      const morphChanged = this.gender !== data.gender || JSON.stringify(this.morphs) !== JSON.stringify(data.morphs);
      this.gender = data.gender;
      this.morphs = { ...data.morphs };
      if (morphChanged) this.applyMorphTargetsAndJoints();
    }
    if (data.rootPos) this.root.position.fromArray(data.rootPos);
    this.root.updateMatrixWorld(true);

    if (data.pelvisCharPos && this.bones.pelvis) {
      const wP = this.root.localToWorld(new THREE.Vector3().fromArray(data.pelvisCharPos));
      this.bones.pelvis.parent.updateMatrixWorld(true);
      this.bones.pelvis.position.copy(this.bones.pelvis.parent.worldToLocal(wP));
    }

    Object.entries(data.boneQuats || {}).forEach(([bn, arr]) => {
      this.setBoneCharQuat(bn, new THREE.Quaternion().fromArray(arr));
    });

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
    this.root.updateMatrixWorld(true);
  }
}

/* ==========================================================================
   ESCENA 3D, ILUMINACIÓN Y PUNTOS DE CONTROL DIRECTO (ESTILO MAGIC POSER)
   ========================================================================== */
const canvas = document.getElementById('poserCanvas');
const canvasPanel = document.getElementById('canvasPanel');
const jointDotsLayer = document.getElementById('jointDotsLayer');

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
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 60);
camera.position.set(1.42, 1.34, 2.95);

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.08;
orbit.target.set(0, 0.94, 0);
orbit.minDistance = 0.55;
orbit.maxDistance = 12;
orbit.maxPolarAngle = Math.PI * 0.93;

// Piso y Grilla de Perspectiva (soporta Modo Estudio Claro tipo Magic Poser y Modo Oscuro Rooster)
const floorGroup = new THREE.Group();
scene.add(floorGroup);

const floorMat = new THREE.MeshStandardMaterial({ color: 0xdbe1eb, roughness: 0.9, metalness: 0.01 });
const shadowFloor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), floorMat);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.receiveShadow = true;
floorGroup.add(shadowFloor);

let gridHelper = new THREE.GridHelper(12, 36, 0x8a96ab, 0xb6c0d1);
gridHelper.position.y = 0.002;
floorGroup.add(gridHelper);

let isLightStudioBg = true;
function applyStudioBackgroundTheme(lightMode) {
  isLightStudioBg = lightMode;
  floorGroup.remove(gridHelper);
  if (lightMode) {
    scene.background = new THREE.Color(0xc7d6eb);
    scene.fog = new THREE.Fog(0xc7d6eb, 6.5, 17);
    floorMat.color.setHex(0xe3e7ef);
    gridHelper = new THREE.GridHelper(12, 36, 0x8793a8, 0xb7c0cf);
  } else {
    scene.background = new THREE.Color(0x111520);
    scene.fog = new THREE.Fog(0x111520, 7, 19);
    floorMat.color.setHex(0x151a28);
    gridHelper = new THREE.GridHelper(12, 36, 0x3b4764, 0x22293b);
  }
  gridHelper.position.y = 0.002;
  floorGroup.add(gridHelper);

  const btn = document.getElementById('btnToggleStudioBg');
  btn.textContent = lightMode ? '🌙 Fondo Oscuro' : '☀️ Fondo Claro';
}
applyStudioBackgroundTheme(true);

// Luces de Estudio
const hemiLight = new THREE.HemisphereLight(0xf1f5ff, 0x5c677d, 0.72);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.1);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 15;
const dCam = 2.6;
keyLight.shadow.camera.left = -dCam;
keyLight.shadow.camera.right = dCam;
keyLight.shadow.camera.top = dCam;
keyLight.shadow.camera.bottom = -dCam;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
rimLight.position.set(-2.4, 2.3, -2.8);
scene.add(rimLight);

const lightState = { azimuth: 42, elevation: 52, intensity: 100, ambient: 65, rim: true };
function updateStudioLights() {
  const az = THREE.MathUtils.degToRad(lightState.azimuth);
  const el = THREE.MathUtils.degToRad(lightState.elevation);
  const r = 4.8;
  keyLight.position.set(
    r * Math.cos(el) * Math.sin(az),
    Math.max(0.2, r * Math.sin(el)),
    r * Math.cos(el) * Math.cos(az)
  );
  keyLight.intensity = (lightState.intensity / 100) * 2.1;
  hemiLight.intensity = (lightState.ambient / 100) * 1.1;
  rimLight.visible = lightState.rim;
}
updateStudioLights();

/* ==========================================================================
   ESTADO DE PERSONAJES, PUNTOS ● INTERACTIVOS Y ARRASTRE DIRECTO
   ========================================================================== */
let loadedAssets = null;
const characters = [];
let activeCharIdx = 0;
let activeJointKey = 'hand_r';
let activeControlId = 'dot_hand_r';
let dotsVisible = true;
let anatomicalLimitsEnabled = true;
let flashlightEnabled = true;
let flashlightPower = 100;

const rotationDialEl = document.getElementById('rotationDial');
const rotationDialKnob = document.getElementById('rotationDialKnob');
let dialAngleRad = 0;
let dialDragSession = null;

const sceneProps = { bench: null, sphere: null };
const dotElements = []; // { el, charIdx, spec, scenePropKey }

// Estado de arrastre directo en pantalla
let dragSession = null;

const undoStack = [];
const redoStack = [];

function captureSnapshot() {
  return characters.map((c) => c.serializeState());
}

function pushUndoSnapshot() {
  if (characters.length === 0) return;
  undoStack.push(captureSnapshot());
  if (undoStack.length > 35) undoStack.shift();
  redoStack.length = 0;
}

function restoreSnapshot(snap) {
  if (!snap) return;
  snap.forEach((st, idx) => {
    if (characters[idx]) characters[idx].applySerializedState(st);
  });
  updateFlashlightsInScene();
  selectJoint(activeCharIdx, activeJointKey);
  syncSidebarToActiveCharacter();
}

function undoAction() {
  if (undoStack.length === 0) return;
  redoStack.push(captureSnapshot());
  restoreSnapshot(undoStack.pop());
  showToast('↶ Deshacer');
}

function redoAction() {
  if (redoStack.length === 0) return;
  undoStack.push(captureSnapshot());
  restoreSnapshot(redoStack.pop());
  showToast('↷ Rehacer');
}

/**
 * Reconstruye los círculos ● (mover) y triángulos ▲ (rotar) estilo Magic Poser
 */
function rebuildControlDots() {
  dotElements.forEach((d) => d.el.remove());
  dotElements.length = 0;

  characters.forEach((char, cIdx) => {
    CONTROL_DOT_SPECS.forEach((spec) => {
      const btn = document.createElement('div');
      if (spec.shape === 'triangle') {
        btn.className = 'joint-tri';
        btn.innerHTML = '<svg viewBox="0 0 18 18"><polygon points="9,2 16,15 2,15"/></svg>';
      } else {
        btn.className = `joint-dot${spec.isHip ? ' dot-hip' : ''}`;
      }
      btn.title = spec.label || JOINT_LABELS[spec.bone] || spec.bone;

      btn.addEventListener('pointerdown', (e) => startDotDrag(e, { type: 'char', charIdx: cIdx, spec, el: btn }));
      jointDotsLayer.appendChild(btn);
      dotElements.push({ type: 'char', charIdx: cIdx, spec, el: btn });
    });
  });

  ['bench', 'sphere'].forEach((pk) => {
    if (!sceneProps[pk]) return;
    const btn = document.createElement('div');
    btn.className = 'joint-dot dot-hip';
    btn.title = pk === 'bench' ? 'Arrastrar Banco / Cubo' : 'Arrastrar Esfera';
    btn.addEventListener('pointerdown', (e) => startDotDrag(e, { type: 'prop', propKey: pk, el: btn }));
    jointDotsLayer.appendChild(btn);
    dotElements.push({ type: 'prop', propKey: pk, el: btn });
  });

  refreshDotSelectionClasses();
}

function getActiveTriangleDotEntry() {
  return dotElements.find(
    (d) => d.type === 'char' &&
      d.charIdx === activeCharIdx &&
      d.spec.id === activeControlId &&
      d.spec.shape === 'triangle'
  ) || null;
}

function refreshDotSelectionClasses() {
  dotElements.forEach((d) => {
    if (d.type === 'char') {
      const isSel = d.charIdx === activeCharIdx && d.spec.id === activeControlId;
      d.el.classList.toggle('selected', isSel);
    }
  });
}

function updateKnobVisualOnDial() {
  const r = 42;
  const kx = 44 + Math.cos(dialAngleRad) * r;
  const ky = 44 + Math.sin(dialAngleRad) * r;
  rotationDialKnob.style.left = `${kx}px`;
  rotationDialKnob.style.top = `${ky}px`;
}
updateKnobVisualOnDial();

// Arrastre circular sobre el aro ↻ cuando un Triángulo ▲ está seleccionado
function startDialSpin(e) {
  const triEntry = getActiveTriangleDotEntry();
  if (!triEntry) return;
  e.preventDefault();
  e.stopPropagation();

  pushUndoSnapshot();
  orbit.enabled = false;
  rotationDialKnob.classList.add('dragging');

  const rect = rotationDialEl.getBoundingClientRect();
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
  dialAngleRad = startAngle;
  updateKnobVisualOnDial();

  const camForward = new THREE.Vector3();
  camera.getWorldDirection(camForward);

  dialDragSession = {
    pointerId: e.pointerId,
    cx,
    cy,
    lastAngle: startAngle,
    charIdx: triEntry.charIdx,
    spec: triEntry.spec,
    camForward
  };
}

rotationDialKnob.addEventListener('pointerdown', startDialSpin);
rotationDialEl.querySelector('.rotation-dial-track').addEventListener('pointerdown', startDialSpin);

window.addEventListener('pointermove', (e) => {
  if (!dialDragSession || e.pointerId !== dialDragSession.pointerId) return;
  const char = characters[dialDragSession.charIdx];
  if (!char) return;

  const curAngle = Math.atan2(e.clientY - dialDragSession.cy, e.clientX - dialDragSession.cx);
  let delta = curAngle - dialDragSession.lastAngle;
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  dialDragSession.lastAngle = curAngle;
  dialAngleRad = curAngle;
  updateKnobVisualOnDial();

  const { mode, bone } = dialDragSession.spec;
  const targetBone = char.bones[bone];
  if (!targetBone) return;

  if (mode === 'rot_limb' || mode === 'rot_forearm') {
    // Girar el brazo, antebrazo o muslo sobre su propio eje longitudinal (+Y local)
    const qTwist = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), delta * 1.15);
    targetBone.quaternion.multiply(qTwist);
    targetBone.updateMatrixWorld(true);
  } else {
    // En cabeza, cuello o pecho: inclinar lateralmente en el plano de la cámara
    const qRoll = new THREE.Quaternion().setFromAxisAngle(dialDragSession.camForward, -delta * 0.85);
    targetBone.parent.updateMatrixWorld(true);
    const qPar = targetBone.parent.getWorldQuaternion(new THREE.Quaternion());
    const qCurW = targetBone.getWorldQuaternion(new THREE.Quaternion());
    targetBone.quaternion.copy(qPar.invert().multiply(qRoll).multiply(qCurW));
    targetBone.updateMatrixWorld(true);
  }

  char.applyAnatomicalLimits(anatomicalLimitsEnabled);
  syncJointSlidersFromCurrent();
});

function endDialSpin(e) {
  if (!dialDragSession || (e && e.pointerId !== dialDragSession.pointerId)) return;
  rotationDialKnob.classList.remove('dragging');
  dialDragSession = null;
  orbit.enabled = true;
}
window.addEventListener('pointerup', endDialSpin);
window.addEventListener('pointercancel', endDialSpin);

function worldPointFromScreen(clientX, clientY, planeOrigin, planeNormal) {
  const rect = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, camera);
  const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(planeNormal, planeOrigin);
  const hit = new THREE.Vector3();
  return raycaster.ray.intersectPlane(plane, hit) ? hit : planeOrigin.clone();
}

function startDotDrag(e, dotInfo) {
  e.preventDefault();
  e.stopPropagation();

  pushUndoSnapshot();
  orbit.enabled = false;
  dotInfo.el.classList.add('dragging');
  dotInfo.el.setPointerCapture(e.pointerId);

  const camForward = new THREE.Vector3();
  camera.getWorldDirection(camForward);
  const camRight = new THREE.Vector3().crossVectors(camForward, camera.up).normalize();
  const camUp = new THREE.Vector3().crossVectors(camRight, camForward).normalize();

  if (dotInfo.type === 'prop') {
    const mesh = sceneProps[dotInfo.propKey];
    const startWorld = mesh.position.clone();
    const clickWorld = worldPointFromScreen(e.clientX, e.clientY, startWorld, camForward);
    dragSession = {
      ...dotInfo,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      camForward,
      camRight,
      camUp,
      anchorWorld: startWorld,
      grabOffset: startWorld.clone().sub(clickWorld),
      depthOffset: 0
    };
    document.getElementById('selectedJointBadge').textContent = mesh.userData.propLabel || 'Objeto';
    return;
  }

  const char = characters[dotInfo.charIdx];
  selectJoint(dotInfo.charIdx, dotInfo.spec.bone, dotInfo.spec.id, dotInfo.spec.label);
  syncSidebarToActiveCharacter();

  char.root.updateMatrixWorld(true);
  const bone = char.bones[dotInfo.spec.bone];
  const boneStartWorld = bone.getWorldPosition(new THREE.Vector3());
  const clickWorld = worldPointFromScreen(e.clientX, e.clientY, boneStartWorld, camForward);

  const savedFootWorldQ = (dotInfo.spec.mode === 'foot_ik')
    ? bone.getWorldQuaternion(new THREE.Quaternion())
    : null;

  dragSession = {
    ...dotInfo,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    lastX: e.clientX,
    lastY: e.clientY,
    camForward,
    camRight,
    camUp,
    anchorWorld: boneStartWorld.clone(),
    currentTargetWorld: boneStartWorld.clone(),
    grabOffset: boneStartWorld.clone().sub(clickWorld),
    depthOffset: 0,
    savedFootWorldQ
  };
}

window.addEventListener('pointermove', (e) => {
  if (!dragSession || e.pointerId !== dragSession.pointerId) return;

  const dx = e.clientX - dragSession.lastX;
  const dy = e.clientY - dragSession.lastY;
  dragSession.lastX = e.clientX;
  dragSession.lastY = e.clientY;

  if (dragSession.type === 'prop') {
    const mesh = sceneProps[dragSession.propKey];
    if (!mesh) return;
    if (e.shiftKey) {
      dragSession.depthOffset += -dy * 0.006;
    }
    const planeOrigin = dragSession.anchorWorld.clone().addScaledVector(dragSession.camForward, dragSession.depthOffset);
    const p = worldPointFromScreen(e.clientX, e.clientY, planeOrigin, dragSession.camForward).add(dragSession.grabOffset);
    p.y = Math.max(mesh.userData.minY || 0.22, p.y);
    mesh.position.copy(p);
    return;
  }

  const char = characters[dragSession.charIdx];
  if (!char) return;
  const { mode, side, bone: specBone } = dragSession.spec;

  if (e.shiftKey && (mode === 'hand_ik' || mode === 'foot_ik' || mode === 'pelvis' || mode === 'elbow' || mode === 'knee')) {
    dragSession.depthOffset += -dy * 0.0065;
  }

  const planeOrigin = dragSession.anchorWorld.clone().addScaledVector(dragSession.camForward, dragSession.depthOffset);
  const targetWorld = worldPointFromScreen(e.clientX, e.clientY, planeOrigin, dragSession.camForward).add(dragSession.grabOffset);

  if (mode === 'hand_ik') {
    const s = side;
    const signX = s === 'l' ? 1 : -1;
    const fallbackPole = char.root.localToWorld(new THREE.Vector3(signX * 0.45, -0.35, -1.0))
      .sub(char.root.position).normalize();
    solveTwoBoneIK(
      char.bones[`upperarm_${s}`],
      char.bones[`lowerarm_${s}`],
      char.bones[`hand_${s}`],
      targetWorld,
      fallbackPole
    );
  } else if (mode === 'foot_ik') {
    const s = side;
    const signX = s === 'l' ? 1 : -1;
    const fallbackPole = char.root.localToWorld(new THREE.Vector3(signX * 0.16, 0.4, 1.2))
      .sub(char.root.position).normalize();
    solveTwoBoneIK(
      char.bones[`thigh_${s}`],
      char.bones[`calf_${s}`],
      char.bones[`foot_${s}`],
      targetWorld,
      fallbackPole
    );
    if (dragSession.savedFootWorldQ) {
      const footB = char.bones[`foot_${s}`];
      const parInv = footB.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
      footB.quaternion.copy(parInv.multiply(dragSession.savedFootWorldQ));
      footB.updateMatrixWorld(true);
    }
  } else if (mode === 'elbow') {
    const s = side;
    aimBoneAtWorldPoint(char.bones[`upperarm_${s}`], char.bones[`lowerarm_${s}`], targetWorld);
  } else if (mode === 'knee') {
    const s = side;
    aimBoneAtWorldPoint(char.bones[`thigh_${s}`], char.bones[`calf_${s}`], targetWorld);
  } else if (mode === 'shoulder_shrug') {
    // Encoger / adelantar el hombro con suavidad y tope anatómico estricto (NUNCA hunde el brazo!)
    const s = side;
    const signZ = s === 'l' ? 1 : -1;
    const [curRx, curRy, curRz] = char.getBoneCharEulerDeg(`clavicle_${s}`);
    const nextRz = curRz + (-dy * 0.22) * signZ;
    const nextRy = curRy + (-dx * 0.20) * signZ;
    char.setBoneCharEulerDeg(`clavicle_${s}`, curRx, nextRy, nextRz);
  } else if (mode === 'rot_limb') {
    // Triángulo ▲ de Brazo o Muslo: rotar el miembro alrededor del hombro/cadera en espacio de cámara
    const limbBone = char.bones[specBone];
    if (limbBone) {
      const qH = new THREE.Quaternion().setFromAxisAngle(dragSession.camUp, dx * 0.009);
      const qV = new THREE.Quaternion().setFromAxisAngle(dragSession.camRight, dy * 0.009);
      const qDeltaW = qH.multiply(qV);
      limbBone.parent.updateMatrixWorld(true);
      const qPar = limbBone.parent.getWorldQuaternion(new THREE.Quaternion());
      const qCurW = limbBone.getWorldQuaternion(new THREE.Quaternion());
      limbBone.quaternion.copy(qPar.invert().multiply(qDeltaW).multiply(qCurW));
      limbBone.updateMatrixWorld(true);
    }
  } else if (mode === 'rot_forearm') {
    // Triángulo ▲ de Antebrazo: arrastrar horizontal gira palma/objeto (+Y); vertical flexiona codo (+X)
    const fBone = char.bones[specBone];
    if (fBone) {
      const qTwist = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.014);
      const qFlex = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -dy * 0.010);
      fBone.quaternion.multiply(qFlex).multiply(qTwist);
      fBone.updateMatrixWorld(true);
    }
  } else if (mode === 'pelvis') {
    const p = char.bones.pelvis;
    p.parent.updateMatrixWorld(true);
    p.position.copy(p.parent.worldToLocal(targetWorld));
    char.root.updateMatrixWorld(true);
  } else if (mode === 'rot_head' || mode === 'rot_neck') {
    const yawWorld = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.0085);
    const pitchWorld = new THREE.Quaternion().setFromAxisAngle(dragSession.camRight, dy * 0.0085);
    const qDeltaWorld = yawWorld.multiply(pitchWorld);

    const applyWorldRotFraction = (bone, frac) => {
      const qFrac = new THREE.Quaternion().slerpQuaternions(new THREE.Quaternion(), qDeltaWorld, frac);
      bone.parent.updateMatrixWorld(true);
      const qPar = bone.parent.getWorldQuaternion(new THREE.Quaternion());
      const qCurW = bone.getWorldQuaternion(new THREE.Quaternion());
      bone.quaternion.copy(qPar.invert().multiply(qFrac).multiply(qCurW));
      bone.updateMatrixWorld(true);
    };
    if (mode === 'rot_neck') {
      applyWorldRotFraction(char.bones.neck_01, 0.75);
      applyWorldRotFraction(char.bones.head, 0.30);
    } else {
      applyWorldRotFraction(char.bones.neck_01, 0.30);
      applyWorldRotFraction(char.bones.head, 0.75);
    }
  } else if (mode === 'rot_chest') {
    const bendSide = new THREE.Quaternion().setFromAxisAngle(dragSession.camForward, -dx * 0.0045);
    const twistY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.0045);
    const bendFwd = new THREE.Quaternion().setFromAxisAngle(dragSession.camRight, dy * 0.006);
    const qSpineDelta = twistY.multiply(bendSide).multiply(bendFwd);

    ['spine_01', 'spine_02', 'spine_03'].forEach((bn) => {
      const bone = char.bones[bn];
      if (!bone) return;
      const qFrac = new THREE.Quaternion().slerpQuaternions(new THREE.Quaternion(), qSpineDelta, 0.36);
      bone.parent.updateMatrixWorld(true);
      const qPar = bone.parent.getWorldQuaternion(new THREE.Quaternion());
      const qCurW = bone.getWorldQuaternion(new THREE.Quaternion());
      bone.quaternion.copy(qPar.invert().multiply(qFrac).multiply(qCurW));
      bone.updateMatrixWorld(true);
    });
  }

  // Aplicar freno anatómico humano después de cada movimiento
  char.applyAnatomicalLimits(anatomicalLimitsEnabled);
  syncJointSlidersFromCurrent();
});

function endDotDrag(e) {
  if (!dragSession || (e && e.pointerId !== dragSession.pointerId)) return;
  dragSession.el.classList.remove('dragging');
  dragSession = null;
  orbit.enabled = true;
}

window.addEventListener('pointerup', endDotDrag);
window.addEventListener('pointercancel', endDotDrag);

/**
 * Proyecta los círculos ●, triángulos ▲ y el aro de rotación ↻ a pantalla en cada frame
 */
const tmpProj = new THREE.Vector3();
const tmpEndProj = new THREE.Vector3();
function updateControlDotsScreenPositions() {
  if (!dotsVisible) {
    jointDotsLayer.style.display = 'none';
    return;
  }
  jointDotsLayer.style.display = 'block';

  const w = canvasPanel.clientWidth;
  const h = canvasPanel.clientHeight;
  if (w === 0 || h === 0) return;

  let activeDialPos = null;

  dotElements.forEach((d) => {
    if (d.type === 'prop') {
      const mesh = sceneProps[d.propKey];
      if (!mesh) {
        d.el.style.display = 'none';
        return;
      }
      tmpProj.copy(mesh.position);
      tmpProj.y += 0.16;
    } else {
      const char = characters[d.charIdx];
      const posBoneName = d.spec.anchorBone || d.spec.bone;
      const bone = char?.bones[posBoneName];
      if (!bone) {
        d.el.style.display = 'none';
        return;
      }
      bone.getWorldPosition(tmpProj);

      // Si es un triángulo intermedio (mitad del brazo, antebrazo o muslo), interpolar entre inicio y fin del segmento
      let screenRotDeg = 0;
      if (d.spec.midTargetBone && char.bones[d.spec.midTargetBone]) {
        char.bones[d.spec.midTargetBone].getWorldPosition(tmpEndProj);
        const pStartScreen = tmpProj.clone().project(camera);
        const pEndScreen = tmpEndProj.clone().project(camera);
        const dxS = (pEndScreen.x - pStartScreen.x) * w;
        const dyS = -(pEndScreen.y - pStartScreen.y) * h;
        screenRotDeg = THREE.MathUtils.radToDeg(Math.atan2(dyS, dxS)) + 90;

        tmpProj.lerp(tmpEndProj, d.spec.lerp || 0.5);
      }

      if (d.spec.offset) {
        const off = new THREE.Vector3(d.spec.offset[0], d.spec.offset[1], d.spec.offset[2]);
        off.applyQuaternion(char.root.quaternion);
        tmpProj.add(off);
      }

      const svgEl = d.spec.shape === 'triangle' ? d.el.querySelector('svg') : null;
      if (svgEl) {
        svgEl.style.transform = `rotate(${Math.round(screenRotDeg)}deg)`;
      }
    }

    tmpProj.project(camera);
    if (tmpProj.z > 1) {
      d.el.style.display = 'none';
      return;
    }
    d.el.style.display = 'flex';
    const sx = (tmpProj.x * 0.5 + 0.5) * w;
    const sy = (-tmpProj.y * 0.5 + 0.5) * h;
    d.el.style.left = `${sx}px`;
    d.el.style.top = `${sy}px`;

    if (
      d.type === 'char' &&
      d.charIdx === activeCharIdx &&
      d.spec.id === activeControlId &&
      d.spec.shape === 'triangle'
    ) {
      activeDialPos = { sx, sy };
    }
  });

  if (activeDialPos) {
    rotationDialEl.style.display = 'block';
    rotationDialEl.style.left = `${activeDialPos.sx}px`;
    rotationDialEl.style.top = `${activeDialPos.sy}px`;
  } else {
    rotationDialEl.style.display = 'none';
  }
}

// También permitir seleccionar haciendo clic directo sobre la piel del personaje
const clickRaycaster = new THREE.Raycaster();
const downPt = new THREE.Vector2();
canvas.addEventListener('pointerdown', (e) => downPt.set(e.clientX, e.clientY));
canvas.addEventListener('pointerup', (e) => {
  if (dragSession || dialDragSession) return;
  if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 5) return;

  const rect = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((e.clientX - rect.left) / rect.width) * 2 - 1,
    -((e.clientY - rect.top) / rect.height) * 2 + 1
  );
  clickRaycaster.setFromCamera(ndc, camera);

  const meshes = [];
  characters.forEach((c) => c.skinnedMeshes.forEach((m) => {
    if (m.visible) meshes.push({ mesh: m, char: c });
  }));

  const hits = clickRaycaster.intersectObjects(meshes.map((x) => x.mesh), false);
  if (hits.length > 0) {
    const hitPt = hits[0].point;
    const owner = meshes.find((x) => x.mesh === hits[0].object)?.char;
    if (owner) {
      let bestSpec = CONTROL_DOT_SPECS[0];
      let bestDist = Infinity;
      const bp = new THREE.Vector3();
      const ep = new THREE.Vector3();
      CONTROL_DOT_SPECS.forEach((sp) => {
        const b = owner.bones[sp.anchorBone || sp.bone];
        if (!b) return;
        b.getWorldPosition(bp);
        if (sp.midTargetBone && owner.bones[sp.midTargetBone]) {
          owner.bones[sp.midTargetBone].getWorldPosition(ep);
          bp.lerp(ep, sp.lerp || 0.5);
        }
        const dist = bp.distanceTo(hitPt);
        if (dist < bestDist) {
          bestDist = dist;
          bestSpec = sp;
        }
      });
      const cIdx = characters.indexOf(owner);
      selectJoint(cIdx >= 0 ? cIdx : 0, bestSpec.bone, bestSpec.id, bestSpec.label);
      syncSidebarToActiveCharacter();
    }
  }
});

/* ==========================================================================
   SINCRONIZACIÓN CON EL PANEL LATERAL Y OBJETOS
   ========================================================================== */
function selectJoint(charIdx, boneKey, controlId = null, customLabel = null) {
  if (characters.length === 0) return;
  activeCharIdx = Math.min(charIdx, characters.length - 1);
  activeJointKey = boneKey;

  if (controlId) {
    activeControlId = controlId;
  } else {
    const matching = CONTROL_DOT_SPECS.find((sp) => sp.bone === boneKey);
    activeControlId = matching ? matching.id : null;
  }

  const labelText = customLabel || JOINT_LABELS[activeJointKey] || activeJointKey;
  document.getElementById('selectedJointBadge').textContent =
    `${characters.length > 1 ? `[M${activeCharIdx + 1}] ` : ''}${labelText}`;

  document.querySelectorAll('#jointQuickSelector .j-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.joint === activeJointKey);
  });

  document.getElementById('btnSelectChar0').classList.toggle('active', activeCharIdx === 0);
  document.getElementById('btnSelectChar1').classList.toggle('active', activeCharIdx === 1);

  refreshDotSelectionClasses();
  syncJointSlidersFromCurrent();
}

function syncJointSlidersFromCurrent() {
  const c = characters[activeCharIdx];
  if (!c) return;
  const [rx, ry, rz] = c.getBoneCharEulerDeg(activeJointKey);
  document.getElementById('sliderRotX').value = rx;
  document.getElementById('sliderRotY').value = ry;
  document.getElementById('sliderRotZ').value = rz;
  document.getElementById('valRotX').textContent = `${rx}°`;
  document.getElementById('valRotY').textContent = `${ry}°`;
  document.getElementById('valRotZ').textContent = `${rz}°`;
}

function syncSidebarToActiveCharacter() {
  const c = characters[activeCharIdx];
  if (!c) return;

  document.querySelectorAll('.gender-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.gender === c.gender);
  });

  const mMap = [
    ['Height', c.morphs.height],
    ['Muscle', c.morphs.muscle],
    ['Weight', c.morphs.weight],
    ['Age', c.morphs.age],
    ['Head', c.morphs.head]
  ];
  mMap.forEach(([k, val]) => {
    document.getElementById(`sliderMorph${k}`).value = val;
    document.getElementById(`valMorph${k}`).textContent = `${val}%`;
  });

  document.getElementById('chkShowClothing').checked = c.showClothing;
  document.getElementById('selectHandRight').value = c.handPoseR;
  document.getElementById('selectHandLeft').value = c.handPoseL;

  document.querySelectorAll('#rightPropGrid .prop-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.prop === c.props.right.type);
  });
  document.querySelectorAll('#leftPropGrid .prop-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.prop === c.props.left.type);
  });

  document.getElementById('rightPropControls').style.display = c.props.right.type !== 'none' ? 'block' : 'none';
  document.getElementById('leftPropControls').style.display = c.props.left.type !== 'none' ? 'block' : 'none';

  document.getElementById('sliderRightPropScale').value = c.props.right.scale;
  document.getElementById('sliderRightPropTilt').value = c.props.right.tilt;
  document.getElementById('valRightPropTilt').textContent = `${c.props.right.tilt}°`;

  document.getElementById('sliderLeftPropScale').value = c.props.left.scale;
  document.getElementById('sliderLeftPropTilt').value = c.props.left.tilt;
  document.getElementById('valLeftPropTilt').textContent = `${c.props.left.tilt}°`;

  syncJointSlidersFromCurrent();
}

function updateFlashlightsInScene() {
  characters.forEach((c) => {
    ['right', 'left'].forEach((hk) => {
      const obj = c.props[hk]?.obj;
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
        cone.material.opacity = Math.min(0.24, 0.12 * (flashlightPower / 100));
      }
      if (lensMat) {
        lensMat.emissiveIntensity = flashlightEnabled ? 2.2 * (flashlightPower / 100) : 0.1;
      }
    });
  });
}

// Objetos de Apoyo en Escena
function toggleBenchProp() {
  const btn = document.getElementById('btnToggleBench');
  if (sceneProps.bench) {
    scene.remove(sceneProps.bench);
    sceneProps.bench = null;
    btn.classList.remove('active');
    rebuildControlDots();
    return;
  }
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.46, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x475268, roughness: 0.72 })
  );
  bench.position.set(0, 0.23, -0.08);
  bench.castShadow = true;
  bench.receiveShadow = true;
  bench.userData.minY = 0.23;
  bench.userData.propLabel = 'Banco / Cubo de Escena';
  scene.add(bench);
  sceneProps.bench = bench;
  btn.classList.add('active');
  rebuildControlDots();
}

function toggleSphereProp() {
  const btn = document.getElementById('btnToggleSphere');
  if (sceneProps.sphere) {
    scene.remove(sceneProps.sphere);
    sceneProps.sphere = null;
    btn.classList.remove('active');
    rebuildControlDots();
    return;
  }
  const sph = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 28, 22),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45 })
  );
  sph.position.set(0.55, 0.22, 0.25);
  sph.castShadow = true;
  sph.receiveShadow = true;
  sph.userData.minY = 0.22;
  sph.userData.propLabel = 'Esfera de Volumen';
  scene.add(sph);
  sceneProps.sphere = sph;
  btn.classList.add('active');
  rebuildControlDots();
}

// Toast
let toastTimer = null;
function showToast(msg) {
  const pill = document.getElementById('toastPill');
  pill.textContent = msg;
  pill.style.display = 'block';
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { pill.style.display = 'none'; }, 1900);
}

/* ==========================================================================
   EVENTOS DE INTERFAZ
   ========================================================================== */
document.querySelectorAll('.stab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.stab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

document.querySelectorAll('.gender-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const c = characters[activeCharIdx];
    if (!c || c.gender === btn.dataset.gender) return;
    pushUndoSnapshot();
    c.gender = btn.dataset.gender;
    c.applyMorphTargetsAndJoints();
    syncSidebarToActiveCharacter();
    showToast(c.gender === 'female' ? '♀ Figura Mujer activada' : '♂ Figura Hombre activada');
  });
});

document.getElementById('btnToggleSecondChar').addEventListener('click', () => {
  if (!loadedAssets) return;
  const btn = document.getElementById('btnToggleSecondChar');
  const tab1 = document.getElementById('btnSelectChar1');
  if (characters.length === 1) {
    const g2 = characters[0].gender === 'male' ? 'female' : 'male';
    const c2 = new OrganicHumanCharacter(1, loadedAssets, g2);
    c2.setMaterialPreset(characters[0].materialPreset);
    characters[0].root.position.x = -0.38;
    c2.root.position.x = 0.38;
    scene.add(c2.root);
    characters.push(c2);
    tab1.style.display = 'inline-block';
    btn.textContent = '✕ Quitar 2°';
    btn.classList.add('remove-mode');
    rebuildControlDots();
    selectJoint(1, 'hand_r');
    syncSidebarToActiveCharacter();
    showToast('👥 2° Muñeco agregado');
  } else {
    const removed = characters.pop();
    scene.remove(removed.root);
    characters[0].root.position.x = 0;
    tab1.style.display = 'none';
    btn.textContent = '+ 2° Muñeco';
    btn.classList.remove('remove-mode');
    rebuildControlDots();
    selectJoint(0, 'hand_r');
    syncSidebarToActiveCharacter();
  }
});

document.getElementById('btnSelectChar0').addEventListener('click', () => {
  selectJoint(0, activeJointKey);
  syncSidebarToActiveCharacter();
});
document.getElementById('btnSelectChar1').addEventListener('click', () => {
  if (characters[1]) {
    selectJoint(1, activeJointKey);
    syncSidebarToActiveCharacter();
  }
});

// Biblioteca de Poses
document.querySelectorAll('#posePresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const c = characters[activeCharIdx];
    if (!c) return;
    document.querySelectorAll('#posePresetGrid .pose-chip').forEach((el) => el.classList.remove('active'));
    chip.classList.add('active');
    pushUndoSnapshot();

    const pk = chip.dataset.pose;
    if (pk === 'sit' && !sceneProps.bench) toggleBenchProp();
    c.applyPosePreset(pk);

    if (pk === 'sword_guard' && c.props.right.type === 'none') c.equipProp('right', 'sword');
    else if (pk === 'aim_gun' && c.props.right.type === 'none') c.equipProp('right', 'gun');
    else if (pk === 'flashlight_explore' && c.props.right.type === 'none') c.equipProp('right', 'flashlight');

    updateFlashlightsInScene();
    syncSidebarToActiveCharacter();
  });
});

function resetActiveCharacterToNeutralStand() {
  const c = characters[activeCharIdx];
  if (!c) return;
  pushUndoSnapshot();
  c.applyPosePreset('neutral_stand');
  document.querySelectorAll('#posePresetGrid .pose-chip').forEach((el) => {
    el.classList.toggle('active', el.dataset.pose === 'neutral_stand');
  });
  syncSidebarToActiveCharacter();
  showToast('↺ Figura restablecida (parada neutra sin pose)');
}

document.getElementById('btnResetPose').addEventListener('click', resetActiveCharacterToNeutralStand);
document.getElementById('btnResetFigureFloating').addEventListener('click', resetActiveCharacterToNeutralStand);

// Poses Guardadas Personalizadas
const SAVED_POSES_KEY = 'rooster_poser3d_saved_poses_v2';
function loadSavedPoses() {
  try { return JSON.parse(localStorage.getItem(SAVED_POSES_KEY) || '[]'); } catch { return []; }
}
function renderSavedPoses() {
  const listEl = document.getElementById('savedPosesList');
  const saved = loadSavedPoses();
  listEl.innerHTML = '';
  if (saved.length === 0) {
    const sp = document.createElement('span');
    sp.style.fontSize = '10.5px';
    sp.style.color = '#64748b';
    sp.textContent = 'Todavía no guardaste poses propias.';
    listEl.appendChild(sp);
    return;
  }
  saved.forEach((item, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'saved-pose-item';
    const bLoad = document.createElement('button');
    bLoad.type = 'button';
    bLoad.className = 'saved-pose-load';
    bLoad.textContent = item.name;
    bLoad.addEventListener('click', () => {
      if (!characters[activeCharIdx]) return;
      pushUndoSnapshot();
      characters[activeCharIdx].applySerializedState(item.state);
      updateFlashlightsInScene();
      syncSidebarToActiveCharacter();
      showToast(`Pose "${item.name}" cargada`);
    });
    const bDel = document.createElement('button');
    bDel.type = 'button';
    bDel.className = 'saved-pose-del';
    bDel.textContent = '✕';
    bDel.addEventListener('click', () => {
      const next = loadSavedPoses();
      next.splice(idx, 1);
      localStorage.setItem(SAVED_POSES_KEY, JSON.stringify(next));
      renderSavedPoses();
    });
    wrap.appendChild(bLoad);
    wrap.appendChild(bDel);
    listEl.appendChild(wrap);
  });
}
renderSavedPoses();

document.getElementById('btnSaveCustomPose').addEventListener('click', () => {
  const c = characters[activeCharIdx];
  if (!c) return;
  const saved = loadSavedPoses();
  const name = window.prompt('Nombre para guardar esta pose:', `Pose ${saved.length + 1}`);
  if (!name || !name.trim()) return;
  saved.push({ name: name.trim().slice(0, 22), state: c.serializeState() });
  localStorage.setItem(SAVED_POSES_KEY, JSON.stringify(saved));
  renderSavedPoses();
  showToast('💾 Pose guardada');
});

// Ajuste fino por sliders
document.querySelectorAll('#jointQuickSelector .j-pill').forEach((btn) => {
  btn.addEventListener('click', () => selectJoint(activeCharIdx, btn.dataset.joint));
});

['X', 'Y', 'Z'].forEach((axis) => {
  const sl = document.getElementById(`sliderRot${axis}`);
  sl.addEventListener('pointerdown', () => pushUndoSnapshot());
  sl.addEventListener('input', () => {
    const c = characters[activeCharIdx];
    if (!c) return;
    const rx = Number(document.getElementById('sliderRotX').value);
    const ry = Number(document.getElementById('sliderRotY').value);
    const rz = Number(document.getElementById('sliderRotZ').value);
    c.setBoneCharEulerDeg(activeJointKey, rx, ry, rz);
    c.applyAnatomicalLimits(anatomicalLimitsEnabled);
    syncJointSlidersFromCurrent();
  });
});

document.getElementById('btnResetJoint').addEventListener('click', () => {
  const c = characters[activeCharIdx];
  if (!c) return;
  pushUndoSnapshot();
  c.setBoneCharEulerDeg(activeJointKey, 0, 0, 0);
  syncJointSlidersFromCurrent();
});

// Manos
document.getElementById('selectHandRight').addEventListener('change', (e) => {
  if (!characters[activeCharIdx]) return;
  pushUndoSnapshot();
  characters[activeCharIdx].setHandPose('right', e.target.value);
});
document.getElementById('selectHandLeft').addEventListener('change', (e) => {
  if (!characters[activeCharIdx]) return;
  pushUndoSnapshot();
  characters[activeCharIdx].setHandPose('left', e.target.value);
});

// Barra flotante minimalista
document.getElementById('btnSnapFloor').addEventListener('click', () => {
  if (!characters[activeCharIdx]) return;
  pushUndoSnapshot();
  characters[activeCharIdx].snapToFloor();
  showToast('⤓ Pies apoyados en el piso');
});

document.getElementById('btnMirrorPose').addEventListener('click', () => {
  if (!characters[activeCharIdx]) return;
  pushUndoSnapshot();
  characters[activeCharIdx].mirrorPose();
  syncSidebarToActiveCharacter();
  showToast('⇄ Pose espejada');
});

document.getElementById('btnToggleLimits').addEventListener('click', () => {
  anatomicalLimitsEnabled = !anatomicalLimitsEnabled;
  const btn = document.getElementById('btnToggleLimits');
  btn.classList.toggle('active', anatomicalLimitsEnabled);
  btn.textContent = anatomicalLimitsEnabled ? '🔒 Freno Anatómico' : '🔓 Freno Libre';
  if (anatomicalLimitsEnabled) {
    characters.forEach((c) => c.applyAnatomicalLimits(true));
    syncJointSlidersFromCurrent();
    showToast('🔒 Freno anatómico activo (evita posturas irreales)');
  } else {
    showToast('🔓 Movimiento libre sin topes');
  }
});

document.getElementById('btnToggleDots').addEventListener('click', () => {
  dotsVisible = !dotsVisible;
  document.getElementById('btnToggleDots').classList.toggle('active', dotsVisible);
  showToast(dotsVisible ? '● Controles visibles' : '👁️ Vista limpia (sin puntos)');
});

document.getElementById('btnToggleStudioBg').addEventListener('click', () => {
  applyStudioBackgroundTheme(!isLightStudioBg);
});

// Proporciones / Darle Forma al Cuerpo
document.querySelectorAll('#bodyPresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const c = characters[activeCharIdx];
    if (!c) return;
    document.querySelectorAll('#bodyPresetGrid .pose-chip').forEach((el) => el.classList.remove('active'));
    chip.classList.add('active');
    pushUndoSnapshot();
    c.morphs = { ...(BODY_PRESETS[chip.dataset.body] || BODY_PRESETS.standard) };
    c.applyMorphTargetsAndJoints();
    c.snapToFloor();
    syncSidebarToActiveCharacter();
  });
});

[
  ['Height', 'height'],
  ['Muscle', 'muscle'],
  ['Weight', 'weight'],
  ['Age', 'age'],
  ['Head', 'head']
].forEach(([uiK, propK]) => {
  const sl = document.getElementById(`sliderMorph${uiK}`);
  sl.addEventListener('pointerdown', () => pushUndoSnapshot());
  sl.addEventListener('input', () => {
    const c = characters[activeCharIdx];
    if (!c) return;
    const val = Number(sl.value);
    document.getElementById(`valMorph${uiK}`).textContent = `${val}%`;
    c.morphs[propK] = val;
    c.applyMorphTargetsAndJoints();
  });
});

document.getElementById('btnResetMorphs').addEventListener('click', () => {
  const c = characters[activeCharIdx];
  if (!c) return;
  pushUndoSnapshot();
  c.morphs = { ...BODY_PRESETS.standard };
  c.applyMorphTargetsAndJoints();
  c.snapToFloor();
  syncSidebarToActiveCharacter();
});

document.querySelectorAll('#materialGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#materialGrid .pose-chip').forEach((el) => el.classList.remove('active'));
    chip.classList.add('active');
    characters.forEach((c) => c.setMaterialPreset(chip.dataset.mat));
  });
});

document.getElementById('chkShowClothing').addEventListener('change', (e) => {
  characters.forEach((c) => {
    c.showClothing = e.target.checked;
    c.updateClothingVisibility();
  });
});

// Objetos en Mano
document.querySelectorAll('.prop-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const c = characters[activeCharIdx];
    if (!c) return;
    pushUndoSnapshot();
    c.equipProp(btn.dataset.hand, btn.dataset.prop);
    if (btn.dataset.prop === 'flashlight') {
      flashlightEnabled = true;
      document.getElementById('chkFlashlightBeam').checked = true;
      showToast('🔦 Linterna equipada con luz 3D activa');
    }
    updateFlashlightsInScene();
    syncSidebarToActiveCharacter();
  });
});

document.getElementById('btnFlipRightProp').addEventListener('click', () => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.right.flipped = !c.props.right.flipped;
  c.refreshHandProp('right');
  updateFlashlightsInScene();
});
document.getElementById('sliderRightPropScale').addEventListener('input', (e) => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.right.scale = Number(e.target.value);
  c.refreshHandProp('right');
  updateFlashlightsInScene();
});
document.getElementById('sliderRightPropTilt').addEventListener('input', (e) => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.right.tilt = Number(e.target.value);
  document.getElementById('valRightPropTilt').textContent = `${c.props.right.tilt}°`;
  c.refreshHandProp('right');
  updateFlashlightsInScene();
});

document.getElementById('btnFlipLeftProp').addEventListener('click', () => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.left.flipped = !c.props.left.flipped;
  c.refreshHandProp('left');
  updateFlashlightsInScene();
});
document.getElementById('sliderLeftPropScale').addEventListener('input', (e) => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.left.scale = Number(e.target.value);
  c.refreshHandProp('left');
  updateFlashlightsInScene();
});
document.getElementById('sliderLeftPropTilt').addEventListener('input', (e) => {
  const c = characters[activeCharIdx];
  if (!c) return;
  c.props.left.tilt = Number(e.target.value);
  document.getElementById('valLeftPropTilt').textContent = `${c.props.left.tilt}°`;
  c.refreshHandProp('left');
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

// Cámara, Lente y Luz
function setCameraFovWithDolly(newFov) {
  const oldRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
  const newRad = THREE.MathUtils.degToRad(newFov * 0.5);
  const offset = camera.position.clone().sub(orbit.target);
  offset.multiplyScalar(Math.tan(oldRad) / Math.tan(newRad));
  camera.position.copy(orbit.target.clone().add(offset));
  camera.fov = newFov;
  camera.updateProjectionMatrix();

  const mmEquiv = Math.round(24 / (2 * Math.tan(newRad)));
  const label = newFov >= 55 ? 'Escorzo' : (newFov <= 26 ? 'Retrato' : 'Natural');
  document.getElementById('sliderCameraFov').value = newFov;
  document.getElementById('valCameraFov').textContent = `${newFov}° (~${mmEquiv}mm ${label})`;
  document.getElementById('telemetryFov').textContent = `${newFov}° · ${mmEquiv}mm`;
}

document.getElementById('sliderCameraFov').addEventListener('input', (e) => setCameraFovWithDolly(Number(e.target.value)));
document.querySelectorAll('[data-fov]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-fov]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    setCameraFovWithDolly(Number(btn.dataset.fov));
  });
});

const CAM_PRESETS = {
  'front':          [0, 1.10, 3.25],
  'threequarter-r': [1.42, 1.34, 2.95],
  'threequarter-l': [-1.42, 1.34, 2.95],
  'profile-r':      [3.20, 1.10, 0.05],
  'high':           [1.10, 3.20, 2.20],
  'low':            [0.95, 0.25, 2.30],
  'back':           [0, 1.15, -3.25]
};

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const pos = CAM_PRESETS[btn.dataset.cam] || CAM_PRESETS['threequarter-r'];
    const ratio = Math.tan(THREE.MathUtils.degToRad(19)) / Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    orbit.target.set(0, 0.94, 0);
    camera.position.set(pos[0] * ratio, 0.94 + (pos[1] - 0.94) * ratio, pos[2] * ratio);
    orbit.update();
  });
});

document.getElementById('btnResetCamera').addEventListener('click', () => {
  orbit.target.set(0, 0.94, 0);
  camera.fov = 38;
  camera.updateProjectionMatrix();
  camera.position.set(1.42, 1.34, 2.95);
  orbit.update();
  document.getElementById('sliderCameraFov').value = 38;
  document.getElementById('valCameraFov').textContent = '38° (Estándar)';
  document.getElementById('telemetryFov').textContent = '38° · 50mm';
});

document.getElementById('btnZoomIn').addEventListener('click', () => {
  const dir = camera.position.clone().sub(orbit.target).multiplyScalar(0.84);
  camera.position.copy(orbit.target.clone().add(dir));
});
document.getElementById('btnZoomOut').addEventListener('click', () => {
  const dir = camera.position.clone().sub(orbit.target).multiplyScalar(1.18);
  camera.position.copy(orbit.target.clone().add(dir));
});
document.getElementById('btnZoomReset').addEventListener('click', () => document.getElementById('btnResetCamera').click());

document.querySelectorAll('#lightPresetGrid .pose-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#lightPresetGrid .pose-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const lp = chip.dataset.lpreset;
    if (lp === 'studio')   Object.assign(lightState, { azimuth: 42, elevation: 52, intensity: 100, ambient: 65, rim: true });
    if (lp === 'dramatic') Object.assign(lightState, { azimuth: 92, elevation: 20, intensity: 145, ambient: 18, rim: true });
    if (lp === 'zenith')   Object.assign(lightState, { azimuth: 15, elevation: 85, intensity: 135, ambient: 28, rim: false });
    if (lp === 'night') {
      Object.assign(lightState, { azimuth: 140, elevation: 30, intensity: 10, ambient: 14, rim: true });
      if (isLightStudioBg) applyStudioBackgroundTheme(false);
    }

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

// Undo / Redo & Atajos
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
  } else if (e.key.toLowerCase() === 'h') {
    document.getElementById('btnToggleDots').click();
  }
});

// Captura PNG HD (el canvas WebGL ya está 100% libre de puntos porque los puntos están en la capa HTML)
document.getElementById('btnCapture').addEventListener('click', () => {
  renderer.render(scene, camera);
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `rooster-pose-3d-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
  showToast('📷 Referencia limpia descargada en PNG HD');
});

// Foto de Referencia Split View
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

document.getElementById('btnMobileToggle').addEventListener('click', () => {
  document.getElementById('controlSidebar').classList.toggle('mobile-open');
});

// Resize & Render Loop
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

// Convierte morphAttributes cuantizados (incluyendo InterleavedBufferAttribute con byteStride=8) a Float32 puro en metros
function normalizeMorphAttributesToFloat32(rootObj) {
  rootObj.traverse((node) => {
    const geom = node.geometry;
    if (!geom || !geom.morphAttributes) return;
    Object.keys(geom.morphAttributes).forEach((attrName) => {
      const list = geom.morphAttributes[attrName];
      if (!Array.isArray(list)) return;
      for (let i = 0; i < list.length; i++) {
        const attr = list[i];
        if (!attr) continue;
        if (!attr.isInterleavedBufferAttribute && attr.array instanceof Float32Array) continue;
        const count = attr.count;
        const itemSize = attr.itemSize;
        const dst = new Float32Array(count * itemSize);
        for (let v = 0; v < count; v++) {
          const base = v * itemSize;
          dst[base] = attr.getX(v);
          if (itemSize >= 2) dst[base + 1] = attr.getY(v);
          if (itemSize >= 3) dst[base + 2] = attr.getZ(v);
          if (itemSize >= 4) dst[base + 3] = attr.getW(v);
        }
        list[i] = new THREE.BufferAttribute(dst, itemSize, false);
      }
    });
  });
}

// Carga de Modelos 3D Orgánicos (CC0-1.0)
async function initHumanAssets() {
  const gltfLoader = new GLTFLoader();
  const loadGLB = (url) => new Promise((resolve, reject) => {
    gltfLoader.load(url, (gltf) => {
      normalizeMorphAttributesToFloat32(gltf.scene);
      resolve(gltf.scene);
    }, undefined, reject);
  });

  try {
    const [bodyScene, shortsScene, braScene, jointsData] = await Promise.all([
      loadGLB('models/base_body.glb'),
      loadGLB('models/clothing_shorts.glb'),
      loadGLB('models/clothing_bra.glb'),
      fetch('models/base_body.joints.json').then((r) => r.json())
    ]);

    loadedAssets = { bodyScene, shortsScene, braScene, jointsData };

    const char0 = new OrganicHumanCharacter(0, loadedAssets, 'male');
    scene.add(char0.root);
    characters.push(char0);

    rebuildControlDots();
    selectJoint(0, 'hand_r');
    syncSidebarToActiveCharacter();

    document.getElementById('loadingOverlay').style.display = 'none';
  } catch (err) {
    console.error('Error cargando figura humana 3D:', err);
    document.getElementById('loadingOverlay').innerHTML =
      '<span style="color:#f87171;">Error al cargar el modelo 3D. Recargá con F5.</span>';
  }
}
initHumanAssets();

function animate() {
  requestAnimationFrame(animate);
  orbit.update();
  updateControlDotsScreenPositions();
  renderer.render(scene, camera);
}
animate();
