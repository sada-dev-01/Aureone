
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TAU } from './pose';

const CHAMP = 0xd9c4a0;

function canvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function ring(g, cx, cy, radius, pct, label, sub) {
  g.lineWidth = 9;
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(255,255,255,.12)';
  g.beginPath();
  g.arc(cx, cy, radius, 0, TAU);
  g.stroke();
  g.strokeStyle = '#d9c4a0';
  g.beginPath();
  g.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + TAU * pct);
  g.stroke();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#f4efe6';
  g.font = '500 32px Arial, sans-serif';
  g.fillText(label, cx, cy - 4);
  g.fillStyle = 'rgba(244,239,230,.5)';
  g.font = '400 17px Arial, sans-serif';
  g.fillText(sub, cx, cy + 26);
}

function makeDialTexture() {
  return canvasTexture(1024, 1024, (g) => {
    const bg = g.createRadialGradient(512, 512, 40, 512, 512, 512);
    bg.addColorStop(0, '#15151b');
    bg.addColorStop(1, '#050507');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 1024);

    g.save();
    g.translate(512, 512);
    g.strokeStyle = 'rgba(255,255,255,0.035)';
    g.lineWidth = 1;

    for (let i = 0; i < 180; i++) {
      g.rotate(TAU / 180);
      g.beginPath();
      g.moveTo(60, 0);
      g.lineTo(500, 0);
      g.stroke();
    }
    g.restore();

    g.save();
    g.translate(512, 512);

    for (let i = 0; i < 60; i++) {
      g.rotate(TAU / 60);
      const major = i % 5 === 0;
      g.fillStyle = major ? '#d9c4a0' : 'rgba(255,255,255,.45)';
      g.fillRect(major ? -6 : -2, -482, major ? 12 : 4, major ? 46 : 20);
    }
    g.restore();

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#d9c4a0';
    g.font = '500 56px Georgia, serif';
    g.fillText('AUREONE', 512, 300);
    g.fillStyle = 'rgba(244,239,230,.5)';
    g.font = '400 22px Arial, sans-serif';
    g.fillText('T I T A N I U M', 512, 346);

    ring(g, 306, 512, 72, 0.72, '7.2k', 'STEPS');
    ring(g, 718, 512, 72, 0.82, '82%', 'BATT');
    ring(g, 512, 726, 72, 0.55, '72', 'BPM');
  });
}

function makeSweepTexture() {
  return canvasTexture(1536, 512, (g, w, h) => {
    const x = w / 2;
    const gradient = g.createLinearGradient(x - 90, 0, x + 90, 0);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.85)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gradient;
    g.fillRect(x - 90, 0, 180, h);
  });
}

function makeOctagonalBezelGeometry(outerRadius, innerRadius, depth) {
  const shape = new THREE.Shape();

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * TAU + Math.PI / 8;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;

    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  shape.closePath();

  const hole = new THREE.Path();

  for (let i = 7; i >= 0; i--) {
    const angle = (i / 8) * TAU + Math.PI / 8;
    const x = Math.cos(angle) * innerRadius;
    const y = Math.sin(angle) * innerRadius;

    if (i === 7) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }

  hole.closePath();
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 2,
  });
}

function makeWatchHand(length, width, material, z, body) {
  const hand = new THREE.Group();

  const mesh = new THREE.Mesh(
    new RoundedBoxGeometry(width, length, 0.016, 3, 0.006),
    material
  );

  mesh.position.y = length / 2 - 0.08;
  hand.add(mesh);
  hand.position.z = z;
  body.add(hand);

  return hand;
}

export function buildWatch() {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // PREMIUM MATERIALS

  const titanium = new THREE.MeshStandardMaterial({
    color: 0x24262b,
    metalness: 0.96,
    roughness: 0.24,
  });

  const champ = new THREE.MeshStandardMaterial({
    color: CHAMP,
    metalness: 1,
    roughness: 0.26,
  });

  const crownMat = new THREE.MeshStandardMaterial({
    color: 0x292b30,
    metalness: 1,
    roughness: 0.22,
  });

  const crownGrooveMat = new THREE.MeshStandardMaterial({
    color: 0x777980,
    metalness: 1,
    roughness: 0.2,
  });

  const ceramic = new THREE.MeshStandardMaterial({
    color: 0x08090b,
    metalness: 0.25,
    roughness: 0.38,
  });

  const dialTex = makeDialTexture();

  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTex,
    emissiveMap: dialTex,
    emissive: 0xffffff,
    emissiveIntensity: 0.12,
    roughness: 0.48,
    metalness: 0.24,
  });

  // BLACK STAINLESS STEEL BRACELET

  
