import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls;
const objects = [];

function init() {
    const container = document.getElementById('canvas-container');

    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);

    // Camera
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.set(0, 50, 100);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 2); // Soft white light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(100, 200, 50);
    scene.add(directionalLight);

    // Grid Helper
    const gridHelper = new THREE.GridHelper(200, 50);
    scene.add(gridHelper);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Window resize handler
    window.addEventListener('resize', onWindowResize);

    // Animation Loop
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

function addTable() {
    const geometry = new THREE.CylinderGeometry(5, 5, 1, 32);
    const material = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
    const table = new THREE.Mesh(geometry, material);
    table.position.set(0, 0.5, 0);
    scene.add(table);
    objects.push(table);
}

function addChair() {
    const geometry = new THREE.BoxGeometry(2, 4, 2);
    const material = new THREE.MeshLambertMaterial({ color: 0x4682b4 });
    const chair = new THREE.Mesh(geometry, material);
    chair.position.set(10, 2, 0); // Offset from center
    scene.add(chair);
    objects.push(chair);
}

document.addEventListener('DOMContentLoaded', () => {
    init();

    const addTableBtn = document.getElementById('add-table-btn');
    if (addTableBtn) addTableBtn.addEventListener('click', addTable);

    const addChairBtn = document.getElementById('add-chair-btn');
    if (addChairBtn) addChairBtn.addEventListener('click', addChair);
});