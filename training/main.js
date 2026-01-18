import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: "yellow" } );
const cube = new THREE.Mesh( geometry, material );
scene.add(cube);
const camera = new THREE.PerspectiveCamera( 35, window.innerWidth / window.innerHeight, 0.1, 1000 );
camera.position.z = 5;

scene.add(camera);
console.log( cube);
console.log( scene);
const canvas =document.getElementsByClassName("threejs")[0];
const renderer=new THREE.WebGLRenderer({canvas});



const controls=new OrbitControls(camera, canvas);

//init controls
controls.autoRotate=true;
controls.enableDamping=true
controls.enablePan=true
controls.enableKeys = true;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
const renderloop=()=>{
  renderer.render(scene, camera);
  controls.update();
  window.requestAnimationFrame(renderloop);
}
renderloop();



