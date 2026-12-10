import * as THREE from 'three';

export function createEnvironment(scene) {
  
  const floorGeo = new THREE.PlaneGeometry(14, 14);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xd6d3d1,
    roughness: 0.6,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const gridHelper = new THREE.GridHelper(14, 14, 0x9ca3af, 0xa8a29e);
  gridHelper.position.y = 0.005;
  scene.add(gridHelper);

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.85,
  });

  const frontClassWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5.2, 0.2), wallMat);
  frontClassWall.position.set(0, 2.6, -7);
  frontClassWall.receiveShadow = true;
  scene.add(frontClassWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5.2, 14), wallMat);
  leftWall.position.set(-7, 2.6, 0);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
  const frontPlinth = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 0.24), plinthMat);
  frontPlinth.position.set(0, 0.1, -6.98);
  scene.add(frontPlinth);

  


  return frameGroup;
}