const strapMat = new THREE.MeshStandardMaterial({
  color: 0x111216,
  metalness: 0.94,
  roughness: 0.22,
  emissive: 0x000000,
  emissiveIntensity: 0,
});

  const braceletSideMat = new THREE.MeshStandardMaterial({
    color: 0x303238,
    metalness: 1,
    roughness: 0.2,
  });

  const braceletEdgeMat = new THREE.MeshStandardMaterial({
    color: 0x08090b,
    metalness: 0.92,
    roughness: 0.17,
  });

  const pinMat = new THREE.MeshStandardMaterial({
    color: 0x777a80,
    metalness: 1,
    roughness: 0.22,
  });

  const sweepTex = makeSweepTexture();
  sweepTex.repeat.set(1 / 3, 1);

  const sweepMat = new THREE.MeshBasicMaterial({
    map: sweepTex,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.3,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.035,
    transparent: true,
    opacity: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.025,
    depthWrite: false,
  });

  const handMat = new THREE.MeshStandardMaterial({
    color: 0xe9dcc3,
    metalness: 1,
    roughness: 0.22,
  });

  const secMat = new THREE.MeshStandardMaterial({
    color: 0xe0a458,
    metalness: 0.9,
    roughness: 0.24,
  });

  // OCTAGONAL BLACK CASE

  const caseGeo = new THREE.CylinderGeometry(
    1.04, 1.07, 0.28, 8, 1
  ).rotateX(Math.PI / 2);

  body.add(new THREE.Mesh(caseGeo, titanium));

  const back = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.78, 0.78, 0.12, 64
    ).rotateX(Math.PI / 2),
    ceramic
  );

  back.position.z = -0.2;
  body.add(back);

  const caseEdge = new THREE.Mesh(
    new THREE.TorusGeometry(1.025, 0.022, 12, 128),
    braceletSideMat
  );

  caseEdge.position.z = 0.14;
  body.add(caseEdge);

  const bezel = new THREE.Mesh(
    makeOctagonalBezelGeometry(1.005, 0.875, 0.045),
    champ
  );

  bezel.position.z = 0.13;
  body.add(bezel);

  const gasket = new THREE.Mesh(
    new THREE.TorusGeometry(0.878, 0.012, 10, 128),
    braceletEdgeMat
  );

  gasket.position.z = 0.18;
  body.add(gasket);

  // DIAL AND GLASS

  const dial = new THREE.Mesh(
    new THREE.CircleGeometry(0.87, 96),
    dialMat
  );

  dial.position.z = 0.155;
  body.add(dial);

  const sweep = new THREE.Mesh(
    new THREE.CircleGeometry(0.87, 96),
    sweepMat
  );

  sweep.position.z = 0.163;
  sweep.rotation.z = -0.55;
  body.add(sweep);

  const hourHand = makeWatchHand(0.46, 0.06, handMat, 0.175, body);
  const minHand = makeWatchHand(0.72, 0.045, handMat, 0.182, body);
  const secHand = makeWatchHand(0.78, 0.012, secMat, 0.19, body);

  const handCap = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.042, 0.042, 0.035, 32
    ).rotateX(Math.PI / 2),
    champ
  );

  handCap.position.z = 0.205;
  body.add(handCap);

  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.9, 96),
    glassMat
  );

  glass.position.z = 0.215;
  body.add(glass);

  // DETAILED FLUTED CROWN

  const crown = new THREE.Group();

  const crownStem = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.115, 0.115, 0.19, 48
    ).rotateZ(Math.PI / 2),
    crownMat
  );

  crownStem.position.x = 1.14;
  crown.add(crownStem);

  const toothGeometry = new RoundedBoxGeometry(
    0.19, 0.018, 0.018, 2, 0.004
  );

  const crownRadius = 0.126;
  const toothCount = 36;

  for (let i = 0; i < toothCount; i++) {
    const angle = (i / toothCount) * TAU;

    const tooth = new THREE.Mesh(
      toothGeometry,
      i % 3 === 0 ? crownGrooveMat : crownMat
    );

    tooth.position.set(
      1.14,
      Math.cos(angle) * crownRadius,
      Math.sin(angle) * crownRadius
    );

    tooth.rotation.x = angle;
    crown.add(tooth);
  }

  const crownLip = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.132, 0.132, 0.025, 48
    ).rotateZ(Math.PI / 2),
    braceletSideMat
  );

  crownLip.position.x = 1.245;
  crown.add(crownLip);

  const crownCap = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.092, 0.092, 0.035, 48
    ).rotateZ(Math.PI / 2),
    champ
  );

  crownCap.position.x = 1.27;
  crown.add(crownCap);

  const crownInset = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.061, 0.061, 0.008, 40
    ).rotateZ(Math.PI / 2),
    crownMat
  );

  crownInset.position.x = 1.291;
  crown.add(crownInset);

  crown.position.set(0, 0.25, 0.035);
  body.add(crown);

  // SECONDARY SIDE BUTTON

  const button = new THREE.Group();

  const buttonStem = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.082, 0.082, 0.13, 40
    ).rotateZ(Math.PI / 2),
    crownMat
  );

  buttonStem.position.x = 1.105;
  button.add(buttonStem);

  const buttonFace = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.087, 0.087, 0.035, 40
    ).rotateZ(Math.PI / 2),
    braceletSideMat
  );

  buttonFace.position.x = 1.18;
  button.add(buttonFace);

  button.position.set(0, -0.4, 0.025);
  body.add(button);

  

  // CONTINUOUS OVAL BLACK METAL BRACELET

  const centreLinkGeo = new RoundedBoxGeometry(
    0.34, 0.145, 0.075, 4, 0.018
  );

  const sideLinkGeo = new RoundedBoxGeometry(
    0.155, 0.145, 0.065, 4, 0.015
  );

  const edgeLinkGeo = new RoundedBoxGeometry(
    0.025, 0.145, 0.05, 3, 0.01
  );

  const pinGeo = new THREE.CylinderGeometry(
    0.012, 0.012, 0.025, 12
  ).rotateX(Math.PI / 2);

  const braceletRoots = [];

  function strapSide(sign) {
    const root = new THREE.Group();

    root.position.set(0, sign * 1.04, -0.055);
    body.add(root);
    braceletRoots.push(root);

    const count = 22;
    const pitch = 0.145;

    // Gentle continuous curve, no sharp folding.
    const radius = 2.8;

    for (let i = 0; i < count; i++) {
      const theta = (i * pitch) / radius;

      const link = new THREE.Group();

      link.position.set(
        0,
        sign * radius * Math.sin(theta),
        -radius * (1 - Math.cos(theta))
      );

      link.rotation.x = -theta;
      root.add(link);

      const centre = new THREE.Mesh(
        centreLinkGeo,
        strapMat
      );

      centre.position.z = 0.012;
      link.add(centre);

      for (const side of [-1, 1]) {
        const sideLink = new THREE.Mesh(
          sideLinkGeo,
          braceletSideMat
        );

        sideLink.position.set(side * 0.245, 0, 0.006);
        link.add(sideLink);

        const edge = new THREE.Mesh(
          edgeLinkGeo,
          braceletEdgeMat
        );

        edge.position.set(side * 0.405, 0, 0);
        link.add(edge);
      }

      for (const x of [-0.34, 0.34]) {
        const pin = new THREE.Mesh(pinGeo, pinMat);

        pin.position.set(
          x,
          sign * pitch * 0.48,
          0.026
        );

        link.add(pin);
      }
    }
  }

  strapSide(1);
  strapSide(-1);


  // ANIMATION UPDATE

  const focusW = {
    case: 0,
    display: 0,
    crown: 0,
    strap: 0,
  };

  const tmp = new THREE.Color();

  function update(t, cur, st, k, view) {
    for (const key in focusW) {
      focusW[key] +=
        ((st.focus === key ? 1 : 0) - focusW[key]) *
        k * 0.7;
    }

    titanium.emissiveIntensity = focusW.case * 0.12;
    champ.emissiveIntensity = focusW.case * 0.18;
    crownMat.emissiveIntensity = focusW.crown * 0.12;
    strapMat.emissiveIntensity = focusW.strap * 0.08;

    dialMat.emissiveIntensity =
      0.12 + focusW.display * 0.45 + cur.glow * 0.25;

    strapMat.color.lerp(tmp.set(st.strap), 0.1);

    const sweepPosition =
      cur.sweep - Math.sin(cur.rotY) * 0.6;

    sweepTex.offset.x =
      0.5 - (0.5 + 0.5 * sweepPosition) / 3;

    sweepMat.opacity = 0.25 + cur.glow * 0.6;

    // REAL-TIME CLOCK

    const now = new Date();

    const seconds =
      now.getSeconds() + now.getMilliseconds() / 1000;

    const minutes = now.getMinutes() + seconds / 60;

    const hours =
      (now.getHours() % 12) + minutes / 60;

    hourHand.rotation.z = -(hours / 12) * TAU;
    minHand.rotation.z = -(minutes / 60) * TAU;
    secHand.rotation.z = -(seconds / 60) * TAU;

    // PRESERVE EXISTING SCROLL ANIMATION

    for (let i = 0; i < braceletRoots.length; i++) {
      braceletRoots[i].rotation.x =
        (i === 0 ? -1 : 1) *
        (0.025 + Math.sin(t * 0.7) * 0.006);
    }

    group.position.set(
      cur.x * view.xk,
      cur.y + view.yOff +
      Math.sin(t * 1.2) * 0.07 * cur.float,
      0
    );

    group.rotation.set(
      cur.rotX + cur.tiltX +
      Math.sin(t * 0.8) * 0.02 * cur.float,

      cur.rotY + cur.tiltY +
      Math.cos(t * 0.6) * 0.04 * cur.float,

      cur.rotZ
    );

    group.scale.setScalar(cur.scale * cur.zoom);
  }

  // CLEANUP

  function dispose() {
    const geometries = new Set();

    group.traverse((object) => {
      if (object.geometry) {
        geometries.add(object.geometry);
      }
    });

    geometries.forEach((geometry) => geometry.dispose());

    const materials = [
      titanium,
      champ,
      crownMat,
      crownGrooveMat,
      ceramic,
      dialMat,
      strapMat,
      braceletSideMat,
      braceletEdgeMat,
      pinMat,
      sweepMat,
      glassMat,
      handMat,
      secMat,
    ];

    materials.forEach((material) => {
      if (material.map) material.map.dispose();

      if (
        material.emissiveMap &&
        material.emissiveMap !== material.map
      ) {
        material.emissiveMap.dispose();
      }

      material.dispose();
    });
  }

  return { group, update, dispose };
}
