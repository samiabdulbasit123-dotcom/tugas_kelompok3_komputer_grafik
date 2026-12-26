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

  const frameGroup = new THREE.Group();
  frameGroup.name = 'BingkaiFoto';

  const borderMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.6, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x451a03 })
  );
  borderMesh.position.y = 2.8;
  borderMesh.castShadow = true;
  frameGroup.add(borderMesh);

  const textureLoader = new THREE.TextureLoader();
  const photoMat = new THREE.MeshStandardMaterial({ color: 0xffffff });

  textureLoader.load(
    './assets/foto-kelompok.jpg',
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      photoMat.map = texture;
      photoMat.needsUpdate = true;
    },
    undefined,
    () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(0, 0, 512, 360);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FOTO ANGGOTA KELOMPOK', 256, 165);
      ctx.font = '18px sans-serif';
      ctx.fillText('assets/foto-kelompok.jpg', 256, 205);
      photoMat.map = new THREE.CanvasTexture(canvas);
      photoMat.needsUpdate = true;
    }
  );

  const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.98, 1.38), photoMat);
  photoPlane.position.set(0, 2.8, 0.06);
  frameGroup.add(photoPlane);

  frameGroup.position.set(4.5, 0, -6.85);
  scene.add(frameGroup);

  return frameGroup;
}