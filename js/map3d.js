// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5e5e5);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  document.querySelector(".map-area").clientWidth /
    document.querySelector(".map-area").clientHeight,
  1.0,
  3000
);
camera.position.set(0, 15, 30);

// RENDERER
const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("map3d"),
  antialias: true
});
renderer.setSize(
  document.querySelector(".map-area").clientWidth,
  document.querySelector(".map-area").clientHeight
);

// CONTROLS
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.5;
controls.enableZoom = true;
controls.enablePan = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.1;

// ZOOM CURSOR
controls.zoomToCursor = true;
controls.screenSpacePanning = false;
controls.zoomSpeed = 0.8;

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

// ANIMATION
const clock = new THREE.Clock();
const mixers = [];

// LOADER
const loader = new THREE.GLTFLoader();

// MODELS
let campusMap, clinicMap, cbMap, teachersMap, principalMap, bursarMap, osaMap, canteenMap, recordsMap, libraryMap ;



// FUNCTIONS

// hide all models
function hideAllModels() {
  if (campusMap) campusMap.visible = false;
  if (clinicMap) clinicMap.visible = false;
  if (cbMap) cbMap.visible = false;
  if (teachersMap) teachersMap.visible = false;
  if (principalMap) principalMap.visible = false;
  if (bursarMap) bursarMap.visible = false;
  if (osaMap) osaMap.visible = false;
  if (canteenMap) canteenMap.visible = false;
  if (recordsMap) recordsMap.visible = false;
  if (libraryMap) libraryMap.visible = false;
}

// camera focus
function focusModel(model) {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3()).length();
  const center = box.getCenter(new THREE.Vector3());

  camera.position.copy(center);
  camera.position.x += size * 0.5;
  camera.position.y += size * 0.2;
  camera.position.z += size * 0.10;

  camera.lookAt(center);
  controls.target.copy(center);
  controls.update();
}

// animation setup
function setupAnimation(gltf, model) {
  if (gltf.animations && gltf.animations.length > 0) {
    const mixer = new THREE.AnimationMixer(model);
    gltf.animations.forEach((clip) => {
      mixer.clipAction(clip).play();
    });
    mixers.push(mixer);
  }
}

// LOAD MODELS

// CAMPUS MAP (DEFAULT)
loader.load("models/mainmap.glb", (gltf) => {
  campusMap = gltf.scene;
  campusMap.visible = false;
  scene.add(campusMap);
  setupAnimation(gltf, campusMap);
  focusModel(campusMap);
});

// CLINIC
loader.load("models/clinic.glb", (gltf) => {
  clinicMap = gltf.scene;
  clinicMap.visible = false;
  scene.add(clinicMap);
  setupAnimation(gltf, clinicMap);
});

// CB BUILDING
loader.load("models/CB.glb", (gltf) => {
  cbMap = gltf.scene;
  cbMap.visible = false;
  scene.add(cbMap);
  setupAnimation(gltf, cbMap);
});

// TEACHERS FACULTY
loader.load("models/teachersfaculty.glb", (gltf) => {
  teachersMap = gltf.scene;
  teachersMap.visible = false;
  scene.add(teachersMap);
  setupAnimation(gltf, teachersMap);
});

// PRINCIPAL OFFICE
loader.load("models/principal.glb", (gltf) => {
  principalMap = gltf.scene;
  principalMap.visible = false;
  scene.add(principalMap);
  setupAnimation(gltf, principalMap);
});

// BURSAR
loader.load("models/bursar.glb", (gltf) => {
  bursarMap = gltf.scene;
  scene.add(bursarMap);
  setupAnimation(gltf, bursarMap);
  focusModel(bursarMap);
});

// OSA
loader.load("models/osa.glb", (gltf) => {
  osaMap = gltf.scene;
  scene.add(osaMap);
  setupAnimation(gltf, osaMap);
  focusModel(osaMap);
});

// CANTEEN
loader.load("models/canteen.glb", (gltf) => {
  canteenMap = gltf.scene;
  scene.add(canteenMap);
  setupAnimation(gltf, canteenMap);
  focusModel(canteenMap);
});

// RECORDS
loader.load("models/records.glb", (gltf) => {
  recordsMap = gltf.scene;
  scene.add(recordsMap);
  setupAnimation(gltf, recordsMap);
  focusModel(recordsMap);
});

// LIBRARY
loader.load("models/library.glb", (gltf) => {
  libraryMap = gltf.scene;
  scene.add(libraryMap);
  setupAnimation(gltf, libraryMap);
  focusModel(libraryMap);
});

// SIDEBAR CLICK
document.querySelectorAll(".menu-box li").forEach(item => {
  item.addEventListener("click", () => {

    const location = item.dataset.location;
    const name = item.dataset.name;
    const loc = item.dataset.loc;
    const desc = item.dataset.desc;
    const img = item.dataset.img;

    hideAllModels();

    // UPDATE RIGHT SIDEBAR
    document.getElementById("detailName").textContent = name;
    document.getElementById("detailLoc").textContent = loc;
    document.getElementById("detailDesc").textContent = desc;
    document.getElementById("detailImage").src = img;

    // MODEL SWITCH
    if (location === "Main Map" && campusMap) {
      campusMap.visible = true;
      focusModel(campusMap);
    }

    if (location === "Clinic" && clinicMap) {
      clinicMap.visible = true;
      focusModel(clinicMap);
    }

    if (location === "CB Building" && cbMap) {
      cbMap.visible = true;
      focusModel(cbMap);
    }

    if (location === "Teachers Faculty" && teachersMap) {
      teachersMap.visible = true;
      focusModel(teachersMap);
    }

    if (location === "Principal Office" && principalMap) {
      principalMap.visible = true;
      focusModel(principalMap);
    }

    if (location === "Bursar" && bursarMap) {
      bursarMap.visible = true;
      focusModel(bursarMap);
    }

    if (location === "OSA" && osaMap) {
      osaMap.visible = true;
      focusModel(osaMap);
    }

    if (location === "Canteen" && canteenMap) {
      canteenMap.visible = true;
      focusModel(canteenMap);
    }

    if (location === "Records" && recordsMap) {
      recordsMap.visible = true;
      focusModel(recordsMap);
    }

    if (location === "Library" && libraryMap) {
      libraryMap.visible = true;
      focusModel(libraryMap);
    }

  });
});


// ANIMATE LOOP
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  mixers.forEach(mixer => mixer.update(delta));

  controls.update();
  renderer.render(scene, camera);
}
animate();

// RESIZE FIX
window.addEventListener("resize", () => {
  const width = document.querySelector(".map-area").clientWidth;
  const height = document.querySelector(".map-area").clientHeight;

  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});