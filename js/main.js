// Grapples Fun - simple three.js grapple demo (single-player web clone of Grapples Galore feel)
// Uses global THREE from CDN three.min.js (no modules, works from file:// and GitHub Pages)

(function () {
  var canvas = document.getElementById('gameCanvas');
  var statusEl = document.getElementById('status');
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111111);
  scene.fog = new THREE.Fog(0x111111, 30, 80);

  var camera = new THREE.PerspectiveCamera(75, 1, 0.1, 200);

  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  var dir = new THREE.DirectionalLight(0xffffff, 0.85);
  dir.position.set(6, 12, 4);
  scene.add(dir);

  // Arena: floor + wall to grapple
  var floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x444444 })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  var wall = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 12),
    new THREE.MeshStandardMaterial({ color: 0x2a4d8f, side: THREE.DoubleSide })
  );
  wall.position.set(0, 6, -12); // faces camera default (-z)
  scene.add(wall);

  // Player
  var player = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 24, 18),
    new THREE.MeshStandardMaterial({ color: 0xffaa00 })
  );
  player.position.set(0, 0.5, 0);
  scene.add(player);

  var velocity = new THREE.Vector3();
  var GRAVITY = -18;
  var keys = {};

  document.addEventListener('keydown', function (e) {
    keys[e.key.toLowerCase()] = true;
    if (e.key === ' ') { releaseHook(); }
  });
  document.addEventListener('keyup', function (e) {
    keys[e.key.toLowerCase()] = false;
  });

  // Camera orbit (drag to look)
  var yaw = 0, pitch = 0.22, dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('pointerup', function () { dragging = false; });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    yaw -= (e.clientX - lastX) * 0.005;
    pitch -= (e.clientY - lastY) * 0.005;
    pitch = Math.max(0.05, Math.min(1.2, pitch));
    lastX = e.clientX; lastY = e.clientY;
  });

  // Grapple hook: click/tap (not drag) raycasts to wall
  var raycaster = new THREE.Raycaster();
  var hooked = false, hookPoint = new THREE.Vector3();
  var lineGeom = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  var line = new THREE.Line(lineGeom, new THREE.LineBasicMaterial({ color: 0xff3333 }));
  line.visible = false;
  scene.add(line);

  function releaseHook() { hooked = false; line.visible = false; }

  var downX = 0, downY = 0;
  canvas.addEventListener('pointerdown', function (e) { downX = e.clientX; downY = e.clientY; });
  canvas.addEventListener('pointerup', function (e) {
    if (Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5) return; // was a drag
    var ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    var hits = raycaster.intersectObject(wall);
    if (hits.length) {
      hookPoint.copy(hits[0].point);
      hooked = true;
      line.visible = true;
      if (statusEl) statusEl.textContent = 'Grappled! Space to release.';
    }
  });

  var startBtn = document.getElementById('menuBtn');
  if (startBtn) startBtn.addEventListener('click', function () {
    if (statusEl) statusEl.textContent = 'WASD to move, drag to look, click the blue wall to grapple, Space releases.';
  });

  var clock = new THREE.Clock();
  var MAX_HOOK_DIST = 24;

  function animate() {
    requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.05);

    // Camera-relative movement on XZ
    var forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    var right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    var move = new THREE.Vector3();
    if (keys['w'] || keys['arrowup']) move.add(forward);
    if (keys['s'] || keys['arrowdown']) move.sub(forward);
    if (keys['d'] || keys['arrowright']) move.add(right);
    if (keys['a'] || keys['arrowleft']) move.sub(right);
    if (move.lengthSq() > 0) move.normalize().multiplyScalar(8 * dt);
    velocity.x += move.x * 10 * dt * (hooked ? 0.3 : 1);
    velocity.z += move.z * 10 * dt * (hooked ? 0.3 : 1);

    // Gravity
    velocity.y += GRAVITY * dt;

    // Hook spring: pull toward anchor, keeps swing
    if (hooked) {
      var toHook = new THREE.Vector3().subVectors(hookPoint, player.position);
      var dist = toHook.length();
      if (dist > MAX_HOOK_DIST) { releaseHook(); }
      else {
        toHook.normalize();
        velocity.addScaledVector(toHook, dist * 6 * dt);
        velocity.multiplyScalar(0.995);
      }
    } else {
      // Ground/air damping
      velocity.x *= 0.88; velocity.z *= 0.88;
    }

    player.position.addScaledVector(velocity, dt);

    // Floor collision + simple arena bounds
    if (player.position.y < 0.5) { player.position.y = 0.5; if (velocity.y < 0) velocity.y = 0; }
    player.position.x = Math.max(-19, Math.min(19, player.position.x));
    player.position.z = Math.max(-19, Math.min(19, player.position.z));

    // Keep line updated
    if (hooked) {
      var pts = line.geometry.attributes.position;
      pts.setXYZ(0, player.position.x, player.position.y, player.position.z);
      pts.setXYZ(1, hookPoint.x, hookPoint.y, hookPoint.z);
      pts.needsUpdate = true;
    }

    // Camera follow
    var camDist = 8;
    var camPos = new THREE.Vector3(
      player.position.x + Math.sin(yaw) * Math.cos(pitch) * camDist,
      player.position.y + Math.sin(pitch) * camDist + 1.5,
      player.position.z + Math.cos(yaw) * Math.cos(pitch) * camDist
    );
    camera.position.lerp(camPos, 0.15);
    camera.lookAt(player.position.x, player.position.y + 0.5, player.position.z);

    renderer.render(scene, camera);
  }

  resize();
  animate();
})();
