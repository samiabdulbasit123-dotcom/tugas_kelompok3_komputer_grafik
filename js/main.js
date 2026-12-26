import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createEnvironment } from './sceneSetup.js';
import { createObjects, setupObjectTransformations } from './objects.js';

const canvas = document.getElementById('webgl-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbae6fd);

const baseAmbientLight = new THREE.AmbientLight(0xffffff, 0.75);
scene.add(baseAmbientLight);

const frameGroup = createEnvironment(scene);

const { interactableObjects, initialStates } = createObjects(scene, frameGroup);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(5.5, 5.2, 7.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.2, -2.5);

document.getElementById('btn-cam-front')?.addEventListener('click', () => {
  camera.position.set(0, 2.4, 8.2);
  controls.target.set(0, 1.8, -3.5);
  controls.update();
});

document.getElementById('btn-cam-top')?.addEventListener('click', () => {
  camera.position.set(0, 12.5, 0.01);
  controls.target.set(0, 0, -1.5);
  controls.update();
});

document.getElementById('btn-cam-reset')?.addEventListener('click', () => {
  camera.position.set(5.5, 5.2, 7.5);
  controls.target.set(0, 1.2, -2.5);
  controls.update();
});

baseAmbientLight.intensity = 0.55;

const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
mainLight.position.set(5, 10, 6);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(1024, 1024);
scene.add(mainLight);

const classCeilingLight = new THREE.PointLight(0xfef08a, 0.3, 16);
classCeilingLight.position.set(0, 4.5, -2.5);
scene.add(classCeilingLight);

let isNight = false;
const btnDayNight = document.getElementById('btn-day-night');
const intensitySlider = document.getElementById('light-intensity');
const valIntensity = document.getElementById('val-intensity');
const colorPicker = document.getElementById('light-color');

btnDayNight?.addEventListener('click', () => {
  isNight = !isNight;
  if (isNight) {
    scene.background = new THREE.Color(0x0f172a);
    baseAmbientLight.intensity = 0.18;
    mainLight.intensity = 0.3;
    mainLight.color.set('#93c5fd');
    classCeilingLight.intensity = 2.8;
    if (intensitySlider) intensitySlider.value = '0.3';
    if (valIntensity) valIntensity.textContent = '0.3';
    if (colorPicker) colorPicker.value = '#93c5fd';
    btnDayNight.textContent = 'Mode: Malam 🌙';
  } else {
    scene.background = new THREE.Color(0xbae6fd);
    baseAmbientLight.intensity = 0.55;
    mainLight.intensity = 1.5;
    mainLight.color.set('#ffffff');
    classCeilingLight.intensity = 0.3;
    if (intensitySlider) intensitySlider.value = '1.5';
    if (valIntensity) valIntensity.textContent = '1.5';
    if (colorPicker) colorPicker.value = '#ffffff';
    btnDayNight.textContent = 'Mode: Siang ☀️';
  }
});

intensitySlider?.addEventListener('input', (e) => {
  const val = parseFloat(e.target.value);
  mainLight.intensity = val;
  if (valIntensity) valIntensity.textContent = val.toFixed(1);
});

colorPicker?.addEventListener('input', (e) => {
  mainLight.color.set(e.target.value);
});

setupObjectTransformations(canvas, camera, interactableObjects, initialStates);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();