import * as THREE from 'three';

export function createObjects(scene, frameGroup) {
  const interactableObjects = {};
  const initialStates = {};

  function registerObject(name, group, x, y, z) {
    group.name = name;
    group.position.set(x, y, z);
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.userData.parentName = name;
      }
    });
    scene.add(group);
    interactableObjects[name] = group;
    initialStates[name] = {
      pos: new THREE.Vector3(x, y, z),
      rotY: 0,
      scale: 1,
    };
  }

  frameGroup.traverse((child) => {
    if (child.isMesh) child.userData.parentName = 'BingkaiFoto';
  });
  interactableObjects['BingkaiFoto'] = frameGroup;
  initialStates['BingkaiFoto'] = {
    pos: frameGroup.position.clone(),
    rotY: 0,
    scale: 1,
  };

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
  const metalLegMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });

  function buildMejaMahasiswaUnit() {
    const unit = new THREE.Group();
    const topMejaMhs = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.0), woodMat);
    topMejaMhs.position.y = 0.95;
    unit.add(topMejaMhs);

    const kolongMeja = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.8), darkWoodMat);
    kolongMeja.position.y = 0.72;
    unit.add(kolongMeja);

    [
      [-1.0, 0.475, -0.42],
      [1.0, 0.475, -0.42],
      [-1.0, 0.475, 0.42],
      [1.0, 0.475, 0.42],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), metalLegMat);
      leg.position.set(lx, ly, lz);
      unit.add(leg);
    });
    return unit;
  }

  function buildKursiMahasiswaUnit() {
    const unit = new THREE.Group();
    const dudukanMhs = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.75), woodMat);
    dudukanMhs.position.y = 0.55;
    unit.add(dudukanMhs);

    const sandaranMhs = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.08), woodMat);
    sandaranMhs.position.set(0, 0.88, 0.34);
    unit.add(sandaranMhs);

    [
      [-0.3, 0.275, -0.3],
      [0.3, 0.275, -0.3],
      [-0.3, 0.275, 0.3],
      [0.3, 0.275, 0.3],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.07), metalLegMat);
      leg.position.set(lx, ly, lz);
      unit.add(leg);
    });
    return unit;
  }

  const papanTulis = new THREE.Group();
  const framePapan = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 2.1, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4 })
  );
  framePapan.position.y = 2.6;
  papanTulis.add(framePapan);

  const permukaanPapan = new THREE.Mesh(
    new THREE.PlaneGeometry(4.35, 1.85),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 })
  );
  permukaanPapan.position.set(0, 2.6, 0.06);
  papanTulis.add(permukaanPapan);

  const tatakanSpidol = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.08, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x64748b })
  );
  tatakanSpidol.position.set(0, 1.52, 0.1);
  papanTulis.add(tatakanSpidol);
  registerObject('PapanTulis', papanTulis, -0.5, 0, -6.82);

  const mejaDosen = new THREE.Group();
  const topMejaDosen = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 1.2), darkWoodMat);
  topMejaDosen.position.y = 1.05;
  mejaDosen.add(topMejaDosen);

  const panelDepan = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 0.08), woodMat);
  panelDepan.position.set(0, 0.62, 0.5);
  mejaDosen.add(panelDepan);

  [
    [-1.2, 0.525, -0.5],
    [1.2, 0.525, -0.5],
    [-1.2, 0.525, 0.5],
    [1.2, 0.525, 0.5],
  ].forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.05, 0.1), darkWoodMat);
    leg.position.set(lx, ly, lz);
    mejaDosen.add(leg);
  });
  registerObject('MejaDosen', mejaDosen, -2.5, 0, -4.3);

  const kursiDosen = new THREE.Group();
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
  const dudukanDosen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.85), cushionMat);
  dudukanDosen.position.y = 0.6;
  kursiDosen.add(dudukanDosen);

  const sandaranDosen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.12), cushionMat);
  sandaranDosen.position.set(0, 1.0, -0.36);
  kursiDosen.add(sandaranDosen);

  const tiangKursi = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.55), metalLegMat);
  tiangKursi.position.y = 0.3;
  kursiDosen.add(tiangKursi);

  const kakiKursi = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 16), metalLegMat);
  kakiKursi.position.y = 0.03;
  kursiDosen.add(kakiKursi);
  registerObject('KursiDosen', kursiDosen, -2.5, 0, -5.2);

  const mejaMhsGroup = new THREE.Group();
  const studentCoords = [
    [-1.4, -1.2],
    [2.1, -1.2],
    [-1.4, 2.0],
    [2.1, 2.0],
  ];
  studentCoords.forEach(([x, z]) => {
    const unit = buildMejaMahasiswaUnit();
    unit.position.set(x, 0, z);
    mejaMhsGroup.add(unit);
  });
  registerObject('MejaMahasiswa', mejaMhsGroup, 0, 0, 0);

  const kursiMhsGroup = new THREE.Group();
  studentCoords.forEach(([x, z]) => {
    [-0.55, 0.55].forEach((offsetX) => {
      const unit = buildKursiMahasiswaUnit();
      unit.position.set(x + offsetX, 0, z + 0.95);
      kursiMhsGroup.add(unit);
    });
  });
  registerObject('KursiMahasiswa', kursiMhsGroup, 0, 0, 0);

  const lemariBuku = new THREE.Group();
  const bodyLemari = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 2.8, 0.85),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 })
  );
  bodyLemari.position.y = 1.4;
  lemariBuku.add(bodyLemari);

  const handleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.8 });
  [-0.1, 0.1].forEach((hx) => {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25), handleMat);
    handle.position.set(hx, 1.4, 0.44);
    lemariBuku.add(handle);
  });
  registerObject('LemariBuku', lemariBuku, -5.6, 0, -5.2);

  return { interactableObjects, initialStates };
}

export function setupObjectTransformations(
  canvas,
  camera,
  interactableObjects,
  initialStates
) {
  const objectSelect = document.getElementById('object-select');
  const posX = document.getElementById('pos-x');
  const posY = document.getElementById('pos-y');
  const posZ = document.getElementById('pos-z');
  const rotY = document.getElementById('rot-y');
  const objScale = document.getElementById('obj-scale');

  function syncUIWithObject(name) {
    const obj = interactableObjects[name];
    if (!obj) return;

    posX.value = obj.position.x.toFixed(1);
    posY.value = obj.position.y.toFixed(1);
    posZ.value = obj.position.z.toFixed(1);
    document.getElementById('val-pos-x').textContent = posX.value;
    document.getElementById('val-pos-y').textContent = posY.value;
    document.getElementById('val-pos-z').textContent = posZ.value;

    const deg = Math.round(THREE.MathUtils.radToDeg(obj.rotation.y)) % 360;
    rotY.value = deg < 0 ? deg + 360 : deg;
    document.getElementById('val-rot-y').textContent = rotY.value;

    objScale.value = obj.scale.x.toFixed(1);
    document.getElementById('val-scale').textContent = objScale.value;
  }

  function applyTransformFromUI() {
    const name = objectSelect.value;
    const obj = interactableObjects[name];
    if (!obj) return;

    obj.position.set(parseFloat(posX.value), parseFloat(posY.value), parseFloat(posZ.value));
    obj.rotation.y = THREE.MathUtils.degToRad(parseFloat(rotY.value));
    const s = parseFloat(objScale.value);
    obj.scale.set(s, s, s);

    document.getElementById('val-pos-x').textContent = posX.value;
    document.getElementById('val-pos-y').textContent = posY.value;
    document.getElementById('val-pos-z').textContent = posZ.value;
    document.getElementById('val-rot-y').textContent = rotY.value;
    document.getElementById('val-scale').textContent = objScale.value;
  }

  [posX, posY, posZ, rotY, objScale].forEach((el) => {
    el?.addEventListener('input', applyTransformFromUI);
  });

  objectSelect?.addEventListener('change', () => syncUIWithObject(objectSelect.value));

  document.getElementById('btn-rotate-step')?.addEventListener('click', () => {
    rotY.value = (parseInt(rotY.value, 10) + 45) % 360;
    applyTransformFromUI();
  });

  document.getElementById('btn-reset-obj')?.addEventListener('click', () => {
    const name = objectSelect.value;
    const obj = interactableObjects[name];
    const init = initialStates[name];
    if (!obj || !init) return;
    obj.position.copy(init.pos);
    obj.rotation.y = init.rotY;
    obj.scale.set(init.scale, init.scale, init.scale);
    syncUIWithObject(name);
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  window.addEventListener('pointerdown', (e) => {
    if (e.target !== canvas) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(Object.values(interactableObjects), true);
    if (intersects.length > 0) {
      const hitName = intersects[0].object.userData.parentName;
      if (hitName && interactableObjects[hitName]) {
        objectSelect.value = hitName;
        syncUIWithObject(hitName);
      }
    }
  });

  syncUIWithObject('PapanTulis');
}