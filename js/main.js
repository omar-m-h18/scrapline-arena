// Scrapline Arena - 3D first-person robot physics arena shooter
// Uses global THREE (r160 UMD) from CDN three.min.js (no modules, works from file:// and GitHub Pages)
// v2: robot units (no living creatures), class-based smarter bots, Pulse weapon,
// grapple battery, scrap race, shadows/trim/minimap/compass/killfeed/hitmarker/vignette.

(function () {
  var canvas = document.getElementById('gameCanvas');
  var statusEl = document.getElementById('status');
  var overlayEl = document.getElementById('overlay');
  var playBtn = document.getElementById('playBtn');
  var menuBtn = document.getElementById('menuBtn');
  var crosshairEl = document.getElementById('crosshair');
  var leftHookDot = document.querySelector('.hook-dot.left');
  var rightHookDot = document.querySelector('.hook-dot.right');
  var hudHealthEl = document.getElementById('hudHealth');
  var hudWeaponEl = document.getElementById('hudWeapon');
  var hudSpeedEl = document.getElementById('hudSpeed');
  var hudChargeEl = document.getElementById('hudCharge');
  var hudScoreEl = document.getElementById('hudScore');
  var hudShieldEl = document.getElementById('hudShield');
  var streakHudEl = document.getElementById('streakHud');
  var streakNextEl = document.getElementById('streakNext');
  var dashStateEl = document.getElementById('dashState');
  var touchDashBtn = document.querySelector ? document.querySelector('.touch-btn[data-touch="dash"]') : null;

  // --- Designer-lane DOM contract (guarded: may be absent, never fatal) ---
  var minimapEl = document.getElementById('minimap');
  var minimapCtx = null;
  try { if (minimapEl && minimapEl.getContext) minimapCtx = minimapEl.getContext('2d'); } catch (e0) { minimapCtx = null; }
  var killfeedEl = document.getElementById('killfeed');
  var toastEl = document.getElementById('toast');
  var hitmarkerEl = document.getElementById('hitmarker');
  var damageVignetteEl = document.getElementById('damageVignette');
  var healthFillEl = document.getElementById('healthFill');
  var batteryFillEl = document.getElementById('batteryFill');
  var weaponSlotsEl = document.getElementById('weaponSlots');
  var sensRangeEl = document.getElementById('sensRange');
  var sensValEl = document.getElementById('sensVal');
  var fovRangeEl = document.getElementById('fovRange');
  var fovValEl = document.getElementById('fovVal');
  var qualityToggleEl = document.getElementById('qualityToggle');
  var qualitySelectEl = document.getElementById('qualitySelect');
  var qualityStatusEl = document.getElementById('qualityStatus');
  var resetLearningBtnEl = document.getElementById('resetLearningBtn');
  var difficultySelectEl = document.getElementById('difficultySelect');
  var fovKickToggleEl = document.getElementById('fovKickToggle');
  var hudScaleRangeEl = document.getElementById('hudScaleRange');
  var hudScaleValEl = document.getElementById('hudScaleVal');
  var reducedMotionToggleEl = document.getElementById('reducedMotionToggle');
  var shakeToggleEl = document.getElementById('shakeToggle');
  var resetKeysBtnEl = document.getElementById('resetKeysBtn');
  var hudFpsEl = document.getElementById('hudFps');
  var hudPingEl = document.getElementById('hudPing');
  var hudQualityEl = document.getElementById('hudQuality');
  var pauseRestartBtnEl = document.getElementById('pauseRestartBtn');
  var pauseRestartNoteEl = document.getElementById('pauseRestartNote');
  var arenaRootEl = null;
  try {
    arenaRootEl = (canvas && canvas.closest) ? canvas.closest('.arena') : null;
    if (!arenaRootEl) arenaRootEl = document.getElementsByClassName('arena')[0] || null;
  } catch (eArenaRoot) { arenaRootEl = null; }
  if (!arenaRootEl) arenaRootEl = document.getElementById('ui');
  var easyControlsToggleEl = document.getElementById('easyControlsToggle');
  var controlHintEl = document.getElementById('controlHint');
  var deathScreenEl = document.getElementById('deathScreen');
  var deathTitleEl = document.getElementById('deathTitle');
  var deathSubEl = document.getElementById('deathSub');
  var deathFillEl = document.getElementById('deathFill');
  var bossBannerEl = document.getElementById('bossBanner');
var bossBannerTitleEl = document.getElementById('bossBannerTitle');
var bossBannerSubEl = document.getElementById('bossBannerSub');
  var bossHudEl = document.getElementById('bossHud');
  var bossHudNameEl = document.getElementById('bossHudName');
  var bossHudPhaseEl = document.getElementById('bossHudPhase');
  var bossHudFillEl = document.getElementById('bossHudFill');
  var bossHudTicksEl = document.getElementById('bossHudTicks');
  var bossHudHintEl = document.getElementById('bossHudHint');
  var thirdPersonToggleEl = document.getElementById('thirdPersonToggle');
  var touchControlsEl = document.getElementById('touchControls');
  var touchStickEl = document.getElementById('touchStick');
  var touchStickKnobEl = document.getElementById('touchStickKnob');
  var modeArenaBtnEl = document.getElementById('modeArenaBtn');
  var modeRunBtnEl = document.getElementById('modeRunBtn');
  var modePursuitBtnEl = document.getElementById('modePursuitBtn');
  var runTimerEl = document.getElementById('runTimer');
  var runCheckpointEl = document.getElementById('runCheckpoint');
  var runSplitEl = document.getElementById('runSplit');
  var runCoresEl = document.getElementById('runCores');
  var runBestEl = document.getElementById('runBest');
  var runResultsEl = document.getElementById('runResults');
  var runResultTimeEl = document.getElementById('runResultTime');
  var runResultTitleEl = document.getElementById('runResultTitle');
  var runResultGradeEl = document.getElementById('runResultGrade');
  var runResultCoresEl = document.getElementById('runResultCores');
  var runResultBestEl = document.getElementById('runResultBest');
  var runRetryBtnEl = document.getElementById('runRetryBtn');
  var runArenaBtnEl = document.getElementById('runArenaBtn');
  var overlayKickerEl = document.getElementById('overlayKicker');
  var overlaySubEl = document.getElementById('overlaySub');
  var nextRingArrowEl = document.getElementById('nextRingArrow');
  var runResultGradeLabelEl = document.getElementById('runResultGradeLabel');
  var runResultNextEl = document.getElementById('runResultNext');
  var runResultSplitsEl = document.getElementById('runResultSplits');
  var runTotalStripEl = document.getElementById('runTotalStrip');
  var runLegacyBestEl = document.getElementById('runLegacyBest');
  var runGoalTextEl = document.getElementById('runGoalText');
  var speedStateEl = document.getElementById('speedState');
  var runResultTargetsEl = document.getElementById('runResultTargets');
  var runResultTotalEl = document.getElementById('runResultTotal');
  var runNextBtnEl = document.getElementById('runNextBtn');
  var runCoursesBtnEl = document.getElementById('runCoursesBtn');
  var runGradesEl = document.getElementById('runGrades');
  var tutorialBtnEl = document.getElementById('tutorialBtn');
  var tutorialNoteEl = document.getElementById('tutorialNote');
  var tutorialHudEl = document.getElementById('tutorialHud');
  var tutorialKickerEl = document.getElementById('tutorialKicker');
  var tutorialStepTitleEl = document.getElementById('tutorialStepTitle');
  var tutorialStepTextEl = document.getElementById('tutorialStepText');
  var tutorialProgressEl = document.getElementById('tutorialProgress');
  var tutorialProgressFillEl = document.getElementById('tutorialProgressFill');
  var tutorialSkipBtnEl = document.getElementById('tutorialSkipBtn');
  var tutorialRestartBtnEl = document.getElementById('tutorialRestartBtn');
  var tutorialArrowEl = document.getElementById('tutorialArrow');
  var matchHudEl = document.getElementById('matchHud');
  var matchTitleEl = document.getElementById('matchTitle');
  var matchYouFillEl = document.getElementById('matchYouFill');
  var matchUnitsFillEl = document.getElementById('matchUnitsFill');
  var matchYouScoreEl = document.getElementById('matchYouScore');
  var matchYouTargetEl = document.getElementById('matchYouTarget');
  var matchUnitsTargetEl = document.getElementById('matchUnitsTarget');
  var matchUnitsScoreEl = document.getElementById('matchUnitsScore');
  var compassEl = document.getElementById('compass');
  var compassCtx = null;
  try { if (compassEl && compassEl.getContext) compassCtx = compassEl.getContext('2d'); } catch (eCompassCtx) { compassCtx = null; }
  var enemyArrowEl = document.getElementById('enemyArrow');
  var winHeadingEl = document.getElementById('winHeading');
  var winResultLineEl = document.getElementById('winResultLine');
  var matchSubEl = document.getElementById('matchSub');
  var winResultsEl = document.getElementById('winResults');
  var winGradeLineEl = document.getElementById('winGradeLine');
  var winStatsEl = document.getElementById('winStats');
  var winFreeBtnEl = document.getElementById('winFreeBtn');
  var winRetryBtnEl = document.getElementById('winRetryBtn');
  var winMenuBtnEl = document.getElementById('winMenuBtn');
  var practiceToggleEl = document.getElementById('practiceToggle');
  var practiceHudEl = document.getElementById('practiceHud');
  var coachTipEl = document.getElementById('coachTip');
  var stageIntroEl = document.getElementById('stageIntro');
  var stageIntroTitleEl = document.getElementById('stageIntroTitle');
  var stageIntroGoalEl = document.getElementById('stageIntroGoal');
  var nextRingMarkerEl = document.getElementById('nextRingMarker');
  var stageIntroToken = 0;
  var nearProjTmp = new THREE.Vector3();
  var sfxToggleEl = document.getElementById('sfxToggle');
  var damageDirectionEl = document.getElementById('damageDirection');
  var lastHitBadgeEl = document.getElementById('lastHitBadge');
  var scoreboardEl = document.getElementById('scoreboard');
  var sbModeEl = document.getElementById('sbMode');
  var sbSubEl = document.getElementById('sbSub');
  var sbTimeEl = document.getElementById('sbTime');
  var sbArenaSectionEl = document.getElementById('sbArenaSection');
  var sbRunSectionEl = document.getElementById('sbRunSection');
  var sbYouSideEl = document.getElementById('sbYouSide');
  var sbUnitsSideEl = document.getElementById('sbUnitsSide');
  var sbYouScrapEl = document.getElementById('sbYouScrap');
  var sbUnitsScrapEl = document.getElementById('sbUnitsScrap');
  var sbKillsEl = document.getElementById('sbKills');
  var sbDeathsEl = document.getElementById('sbDeaths');
  var sbScoreEl = document.getElementById('sbScore');
  var sbHullEl = document.getElementById('sbHull');
  var sbChargeEl = document.getElementById('sbCharge');
  var sbWeaponEl = document.getElementById('sbWeapon');
  var sbBotRowsEl = document.getElementById('sbBotRows');
  var sbLastHitEl = document.getElementById('sbLastHit');
  var sbRunCourseEl = document.getElementById('sbRunCourse');
  var sbRunTimeEl = document.getElementById('sbRunTime');
  var sbRunRingEl = document.getElementById('sbRunRing');
  var sbRunCoresEl = document.getElementById('sbRunCores');
  var sbRunSentryEl = document.getElementById('sbRunSentry');
  var sbRunBestEl = document.getElementById('sbRunBest');
  var sbAudioStateEl = document.getElementById('sbAudioState');
  var overlayArenaKicker = overlayKickerEl ? overlayKickerEl.textContent : '';
  var overlayArenaSub = overlaySubEl ? overlaySubEl.textContent : '';

  // Cache weapon slot elements once (updateHUD used to querySelectorAll every tick)
  var cachedWeaponSlots = [];
  try {
    if (weaponSlotsEl && weaponSlotsEl.querySelectorAll) {
      var slotNodes = weaponSlotsEl.querySelectorAll('.weapon-slot');
      for (var csi = 0; csi < slotNodes.length; csi++) {
        cachedWeaponSlots.push({
          el: slotNodes[csi],
          weapon: slotNodes[csi].getAttribute ? slotNodes[csi].getAttribute('data-weapon') : null,
          ammoEl: slotNodes[csi].querySelector ? slotNodes[csi].querySelector('.slot-ammo') : null,
          lockEl: slotNodes[csi].querySelector ? slotNodes[csi].querySelector('.slot-lock') : null
        });
      }
    }
  } catch (eSlot) { cachedWeaponSlots = []; }

  function isEasyControls() {
    return easyControlsToggleEl ? !!easyControlsToggleEl.checked : true;
  }

  // Tappable weapon slots (touch + mouse): equip if owned, else flash the locked hint
  if (weaponSlotsEl) {
    weaponSlotsEl.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== weaponSlotsEl) {
        if (node.getAttribute && node.getAttribute('data-weapon')) {
          var wtap = node.getAttribute('data-weapon');
          if (ownedWeapons[wtap]) {
            equipWeapon(wtap);
          } else if (typeof lockedWeaponHint === 'function') {
            hintFlashText = lockedWeaponHint(wtap);
            hintFlashUntil = simNow + 1.5;
            setText(controlHintEl, hintFlashText);
          }
          break;
        }
        node = node.parentNode;
      }
    });
  }

  function setText(el, txt) {
    if (el && el._lastText !== txt) {
      el.textContent = txt;
      el._lastText = txt;
    }
  }

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  if (typeof THREE === 'undefined' || !canvas) {
    setStatus('Unable to start: 3D engine or canvas unavailable.');
    return;
  }

  // Antialias is init-time only: decide BEFORE creating the renderer from detection
  // (throwaway-probe GPU string is cached in detectVotes() and reused by detectInitialTier).
  var cachedDetectVotes = null;
  var preDetectVotes = detectVotes();
  var preDetectedTier = tierFromVotes(preDetectVotes);
  var rendererAntialiasCreated = !(preDetectedTier === 'low' || preDetectVotes.weak >= 1);

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: rendererAntialiasCreated });
  } catch (err) {
    setStatus('WebGL is unavailable in this browser.');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  // --- Graphics upgrade: color space, tone mapping, soft shadows ---
  if (THREE.SRGBColorSpace !== undefined && renderer.outputColorSpace !== undefined) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14182e);
  scene.fog = new THREE.Fog(0x14182e, 55, 165);
  var arenaFog = scene.fog; // low tiers detach scene.fog (no per-fragment fog cost)

  var camera = new THREE.PerspectiveCamera(78, 1, 0.1, 220);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    if (w <= 0 || h <= 0) return;
    renderer.setSize(w, h, false);
    resizePendingRender = true;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // Change the drawing-buffer scale with exactly ONE canvas reallocation.
  // renderer.setPixelRatio() already calls setSize() internally; calling
  // resize() afterwards used to reallocate the WebGL drawing buffer a second
  // time on every dynamic-resolution step (a large frame hitch on weak GPUs).
  function setRenderScale(scale) {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(scale);
    if (w > 0 && h > 0) {
      if (renderer.domElement.width !== Math.round(w * scale) || renderer.domElement.height !== Math.round(h * scale)) {
        renderer.setSize(w, h, false);
      }
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resizePendingRender = true;
  }

  // Lighting (dir light casts the one shadow map over the 48x48 arena; size per tier)
  var hemiLight = new THREE.HemisphereLight(0xaecbff, 0x262b44, 1.05);
  scene.add(hemiLight);
  var dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
  dirLight.position.set(18, 32, 14);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  dirLight.shadow.camera.left = -56;
  dirLight.shadow.camera.right = 56;
  dirLight.shadow.camera.top = 56;
  dirLight.shadow.camera.bottom = -56;
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 130;
  dirLight.shadow.bias = -0.0005;
  if (dirLight.shadow.camera.updateProjectionMatrix) dirLight.shadow.camera.updateProjectionMatrix();
  scene.add(dirLight);
  scene.add(dirLight.target);
  var fillLight = new THREE.DirectionalLight(0x66aaff, 0.35);
  fillLight.position.set(-18, 12, -16);
  scene.add(fillLight);

  // Constants
  var ARENA_HALF = 24;
  var currentVariantIslands = false;
  var spawnZ = ARENA_HALF - 8;
  var WALL_HEIGHT = 14;
  var GRAVITY = -24;
  // Wallride (run mode + tutorial exception): ride a wall at speed, jump off it.
  var WALLRIDE_GRAVITY_SCALE = 0.22;
  var WALLRIDE_ENTRY_SPEED = 7;
  var WALLRIDE_REENTRY_SPEED = 10;
  var WALLRIDE_EXIT_SPEED = 4.5;
  var WALLRIDE_STICK_ACCEL = 6;
  var WALLRIDE_GRACE_SECS = 0.12;
  var WALLRIDE_TILT_RAD = 0.21;
  var WALLRIDE_JUMP_BOOST = 10;
  var ARENA_GRAVITY = -18;
  var GROUND_ACCEL = 62;
  var AIR_ACCEL = 24;
  var JUMP_SPEED = 9.0;
  // Grapple constants: Arena is tuned calmer for controllable swings;
  // Gauntlet Run keeps its faster speedrun tuning (pull 46 / reel 18 / boost 9.5 / spring 18).
  var MAX_HOOK_DIST = 45;
  var arenaHookRange = 45;
  function currentHookRange() {
    return (gameMode === 'run' || gameMode === 'pursuit') ? 45 : arenaHookRange;
  }
  var HOOK_PULL_ACCEL = 22;         // Arena pull accel (was 26)
  var HOOK_REEL_SPEED = 7.5;        // Arena reel speed (was 9)
  var HOOK_JUMP_BOOST = 6.4;        // Arena hook-jump upward boost (was 7.2)
  var HOOK_TANG_FACTOR = 0.20;      // Arena tangential release momentum factor (was 0.35)
  var HOOK_TANG_CAP = 3.5;          // Arena tangential release speed cap m/s (was 6)
  var HOOK_STRETCH_SPRING = 12;     // Arena taut-rope stretch spring (was 18)
  var HOOK_BOT_TUG = 14;            // Arena tug on attached rival unit (was 18)
  var HOOK_ATTACH_SLACK = 0.92;     // Arena attach restLength ratio (was 0.88)
  var HOOK_MAX_HSPEED = 22;         // Soft horizontal speed cap while hooked (m/s)
  var MAX_HSPEED_ARENA = 12;        // Non-hook horizontal soft cap in arena (m/s)
  var MAX_HSPEED_RUN = 22;          // Non-hook horizontal speed cap in gauntlet/pursuit (m/s)
  var MAX_VSPEED_PLAYER = 30;       // Vertical speed cap for the player (m/s)
  // Gauntlet/pursuit now share the arena grapple constants above (one tuning for all modes).
  var LOOK_SENS_BASE = 0.0024;
  var lookSens = LOOK_SENS_BASE; // settings multiplier applied by sens slider
  var PLAYER_HALF_W = 0.45;
  var PLAYER_HALF_D = 0.45;
  var PLAYER_HALF_H = 0.9;
  var EYE_OFFSET = 0.65;
  var HOOK_COST = 12; // grapple battery cost per shot

  // --- Adaptive quality tiers (low-end performance) ---
  var QUALITY_STORAGE_KEY = 'scraplineQuality.v1';
  var QUALITY_TIERS = {
    high: { pixelRatioCap: 1.5, shadows: true, shadowSize: 1024, botPartsCastShadow: true, fogFar: 165, far: 260, crosshairRate: 0.08, minimapRate: 0.10, toneMapping: true, label: 'High' },
    balanced: { pixelRatioCap: 1.25, shadows: true, shadowSize: 512, botPartsCastShadow: false, fogFar: 140, far: 220, crosshairRate: 0.12, minimapRate: 0.14, toneMapping: true, label: 'Balanced' },
    // Manual "Low" now actually reaches a sub-native render scale. Previously it
    // rendered at 1.0x and only the Auto governor could drop to 0.75x, so players
    // who picked Low by hand got the weakest possible result on weak GPUs.
    low: { pixelRatioCap: 0.8, shadows: false, shadowSize: 0, botPartsCastShadow: false, fogFar: 110, far: 180, crosshairRate: 0.16, minimapRate: 0.20, toneMapping: false, label: 'Low' },
    low075: { pixelRatioCap: 0.65, shadows: false, shadowSize: 0, botPartsCastShadow: false, fogFar: 100, far: 165, crosshairRate: 0.20, minimapRate: 0.25, toneMapping: false, label: 'Low 0.65x' },
    performance: { pixelRatioCap: 0.5, shadows: false, shadowSize: 0, botPartsCastShadow: false, fogFar: 90, far: 150, crosshairRate: 0.25, minimapRate: 0.30, toneMapping: false, label: 'Performance' }
  };
  var QUALITY_LADDER = ['high', 'balanced', 'low', 'low075', 'performance'];
  // Dynamic resolution: render scale floats inside [0.4, tier cap] based on the
  // measured frame time, so combat spikes recover without a tier change.
  var dynScale = 1;
  var dynLastEvalAt = 0;
  var dynLastChangeAt = 0;
  var govMedianMs = 0;
  var dynBadVotes = 0;
  var dynGoodVotes = 0;
  var govDownVotes = 0;
  var currentTier = 'high';
  var qualityMode = 'auto'; // 'auto' | 'high' | 'balanced' | 'low' (from #qualitySelect)
  var detectedTier = 'high';
  var crosshairRate = 0.08;
  var minimapRate = 0.10;
  var botPartMeshes = [];
  var lambertSwapMeshes = [];
  var lambertCache = {};
  var trimBasicCache = {};
  // Shared bot geometry/material caches: identical bots reuse one BufferGeometry
  // and material instance instead of allocating a fresh set per bot.
  var botGeomCache = {};
  var botMatCache = {};
  function boxGeom(w, h, d) {
    var k = 'b:' + w + ':' + h + ':' + d;
    var g = botGeomCache[k];
    if (!g) { g = new THREE.BoxGeometry(w, h, d); botGeomCache[k] = g; }
    return g;
  }
  function cylGeom(rt, rb, h, seg) {
    var k = 'c:' + rt + ':' + rb + ':' + h + ':' + seg;
    var g = botGeomCache[k];
    if (!g) { g = new THREE.CylinderGeometry(rt, rb, h, seg); botGeomCache[k] = g; }
    return g;
  }
  function sphereGeom(r, ws, hs) {
    var k = 's:' + r + ':' + ws + ':' + hs;
    var g = botGeomCache[k];
    if (!g) { g = new THREE.SphereGeometry(r, ws, hs); botGeomCache[k] = g; }
    return g;
  }
  function botMat(key, make) {
    var m = botMatCache[key];
    if (!m) { m = make(); botMatCache[key] = m; }
    return m;
  }
  function tierUsesLambert(t) {
    return t === 'low' || t === 'low075' || t === 'performance';
  }
  // Merge primitive geometries (each with a baked local transform) into one
  // BufferGeometry so an articulated part can render in a few draw calls
  // instead of one per box. Only position+normal are kept (no textured mats).
  var _mergeMat4 = new THREE.Matrix4();
  var _mergeQuat = new THREE.Quaternion();
  var _mergeEuler = new THREE.Euler();
  var _mergePos = new THREE.Vector3();
  var _mergeScale = new THREE.Vector3(1, 1, 1);
  function mergePartGeoms(entries) {
    var posArrays = [], normArrays = [], total = 0;
    for (var mi = 0; mi < entries.length; mi++) {
      var e = entries[mi];
      var g = e.geom.index ? e.geom.toNonIndexed() : e.geom.clone();
      _mergeEuler.set(e.rx || 0, e.ry || 0, e.rz || 0);
      _mergeQuat.setFromEuler(_mergeEuler);
      _mergePos.set(e.x || 0, e.y || 0, e.z || 0);
      _mergeScale.set(e.sx || 1, e.sy || 1, e.sz || 1);
      _mergeMat4.compose(_mergePos, _mergeQuat, _mergeScale);
      g.applyMatrix4(_mergeMat4);
      var pa = g.attributes.position.array;
      var na = g.attributes.normal ? g.attributes.normal.array : null;
      posArrays.push(pa);
      normArrays.push(na);
      total += pa.length;
      g.dispose();
    }
    var pos = new Float32Array(total);
    var norm = new Float32Array(total);
    var off = 0;
    for (var pi = 0; pi < posArrays.length; pi++) {
      pos.set(posArrays[pi], off);
      if (normArrays[pi]) norm.set(normArrays[pi], off);
      off += posArrays[pi].length;
    }
    var out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    out.computeBoundingSphere();
    out.computeBoundingBox();
    return out;
  }
  var govEmaMs = 16.7;
  var fpsHudTimer = 0;
  var pingTimerId = null;
  var pingInFlight = false;
  var pingSamples = [];
  var resetLearningInFlight = false;
  var heapBaseBytes = 0;
  var restartKeyArmedAt = 0;
  var restartKeyTimer = null;
  var govAccum = 0;
  var govUpVotes = 0;
  var lastGovStepAt = 0;
  var govLastNow = 0;
  var govPlayTime = 0;
  var govManualLowVotes = 0;
  var sessionTierFloorIdx = 0;
  var govWindowFrames = [];
  var baselineSamples = [];
  var sessionBaselineFps = 0;
  var lastDriftCheckAt = 0;
  var driftLowVotes = 0;
  var lastGoodRecorded = false;
  var fastLaneLowFrames = 0;
  var longtaskCount = 0;
  try {
    if (window.PerformanceObserver) {
      var ltObserver = new window.PerformanceObserver(function (ltList) {
        try { longtaskCount += ltList.getEntries().length; } catch (eLtEntries) {}
      });
      ltObserver.observe({ entryTypes: ['longtask'] });
    }
  } catch (eLtObs) { /* longtask signal unsupported */ }
  var probeRenderedCount = 0;
  var probeTier = null;
  var directorData = { detectedTier: null, lastGoodTier: null, lastResolvedTier: null, lastSessionMedianFps: null, manualMode: null };
  var qualityStatusReason = '';
  var batteryCapActive = false;
  var renderedFrameCount = 0;
  var lockFallback = false;
  var lockRequestAt = 0;
  var lockRetryPending = false;
  var probeFrameCount = 0;
  var probeDts = [];
  var probeDone = false;
  var lastProbeNow = 0;
  var pausedFrameCount = 0;
  var resizePendingRender = false;
  var lastHealthWidthPct = -1;
  var lastBatteryWidthPct = -1;
  // HUD dirty-check state (Module 24): DOM class/style writes only on change.
  var hudShieldShownState = null;
  var lastBattLowState = null;
  var lastBattCritState = null;
  var lastChargeLowState = null;
  var lastChargeCritState = null;
  var lastVignetteLowState = null;
  var lastLeftHookActiveState = null;
  var lastRightHookActiveState = null;
  var lastDashReadyState = null;

  // Arena geometry & colliders: three prebuilt variants (classic/foundry/spire).
  // All groups stay in the scene; applyArenaVariant() toggles visibility and
  // swaps the active collider/LOS/grapple arrays (no destroy/rebuild at runtime).
  var colliders = [];
  // Uniform XZ collision grid (spatial hash): collider queries become cell lookups
  // instead of full-array scans. Rebuilt whenever `colliders` changes.
  var COLLIDER_GRID_CELL = 8;
  var colliderGrid = null;
  var colliderGridStamp = 0;
  var colliderQueryScratch = [];
  var floorMesh = null;
  var activeZoneIdx = null;
  var colliderMeshes = [];
  var grappleTargets = [];
  var botGrappleMeshes = [];
  var jumpPads = [];
  var holoRings = [];
  var ARENA_VARIANTS = {};
  var ARENA_STORAGE_KEY = 'scraplineArenaVariant.v1';
  var selectedArenaVariantId = 'classic';
  var activeArenaVariantId = 'classic';

  var ARENA_VARIANT_DEFS = window.SCRAPLINE_ARENA_VARIANT_DEFS || {};
  if (!ARENA_VARIANT_DEFS.classic) {
    console.error('Arena variant data missing — check levels/arena-variants.json');
  }

  function loadArenaVariantId() {
    try {
      var rawArenaId = window.localStorage ? window.localStorage.getItem(ARENA_STORAGE_KEY) : null;
      if (rawArenaId && ARENA_VARIANT_DEFS[rawArenaId]) return rawArenaId;
    } catch (eArenaLoad) { /* default classic */ }
    return 'classic';
  }

  // trimColor (optional 9th arg): thin emissive strip along the block's top edge.
  // parent (10th arg, default scene); collector (11th arg): per-variant
  // {colliders, losMeshes, grappleMeshes} buckets instead of the global arrays.
  function addBoxBlock(x, y, z, w, h, d, color, grappleable, trimColor, parent, collector) {
    var targetParent = parent || scene;
    var mat = new THREE.MeshStandardMaterial({
      color: color,
      roughness: 0.6,
      metalness: 0.15
    });
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    registerLambertMesh(mesh, false);
    targetParent.add(mesh);

    if (trimColor !== undefined && trimColor !== null) {
      var trimMat = new THREE.MeshStandardMaterial({
        color: 0x111827,
        emissive: trimColor,
        emissiveIntensity: 1.15,
        roughness: 0.4
      });
      var trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.14, d + 0.14), trimMat);
      trim.position.set(x, y + h * 0.5 + 0.07, z);
      trim.receiveShadow = true;
      trim.matrixAutoUpdate = false;
      trim.updateMatrix();
      registerLambertMesh(trim, true);
      targetParent.add(trim);
      if (collector) {
        if (!collector.trimMeshes) collector.trimMeshes = [];
        collector.trimMeshes.push(trim);
      }
    }

    var blockCollider = {
      minX: x - w * 0.5,
      maxX: x + w * 0.5,
      minY: y - h * 0.5,
      maxY: y + h * 0.5,
      minZ: z - d * 0.5,
      maxZ: z + d * 0.5,
      mesh: mesh
    };
    if (collector) {
      collector.colliders.push(blockCollider);
      collector.losMeshes.push(mesh);
      if (grappleable !== false) collector.grappleMeshes.push(mesh);
    } else {
      colliders.push(blockCollider);
      if (grappleable !== false) {
        grappleTargets.push(mesh);
      }
    }
    return mesh;
  }

  function createVariantHoloRing(parent, ringsOut, x, y, z, radius, colorHex) {
    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.09, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x082f3a, emissive: colorHex, emissiveIntensity: 1.5, roughness: 0.3 })
    );
    ring.position.set(x, y, z);
    ring.rotation.x = Math.PI / 2.4;
    parent.add(ring);
    ringsOut.push({ mesh: ring, baseY: y, phase: Math.random() * Math.PI * 2 });
    return ring;
  }

  // Merge static variant box meshes (blocks, walls, islands, trims) that share a
  // material color into one mesh per color. Cuts ~50-60 draw calls per arena
  // variant while keeping every collider's mesh reference valid for LOS/grapple.
  function mergeStaticBoxes(group, collector) {
    if (!collector) return;
    var replacements = [];
    function doMerge(list, isTrim) {
      if (!list || !list.length) return;
      var buckets = [];
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (!m || !m.geometry || m.geometry.type !== 'BoxGeometry') continue;
        if (m.rotation.x || m.rotation.y || m.rotation.z) continue;
        var cHex = m.material && m.material.color ? m.material.color.getHex() : 0;
        var bucket = null;
        for (var b = 0; b < buckets.length; b++) {
          if (buckets[b].cHex === cHex) { bucket = buckets[b]; break; }
        }
        if (!bucket) { bucket = { cHex: cHex, entries: [], meshes: [] }; buckets.push(bucket); }
        bucket.entries.push({ geom: m.geometry, x: m.position.x, y: m.position.y, z: m.position.z });
        bucket.meshes.push(m);
      }
      for (var bi2 = 0; bi2 < buckets.length; bi2++) {
        var bk = buckets[bi2];
        if (bk.meshes.length < 2) continue;
        var first = bk.meshes[0];
        var mergedMat = first.material.clone ? first.material.clone() : first.material;
        var mergedMesh = new THREE.Mesh(mergePartGeoms(bk.entries), mergedMat);
        mergedMesh.castShadow = !isTrim;
        mergedMesh.receiveShadow = true;
        mergedMesh.frustumCulled = false;
        mergedMesh.matrixAutoUpdate = false;
        mergedMesh.updateMatrix();
        for (var r = 0; r < bk.meshes.length; r++) {
          var om = bk.meshes[r];
          group.remove(om);
          var li = lambertSwapMeshes.indexOf(om);
          if (li >= 0) lambertSwapMeshes.splice(li, 1);
          if (om.geometry && om.geometry.dispose) om.geometry.dispose();
          replacements.push({ from: om, to: mergedMesh });
        }
        registerLambertMesh(mergedMesh, isTrim);
        group.add(mergedMesh);
      }
    }
    doMerge(collector.losMeshes.slice(), false);
    doMerge(collector.trimMeshes || [], true);
    function remap(m) {
      for (var ri = 0; ri < replacements.length; ri++) {
        if (replacements[ri].from === m) return replacements[ri].to;
      }
      return m;
    }
    function remapList(arr) {
      var out = [];
      for (var ai = 0; ai < arr.length; ai++) {
        var rm = remap(arr[ai]);
        if (out.indexOf(rm) < 0) out.push(rm);
      }
      return out;
    }
    collector.losMeshes = remapList(collector.losMeshes);
    collector.grappleMeshes = remapList(collector.grappleMeshes);
    for (var ci = 0; ci < collector.colliders.length; ci++) {
      if (collector.colliders[ci].mesh) collector.colliders[ci].mesh = remap(collector.colliders[ci].mesh);
    }
    collector.trimMeshes = [];
  }

  // ---- Realistic arena dressing (art-pass layer; never touches colliders) ----
  // Data lives in levels/arena-variants.json under `realism`: theme name,
  // procedural floor texture kind, prop recipes and (island maps) a visual
  // liquid plane. Everything here is decorative: no colliders, no LOS meshes,
  // no grapple targets, and every prop/skin batch merges per colour so the
  // draw-call budget stays roughly unchanged.
  var REAL_COLORS = {
    steel: 0x565b61, steelDark: 0x3c4045, steelLight: 0x7f858b,
    concrete: 0x8a8b86, concreteDark: 0x63666a,
    rust: 0x7c3a2e, rustDark: 0x633023,
    hazard: 0xc8a52e, orange: 0xc96a20,
    black: 0x222426, white: 0xb9b6a9,
    blue: 0x3e5c6e, olive: 0x596b4a, wood: 0x7a6448,
    dirtDark: 0x5a4730
  };
  var floorTexCache = {};
  function _rgba(hex, a) {
    return 'rgba(' + ((hex >> 16) & 255) + ',' + ((hex >> 8) & 255) + ',' + (hex & 255) + ',' + a + ')';
  }
  // 128x128 procedural surface texture generated once per kind+base colour.
  // Base colour is baked into the canvas; the floor material runs white so the
  // texture carries the tint. Tiles via RepeatWrapping (repeat set per arena).
  function makeFloorTexture(kind, baseHex) {
    var key = kind + ':' + baseHex;
    if (floorTexCache[key]) return floorTexCache[key];
    if (typeof document === 'undefined') return null;
    var size = 128;
    var cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return null;
    var seed = (baseHex % 2147483) + 1337;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    ctx.fillStyle = _rgba(baseHex, 1);
    ctx.fillRect(0, 0, size, size);
    var i, x, y, x2, y2;
    if (kind === 'asphalt') {
      // High-contrast asphalt: aggregate speckle, lighter worn patches, dark
      // tar patches, cracks and two tar seams so the floor reads clearly and
      // shows motion even on Low/Performance tiers with tone mapping off.
      for (i = 0; i < 1800; i++) {
        x = Math.floor(rnd() * size); y = Math.floor(rnd() * size);
        ctx.fillStyle = rnd() < 0.5 ? _rgba(0x000000, 0.10 + rnd() * 0.22) : _rgba(0xffffff, 0.07 + rnd() * 0.16);
        ctx.fillRect(x, y, 1 + (rnd() < 0.3 ? 1 : 0), 1 + (rnd() < 0.15 ? 1 : 0));
      }
      for (i = 0; i < 6; i++) {
        ctx.fillStyle = _rgba(0x000000, 0.16 + rnd() * 0.14);
        ctx.beginPath();
        ctx.ellipse(rnd() * size, rnd() * size, 7 + rnd() * 16, 4 + rnd() * 10, rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      for (i = 0; i < 5; i++) {
        ctx.fillStyle = _rgba(0xffffff, 0.08 + rnd() * 0.08);
        ctx.beginPath();
        ctx.ellipse(rnd() * size, rnd() * size, 8 + rnd() * 18, 5 + rnd() * 10, rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = _rgba(0x000000, 0.38);
      ctx.lineWidth = 1.4;
      for (i = 0; i < 5; i++) {
        ctx.beginPath();
        x = rnd() * size; y = rnd() * size;
        ctx.moveTo(x, y);
        for (var sg = 0; sg < 6; sg++) { x += (rnd() - 0.5) * 20; y += rnd() * 11; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.strokeStyle = _rgba(0x000000, 0.34);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.33); ctx.lineTo(size, size * 0.33);
      ctx.moveTo(size * 0.68, 0); ctx.lineTo(size * 0.68, size);
      ctx.stroke();
    } else if (kind === 'concrete') {
      for (i = 0; i < 700; i++) {
        x = Math.floor(rnd() * size); y = Math.floor(rnd() * size);
        ctx.fillStyle = rnd() < 0.5 ? _rgba(0x000000, 0.04 + rnd() * 0.09) : _rgba(0xffffff, 0.03 + rnd() * 0.07);
        ctx.fillRect(x, y, 1 + (rnd() < 0.25 ? 1 : 0), 1);
      }
      for (i = 0; i < 4; i++) {
        ctx.fillStyle = _rgba(0x000000, 0.07 + rnd() * 0.08);
        ctx.beginPath();
        ctx.ellipse(rnd() * size, rnd() * size, 8 + rnd() * 16, 5 + rnd() * 10, rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      // expansion joints (tile seams)
      ctx.strokeStyle = _rgba(0x000000, 0.30);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(size, 0);
      ctx.moveTo(0, size * 0.5); ctx.lineTo(size, size * 0.5);
      ctx.moveTo(0, 0); ctx.lineTo(0, size);
      ctx.moveTo(size * 0.5, 0); ctx.lineTo(size * 0.5, size);
      ctx.stroke();
    } else if (kind === 'dirt') {
      for (i = 0; i < 800; i++) {
        x = Math.floor(rnd() * size); y = Math.floor(rnd() * size);
        ctx.fillStyle = rnd() < 0.55 ? _rgba(0x000000, 0.05 + rnd() * 0.10) : _rgba(0xffffff, 0.03 + rnd() * 0.09);
        ctx.fillRect(x, y, 1 + (rnd() < 0.35 ? 1 : 0), 1);
      }
      // pebbles
      for (i = 0; i < 34; i++) {
        ctx.fillStyle = rnd() < 0.5 ? _rgba(0x000000, 0.14) : _rgba(0xffffff, 0.12);
        ctx.beginPath();
        ctx.arc(rnd() * size, rnd() * size, 1 + rnd() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      // haul-road ruts
      ctx.strokeStyle = _rgba(0x000000, 0.18);
      ctx.lineWidth = 3;
      for (i = 0; i < 2; i++) {
        ctx.beginPath();
        x = rnd() * size; y = 0;
        ctx.moveTo(x, y);
        for (var rg = 0; rg < 8; rg++) { x += (rnd() - 0.5) * 10; y += size / 8; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      // faint lighter strata bands
      for (i = 0; i < 3; i++) {
        ctx.fillStyle = _rgba(0xffffff, 0.06);
        y = rnd() * size;
        ctx.fillRect(0, y, size, 2 + Math.floor(rnd() * 3));
      }
    } else if (kind === 'grate') {
      // steel decking / grating
      ctx.strokeStyle = _rgba(0x000000, 0.34);
      ctx.lineWidth = 2;
      for (i = 0; i < size; i += 16) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
      }
      ctx.strokeStyle = _rgba(0xffffff, 0.10);
      ctx.lineWidth = 1;
      for (i = 4; i < size; i += 16) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
      }
    } else if (kind === 'water') {
      // Sea / river surface: broad tonal bands, curved wave crests with dark
      // troughs underneath and foam specks. High contrast so the island base
      // plane reads as a clearly visible floor surface instead of empty void.
      var wb, wy;
      for (wb = 0; wb < 12; wb++) {
        wy = Math.floor(wb * size / 12) + rnd() * 2;
        ctx.fillStyle = wb % 2 ? _rgba(0xffffff, 0.08) : _rgba(0x000000, 0.12);
        ctx.fillRect(0, wy, size, 3 + Math.floor(rnd() * 5));
      }
      for (i = 0; i < 30; i++) {
        var wx = rnd() * size, wyy = rnd() * size, ww = 10 + rnd() * 22;
        ctx.strokeStyle = _rgba(0xffffff, 0.16 + rnd() * 0.18);
        ctx.lineWidth = 1 + (rnd() < 0.4 ? 1 : 0);
        ctx.beginPath();
        ctx.moveTo(wx - ww / 2, wyy);
        ctx.quadraticCurveTo(wx, wyy - 4 - rnd() * 4, wx + ww / 2, wyy);
        ctx.stroke();
        ctx.strokeStyle = _rgba(0x000000, 0.18 + rnd() * 0.14);
        ctx.beginPath();
        ctx.moveTo(wx - ww / 2, wyy + 3);
        ctx.quadraticCurveTo(wx, wyy + 7 + rnd() * 3, wx + ww / 2, wyy + 3);
        ctx.stroke();
      }
      for (i = 0; i < 70; i++) {
        ctx.fillStyle = _rgba(0xffffff, 0.20 + rnd() * 0.22);
        ctx.fillRect(Math.floor(rnd() * size), Math.floor(rnd() * size), 2 + (rnd() < 0.3 ? 2 : 0), 1);
      }
    }
    var tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    if (THREE.SRGBColorSpace !== undefined) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 1;
    floorTexCache[key] = tex;
    return tex;
  }

  // Solid collision footprints for the realistic props (local boxes
  // [cx, cy, cz, w, h, d], rotated around Y by the prop's rotY at placement).
  // Decorative-only props (rebar spikes, crane booms overhead) have no entry.
  // Without these the props were pure set dressing and the player walked
  // straight through containers, cabins, tanks and boulders.
  var ARENA_PROP_HITBOXES = {
    gantryCrane: function (a, b) {
      var span = (typeof a === 'number' && a > 0) ? a : 12;
      var H = (typeof b === 'number' && b > 0) ? b : 24;
      return [[-span, H * 0.5, 0, 1.5, H, 1.5], [span, H * 0.5, 0, 1.5, H, 1.5]];
    },
    containerStack: function (a, b) {
      var levels = (typeof a === 'number' && a >= 1) ? Math.min(6, Math.floor(a)) : 2;
      return [[0, levels * 1.31, 0, 6.2, levels * 2.62, 2.56]];
    },
    drumCluster: function (a, b) { return [[0, 0.46, 0.15, 1.96, 0.92, 1.15]]; },
    tireStack: function (a, b) {
      var count = (typeof a === 'number' && a >= 1) ? Math.min(6, Math.floor(a)) : 4;
      return [[0, count * 0.115, 0, 1.15, count * 0.23, 1.15]];
    },
    officeCabin: function (a, b) {
      var W = (typeof a === 'number' && a > 0) ? a : 6;
      var D = (typeof b === 'number' && b > 0) ? b : 3;
      return [[0, 1.4, 0, W + 0.2, 2.8, D + 0.2]];
    },
    pole: function (a, b) {
      var H = (typeof a === 'number' && a > 0) ? a : 9;
      return [[0, H * 0.5, 0, 0.5, H, 0.5]];
    },
    railCar: function (a, b) {
      var L = (typeof a === 'number' && a > 0) ? a : 10;
      return [[0, 2.3, 0, L + 0.3, 4.6, 3.0]];
    },
    furnaceTower: function (a, b) {
      var W = (typeof a === 'number' && a > 0) ? a : 8;
      var H = (typeof b === 'number' && b > 0) ? b : 28;
      return [[0, H * 0.5, 0, W * 2.0, H, W]];
    },
    chimney: function (a, b) {
      var H = (typeof a === 'number' && a > 0) ? a : 26;
      var R = (typeof b === 'number' && b > 0) ? b : 1.2;
      return [[0, H * 0.5, 0, R * 2.3, H, R * 2.3]];
    },
    silo: function (a, b) {
      var R = (typeof a === 'number' && a > 0) ? a : 2.2;
      var H = (typeof b === 'number' && b > 0) ? b : 8;
      return [[0, (H + 2) * 0.5, 0, R * 2.2, H + 2, R * 2.2]];
    },
    storageTank: function (a, b) {
      var L = (typeof a === 'number' && a > 0) ? a : 7;
      var R = (typeof b === 'number' && b > 0) ? b : 1.25;
      return [[0, R + 0.3, 0, L, R * 2 + 0.6, R * 2 + 0.1]];
    },
    pipeRun: function (a, b) {
      var L = (typeof a === 'number' && a > 0) ? a : 8;
      var H = (typeof b === 'number' && b > 0) ? b : 1.2;
      return [[0, (H + 0.6) * 0.5, 0.15, L, H + 0.6, 1.25]];
    },
    ladle: function (a, b) {
      var R = (typeof a === 'number' && a > 0) ? a : 1.0;
      return [[0, 0.82, 0, R * 2.1, 1.72, R * 2.1]];
    },
    excavator: function (a, b) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      return [[-0.4 * S, 1.25 * S, 0, 5.4 * S, 2.5 * S, 2.5 * S], [3.9 * S, 3.9 * S, 0, 1.4 * S, 1.4 * S, 1.4 * S]];
    },
    haulTruck: function (a, b) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      return [[0, 1.35 * S, 0, 6.5 * S, 2.7 * S, 2.7 * S]];
    },
    conveyor: function (a, b) {
      var L = (typeof a === 'number' && a > 0) ? a : 14;
      var H = (typeof b === 'number' && b > 0) ? b : 2.4;
      return [[0, H, 0, L, 0.6, 1.25]];
    },
    boulder: function (a, b) {
      var S = (typeof a === 'number' && a > 0) ? a : 1.4;
      return [[0, S * 0.38, 0, S * 1.58, S * 0.78, S * 1.46]];
    },
    helipad: function (a, b) {
      var R = (typeof a === 'number' && a > 0) ? a : 3.2;
      return [[0, 0.02, 0, R * 1.94, 0.08, R * 1.94]];
    },
    derrickTower: function (a, b) {
      var W = (typeof a === 'number' && a > 0) ? a : 4.2;
      var H = (typeof b === 'number' && b > 0) ? b : 30;
      return [[0, H * 0.5, 0, W * 1.9, H, W * 1.9]];
    },
    flareBoom: function (a, b) {
      var H = (typeof b === 'number' && b > 0) ? b : 16;
      return [[0, H * 0.5, 0, 1.5, H, 1.5]];
    },
    roadway: function (a, b) {
      var L = (typeof a === 'number' && a > 0) ? a : 11.5;
      var Wd = (typeof b === 'number' && b > 0) ? b : 11.5;
      return [[0, 0.03, 0, L, 0.065, Wd]];
    },
    wreckingCrane: function (a, b) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      return [[0.2 * S, 2.3 * S, 0, 4.8 * S, 4.6 * S, 3.3 * S]];
    }
  };

  function _pBox(arr, w, h, d, x, y, z, color, rx, ry, rz) {
    arr.push({ geom: boxGeom(w, h, d), x: x, y: y, z: z, rx: rx || 0, ry: ry || 0, rz: rz || 0, color: color });
  }
  function _pCyl(arr, rt, rb, h, seg, x, y, z, color, rx, ry, rz) {
    arr.push({ geom: cylGeom(rt, rb, h, seg), x: x, y: y, z: z, rx: rx || 0, ry: ry || 0, rz: rz || 0, color: color });
  }

  // Prop builders: (a, b, color) -> local entries around origin (y=0). Positioned via
  // `props` entries [name, x, y, z, rotY, a, b, color] in arena-variants.json.
  var ARENA_PROP_BUILDERS = {
    // gantryCrane: a = half-span (m), b = height (m), color = frame colour.
    gantryCrane: function (a, b, color) {
      var span = (typeof a === 'number' && a > 0) ? a : 12;
      var H = (typeof b === 'number' && b > 0) ? b : 24;
      var frame = (color != null) ? color : REAL_COLORS.hazard;
      var dark = REAL_COLORS.steelDark;
      var out = [];
      for (var side = -1; side <= 1; side += 2) {
        var lx = side * span;
        _pBox(out, 1.5, 1.1, 1.5, lx, 0.55, 0, dark);
        _pBox(out, 0.85, H, 0.85, lx, H * 0.5, 0, frame);
        _pBox(out, 0.95, 0.5, 0.95, lx, 2.2, 0, dark);
        // angled A-frame braces
        _pBox(out, 0.22, H * 0.55, 0.22, lx, H * 0.42, 1.9, frame, 0.32, 0, 0);
        _pBox(out, 0.22, H * 0.55, 0.22, lx, H * 0.42, -1.9, frame, -0.32, 0, 0);
        // hazard stripe at base
        _pBox(out, 0.9, 0.4, 0.9, lx, 1.1, 0, REAL_COLORS.hazard);
      }
      // top girder + trolley + cable + magnet/claw
      _pBox(out, span * 2 + 2.6, 1.15, 1.15, 0, H + 0.55, 0, frame);
      _pBox(out, span * 2 + 2.6, 0.2, 1.25, 0, H + 1.2, 0, dark);
      _pBox(out, 2.2, 1.0, 1.5, span * 0.02, H - 0.55, 0, dark);
      _pCyl(out, 0.07, 0.07, 4.6, 6, span * 0.02 - 0.5, H - 3.2, 0, dark);
      _pCyl(out, 0.07, 0.07, 4.6, 6, span * 0.02 + 0.5, H - 3.2, 0, dark);
      _pBox(out, 1.15, 0.62, 1.15, span * 0.02, H - 5.65, 0, dark);
      _pBox(out, 0.35, 0.7, 0.35, span * 0.02, H - 6.2, 0, REAL_COLORS.steel);
      return out;
    },
    // containerStack: a = levels (1-3), b = colour selector (0-2), color override.
    containerStack: function (a, b, color) {
      var levels = (typeof a === 'number' && a >= 1) ? Math.min(6, Math.floor(a)) : 2;
      var pick = (b != null) ? b : 0;
      var cols = [REAL_COLORS.rust, REAL_COLORS.blue, REAL_COLORS.olive];
      var baseColor = (color != null) ? color : cols[pick % 3];
      var W = 6.06, Hc = 2.59, D = 2.44;
      var out = [];
      for (var lv = 0; lv < levels; lv++) {
        var cy = 1.3 + lv * 2.62;
        var c = (lv === 0) ? baseColor : cols[(pick + lv) % 3];
        _pBox(out, W, Hc, D, 0, cy, 0, c);
        // corrugation ribs on both long sides
        for (var rb = 0; rb < 7; rb++) {
          var rx = -W * 0.42 + rb * (W * 0.84 / 6);
          _pBox(out, 0.12, Hc * 0.86, 0.06, rx, cy, D * 0.5 + 0.03, c);
          _pBox(out, 0.12, Hc * 0.86, 0.06, rx, cy, -D * 0.5 - 0.03, c);
        }
        // corner posts + door lock bars on +X end
        _pBox(out, W + 0.08, 0.12, D + 0.08, 0, cy + Hc * 0.5 - 0.06, 0, REAL_COLORS.steelDark);
        _pBox(out, W + 0.08, 0.12, D + 0.08, 0, cy - Hc * 0.5 + 0.06, 0, REAL_COLORS.steelDark);
        _pBox(out, 0.1, Hc, 0.1, W * 0.5 + 0.02, cy, D * 0.44, REAL_COLORS.steelDark);
        _pBox(out, 0.1, Hc, 0.1, W * 0.5 + 0.02, cy, -D * 0.44, REAL_COLORS.steelDark);
        _pBox(out, 0.06, Hc * 0.8, 0.07, W * 0.5 + 0.07, cy, 0.24, REAL_COLORS.steelDark);
        _pBox(out, 0.06, Hc * 0.8, 0.07, W * 0.5 + 0.07, cy, -0.24, REAL_COLORS.steelDark);
      }
      return out;
    },
    // drumCluster: a = count (1-4), color override (oil drums).
    drumCluster: function (a, b, color) {
      var count = (typeof a === 'number' && a >= 1) ? Math.min(4, Math.floor(a)) : 2;
      var c = (color != null) ? color : REAL_COLORS.rust;
      var offs = [[0, 0], [0.72, 0.14], [0.3, 0.72], [-0.42, 0.55]];
      var out = [];
      for (var i = 0; i < count; i++) {
        _pCyl(out, 0.3, 0.3, 0.92, 10, offs[i][0], 0.46, offs[i][1], c);
        _pCyl(out, 0.32, 0.32, 0.07, 10, offs[i][0], 0.9, offs[i][1], REAL_COLORS.steelDark);
      }
      return out;
    },
    // tireStack: a = layers (2-6), color override.
    tireStack: function (a, b, color) {
      var count = (typeof a === 'number' && a >= 1) ? Math.min(6, Math.floor(a)) : 4;
      var c = (color != null) ? color : REAL_COLORS.black;
      var out = [];
      for (var i = 0; i < count; i++) {
        _pCyl(out, 0.56, 0.56, 0.22, 12, (i % 2 ? 0.05 : -0.04), 0.11 + i * 0.23, (i % 3 === 0 ? 0.04 : -0.03), c);
      }
      return out;
    },
    // officeCabin: a = width, b = depth, color = wall colour.
    officeCabin: function (a, b, color) {
      var W = (typeof a === 'number' && a > 0) ? a : 6;
      var D = (typeof b === 'number' && b > 0) ? b : 3;
      var c = (color != null) ? color : REAL_COLORS.steel;
      var out = [];
      _pBox(out, W, 2.6, D, 0, 1.3, 0, c);
      _pBox(out, W + 0.3, 0.16, D + 0.3, 0, 2.68, 0, REAL_COLORS.steelDark);
      _pBox(out, W * 0.5, 0.75, 0.08, -W * 0.16, 1.55, D * 0.5 + 0.03, REAL_COLORS.steelDark);
      _pBox(out, 0.9, 2.0, 0.08, W * 0.3, 1.0, D * 0.5 + 0.03, REAL_COLORS.steelDark);
      _pBox(out, W * 0.9, 0.22, D * 0.9, 0, 0.11, 0, REAL_COLORS.concreteDark);
      return out;
    },
    // pole: a = height (m), color override (utility pole with crossarm + transformer).
    pole: function (a, b, color) {
      var H = (typeof a === 'number' && a > 0) ? a : 9;
      var c = (color != null) ? color : REAL_COLORS.steelDark;
      var out = [];
      _pCyl(out, 0.1, 0.15, H, 6, 0, H * 0.5, 0, c);
      _pBox(out, 2.2, 0.11, 0.11, 0, H - 0.55, 0, c);
      _pBox(out, 1.6, 0.11, 0.11, 0, H - 1.25, 0, c);
      _pCyl(out, 0.28, 0.28, 0.7, 8, 0.34, H - 1.9, 0, REAL_COLORS.steel);
      return out;
    },
    // railCar: a = length (m), color = body colour.
    railCar: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 10;
      var c = (color != null) ? color : REAL_COLORS.rust;
      var out = [];
      _pBox(out, L, 2.5, 2.8, 0, 2.35, 0, c);
      _pBox(out, L + 0.3, 0.18, 3.0, 0, 3.68, 0, REAL_COLORS.steelDark);
      _pBox(out, L, 0.32, 2.3, 0, 1.0, 0, REAL_COLORS.steelDark);
      for (var wx = -1; wx <= 1; wx += 2) {
        for (var wz = -1; wz <= 1; wz += 2) {
          _pCyl(out, 0.44, 0.44, 0.24, 10, wx * L * 0.3, 0.5, wz * 1.0, REAL_COLORS.black, 0, 0, Math.PI / 2);
        }
      }
      return out;
    },
    // furnaceTower: a = width (m), b = height (m), color = body colour.
    furnaceTower: function (a, b, color) {
      var W = (typeof a === 'number' && a > 0) ? a : 8;
      var H = (typeof b === 'number' && b > 0) ? b : 28;
      var body = (color != null) ? color : REAL_COLORS.rust;
      var dark = REAL_COLORS.steelDark, hot = REAL_COLORS.orange;
      var out = [];
      _pBox(out, W, H, W, 0, H * 0.5, 0, body);
      _pBox(out, W * 0.7, 1.6, W * 0.7, 0, H + 0.8, 0, dark);
      _pBox(out, W + 0.3, 0.5, W + 0.3, 0, H * 0.7, 0, hot);
      _pBox(out, W + 0.3, 0.35, W + 0.3, 0, H * 0.74, 0, hot);
      _pCyl(out, W * 0.2, W * 0.22, H * 0.78, 10, -W * 0.78, H * 0.39, 0, dark);
      _pCyl(out, W * 0.2, W * 0.22, H * 0.78, 10, W * 0.78, H * 0.39, 0, dark);
      _pBox(out, W * 2.7, 0.7, 0.7, 0, H * 0.86, 0, dark);
      _pBox(out, 0.22, H * 0.9, 0.22, W * 0.5 + 0.12, H * 0.45, W * 0.5 + 0.12, dark);
      return out;
    },
    // chimney: a = height (m), b = radius (m), color = shaft colour.
    chimney: function (a, b, color) {
      var H = (typeof a === 'number' && a > 0) ? a : 26;
      var R = (typeof b === 'number' && b > 0) ? b : 1.2;
      var body = (color != null) ? color : REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, R * 2.8, 1.8, R * 2.8, 0, 0.9, 0, REAL_COLORS.steelDark);
      _pCyl(out, R * 0.82, R, H, 10, 0, H * 0.5 + 0.6, 0, body);
      _pCyl(out, R * 0.94, R * 0.94, 0.6, 10, 0, H + 0.75, 0, REAL_COLORS.orange);
      _pCyl(out, R * 1.0, R * 1.0, 0.28, 10, 0, H * 0.66, 0, REAL_COLORS.orange);
      return out;
    },
    // silo: a = radius (m), b = height (m), color = body colour.
    silo: function (a, b, color) {
      var R = (typeof a === 'number' && a > 0) ? a : 2.2;
      var H = (typeof b === 'number' && b > 0) ? b : 8;
      var body = (color != null) ? color : REAL_COLORS.steel;
      var out = [];
      _pBox(out, R * 2.2, 0.8, R * 2.2, 0, 0.4, 0, REAL_COLORS.steelDark);
      _pCyl(out, R, R, H, 12, 0, H * 0.5 + 0.8, 0, body);
      _pCyl(out, R * 0.9, R, 1.2, 12, 0, H + 1.4, 0, REAL_COLORS.steelDark);
      _pBox(out, 0.2, H * 0.85, 0.2, R + 0.1, H * 0.5, 0, REAL_COLORS.steelDark);
      return out;
    },
    // storageTank: a = length (m), b = radius (m), color = tank colour (horizontal).
    storageTank: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 7;
      var R = (typeof b === 'number' && b > 0) ? b : 1.25;
      var body = (color != null) ? color : REAL_COLORS.steel;
      var out = [];
      _pCyl(out, R, R, L, 12, 0, R + 0.45, 0, body, 0, 0, Math.PI / 2);
      _pBox(out, 0.55, R + 0.5, R * 2.1, -L * 0.3, (R + 0.5) * 0.5, 0, REAL_COLORS.steelDark);
      _pBox(out, 0.55, R + 0.5, R * 2.1, L * 0.3, (R + 0.5) * 0.5, 0, REAL_COLORS.steelDark);
      _pBox(out, 0.16, R * 0.9, 0.16, L * 0.5 - 0.3, R + 0.9, R * 0.55, REAL_COLORS.steelDark);
      return out;
    },
    // pipeRun: a = length (m), b = height (m), color = main pipe colour.
    pipeRun: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 8;
      var H = (typeof b === 'number' && b > 0) ? b : 1.2;
      var body = (color != null) ? color : REAL_COLORS.rust;
      var out = [];
      _pCyl(out, 0.32, 0.32, L, 8, 0, H + 0.25, 0, body, 0, 0, Math.PI / 2);
      _pCyl(out, 0.22, 0.22, L, 8, 0, H - 0.2, 0.55, REAL_COLORS.steelDark, 0, 0, Math.PI / 2);
      _pBox(out, 0.24, H + 0.2, 0.8, -L * 0.35, (H + 0.2) * 0.5, 0.15, REAL_COLORS.steelDark);
      _pBox(out, 0.24, H + 0.2, 0.8, L * 0.35, (H + 0.2) * 0.5, 0.15, REAL_COLORS.steelDark);
      return out;
    },
    // ladle: a = radius (m), color = pot colour (slag pot with hot rim).
    ladle: function (a, b, color) {
      var R = (typeof a === 'number' && a > 0) ? a : 1.0;
      var body = (color != null) ? color : REAL_COLORS.steelDark;
      var out = [];
      _pCyl(out, R * 0.95, R * 0.72, 1.5, 10, 0, 0.82, 0, body);
      _pCyl(out, R * 1.0, R * 1.0, 0.22, 10, 0, 1.36, 0, REAL_COLORS.steelDark);
      _pCyl(out, R * 0.78, R * 0.78, 0.1, 10, 0, 1.56, 0, REAL_COLORS.orange);
      _pBox(out, R * 2.1, 0.16, 0.24, 0, 1.72, 0, REAL_COLORS.steelDark);
      return out;
    },
    // excavator: a = scale, color = machine colour (boom + stick + bucket).
    excavator: function (a, b, color) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      var body = (color != null) ? color : REAL_COLORS.hazard;
      var dark = REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, 5.2 * S, 1.1 * S, 2.4 * S, -0.6 * S, 0.6 * S, 0, dark);
      _pBox(out, 3.0 * S, 1.9 * S, 2.2 * S, -0.9 * S, 2.1 * S, 0, body);
      _pBox(out, 1.5 * S, 1.5 * S, 1.7 * S, 0.55 * S, 2.9 * S, 0, dark);
      _pBox(out, 0.55 * S, 5.4 * S, 0.5 * S, 1.35 * S, 4.3 * S, 0, body, 0, 0, -0.42);
      _pBox(out, 0.42 * S, 4.2 * S, 0.42 * S, 3.1 * S, 5.4 * S, 0, body, 0, 0, 0.5);
      _pBox(out, 1.3 * S, 1.1 * S, 1.3 * S, 4.0 * S, 3.8 * S, 0, dark);
      return out;
    },
    // haulTruck: a = scale, color = paint colour.
    haulTruck: function (a, b, color) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      var body = (color != null) ? color : REAL_COLORS.hazard;
      var dark = REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, 6.4 * S, 0.5 * S, 2.6 * S, 0, 0.95 * S, 0, dark);
      _pBox(out, 2.0 * S, 1.5 * S, 2.3 * S, 2.0 * S, 1.95 * S, 0, body);
      _pBox(out, 3.8 * S, 1.25 * S, 2.6 * S, -1.1 * S, 2.05 * S, 0, body);
      _pBox(out, 3.6 * S, 0.22 * S, 2.2 * S, -1.1 * S, 2.75 * S, 0, dark);
      for (var wx = -1; wx <= 1; wx += 2) {
        for (var wz = -1; wz <= 1; wz += 2) {
          _pCyl(out, 0.62 * S, 0.62 * S, 0.5 * S, 10, wx * 1.85 * S, 0.62 * S, wz * 1.15 * S, dark, 0, 0, Math.PI / 2);
        }
      }
      return out;
    },
    // conveyor: a = length (m), b = deck height (m), color = frame colour.
    conveyor: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 14;
      var H = (typeof b === 'number' && b > 0) ? b : 2.4;
      var body = (color != null) ? color : REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, L, 0.28, 1.1, 0, H, 0, body, 0, 0, 0.06);
      _pBox(out, L, 0.16, 1.0, 0, H + 0.22, 0, REAL_COLORS.hazard, 0, 0, 0.06);
      for (var ci = -2; ci <= 2; ci++) {
        var lx = ci * L * 0.22;
        _pBox(out, 0.24, H, 0.24, lx, H * 0.5, -0.48, body);
        _pBox(out, 0.24, H, 0.24, lx, H * 0.5, 0.48, body);
        _pBox(out, 0.16, 0.16, 1.1, lx, H * 0.5, 0, body);
      }
      return out;
    },
    // boulder: a = size (m), color = rock colour (clustered blocks).
    boulder: function (a, b, color) {
      var S = (typeof a === 'number' && a > 0) ? a : 1.4;
      var c = (color != null) ? color : REAL_COLORS.dirtDark;
      var out = [];
      _pBox(out, S, S * 0.78, S * 0.9, 0, S * 0.39, 0, c, 0, 0.3, 0.12);
      _pBox(out, S * 0.68, S * 0.55, S * 0.62, S * 0.52, S * 0.28, S * 0.2, c, 0, 0.8, -0.2);
      _pBox(out, S * 0.55, S * 0.45, S * 0.6, -S * 0.45, S * 0.22, -S * 0.25, c, 0, -0.4, 0.16);
      return out;
    },
    // helipad: a = radius (m), color = marking colour (dark deck disc + ring + H).
    helipad: function (a, b, color) {
      var R = (typeof a === 'number' && a > 0) ? a : 3.2;
      var mark = (color != null) ? color : REAL_COLORS.hazard;
      var out = [];
      _pCyl(out, R, R, 0.05, 20, 0, 0.025, 0, REAL_COLORS.steelDark);
      for (var i = 0; i < 12; i++) {
        var ang = i * Math.PI / 6;
        _pBox(out, 0.34, 0.04, 0.16, Math.cos(ang) * R * 0.82, 0.055, Math.sin(ang) * R * 0.82, mark, 0, -(ang + Math.PI / 2), 0);
      }
      _pBox(out, 0.18, 0.04, 1.5, -0.46, 0.055, 0, mark);
      _pBox(out, 0.18, 0.04, 1.5, 0.46, 0.055, 0, mark);
      _pBox(out, 1.1, 0.04, 0.18, 0, 0.055, 0, mark);
      return out;
    },
    // derrickTower: a = base half-width (m), b = height (m), color = frame colour.
    derrickTower: function (a, b, color) {
      var W = (typeof a === 'number' && a > 0) ? a : 4.2;
      var H = (typeof b === 'number' && b > 0) ? b : 30;
      var body = (color != null) ? color : REAL_COLORS.steel;
      var dark = REAL_COLORS.steelDark, hot = REAL_COLORS.orange;
      var out = [];
      _pBox(out, W * 2.2, 0.8, W * 2.2, 0, 0.4, 0, dark);
      for (var sx = -1; sx <= 1; sx += 2) {
        for (var sz = -1; sz <= 1; sz += 2) {
          _pBox(out, 0.34, H, 0.34, sx * W * 0.82, H * 0.5, sz * W * 0.82, body);
        }
      }
      for (var lv = 1; lv <= 3; lv++) {
        var ly = H * (lv * 0.24);
        _pBox(out, W * 1.7, 0.22, 0.22, 0, ly, W * 0.82, dark);
        _pBox(out, W * 1.7, 0.22, 0.22, 0, ly, -W * 0.82, dark);
        _pBox(out, 0.22, 0.22, W * 1.7, W * 0.82, ly, 0, dark);
        _pBox(out, 0.22, 0.22, W * 1.7, -W * 0.82, ly, 0, dark);
      }
      _pBox(out, W * 1.9, 0.5, W * 1.9, 0, H, 0, dark);
      _pCyl(out, 0.16, 0.16, 2.4, 8, 0, H + 1.4, 0, body);
      _pCyl(out, 0.5, 0.5, 0.5, 10, 0, H + 2.8, 0, hot);
      return out;
    },
    // flareBoom: a = boom length (m), b = mast height (m), color = mast colour.
    flareBoom: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 18;
      var H = (typeof b === 'number' && b > 0) ? b : 16;
      var body = (color != null) ? color : REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, 1.4, 0.8, 1.4, 0, 0.4, 0, REAL_COLORS.steelDark);
      _pBox(out, 0.9, H, 0.9, 0, H * 0.5, 0, body);
      _pBox(out, L, 1.0, 1.0, L * 0.42, H + L * 0.2, 0, REAL_COLORS.orange, 0, 0, 0.42);
      _pBox(out, 2.0, 1.6, 2.0, L * 0.84, H + L * 0.4 + 0.3, 0, REAL_COLORS.steelDark);
      _pBox(out, 0.5, 1.0, 0.5, L * 0.84, H + L * 0.4 + 1.6, 0, REAL_COLORS.hazard);
      _pBox(out, 0.18, H * 0.8, 0.18, 0.5, H * 0.5, 0.5, REAL_COLORS.steelDark);
      return out;
    },
    // roadway: a = length (m), b = width (m) — asphalt slab + edge lines + lane dashes (deck-top prop).
    roadway: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 11.5;
      var Wd = (typeof b === 'number' && b > 0) ? b : 11.5;
      var out = [];
      _pBox(out, L, 0.06, Wd, 0, 0.03, 0, REAL_COLORS.steelDark);
      _pBox(out, L * 0.98, 0.035, 0.16, 0, 0.075, Wd * 0.44, REAL_COLORS.hazard);
      _pBox(out, L * 0.98, 0.035, 0.16, 0, 0.075, -Wd * 0.44, REAL_COLORS.hazard);
      for (var d = -2; d <= 2; d++) {
        _pBox(out, L * 0.12, 0.035, 0.2, d * L * 0.19, 0.075, 0, REAL_COLORS.hazard);
      }
      return out;
    },
    // rebar: a = bar length (m), b = angle (rad) — rusted bars sticking out of a broken edge.
    rebar: function (a, b, color) {
      var L = (typeof a === 'number' && a > 0) ? a : 1.5;
      var ang = (typeof b === 'number') ? b : 0.5;
      var c = (color != null) ? color : REAL_COLORS.rust;
      var out = [];
      for (var i = -2; i <= 2; i++) {
        _pBox(out, 0.07, L, 0.07, i * 0.22, L * 0.5 * Math.cos(ang), 0, c, 0, 0, ang + (i % 2) * 0.12);
        _pBox(out, 0.07, L * 0.8, 0.07, i * 0.22 + 0.08, L * 0.34, 0.2, c, 0.4, 0, -ang);
      }
      return out;
    },
    // wreckingCrane: a = scale, b = boom length (m), color = machine colour.
    wreckingCrane: function (a, b, color) {
      var S = (typeof a === 'number' && a > 0) ? a : 1;
      var L = (typeof b === 'number' && b > 0) ? b : 22;
      var body = (color != null) ? color : REAL_COLORS.hazard;
      var dark = REAL_COLORS.steelDark;
      var out = [];
      _pBox(out, 4.6 * S, 1.4 * S, 3.2 * S, 0, 0.7 * S, 0, dark);
      _pBox(out, 2.6 * S, 2.6 * S, 2.4 * S, 0.4 * S, 2.7 * S, 0, body);
      _pBox(out, 1.2 * S, 1.2 * S, 1.6 * S, 0.9 * S, 4.2 * S, 0, dark);
      _pBox(out, L, 1.0, 1.0, L * 0.42, 4.6 * S + L * 0.2, 0, body, 0, 0, 0.55 * S);
      _pCyl(out, 0.08, 0.08, L * 0.32, 6, L * 0.83, 4.6 * S + L * 0.4, 0, dark);
      _pCyl(out, 1.1, 1.1, 1.1, 12, L * 0.83, 4.6 * S + L * 0.4 - L * 0.16 - 0.9, 0, dark);
      return out;
    }
  };

  // Block skinning: add real-world detail to the gameplay blocks (still exact
  // same colliders; detail boxes sit just outside the AABB and merge per colour).
  var ARENA_SKIN_THEMES = {
    salvage: {
      band: REAL_COLORS.steelDark, cap: REAL_COLORS.steelDark, hazard: REAL_COLORS.hazard,
      pillarCap: true, pillarBand: true, deckEdge: true, deckHazard: true, crateStrap: true, beamFlange: true
    },
    mill: {
      band: REAL_COLORS.steelDark, cap: REAL_COLORS.steelDark, hazard: REAL_COLORS.hazard,
      pillarCap: true, pillarBand: true, deckEdge: true, deckHazard: true, crateStrap: true, beamFlange: true
    },
    quarry: {
      band: REAL_COLORS.dirtDark, cap: REAL_COLORS.dirtDark, hazard: REAL_COLORS.hazard,
      pillarCap: true, pillarBand: true, deckEdge: true, deckHazard: true, crateStrap: false, beamFlange: true
    },
    rig: {
      band: REAL_COLORS.steelDark, cap: REAL_COLORS.steelDark, hazard: REAL_COLORS.hazard,
      pillarCap: true, pillarBand: true, deckEdge: true, deckHazard: true, crateStrap: true, beamFlange: true
    },
    viaduct: {
      band: REAL_COLORS.steelDark, cap: REAL_COLORS.steelDark, hazard: REAL_COLORS.hazard,
      pillarCap: true, pillarBand: true, deckEdge: true, deckHazard: true, crateStrap: true, beamFlange: true
    }
  };

  function collectBlockSkins(entries, blocks, skin) {
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var w = b.w, h = b.h, d = b.d, x = b.x, y = b.y, z = b.z;
      var top = y + h * 0.5, bot = y - h * 0.5;
      var isPillar = (h >= 10 && w <= 4.6 && d <= 4.6);
      // Decks first: a 20–34 m wide platform is a deck, not a "beam" (it needs
      // deck edge treatment, not flanges). Beams are long but thin cross-section.
      var isDeck = !isPillar && h <= 1.4 && w >= 3 && d >= 3;
      var isBeam = !isPillar && !isDeck && h <= 1.6 && (w >= 20 || d >= 20);
      var isBuilding = !isPillar && !isBeam && !isDeck && h >= 2.4 && (w > 4.6 || d > 4.6);
      if (isBuilding) {
        if (skin.cap) {
          _pBox(entries, w + 0.24, 0.28, d + 0.24, x, top + 0.14, z, skin.cap);
          _pBox(entries, w + 0.32, 0.42, d + 0.32, x, bot + 0.21, z, skin.band || skin.cap);
        }
      } else if (isPillar) {
        if (skin.cap) _pBox(entries, w + 0.3, 0.3, d + 0.3, x, top + 0.15, z, skin.cap);
        if (skin.band) {
          _pBox(entries, w + 0.4, 0.5, d + 0.4, x, bot + 0.25, z, skin.band);
          _pBox(entries, w + 0.12, 0.22, d + 0.12, x, y + h * 0.28, z, skin.band);
          _pBox(entries, w + 0.12, 0.22, d + 0.12, x, y - h * 0.28, z, skin.band);
        }
      } else if (isBeam) {
        if (skin.band) {
          // Flanges end 0.025 m short of the block's top/bottom faces so the
          // band colour never shares a plane with the block face (z-fighting).
          _pBox(entries, w + 0.1, 0.14, d + 0.22, x, top - 0.095, z, skin.band);
          _pBox(entries, w + 0.1, 0.14, d + 0.22, x, bot + 0.095, z, skin.band);
        }
      } else if (isDeck) {
        if (skin.band) {
          _pBox(entries, w * 0.94, 0.16, d * 0.94, x, bot - 0.08, z, skin.band);
          _pBox(entries, w + 0.14, 0.3, 0.12, x, top - 0.16, z - d * 0.5, skin.band);
          _pBox(entries, w + 0.14, 0.3, 0.12, x, top - 0.16, z + d * 0.5, skin.band);
          _pBox(entries, 0.12, 0.3, d + 0.14, x - w * 0.5, top - 0.16, z, skin.band);
          _pBox(entries, 0.12, 0.3, d + 0.14, x + w * 0.5, top - 0.16, z, skin.band);
        }
        if (skin.deckHazard) {
          var hz = skin.hazard || REAL_COLORS.hazard;
          if (w >= d) {
            for (var hs = -1; hs <= 1; hs++) {
              _pBox(entries, w * 0.2, 0.2, 0.16, x + hs * w * 0.32, top - 0.16, z + d * 0.5, hz);
              _pBox(entries, w * 0.2, 0.2, 0.16, x + hs * w * 0.32, top - 0.16, z - d * 0.5, hz);
            }
          } else {
            for (var hsd = -1; hsd <= 1; hsd++) {
              _pBox(entries, 0.16, 0.2, d * 0.2, x + w * 0.5, top - 0.16, z + hsd * d * 0.32, hz);
              _pBox(entries, 0.16, 0.2, d * 0.2, x - w * 0.5, top - 0.16, z + hsd * d * 0.32, hz);
            }
          }
        }
      } else {
        if (skin.band) {
          // Keep a 0.035 m lip of block colour: a band flush with the top face
          // covered the whole top in a second colour and z-fought with it.
          _pBox(entries, w + 0.08, 0.16, d + 0.08, x, top - 0.115, z, skin.band);
          _pBox(entries, w + 0.08, 0.16, d + 0.08, x, bot + 0.115, z, skin.band);
        }
        if (skin.crateStrap) {
          if (w >= 1.8) {
            _pBox(entries, 0.12, h + 0.06, d + 0.1, x - w * 0.28, y, z, skin.band);
            _pBox(entries, 0.12, h + 0.06, d + 0.1, x + w * 0.28, y, z, skin.band);
          } else if (d >= 1.8) {
            _pBox(entries, w + 0.1, h + 0.06, 0.12, x, y, z - d * 0.28, skin.band);
            _pBox(entries, w + 0.1, h + 0.06, 0.12, x, y, z + d * 0.28, skin.band);
          }
        }
      }
    }
  }

  function buildArenaRealism(group, def, scaledBlocks, collector) {
    var r = def.realism;
    if (!r) return;
    var entries = [];
    var skin = ARENA_SKIN_THEMES[r.theme || ''];
    if (skin && scaledBlocks) collectBlockSkins(entries, scaledBlocks, skin);
    var props = r.props || [];
    var propColliders = [];
    for (var pi = 0; pi < props.length; pi++) {
      var p = props[pi];
      if (!p || !p.length) continue;
      var builder = ARENA_PROP_BUILDERS[p[0]];
      if (!builder) continue;
      var local = builder(p[5], p[6], p[7]);
      if (!local || !local.length) continue;
      var px = p[1] || 0, py = p[2] || 0, pz = p[3] || 0;
      var rot = p[4] || 0;
      var hitFn = ARENA_PROP_HITBOXES[p[0]];
      if (hitFn && collector) {
        var hits = hitFn(p[5], p[6]) || [];
        var cr = Math.abs(Math.cos(rot)), sr = Math.abs(Math.sin(rot));
        for (var hi2 = 0; hi2 < hits.length; hi2++) {
          var hb = hits[hi2];
          var hcx = px + hb[0] * Math.cos(rot) + hb[2] * Math.sin(rot);
          var hcz = pz - hb[0] * Math.sin(rot) + hb[2] * Math.cos(rot);
          var hcy = py + hb[1];
          var hw = (hb[3] * cr + hb[5] * sr) * 0.5;
          var hd = (hb[3] * sr + hb[5] * cr) * 0.5;
          var hh = hb[4] * 0.5;
          if (hcy + hh < 0.12) continue; // entirely below the floor
          if (hcy - hh > 9) continue;     // overhead structure only
          propColliders.push({
            minX: hcx - hw, maxX: hcx + hw,
            minY: hcy - hh, maxY: hcy + hh,
            minZ: hcz - hd, maxZ: hcz + hd,
            mesh: null, prop: p[0], color: local[0].color
          });
        }
      }
      if (rot) {
        var cs = Math.cos(rot), sn = Math.sin(rot);
        for (var li = 0; li < local.length; li++) {
          var e = local[li];
          var ex = e.x * cs + e.z * sn;
          var ez = -e.x * sn + e.z * cs;
          entries.push({ geom: e.geom, x: px + ex, y: py + e.y, z: pz + ez, rx: e.rx, ry: e.ry + rot, rz: e.rz, color: e.color });
        }
      } else {
        for (var lj = 0; lj < local.length; lj++) {
          var e2 = local[lj];
          entries.push({ geom: e2.geom, x: px + e2.x, y: py + e2.y, z: pz + e2.z, rx: e2.rx, ry: e2.ry, rz: e2.rz, color: e2.color });
        }
      }
    }
    var buckets = {};
    if (entries.length) {
      var order = [];
      for (var ei = 0; ei < entries.length; ei++) {
        var en = entries[ei];
        var key = 'c' + en.color;
        if (!buckets[key]) { buckets[key] = { color: en.color, entries: [] }; order.push(key); }
        buckets[key].entries.push({ geom: en.geom, x: en.x, y: en.y, z: en.z, rx: en.rx, ry: en.ry, rz: en.rz });
      }
      for (var oi = 0; oi < order.length; oi++) {
        var bkt = buckets[order[oi]];
        var bMat = new THREE.MeshStandardMaterial({ color: bkt.color, roughness: 0.85, metalness: 0.1 });
        var bMesh = new THREE.Mesh(mergePartGeoms(bkt.entries), bMat);
        bMesh.castShadow = false;
        bMesh.receiveShadow = false;
        bMesh.frustumCulled = false;
        bMesh.matrixAutoUpdate = false;
        bMesh.updateMatrix();
        registerLambertMesh(bMesh, false);
        group.add(bMesh);
        buckets[order[oi]].mesh = bMesh;
      }
    }
    // Register prop colliders now that the merged meshes exist: each solid prop
    // collider points at the merged mesh of its main colour bucket (LOS raycasts
    // and bullets test the actual geometry; the box is the movement solver).
    if (collector && propColliders.length) {
      for (var pci = 0; pci < propColliders.length; pci++) {
        var pcol = propColliders[pci];
        var pBkt = buckets['c' + pcol.color];
        if (pBkt && pBkt.mesh) {
          pcol.mesh = pBkt.mesh;
          if (collector.losMeshes.indexOf(pBkt.mesh) < 0) collector.losMeshes.push(pBkt.mesh);
          if (collector.grappleMeshes.indexOf(pBkt.mesh) < 0) collector.grappleMeshes.push(pBkt.mesh);
        }
        delete pcol.color;
        collector.colliders.push(pcol);
      }
    }
    if (r.liquidY !== undefined && r.liquidY !== null) {
      var liquidSize = Math.max(320, def.half * 7);
      var liquidBase = r.liquidColor != null ? r.liquidColor : 0x3a6b88;
      var liquidMat = null;
      // Tiled procedural water texture so the island base plane reads as a
      // real surface (wave crests / troughs / foam) instead of flat void.
      if (r.liquidTexture !== 'none') {
        var ltex = makeFloorTexture('water', liquidBase);
        if (ltex) {
          var lrep = Math.max(8, Math.round(liquidSize / 16));
          ltex.repeat.set(lrep, lrep);
          liquidMat = new THREE.MeshBasicMaterial({ color: 0xffffff, map: ltex });
        }
      }
      if (!liquidMat) liquidMat = new THREE.MeshBasicMaterial({ color: liquidBase });
      var lMesh = new THREE.Mesh(new THREE.PlaneGeometry(liquidSize, liquidSize), liquidMat);
      lMesh.rotation.x = -Math.PI / 2;
      lMesh.position.y = r.liquidY;
      lMesh.matrixAutoUpdate = false;
      lMesh.updateMatrix();
      lMesh.frustumCulled = false;
      group.add(lMesh);
      // Surface markings (foam wakes / channels / shoals / current lines) merged
      // per colour just above the liquid plane: 1 draw per colour, no collision.
      var lmLines = r.liquidMarkings || [];
      if (lmLines.length) {
        var lmBuckets = {};
        var lmOrder = [];
        for (var lmi = 0; lmi < lmLines.length; lmi++) {
          var lm = lmLines[lmi];
          var lmKey = 'c' + lm[4];
          if (!lmBuckets[lmKey]) { lmBuckets[lmKey] = { color: lm[4], entries: [] }; lmOrder.push(lmKey); }
          lmBuckets[lmKey].entries.push({ geom: boxGeom(lm[2], 0.04, lm[3]), x: lm[0], y: 0, z: lm[1] });
        }
        for (var lmbi = 0; lmbi < lmOrder.length; lmbi++) {
          var lmBucket = lmBuckets[lmOrder[lmbi]];
          var lmMesh = new THREE.Mesh(mergePartGeoms(lmBucket.entries), new THREE.MeshBasicMaterial({ color: lmBucket.color }));
          lmMesh.position.y = r.liquidY + 0.035 + lmbi * 0.004;
          lmMesh.matrixAutoUpdate = false;
          lmMesh.updateMatrix();
          lmMesh.frustumCulled = false;
          group.add(lmMesh);
        }
      }
    }
  }

  // Terrain identity per arena variant (data-driven): non-colliding floor markings
  // (unlit, merged per colour = 1-2 draws) + distant backdrop silhouettes outside
  // the walls (Lambert-merged per colour, never in colliders/LOS/grapple lists).
  function buildVariantTerrain(group, def) {
    var terrain = def.terrain;
    if (!terrain) return;
    var marks = terrain.markings || [];
    if (marks.length) {
      var markBuckets = {};
      var markBucketOrder = [];
      for (var mi = 0; mi < marks.length; mi++) {
        var m = marks[mi];
        var mKey = 'c' + m[4];
        if (!markBuckets[mKey]) { markBuckets[mKey] = { color: m[4], entries: [] }; markBucketOrder.push(mKey); }
        markBuckets[mKey].entries.push({ geom: boxGeom(m[2], 0.03, m[3]), x: m[0], y: 0.02, z: m[1] });
      }
      // Each colour bucket gets its own tiny Y step: overlapping markings of
      // different colours (grid lines crossing lanes/pad frames) no longer
      // share a coplanar top face, which caused z-fighting shimmer on the floor.
      for (var mkbi = 0; mkbi < markBucketOrder.length; mkbi++) {
        var mk = markBucketOrder[mkbi];
        var mBucket = markBuckets[mk];
        var markMesh = new THREE.Mesh(mergePartGeoms(mBucket.entries), new THREE.MeshBasicMaterial({ color: mBucket.color }));
        markMesh.position.y = mkbi * 0.0025;
        markMesh.matrixAutoUpdate = false;
        markMesh.updateMatrix();
        markMesh.frustumCulled = false;
        group.add(markMesh);
      }
    }
    var back = terrain.backdrop || [];
    if (back.length) {
      var backBuckets = {};
      for (var bi = 0; bi < back.length; bi++) {
        var b = back[bi];
        var bKey = 'c' + b[6];
        if (!backBuckets[bKey]) backBuckets[bKey] = { color: b[6], entries: [] };
        backBuckets[bKey].entries.push({ geom: boxGeom(b[3], b[4], b[5]), x: b[0], y: b[1], z: b[2] });
      }
      for (var bk in backBuckets) {
        if (!Object.prototype.hasOwnProperty.call(backBuckets, bk)) continue;
        var bBucket = backBuckets[bk];
        var backMat = new THREE.MeshStandardMaterial({ color: bBucket.color, roughness: 0.78, metalness: 0.08 });
        var backMesh = new THREE.Mesh(mergePartGeoms(bBucket.entries), backMat);
        backMesh.castShadow = false;
        backMesh.receiveShadow = false;
        backMesh.frustumCulled = false;
        backMesh.matrixAutoUpdate = false;
        backMesh.updateMatrix();
        registerLambertMesh(backMesh, false);
        group.add(backMesh);
      }
    }
  }

  // ---- Floor spike hazards (scattered across arena floors) ----
  // Data-driven per variant: `spikes: [[x, y, z], ...]` where y is the supporting
  // floor/deck top. Visual = merged steel base plate + cone clusters (1 mesh,
  // low-tier Lambert swap aware) plus a merged translucent danger ring at the
  // trigger radius (+1 draw). Standing inside the ring hurts the player on a
  // short tick cooldown with knockback; bots ignore hazards. Not present in the
  // run/pursuit base layout.
  var ARENA_SPIKES = [];
  var SPIKE_TRIGGER_RADIUS = 1.9;
  var SPIKE_TICK_CD = 0.8;
  var SPIKE_DAMAGE = 8;
  var spikeTickCd = 0;

  function buildArenaSpikes(group, spikes, spScale) {
    if (!spikes || !spikes.length) return;
    var sps = (typeof spScale === 'number' && spScale > 0) ? spScale : 1;
    var steelEntries = [];
    var ringEntries = [];
    for (var si = 0; si < spikes.length; si++) {
      var sp = spikes[si];
      var sx = sp[0] * sps, sy = sp[1], sz = sp[2] * sps;
      // dark steel base plate
      steelEntries.push({ geom: cylGeom(1.42, 1.5, 0.09, 10), x: sx, y: sy + 0.045, z: sz });
      // inner hub + tall centre spike
      steelEntries.push({ geom: cylGeom(0.16, 0.22, 0.12, 8), x: sx, y: sy + 0.13, z: sz });
      steelEntries.push({ geom: cylGeom(0.02, 0.17, 0.78, 4), x: sx, y: sy + 0.48, z: sz });
      var k, ang, rad, hgt;
      for (k = 0; k < 6; k++) {
        ang = k * Math.PI / 3 + 0.26;
        rad = 0.66;
        hgt = 0.62;
        steelEntries.push({ geom: cylGeom(0.02, 0.15, hgt, 4), x: sx + Math.cos(ang) * rad, y: sy + 0.09 + hgt * 0.5, z: sz + Math.sin(ang) * rad });
      }
      for (k = 0; k < 8; k++) {
        ang = k * Math.PI / 4 + 0.1;
        rad = 1.12;
        hgt = 0.46;
        steelEntries.push({ geom: cylGeom(0.02, 0.13, hgt, 4), x: sx + Math.cos(ang) * rad, y: sy + 0.09 + hgt * 0.5, z: sz + Math.sin(ang) * rad });
      }
      // danger ring drawn at the exact trigger radius
      ringEntries.push({ geom: new THREE.TorusGeometry(SPIKE_TRIGGER_RADIUS - 0.06, 0.05, 5, 28), x: sx, y: sy + 0.06, z: sz, rx: Math.PI / 2 });
    }
    var steelMat = new THREE.MeshStandardMaterial({ color: 0x9aa5b0, roughness: 0.42, metalness: 0.62 });
    var steelMesh = new THREE.Mesh(mergePartGeoms(steelEntries), steelMat);
    steelMesh.matrixAutoUpdate = false;
    steelMesh.updateMatrix();
    registerLambertMesh(steelMesh, false);
    group.add(steelMesh);
    var ringMat = new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.55, depthWrite: false });
    var ringMesh = new THREE.Mesh(mergePartGeoms(ringEntries), ringMat);
    ringMesh.matrixAutoUpdate = false;
    ringMesh.updateMatrix();
    ringMesh.frustumCulled = false;
    group.add(ringMesh);
  }

  // ---- Secret (easter-egg) weapon crates, cheat codes, killstreak rewards ----

  function buildEggPickups(group, list, scale) {
    var out = [];
    if (!list || !list.length) return out;
    var sps = (typeof scale === 'number' && scale > 0) ? scale : 1;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!e || !e.length) continue;
      var type = e[0];
      var color = (type === 'golden_pistol') ? 0xffc83d : 0xff4fd8;
      var x = e[1] * sps, y = e[2], z = e[3] * sps;
      var entries = [
        { geom: boxGeom(0.62, 0.62, 0.62), x: 0, y: 0, z: 0 },
        { geom: boxGeom(0.8, 0.16, 0.8), x: 0, y: 0.04, z: 0 },
        { geom: boxGeom(0.16, 0.86, 0.16), x: 0, y: 0.04, z: 0 },
        { geom: boxGeom(0.14, 0.14, 0.9), x: 0, y: 0.2, z: 0 }
      ];
      var mesh = new THREE.Mesh(mergePartGeoms(entries), new THREE.MeshStandardMaterial({ color: color, emissive: color, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.4 }));
      mesh.position.set(x, y, z);
      group.add(mesh);
      registerLambertMesh(mesh, false);
      out.push({ type: type, x: x, y: y, baseY: y, z: z, mesh: mesh, collected: false });
    }
    return out;
  }

  function updateEggPickups(dt) {
    if (gameMode !== 'arena' || tutorialActive) return;
    if (!EGG_PICKUPS.length) return;
    for (var i = 0; i < EGG_PICKUPS.length; i++) {
      var e = EGG_PICKUPS[i];
      if (e.collected || !e.mesh) continue;
      e.mesh.rotation.y += 1.5 * dt;
      e.mesh.position.y = e.baseY + Math.sin(simNow * 2.2 + i) * 0.12;
      var dx = playerPos.x - e.x, dy = playerPos.y - e.y, dz = playerPos.z - e.z;
      if (dx * dx + dy * dy + dz * dz < 2.4 * 2.4) {
        e.collected = true;
        e.mesh.visible = false;
        spawnShockRing(e.x, Math.max(0.06, e.y - 0.4), e.z, 0x22d3ee, 1.4, 0.34, 0.7);
        spawnSparkBurst(e.mesh.position, 0x67e8f9, 6, 2.5);
        unlockSecretWeapon(e.type, true);
      }
    }
  }

  function unlockSecretWeapon(type, announce) {
    var w = WEAPONS[type];
    if (!w) return false;
    ownedWeapons[type] = true;
    ammoStore[type] = (ammoStore[type] && ammoStore[type] > 0) ? ammoStore[type] : w.maxAmmo;
    equipWeapon(type);
    if (announce) {
      playGameSfx('secret');
      addKillfeed('SECRET UNLOCKED — ' + w.name.toUpperCase());
      showToast('SECRET WEAPON — ' + w.name.toUpperCase());
    }
    updateHUD();
    return true;
  }

  function grantFullArsenal() {
    var ids = ['pistol', 'pulse', 'shotgun', 'railgun', 'rpg', 'arc'];
    for (var i = 0; i < ids.length; i++) {
      var t = ids[i];
      ownedWeapons[t] = true;
      ammoStore[t] = WEAPONS[t] ? WEAPONS[t].maxAmmo : 0;
    }
    updateHUD();
  }

  function triggerCheat(kind) {
    if (gameMode !== 'arena' || tutorialActive) return false;
    if (overlayEl && overlayEl.classList && !overlayEl.classList.contains('hidden')) return false;
    matchCheated = true;
    var label = '';
    if (kind === 'golden') {
      unlockSecretWeapon('golden_pistol', false);
      matchCheatFlags.golden = true;
      label = 'GOLD — GOLDEN SCRAPPER UNLOCKED';
    } else if (kind === 'party') {
      unlockSecretWeapon('party_popper', false);
      matchCheatFlags.party = true;
      label = 'PARTY — PARTY POPPER UNLOCKED';
    } else if (kind === 'invuln') {
      cheatInvulnUntil = simNow + 20;
      matchCheatFlags.invuln = true;
      label = 'IDDQD — INVULNERABLE FOR 20s';
    } else if (kind === 'arsenal') {
      grantFullArsenal();
      matchCheatFlags.arsenal = true;
      label = 'IDKFA — FULL ARSENAL';
    } else if (kind === 'goldenage') {
      unlockSecretWeapon('golden_pistol', false);
      unlockSecretWeapon('party_popper', false);
      grantFullArsenal();
      matchCheatFlags.goldenage = true;
      label = 'GOLDEN AGE — EVERY WEAPON UNLOCKED';
    } else {
      return false;
    }
    playGameSfx('cheat');
    addKillfeed('CHEAT: ' + label.split(' — ')[0]);
    showToast(label);
    setStatus(label + ' · records off for this match');
    cheatBuffer = '';
    return true;
  }

  function triggerCheatByName(codeRaw) {
    var code = String(codeRaw || '').toLowerCase();
    if (code === 'gold' || code === 'golden') return triggerCheat('golden');
    if (code === 'party') return triggerCheat('party');
    if (code === 'iddqd') return triggerCheat('invuln');
    if (code === 'idkfa') return triggerCheat('arsenal');
    if (code === 'uuddlrlrba' || code === 'konami' || code === 'goldenage') return triggerCheat('goldenage');
    return false;
  }

  // Typed cheat-code buffer: letters (a-z) and arrow keys as u/d/l/r,
  // flushed after 2.5s of inactivity. Observed passively from keydown; only
  // fires in live arena gameplay (menu hidden, not tutorial/run/pursuit).
  function cheatFeed(e, tagNow) {
    if (!e || e.repeat) return;
    if (tagNow === 'INPUT' || tagNow === 'SELECT' || tagNow === 'TEXTAREA') return;
    if (simNow - cheatBufferAt > 2.5) cheatBuffer = '';
    var ch = '';
    if (e.key && e.key.length === 1) ch = e.key.toLowerCase();
    else if (e.code === 'ArrowUp') ch = 'u';
    else if (e.code === 'ArrowDown') ch = 'd';
    else if (e.code === 'ArrowLeft') ch = 'l';
    else if (e.code === 'ArrowRight') ch = 'r';
    if (!ch || ch < 'a' || ch > 'z') return;
    cheatBufferAt = simNow;
    cheatBuffer = (cheatBuffer + ch).slice(-24);
    if (gameMode !== 'arena' || tutorialActive) return;
    if (overlayEl && overlayEl.classList && !overlayEl.classList.contains('hidden')) return;
    var codes = ['gold', 'party', 'iddqd', 'idkfa', 'uuddlrlrba'];
    for (var ci = 0; ci < codes.length; ci++) {
      var cd = codes[ci];
      if (cheatBuffer.length >= cd.length && cheatBuffer.slice(-cd.length) === cd) {
        triggerCheatByName(cd);
        break;
      }
    }
  }

  // ---- Killstreak rewards (COD-style): 3 drone, 5 mortar, 7 Aegis ----

  function ensureWatchdogDrone() {
    if (watchdogDrone) return watchdogDrone;
    var g = new THREE.Group();
    var armEntries = [
      { geom: boxGeom(0.34, 0.12, 0.34), x: 0, y: 0, z: 0 },
      { geom: boxGeom(0.7, 0.045, 0.07), x: 0, y: 0.03, z: 0.06 },
      { geom: boxGeom(0.07, 0.045, 0.7), x: 0.06, y: 0.03, z: 0 }
    ];
    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.5, metalness: 0.45 });
    var eyeMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 0.9, roughness: 0.3 });
    var body = new THREE.Mesh(mergePartGeoms(armEntries), bodyMat);
    registerLambertMesh(body, false);
    var eye = new THREE.Mesh(sphereGeom(0.09, 8, 6), eyeMat);
    eye.position.set(0, -0.08, 0.12);
    registerLambertMesh(eye, false);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 5, 18), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55, depthWrite: false }));
    ring.rotation.x = Math.PI / 2;
    g.add(body);
    g.add(eye);
    g.add(ring);
    g.visible = false;
    scene.add(g);
    watchdogDrone = { group: g, active: false, expireAt: 0, nextShotAt: 0, pos: new THREE.Vector3(), initialized: false };
    return watchdogDrone;
  }

  function activateWatchdogDrone() {
    playGameSfx('streakDrone');
    var d = ensureWatchdogDrone();
    d.active = true;
    d.expireAt = simNow + WATCHDOG_DURATION;
    d.nextShotAt = simNow + 0.45;
    d.group.visible = true;
    if (!d.initialized) {
      d.initialized = true;
      d.pos.set(playerPos.x + 1.6, playerPos.y + 2.6, playerPos.z - 1.4);
    }
    updateStreakHud();
  }

  function updateWatchdogDrone(dt) {
    var d = watchdogDrone;
    if (!d) return;
    if (!d.active) {
      if (d.group.visible) d.group.visible = false;
      return;
    }
    if (simNow >= d.expireAt) {
      d.active = false;
      d.group.visible = false;
      updateStreakHud();
      return;
    }
    var orbitAng = simNow * 1.25;
    var wantX = playerPos.x + Math.cos(orbitAng) * 2.1;
    var wantY = playerPos.y + 2.5 + Math.sin(simNow * 2.6) * 0.18;
    var wantZ = playerPos.z + Math.sin(orbitAng) * 2.1;
    var follow = Math.min(1, 6.5 * dt);
    d.pos.x += (wantX - d.pos.x) * follow;
    d.pos.y += (wantY - d.pos.y) * follow;
    d.pos.z += (wantZ - d.pos.z) * follow;
    d.group.position.copy(d.pos);
    d.group.rotation.y = -(orbitAng + Math.PI / 2);
    if (simNow < d.nextShotAt) return;
    var best = null, bestD = 32 * 32;
    for (var i = 0; i < bots.length; i++) {
      var b = bots[i];
      if (!b || !b.alive) continue;
      var bx = b.pos.x - d.pos.x, bz = b.pos.z - d.pos.z;
      var dd = bx * bx + bz * bz;
      if (dd < bestD) { bestD = dd; best = b; }
    }
    if (!best) { d.nextShotAt = simNow + 0.35; return; }
    d.nextShotAt = simNow + 0.55;
    watchdogTmpFrom.set(d.pos.x, d.pos.y - 0.08, d.pos.z);
    watchdogTmpTo.set(best.pos.x, best.pos.y + 0.3 * best.classScale, best.pos.z);
    spawnTracer(watchdogTmpFrom, watchdogTmpTo, 0x22d3ee, 0.035, 0.12);
    spawnExplosion(watchdogTmpTo, 0x22d3ee, 0.32);
    watchdogTmpDir.subVectors(watchdogTmpTo, watchdogTmpFrom).normalize();
    damageBot(best, 7, watchdogTmpDir, 2, true);
  }

  function acquireMortarRing() {
    for (var i = 0; i < mortarRingPool.length; i++) {
      if (!mortarRingPool[i].visible) return mortarRingPool[i];
    }
    var mat = new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 6, 32), mat);
    ring.rotation.x = Math.PI / 2;
    ring.visible = false;
    scene.add(ring);
    mortarRingPool.push(ring);
    return ring;
  }

  function clearMortarStrike() {
    for (var i = 0; i < MORTAR_SHELLS.length; i++) {
      var s = MORTAR_SHELLS[i];
      if (s.ring) s.ring.visible = false;
    }
    MORTAR_SHELLS.length = 0;
  }

  function callMortarStrike() {
    clearMortarStrike();
    var targets = [];
    for (var i = 0; i < bots.length; i++) {
      var b = bots[i];
      if (b && b.alive) targets.push(b);
    }
    if (!targets.length) {
      showToast('MORTAR STRIKE — NO TARGETS');
      return;
    }
    targets.sort(function (a, c) { return a.pos.distanceToSquared(playerPos) - c.pos.distanceToSquared(playerPos); });
    playGameSfx('mortarIncoming');
    for (var k = 0; k < 3; k++) {
      var t = targets[k % targets.length];
      var jitter = (k > 0) ? 2.6 : 0;
      var tx = t.pos.x + (jitter ? (Math.random() - 0.5) * jitter : 0);
      var tz = t.pos.z + (jitter ? (Math.random() - 0.5) * jitter : 0);
      var ty = Math.max(0.05, t.pos.y - (t.classScale || 1) * 0.4);
      var ring = acquireMortarRing();
      ring.position.set(tx, ty + 0.14, tz);
      ring.scale.setScalar(MORTAR_RADIUS * 0.25);
      ring.material.opacity = 0.45;
      ring.visible = true;
      MORTAR_SHELLS.push({ x: tx, y: ty, z: tz, radius: MORTAR_RADIUS, startAt: simNow, at: simNow + 1.15 + k * 0.65, ring: ring });
    }
  }

  function updateMortarStrike(dt) {
    if (!MORTAR_SHELLS.length) return;
    for (var j = MORTAR_SHELLS.length - 1; j >= 0; j--) {
      var s = MORTAR_SHELLS[j];
      var total = Math.max(0.01, s.at - s.startAt);
      var p = Math.max(0, Math.min(1, 1 - (s.at - simNow) / total));
      if (s.ring) {
        s.ring.scale.setScalar(s.radius * (0.25 + 0.75 * p));
        s.ring.material.opacity = 0.3 + 0.45 * p;
      }
      if (simNow >= s.at) {
        if (s.ring) s.ring.visible = false;
        spawnExplosion(watchdogTmpTo.set(s.x, s.y + 0.35, s.z), 0xff7a2a, 2.2);
        addTrauma(0.35);
        playGameSfx('mortarImpact');
        var aliveSnapshot = bots.slice();
        for (var bi = 0; bi < aliveSnapshot.length; bi++) {
          var b = aliveSnapshot[bi];
          if (!b || !b.alive) continue;
          var bdx = b.pos.x - s.x, bdz = b.pos.z - s.z;
          var bdy = b.pos.y - s.y;
          if (bdx * bdx + bdz * bdz <= s.radius * s.radius && Math.abs(bdy) <= 5) {
            var dist = Math.sqrt(bdx * bdx + bdz * bdz) || 0.001;
            watchdogTmpDir.set(bdx / dist, 0.2, bdz / dist);
            damageBot(b, MORTAR_DAMAGE, watchdogTmpDir, 10, true);
          }
        }
        MORTAR_SHELLS.splice(j, 1);
      }
    }
  }

  function activateAegisOverdrive() {
    playGameSfx('aegis');
    aegisUntil = simNow + AEGIS_DURATION;
    playerOvershield = AEGIS_SHIELD;
    updateHUD();
    updateStreakHud();
  }

  function announceStreak(label, msg) {
    addKillfeed(label + ' — STREAK REWARD');
    showToast(msg);
    setStatus(msg);
  }

  function registerStreakKill() {
    if (gameMode !== 'arena' || tutorialActive || playerDead) return;
    lifeKillStreak += 1;
    var s = lifeKillStreak;
    if (s === STREAK_DRONE_AT) {
      activateWatchdogDrone();
      announceStreak('WATCHDOG DRONE', 'STREAK 3 — WATCHDOG DRONE ONLINE');
    } else if (s === STREAK_MORTAR_AT) {
      callMortarStrike();
      announceStreak('MORTAR STRIKE', 'STREAK 5 — MORTAR STRIKE INBOUND');
    } else if (s === STREAK_AEGIS_AT) {
      activateAegisOverdrive();
      announceStreak('AEGIS OVERDRIVE', 'STREAK 7 — AEGIS OVERDRIVE: SHIELD + FAST FIRE');
    } else if (s > STREAK_AEGIS_AT && (s - STREAK_AEGIS_AT) % 3 === 0) {
      activateWatchdogDrone();
      announceStreak('WATCHDOG DRONE', 'STREAK ' + s + ' — WATCHDOG DRONE RELAUNCHED');
    }
    updateStreakHud();
  }

  function updateStreakHud() {
    if (!streakHudEl && !streakNextEl) return;
    var s = lifeKillStreak || 0;
    var droneRem = (watchdogDrone && watchdogDrone.active) ? Math.max(0, watchdogDrone.expireAt - simNow) : 0;
    var aegisRem = Math.max(0, aegisUntil - simNow);
    var parts = [];
    if (droneRem > 0) parts.push('DRONE ' + Math.ceil(droneRem) + 's');
    if (aegisRem > 0) parts.push('AEGIS ' + Math.ceil(aegisRem) + 's');
    if (MORTAR_SHELLS.length > 0) parts.push('MORTAR INBOUND');
    var nextTxt;
    if (s < STREAK_DRONE_AT) nextTxt = 'NEXT: DRONE ' + (STREAK_DRONE_AT - s) + ' TO GO';
    else if (s < STREAK_MORTAR_AT) nextTxt = 'NEXT: MORTAR ' + (STREAK_MORTAR_AT - s) + ' TO GO';
    else if (s < STREAK_AEGIS_AT) nextTxt = 'NEXT: AEGIS ' + (STREAK_AEGIS_AT - s) + ' TO GO';
    else nextTxt = 'MAX TIER';
    if (parts.length) nextTxt = parts.join(' · ');
    var key = s + '|' + nextTxt;
    if (key === lastStreakHudKey) return;
    lastStreakHudKey = key;
    setText(streakHudEl, String(s));
    setText(streakNextEl, nextTxt);
  }

  function updateStreakSystems(dt) {
    if (gameMode !== 'arena') {
      if (watchdogDrone && watchdogDrone.active) { watchdogDrone.active = false; watchdogDrone.group.visible = false; }
      if (MORTAR_SHELLS.length) clearMortarStrike();
      if (aegisUntil || playerOvershield) { aegisUntil = 0; playerOvershield = 0; }
      return;
    }
    updateWatchdogDrone(dt);
    updateMortarStrike(dt);
    if (aegisUntil && simNow >= aegisUntil) {
      aegisUntil = 0;
      if (playerOvershield > 0) playerOvershield = 0;
      updateHUD();
    }
    updateStreakHud();
  }

  function resetStreakRewards() {
    lifeKillStreak = 0;
    aegisUntil = 0;
    playerOvershield = 0;
    if (watchdogDrone && watchdogDrone.active) {
      watchdogDrone.active = false;
      watchdogDrone.group.visible = false;
    }
    clearMortarStrike();
    lastStreakHudKey = '';
    updateStreakHud();
  }

  // ---- Dash ability ----
  function currentMoveWish() {
    var fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
    var rightX = Math.cos(yaw), rightZ = -Math.sin(yaw);
    var mx = 0, mz = 0;
    if (actionsDown.forward) { mx += fwdX; mz += fwdZ; }
    if (actionsDown.back) { mx -= fwdX; mz -= fwdZ; }
    if (actionsDown.right) { mx += rightX; mz += rightZ; }
    if (actionsDown.left) { mx -= rightX; mz -= rightZ; }
    if (touchMoveX !== 0 || touchMoveY !== 0) {
      mx += -fwdX * touchMoveY + rightX * touchMoveX;
      mz += -fwdZ * touchMoveY + rightZ * touchMoveX;
    }
    if (pollGamepad._mx || pollGamepad._my) {
      mx += -fwdX * pollGamepad._my + rightX * pollGamepad._mx;
      mz += -fwdZ * pollGamepad._my + rightZ * pollGamepad._mx;
    }
    var l = Math.sqrt(mx * mx + mz * mz);
    if (l > 0.05) { mx /= l; mz /= l; } else { mx = fwdX; mz = fwdZ; }
    return [mx, mz];
  }
  function tryStartDash() {
    if (playerDead || bossCutsceneT > 0 || paused) return false;
    if (simNow < dashReadyAt) return false;
    var wish = currentMoveWish();
    dashDirX = wish[0];
    dashDirZ = wish[1];
    dashUntil = simNow + DASH_TIME;
    dashReadyAt = simNow + DASH_COOLDOWN;
    if (hooks[0].active) releaseHook(0);
    if (hooks[1].active) releaseHook(1);
    if (isSliding) isSliding = false;
    markPlayerActed();
    if ((gameMode === 'run' || gameMode === 'pursuit') && !runStarted) startRunTimer();
    playGameSfx('dash');
    triggerDashFeel();
    updateDashHud();
    return true;
  }
  function updateDashHud() {
    var ready = simNow >= dashReadyAt;
    if (touchDashBtn && touchDashBtn.classList) {
      if (touchDashBtn._lastCooling !== !ready) {
        touchDashBtn._lastCooling = !ready;
        try { touchDashBtn.classList.toggle('cooling', !ready); } catch (eDashBtnCls) {}
      }
    }
    if (!dashStateEl) return;
    var txt = ready ? 'DASH READY' : ('DASH ' + Math.max(0, dashReadyAt - simNow).toFixed(1) + 's');
    if (txt !== lastDashHudTxt) {
      lastDashHudTxt = txt;
      dashStateEl.textContent = txt;
    }
    if (ready !== lastDashReadyState) {
      lastDashReadyState = ready;
      if (dashStateEl.classList) dashStateEl.classList.toggle('ready', ready);
    }
  }

  function updateArenaSpikes(dt) {
    if (spikeTickCd > 0) spikeTickCd = Math.max(0, spikeTickCd - dt);
    if (gameMode !== 'arena' || tutorialActive || playerDead) return;
    if (!ARENA_SPIKES.length || spikeTickCd > 0) return;
    var feetY = playerPos.y - PLAYER_HALF_H;
    for (var i = 0; i < ARENA_SPIKES.length; i++) {
      var s = ARENA_SPIKES[i];
      if (Math.abs(feetY - s[1]) > 1.25) continue;
      var dx = playerPos.x - s[0];
      var dz = playerPos.z - s[2];
      if (dx * dx + dz * dz > SPIKE_TRIGGER_RADIUS * SPIKE_TRIGGER_RADIUS) continue;
      spikeTickCd = SPIKE_TICK_CD;
      playGameSfx('spikeHit');
      damagePlayer(SPIKE_DAMAGE, 'SPIKES', { x: s[0], z: s[2] });
      if (!playerDead) {
        var d = Math.sqrt(dx * dx + dz * dz) || 0.001;
        velocity.x += (dx / d) * 7.5;
        velocity.z += (dz / d) * 7.5;
        velocity.y = Math.max(velocity.y, 4.5);
      }
      spawnExplosion(new THREE.Vector3(s[0], s[1] + 0.35, s[2]), 0xff7a2a, 0.6);
      addTrauma(0.3);
      break;
    }
  }

  function buildArenaVariant(def) {
    var half = def.half;
    var pal = def.palette;
    var themed = !!(def.realism && def.realism.theme);
    var group = new THREE.Group();
    group.visible = false;
    scene.add(group);
    var collector = { colliders: [], losMeshes: [], grappleMeshes: [] };

    // Floor & grid (island maps skip both: platforms float over the void).
    // terrain.floorStyle controls the floor treatment: 'grid' = GridHelper,
    // 'plates' / 'concentric' / 'fracture' = no grid (markings define the surface),
    // 'none' = islands / bare floor. Realism themes can add a procedural surface
    // texture (baked base colour, tiled by floor size) instead of the flat colour.
    var terrainDef = def.terrain || {};
    var floorStyle = terrainDef.floorStyle || (def.islands ? 'none' : 'grid');
    if (!def.islands) {
      var floorMat = new THREE.MeshStandardMaterial({ color: def.floorColor, roughness: 0.84, metalness: 0.06 });
      var texKind = def.realism && def.realism.floorTexture;
      if (texKind && texKind !== 'none') {
        // Clone the cached base texture per variant: repeat is per-arena, and
        // lazy builds must never mutate the shared cache entry another built
        // variant's floor material already points at. Clones share `.source`
        // (same canvas image), so only the repeat/view differs.
        var ftexBase = makeFloorTexture(texKind, def.floorColor);
        if (ftexBase) {
          var ftex = ftexBase.clone();
          ftex.needsUpdate = true;
          var frep = Math.max(4, Math.round(half / 5));
          ftex.repeat.set(frep, frep);
          floorMat.map = ftex;
          floorMat.color.setHex(0xffffff);
        }
      }
      var floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, half * 2), floorMat);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.receiveShadow = true;
      floorMesh.matrixAutoUpdate = false;
      floorMesh.updateMatrix();
      registerLambertMesh(floorMesh, false);
      group.add(floorMesh);
      collector.grappleMeshes.push(floorMesh);
      collector.losMeshes.push(floorMesh);

      if (floorStyle === 'grid' && !themed) {
        var grid = new THREE.GridHelper(half * 2, half, pal.gridCenter, pal.gridLine);
        grid.position.y = 0.02;
        grid.matrixAutoUpdate = false;
        grid.updateMatrix();
        group.add(grid);
      }
    }

    // Perimeter walls with trim along the top edge (realism themes drop the
    // sci-fi neon trim: blocks/walls/props carry realistic detail instead).
    // Island maps have a sea plane far below y=0, so the walls extend down
    // past the water instead of hovering with a gap underneath.
    var wallTrim = themed ? null : pal.trim;
    var wallBottom = 0;
    if (def.islands) {
      var wallLiquidY = (def.realism && typeof def.realism.liquidY === 'number') ? def.realism.liquidY : null;
      wallBottom = (wallLiquidY !== null) ? Math.min(-2, wallLiquidY - 2) : -16;
    }
    var wallH = WALL_HEIGHT - wallBottom;
    var wallY = (WALL_HEIGHT + wallBottom) * 0.5;
    addBoxBlock(0, wallY, -half - 1, half * 2 + 4, wallH, 2, pal.wall, true, wallTrim, group, collector);
    addBoxBlock(0, wallY, half + 1, half * 2 + 4, wallH, 2, pal.wall, true, wallTrim, group, collector);
    addBoxBlock(-half - 1, wallY, 0, 2, wallH, half * 2, pal.wall, true, wallTrim, group, collector);
    addBoxBlock(half + 1, wallY, 0, 2, wallH, half * 2, pal.wall, true, wallTrim, group, collector);

    // Invisible tall perimeter extensions: collision only up to y=34 (same XZ footprints,
    // mesh:null so LOS skips them and grapple raycast never targets them)
    collector.colliders.push({ minX: -half - 2, maxX: half + 2, minY: WALL_HEIGHT, maxY: 34, minZ: -half - 2, maxZ: -half, mesh: null });
    collector.colliders.push({ minX: -half - 2, maxX: half + 2, minY: WALL_HEIGHT, maxY: 34, minZ: half, maxZ: half + 2, mesh: null });
    collector.colliders.push({ minX: -half - 2, maxX: -half, minY: WALL_HEIGHT, maxY: 34, minZ: -half, maxZ: half, mesh: null });
    collector.colliders.push({ minX: half, maxX: half + 2, minY: WALL_HEIGHT, maxY: 34, minZ: -half, maxZ: half, mesh: null });

    // Larger maps (2026-12): the authored layouts were tuned for baseHalf, so
    // scale footprints + positions by half/baseHalf. Distances grow with the
    // map while heights stay authored, so routes between decks need grapples.
    var scaleXZ = def.baseHalf ? (half / def.baseHalf) : 1;
    var scaledBlocks = [];
    for (var bbi = 0; bbi < def.blocks.length; bbi++) {
      var bb = def.blocks[bbi];
      var bw = bb[3] > 20 ? bb[3] * scaleXZ : bb[3];
      var bd = bb[5] > 20 ? bb[5] * scaleXZ : bb[5];
      addBoxBlock(bb[0] * scaleXZ, bb[1], bb[2] * scaleXZ, bw, bb[4], bd, bb[6], true, themed ? null : bb[7], group, collector);
      scaledBlocks.push({ x: bb[0] * scaleXZ, y: bb[1], z: bb[2] * scaleXZ, w: bw, h: bb[4], d: bd });
    }

    // Island maps: the authored blocks float as islands over the void; add
    // landable slabs under the player spawn, jump pads and bot spawns.
    if (def.islands) {
      addBoxBlock(0, -0.5, half - 8, 7, 1, 7, pal.wall, true, themed ? null : pal.trim, group, collector);
      for (var isi = 0; isi < def.padPositions.length; isi++) {
        addBoxBlock(def.padPositions[isi][0] * scaleXZ, -0.5, def.padPositions[isi][1] * scaleXZ, 5, 1, 5, pal.wall, true, themed ? null : pal.trim, group, collector);
      }
      for (var isj = 0; isj < def.botSpawns.length; isj++) {
        addBoxBlock(def.botSpawns[isj][0] * scaleXZ, 0, def.botSpawns[isj][2] * scaleXZ, 5, 1, 5, pal.wall, true, themed ? null : pal.trim, group, collector);
      }
    }

    mergeStaticBoxes(group, collector);
    buildVariantTerrain(group, def);
    buildArenaRealism(group, def, scaledBlocks, collector);
    buildArenaSpikes(group, def.spikes, scaleXZ);
    var eggPickupsBuilt = buildEggPickups(group, def.eggPickups, scaleXZ);

    var rings = [];
    if (!(def.realism && def.realism.holoRings === false)) {
      for (var rgi = 0; rgi < def.rings.length; rgi++) {
        var rg = def.rings[rgi];
        createVariantHoloRing(group, rings, rg[0] * scaleXZ, rg[1], rg[2] * scaleXZ, rg[3], rg[4]);
      }
    }

    ARENA_VARIANTS[def.id] = {
      id: def.id,
      half: half,
      scaleXZ: scaleXZ,
      islands: !!def.islands,
      hookRange: def.hookRange,
      palette: pal,
      group: group,
      colliders: collector.colliders,
      losMeshes: collector.losMeshes,
      grappleMeshes: collector.grappleMeshes,
      rings: rings,
      boss: def.boss,
      pickupPositions: def.pickupPositions,
      padPositions: def.padPositions,
      botSpawns: def.botSpawns,
      spikes: def.spikes || [],
      eggPickups: eggPickupsBuilt
    };
  }

  // ---- Lazy arena variant building (Module 24) ----------------------------
  // At startup only the selected arena (loadArenaVariantId(), default classic)
  // is built synchronously, so first paint isn't held back by five other
  // arenas. The remaining variants are built one per idle tick while the menu
  // is paused (never during gameplay, the Auto menu probe or a boss cutscene)
  // and can always be built synchronously on demand (arena pick, Gauntlet Run,
  // Pursuit Escape) — buildArenaVariant() only publishes ARENA_VARIANTS[id]
  // after every array/group is complete, so there is no half-built state.
  // Gauntlet Run + Pursuit courses are built against the original frozen arena
  // layout (levels/run-base-variant.json) — never against an arena-selectable
  // layout, so arena layouts can be redesigned freely without breaking courses.
  var RUN_BASE_VARIANT_ID = 'runbase';
  var ARENA_SELECTABLE_IDS = [];
  (function () {
    var selectableOrder = ['classic', 'foundry', 'spire', 'crater', 'shatter'];
    for (var soi = 0; soi < selectableOrder.length; soi++) {
      if (ARENA_VARIANT_DEFS[selectableOrder[soi]]) ARENA_SELECTABLE_IDS.push(selectableOrder[soi]);
    }
  })();
  var initialBuiltVariantIds = [];
  var startupBuildPhaseDone = false;
  var arenaPrebuildQueue = [];
  var arenaWarmQueue = [];
  var arenaWarmedIds = {};
  var arenaIdlePumpActive = false;
  var arenaIdlePumpScheduled = false;
  var arenaIdlePumpTimer = 0;
  var arenaWarmRT = null;
  var arenaWarmSavedQuat = null;
  var arenaWarmSavedPos = { x: 0, y: 0, z: 0 };
  var arenaWarmVisBackup = {};
  var arenaIdleStats = { buildsInIdle: 0, buildsSyncOnDemand: 0, warmsInIdle: 0, lastPumpBlockedReason: '' };

  function variantDefForId(id) {
    if (id === RUN_BASE_VARIANT_ID) {
      var runBaseDef = window.SCRAPLINE_RUN_BASE_VARIANT;
      if (!runBaseDef) return null;
      runBaseDef.id = RUN_BASE_VARIANT_ID;
      return runBaseDef;
    }
    return ARENA_VARIANT_DEFS[id] || null;
  }

  // eastRideStrip is created further down (outside buildArenaVariant), so it is
  // attached to the classic group whenever classic is built — including lazy
  // builds after the strip exists. It must NEVER fall back to the global scene
  // (that would leak the cyan strip into every other arena).
  function attachClassicVariantExtras(variant) {
    if (!variant || variant.id !== 'classic') return;
    if (typeof eastRideStrip !== 'undefined' && eastRideStrip && eastRideStrip.parent !== variant.group) {
      variant.group.add(eastRideStrip);
    }
  }

  function ensureArenaVariantBuilt(id, fromIdle) {
    if (id && ARENA_VARIANTS[id]) {
      attachClassicVariantExtras(ARENA_VARIANTS[id]);
      return ARENA_VARIANTS[id];
    }
    if (!id) return null;
    var def = variantDefForId(id);
    if (!def) return null;
    buildArenaVariant(def);
    var builtVariant = ARENA_VARIANTS[def.id] || null;
    attachClassicVariantExtras(builtVariant);
    if (startupBuildPhaseDone) {
      if (fromIdle) arenaIdleStats.buildsInIdle += 1;
      else arenaIdleStats.buildsSyncOnDemand += 1;
    }
    return builtVariant;
  }

  function ensureAllArenaVariantsBuilt() {
    var built = [];
    var ei;
    for (ei = 0; ei < ARENA_SELECTABLE_IDS.length; ei++) {
      var ev = ensureArenaVariantBuilt(ARENA_SELECTABLE_IDS[ei]);
      if (ev) built.push(ev.id);
    }
    if (window.SCRAPLINE_RUN_BASE_VARIANT) {
      var rv = ensureArenaVariantBuilt(RUN_BASE_VARIANT_ID);
      if (rv) built.push(rv.id);
    }
    return built;
  }

  // Returns '' when the menu is idle enough for prebuild/warm work, otherwise a
  // short reason string (recorded in arenaIdleStats.lastPumpBlockedReason).
  function arenaPumpBlockedReason() {
    if (paused !== true) return 'gameplay';
    if (overlayEl && overlayEl.classList && overlayEl.classList.contains('hidden')) return 'overlay-hidden';
    if (!probeDone && qualityMode === 'auto') return 'probe';
    if (document.hidden) return 'hidden';
    if (bossCutsceneT > 0) return 'cutscene';
    if (playerDead) return 'dead';
    return '';
  }

  // Synchronous, bounded GPU warm for one built variant: precompiles its
  // materials against the main scene's lights, uploads its floor texture(s)
  // and renders one 64x64 offscreen frame to force VBO + shadow-depth upload.
  // Every mutated renderer/camera/visibility value is restored in `finally`.
  function warmArenaVariantGpu(id) {
    var variant = ARENA_VARIANTS[id];
    if (!variant || !variant.group) return false;
    if (arenaWarmedIds[id]) return false;
    var group = variant.group;
    var vid;
    var prevRT = null;
    var switchedRT = false;
    if (!arenaWarmSavedQuat) arenaWarmSavedQuat = new THREE.Quaternion();
    arenaWarmSavedPos.x = camera.position.x;
    arenaWarmSavedPos.y = camera.position.y;
    arenaWarmSavedPos.z = camera.position.z;
    arenaWarmSavedQuat.copy(camera.quaternion);
    var wasVisible = group.visible;
    try {
      for (vid in ARENA_VARIANTS) {
        if (!Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, vid)) continue;
        arenaWarmVisBackup[vid] = ARENA_VARIANTS[vid].group.visible;
      }
      group.visible = true;
      if (typeof renderer.compile === 'function') {
        try { renderer.compile(group, camera, scene); } catch (eCompile) { /* warm is best-effort */ }
      }
      group.traverse(function (node) {
        if (!node || !node.isMesh || !node.material) return;
        var mats = Array.isArray(node.material) ? node.material : [node.material];
        for (var mi = 0; mi < mats.length; mi++) {
          var mt = mats[mi];
          if (mt && mt.map && typeof renderer.initTexture === 'function') {
            try { renderer.initTexture(mt.map); } catch (eInitTex) { /* best-effort */ }
          }
        }
      });
      if (!arenaWarmRT) {
        arenaWarmRT = new THREE.WebGLRenderTarget(64, 64, { depthBuffer: true, stencilBuffer: false });
      }
      for (vid in ARENA_VARIANTS) {
        if (!Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, vid)) continue;
        ARENA_VARIANTS[vid].group.visible = (vid === id);
      }
      camera.position.set(0, Math.max(18, variant.half * 0.5), variant.half * 0.8);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      prevRT = renderer.getRenderTarget();
      switchedRT = true;
      renderer.setRenderTarget(arenaWarmRT);
      renderer.render(scene, camera);
      arenaWarmedIds[id] = true;
    } catch (eWarm) {
      // Best-effort: leave the variant unwarmed so a later pump tick can retry.
    } finally {
      if (switchedRT) {
        try { renderer.setRenderTarget(prevRT); } catch (eRT) { /* ignore */ }
      }
      for (vid in arenaWarmVisBackup) {
        if (!Object.prototype.hasOwnProperty.call(arenaWarmVisBackup, vid)) continue;
        if (ARENA_VARIANTS[vid] && ARENA_VARIANTS[vid].group) ARENA_VARIANTS[vid].group.visible = arenaWarmVisBackup[vid];
      }
      if (ARENA_VARIANTS[id] && ARENA_VARIANTS[id].group) ARENA_VARIANTS[id].group.visible = wasVisible;
      camera.position.set(arenaWarmSavedPos.x, arenaWarmSavedPos.y, arenaWarmSavedPos.z);
      camera.quaternion.copy(arenaWarmSavedQuat);
      camera.updateMatrixWorld();
    }
    return !!arenaWarmedIds[id];
  }

  // One pump work step: at most ONE variant build + ONE GPU warm per tick.
  function pumpArenaPrebuildTick(force) {
    if (!arenaPrebuildQueue.length && !arenaWarmQueue.length) {
      arenaIdlePumpActive = false;
      return false;
    }
    var blocked = force ? '' : arenaPumpBlockedReason();
    arenaIdleStats.lastPumpBlockedReason = blocked;
    if (blocked) {
      arenaIdlePumpActive = true;
      return false;
    }
    if (arenaPrebuildQueue.length) {
      var nextId = arenaPrebuildQueue.shift();
      if (!ARENA_VARIANTS[nextId]) ensureArenaVariantBuilt(nextId, true);
      if (ARENA_VARIANTS[nextId] && !arenaWarmedIds[nextId] && arenaWarmQueue.indexOf(nextId) < 0) {
        arenaWarmQueue.push(nextId);
      }
    }
    if (arenaWarmQueue.length) {
      var warmId = arenaWarmQueue.shift();
      if (warmArenaVariantGpu(warmId)) arenaIdleStats.warmsInIdle += 1;
    }
    arenaIdlePumpActive = (arenaPrebuildQueue.length > 0 || arenaWarmQueue.length > 0);
    return true;
  }

  function scheduleArenaIdlePump(delayMs) {
    if (arenaIdlePumpScheduled) return;
    if (!arenaPrebuildQueue.length && !arenaWarmQueue.length) {
      arenaIdlePumpActive = false;
      return;
    }
    arenaIdlePumpScheduled = true;
    arenaIdlePumpActive = true;
    var ms = (typeof delayMs === 'number') ? delayMs : 40;
    var fired = false;
    function firePump() {
      if (fired) return;
      fired = true;
      arenaIdlePumpScheduled = false;
      pumpArenaPrebuild();
    }
    try {
      if (typeof window.requestIdleCallback === 'function') {
        var idleHandle = window.requestIdleCallback(function () { firePump(); }, { timeout: 150 });
        // Backstop timer: headless/background throttling can starve idle
        // callbacks; this guarantees exactly one pump still runs.
        arenaIdlePumpTimer = window.setTimeout(function () {
          if (fired) return;
          try { if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleHandle); } catch (eCancelIdle) {}
          firePump();
        }, ms + 200);
      } else {
        arenaIdlePumpTimer = window.setTimeout(function () {
          arenaIdlePumpTimer = 0;
          firePump();
        }, ms);
      }
    } catch (eSchedIdle) {
      arenaIdlePumpScheduled = false;
    }
  }

  function pumpArenaPrebuild() {
    var didWork = pumpArenaPrebuildTick(false);
    if (arenaPrebuildQueue.length || arenaWarmQueue.length) {
      scheduleArenaIdlePump(didWork ? 40 : 250);
    } else {
      arenaIdlePumpActive = false;
    }
  }

  function startArenaIdlePrebuild() {
    if (arenaPrebuildQueue.length || arenaWarmQueue.length) scheduleArenaIdlePump(300);
  }

  // Startup: build ONLY the stored/selected arena synchronously.
  var startupVariantId = loadArenaVariantId();
  ensureArenaVariantBuilt(startupVariantId);
  if (!ARENA_VARIANTS[startupVariantId] && !ARENA_VARIANTS.classic) ensureArenaVariantBuilt('classic');
  initialBuiltVariantIds = Object.keys(ARENA_VARIANTS);
  startupBuildPhaseDone = true;
  // Idle work queues: runbase first (so Run/Pursuit never block on a build),
  // then the remaining selectable arenas in picker order. The initial variant
  // starts in the warm queue so all built variants get GPU-warmed in the menu.
  if (window.SCRAPLINE_RUN_BASE_VARIANT && !ARENA_VARIANTS[RUN_BASE_VARIANT_ID]) {
    arenaPrebuildQueue.push(RUN_BASE_VARIANT_ID);
  }
  for (var pqi = 0; pqi < ARENA_SELECTABLE_IDS.length; pqi++) {
    var pqId = ARENA_SELECTABLE_IDS[pqi];
    if (!ARENA_VARIANTS[pqId] && arenaPrebuildQueue.indexOf(pqId) < 0) arenaPrebuildQueue.push(pqId);
  }
  arenaWarmQueue = initialBuiltVariantIds.slice();

  function applyArenaPalette() {
    var variant = ARENA_VARIANTS[activeArenaVariantId] || ARENA_VARIANTS.classic;
    if (!variant || !variant.palette) return;
    var p = variant.palette;
    try {
      if (scene.background && scene.background.setHex) scene.background.setHex(p.background);
      else scene.background = new THREE.Color(p.background);
    } catch (ePalBg) { /* cosmetic */ }
    try {
      if (arenaFog && arenaFog.color && arenaFog.color.setHex) arenaFog.color.setHex(p.fog);
    } catch (ePalFog) { /* cosmetic */ }
    try {
      if (hemiLight && hemiLight.color && hemiLight.color.setHex) hemiLight.color.setHex(p.hemiSky);
      if (hemiLight && hemiLight.groundColor && hemiLight.groundColor.setHex) hemiLight.groundColor.setHex(p.hemiGround);
    } catch (ePalHemi) { /* cosmetic */ }
    try {
      if (dirLight && dirLight.color && dirLight.color.setHex) dirLight.color.setHex(p.dir);
    } catch (ePalDir) { /* cosmetic */ }
    try {
      if (fillLight && fillLight.color && fillLight.color.setHex) fillLight.color.setHex(p.fill);
    } catch (ePalFill) { /* cosmetic */ }
  }

  // opts.forRun: apply classic geometry for Gauntlet Run without changing the
  // player's selected arena (switchMode re-applies the selection in arena mode).
  // Never calls resetGame: callers (arena-row click, switchMode, init) own resets.
  function applyArenaVariant(id, opts) {
    opts = opts || {};
    // Run/Pursuit geometry always uses the frozen run-base layout.
    if (opts.forRun || id === RUN_BASE_VARIANT_ID) id = RUN_BASE_VARIANT_ID;
    // Lazy variants: build synchronously on demand (early arena click before
    // idle prebuild ran, Run/Pursuit before runbase was idle-built, etc.).
    ensureArenaVariantBuilt(id);
    var variant = ARENA_VARIANTS[id] || ARENA_VARIANTS[RUN_BASE_VARIANT_ID] || ensureArenaVariantBuilt('classic');
    if (!variant) return false;
    if (gameMode === 'run' && !opts.forRun) {
      refreshArenaSelect();
      return false;
    }
    if (!opts.forRun) {
      selectedArenaVariantId = variant.id;
      try {
        if (window.localStorage) window.localStorage.setItem(ARENA_STORAGE_KEY, variant.id);
      } catch (eArenaSave) { /* cosmetic */ }
    }
    if (!opts.forRun && bossBot) {
      // Changing arena geometry with a live boss would leave it anchored to
      // stale coordinates; drop it so resetGame's schedule starts cleanly.
      removeBossBot();
    }
    clearBossSpecialVisuals();
    if (!opts.forRun) {
      bossDropRoll = null;
      clearBossDrop();
    }
    activeArenaVariantId = variant.id;
    if (!opts.forRun) ensureBossPoolForVariant(variant.id);
    ARENA_HALF = variant.half;
    currentVariantIslands = !!variant.islands;
    spawnZ = ARENA_HALF - 8;
    arenaHookRange = variant.hookRange;
    for (var vid in ARENA_VARIANTS) {
      if (Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, vid)) {
        ARENA_VARIANTS[vid].group.visible = (vid === variant.id);
      }
    }
    colliders = variant.colliders.slice();
    colliderMeshes = variant.losMeshes.slice();
    grappleTargets = variant.grappleMeshes.slice();
    if (gameMode === 'arena') {
      for (var bgmi = 0; bgmi < botGrappleMeshes.length; bgmi++) {
        grappleTargets.push(botGrappleMeshes[bgmi]);
      }
    }
    if (typeof spiderGrappleMeshes !== 'undefined') {
      for (var sgmi = 0; sgmi < spiderGrappleMeshes.length; sgmi++) {
        grappleTargets.push(spiderGrappleMeshes[sgmi]);
      }
    }
    holoRings = variant.rings;
    applyArenaPalette();
    var vScale = variant.scaleXZ || 1;
    ARENA_SPIKES = [];
    if (variant.spikes) {
      for (var spi = 0; spi < variant.spikes.length; spi++) {
        var spk = variant.spikes[spi];
        if (spk) ARENA_SPIKES.push([spk[0] * vScale, spk[1], spk[2] * vScale]);
      }
    }
    spikeTickCd = 0;
    EGG_PICKUPS = variant.eggPickups || [];
    if (pickups && variant.pickupPositions) {
      for (var pui = 0; pui < variant.pickupPositions.length && pui < pickups.length; pui++) {
        var pp = variant.pickupPositions[pui];
        if (!pickups[pui] || !pp) continue;
        pickups[pui].pos.set(pp[0] * vScale, pp[1], pp[2] * vScale);
        pickups[pui].baseY = pp[1];
        if (pickups[pui].mesh) pickups[pui].mesh.position.set(pp[0] * vScale, pp[1], pp[2] * vScale);
      }
    }
    if (jumpPads && variant.padPositions) {
      for (var jui = 0; jui < variant.padPositions.length && jui < jumpPads.length; jui++) {
        var jpPos = variant.padPositions[jui];
        if (!jumpPads[jui] || !jpPos) continue;
        jumpPads[jui].x = jpPos[0] * vScale;
        jumpPads[jui].z = jpPos[1] * vScale;
        if (jumpPads[jui].group) jumpPads[jui].group.position.set(jpPos[0] * vScale, 0.12, jpPos[1] * vScale);
      }
    }
    if (BOT_SPAWNS && variant.botSpawns) {
      for (var bsi3 = 0; bsi3 < variant.botSpawns.length && bsi3 < BOT_SPAWNS.length; bsi3++) {
        var bsp = variant.botSpawns[bsi3];
        if (BOT_SPAWNS[bsi3] && bsp) BOT_SPAWNS[bsi3].set(bsp[0] * vScale, bsp[1], bsp[2] * vScale);
      }
    }
    if (BOT_GRAPPLE_ANCHORS && BOT_GRAPPLE_ANCHORS_CLASSIC) {
      var anchorScale = variant.half / 24;
      for (var bga2 = 0; bga2 < BOT_GRAPPLE_ANCHORS.length && bga2 < BOT_GRAPPLE_ANCHORS_CLASSIC.length; bga2++) {
        var ancC = BOT_GRAPPLE_ANCHORS_CLASSIC[bga2];
        BOT_GRAPPLE_ANCHORS[bga2].set(ancC.x * anchorScale, ancC.y, ancC.z * anchorScale);
      }
    }
    floorMesh = variant.losMeshes[0] || floorMesh;
    // Zone partition walls are toggled by setActiveZone(). Include every
    // course's zone colliders so switching courses never drops the new room's
    // walls (disabled entries are skipped by the collision queries).
    if (typeof RUN_COURSES !== 'undefined') {
      for (var zciAll = 0; zciAll < RUN_COURSES.length; zciAll++) {
        var zcList = RUN_COURSES[zciAll] && RUN_COURSES[zciAll].zoneColliders;
        if (!zcList) continue;
        for (var zciAllJ = 0; zciAllJ < zcList.length; zciAllJ++) colliders.push(zcList[zciAllJ]);
      }
    }
    rebuildLosMeshes();
    rebuildColliderGrid();
    refreshWeaponTargets();
    refreshArenaSelect();
    return true;
  }


  // Gauntlet Run v3: three data-driven courses (rings built here; cores/sentries below)
  var RUN_RING_COLOR = 0xff2fd6;
  // Long sky courses (2026-12): 10 rings each, spaced 14-28m apart at
  // perch-to-perch heights no jump can walk. Every ring has a respawn perch
  // (respawn = [x, feetY, z], auto-built below); touching the factory floor
  // downs the unit and redeploys at the last passed ring (+3s).
  var RUN_COURSES = [
    {
      name: 'SWING SHIFT', spawn: new THREE.Vector3(0, 5.95, 22.2), yaw: 0, pitch: 0.12,
      spawnFeet: [0, 5, 22.2],
      goal: 'Ride the pad off the start deck, grapple the beams and towers, release with SPACE to fly ring to ring. Touch the floor and you redeploy at the last ring (+3s).',
      grades: { S: 30, A: 45, B: 70 },
      blocks: [
        [0, 4.5, 21, 7, 1, 6, 0x334155, 0xff2fd6],
        [-10, 16, 8, 16, 0.8, 1.2, 0x475569, 0xff2fd6],
        [10, 15, -12, 1.2, 0.8, 16, 0x475569, 0xff2fd6],
        [0, 18, -16, 18, 0.8, 1.2, 0x475569, 0xff2fd6],
        [-19, 14, 6, 1.2, 0.8, 14, 0x475569, 0xff2fd6],
        [14, 12, 14, 16, 0.8, 1.2, 0x475569, 0xff2fd6]
      ],
      padDefs: [{ x: 0, z: 19.5, y: 5 }, { x: 15, z: -16, y: 8.5 }, { x: -18, z: 16, y: 12.5 }],
      rings: [
        { label: 'PAD LAUNCH', pos: new THREE.Vector3(0, 12, 16), respawn: [0, 5, 19], padTrigger: true },
        { label: 'BEAM SWING', pos: new THREE.Vector3(-15, 15, 6), respawn: [-13, 9.5, 9] },
        { label: 'TOWER TOP', pos: new THREE.Vector3(-20, 20, -14), respawn: [-20, 18.05, -17] },
        { label: 'NORTH BEAM', pos: new THREE.Vector3(0, 17, -21), respawn: [0, 10.2, -22.5] },
        { label: 'EAST DIVE', pos: new THREE.Vector3(17, 13, -13), respawn: [15, 8.5, -16] },
        { label: 'RIM RUN', pos: new THREE.Vector3(21, 11, 6), respawn: [20, 9, 8] },
        { label: 'SOUTH SWING', pos: new THREE.Vector3(6, 16, 19), respawn: [4, 10, 21] },
        { label: 'WEST PERCH', pos: new THREE.Vector3(-16, 18, 18), respawn: [-18, 12.5, 16] },
        { label: 'FIN SWING', pos: new THREE.Vector3(-23, 13, -2), respawn: [-21, 8, 1] },
        { label: 'CORE GATE', pos: new THREE.Vector3(0, 21, -2), respawn: [0, 15.5, -4] }
      ],
      corePositions: [[-20, 17, -10], [18, 9, -2], [-19, 11, 2]],
      sentryPos: [20, 18.4, -20]
    },
    {
      name: 'SLIDE LINE', spawn: new THREE.Vector3(-22.2, 5.95, 8), yaw: -1.5708, pitch: 0.05,
      spawnFeet: [-22.2, 5, 8],
      goal: 'Low perches and slide lanes, long hops between them. Hold C to slide, ride the pads, grapple the beams. Touch the floor and you redeploy at the last ring (+3s).',
      grades: { S: 28, A: 42, B: 65 },
      blocks: [
        [-23, 4.5, 8, 6, 1, 7, 0x334155, 0xff2fd6],
        [-2, 4, 13, 10, 0.8, 2.6, 0x475569, 0xff2fd6],
        [4, 7, -15, 10, 0.8, 2.6, 0x475569, 0xff2fd6],
        [-14, 10, -2, 1.2, 0.8, 14, 0x475569, 0xff2fd6],
        [16, 12, 4, 1.2, 0.8, 16, 0x475569, 0xff2fd6]
      ],
      padDefs: [{ x: -21, z: 8, y: 5 }, { x: 14, z: 8, y: 8 }, { x: -19, z: -4, y: 7.5 }],
      rings: [
        { label: 'PAD LAUNCH', pos: new THREE.Vector3(-13, 10, 8), respawn: [-20, 5.2, 8], padTrigger: true },
        { label: 'LOW LINE', pos: new THREE.Vector3(-4, 7, 12), respawn: [-6, 4.5, 13] },
        { label: 'SOUTH HOP', pos: new THREE.Vector3(8, 8, 18), respawn: [10, 5, 19] },
        { label: 'PAD LAUNCH II', pos: new THREE.Vector3(16, 13, 10), respawn: [14, 8, 8], padTrigger: true },
        { label: 'EAST GATE', pos: new THREE.Vector3(19, 9, -4), respawn: [17, 5.5, -6] },
        { label: 'NORTH SLIDE', pos: new THREE.Vector3(8, 12, -14), respawn: [6, 7.5, -15] },
        { label: 'WEST RETURN', pos: new THREE.Vector3(-8, 14, -16), respawn: [-10, 9, -14] },
        { label: 'HIGH RAIL', pos: new THREE.Vector3(-18, 12, -6), respawn: [-19, 7.5, -4] },
        { label: 'CENTER CLIMB', pos: new THREE.Vector3(-6, 17, 2), respawn: [-8, 11.5, 3] },
        { label: 'FINISH SPIRE', pos: new THREE.Vector3(4, 20, -6), respawn: [2, 15, -8] }
      ],
      corePositions: [[-2, 6.5, 11], [12, 8, -2], [-12, 13, -12]],
      sentryPos: [3, 6.9, 3]
    },
    {
      name: 'PERCH PROTOCOL', spawn: new THREE.Vector3(22.2, 5.95, 16), yaw: 1.5708, pitch: 0.18,
      spawnFeet: [22.2, 5, 16],
      goal: 'Climb the perimeter: perch to perch around all four towers, kick off the fin, finish high over center. Touch the floor and you redeploy at the last ring (+3s).',
      grades: { S: 34, A: 52, B: 80 },
      blocks: [
        [23, 4.5, 16, 6, 1, 6, 0x334155, 0xff2fd6],
        [0, 16.5, 23, 18, 0.8, 1.2, 0x475569, 0xff2fd6],
        [0, 17.5, -23, 18, 0.8, 1.2, 0x475569, 0xff2fd6],
        [-23, 14, 0, 1.2, 0.8, 16, 0x475569, 0xff2fd6],
        [23, 13, -10, 1.2, 0.8, 14, 0x475569, 0xff2fd6]
      ],
      padDefs: [{ x: 21, z: 16, y: 5 }, { x: -20, z: -16, y: 14.5 }],
      rings: [
        { label: 'EAST PERCH', pos: new THREE.Vector3(20, 15, 18), respawn: [21, 10.5, 16] },
        { label: 'SOUTH RAIL', pos: new THREE.Vector3(4, 18, 23), respawn: [2, 13, 22] },
        { label: 'SW TOWER', pos: new THREE.Vector3(-20, 19, 19), respawn: [-20, 13.5, 18] },
        { label: 'WEST FIN', pos: new THREE.Vector3(-23, 13, 2), respawn: [-21, 8.5, 0] },
        { label: 'NW TOWER', pos: new THREE.Vector3(-20, 20, -18), respawn: [-20, 14.5, -16] },
        { label: 'NORTH RAIL', pos: new THREE.Vector3(-4, 17, -23), respawn: [-6, 12, -22] },
        { label: 'NE TOWER', pos: new THREE.Vector3(20, 20, -19), respawn: [20, 14.5, -17] },
        { label: 'FIN KICK', pos: new THREE.Vector3(23, 12, -3), respawn: [21, 8, -5] },
        { label: 'DIAG BEAM', pos: new THREE.Vector3(11, 16, 11), respawn: [9, 11, 9] },
        { label: 'FINISH', pos: new THREE.Vector3(0, 22, 0), respawn: [0, 16.5, -2] }
      ],
      corePositions: [[0, 15, 20], [-16, 11, 2], [16, 14, -14]],
      sentryPos: [20, 18.4, -20]
    },
    {
      name: 'B0 · TRAINING BAY', spawn: new THREE.Vector3(16, 1.05, 16), yaw: 0.3, pitch: 0.05,
      goal: 'Learn the moves gate by gate: slide, pad, grapple, wallride, core.',
      introGoal: 'Training Bay: slide, pad, grapple, wallride, then shoot the core.',
      grades: { S: 999, A: 999, B: 999 },
      training: true,
      rings: [
        { label: 'SLIDE GATE', pos: new THREE.Vector3(16, 2, 8), require: 'slide', coach: 'Gate 1: press C to SLIDE through the ring' },
        { label: 'PAD GATE', pos: new THREE.Vector3(10, 6, 10), padTrigger: true, require: 'pad', coach: 'Ride the cyan pad up through the ring' },
        { label: 'GRAPPLE GATE', pos: new THREE.Vector3(6, 11, 0), require: 'hook', coach: 'Hold LMB on the beam to grapple through' },
        { label: 'WALLRIDE GATE', pos: new THREE.Vector3(21, 5, -8), require: 'wallride', coach: 'Jump at the east wall at speed to WALLRIDE, SPACE to jump off through the ring' },
        { label: 'EXIT GATE', pos: new THREE.Vector3(8, 5, -16), require: 'core', coach: 'Shoot the orange core, then exit through the final ring' }
      ],
      corePositions: [[8, 7, -14]],
      sentryPos: null
    },
    {
      name: 'ROOM 01 · EXTRACTION TEST', spawn: new THREE.Vector3(12.5, 1.05, 17), yaw: 0.12, pitch: 0.06, // nudged west: brief (16,17) is inside the (16,16) pillar footprint
      goal: 'Reach the glowing EXIT door at the far end. R restarts instantly.',
      introGoal: 'Reach the glowing EXIT door at the far end. R restarts instantly.',
      grades: { S: 13, A: 18, B: 28 },
      zoneRectOverride: { x0: 8, x1: 23, z0: -20, z1: 20 },
      mvp: true,
      hurdleSpec: { x: 16, y: 0.45, z: 12, w: 6, h: 0.9, d: 0.8 },
      guidePoints: [[12.5, 2, 16], [12, 7, 9], [13, 6, 0], [19, 5, -9], [20, 3, -17]],
      exitColumn: true,
      rings: [
        { label: 'EXIT', pos: new THREE.Vector3(20, 3, -18) }
      ],
      corePositions: [],
      sentryPos: null
    },
    {
      name: 'ROOM 02 · LONG SHOT', spawn: new THREE.Vector3(-19.5, 1.05, 17), yaw: 0, pitch: 0.05,
      goal: 'Same clear lane, harder jumps: hurdle, grapple to the perch, wallride the west wall over the jut, exit straight ahead.',
      introGoal: 'Same clear lane — harder jumps. Exit straight ahead. R restarts.',
      grades: { S: 20, A: 28, B: 42 },
      mvp: true,
      zoneRectOverride: { x0: -23, x1: -6, z0: -21, z1: 21 },
      guidePoints: [[-19.5, 2, 16], [-19.5, 2, 9], [-12, 5, 0], [-14, 6.5, -4], [-20, 5, -10], [-19.5, 3, -17]],
      exitColumn: true,
      extraBlocks: [
        { x: -19.5, y: 0.45, z: 9, w: 3, h: 0.9, d: 0.8 },
        { x: -14, y: 6.2, z: -4, w: 2.2, h: 0.5, d: 2.2 },
        { x: -21.4, y: 1.5, z: -8, w: 2.4, h: 3, d: 1.6 }
      ],
      rings: [
        { label: 'EXIT', pos: new THREE.Vector3(-19.5, 3, -18) }
      ],
      corePositions: [],
      sentryPos: null
    }
  ];

  function currentCourse() {
    return RUN_COURSES[currentCourseIdx] || RUN_COURSES[0];
  }

  var runRingGeom = new THREE.TorusGeometry(3.0, 0.16, 10, 40);
  function makeNumberSprite(n, colorCss) {
    var numCanvas = document.createElement('canvas');
    numCanvas.width = 128;
    numCanvas.height = 128;
    var nctx = numCanvas.getContext('2d');
    nctx.font = 'bold 84px monospace';
    nctx.textAlign = 'center';
    nctx.lineWidth = 12;
    nctx.strokeStyle = 'rgba(5,8,14,0.9)';
    nctx.strokeText(String(n), 64, 94);
    nctx.fillStyle = colorCss;
    nctx.fillText(String(n), 64, 94);
    var numTex = new THREE.CanvasTexture(numCanvas);
    var numSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: numTex, transparent: true, depthWrite: false, opacity: 0.55 }));
    numSprite.scale.set(1.6, 1.6, 1);
    return numSprite;
  }
  for (var rci = 0; rci < RUN_COURSES.length; rci++) {
    var courseDef = RUN_COURSES[rci];
    courseDef.group = new THREE.Group();
    courseDef.group.visible = false;
    courseDef.cores = [];
    courseDef.sentry = null;
    courseDef.sentryDown = false;
    scene.add(courseDef.group);
    for (var rpi = 0; rpi < courseDef.rings.length; rpi++) {
      var rdef = courseDef.rings[rpi];
      rdef.ringMat = new THREE.MeshStandardMaterial({ color: 0x1a0b16, emissive: RUN_RING_COLOR, emissiveIntensity: 0.9, roughness: 0.4, transparent: true, opacity: 1 });
      rdef.ringMesh = new THREE.Mesh(runRingGeom, rdef.ringMat);
      rdef.ringMesh.position.copy(rdef.pos);
      courseDef.group.add(rdef.ringMesh);
      rdef.numSprite = makeNumberSprite(rpi + 1, '#ff2fd6');
      rdef.numSprite.position.set(rdef.pos.x, rdef.pos.y + 3.2, rdef.pos.z);
      courseDef.group.add(rdef.numSprite);
    }
    if (courseDef.hurdleSpec) {
      var hs = courseDef.hurdleSpec;
      var hurdleMesh = new THREE.Mesh(new THREE.BoxGeometry(hs.w, hs.h, hs.d), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.3 }));
      hurdleMesh.position.set(hs.x, hs.y, hs.z);
      hurdleMesh.castShadow = true;
      hurdleMesh.receiveShadow = true;
      courseDef.group.add(hurdleMesh);
      var hurdleTrim = new THREE.Mesh(new THREE.BoxGeometry(hs.w + 0.14, 0.12, hs.d + 0.14), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0xf59e0b, emissiveIntensity: 1.0 }));
      hurdleTrim.position.set(hs.x, hs.y + hs.h * 0.5 + 0.06, hs.z);
      courseDef.group.add(hurdleTrim);
      courseDef.hurdleMesh = hurdleMesh;
      courseDef.hurdleBox = { minX: hs.x - hs.w * 0.5, maxX: hs.x + hs.w * 0.5, minY: hs.y - hs.h * 0.5, maxY: hs.y + hs.h * 0.5, minZ: hs.z - hs.d * 0.5, maxZ: hs.z + hs.d * 0.5 };
    }
    if (courseDef.extraBlocks) {
      courseDef.extraBoxes = [];
      for (var ebi3 = 0; ebi3 < courseDef.extraBlocks.length; ebi3++) {
        var ebSpec = courseDef.extraBlocks[ebi3];
        var ebMesh = new THREE.Mesh(new THREE.BoxGeometry(ebSpec.w, ebSpec.h, ebSpec.d), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.3 }));
        ebMesh.position.set(ebSpec.x, ebSpec.y, ebSpec.z);
        ebMesh.castShadow = true;
        ebMesh.receiveShadow = true;
        courseDef.group.add(ebMesh);
        var ebTrim = new THREE.Mesh(new THREE.BoxGeometry(ebSpec.w + 0.14, 0.12, ebSpec.d + 0.14), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0xf59e0b, emissiveIntensity: 1.0 }));
        ebTrim.position.set(ebSpec.x, ebSpec.y + ebSpec.h * 0.5 + 0.06, ebSpec.z);
        courseDef.group.add(ebTrim);
        courseDef.extraBoxes.push({
          mesh: ebMesh,
          minX: ebSpec.x - ebSpec.w * 0.5, maxX: ebSpec.x + ebSpec.w * 0.5,
          minY: ebSpec.y - ebSpec.h * 0.5, maxY: ebSpec.y + ebSpec.h * 0.5,
          minZ: ebSpec.z - ebSpec.d * 0.5, maxZ: ebSpec.z + ebSpec.d * 0.5
        });
      }
    }
    if (courseDef.exitColumn && courseDef.rings.length > 0) {
      var exitColMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 10, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      exitColMesh.position.set(courseDef.rings[0].pos.x, courseDef.rings[0].pos.y + 2, courseDef.rings[0].pos.z);
      courseDef.group.add(exitColMesh);
    }
    // Course-only geometry: start decks, grapple beams, one respawn perch per
    // ring. Merged into the live collider/grapple sets by setupRun.
    var courseCollector = { colliders: [], losMeshes: [], grappleMeshes: [] };
    var cbi;
    for (cbi = 0; courseDef.blocks && cbi < courseDef.blocks.length; cbi++) {
      var cb = courseDef.blocks[cbi];
      addBoxBlock(cb[0], cb[1], cb[2], cb[3], cb[4], cb[5], cb[6], true, cb[7], courseDef.group, courseCollector);
    }
    for (cbi = 0; cbi < courseDef.rings.length; cbi++) {
      var crs = courseDef.rings[cbi].respawn;
      if (!crs) continue;
      addBoxBlock(crs[0], crs[1] - 0.4, crs[2], 3.4, 0.8, 3.4, 0x3b2d57, true, RUN_RING_COLOR, courseDef.group, courseCollector);
    }
    courseDef.extraColliders = courseCollector.colliders;
    courseDef.extraLosMeshes = courseCollector.losMeshes;
    courseDef.extraGrappleMeshes = courseCollector.grappleMeshes;
    courseDef.pads = [];
    for (cbi = 0; courseDef.padDefs && cbi < courseDef.padDefs.length; cbi++) {
      var cpd = courseDef.padDefs[cbi];
      var cPadGroup = new THREE.Group();
      cPadGroup.position.set(cpd.x, cpd.y + 0.12, cpd.z);
      var cPadBase = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 1.9, 0.24, 16),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
      );
      cPadBase.castShadow = true;
      cPadBase.receiveShadow = true;
      cPadGroup.add(cPadBase);
      var cPadGlow = new THREE.Mesh(
        new THREE.CylinderGeometry(1.3, 1.3, 0.28, 16),
        new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.9 })
      );
      cPadGroup.add(cPadGlow);
      courseDef.group.add(cPadGroup);
      courseDef.pads.push({ x: cpd.x, z: cpd.z, y: cpd.y, radius: 1.75, boostY: 22, cooldown: 0, glowMesh: cPadGlow, group: cPadGroup });
    }
  }

  // Dashed route guide line per course (spawn eye -> rings -> beyond finish)
  for (var gli = 0; gli < RUN_COURSES.length; gli++) {
    var gCourseDef = RUN_COURSES[gli];
    var guidePts = [];
    if (gCourseDef.guidePoints) {
      for (var gpi = 0; gpi < gCourseDef.guidePoints.length; gpi++) {
        guidePts.push(new THREE.Vector3(gCourseDef.guidePoints[gpi][0], gCourseDef.guidePoints[gpi][1], gCourseDef.guidePoints[gpi][2]));
      }
    } else {
      guidePts.push(new THREE.Vector3(gCourseDef.spawn.x, gCourseDef.spawn.y + 0.8, gCourseDef.spawn.z));
      for (var gri = 0; gri < gCourseDef.rings.length; gri++) {
        guidePts.push(gCourseDef.rings[gri].pos.clone());
      }
      var lastRingPt = gCourseDef.rings[gCourseDef.rings.length - 1].pos;
      var prevRingPt = gCourseDef.rings.length > 1 ? gCourseDef.rings[gCourseDef.rings.length - 2].pos : gCourseDef.spawn;
      var beyondDir = new THREE.Vector3().subVectors(lastRingPt, prevRingPt).normalize();
      guidePts.push(lastRingPt.clone().addScaledVector(beyondDir, 4));
    }
    var guideGeom = new THREE.BufferGeometry().setFromPoints(guidePts);
    var guideLine = new THREE.Line(guideGeom, new THREE.LineDashedMaterial({ color: 0xff2fd6, dashSize: 0.9, gapSize: 0.6, transparent: true, opacity: 0.35 }));
    guideLine.computeLineDistances();
    gCourseDef.group.add(guideLine);
  }

  // Kick-fin + slide strips: built with the classic arena variant (PR2 defs).

  // Emissive guide strip along the east-wall ride segment (visual only, no collider)
  var eastRideStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 10, 12),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  eastRideStrip.position.set(23.85, 5, -2);
  // Classic-only decoration: attach to the classic group when it is built; if
  // classic is still unbuilding (lazy), attachClassicVariantExtras() adds it
  // when the variant is built later. Never parent it to the global scene.
  if (typeof ARENA_VARIANTS !== 'undefined' && ARENA_VARIANTS.classic) attachClassicVariantExtras(ARENA_VARIANTS.classic);
  // --- Building-stage partition zones (one room per course, toggled by setActiveZone) ---
  var zoneWallMat = new THREE.MeshStandardMaterial({ color: 0x1c2536, roughness: 0.7, metalness: 0.3 });
  var zoneTrimMat = new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0xf59e0b, emissiveIntensity: 1.0, roughness: 0.4 });
  var zonePylonMat = new THREE.MeshStandardMaterial({ color: 0x1a0b16, emissive: 0xff2fd6, emissiveIntensity: 1.2, roughness: 0.4 });
  function buildCourseZone(course) {
    var minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    function expandPt(px, pz) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }
    expandPt(course.spawn.x, course.spawn.z);
    var zi;
    for (zi = 0; zi < course.rings.length; zi++) expandPt(course.rings[zi].pos.x, course.rings[zi].pos.z);
    for (zi = 0; zi < course.corePositions.length; zi++) expandPt(course.corePositions[zi][0], course.corePositions[zi][2]);
    if (course.sentryPos) expandPt(course.sentryPos[0], course.sentryPos[2]);
    minX = Math.max(-23, minX - 3.5);
    maxX = Math.min(23, maxX + 3.5);
    minZ = Math.max(-23, minZ - 3.5);
    maxZ = Math.min(23, maxZ + 3.5);
    if (course.zoneRectOverride) {
      var zr = course.zoneRectOverride;
      minX = (typeof zr.x0 === 'number') ? zr.x0 : zr.minX;
      maxX = (typeof zr.x1 === 'number') ? zr.x1 : zr.maxX;
      minZ = (typeof zr.z0 === 'number') ? zr.z0 : zr.minZ;
      maxZ = (typeof zr.z1 === 'number') ? zr.z1 : zr.maxZ;
    }
    course.zoneRect = { minX: minX, maxX: maxX, minZ: minZ, maxZ: maxZ };
    course.zoneColliders = [];
    course.zoneWallMeshes = [];
    course.zoneGroup = new THREE.Group();
    course.zoneGroup.visible = false;
    scene.add(course.zoneGroup);
    var segs = [
      { cx: (minX + maxX) * 0.5, cz: maxZ, w: (maxX - minX) + 0.8, d: 0.8 },
      { cx: (minX + maxX) * 0.5, cz: minZ, w: (maxX - minX) + 0.8, d: 0.8 },
      { cx: minX, cz: (minZ + maxZ) * 0.5, w: 0.8, d: (maxZ - minZ) },
      { cx: maxX, cz: (minZ + maxZ) * 0.5, w: 0.8, d: (maxZ - minZ) }
    ];
    for (zi = 0; zi < segs.length; zi++) {
      var seg = segs[zi];
      var wallMesh = new THREE.Mesh(new THREE.BoxGeometry(seg.w, 12, seg.d), zoneWallMat);
      wallMesh.position.set(seg.cx, 6, seg.cz);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      course.zoneGroup.add(wallMesh);
      course.zoneWallMeshes.push(wallMesh);
      var trimMesh = new THREE.Mesh(new THREE.BoxGeometry(seg.w + 0.14, 0.14, seg.d + 0.14), zoneTrimMat);
      trimMesh.position.set(seg.cx, 12.07, seg.cz);
      course.zoneGroup.add(trimMesh);
      var colEntry = {
        minX: seg.cx - seg.w * 0.5, maxX: seg.cx + seg.w * 0.5,
        minY: 0, maxY: 12,
        minZ: seg.cz - seg.d * 0.5, maxZ: seg.cz + seg.d * 0.5,
        mesh: wallMesh, enabled: false
      };
      var extEntry = {
        minX: seg.cx - seg.w * 0.5, maxX: seg.cx + seg.w * 0.5,
        minY: 12, maxY: 30,
        minZ: seg.cz - seg.d * 0.5, maxZ: seg.cz + seg.d * 0.5,
        mesh: null, enabled: false
      };
      colliders.push(colEntry);
      colliders.push(extEntry);
      course.zoneColliders.push(colEntry);
      course.zoneColliders.push(extEntry);
    }
    if (course.extraBoxes) {
      for (var eci2 = 0; eci2 < course.extraBoxes.length; eci2++) {
        var ebBox = course.extraBoxes[eci2];
        var ebCol = {
          minX: ebBox.minX, maxX: ebBox.maxX,
          minY: ebBox.minY, maxY: ebBox.maxY,
          minZ: ebBox.minZ, maxZ: ebBox.maxZ,
          mesh: ebBox.mesh, enabled: false
        };
        colliders.push(ebCol);
        course.zoneColliders.push(ebCol);
      }
    }
    if (course.hurdleBox) {
      var hurdleCol = {
        minX: course.hurdleBox.minX, maxX: course.hurdleBox.maxX,
        minY: course.hurdleBox.minY, maxY: course.hurdleBox.maxY,
        minZ: course.hurdleBox.minZ, maxZ: course.hurdleBox.maxZ,
        mesh: course.hurdleMesh || null, enabled: false
      };
      colliders.push(hurdleCol);
      course.zoneColliders.push(hurdleCol);
    }
    var finalRingPos = course.rings[course.rings.length - 1].pos;
    for (var pylI = -1; pylI <= 1; pylI += 2) {
      var pylonMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), zonePylonMat);
      pylonMesh.position.set(finalRingPos.x + pylI * 3.2, finalRingPos.y, finalRingPos.z);
      course.zoneGroup.add(pylonMesh);
    }
  }
  for (var zci = 0; zci < RUN_COURSES.length; zci++) {
    buildCourseZone(RUN_COURSES[zci]);
  }

  function rebuildLosMeshes() {
    colliderMeshes = [];
    for (var rli = 0; rli < colliders.length; rli++) {
      var rc = colliders[rli];
      if (rc.enabled !== false && rc.mesh && rc.mesh.visible) {
        colliderMeshes.push(rc.mesh);
      }
    }
    if (floorMesh) colliderMeshes.push(floorMesh);
  }

  function setActiveZone(idx) {
    activeZoneIdx = (typeof idx === 'number' && RUN_COURSES[idx]) ? idx : null;
    for (var zai = 0; zai < RUN_COURSES.length; zai++) {
      var zCourse = RUN_COURSES[zai];
      var zActive = (zai === activeZoneIdx);
      if (zCourse.zoneGroup) zCourse.zoneGroup.visible = zActive;
      if (zCourse.zoneColliders) {
        for (var zci2 = 0; zci2 < zCourse.zoneColliders.length; zci2++) {
          zCourse.zoneColliders[zci2].enabled = zActive;
        }
      }
      if (zCourse.zoneWallMeshes) {
        for (var zmi = 0; zmi < zCourse.zoneWallMeshes.length; zmi++) {
          var zMesh = zCourse.zoneWallMeshes[zmi];
          var zPos = grappleTargets.indexOf(zMesh);
          if (zPos >= 0) grappleTargets.splice(zPos, 1);
          if (zActive && grappleTargets.indexOf(zMesh) < 0) grappleTargets.push(zMesh);
        }
      }
    }
    rebuildLosMeshes();
  }

  // Reusable beacon column that marks the current ring in run mode
  var ringBeaconMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 14, 12),
    new THREE.MeshBasicMaterial({ color: RUN_RING_COLOR, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  ringBeaconMesh.visible = false;
  scene.add(ringBeaconMesh);

  // 2 Glowing Jump Pads
  function createJumpPad(x, z) {
    var padGroup = new THREE.Group();
    padGroup.position.set(x, 0.12, z);

    var base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.9, 0.24, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    base.castShadow = true;
    base.receiveShadow = true;
    padGroup.add(base);

    var glow = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.3, 0.28, 16),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.9
      })
    );
    padGroup.add(glow);
    scene.add(padGroup);

    jumpPads.push({
      x: x,
      z: z,
      radius: 1.75,
      boostY: 22,
      cooldown: 0,
      glowMesh: glow,
      group: padGroup
    });
  }
  createJumpPad(-10, -10);
  createJumpPad(10, 10);

  // Anchor points bots grapple to (pillars, beams, high platforms)
  var BOT_GRAPPLE_ANCHORS = [
    new THREE.Vector3(-16, 13, -16), new THREE.Vector3(16, 13, -16),
    new THREE.Vector3(-16, 13, 16), new THREE.Vector3(16, 13, 16),
    new THREE.Vector3(-14, 14.5, 0), new THREE.Vector3(14, 14.5, 0),
    new THREE.Vector3(0, 14.5, -14), new THREE.Vector3(0, 14.5, 14),
    new THREE.Vector3(0, 13.5, 0),
    new THREE.Vector3(0, 10.2, -18), new THREE.Vector3(0, 10.2, 18),
    new THREE.Vector3(-12, 5.2, 0), new THREE.Vector3(12, 5.2, 0)
  ];
  var BOT_GRAPPLE_ANCHORS_CLASSIC = [];
  for (var bgaC = 0; bgaC < BOT_GRAPPLE_ANCHORS.length; bgaC++) {
    BOT_GRAPPLE_ANCHORS_CLASSIC.push(BOT_GRAPPLE_ANCHORS[bgaC].clone());
  }

  // First-person weapon viewmodel attached to camera (robot arm-cannon)
  var viewModelGroup = new THREE.Group();
  viewModelGroup.position.set(0.32, -0.26, -0.52);
  // Per-weapon viewmodels (miniature of the floor pickup icon for the equipped
  // gun), populated once WEAPONS exists; equipWeapon toggles visibility.
  var vmWeaponModels = {};
  // Forearm + gripping hand under the cannon, matching the robot arms
  var vmDarkMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.4 });
  var vmForearm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 0.3), vmDarkMat);
  vmForearm.position.set(0.01, -0.1, 0.1);
  vmForearm.rotation.x = 0.38;
  viewModelGroup.add(vmForearm);
  var vmPalm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.13), vmDarkMat);
  vmPalm.position.set(0.01, -0.05, -0.05);
  viewModelGroup.add(vmPalm);
  for (var vmFi = -1; vmFi <= 1; vmFi += 2) {
    var vmProng = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.09), vmDarkMat);
    vmProng.position.set(0.01 + vmFi * 0.04, -0.02, -0.13);
    viewModelGroup.add(vmProng);
  }
  camera.add(viewModelGroup);

  var vmRecoil = 0;

  // ---- Module 22: procedural animation & game feel ----
  // All state is plain scalars on the closure; no per-frame allocations. Every
  // additive effect is gated by reducedMotion and low-tier FX detail helpers.
  var viewFovPulse = 0;                    // extra FOV degrees (dash / pads / landing)
  var camLandDip = 0, camLandDipVel = 0;   // landing eye dip spring (m)
  var camBobPhase = 0, camBobAmt = 0;      // stride bob
  var camStrafeRoll = 0, camDashRoll = 0, camDashRollVel = 0;
  var camBobX = 0, camBobY = 0, camRollAdd = 0, camDipNow = 0;
  var vmSwayX = 0, vmSwayY = 0;            // look-lag sway
  var vmPrevYaw = null, vmPrevPitch = 0;
  var vmBobPhase = 0, vmMoveBlend = 0;
  var vmStrafeRoll = 0, vmLandSpring = 0, vmLandSpringVel = 0;
  var vmEquip = 0, vmReloadBlend = 0, vmLastWeaponId = '';
  var vmKickPitch = 0, vmKickPitchVel = 0, vmKickYaw = 0, vmKickYawVel = 0;
  var vmKickRoll = 0, vmKickRollVel = 0;
  var animFxCount = 0;                     // debug: pooled sparks+rings emitted

  // --- Robot procedural animation (Module 22) ---
  // Each bot owns one persistent anim record (created once in createBot, reset in
  // resetBot/reactivatePooledBot). Transforms only, no per-frame allocations.
  function makeBotAnim() {
    return {
      yaw: 0, first: true, phase: 0, moveBlend: 0, aimPitch: 0, crouch: 0,
      recoil: 0, recoilVel: 0, flinch: 0, flinchVel: 0, hitRoll: 0, hitRollVel: 0,
      landSquash: 0, landSquashVel: 0, airBlend: 0, airTime: 0, wasGrounded: true,
      lean: 0, leanPitch: 0, lugs: null, lugRz: 0.5, lugRy: 0.2, idle: Math.random() * 6.28
    };
  }
  function resetBotAnim(bot) {
    if (!bot.anim) { bot.anim = makeBotAnim(); return; }
    var a = bot.anim;
    a.yaw = 0; a.first = true; a.phase = 0; a.moveBlend = 0; a.aimPitch = 0; a.crouch = 0;
    a.recoil = 0; a.recoilVel = 0; a.flinch = 0; a.flinchVel = 0; a.hitRoll = 0; a.hitRollVel = 0;
    a.landSquash = 0; a.landSquashVel = 0; a.airBlend = 0; a.airTime = 0; a.wasGrounded = true;
    a.lean = 0; a.leanPitch = 0;
    if (bot.group) bot.group.scale.setScalar(bot.classScale || 1);
  }
  function kickBotRecoil(bot, power) {
    if (!bot.anim) bot.anim = makeBotAnim();
    bot.anim.recoilVel += power * (bot.isBoss ? 0.75 : 1);
  }
  function kickBotFlinch(bot, impulseDir, knockback) {
    if (!bot.anim) bot.anim = makeBotAnim();
    var a = bot.anim;
    var hf = Math.max(0.35, Math.min(1.6, (knockback || 0) / 5));
    a.flinchVel += 1.35 * hf;
    if (impulseDir) {
      var side = impulseDir.x * Math.cos(a.yaw) - impulseDir.z * Math.sin(a.yaw);
      a.hitRollVel += side * 2.4 * hf;
    }
  }
  function updateBotAnimation(bot, dt, now, dirX, dirZ, flatDist) {
    var a = bot.anim;
    if (!a) { a = bot.anim = makeBotAnim(); }
    var name = bot.className;
    var isSniper = name === 'Sniper';
    var isBiped = name === 'Assault';
    var isHeavy = !isSniper && !isBiped; // tracked: Juggernaut, bosses, escorts
    var parts = bot.parts;
    var chassis = parts[0].mesh;
    var head = parts[1].mesh;
    var armLm = parts[2].mesh;
    var armRm = parts[3].mesh;
    var legL = parts[4].mesh;
    var legR = parts[5].mesh;
    var chRest = parts[0].restPos;
    var headRest = parts[1].restPos;
    var armLRest = parts[2].restPos;
    var armRRest = parts[3].restPos;
    var legLRest = parts[4].restPos;
    var legRRest = parts[5].restPos;
    var cs = bot.classScale || 1;

    // Facing: fast shortest-arc turn toward the player (was a hard snap).
    var targetYaw = Math.atan2(dirX, dirZ);
    if (a.first) { a.yaw = targetYaw; a.first = false; }
    var dYaw = targetYaw - a.yaw;
    if (dYaw > Math.PI) dYaw -= Math.PI * 2; else if (dYaw < -Math.PI) dYaw += Math.PI * 2;
    a.yaw += dYaw * Math.min(1, (isHeavy ? 6.5 : 10) * dt);
    if (a.yaw > Math.PI) a.yaw -= Math.PI * 2; else if (a.yaw < -Math.PI) a.yaw += Math.PI * 2;
    dYaw = targetYaw - a.yaw;
    if (dYaw > Math.PI) dYaw -= Math.PI * 2; else if (dYaw < -Math.PI) dYaw += Math.PI * 2;

    // Local velocity in the smoothed facing frame.
    var sinY = Math.sin(a.yaw), cosY = Math.cos(a.yaw);
    var vFwd = bot.vel.x * sinY + bot.vel.z * cosY;
    var vSide = bot.vel.x * cosY - bot.vel.z * sinY;
    var hspd = Math.sqrt(bot.vel.x * bot.vel.x + bot.vel.z * bot.vel.z);
    var groundedNow = !!bot.grounded;
    var rm = reducedMotion;
    var feel = rm ? 0.25 : 1;

    // Landing squash + air blend.
    if (groundedNow && !a.wasGrounded) {
      var landForce = Math.min(1.1, 0.42 + a.airTime * (isHeavy ? 0.9 : 0.75));
      a.landSquashVel += (isHeavy ? 5.2 : 4.2) * landForce * feel;
      if (!rm && a.airTime > 0.22) {
        spawnShockRing(bot.pos.x, Math.max(0.06, bot.pos.y - cs + 0.05), bot.pos.z, 0x94a3b8, (0.85 + 0.55 * cs) * (1 + 0.4 * landForce), 0.3, 0.42);
      }
    }
    a.wasGrounded = groundedNow;
    a.airTime = groundedNow ? 0 : a.airTime + dt;
    a.airBlend += ((groundedNow ? 0 : 1) - a.airBlend) * Math.min(1, 8 * dt);
    a.landSquashVel += (-a.landSquash * 130 - a.landSquashVel * 15) * dt;
    a.landSquash += a.landSquashVel * dt;
    if (a.landSquash < -0.25) { a.landSquash = -0.25; a.landSquashVel = 0; }
    if (a.landSquash > 1.0) { a.landSquash = 1.0; a.landSquashVel = 0; }

    // Gait blend + stride phase tied to real ground speed.
    var targetMove = groundedNow ? Math.min(1, hspd / (isHeavy ? 4.4 : 5.0)) : 0;
    a.moveBlend += (targetMove - a.moveBlend) * Math.min(1, 8 * dt);
    if (a.moveBlend < 0.002) a.moveBlend = 0;
    if (!rm) {
      var strideRate = isHeavy ? (0.45 + hspd * 1.15) : (isBiped ? (1.4 + hspd * 1.65) : (1.2 + hspd * 1.45));
      if (groundedNow || a.moveBlend > 0) a.phase += dt * strideRate;
      if (a.phase > 6283) a.phase -= 6283;
    }

    // Combat springs: fire recoil, hit flinch + side roll, telegraph crouch.
    a.recoilVel += (-a.recoil * 210 - a.recoilVel * 17) * dt;
    a.recoil += a.recoilVel * dt;
    a.flinchVel += (-a.flinch * 150 - a.flinchVel * 13) * dt;
    a.flinch += a.flinchVel * dt;
    a.hitRollVel += (-a.hitRoll * 150 - a.hitRollVel * 13) * dt;
    a.hitRoll += a.hitRollVel * dt;
    var crouchTarget = 0;
    if (isSniper && bot.sniperState === 1) crouchTarget = 1;
    if (bot.bossSlamState === 1) crouchTarget = 1;
    a.crouch += (crouchTarget - a.crouch) * Math.min(1, (crouchTarget ? 11 : 6) * dt);

    // Lean into lateral/forward motion.
    var leanSideT = Math.max(-1, Math.min(1, vSide / 6)) * (isHeavy ? 0.055 : (isBiped ? 0.13 : 0.075));
    var leanPitchT = Math.max(-1, Math.min(1, vFwd / 8)) * (isHeavy ? 0.045 : (isBiped ? 0.10 : 0.055));
    a.lean += (leanSideT - a.lean) * Math.min(1, 7 * dt);
    a.leanPitch += (leanPitchT - a.leanPitch) * Math.min(1, 6 * dt);

    // Head aim: look up/down at the player and lead the body turn slightly.
    var headWorldY = bot.pos.y + headRest.y * cs;
    var aimTarget = Math.atan2((playerPos.y + 0.25) - headWorldY, Math.max(1.2, flatDist));
    aimTarget = Math.max(-0.42, Math.min(0.42, aimTarget));
    a.aimPitch += (aimTarget - a.aimPitch) * Math.min(1, 8 * dt);
    var headYaw = Math.max(-0.5, Math.min(0.5, dYaw * 1.25));
    var idleSway = rm ? 0 : Math.sin(now * 0.0013 + a.idle) * (0.035 + 0.03 * (1 - a.moveBlend));
    var idleTilt = rm ? 0 : Math.sin(now * 0.0017 + a.idle * 1.7) * 0.025;

    // Per-class part poses.
    var bobY = 0;
    var moveSway = Math.sin(a.phase);
    var idleShudder = rm ? 0 : Math.sin(now * 0.017 + a.idle) * (isHeavy ? 0.006 : 0.004);
    if (isBiped) {
      // Assault: full leg stride, counter-swinging arms, torso bob, arm-cannon recoil.
      var stride = moveSway * 0.5 * a.moveBlend * feel;
      var air = a.airBlend * feel;
      legL.rotation.x = -stride - air * 0.32;
      legR.rotation.x = stride + air * 0.2;
      legL.rotation.z = -air * 0.08;
      legR.rotation.z = air * 0.08;
      bobY = Math.abs(Math.cos(a.phase)) * 0.055 * a.moveBlend * feel;
      legL.position.y = legLRest.y + bobY + a.crouch * 0.05;
      legR.position.y = legRRest.y + bobY + a.crouch * 0.05;
      chassis.position.y = chRest.y + bobY - a.crouch * 0.05;
      chassis.rotation.x = a.leanPitch + a.crouch * 0.14 - a.recoil * 0.16 - a.flinch * 0.3 - air * 0.07 + idleShudder;
      chassis.rotation.z = a.lean - a.hitRoll * 0.55 + moveSway * 0.035 * a.moveBlend * feel;
      chassis.rotation.y = moveSway * 0.06 * a.moveBlend * feel;
      head.position.y = headRest.y + bobY * 0.85;
      head.rotation.x = -a.aimPitch - a.crouch * 0.05 - a.recoil * 0.1 - a.flinch * 0.22 + idleTilt;
      head.rotation.y = headYaw + idleSway;
      head.rotation.z = a.lean * 0.5 - a.hitRoll * 0.35;
      armLm.rotation.x = stride * 0.72 - air * 0.3 - a.recoil * 0.22 + idleTilt * 0.6;
      armRm.rotation.x = -stride * 0.38 - a.recoil * 1.05 - air * 0.16 + idleTilt * 0.4;
      armLm.rotation.z = -0.055 - a.lean * 0.35 + air * 0.14;
      armRm.rotation.z = 0.055 - a.lean * 0.35 - air * 0.1;
      armLm.position.y = armLRest.y + bobY * 0.9;
      armRm.position.y = armRRest.y + bobY * 0.9;
    } else if (isSniper) {
      // Sniper quadruped: alternating pod rocking, telegraph hunker, mast aim.
      var rock = moveSway * 0.15 * a.moveBlend * feel;
      var airS = a.airBlend * feel;
      var cr = a.crouch * feel;
      legL.rotation.x = rock + airS * 0.3;
      legR.rotation.x = -rock + airS * 0.3;
      legL.rotation.z = -cr * 0.16 - airS * 0.1;
      legR.rotation.z = cr * 0.16 + airS * 0.1;
      bobY = Math.abs(Math.sin(a.phase)) * 0.03 * a.moveBlend * feel - cr * 0.14 + airS * 0.04;
      legL.position.y = legLRest.y + bobY;
      legR.position.y = legRRest.y + bobY;
      chassis.position.y = chRest.y + bobY;
      chassis.rotation.x = a.leanPitch - a.recoil * (0.07 + cr * 0.05) - a.flinch * 0.22 - airS * 0.08 + cr * 0.06 + idleShudder;
      chassis.rotation.z = a.lean - a.hitRoll * 0.5 + rock * 0.18;
      head.position.y = headRest.y + bobY * 0.6;
      head.rotation.x = -a.aimPitch * 0.9 - cr * 0.08 - a.recoil * 0.06 - a.flinch * 0.16 + idleTilt * 0.6;
      head.rotation.y = headYaw + idleSway * (0.6 + cr * 0.5);
      head.rotation.z = a.lean * 0.6 - a.hitRoll * 0.3;
      armLm.rotation.x = -cr * 0.28 - a.recoil * 0.12 + airS * 0.12;
      armRm.rotation.x = -cr * 0.28 - a.recoil * 1.35 + airS * 0.12;
      armLm.rotation.z = -0.04 - cr * 0.2;
      armRm.rotation.z = 0.04 + cr * 0.2;
      armLm.position.y = armLRest.y - cr * 0.04;
      armRm.position.y = armRRest.y - cr * 0.04;
    } else {
      // Tracked heavy units (Juggernaut, bosses, escorts): rolling pods, crawling
      // glow lugs, idle engine shudder, heavy recoil rock + wind-up hunker.
      var airH = a.airBlend * feel;
      var trackRock = Math.max(-1, Math.min(1, vFwd / 9));
      var podSwing = Math.sin(a.phase) * 0.055 * a.moveBlend * feel;
      legL.rotation.x = podSwing - trackRock * 0.04 + airH * 0.16;
      legR.rotation.x = -podSwing - trackRock * 0.04 + airH * 0.16;
      legL.rotation.z = -a.crouch * 0.1 - airH * 0.06;
      legR.rotation.z = a.crouch * 0.1 + airH * 0.06;
      bobY = Math.sin(a.phase * 2) * 0.022 * a.moveBlend * feel - a.crouch * 0.13 + idleShudder * 1.6;
      legL.position.y = legLRest.y + bobY * 0.5;
      legR.position.y = legRRest.y + bobY * 0.5;
      chassis.position.y = chRest.y + bobY * 0.7;
      chassis.rotation.x = a.leanPitch * 0.7 - a.crouch * 0.08 - a.recoil * 0.11 - a.flinch * 0.24 - airH * 0.1 + idleShudder;
      chassis.rotation.z = a.lean - a.hitRoll * 0.45;
      chassis.rotation.y = Math.sin(a.phase) * 0.022 * a.moveBlend * feel;
      head.position.y = headRest.y + bobY * 0.55;
      head.rotation.x = -a.aimPitch * 0.85 - a.crouch * 0.08 - a.recoil * 0.08 - a.flinch * 0.2 + idleTilt * 0.5;
      head.rotation.y = headYaw + idleSway * 0.7;
      head.rotation.z = a.lean * 0.4 - a.hitRoll * 0.3;
      armLm.rotation.x = -a.crouch * 0.12 - a.recoil * 0.25 - airH * 0.12 + idleTilt * 0.5;
      armRm.rotation.x = -a.crouch * 0.12 - a.recoil * 0.95 - airH * 0.12;
      armLm.rotation.z = -0.06 - a.lean * 0.3;
      armRm.rotation.z = 0.06 - a.lean * 0.3;
      armLm.position.y = armLRest.y + bobY * 0.6;
      armRm.position.y = armRRest.y + bobY * 0.6;
      if (a.lugs) {
        var lugRz = a.lugRz, lugRy = a.lugRy;
        var lugPh = a.phase;
        for (var lsi = 0; lsi < 2; lsi++) {
          for (var lii = 0; lii < 3; lii++) {
            var lang = lugPh + (lii / 3) * Math.PI * 2 + lsi * (Math.PI / 3);
            var lug = a.lugs[lsi * 3 + lii];
            lug.position.set(0, Math.sin(lang) * lugRy, Math.cos(lang) * lugRz);
            lug.rotation.x = -Math.sin(lang) * 0.45;
            lug.scale.z = 0.5 + 0.5 * Math.abs(Math.cos(lang));
          }
        }
      }
    }

    // Whole-rig transform: smooth yaw + squash & stretch around classScale
    // (boss growth mutates classScale, which stays the base every frame).
    var sq = a.landSquash * feel;
    var sy = 1 - 0.15 * sq + 0.045 * a.airBlend * feel;
    var sxz = 1 + 0.1 * sq - 0.022 * a.airBlend * feel;
    if (sy < 0.8) sy = 0.8; else if (sy > 1.12) sy = 1.12;
    if (sxz < 0.86) sxz = 0.86; else if (sxz > 1.14) sxz = 1.14;
    bot.group.scale.set(cs * sxz, cs * sy, cs * sxz);
    bot.group.rotation.set(0, a.yaw, 0);
    bot.group.position.set(bot.pos.x, bot.pos.y + (sy - 1) * cs * 0.9, bot.pos.z);
  }
  function animDetailOn() {
    return currentTier !== 'low' && currentTier !== 'low075' && currentTier !== 'performance';
  }
  function viewFovBonus() {
    return reducedMotion ? 0 : viewFovPulse;
  }
  function addViewFovPulse(deg) {
    if (reducedMotion) return;
    var v = deg * (fovKickReduce ? 0.4 : 1);
    if (v > viewFovPulse) viewFovPulse = v;
  }
  function resetPlayerFeelState() {
    viewFovPulse = 0; camLandDip = 0; camLandDipVel = 0; camBobPhase = 0; camBobAmt = 0;
    camStrafeRoll = 0; camDashRoll = 0; camDashRollVel = 0; camBobX = 0; camBobY = 0; camRollAdd = 0; camDipNow = 0;
    vmSwayX = 0; vmSwayY = 0; vmPrevYaw = null; vmPrevPitch = 0;
    vmBobPhase = 0; vmMoveBlend = 0; vmStrafeRoll = 0; vmLandSpring = 0; vmLandSpringVel = 0;
    vmEquip = 0; vmReloadBlend = 0; vmKickPitch = 0; vmKickPitchVel = 0;
    vmKickYaw = 0; vmKickYawVel = 0; vmKickRoll = 0; vmKickRollVel = 0; vmRecoil = 0;
    if (viewModelGroup) {
      viewModelGroup.position.set(0.32, -0.26, -0.52);
      viewModelGroup.rotation.set(0, 0, 0);
    }
  }
  function triggerLandingFeel(impactVy) {
    if (reducedMotion || playerDead) return;
    var imp = Math.min(1, Math.max(0, (-impactVy - 5) / 12));
    camLandDipVel -= 1.6 + 1.9 * imp;
    vmLandSpringVel -= 0.9 + 1.3 * imp;
    vmKickRollVel += (Math.random() - 0.5) * 0.8;
    addViewFovPulse(0.8 + 1.0 * imp);
    var gy = playerPos.y - PLAYER_HALF_H + 0.06;
    var lr = 1.15 + 1.25 * imp;
    spawnShockRing(playerPos.x, gy, playerPos.z, 0x94a3b8, lr, 0.34, 0.5 + 0.2 * imp);
    if (imp > 0.3) {
      spawnShockRing(playerPos.x, gy + 0.02, playerPos.z, 0xe2e8f0, lr * 0.62, 0.24, 0.35);
      spawnSparkBurst(tmpVecA.set(playerPos.x, gy + 0.06, playerPos.z), 0xcbd5e1, 4, 1.7 + imp * 1.4);
    }
  }
  function triggerDashFeel() {
    if (reducedMotion) return;
    var rx = Math.cos(yaw), rz = -Math.sin(yaw);
    var side = dashDirX * rx + dashDirZ * rz;
    camDashRollVel += (side >= 0 ? -1 : 1) * 1.9;
    addViewFovPulse(6.5);
    vmLandSpringVel -= 0.9;
    vmKickRollVel += side * 1.6;
    var gy = Math.max(0.06, playerPos.y - PLAYER_HALF_H + 0.06);
    spawnShockRing(playerPos.x, gy, playerPos.z, 0x38bdf8, 1.7, 0.3, 0.7);
    spawnSparkBurst(tmpVecA.set(playerPos.x, gy + 0.2, playerPos.z), 0x7dd3fc, 6, 2.4);
  }
  function triggerPadLaunchFeel(jp) {
    if (reducedMotion) return;
    var py = (typeof jp.y === 'number') ? jp.y : 0;
    addViewFovPulse(3.5);
    vmLandSpringVel -= 1.3;
    spawnShockRing(jp.x, py + 0.08, jp.z, 0x22d3ee, 2.4, 0.4, 0.85);
    spawnSparkBurst(tmpVecA.set(jp.x, py + 0.3, jp.z), 0x67e8f9, 7, 3.2);
  }
  // Weapon-specific viewmodel kick, called once per shot from fireWeapon().
  function triggerViewModelShot(w, wk) {
    var feel = reducedMotion ? 0.3 : 1;
    var kick = 1;
    if (wk === 'spread') kick = 1.5;
    else if (wk === 'pierce' || wk === 'pierce_splash') kick = 1.7;
    else if (wk === 'rocket') kick = 1.6;
    else if (wk === 'chain') kick = 1.15;
    else if (wk === 'spray') kick = 0.55;
    else if (wk === 'hitscan') kick = 0.9;
    else if (wk === 'pulse') kick = 0.7;
    vmKickPitchVel += 0.95 * kick * feel;
    vmKickYawVel += (Math.random() - 0.5) * 0.5 * kick * feel;
    vmKickRollVel += (Math.random() - 0.5) * 0.9 * kick * feel;
    vmLandSpringVel -= 0.25 * kick * feel;
  }
  // First-person camera feel: stride bob, landing dip, strafe lean, dash roll, FOV pulse decay.
  function updatePlayerFeel(dt, now) {
    if (reducedMotion) {
      viewFovPulse = 0;
      camLandDip = 0; camLandDipVel = 0; camBobAmt = 0; camStrafeRoll = 0; camDashRoll = 0; camDashRollVel = 0;
      camBobY = 0; camBobX = 0; camRollAdd = 0; camDipNow = 0;
      return;
    }
    if (viewFovPulse > 0) {
      viewFovPulse = Math.max(0, viewFovPulse - dt * (11 + viewFovPulse * 2.5));
      if (viewFovPulse < 0.02) viewFovPulse = 0;
    }
    var hspd = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    var bobAllowed = grounded && !playerDead && bossCutsceneT <= 0 && !isSliding;
    var bobTarget = bobAllowed ? Math.min(1, hspd / 7.5) : 0;
    camBobAmt += (bobTarget - camBobAmt) * Math.min(1, (bobAllowed ? 9 : 6) * dt);
    if (camBobAmt < 0.001) camBobAmt = 0;
    if (camBobAmt > 0) camBobPhase += dt * (5.2 + Math.min(7.5, hspd * 0.62));
    camLandDipVel += (-camLandDip * 190 - camLandDipVel * 17) * dt;
    camLandDip += camLandDipVel * dt;
    if (camLandDip < -0.5) { camLandDip = -0.5; camLandDipVel = 0; }
    if (camLandDip > 0.2) { camLandDip = 0.2; camLandDipVel = 0; }
    if (Math.abs(camLandDip) < 0.0005 && Math.abs(camLandDipVel) < 0.005) { camLandDip = 0; camLandDipVel = 0; }
    var latVel = velocity.x * Math.cos(yaw) - velocity.z * Math.sin(yaw);
    var strafeTarget = -Math.max(-1, Math.min(1, latVel / 11)) * 0.034;
    camStrafeRoll += (strafeTarget - camStrafeRoll) * Math.min(1, 9 * dt);
    camDashRollVel += (-camDashRoll * 150 - camDashRollVel * 15) * dt;
    camDashRoll += camDashRollVel * dt;
    camBobY = Math.sin(camBobPhase * 2) * 0.038 * camBobAmt;
    camBobX = Math.cos(camBobPhase) * 0.028 * camBobAmt;
    camRollAdd = camStrafeRoll + camDashRoll + Math.sin(camBobPhase) * 0.0085 * camBobAmt;
    camDipNow = camLandDip;
  }
  // Viewmodel rig: recoil spring, look sway, stride bob, strafe lean, reload tilt, equip raise.
  function updateViewModel(dt, now, groundedNow, moveX, moveZ, rightX, rightZ) {
    var feel = reducedMotion ? 0.25 : 1;
    var hspd = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    var fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
    var strafeIn = moveX * rightX + moveZ * rightZ;
    var fwdIn = moveX * fwdX + moveZ * fwdZ;
    var canBob = groundedNow && !playerDead && bossCutsceneT <= 0;
    var targetMove = (canBob && hspd > 0.8) ? Math.min(1, hspd / 9) : 0;
    vmMoveBlend += (targetMove - vmMoveBlend) * Math.min(1, 8 * dt);
    if (vmMoveBlend < 0.001) vmMoveBlend = 0;
    if (vmMoveBlend > 0) vmBobPhase += dt * (6.0 + Math.min(7.5, hspd * 0.55));

    // Look-lag sway from full view rotation delta (works for mouse, touch, gamepad, arrows).
    if (vmPrevYaw === null) { vmPrevYaw = yaw; vmPrevPitch = pitch; }
    var dYaw = yaw - vmPrevYaw, dPitch = pitch - vmPrevPitch;
    if (dYaw > Math.PI) dYaw -= Math.PI * 2; else if (dYaw < -Math.PI) dYaw += Math.PI * 2;
    vmPrevYaw = yaw; vmPrevPitch = pitch;
    var lookTargetYaw = Math.max(-0.09, Math.min(0.09, -dYaw * 0.9));
    var lookTargetPitch = Math.max(-0.07, Math.min(0.07, -dPitch * 0.9));
    vmSwayX += (lookTargetYaw - vmSwayX) * Math.min(1, 9 * dt);
    vmSwayY += (lookTargetPitch - vmSwayY) * Math.min(1, 9 * dt);

    if (currentWeapon !== vmLastWeaponId) {
      if (vmLastWeaponId !== '') vmEquip = 1;
      vmLastWeaponId = currentWeapon;
    }
    if (vmEquip > 0) vmEquip = Math.max(0, vmEquip - dt * 4.2);
    var equipEase = vmEquip * vmEquip;

    var reloadTarget = (reloadTimer > 0 && !playerDead) ? 1 : 0;
    vmReloadBlend += (reloadTarget - vmReloadBlend) * Math.min(1, (reloadTarget ? 12 : 7) * dt);
    vmLandSpringVel += (-vmLandSpring * 90 - vmLandSpringVel * 12) * dt;
    vmLandSpring += vmLandSpringVel * dt;
    if (vmLandSpring < -0.14) { vmLandSpring = -0.14; vmLandSpringVel = 0; }
    if (vmLandSpring > 0.14) { vmLandSpring = 0.14; vmLandSpringVel = 0; }
    var strafeTarget = -strafeIn * 0.08;
    vmStrafeRoll += (strafeTarget - vmStrafeRoll) * Math.min(1, 9 * dt);
    vmKickPitchVel += (-vmKickPitch * 160 - vmKickPitchVel * 16) * dt;
    vmKickPitch += vmKickPitchVel * dt;
    vmKickYawVel += (-vmKickYaw * 150 - vmKickYawVel * 15) * dt;
    vmKickYaw += vmKickYawVel * dt;
    vmKickRollVel += (-vmKickRoll * 140 - vmKickRollVel * 14) * dt;
    vmKickRoll += vmKickRollVel * dt;

    var bobA = vmMoveBlend * feel;
    var bobY = Math.sin(vmBobPhase * 2) * 0.012 * bobA;
    var bobX = Math.cos(vmBobPhase) * 0.011 * bobA;
    var breath = Math.sin(now * 0.0019) * 0.0045 * feel;
    var strafeShift = strafeIn * 0.022 * feel * (groundedNow ? 1 : 0.4);
    var bobRoll = Math.sin(vmBobPhase) * 0.018 * bobA;
    var moveTiltX = fwdIn * 0.035 * bobA;
    var airLagY = groundedNow ? 0 : Math.max(-0.03, Math.min(0.03, velocity.y * 0.0022)) * feel;
    var reloadP = vmReloadBlend * feel;
    var recoilZ = vmRecoil * (reducedMotion ? 0.3 : 1);

    viewModelGroup.position.set(
      0.32 + bobX + strafeShift + vmSwayX * 0.55,
      -0.26 + bobY + breath + vmLandSpring + airLagY - reloadP * 0.075 - equipEase * 0.24 - vmSwayY * 0.35,
      -0.52 + recoilZ + vmKickPitch * 0.12 - reloadP * 0.02 + equipEase * 0.05
    );
    viewModelGroup.rotation.set(
      vmKickPitch + vmSwayY * 0.9 + reloadP * 0.42 + equipEase * 0.5 + moveTiltX,
      vmKickYaw + vmSwayX * 1.1 + reloadP * 0.25,
      bobRoll + vmStrafeRoll * feel + vmKickRoll + vmSwayX * 0.5 - equipEase * 0.35
    );
  }

  // Shared robot arm: identical mirrored construction for bots and the player
  // chassis (shoulder ball, upper arm, elbow, forearm with glow stripe, palm
  // with three curled fingers). The right arm can carry a weapon barrel under
  // the forearm. `tip` marks the palm front (hook origin); `meshes` are the
  // raycastable surfaces (forearm + palm).
  function buildRobotArm(side, armorMat, darkMat, glowMat, opts) {
    opts = opts || {};
    var grp = new THREE.Group();
    var meshes = [];
    // Each arm is articulated as one rigid part, so its primitives are merged
    // into one mesh per material (dark/armor/glow/cannon) instead of ~12 draws.
    var darkEntries = [], armorEntries = [], glowEntries = [];
    function e(geom, x, y, z, rx, ry, rz) { return { geom: geom, x: x, y: y, z: z, rx: rx, ry: ry, rz: rz }; }
    darkEntries.push(e(boxGeom(0.3, 0.3, 0.3), 0, 0, 0));
    if (opts.heavy) armorEntries.push(e(boxGeom(0.36, 0.22, 0.52), side * 0.03, 0.17, -0.02));
    armorEntries.push(e(boxGeom(0.22, 0.5, 0.22), side * 0.07, -0.27, 0, 0, 0, side * 0.14));
    darkEntries.push(e(boxGeom(0.24, 0.24, 0.24), side * 0.11, -0.5, 0.02));
    darkEntries.push(e(boxGeom(0.22, 0.44, 0.26), side * 0.13, -0.72, 0.08, -0.18, 0, 0));
    glowEntries.push(e(boxGeom(0.24, 0.08, 0.28), side * 0.13, -0.58, 0.06, -0.18, 0, 0));
    armorEntries.push(e(boxGeom(0.34, 0.34, 0.34), side * 0.13, -1.0, 0.18));
    darkEntries.push(e(boxGeom(0.1, 0.13, 0.3), side * 0.13 - 0.11, -1.0, 0.48));
    darkEntries.push(e(boxGeom(0.1, 0.13, 0.3), side * 0.13 + 0.11, -1.0, 0.48));
    darkEntries.push(e(boxGeom(0.12, 0.12, 0.22), side * 0.13 - side * 0.22, -0.92, 0.3));
    glowEntries.push(e(boxGeom(0.36, 0.08, 0.1), side * 0.13, -0.82, 0.34));
    var cannonEntries = [], cannonMat = opts.cannonMat || darkMat;
    var muzzleObj = null;
    if (opts.barrelR) {
      var bLen = opts.barrelLen || 0.75;
      var bOffsets = opts.twin ? [-opts.barrelR * 1.5, opts.barrelR * 1.5] : [0];
      var bWidth = opts.twin ? 1.15 : 2.1;
      for (var boi = 0; boi < bOffsets.length; boi++) {
        var bx = side * 0.13 + bOffsets[boi];
        cannonEntries.push(e(boxGeom(opts.barrelR * bWidth, opts.barrelR * bWidth, bLen), bx, -0.8, 0.18 + bLen / 2));
        glowEntries.push(e(boxGeom(opts.barrelR * (bWidth - 0.15), opts.barrelR * (bWidth - 0.15), 0.12), bx, -0.8, 0.18 + bLen + 0.04));
      }
      muzzleObj = new THREE.Object3D();
      muzzleObj.position.set(side * 0.13, -0.8, 0.24 + bLen);
      grp.add(muzzleObj);
    }
    if (opts.hammer) {
      armorEntries.push(e(boxGeom(0.54, 0.5, 0.42), side * 0.13, -1.06, 0.46));
      glowEntries.push(e(boxGeom(0.42, 0.1, 0.1), side * 0.13, -1.06, 0.68));
    }
    // No dedicated cannon material requested: fold the barrel into the dark arm
    // mesh instead of emitting a separate mesh (saves one draw call per bot).
    if (cannonEntries.length && !opts.cannonMat) {
      for (var cji = 0; cji < cannonEntries.length; cji++) darkEntries.push(cannonEntries[cji]);
      cannonEntries = [];
    }
    function realize(entries, mat) {
      if (!entries.length) return;
      var mm = new THREE.Mesh(mergePartGeoms(entries), mat);
      mm.castShadow = true;
      grp.add(mm);
      meshes.push(mm);
    }
    realize(darkEntries, darkMat);
    realize(armorEntries, armorMat);
    realize(glowEntries, glowMat);
    realize(cannonEntries, cannonMat);
    var tip = new THREE.Object3D();
    tip.position.set(side * 0.13, -1.0, 0.6);
    grp.add(tip);
    return { group: grp, tip: tip, muzzle: muzzleObj || tip, meshes: meshes };
  }

  // Player chassis (third-person camera + death tumble). Mirrors the bot
  // silhouette; hidden in first person unless the unit is down.
  var playerBodyGroup = new THREE.Group();
  var playerBodyParts = [];
  function addPlayerBodyPart(geom, mat, x, y, z) {
    var m = new THREE.Mesh(geom, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    playerBodyGroup.add(m);
    playerBodyParts.push({
      mesh: m, restPos: new THREE.Vector3(x, y, z),
      vel: new THREE.Vector3(), angVel: new THREE.Vector3()
    });
    return m;
  }
  var playerArmorMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.45, roughness: 0.4 });
  var playerDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4, roughness: 0.55 });
  var playerGlowMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.9, roughness: 0.3 });
  addPlayerBodyPart(new THREE.BoxGeometry(1.1, 0.75, 1.5), playerArmorMat, 0, 0.1, 0);
  var playerHead = addPlayerBodyPart(new THREE.BoxGeometry(0.62, 0.5, 0.62), playerDarkMat, 0, 0.78, 0.1);
  var playerVisor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.06), playerGlowMat);
  playerVisor.position.set(0, 0.05, 0.34);
  playerHead.add(playerVisor);
  var playerArmL = buildRobotArm(-1, playerArmorMat, playerDarkMat, playerGlowMat, {});
  playerArmL.group.position.set(-0.62, 0.38, 0);
  playerBodyGroup.add(playerArmL.group);
  playerBodyParts.push({ mesh: playerArmL.group, restPos: playerArmL.group.position.clone(), vel: new THREE.Vector3(), angVel: new THREE.Vector3() });
  var playerArmR = buildRobotArm(1, playerArmorMat, playerDarkMat, playerGlowMat, { barrelR: 0.11, barrelLen: 0.85, cannonMat: playerDarkMat });
  playerArmR.group.position.set(0.62, 0.38, 0);
  playerBodyGroup.add(playerArmR.group);
  playerBodyParts.push({ mesh: playerArmR.group, restPos: playerArmR.group.position.clone(), vel: new THREE.Vector3(), angVel: new THREE.Vector3() });
  var playerHandLTip = playerArmL.tip;
  var playerHandRTip = playerArmR.tip;
  var playerArmRMuzzle = playerArmR.muzzle;
  addPlayerBodyPart(new THREE.BoxGeometry(0.34, 0.5, 1.3), playerDarkMat, -0.62, -0.55, 0);
  addPlayerBodyPart(new THREE.BoxGeometry(0.34, 0.5, 1.3), playerDarkMat, 0.62, -0.55, 0);
  playerBodyGroup.visible = false;
  scene.add(playerBodyGroup);

  function resetPlayerBodyParts() {
    for (var pbp = 0; pbp < playerBodyParts.length; pbp++) {
      var ppp = playerBodyParts[pbp];
      ppp.mesh.position.copy(ppp.restPos);
      ppp.mesh.rotation.set(0, 0, 0);
      ppp.vel.set(0, 0, 0);
      ppp.angVel.set(0, 0, 0);
    }
  }
  function triggerPlayerBodyDeath() {
    for (var pdb = 0; pdb < playerBodyParts.length; pdb++) {
      var pdp = playerBodyParts[pdb];
      var outX = pdp.restPos.x * 2.2 + (Math.random() - 0.5) * 3;
      var outZ = pdp.restPos.z * 2.2 + (Math.random() - 0.5) * 3;
      pdp.vel.set(outX, 4.5 + Math.random() * 4.5, outZ);
      pdp.angVel.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
    }
  }
  function updatePlayerBodyDeathPhysics(dt) {
    for (var pub = 0; pub < playerBodyParts.length; pub++) {
      var pup = playerBodyParts[pub];
      pup.vel.y -= 24 * dt;
      pup.mesh.position.addScaledVector(pup.vel, dt);
      pup.mesh.rotation.x += pup.angVel.x * dt;
      pup.mesh.rotation.y += pup.angVel.y * dt;
      pup.mesh.rotation.z += pup.angVel.z * dt;
      if (pup.mesh.position.y < -0.8) {
        pup.mesh.position.y = -0.8;
        pup.vel.y = Math.abs(pup.vel.y) > 1.2 ? -pup.vel.y * 0.35 : 0;
        pup.vel.x *= 0.6;
        pup.vel.z *= 0.6;
        pup.angVel.multiplyScalar(0.55);
      }
    }
  }

  // Player state (a robot unit: hull + grapple charge)
  var playerPos = new THREE.Vector3(0, PLAYER_HALF_H + 0.05, spawnZ);
  var velocity = new THREE.Vector3();
  var yaw = 0;
  var pitch = 0;
  var grounded = false;
  var playerHealth = 100;
  var playerBattery = 100;
  var score = 0;
  var vignetteAmt = 0;
  var DAMAGE_DIR_DURATION = 1.0;
  var damageDirTimer = 0;
  var damageDirDeg = 180;
  var damageDirHasWorld = false;
  var damageDirPosX = 0;
  var damageDirPosZ = 0;
  var lastDamageDirTransform = '';
  var lastDamageDirOpacity = '';
  var lastHitSource = '';
  var lastHitDirLabel = '';
  var lastHitAtSim = -9999;
  var lastHitBadgeTimer = 0;
  var lastHitBadgeOpacity = '';
  var scoreboardOpen = false;
  var scoreboardTick = 0;
  var sbBotOrder = [];
  var simNow = 0;
  var playerHasActed = false;
  var lastDamageAt = -9999;
  var spawnAtSim = 0;
  var burstSuppressUntil = 0;
  var shotsSinceRespawn = 0;
  var hintFlashText = '';
  var hintFlashUntil = 0;
  var hookHeldTime = 0;
  var hookHintShownCtx = false;
  var slideHintShownCtx = false;
  var bhopHintShownArena = false;
  var tutorialActive = false;
  var tutorialBlockAttacks = false;
  var tutorialStepIdx = 0;
  var tutMoveDist = 0;
  var tutPrevX = 0;
  var tutPrevZ = 0;
  var tutBoostFired = false;
  var tutPlayerDealtDamage = false;
  var tutPickupDone = false;
  var tutSlideDone = false;
  var tutWallKicked = false;
  var slidSinceGate = false;
  var padSinceGate = false;
  var hookedSinceGate = false;
  var coreSinceGate = false;
  var wallrideTimeSinceGate = 0;
  var lastGateCoachAt = -9999;
  function resetGateFlags() {
    slidSinceGate = false;
    padSinceGate = false;
    hookedSinceGate = false;
    coreSinceGate = false;
    wallrideTimeSinceGate = 0;
  }
  function gateRequirementMet(cp) {
    if (!cp || !cp.require) return true;
    if (cp.require === 'slide') return slidSinceGate;
    if (cp.require === 'pad') return padSinceGate;
    if (cp.require === 'hook') return hookedSinceGate;
    if (cp.require === 'wallride') return wallrideTimeSinceGate >= 0.7;
    if (cp.require === 'core') return coreSinceGate;
    return true;
  }
  var tutRideJumped = false;
  var tutBoostCount = 0;
  var tutStepTimer = 0;
  var matchWon = false;
  var matchKills = 0;
  var matchDeaths = 0;
  var multikillCount = 0;
  var multikillUntil = 0;
  var matchStartSimNow = 0;
  // Death sequence: arena downs redeploy after 3s; gauntlet floor deaths after 1.6s
  var playerDead = false;
  var deathTimer = 0;
  var deathAnimT = 0;
  var deathCause = '';
  var pendingRunRespawn = false;
  var ARENA_DEATH_COOLDOWN = 3.0;
  var RUN_DEATH_COOLDOWN = 1.6;
  function showDeathScreen(title, sub) {
    if (deathTitleEl) setText(deathTitleEl, title);
    if (deathSubEl) setText(deathSubEl, sub);
    if (deathScreenEl && deathScreenEl.classList) deathScreenEl.classList.add('show');
  }
  function hideDeathScreen() {
    if (deathScreenEl && deathScreenEl.classList) deathScreenEl.classList.remove('show');
  }
  function runRespawnPoint() {
    var course = currentCourse();
    if (currentCP > 0 && course.rings[currentCP - 1] && course.rings[currentCP - 1].respawn) {
      var rp = course.rings[currentCP - 1].respawn;
      return new THREE.Vector3(rp[0], rp[1] + PLAYER_HALF_H + 0.05, rp[2]);
    }
    if (course.spawnFeet) return new THREE.Vector3(course.spawnFeet[0], course.spawnFeet[1] + PLAYER_HALF_H + 0.05, course.spawnFeet[2]);
    return course.spawn.clone();
  }
  var SCRAP_TARGET = 100;
  var SCRAP_KILL = 10;
  var SCRAP_DOWN = 15;
  var SCRAP_BONUS = 5;
  var playerScrap = 0;
  var unitsScrap = 0;
  var MATCH_PROFILES = {
    casual: { target: 100, down: 15 },
    normal: { target: 200, down: 30 },
    expert: { target: 200, down: 45 }
  };
  var matchProfile = { target: 200, down: 30 };
  var fovKickReduce = false;
  var reducedMotion = false;
  var shakeEnabled = true;
  var shakeTrauma = 0;
  var actionsDown = {};
  var jumpHeldPad = false;
  var padSlideHeld = false;
  var padMoveMag = 0;
  var capturingAction = null;

  function lockMatchProfile() {
    var prof = MATCH_PROFILES[difficultyPref] || MATCH_PROFILES.normal;
    matchProfile = { target: prof.target, down: prof.down };
    setText(matchTitleEl, 'SCRAP RACE · FIRST TO ' + matchProfile.target);
    setText(matchSubEl, 'Destroy rival units +10 scrap · they earn scrap by scrapping you · reach ' + matchProfile.target + ' first');
    setText(matchYouTargetEl, String(matchProfile.target));
    setText(matchUnitsTargetEl, String(matchProfile.target));
    if (typeof TUTORIAL_STEPS !== 'undefined' && TUTORIAL_STEPS[8]) {
      TUTORIAL_STEPS[8].text = 'Training complete! SCRAP RACE: first to ' + matchProfile.target + ' scrap wins the match — destroy rival units (+10).';
    }
    refreshProfileTexts();
  }

  function refreshProfileTexts() {
    var targetTxt = String(matchProfile.target);
    function swapNum(txt) { return (txt || '').replace(/\d+ scrap/, targetTxt + ' scrap'); }
    try {
      if (overlayArenaSub) {
        overlayArenaSub = swapNum(overlayArenaSub);
        if (gameMode === 'arena' && overlaySubEl) setText(overlaySubEl, overlayArenaSub);
      }
    } catch (eProfSub) {}
    try {
      if (modeArenaBtnEl && modeArenaBtnEl.querySelectorAll) {
        var cardSpans = modeArenaBtnEl.querySelectorAll('span');
        for (var csi2 = 0; csi2 < cardSpans.length; csi2++) {
          if (/\d+ scrap/.test(cardSpans[csi2].textContent || '')) {
            cardSpans[csi2].textContent = swapNum(cardSpans[csi2].textContent);
            break;
          }
        }
      }
    } catch (eProfCard) {}
    try {
      var goalBoxEl = document.getElementById('arenaGoalBox');
      if (goalBoxEl) {
        for (var gni = 0; gni < goalBoxEl.childNodes.length; gni++) {
          var gnNode = goalBoxEl.childNodes[gni];
          if (gnNode.nodeType === 3 && /\d+ scrap/.test(gnNode.nodeValue || '')) {
            gnNode.nodeValue = gnNode.nodeValue.replace(/\d+ scrap/, targetTxt + ' scrap');
            break;
          }
        }
      }
    } catch (eProfGoal) {}
  }
  var practiceMode = false;
  var coachTipTimerId = null;
  try {
    practiceMode = (window.localStorage && window.localStorage.getItem('scraplinePractice.v1') === '1');
  } catch (ePracticeLoad) { practiceMode = false; }
  var arenaBestScore = 0;
  try {
    var rawArenaBest = window.localStorage ? window.localStorage.getItem('scraplineArenaBest.v1') : null;
    var parsedArenaBest = rawArenaBest ? parseInt(rawArenaBest, 10) : 0;
    if (!isNaN(parsedArenaBest) && parsedArenaBest > 0) arenaBestScore = parsedArenaBest;
  } catch (eArenaBestLoad) { /* cosmetic */ }
  var lastVignetteStr = '';
  var toastTimer = 0;
  var hitmarkerTimer = 0;
  var heldFiring = false;
  var mouseFiring = false;
  var touchFiring = false;
  var touchSlideHeld = false;
  var paused = true; // overlay visible at load; recomputed every frame in animate
  var touchMoveX = 0;
  var touchMoveY = 0;

  // --- Gauntlet Run mode state ---
  var gameMode = 'arena'; // 'arena' | 'run'
  var GAUNTLET_BEST_KEY = 'scraplineGauntletBest.v1';
  var GRADE_S_TIME = 45;
  var GRADE_A_TIME = 60;
  var GRADE_B_TIME = 85;
  var RUN_PENALTY_SECS = 3;
  var CP_RADIUS = 4.2;
  var CP_FINISH_RADIUS = 5.0;
  var currentCourseIdx = 0;
  var STAGE_ORDER = [4, 5, 3, 0, 1, 2];
  var stagesData = { cleared: [] };
  try {
    var rawStages = window.localStorage ? window.localStorage.getItem('scraplineStages.v1') : null;
    if (rawStages) {
      var parsedStages = JSON.parse(rawStages);
      if (parsedStages && parsedStages.cleared) {
        for (var sti = 0; sti < parsedStages.cleared.length; sti++) {
          var stIdx = parsedStages.cleared[sti];
          if (typeof stIdx === 'number' && RUN_COURSES[stIdx] && stagesData.cleared.indexOf(stIdx) < 0) {
            stagesData.cleared.push(stIdx);
          }
        }
      }
    }
  } catch (eStagesLoad) { stagesData = { cleared: [] }; }

  // Returning players keep progress: training bay counts as cleared once any floor was cleared.
  if (stagesData.cleared.length > 0 && stagesData.cleared.indexOf(3) < 0) {
    stagesData.cleared.push(3);
    saveStages();
  }
  function isStageUnlocked(idx) {
    var posInOrder = STAGE_ORDER.indexOf(idx);
    if (posInOrder < 0) return false;
    if (posInOrder === 0) return true;
    return stagesData.cleared.indexOf(STAGE_ORDER[posInOrder - 1]) >= 0;
  }
  function progressFloorIdx() {
    for (var pfi = 0; pfi < STAGE_ORDER.length; pfi++) {
      var candIdx = STAGE_ORDER[pfi];
      if (isStageUnlocked(candIdx) && stagesData.cleared.indexOf(candIdx) < 0) return candIdx;
    }
    return -1;
  }
  function saveStages() {
    try {
      if (window.localStorage) window.localStorage.setItem('scraplineStages.v1', JSON.stringify(stagesData));
    } catch (eStagesSave) { /* cosmetic */ }
  }
  function shortStageName(idx) {
    var nm = RUN_COURSES[idx] ? RUN_COURSES[idx].name : ('COURSE ' + idx);
    var sepPos = nm.indexOf(' ·');
    return sepPos > 0 ? nm.substring(0, sepPos) : nm;
  }
  var GAUNTLET_V3_KEY = 'scraplineGauntletV5.v1';
  var v3Data = { courses: [] };
  for (var v3i0 = 0; v3i0 < RUN_COURSES.length; v3i0++) {
    v3Data.courses.push({ best: null, grade: null, cores: 0, sentry: false, splits: [] });
  }
  try {
    var rawV3 = window.localStorage ? window.localStorage.getItem(GAUNTLET_V3_KEY) : null;
    if (rawV3) {
      var parsedV3 = JSON.parse(rawV3);
      if (parsedV3 && parsedV3.courses) {
        for (var vci = 0; vci < RUN_COURSES.length; vci++) {
          var pc = parsedV3.courses[vci];
          if (pc && v3Data.courses[vci]) {
            if (typeof pc.best === 'number') v3Data.courses[vci].best = pc.best;
            if (pc.grade) v3Data.courses[vci].grade = pc.grade;
            if (typeof pc.cores === 'number') v3Data.courses[vci].cores = pc.cores;
            v3Data.courses[vci].sentry = !!pc.sentry;
            if (pc.splits && pc.splits.length) v3Data.courses[vci].splits = pc.splits;
          }
        }
      }
    }
  } catch (eV3Load) { /* cosmetic */ }
  var runStarted = false;
  var runFinished = false;
  var runTime = 0;
  var runActivityTime = 0;
  var runPenalty = 0;
  var runSplits = [];
  var runCoresDown = 0;
  // --- Pursuit Escape state (Module 23: two routes — EAST EXTRACTION / WEST LONG HALL;
  // spider drones never damage hull). Each route wraps a real Gauntlet room
  // (idx4 ROOM 01 / idx5 ROOM 02) with its own spawn, exit, guards, waves,
  // sector splits, grades and best-time storage key. ---
  var PURSUIT_DRONE_HP = 60; // pistol (30 dmg) = 2 hits
  var PURSUIT_ROUTE_KEY = 'scraplinePursuitRoute.v1';
  var PURSUIT_ROUTES = [
    {
      id: 'east', name: 'EAST EXTRACTION', shortTag: 'ROOM 01',
      courseIdx: 4, bestKey: 'scraplinePursuitBest.v1', // legacy key preserved so old east bests still show
      spawn: new THREE.Vector3(12.5, 1.05, 17), yaw: 0.12, pitch: 0.06,
      exit: new THREE.Vector3(20, 3, -18), exitRadius: 3.2,
      grades: { S: 16, A: 24, B: 40 },
      guards: [[16, -12], [19, -6]],
      waves: [
        { z: 4, points: [[12, 14], [18, 16]], toast: true },
        { z: -8, points: [[15, 12]] }
      ],
      triggers: [
        new THREE.Vector3(16, 0.5, -12), // guard A (door)
        new THREE.Vector3(19, 0.5, -6),  // guard B (door)
        new THREE.Vector3(12, 0.5, 14),  // behind-player wave 1
        new THREE.Vector3(18, 0.5, 16),  // behind-player wave 1
        new THREE.Vector3(15, 0.5, 12),  // behind-player wave 2
        new THREE.Vector3(12.5, 0.5, 17) // entry fallback (respawn candidate)
      ],
      sectors: [
        { label: 'MID YARD', x: 14.5, z: 5, r: 6.5 },
        { label: 'DOOR APPROACH', x: 17.5, z: -6, r: 6.5 }
      ],
      mapPts: [[12.5, 16], [13, 6], [16, -4], [20, -17]],
      desc: 'Sprint the east room to the EXIT door. Spider drones scramble your speed — shoot them or outrun them. No death, just lost time.'
    },
    {
      id: 'west', name: 'WEST LONG HALL', shortTag: 'ROOM 02',
      courseIdx: 5, bestKey: 'scraplinePursuitBestWest.v1',
      spawn: new THREE.Vector3(-19.5, 1.05, 17), yaw: 0, pitch: 0.05,
      exit: new THREE.Vector3(-19.5, 3, -18), exitRadius: 3.2,
      grades: { S: 20, A: 28, B: 42 }, // mirrors Gauntlet Room 02 (hurdle + lane block + west jut)
      guards: [[-20.5, -13], [-17, -10]],
      waves: [
        { z: 4, points: [[-19, 14], [-15, 13]], toast: true },
        { z: -8, points: [[-19, 12]] }
      ],
      triggers: [
        new THREE.Vector3(-20.5, 0.5, -13), // guard A (door)
        new THREE.Vector3(-17, 0.5, -10),   // guard B (door)
        new THREE.Vector3(-19, 0.5, 14),    // behind-player wave 1
        new THREE.Vector3(-15, 0.5, 13),    // behind-player wave 1
        new THREE.Vector3(-19, 0.5, 12),    // behind-player wave 2
        new THREE.Vector3(-19.5, 0.5, 17)   // entry fallback (respawn candidate)
      ],
      sectors: [
        { label: 'MID LANE', x: -18.5, z: 5, r: 4.5 },
        { label: 'DOOR APPROACH', x: -18.5, z: -6, r: 4.5 }
      ],
      mapPts: [[-19.5, 16], [-19, 9], [-20, 5], [-21, 0], [-19, -6], [-19.5, -17]],
      desc: 'Sprint the west hall — hurdle, lane block and west wall jut — to the EXIT door. Spider drones scramble your speed — shoot them or outrun them. No death, just lost time.'
    }
  ];
  var activePursuitRouteId = 'east';
  try {
    var savedPursuitRoute = window.localStorage ? window.localStorage.getItem(PURSUIT_ROUTE_KEY) : null;
    if (savedPursuitRoute && findPursuitRouteById(savedPursuitRoute)) activePursuitRouteId = savedPursuitRoute;
  } catch (ePursuitRouteLoad) { /* default east */ }
  var pursuitStarted = false;
  var pursuitFinished = false;
  var pursuitTime = 0;
  var pursuitActivityTime = 0;
  var pursuitSavedCourseIdx = -1;
  var pursuitDronesDown = 0; // unique drone ids downed this run (0..5)
  var pursuitDownIds = [];
  var pursuitWaveFired = [];
  var pursuitSectorsDone = [];
  var pursuitSectorSplits = [];
  var pursuitSplitHudUntil = -1;
  var pursuitSurgeUntil = -1;
  var pursuitSurgeStacks = 0;
  var pursuitBest = null;
  function findPursuitRouteById(id) {
    for (var prbi = 0; prbi < PURSUIT_ROUTES.length; prbi++) {
      if (PURSUIT_ROUTES[prbi].id === id) return PURSUIT_ROUTES[prbi];
    }
    return null;
  }
  function pursuitRoute() {
    return findPursuitRouteById(activePursuitRouteId) || PURSUIT_ROUTES[0];
  }
  function loadPursuitBest(route) {
    try {
      if (!window.localStorage || !route) return null;
      var rawPursuitBest = window.localStorage.getItem(route.bestKey);
      if (!rawPursuitBest) return null;
      var parsedPursuitBest = JSON.parse(rawPursuitBest);
      if (parsedPursuitBest && typeof parsedPursuitBest.best === 'number' && isFinite(parsedPursuitBest.best)) return parsedPursuitBest.best;
    } catch (ePursuitBestLoad) { /* cosmetic */ }
    return null;
  }
  pursuitBest = loadPursuitBest(pursuitRoute());
  var spiderDrones = [];
  var spiderGrappleMeshes = [];
  var lastScrambleAt = -9999;
  var currentCP = 0;
  var stuckTimerRun = 0;
  var rebootCount = 0;
  var rebootWarned = false;
  var wrongRingAt = [0, 0, 0, 0];
  var spacePressedEdge = false;
  var jumpBufferUntil = -9999;
  var lastGroundedAt = -9999;
  var landGraceUntil = -9999;
  var bhopGraceUntil = -9999;
  var bhopChainCount = 0;
  var bhopChainUntil = -9999;
  var prevGroundedFrame = false;
  var lastWallNormalX = 0;
  var wallriding = false;
  var wallNormalV = new THREE.Vector3(1, 0, 0);
  var wallSideSign = 1;
  var wallContactAt = -9999;
  var wallGraceT = 0;
  var wallrideEnteredAt = -9999;
  var sparkTimer = 0;
  var scrapeTimer = 0;
  var fovPulseUntil = -9999;
  var sparkTmpA = new THREE.Vector3();
  var sparkTmpB = new THREE.Vector3();
  var wallGravScale = 1;
  var rideRoll = 0;
  var rideJumpNormalX = 0;
  var rideJumpNormalZ = 0;
  var lastRideJumpAt = -9999;
  var preResVelX = 0;
  var preResVelZ = 0;
  var lastWallNormalZ = 0;
  var lastWallAt = -9999;
  var lastWallJumpAt = -9999;
  var touchMoveTimerRun = 0;
  var slideHintRunShown = false;
  var bhopHintRunShown = false;
  var lastRTapAt = 0;
  var settingsFov = 78;
  var thirdPerson = false;
  function setThirdPerson(v, announce) {
    thirdPerson = !!v;
    if (thirdPersonToggleEl) thirdPersonToggleEl.checked = thirdPerson;
    persistSettings();
    if (announce) showToast(thirdPerson ? 'THIRD-PERSON CAMERA ON (V)' : 'FIRST-PERSON CAMERA ON (V)');
  }
  var spaceHeld = false;
  var isSliding = false;
  // Dash ability: short directional burst with a cooldown (works in all modes)
  var DASH_SPEED = 24;
  var DASH_TIME = 0.16;
  var DASH_COOLDOWN = 1.2;
  var dashUntil = -9999;
  var dashReadyAt = -9999;
  var dashDirX = 0;
  var dashDirZ = 0;
  var lastDashHudTxt = '';
  var lastFootstepAt = -9999;
  var slideHintShown = false;
  var eyeOff = EYE_OFFSET;
  var lastPassedCenter = new THREE.Vector3(0, PLAYER_HALF_H + 0.15, 16);
  var bestRun = { total: null, splits: [], cores: 0 };
  try {
    var storedBest = (window.localStorage ? window.localStorage.getItem(GAUNTLET_BEST_KEY) : null);
    if (storedBest) {
      var parsedBest = JSON.parse(storedBest);
      if (parsedBest && typeof parsedBest.total === 'number') bestRun = parsedBest;
    }
  } catch (eBestLoad) { /* best time is cosmetic */ }
  try {
    if (runLegacyBestEl) {
      if (typeof bestRun.total === 'number') {
        setText(runLegacyBestEl, 'OLD COURSE BEST ' + fmtTime(bestRun.total));
      } else {
        runLegacyBestEl.style.display = 'none';
      }
    }
  } catch (eLegacyEl) { /* cosmetic */ }

  // --- Scrap Race (replaces the old quest chain) ---
  var lastKillWeapon = null;
  var lastKillDist = 0;
  var lastKillAirborne = false;
  var lastKillAirStyle = false;

  // Anchor the toast just below whatever top-centre HUD is currently visible
  // (compass, scrap-race strip, boss bar, tutorial card) so it can never cover
  // them. Toast is position:fixed, so the computed bottom is a viewport top.
  function positionToast() {
    if (!toastEl || !toastEl.style) return;
    var ids = ['topCentreStack', 'compass', 'tutorialHud'];
    var maxBottom = 0;
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el) continue;
      try {
        var cs = window.getComputedStyle(el);
        if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom > maxBottom && r.bottom < window.innerHeight * 0.6) maxBottom = r.bottom;
      } catch (ePosToast) {}
    }
    if (maxBottom > 0) toastEl.style.top = Math.round(maxBottom + 8) + 'px';
  }
  window.addEventListener('resize', function () {
    if (toastEl && toastEl.classList && toastEl.classList.contains('show')) positionToast();
  });

  function showToast(msg, opts) {
    if (toastEl) {
      toastEl.textContent = msg;
      if (toastEl.classList) {
        if (opts && opts.death) toastEl.classList.add('death');
        else toastEl.classList.remove('death');
        positionToast();
        toastEl.classList.add('show');
      }
    }
    toastTimer = 3;
  }

  function markPlayerActed() {
    playerHasActed = true;
  }

  function attacksAllowed() {
    if (playerDead || bossCutsceneT > 0) return false;
    if (tutorialBlockAttacks) return false;
    return playerHasActed || (simNow - spawnAtSim) >= 6;
  }

  function bumpArenaBest() {
    if (matchCheated) return;
    if (score > arenaBestScore) {
      arenaBestScore = score;
      try {
        if (window.localStorage) window.localStorage.setItem('scraplineArenaBest.v1', String(arenaBestScore));
      } catch (eArenaBestSave) {}
    }
  }

  function lockedWeaponHint(wt) {
    var msgs = {
      pulse: 'Pulse locked — grab the yellow pulse icon ahead (low crate)',
      shotgun: 'Shotgun locked — grab the orange shotgun icon (west platform)',
      railgun: 'Railgun locked — grab the cyan railgun icon (center platform)',
      rpg: 'RPG locked — grab the red RPG icon (east platform)',
      golden_pistol: 'Golden Scrapper is a secret — find the hidden gold crate on a high landmark or type GOLD',
      party_popper: 'Party Popper is a secret — find the hidden party crate on a high landmark or type PARTY'
    };
    return msgs[wt] || (WEAPONS[wt] ? WEAPONS[wt].name + ' locked' : 'Weapon locked');
  }

  function addKillfeed(text) {
    if (!killfeedEl) return;
    try {
      var div = document.createElement('div');
      div.textContent = text;
      killfeedEl.appendChild(div);
      while (killfeedEl.children.length > 5) {
        killfeedEl.removeChild(killfeedEl.children[0]);
      }
      (function (node) {
        setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 4000);
      })(div);
    } catch (err) { /* killfeed is cosmetic */ }
  }

  function showHitmarker() {
    if (hitmarkerEl && hitmarkerEl.classList) hitmarkerEl.classList.add('show');
    hitmarkerTimer = 0.09;
  }

  function incrementStat() {}

  // --- Procedural WebAudio SFX (player shots, grapple, player damage ONLY) ---
  var SFX_STORAGE_KEY = 'scraplineSfx.v1';
  var sfxEnabled = true;
  try {
    var rawSfxPref = window.localStorage ? window.localStorage.getItem(SFX_STORAGE_KEY) : null;
    if (rawSfxPref === '0') sfxEnabled = false;
  } catch (eSfxLoad) { sfxEnabled = true; }
  if (sfxToggleEl) sfxToggleEl.checked = sfxEnabled;

  var audioCtx = null;
  var audioMasterGain = null;
  var audioNoiseBuffer = null;
  var lastSfxShotAt = 0;
  var lastSfxGrappleAt = 0;
  var lastSfxDamageAt = 0;

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    var AudioCtxCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtxCtor) return null;
    try {
      audioCtx = new AudioCtxCtor();
      audioMasterGain = audioCtx.createGain();
      audioMasterGain.gain.setValueAtTime(sfxEnabled ? 0.48 : 0, audioCtx.currentTime);
      if (audioCtx.createDynamicsCompressor) {
        var comp = audioCtx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-12, audioCtx.currentTime);
        comp.ratio.setValueAtTime(4, audioCtx.currentTime);
        audioMasterGain.connect(comp);
        comp.connect(audioCtx.destination);
      } else {
        audioMasterGain.connect(audioCtx.destination);
      }
      var nLen = Math.floor(audioCtx.sampleRate * 0.35);
      audioNoiseBuffer = audioCtx.createBuffer(1, nLen, audioCtx.sampleRate);
      var nData = audioNoiseBuffer.getChannelData(0);
      for (var ni = 0; ni < nLen; ni++) nData[ni] = Math.random() * 2 - 1;
    } catch (eAudioInit) {
      audioCtx = null;
      audioMasterGain = null;
      audioNoiseBuffer = null;
      return null;
    }
    return audioCtx;
  }

  function unlockAudio() {
    var ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended' && ctx.resume) {
      try {
        var rp = ctx.resume();
        if (rp && typeof rp.catch === 'function') rp.catch(function () {});
      } catch (eAudioRes) {}
    }
  }

  function disconnectOnEnd(src, nodes) {
    if (!src) return;
    src.onended = function () {
      try { src.disconnect(); } catch (eD1) {}
      if (nodes) {
        for (var dni = 0; dni < nodes.length; dni++) {
          try { if (nodes[dni] && nodes[dni].disconnect) nodes[dni].disconnect(); } catch (eD2) {}
        }
      }
    };
  }

  function setSfxEnabled(on, announce) {
    sfxEnabled = !!on;
    if (sfxToggleEl) sfxToggleEl.checked = sfxEnabled;
    try {
      if (window.localStorage) window.localStorage.setItem(SFX_STORAGE_KEY, sfxEnabled ? '1' : '0');
    } catch (eSfxSave) {}
    if (audioMasterGain && audioCtx) {
      try { audioMasterGain.gain.setValueAtTime(sfxEnabled ? 0.48 : 0, audioCtx.currentTime); } catch (eSfxGain) {}
    }
    if (sfxEnabled) unlockAudio();
    if (announce) {
      showToast(sfxEnabled ? 'SFX ON' : 'SFX MUTED');
      setStatus(sfxEnabled ? 'Sound effects ON (M to mute)' : 'Sound effects MUTED (M to unmute)');
    }
    if (scoreboardOpen) updateScoreboard();
  }

  if (sfxToggleEl) {
    sfxToggleEl.addEventListener('change', function () {
      setSfxEnabled(!!sfxToggleEl.checked, false);
    });
  }

  function sfxTone(ctx, tStart, dur, type, f0, f1, peakGain, filterType, filterFreq0, filterFreq1) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var nodes = [gain];
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), tStart);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), tStart + dur);
    gain.gain.setValueAtTime(0.0001, tStart);
    gain.gain.linearRampToValueAtTime(peakGain, tStart + Math.min(0.006, dur * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, tStart + dur);
    if (filterType) {
      var flt = ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.setValueAtTime(Math.max(40, filterFreq0), tStart);
      if (filterFreq1 && filterFreq1 !== filterFreq0) {
        flt.frequency.exponentialRampToValueAtTime(Math.max(40, filterFreq1), tStart + dur);
      }
      osc.connect(flt);
      flt.connect(gain);
      nodes.push(flt);
    } else {
      osc.connect(gain);
    }
    gain.connect(audioMasterGain);
    disconnectOnEnd(osc, nodes);
    osc.start(tStart);
    osc.stop(tStart + dur + 0.01);
  }

  function sfxNoise(ctx, tStart, dur, peakGain, filterType, f0, f1, qVal) {
    if (!audioNoiseBuffer) return;
    var src = ctx.createBufferSource();
    src.buffer = audioNoiseBuffer;
    var flt = ctx.createBiquadFilter();
    flt.type = filterType || 'bandpass';
    flt.frequency.setValueAtTime(Math.max(40, f0), tStart);
    if (f1 && f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(40, f1), tStart + dur);
    if (qVal) flt.Q.setValueAtTime(qVal, tStart);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, tStart);
    gain.gain.linearRampToValueAtTime(peakGain, tStart + Math.min(0.008, dur * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, tStart + dur);
    src.connect(flt);
    flt.connect(gain);
    gain.connect(audioMasterGain);
    disconnectOnEnd(src, [flt, gain]);
    src.start(tStart);
    src.stop(tStart + dur + 0.01);
  }

  function sfxWallrideTick(kind) {
    if (!sfxEnabled) return;
    var ctx = ensureAudio();
    if (!ctx || !audioMasterGain) return;
    if (ctx.state === 'suspended') unlockAudio();
    try {
      var t0w = ctx.currentTime;
      if (kind === 'enter') {
        sfxNoise(ctx, t0w, 0.07, 0.22, 'lowpass', 900, 300);
      } else if (kind === 'jump') {
        sfxNoise(ctx, t0w, 0.06, 0.2, 'bandpass', 1600, 2800, 1.8);
      } else {
        sfxNoise(ctx, t0w, 0.045, 0.12, 'highpass', 2400, 1200);
      }
    } catch (eWallSfx) {}
  }

  function playShotSfx(weaponType) {
    if (!sfxEnabled) return;
    var nowMs = performance.now();
    if (nowMs - lastSfxShotAt < 40) return;
    var ctx = ensureAudio();
    if (!ctx || !audioMasterGain) return;
    if (ctx.state === 'suspended') unlockAudio();
    lastSfxShotAt = nowMs;
    try {
      var t0 = ctx.currentTime;
      if (weaponType === 'super_minigun') {
        sfxTone(ctx, t0, 0.05, 'square', 520, 240, 0.18, 'lowpass', 2200, 800);
        sfxNoise(ctx, t0, 0.04, 0.16, 'bandpass', 1600, 700, 1.2);
      } else if (weaponType === 'super_rail') {
        sfxTone(ctx, t0, 0.28, 'sawtooth', 1200, 140, 0.34, 'bandpass', 1400, 380);
        sfxTone(ctx, t0, 0.22, 'sine', 110, 38, 0.4);
        sfxNoise(ctx, t0, 0.2, 0.3, 'highpass', 2000, 800);
      } else if (weaponType === 'golden_pistol') {
        sfxTone(ctx, t0, 0.14, 'triangle', 920, 240, 0.36, 'lowpass', 3000, 1200);
        sfxTone(ctx, t0, 0.1, 'sine', 220, 90, 0.25);
      } else if (weaponType === 'party_popper') {
        sfxTone(ctx, t0, 0.16, 'square', 520, 1100, 0.26, 'bandpass', 1800, 2600);
        sfxNoise(ctx, t0, 0.18, 0.3, 'highpass', 1600, 900);
      } else if (weaponType === 'pulse') {
        sfxTone(ctx, t0, 0.075, 'sawtooth', 1180, 310, 0.26, 'lowpass', 2600, 900);
      } else if (weaponType === 'shotgun') {
        sfxTone(ctx, t0, 0.17, 'triangle', 155, 42, 0.44);
        sfxNoise(ctx, t0, 0.20, 0.40, 'lowpass', 1350, 280);
      } else if (weaponType === 'railgun') {
        sfxTone(ctx, t0, 0.22, 'sawtooth', 1650, 180, 0.28, 'bandpass', 1800, 420);
        sfxTone(ctx, t0, 0.18, 'sine', 125, 45, 0.34);
        sfxNoise(ctx, t0, 0.15, 0.26, 'highpass', 2200, 900);
      } else if (weaponType === 'arc') {
        sfxTone(ctx, t0, 0.16, 'sawtooth', 1450, 240, 0.24, 'bandpass', 2400, 600);
        sfxNoise(ctx, t0, 0.12, 0.20, 'highpass', 2600, 1200);
      } else if (weaponType === 'rpg') {
        sfxTone(ctx, t0, 0.18, 'triangle', 135, 52, 0.32);
        sfxNoise(ctx, t0, 0.27, 0.40, 'bandpass', 280, 880, 1.4);
      } else {
        // Pistol crisp crack
        sfxTone(ctx, t0, 0.075, 'triangle', 720, 170, 0.30);
        sfxNoise(ctx, t0, 0.055, 0.22, 'highpass', 1800, 1200);
      }
    } catch (eShotSfx) {}
  }

  function playGrappleSfx(attachedToBot) {
    if (!sfxEnabled) return;
    var nowMs = performance.now();
    if (nowMs - lastSfxGrappleAt < 50) return;
    var ctx = ensureAudio();
    if (!ctx || !audioMasterGain) return;
    if (ctx.state === 'suspended') unlockAudio();
    lastSfxGrappleAt = nowMs;
    try {
      var t0 = ctx.currentTime;
      // Launch zip
      sfxTone(ctx, t0, 0.045, 'triangle', 290, 780, 0.18);
      sfxNoise(ctx, t0, 0.04, 0.12, 'bandpass', 1600, 2800, 1.8);
      // Distinct attach thunk + metallic clank (sharper on bot armor)
      var t1 = t0 + 0.036;
      sfxTone(ctx, t1, 0.075, 'sine', 145, 72, 0.30);
      sfxTone(ctx, t1, 0.08, 'square', attachedToBot ? 660 : 480, attachedToBot ? 410 : 310, 0.14, 'bandpass', 1200, 700);
      sfxTone(ctx, t1, 0.085, 'triangle', attachedToBot ? 1040 : 760, attachedToBot ? 620 : 460, 0.12);
    } catch (eHookSfx) {}
  }

  function playDamageSfx(dmg) {
    if (!sfxEnabled) return;
    var nowMs = performance.now();
    if (nowMs - lastSfxDamageAt < 90) return;
    var ctx = ensureAudio();
    if (!ctx || !audioMasterGain) return;
    if (ctx.state === 'suspended') unlockAudio();
    lastSfxDamageAt = nowMs;
    try {
      var t0 = ctx.currentTime;
      var amt = Math.max(0.55, Math.min(1.0, 0.55 + (dmg || 8) * 0.02));
      sfxNoise(ctx, t0, 0.09, 0.26 * amt, 'bandpass', 1400, 650, 1.6);
      sfxTone(ctx, t0, 0.12, 'square', 340, 240, 0.15 * amt, 'bandpass', 900, 500);
      sfxTone(ctx, t0, 0.12, 'triangle', 525, 390, 0.14 * amt);
      sfxTone(ctx, t0, 0.11, 'sine', 125, 52, 0.28 * amt);
    } catch (eDmgSfx) {}
  }

  // Short synthesized event sound effects (SFX only — no music, no melodies).
  // Each is a brief tone/noise sweep throttled per event name.
  var gameSfxLastAt = {};
  function playGameSfx(name) {
    if (!sfxEnabled) return;
    var nowMs = performance.now();
    var minGap = 55;
    if (name === 'footstep') minGap = 160;
    if (name === 'land') minGap = 120;
    if (nowMs - (gameSfxLastAt[name] || 0) < minGap) return;
    var ctx = ensureAudio();
    if (!ctx || !audioMasterGain) return;
    if (ctx.state === 'suspended') unlockAudio();
    gameSfxLastAt[name] = nowMs;
    try {
      var t0 = ctx.currentTime;
      if (name === 'dash') {
        sfxNoise(ctx, t0, 0.2, 0.28, 'bandpass', 2200, 420, 0.9);
        sfxTone(ctx, t0, 0.14, 'sine', 520, 130, 0.2);
      } else if (name === 'jump') {
        sfxNoise(ctx, t0, 0.09, 0.14, 'lowpass', 900, 350);
        sfxTone(ctx, t0, 0.1, 'triangle', 240, 420, 0.12, 'lowpass', 900, 500);
      } else if (name === 'land') {
        sfxNoise(ctx, t0, 0.14, 0.24, 'lowpass', 520, 160);
        sfxTone(ctx, t0, 0.14, 'sine', 120, 46, 0.26);
      } else if (name === 'pickup') {
        sfxTone(ctx, t0, 0.08, 'triangle', 660, 880, 0.16);
        sfxTone(ctx, t0 + 0.07, 0.12, 'triangle', 990, 1320, 0.14);
      } else if (name === 'drop') {
        sfxTone(ctx, t0, 0.09, 'triangle', 880, 1100, 0.14);
        sfxTone(ctx, t0 + 0.08, 0.12, 'triangle', 1100, 1480, 0.12);
      } else if (name === 'secret') {
        sfxTone(ctx, t0, 0.08, 'triangle', 990, 1320, 0.16);
        sfxTone(ctx, t0 + 0.06, 0.09, 'triangle', 1480, 1760, 0.15);
        sfxTone(ctx, t0 + 0.12, 0.16, 'sine', 1980, 2200, 0.12);
      } else if (name === 'cheat') {
        sfxTone(ctx, t0, 0.07, 'square', 880, 880, 0.11, 'lowpass', 2400, 2400);
        sfxTone(ctx, t0 + 0.08, 0.12, 'square', 1320, 1320, 0.11, 'lowpass', 2400, 2400);
      } else if (name === 'spikeHit') {
        sfxNoise(ctx, t0, 0.1, 0.24, 'highpass', 2200, 1400);
        sfxTone(ctx, t0, 0.12, 'triangle', 980, 220, 0.2, 'bandpass', 1600, 700);
      } else if (name === 'bossIncoming') {
        sfxTone(ctx, t0, 0.55, 'sawtooth', 130, 78, 0.24, 'lowpass', 600, 320);
        sfxTone(ctx, t0, 0.45, 'square', 98, 74, 0.13, 'lowpass', 420, 300);
        sfxNoise(ctx, t0, 0.6, 0.18, 'lowpass', 380, 120);
      } else if (name === 'bossPhase') {
        sfxTone(ctx, t0, 0.35, 'sawtooth', 220, 640, 0.22, 'bandpass', 900, 2200);
        sfxNoise(ctx, t0, 0.3, 0.22, 'bandpass', 800, 2000, 1.2);
      } else if (name === 'bossSlam') {
        sfxNoise(ctx, t0, 0.45, 0.36, 'lowpass', 700, 170);
        sfxTone(ctx, t0, 0.4, 'sine', 95, 32, 0.38);
        sfxTone(ctx, t0, 0.24, 'square', 180, 60, 0.15, 'lowpass', 600, 220);
      } else if (name === 'bossLanding') {
        sfxNoise(ctx, t0, 0.4, 0.32, 'lowpass', 620, 160);
        sfxTone(ctx, t0, 0.34, 'sine', 110, 38, 0.34);
      } else if (name === 'streakDrone') {
        sfxTone(ctx, t0, 0.07, 'square', 980, 980, 0.12, 'lowpass', 2600, 2600);
        sfxTone(ctx, t0 + 0.08, 0.08, 'square', 1240, 1460, 0.13, 'lowpass', 2800, 2800);
        sfxNoise(ctx, t0, 0.22, 0.12, 'bandpass', 1400, 900, 1.2);
      } else if (name === 'mortarIncoming') {
        sfxTone(ctx, t0, 0.5, 'sine', 1500, 420, 0.12);
      } else if (name === 'mortarImpact') {
        sfxNoise(ctx, t0, 0.42, 0.34, 'lowpass', 620, 160);
        sfxTone(ctx, t0, 0.34, 'sine', 88, 30, 0.34);
      } else if (name === 'aegis') {
        sfxTone(ctx, t0, 0.35, 'sawtooth', 200, 720, 0.2, 'lowpass', 950, 2600);
        sfxNoise(ctx, t0, 0.26, 0.16, 'highpass', 1400, 2600);
        sfxTone(ctx, t0 + 0.16, 0.2, 'sine', 1040, 1320, 0.13);
      } else if (name === 'shieldHit') {
        sfxTone(ctx, t0, 0.1, 'sine', 920, 1240, 0.17);
        sfxNoise(ctx, t0, 0.07, 0.14, 'highpass', 2600, 1600);
      } else if (name === 'multikill') {
        sfxTone(ctx, t0, 0.09, 'square', 740, 1110, 0.12, 'lowpass', 2200, 2600);
      } else if (name === 'win') {
        sfxTone(ctx, t0, 0.3, 'sawtooth', 240, 980, 0.2, 'lowpass', 1200, 3200);
        sfxNoise(ctx, t0, 0.3, 0.16, 'highpass', 1200, 2600);
      } else if (name === 'lose') {
        sfxTone(ctx, t0, 0.4, 'sawtooth', 520, 110, 0.22, 'lowpass', 1400, 420);
        sfxNoise(ctx, t0, 0.3, 0.16, 'lowpass', 600, 180);
      } else if (name === 'respawn') {
        sfxNoise(ctx, t0, 0.24, 0.18, 'bandpass', 600, 1800, 1.0);
        sfxTone(ctx, t0, 0.2, 'sine', 300, 720, 0.16);
      } else if (name === 'footstep') {
        sfxNoise(ctx, t0, 0.05, 0.07, 'lowpass', 420, 220);
      }
    } catch (eGameSfx) {}
  }

  // --- Directional damage indicator & last-hit helpers ---
  function findBotBySourceLabel(label) {
    if (!label) return null;
    var up = String(label).toUpperCase();
    if (up === 'OWN RPG' || up === 'SELF' || up === 'UNIT' || up === 'SENTRY') return null;
    for (var fbi = 0; fbi < bots.length; fbi++) {
      if (bots[fbi].className && bots[fbi].className.toUpperCase() === up) {
        return bots[fbi];
      }
    }
    return null;
  }

  function computeDamageBearingDeg(srcX, srcZ) {
    // Camera forward in XZ is (-sin(yaw), -cos(yaw)); right is (cos(yaw), -sin(yaw)).
    // atan2(rightDot, fwdDot) gives 0 deg ahead (top), +90 right, +-180 behind (bottom), -90 left.
    var dx = srcX - playerPos.x;
    var dz = srcZ - playerPos.z;
    var fwdDot = dx * (-Math.sin(yaw)) + dz * (-Math.cos(yaw));
    var rightDot = dx * Math.cos(yaw) + dz * (-Math.sin(yaw));
    return Math.atan2(rightDot, fwdDot) * 180 / Math.PI;
  }

  function bearingToDirLabel(deg) {
    var d = ((deg % 360) + 360) % 360;
    if (d < 22.5 || d >= 337.5) return 'AHEAD';
    if (d < 67.5) return 'FRONT-RIGHT';
    if (d < 112.5) return 'RIGHT';
    if (d < 157.5) return 'REAR-RIGHT';
    if (d < 202.5) return 'BEHIND';
    if (d < 247.5) return 'REAR-LEFT';
    if (d < 292.5) return 'LEFT';
    return 'FRONT-LEFT';
  }

  function updateDamageDirectionVisual(deg, opacity) {
    if (!damageDirectionEl) return;
    var trStr = 'translate(-50%, -50%) rotate(' + deg.toFixed(1) + 'deg)';
    if (trStr !== lastDamageDirTransform) {
      damageDirectionEl.style.transform = trStr;
      lastDamageDirTransform = trStr;
    }
    var opStr = opacity.toFixed(2);
    if (opStr !== lastDamageDirOpacity) {
      damageDirectionEl.style.opacity = opStr;
      lastDamageDirOpacity = opStr;
    }
  }

  function clearDamageIndicators() {
    damageDirTimer = 0;
    lastHitBadgeTimer = 0;
    if (damageDirectionEl && lastDamageDirOpacity !== '0.00') {
      damageDirectionEl.style.opacity = '0.00';
      lastDamageDirOpacity = '0.00';
    }
    if (lastHitBadgeEl && lastHitBadgeOpacity !== '0.00') {
      lastHitBadgeEl.style.opacity = '0.00';
      lastHitBadgeOpacity = '0.00';
    }
  }

  // --- Hold-Tab Scoreboard / Match Status ---
  function showScoreboard() {
    if (!scoreboardEl) return;
    scoreboardOpen = true;
    scoreboardTick = 0;
    if (scoreboardEl.classList) scoreboardEl.classList.add('show');
    try { scoreboardEl.setAttribute('aria-hidden', 'false'); } catch (eSbAria1) {}
    updateScoreboard();
  }

  function hideScoreboard() {
    if (!scoreboardOpen && !(scoreboardEl && scoreboardEl.classList && scoreboardEl.classList.contains('show'))) return;
    scoreboardOpen = false;
    if (scoreboardEl) {
      if (scoreboardEl.classList) scoreboardEl.classList.remove('show');
      try { scoreboardEl.setAttribute('aria-hidden', 'true'); } catch (eSbAria2) {}
    }
  }

  function updateScoreboard() {
    if (!scoreboardEl) return;
    setText(sbAudioStateEl, 'SFX: ' + (sfxEnabled ? 'ON' : 'MUTED') + ' · M mute');
    if (gameMode === 'run' || gameMode === 'pursuit') {
      if (sbArenaSectionEl) sbArenaSectionEl.style.display = 'none';
      if (sbRunSectionEl) sbRunSectionEl.style.display = '';
      var isPursuitSb = (gameMode === 'pursuit');
      var course = currentCourse();
      var rec = v3Data.courses[currentCourseIdx];
      var sbElapsed = isPursuitSb ? pursuitTime : (runTime + runPenalty);
      var sbRoute = isPursuitSb ? pursuitRoute() : null;
      var sbSectDone = 0;
      if (isPursuitSb && sbRoute) {
        for (var sbSi = 0; sbSi < sbRoute.sectors.length; sbSi++) if (pursuitSectorsDone[sbSi]) sbSectDone++;
      }
      setText(sbModeEl, isPursuitSb ? ('PURSUIT · ' + sbRoute.name + (practiceMode ? ' · PRACTICE' : '')) : (practiceMode ? 'GAUNTLET RUN · PRACTICE (UNTIMED)' : 'GAUNTLET RUN · TIME TRIAL'));
      setText(sbSubEl, isPursuitSb ? (sbRoute.shortTag + ' · Hold Tab') : ('Course ' + (STAGE_ORDER.indexOf(currentCourseIdx) + 1) + '/' + STAGE_ORDER.length + ' · Hold Tab'));
      setText(sbTimeEl, practiceMode ? 'PRACTICE' : fmtTime(sbElapsed));
      setText(sbRunCourseEl, course ? (isPursuitSb ? sbRoute.name : course.name) : '—');
      setText(sbRunTimeEl, practiceMode ? 'UNTIMED' : fmtTime(sbElapsed));
      var ringTxt = '—';
      if (isPursuitSb) {
        ringTxt = 'SECTORS ' + sbSectDone + '/' + sbRoute.sectors.length + ' · ' + (pursuitFinished ? 'ESCAPED' : 'EXIT');
      } else if (course && course.rings) {
        ringTxt = runFinished ? 'FINISH' : ('RING ' + (currentCP + 1) + '/' + course.rings.length + ' · ' + course.rings[currentCP].label);
      }
      setText(sbRunRingEl, ringTxt);
      setText(sbRunCoresEl, isPursuitSb ? (pursuitDronesDown + '/5') : (runCoresDown + '/' + (course && course.cores ? course.cores.length : 3)));
      setText(sbRunSentryEl, isPursuitSb ? '—' : ((course && course.sentry) ? (course.sentryDown ? 'DOWN' : 'ACTIVE') : '—'));
      var sbBestNow = isPursuitSb ? loadPursuitBest(sbRoute) : (rec ? rec.best : null);
      setText(sbRunBestEl, isPursuitSb ? ((typeof sbBestNow === 'number') ? fmtTime(sbBestNow) : '--:--') : ((rec && typeof rec.best === 'number') ? (fmtTime(rec.best) + (rec.grade ? ' (' + rec.grade + ')' : '')) : '--:--'));
      return;
    }

    if (sbArenaSectionEl) sbArenaSectionEl.style.display = '';
    if (sbRunSectionEl) sbRunSectionEl.style.display = 'none';
    var diffLabel = (difficultyPref || 'normal').toUpperCase();
    if (tutorialActive) {
      setText(sbModeEl, 'TRAINING · STEP ' + (tutorialStepIdx + 1) + '/9 · ' + diffLabel);
      setText(sbSubEl, 'Training mission — scrap paused until complete');
    } else if (matchWon) {
      setText(sbModeEl, 'ARENA FREEPLAY · ' + diffLabel);
      setText(sbSubEl, 'Target ' + matchProfile.target + ' reached · Hold Tab');
    } else {
      setText(sbModeEl, 'SCRAP RACE · ' + diffLabel);
      setText(sbSubEl, 'First to ' + matchProfile.target + ' scrap · Hold Tab');
    }
    setText(sbTimeEl, fmtTime(Math.max(0, simNow - matchStartSimNow)));
    setText(sbYouScrapEl, playerScrap + ' / ' + matchProfile.target);
    setText(sbUnitsScrapEl, unitsScrap + ' / ' + matchProfile.target);
    if (sbYouSideEl && sbYouSideEl.classList) {
      sbYouSideEl.classList.toggle('leading', !tutorialActive && playerScrap > unitsScrap);
    }
    if (sbUnitsSideEl && sbUnitsSideEl.classList) {
      sbUnitsSideEl.classList.toggle('leading', !tutorialActive && unitsScrap > playerScrap);
    }
    setText(sbKillsEl, String(matchKills));
    setText(sbDeathsEl, String(matchDeaths));
    setText(sbScoreEl, score + ' / ' + arenaBestScore);
    setText(sbHullEl, Math.max(0, Math.ceil(playerHealth)) + '%');
    setText(sbChargeEl, Math.max(0, Math.round(playerBattery)) + '%');
    var wNow = WEAPONS[currentWeapon];
    setText(sbWeaponEl, (wNow ? wNow.name : 'Pistol') + ' (' + (reloadTimer > 0 ? 'Reload' : weaponAmmo) + ')');

    if (sbBotRowsEl) {
      sbBotOrder.length = 0;
      for (var sbiAll = 0; sbiAll < bots.length; sbiAll++) sbBotOrder.push(sbiAll);
      sbBotOrder.sort(function (ia, ib) {
        var ba = bots[ia];
        var bb = bots[ib];
        if (!ba || !bb) return ia - ib;
        var sy = (bb.scrappedYou || 0) - (ba.scrappedYou || 0);
        if (sy !== 0) return sy;
        var dn = (bb.downs || 0) - (ba.downs || 0);
        if (dn !== 0) return dn;
        return ba.id - bb.id;
      });
      var rowsHtml = '';
      for (var sbi3 = 0; sbi3 < sbBotOrder.length; sbi3++) {
        var sBot = bots[sbBotOrder[sbi3]];
        if (!sBot) continue;
        var hullPct = sBot.maxHp > 0 ? Math.max(0, Math.round(100 * sBot.hp / sBot.maxHp)) : 0;
        var rowCls = 'sb-bot-row';
        var statusTxt;
        var distTxt;
        if (!sBot.alive) {
          rowCls += ' sb-down';
          statusTxt = 'DOWN ' + Math.max(0, sBot.ragdollTimer).toFixed(1) + 's';
          distTxt = '—';
        } else {
          if (hullPct < 35) rowCls += ' sb-low-hull';
          statusTxt = hullPct + '%';
          distTxt = Math.round(sBot.pos.distanceTo(playerPos)) + 'm';
        }
        var clsSlug = sBot.className ? sBot.className.toLowerCase() : 'unit';
        rowsHtml += '<div class="' + rowCls + '">' +
          '<span class="sb-unit-name sb-unit-' + clsSlug + '"><span class="sb-unit-dot" style="background:' + (sBot.classCss || '#ffffff') + '"></span>' + (sBot.className || 'Unit') + '</span>' +
          '<span class="sb-status">' + statusTxt + '</span>' +
          '<span>' + distTxt + '</span>' +
          '<span>' + (sBot.downs || 0) + '</span>' +
          '<span>' + (sBot.scrappedYou || 0) + '</span>' +
          '</div>';
      }
      if (sbBotRowsEl._lastHtml !== rowsHtml) {
        sbBotRowsEl.innerHTML = rowsHtml;
        sbBotRowsEl._lastHtml = rowsHtml;
      }
    }

    if (lastHitSource) {
      var agoS = Math.max(0, Math.round(simNow - lastHitAtSim));
      setText(sbLastHitEl, 'Last hit: ' + lastHitSource + ' · ' + lastHitDirLabel + ' (' + agoS + 's ago)');
    } else {
      setText(sbLastHitEl, 'Last hit: —');
    }
  }

  function respawnPlayer() {
    playerDead = false;
    deathTimer = 0;
    deathAnimT = 0;
    hideDeathScreen();
    playGameSfx('respawn');
    multikillCount = 0;
    multikillUntil = 0;
    resetStreakRewards();
    dashUntil = -9999;
    dashReadyAt = -9999;
    playerHealth = 100;
    playerBattery = 100;
    vignetteAmt = 0;
    damageDirTimer = 0;
    spikeTickCd = 0;
    if (damageDirectionEl) {
      damageDirectionEl.style.opacity = '0.00';
      lastDamageDirOpacity = '0.00';
    }
    if (gameMode === 'run' && pendingRunRespawn) {
      playerPos.copy(runRespawnPoint());
      var courseNow = currentCourse();
      var nextRing = courseNow.rings[currentCP];
      if (nextRing) {
        var rdx = nextRing.pos.x - playerPos.x;
        var rdz = nextRing.pos.z - playerPos.z;
        var rdy = nextRing.pos.y - playerPos.y;
        var rlen = Math.sqrt(rdx * rdx + rdz * rdz) || 1;
        yaw = Math.atan2(-rdx, -rdz);
        pitch = Math.max(-0.4, Math.min(0.9, Math.atan2(rdy, rlen)));
        velocity.set(rdx / rlen * 6, 3.5, rdz / rlen * 6);
      } else {
        velocity.set(0, 0, 0);
      }
    } else {
      playerPos.set(0, PLAYER_HALF_H + 0.05, spawnZ);
      yaw = 0;
      pitch = 0;
      velocity.set(0, 0, 0);
    }
    pendingRunRespawn = false;
    camera.rotation.z = 0;
    resetPlayerBodyParts();
    spawnAtSim = simNow;
    shotsSinceRespawn = 0;
    burstSuppressUntil = simNow + 1.5;
    playerHasActed = false;
    if (gameMode === 'arena') showToast('REDEPLOYED — hull restored, move off spawn');
    updateHUD();
    updateMatchHUD();
  }

  function updateDeath(dt) {
    if (!playerDead) return;
    deathAnimT += dt;
    deathTimer -= dt;
    updatePlayerBodyDeathPhysics(dt);
    var cool = (gameMode === 'run' && pendingRunRespawn) ? RUN_DEATH_COOLDOWN : ARENA_DEATH_COOLDOWN;
    if (deathSubEl) setText(deathSubEl, 'REDEPLOYING IN ' + Math.max(0, Math.ceil(deathTimer)));
    if (deathFillEl) deathFillEl.style.width = Math.max(0, Math.min(100, deathTimer / cool * 100)) + '%';
    if (deathTimer <= 0) respawnPlayer();
  }

  function damagePlayer(dmg, sourceLabel, sourcePos) {
    if (playerDead) return;
    // IDDQD cheat: temporary invulnerability
    if (simNow < cheatInvulnUntil) return;
    // AEGIS overdrive overshield absorbs damage before hull (not void falls)
    if (playerOvershield > 0 && sourceLabel !== 'VOID') {
      var absorbedShield = Math.min(playerOvershield, dmg);
      playerOvershield = Math.max(0, playerOvershield - absorbedShield);
      dmg -= absorbedShield;
      playGameSfx('shieldHit');
      updateHUD();
      if (dmg <= 0) {
        addTrauma(0.18);
        return;
      }
    }
    addTrauma(0.3);
    playDamageSfx(dmg);
    // Compute attacker bearing BEFORE any death respawn resets playerPos/yaw
    var posObj = null;
    if (sourcePos && typeof sourcePos.x === 'number' && typeof sourcePos.z === 'number') {
      posObj = sourcePos;
    } else {
      var fallbackBot = findBotBySourceLabel(sourceLabel);
      if (fallbackBot) posObj = fallbackBot.pos;
    }
    if (posObj) {
      var ddDx = posObj.x - playerPos.x;
      var ddDz = posObj.z - playerPos.z;
      if (ddDx * ddDx + ddDz * ddDz >= 0.04) {
        damageDirHasWorld = true;
        damageDirPosX = posObj.x;
        damageDirPosZ = posObj.z;
        damageDirDeg = computeDamageBearingDeg(posObj.x, posObj.z);
      } else {
        damageDirHasWorld = false;
        damageDirDeg = 180;
      }
    } else {
      damageDirHasWorld = false;
      damageDirDeg = 180;
    }
    damageDirTimer = DAMAGE_DIR_DURATION;
    updateDamageDirectionVisual(damageDirDeg, 1);

    lastHitSource = (sourceLabel || 'UNIT').toUpperCase();
    lastHitDirLabel = (lastHitSource === 'OWN RPG' && !damageDirHasWorld) ? 'SELF' : bearingToDirLabel(damageDirDeg);
    lastHitAtSim = simNow;
    playerHealth -= dmg;
    lastDamageAt = simNow;
    vignetteAmt = Math.min(0.85, vignetteAmt + Math.min(0.45, dmg * 0.02 + 0.12));
    if (playerHealth <= 0) {
      var killerBot = findBotBySourceLabel(sourceLabel);
      if (killerBot) killerBot.scrappedYou = (killerBot.scrappedYou || 0) + 1;
      playerHealth = 0;
      deathCause = (sourceLabel || 'UNIT').toUpperCase();
      playerDead = true;
      resetStreakRewards();
      pendingRunRespawn = false;
      deathTimer = ARENA_DEATH_COOLDOWN;
      deathAnimT = 0;
      releaseAllHooks();
      velocity.set(0, 0, 0);
      clearKeys();
      addTrauma(0.6);
      vignetteAmt = 0.85;
      spawnExplosion(playerPos, 0xff6644, 2.0);
      spawnExplosion(playerPos, 0xffcc66, 1.2);
      triggerPlayerBodyDeath();
      matchDeaths += 1;
      if (gameMode === 'arena' && !tutorialActive) unitsScrap += matchProfile.down;
      for (var rbi2 = 0; rbi2 < bots.length; rbi2++) {
        bots[rbi2].burstLeft = 0;
        bots[rbi2].burstPause = 1.2 + Math.random() * 0.8;
      }
      for (var rbi = 0; rbi < bots.length; rbi++) {
        if (bots[rbi].className === 'Sniper') {
          bots[rbi].sniperCooldown = Math.max(bots[rbi].sniperCooldown, 2.5);
        }
      }
      showDeathScreen('UNIT DOWNED', 'DOWNED BY ' + deathCause + ' — REDEPLOYING IN ' + Math.ceil(deathTimer));
      showToast('DOWNED BY ' + deathCause + ' — REDEPLOY IN ' + Math.ceil(deathTimer) + 's', { death: true });
      updateMatchHUD();
      checkScrapWin();
    }
    updateHUD();
  }

  // Weapons config
  var WEAPONS = window.SCRAPLINE_WEAPONS || {};
  if (!WEAPONS.pistol) {
    console.error('Weapon data missing — check weapons.json');
  }

  var WEAPON_ORDER = ['pistol', 'pulse', 'shotgun', 'railgun', 'rpg', 'arc', 'golden_pistol', 'party_popper'];
  // Temporary superweapons dropped by the boss (never cycled by Q/digits; the
  // pickup equips them and they expire on timer or ammo depletion).
  var SUPER_WEAPON_IDS = ['super_minigun', 'super_rail'];
  var NORMAL_DROP_IDS = ['shotgun', 'railgun', 'rpg', 'arc', 'pulse'];
  var BOSS_DROP_TTL = 25;
  var ownedWeapons = { pistol: true };
  var ammoStore = { pistol: 12, pulse: 30, shotgun: 8, railgun: 5, rpg: 4, arc: 6 };
  var superWeapon = null;
  var superExpireAt = 0;
  var superHudLastSec = -1;

  var currentWeapon = 'pistol';
  var prevWeapon = 'pistol';
  var weaponAmmo = 12;
  var fireCooldown = 0;
  var reloadTimer = 0;
  var pistolReloadLeft = 0;
  var playerChoke = false;

  // ---- Module 20: secret (easter-egg) weapons, cheat codes, killstreak rewards ----
  var SECRET_WEAPON_IDS = ['golden_pistol', 'party_popper'];
  var EGG_PICKUPS = [];          // active variant: [{type, x, y, z, baseY, mesh, collected}]
  var cheatInvulnUntil = 0;
  var matchCheated = false;
  var cheatBuffer = '';
  var cheatBufferAt = -9999;
  var matchCheatFlags = { golden: false, party: false, invuln: false, arsenal: false, goldenage: false };
  var lifeKillStreak = 0;
  var aegisUntil = 0;
  var playerOvershield = 0;
  var AEGIS_DURATION = 12;
  var AEGIS_SHIELD = 60;
  var AEGIS_FIRE_RATE = 0.7;
  var WATCHDOG_DURATION = 18;
  var MORTAR_RADIUS = 5.5;
  var MORTAR_DAMAGE = 55;
  var STREAK_DRONE_AT = 3;
  var STREAK_MORTAR_AT = 5;
  var STREAK_AEGIS_AT = 7;
  var watchdogDrone = null;
  var MORTAR_SHELLS = [];
  var mortarRingPool = [];
  var watchdogTmpFrom = new THREE.Vector3();
  var watchdogTmpTo = new THREE.Vector3();
  var watchdogTmpDir = new THREE.Vector3();
  var lastStreakHudKey = '';

  for (var vmwi = 0; vmwi < WEAPON_ORDER.length; vmwi++) {
    var vwt = WEAPON_ORDER[vmwi];
    var vwm = buildWeaponModel(vwt, WEAPONS[vwt].color);
    vwm.scale.setScalar(0.3);
    vwm.rotation.y = Math.PI;
    vwm.position.set(0, 0, -0.04);
    vwm.visible = false;
    viewModelGroup.add(vwm);
    vmWeaponModels[vwt] = vwm;
  }
  for (var vmwsi = 0; vmwsi < SUPER_WEAPON_IDS.length; vmwsi++) {
    var vwst = SUPER_WEAPON_IDS[vmwsi];
    if (!WEAPONS[vwst]) continue;
    var vwsm = buildWeaponModel(vwst, WEAPONS[vwst].color);
    vwsm.scale.setScalar(0.3);
    vwsm.rotation.y = Math.PI;
    vwsm.position.set(0, 0, -0.04);
    vwsm.visible = false;
    viewModelGroup.add(vwsm);
    vmWeaponModels[vwst] = vwsm;
  }

  function equipWeapon(type) {
    var w = WEAPONS[type] || WEAPONS.pistol;
    if (!WEAPONS[type]) type = 'pistol';
    if (currentWeapon === 'pistol') pistolReloadLeft = reloadTimer;
    if (type !== currentWeapon) {
      ammoStore[currentWeapon] = weaponAmmo;
      // prevWeapon always tracks a normal weapon (Q-prev must never try to
      // re-equip an expired/active superweapon id).
      if (!(WEAPONS[currentWeapon] && WEAPONS[currentWeapon].super)) prevWeapon = currentWeapon;
      currentWeapon = type;
      reloadTimer = 0;
    }
    weaponAmmo = (ammoStore[type] !== undefined ? ammoStore[type] : w.maxAmmo);
    if (type === 'pistol') reloadTimer = pistolReloadLeft;
    for (var vwk in vmWeaponModels) {
      if (Object.prototype.hasOwnProperty.call(vmWeaponModels, vwk)) vmWeaponModels[vwk].visible = (vwk === type);
    }
    updateHUD();
  }

  // Shotgun alt-mode: tighten pellet spread at the cost of per-pellet damage.
  function toggleChoke() {
    if (currentWeapon !== 'shotgun') {
      setStatus('Choke toggle applies to the Shotgun only');
      return;
    }
    playerChoke = !playerChoke;
    setStatus(playerChoke ? 'Shotgun choke ON — tight spread, lower damage' : 'Shotgun choke OFF — standard spread');
    updateHUD();
  }

  function cycleWeapon(dir) {
    var idx = WEAPON_ORDER.indexOf(currentWeapon);
    if (idx < 0) idx = 0;
    for (var step = 1; step <= WEAPON_ORDER.length; step++) {
      var cand = WEAPON_ORDER[(idx + dir * step + WEAPON_ORDER.length * 2) % WEAPON_ORDER.length];
      if (!ownedWeapons[cand]) continue;
      var cw = WEAPONS[cand];
      if (gameMode !== 'run' && gameMode !== 'pursuit' && cw && !cw.infinite && !(ammoStore[cand] > 0)) continue;
      equipWeapon(cand);
      return;
    }
  }

  // ---- Temporary superweapons (boss drop reward) ----
  // Lifecycle: pickup equips the super for `duration` seconds with maxAmmo;
  // timer expiry or firing the last round clears ownership and — only if it is
  // still the active weapon — reverts to prevWeapon (if owned & non-empty) or
  // pistol, exactly once. resetGame/setupRun/setupPursuit clear the state.
  function equipSuperWeapon(type) {
    var w = WEAPONS[type];
    if (!w || !w.super) return false;
    if (superWeapon && superWeapon !== type) clearSuperWeaponState(false);
    superWeapon = type;
    superExpireAt = simNow + (w.duration || 12);
    superHudLastSec = -1;
    ownedWeapons[type] = true;
    ammoStore[type] = w.maxAmmo;
    equipWeapon(type);
    return true;
  }
  function clearSuperWeaponState(revertIfCurrent) {
    if (!superWeapon) return;
    var type = superWeapon;
    superWeapon = null;
    superExpireAt = 0;
    superHudLastSec = -1;
    ownedWeapons[type] = false;
    ammoStore[type] = 0;
    if (revertIfCurrent && currentWeapon === type) {
      var back = (prevWeapon && prevWeapon !== type && ownedWeapons[prevWeapon] &&
        WEAPONS[prevWeapon] && (WEAPONS[prevWeapon].infinite || ammoStore[prevWeapon] > 0)) ? prevWeapon : 'pistol';
      equipWeapon(back);
    }
  }
  function expireSuperIfNeeded() {
    if (!superWeapon) { superHudLastSec = -1; return; }
    var remain = superExpireAt - simNow;
    var sec = Math.max(0, Math.ceil(remain));
    if (sec !== superHudLastSec) {
      superHudLastSec = sec;
      updateHUD();
    }
    if (remain <= 0) {
      var nm = WEAPONS[superWeapon] ? WEAPONS[superWeapon].name : 'Superweapon';
      var wasCurrent = currentWeapon === superWeapon;
      clearSuperWeaponState(true);
      if (wasCurrent) setStatus(nm.toUpperCase() + ' OFFLINE');
    }
  }

  // Weapon Pickups
  var pickups = [];
  var PICKUP_DEFS = [
    { type: 'shotgun', x: -12, y: 5.1, z: 0, color: 0xb45309 },
    { type: 'railgun', x: 0, y: 7.2, z: 0, color: 0x22d3ee },
    { type: 'rpg', x: 12, y: 5.1, z: 0, color: 0xef4444 },
    { type: 'pulse', x: 0, y: 2.0, z: 11, color: 0xfacc15 },
    { type: 'arc', x: 0, y: 5.1, z: -13, color: 0x67e8f9 }
  ];

  // Weapon silhouette builder: a miniature of each gun pointing +Z. Shared by
  // the floor pickup icons and the first-person viewmodel (scaled/rotated there).
  function buildWeaponModel(type, colorHex) {
    var grp = new THREE.Group();
    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.55, roughness: 0.35 });
    var glowMat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.85, roughness: 0.3 });
    function pBox(w, h, d, x, y, z, mat, rotX) {
      var bm = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || bodyMat);
      bm.position.set(x, y, z);
      if (rotX) bm.rotation.x = rotX;
      bm.castShadow = true;
      grp.add(bm);
      return bm;
    }
    function pTube(r, len, x, y, z, mat) {
      var tm = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat || bodyMat);
      tm.rotation.x = Math.PI / 2;
      tm.position.set(x, y, z);
      tm.castShadow = true;
      grp.add(tm);
      return tm;
    }
    if (type === 'shotgun') {
      pBox(0.42, 0.4, 1.3, 0, 0, 0);
      pTube(0.14, 0.8, 0, 0.08, 0.85);
      pBox(0.3, 0.22, 0.45, 0, -0.28, 0.55, glowMat);
      pBox(0.36, 0.34, 0.4, 0, -0.02, -0.8);
    } else if (type === 'railgun') {
      pBox(0.3, 0.32, 1.4, 0, 0, 0);
      pBox(0.08, 0.08, 1.25, -0.17, 0, 0.45, glowMat);
      pBox(0.08, 0.08, 1.25, 0.17, 0, 0.45, glowMat);
      pBox(0.34, 0.34, 0.16, 0, 0, 1.05, glowMat);
      pBox(0.07, 0.4, 0.3, 0, -0.3, -0.2, null, 0.3);
    } else if (type === 'rpg') {
      pTube(0.23, 1.55, 0, 0, 0, glowMat);
      var rpgCone = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.25, 0.55, 12), bodyMat);
      rpgCone.rotation.x = -Math.PI / 2;
      rpgCone.position.set(0, 0, 1.0);
      rpgCone.castShadow = true;
      grp.add(rpgCone);
      pBox(0.12, 0.45, 0.16, 0, -0.35, 0.25, null, 0.25);
      pBox(0.12, 0.4, 0.16, 0, -0.32, -0.4, null, -0.2);
      pBox(0.08, 0.3, 0.08, 0, 0.35, -0.1);
    } else if (type === 'arc') {
      pBox(0.38, 0.42, 0.95, 0, 0, -0.1);
      var prongL = pBox(0.08, 0.08, 0.75, -0.2, 0, 0.7, glowMat);
      prongL.rotation.y = 0.13;
      var prongR = pBox(0.08, 0.08, 0.75, 0.2, 0, 0.7, glowMat);
      prongR.rotation.y = -0.13;
      var arcOrb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), glowMat);
      arcOrb.position.set(0, 0, 0.75);
      grp.add(arcOrb);
      pBox(0.44, 0.12, 0.2, 0, 0, 0.1, glowMat);
    } else if (type === 'super_minigun') {
      pBox(0.46, 0.44, 1.25, 0, 0, -0.05);
      pBox(0.5, 0.5, 0.18, 0, 0, -0.55, glowMat);
      var mgOff = [[0, 0.13], [0.12, -0.07], [-0.12, -0.07]];
      for (var mgi = 0; mgi < mgOff.length; mgi++) pTube(0.055, 0.95, mgOff[mgi][0], mgOff[mgi][1], 0.72, glowMat);
      pBox(0.56, 0.1, 0.16, 0, 0.3, 0.1);
      pBox(0.2, 0.4, 0.26, 0, -0.36, -0.35, null, 0.3);
    } else if (type === 'super_rail') {
      pBox(0.36, 0.4, 1.7, 0, 0, 0);
      pBox(0.1, 0.1, 1.5, -0.2, 0, 0.6, glowMat);
      pBox(0.1, 0.1, 1.5, 0.2, 0, 0.6, glowMat);
      pBox(0.42, 0.42, 0.22, 0, 0, 1.15, glowMat);
      pBox(0.26, 0.26, 0.7, 0, 0.34, 0.05, glowMat);
      pBox(0.1, 0.5, 0.32, 0, -0.36, -0.25, null, 0.3);
    } else if (type === 'pulse') {
      pBox(0.38, 0.36, 1.2, 0, 0, 0);
      pBox(0.46, 0.44, 0.14, 0, 0, -0.25, glowMat);
      pBox(0.46, 0.44, 0.14, 0, 0, 0.12, glowMat);
      pBox(0.46, 0.44, 0.14, 0, 0, 0.49, glowMat);
      pTube(0.07, 0.5, 0, 0, 0.8);
      pBox(0.24, 0.5, 0.28, 0, -0.35, -0.3, null, 0.35);
    } else if (type === 'golden_pistol') {
      pBox(0.4, 0.34, 1.05, 0, 0, 0, glowMat);
      pBox(0.14, 0.14, 0.7, 0, 0.1, 0.75, glowMat);
      pBox(0.5, 0.08, 0.16, 0, 0.22, 0.1, glowMat);
      pBox(0.3, 0.55, 0.3, 0, -0.35, -0.25, null, 0.35);
      pBox(0.1, 0.22, 0.12, 0, -0.55, -0.12, null, 0.35);
    } else if (type === 'party_popper') {
      pBox(0.5, 0.44, 1.0, 0, 0, 0, glowMat);
      pTube(0.24, 0.75, 0, 0.05, 0.8, glowMat);
      pBox(0.36, 0.3, 0.36, 0, 0.32, 0.2, null);
      pBox(0.18, 0.12, 0.5, 0, -0.38, -0.28, null, 0.3);
    } else {
      pBox(0.34, 0.3, 0.9, 0, 0, 0);
      pBox(0.16, 0.16, 0.5, 0, 0.02, 0.6, glowMat);
      pBox(0.26, 0.55, 0.3, 0, -0.35, -0.25, null, 0.35);
    }
    return grp;
  }

  // Floor weapon icons: the gun silhouette on a holo ring with a light beacon,
  // so pickups read as actual weapons from across the pit.
  // Merge a group's direct mesh children into one mesh per material signature.
  // Used by floor pickup icons so each gun+ring renders in ~3 draws instead of ~8.
  function mergeChildMeshes(grp) {
    var kids = grp.children.slice();
    var buckets = [];
    for (var i = 0; i < kids.length; i++) {
      var m = kids[i];
      if (!m.isMesh) continue;
      var mat = m.material;
      var key = mat.type + '|' + (mat.color ? mat.color.getHex() : '') + '|' +
        (mat.emissive ? mat.emissive.getHex() : '') + '|' + (mat.emissiveIntensity || 0) + '|' +
        (mat.metalness || 0) + '|' + (mat.roughness || 0) + '|' + (mat.transparent ? 1 : 0) + '|' +
        mat.opacity + '|' + (mat.depthWrite ? 1 : 0) + '|' + mat.blending;
      var bucket = null;
      for (var b = 0; b < buckets.length; b++) if (buckets[b].key === key) { bucket = buckets[b]; break; }
      if (!bucket) { bucket = { key: key, mat: mat, entries: [], meshes: [] }; buckets.push(bucket); }
      bucket.entries.push({
        geom: m.geometry, x: m.position.x, y: m.position.y, z: m.position.z,
        rx: m.rotation.x, ry: m.rotation.y, rz: m.rotation.z,
        sx: m.scale.x, sy: m.scale.y, sz: m.scale.z
      });
      bucket.meshes.push(m);
    }
    for (var bi = 0; bi < buckets.length; bi++) {
      var bk = buckets[bi];
      for (var mi = 0; mi < bk.meshes.length; mi++) {
        var om = bk.meshes[mi];
        grp.remove(om);
        if (om.geometry && om.geometry.dispose) om.geometry.dispose();
      }
      var merged = new THREE.Mesh(mergePartGeoms(bk.entries), bk.mat);
      merged.castShadow = bk.meshes[0].castShadow;
      grp.add(merged);
    }
  }

  function buildPickupIcon(type, colorHex) {
    var grp = buildWeaponModel(type, colorHex);
    var glowMat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.85, roughness: 0.3 });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 8, 28), glowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.62;
    grp.add(ring);
    var beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 3.2, 8),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    beacon.position.y = 1.5;
    grp.add(beacon);
    mergeChildMeshes(grp);
    return grp;
  }

  for (var pki = 0; pki < PICKUP_DEFS.length; pki++) {
    var pd = PICKUP_DEFS[pki];
    var pMesh = buildPickupIcon(pd.type, pd.color);
    pMesh.position.set(pd.x, pd.y, pd.z);
    scene.add(pMesh);
    pickups.push({
      type: pd.type,
      baseY: pd.y,
      pos: new THREE.Vector3(pd.x, pd.y, pd.z),
      mesh: pMesh,
      respawnTimer: 0
    });
  }

  // Dual Grappling Hooks
  var hookBeadGeom = new THREE.SphereGeometry(0.09, 6, 5);
  var hookBeadCount = 3;
  function createHookVisual(colorHex) {
    var ropeGeom = new THREE.CylinderGeometry(0.032, 0.032, 1, 6);
    var ropeMat = new THREE.MeshBasicMaterial({ color: colorHex });
    var ropeMesh = new THREE.Mesh(ropeGeom, ropeMat);
    ropeMesh.visible = false;
    scene.add(ropeMesh);

    var tipMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 10, 8),
      new THREE.MeshBasicMaterial({ color: colorHex })
    );
    tipMesh.visible = false;
    scene.add(tipMesh);

    // Energy beads that stream palm -> anchor along an attached rope.
    var beads = [];
    for (var hbi = 0; hbi < hookBeadCount; hbi++) {
      var bead = new THREE.Mesh(hookBeadGeom, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }));
      bead.visible = false;
      scene.add(bead);
      beads.push(bead);
    }

    return {
      active: false,
      attachAt: 0,
      colorHex: colorHex,
      anchor: new THREE.Vector3(),
      attachedBot: null,
      attachedDrone: null,
      localOffset: new THREE.Vector3(),
      anchorMesh: null,
      anchorLocal: new THREE.Vector3(),
      restLength: 10,
      ropeMesh: ropeMesh,
      tipMesh: tipMesh,
      beads: beads
    };
  }

  var hooks = [
    createHookVisual(0x00f0ff), // 0: Left Hook (Cyan)
    createHookVisual(0xff7b00)  // 1: Right Hook (Orange)
  ];

  function releaseHook(index) {
    var h = hooks[index];
    if (!h) return;
    h.active = false;
    h.attachAt = 0;
    h.attachedBot = null;
    h.attachedDrone = null;
    h.anchorMesh = null;
    h.ropeMesh.visible = false;
    h.ropeMesh.scale.x = 1; h.ropeMesh.scale.z = 1;
    h.tipMesh.visible = false;
    h.tipMesh.scale.set(1, 1, 1);
    for (var hbr = 0; hbr < h.beads.length; hbr++) h.beads[hbr].visible = false;
  }

  function releaseAllHooks() {
    releaseHook(0);
    releaseHook(1);
  }

  // Projectiles, Enemy Bolts, and Visual Effects — pooled (no per-shot allocation)
  var rockets = [];
  var enemyBolts = [];
  var fxList = [];

  var boltGeom = new THREE.SphereGeometry(0.16, 8, 6);
  var rocketGeom = new THREE.SphereGeometry(0.22, 10, 8);
  var unitCylGeom = new THREE.CylinderGeometry(1, 1, 1, 6);
  var explosionGeom = new THREE.SphereGeometry(1, 14, 10);
  var boltPool = { free: [], made: 0 };
  var rocketPool = { free: [], made: 0 };
  var tracerPool = { free: [], made: 0 };
  var explosionPool = { free: [], made: 0 };
  // Module 22 pooled impact FX: low-poly sparks + flat shockwave rings.
  var sparkGeom = new THREE.BoxGeometry(0.07, 0.07, 0.07);
  var shockRingGeom = new THREE.TorusGeometry(1, 0.045, 5, 28);
  var sparkPool = { free: [], made: 0 };
  var ringPool = { free: [], made: 0 };

  function poolAcquire(pool, factory) {
    if (pool.free.length) {
      var reused = pool.free.pop();
      reused.visible = true;
      return reused;
    }
    if (pool.made >= 32) return null;
    pool.made += 1;
    var mesh = factory();
    mesh.visible = true;
    scene.add(mesh);
    return mesh;
  }

  function poolRelease(pool, mesh) {
    if (!mesh) return;
    mesh.visible = false;
    pool.free.push(mesh);
  }

  function tracerFactory() {
    return new THREE.Mesh(unitCylGeom, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9, depthWrite: false }));
  }
  function explosionFactory() {
    return new THREE.Mesh(explosionGeom, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.75, depthWrite: false }));
  }
  function sparkFactory() {
    return new THREE.Mesh(sparkGeom, new THREE.MeshBasicMaterial({ transparent: true, opacity: 1, depthWrite: false }));
  }
  function shockRingFactory() {
    var m = new THREE.Mesh(shockRingGeom, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = Math.PI / 2;
    return m;
  }
  function boltFactory() {
    return new THREE.Mesh(boltGeom, new THREE.MeshBasicMaterial({ color: 0xffffff }));
  }
  function rocketFactory() {
    return new THREE.Mesh(rocketGeom, new THREE.MeshBasicMaterial({ color: 0xff4444 }));
  }
  var boltRecordPool = [];
  function acquireBoltRecord() {
    if (boltRecordPool.length) return boltRecordPool.pop();
    return { mesh: null, pos: new THREE.Vector3(), prevPos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, damage: 0, sourceClass: '', sourceBot: null, sentryRef: null, originX: undefined, originZ: undefined };
  }
  function releaseBoltRecord(rec) {
    if (!rec) return;
    rec.mesh = null;
    rec.sourceBot = null;
    rec.sentryRef = null;
    rec.originX = undefined;
    rec.originZ = undefined;
    boltRecordPool.push(rec);
  }

  function releaseFxEntry(fx) {
    if (fx.kind === 'tracer') poolRelease(tracerPool, fx.mesh);
    else if (fx.kind === 'spark') poolRelease(sparkPool, fx.mesh);
    else if (fx.kind === 'ring') poolRelease(ringPool, fx.mesh);
    else poolRelease(explosionPool, fx.mesh);
  }

  function resetPools() {
    var i;
    for (i = 0; i < rockets.length; i++) poolRelease(rocketPool, rockets[i].mesh);
    rockets.length = 0;
    for (i = 0; i < enemyBolts.length; i++) { poolRelease(boltPool, enemyBolts[i].mesh); releaseBoltRecord(enemyBolts[i]); }
    enemyBolts.length = 0;
    for (i = 0; i < fxList.length; i++) releaseFxEntry(fxList[i]);
    fxList.length = 0;
  }

  function spawnTracer(start, end, colorHex, radius, life) {
    if (start.distanceTo(end) < 0.05) return;
    var mesh = poolAcquire(tracerPool, tracerFactory);
    if (!mesh) return;
    mesh.material.color.setHex(colorHex);
    mesh.material.opacity = 0.9;
    setBeam(mesh, start, end, radius);
    fxList.push({ mesh: mesh, kind: 'tracer', life: life, maxLife: life, expand: false });
  }

  function spawnExplosion(pos, colorHex, maxRadius) {
    var mesh = poolAcquire(explosionPool, explosionFactory);
    if (!mesh) return;
    mesh.material.color.setHex(colorHex);
    mesh.material.opacity = 0.75;
    mesh.position.copy(pos);
    mesh.scale.set(1, 1, 1);
    fxList.push({ mesh: mesh, kind: 'explosion', life: 0.32, maxLife: 0.32, expand: true, maxRadius: maxRadius });
  }

  // Pooled sparks: small glowing cubes thrown outward with gravity + floor bounce.
  // Low tiers still get two sparks (cheap) so heavy impacts keep their punch.
  function spawnSparkBurst(pos, colorHex, count, power) {
    if (!animDetailOn() && count > 2) count = 2;
    for (var si = 0; si < count; si++) {
      var sm = poolAcquire(sparkPool, sparkFactory);
      if (!sm) return;
      sm.material.color.setHex(colorHex);
      sm.material.opacity = 1;
      var ss = 0.6 + Math.random() * 0.9;
      sm.position.copy(pos);
      sm.scale.set(ss, ss, ss);
      sm.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      var ang = Math.random() * 6.283185;
      var hs = power * (0.45 + Math.random());
      var slife = 0.26 + Math.random() * 0.22;
      fxList.push({
        mesh: sm, kind: 'spark', life: slife, maxLife: slife, expand: false,
        vx: Math.cos(ang) * hs, vy: power * (0.9 + Math.random() * 1.1), vz: Math.sin(ang) * hs
      });
      animFxCount += 1;
    }
  }

  // Pooled shockwave ring lying flat in XZ (ground bursts, pads, landings, deaths).
  function spawnShockRing(x, y, z, colorHex, maxRadius, life, opacity) {
    var rm = poolAcquire(ringPool, shockRingFactory);
    if (!rm) return;
    rm.material.color.setHex(colorHex);
    rm.material.opacity = opacity || 0.7;
    rm.position.set(x, y, z);
    rm.rotation.x = Math.PI / 2;
    var rs = 0.3;
    rm.scale.set(rs, rs, rs);
    var rlife = life || 0.35;
    fxList.push({
      mesh: rm, kind: 'ring', life: rlife, maxLife: rlife, expand: true,
      maxRadius: maxRadius || 2, baseOpacity: opacity || 0.7
    });
    animFxCount += 1;
  }

  // Position a unit-height cylinder beam between two world points (unit Y axis scaled to length)
  var beamUp = new THREE.Vector3(0, 1, 0);
  var beamDirTmp = new THREE.Vector3();
  function setBeam(mesh, start, end, radius) {
    var r = radius || 1;
    beamDirTmp.subVectors(end, start);
    var len = beamDirTmp.length();
    if (len < 0.05) return;
    mesh.position.copy(start).addScaledVector(beamDirTmp, 0.5);
    mesh.scale.set(r, len, r);
    mesh.quaternion.setFromUnitVectors(beamUp, beamDirTmp.divideScalar(len));
  }

  // --- Robot unit classes (spawn index -> class). No living creatures. ---
  var BOT_CLASSES = [
    { name: 'Juggernaut', hp: 180, speedMul: 0.62, range: 9, css: '#e2e8f0', color: 0xd7dde6, weapon: 'shotgun', boltSpeed: 20, boltDamage: 4, pellets: 3, burst: 1, burstInterval: 0.1, burstPause: 2.6, spread: 0.12, lead: 0.55, strafe: 2.6, scale: 1.3, grappleMin: 7, grappleMax: 12 },
    { name: 'Sniper', hp: 90, speedMul: 0.85, range: 23, css: '#a855f7', color: 0xa855f7, weapon: 'railgun', boltSpeed: 60, boltDamage: 18, burst: 1, burstInterval: 0.1, burstPause: 4.2, spread: 0, lead: 0.45, strafe: 3.2, scale: 1.0, grappleMin: 6, grappleMax: 11, postShotCd: 4.2, telegraph: 0.85 },
    { name: 'Assault', hp: 120, speedMul: 1.0, range: 12, css: '#facc15', color: 0xfacc15, weapon: 'pulse', boltSpeed: 23, boltDamage: 4, burst: 3, burstInterval: 0.15, burstPause: 1.7, spread: 0.05, lead: 0.60, strafe: 4.6, scale: 1.05, grappleMin: 5, grappleMax: 9 }
  ];

  // Boss unit: drops in every 30-60s in Arena Combat. ~3.6x Juggernaut hull,
  // heavier shotgun bursts. Downing it pays +40 scrap.
  var BOSS_CLASS = { name: 'Boss', hp: 420, speedMul: 0.58, range: 16, css: '#ff3355', color: 0xff3355, weapon: 'shotgun', boltSpeed: 26, boltDamage: 6, pellets: 4, burst: 3, burstInterval: 0.12, burstPause: 1.9, spread: 0.09, lead: 0.70, strafe: 2.2, scale: 1.85, grappleMin: 8, grappleMax: 14 };
  var BOSS_SCRAP = 40;

  var difficultyPref = 'normal';
  try {
    var rawDiffPref = window.localStorage ? window.localStorage.getItem('scraplineDifficulty.v1') : null;
    if (rawDiffPref === 'casual' || rawDiffPref === 'normal' || rawDiffPref === 'expert') difficultyPref = rawDiffPref;
  } catch (eDiffLoad) { /* default normal */ }

  var DIFFICULTY_SCALARS = {
    casual: { lead: 0.75, pause: 1.5, dmg: 0.75, boltSpeed: 0.88, spread: 1.4, sniperCd: 1.4, telegraph: 1.3, rangeAdd: 2, burstAssault: 2, burstJuggernaut: 2 },
    normal: { lead: 1, pause: 1, dmg: 1, boltSpeed: 1, spread: 1, sniperCd: 1, telegraph: 1, rangeAdd: 0, burstAssault: 0, burstJuggernaut: 0 },
    expert: { lead: 1.25, pause: 0.65, dmg: 1.25, boltSpeed: 1.13, spread: 0.6, sniperCd: 0.6, telegraph: 0.65, rangeAdd: -2, burstAssault: 5, burstJuggernaut: 4 }
  };

  function computeBotStats(baseCls, diff) {
    var s = DIFFICULTY_SCALARS[diff] || DIFFICULTY_SCALARS.normal;
    var out = {};
    for (var bk in baseCls) {
      if (Object.prototype.hasOwnProperty.call(baseCls, bk)) out[bk] = baseCls[bk];
    }
    out.lead = (baseCls.lead || 0.75) * s.lead;
    out.burstPause = baseCls.burstPause * s.pause;
    out.boltDamage = Math.max(1, Math.round(baseCls.boltDamage * s.dmg));
    out.boltSpeed = baseCls.boltSpeed * s.boltSpeed;
    out.spread = baseCls.spread * s.spread;
    out.range = Math.max(4, baseCls.range + s.rangeAdd);
    if (baseCls.name === 'Assault' && s.burstAssault) out.burst = s.burstAssault;
    if (baseCls.name === 'Juggernaut' && s.burstJuggernaut) out.burst = s.burstJuggernaut;
    if (baseCls.postShotCd) out.postShotCd = baseCls.postShotCd * s.sniperCd;
    if (baseCls.telegraph) out.telegraph = baseCls.telegraph * s.telegraph;
    return out;
  }

  if (difficultySelectEl) {
    difficultySelectEl.addEventListener('change', function () {
      var dv = difficultySelectEl.value;
      if (dv !== 'casual' && dv !== 'normal' && dv !== 'expert') dv = 'normal';
      difficultyPref = dv;
      try {
        if (window.localStorage) window.localStorage.setItem('scraplineDifficulty.v1', dv);
      } catch (eDiffSave) {}
      refreshProfileTexts();
      setStatus('Robot skill applies next match');
    });
  }

  // AI Enemy Robot Units (3-unit roster; Repairer heal code kept for future classes)
  var bots = [];
  var BOT_SPAWNS = [
    new THREE.Vector3(12, 1.5, -12),
    new THREE.Vector3(0, 7.5, 0),
    new THREE.Vector3(-14, 1.5, 8)
  ];

  var hullBgGeom = new THREE.PlaneGeometry(1.1, 0.14);
  var hullFgGeom = new THREE.PlaneGeometry(1.0, 0.14);
  hullFgGeom.translate(0.5, 0, 0);
  var hullBgMat = new THREE.MeshBasicMaterial({ color: 0x111827, depthTest: false, transparent: true, opacity: 0.75 });

  // ==== Boss identity: one colour + silhouette recipe per arena variant ====
  // Recipes reuse the same six ragdoll parts as regular bots (chassis, head,
  // armL, armR, treadL, treadR) and the cached botMat materials, so hit
  // detection, grapple targets and low-tier Lambert swaps stay unchanged.
  var BOSS_DEFAULT_VISUAL = {
    key: 'tyrant', name: 'SCRAP TYRANT', primary: '#ff3b4d', primaryHex: 0xff3b4d,
    accent: '#ffb020', accentHex: 0xffb020
  };
  function copyOpts(a, extra) {
    var o = {};
    var k;
    if (a) for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) o[k] = a[k];
    if (extra) for (k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) o[k] = extra[k];
    return o;
  }
  function bossModelRecipe(key) {
    if (key === 'tyrant') {
      // Classic Yard — crimson/amber horned brute: wide shoulders, thick barrel.
      return {
        chassis: [
          { geom: boxGeom(0.9, 0.8, 0.62), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.36, 0.32, 0.52), x: -0.63, y: 0.16, z: 0 },
          { geom: boxGeom(0.36, 0.32, 0.52), x: 0.63, y: 0.16, z: 0 },
          { geom: boxGeom(0.5, 0.36, 0.14), x: 0, y: 0.06, z: 0.36 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.34, 0.16, 0.06), x: 0, y: 0.12, z: 0.43 }
        ],
        headDark: [
          { geom: boxGeom(0.6, 0.54, 0.58), x: 0, y: 0, z: 0 },
          { geom: cylGeom(0.03, 0.03, 0.42, 6), x: 0.18, y: 0.46, z: -0.1 }
        ],
        headAccent: [
          { geom: boxGeom(0.5, 0.13, 0.07), x: 0, y: 0.05, z: 0.31 },
          { geom: sphereGeom(0.075, 8, 6), x: 0.18, y: 0.68, z: -0.1 },
          { geom: boxGeom(0.14, 0.72, 0.14), x: -0.38, y: 0.46, z: 0, rz: 0.55 },
          { geom: boxGeom(0.14, 0.72, 0.14), x: 0.38, y: 0.46, z: 0, rz: -0.55 }
        ],
        armL: { heavy: true },
        armR: { heavy: true, barrelR: 0.16, barrelLen: 0.72 },
        tread: { geom: boxGeom(0.4, 0.38, 1.02), glowGeom: boxGeom(0.32, 0.1, 0.74), glowY: -0.22, dx: 0.3, y: -0.72 }
      };
    }
    if (key === 'forge') {
      // Foundry Pit — molten orange/hot yellow: wide body, twin exhaust stacks,
      // oversized hammer arms.
      return {
        chassis: [
          { geom: boxGeom(1.0, 0.74, 0.66), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.34, 0.3, 0.5), x: -0.6, y: 0.12, z: 0 },
          { geom: boxGeom(0.34, 0.3, 0.5), x: 0.6, y: 0.12, z: 0 }
        ],
        chassisDark: [
          { geom: cylGeom(0.1, 0.13, 0.66, 8), x: -0.28, y: 0.56, z: -0.38 },
          { geom: cylGeom(0.1, 0.13, 0.66, 8), x: 0.28, y: 0.56, z: -0.38 }
        ],
        chassisAccent: [
          { geom: cylGeom(0.115, 0.115, 0.1, 8), x: -0.28, y: 0.92, z: -0.38 },
          { geom: cylGeom(0.115, 0.115, 0.1, 8), x: 0.28, y: 0.92, z: -0.38 },
          { geom: boxGeom(0.46, 0.18, 0.06), x: 0, y: 0.12, z: 0.34 }
        ],
        headDark: [
          { geom: boxGeom(0.46, 0.4, 0.46), x: 0, y: 0, z: 0.04 },
          { geom: boxGeom(0.56, 0.1, 0.5), x: 0, y: 0.24, z: 0.02 }
        ],
        headAccent: [
          { geom: boxGeom(0.36, 0.09, 0.07), x: 0, y: 0.02, z: 0.28 }
        ],
        armL: { heavy: true, hammer: true },
        armR: { heavy: true, hammer: true, barrelR: 0.16, barrelLen: 0.42 },
        tread: { geom: boxGeom(0.44, 0.4, 1.06), glowGeom: boxGeom(0.34, 0.1, 0.76), glowY: -0.22, dx: 0.32, y: -0.74 }
      };
    }
    if (key === 'warden') {
      // Spire Deck — cyan/ice: tall antenna + floating halo ring, thruster fins,
      // twin-prong cannon on a leaner frame.
      return {
        chassis: [
          { geom: boxGeom(0.78, 0.84, 0.56), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.1, 0.5, 0.36), x: -0.46, y: 0.02, z: -0.12, rz: -0.12 },
          { geom: boxGeom(0.1, 0.5, 0.36), x: 0.46, y: 0.02, z: -0.12, rz: 0.12 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.34, 0.16, 0.06), x: 0, y: 0.14, z: 0.31 },
          { geom: boxGeom(0.07, 0.4, 0.3), x: -0.42, y: 0.3, z: -0.34, rz: -0.16 },
          { geom: boxGeom(0.07, 0.4, 0.3), x: 0.42, y: 0.3, z: -0.34, rz: 0.16 }
        ],
        headDark: [
          { geom: boxGeom(0.46, 0.5, 0.5), x: 0, y: 0, z: 0 },
          { geom: cylGeom(0.03, 0.03, 1.0, 6), x: 0, y: 0.72, z: -0.06 },
          { geom: boxGeom(0.06, 0.3, 0.24), x: -0.26, y: 0.1, z: -0.04 },
          { geom: boxGeom(0.06, 0.3, 0.24), x: 0.26, y: 0.1, z: -0.04 }
        ],
        headAccent: [
          { geom: boxGeom(0.38, 0.1, 0.06), x: 0, y: 0.04, z: 0.28 },
          { geom: sphereGeom(0.07, 8, 6), x: 0, y: 1.25, z: -0.06 },
          { geom: new THREE.TorusGeometry(0.42, 0.04, 6, 20), x: 0, y: 0.52, z: -0.04, rx: Math.PI / 2 }
        ],
        armL: { heavy: false },
        armR: { heavy: false, barrelR: 0.075, barrelLen: 0.85, twin: true },
        tread: { geom: boxGeom(0.32, 0.3, 0.92), glowGeom: boxGeom(0.24, 0.08, 0.66), glowY: -0.18, dx: 0.28, y: -0.68 }
      };
    }
    if (key === 'colossus') {
      // Crater Ring — violet/acid green: huge spiked pauldrons, back armour slab,
      // heavy treads and a big cannon.
      return {
        chassis: [
          { geom: boxGeom(1.04, 0.84, 0.72), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.86, 0.74, 0.2), x: 0, y: 0.04, z: -0.44 },
          { geom: boxGeom(0.42, 0.36, 0.62), x: -0.7, y: 0.26, z: 0 },
          { geom: boxGeom(0.42, 0.36, 0.62), x: 0.7, y: 0.26, z: 0 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.5, 0.2, 0.06), x: 0, y: 0.12, z: 0.37 },
          { geom: boxGeom(0.12, 0.42, 0.12), x: -0.86, y: 0.57, z: 0, rz: 0.45 },
          { geom: boxGeom(0.12, 0.42, 0.12), x: 0.86, y: 0.57, z: 0, rz: -0.45 },
          { geom: boxGeom(0.44, 0.08, 0.06), x: 0, y: 0.26, z: -0.55 }
        ],
        headDark: [
          { geom: boxGeom(0.5, 0.44, 0.5), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.36, 0.12, 0.42), x: 0, y: 0.26, z: -0.02 }
        ],
        headAccent: [
          { geom: boxGeom(0.42, 0.11, 0.06), x: 0, y: 0.03, z: 0.26 },
          { geom: boxGeom(0.12, 0.36, 0.12), x: 0, y: 0.5, z: 0 }
        ],
        armL: { heavy: true },
        armR: { heavy: true, barrelR: 0.18, barrelLen: 0.78 },
        armSpread: 0.66,
        armY: 0.46,
        tread: { geom: boxGeom(0.48, 0.46, 1.12), glowGeom: boxGeom(0.38, 0.1, 0.8), glowY: -0.26, dx: 0.36, y: -0.78 }
      };
    }
    if (key === 'monarch') {
      // Shatter Deck — magenta/cyan: crystal shards on shoulders/back/head,
      // split wing fins, sleek frame.
      return {
        chassis: [
          { geom: boxGeom(0.84, 0.78, 0.56), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.08, 0.58, 0.42), x: -0.6, y: 0.28, z: -0.34, rz: 0.42 },
          { geom: boxGeom(0.08, 0.58, 0.42), x: 0.6, y: 0.28, z: -0.34, rz: -0.42 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.36, 0.16, 0.06), x: 0, y: 0.08, z: 0.31 },
          { geom: boxGeom(0.14, 0.56, 0.14), x: -0.52, y: 0.46, z: -0.02, rz: 0.42 },
          { geom: boxGeom(0.14, 0.56, 0.14), x: 0.52, y: 0.46, z: -0.02, rz: -0.42 },
          { geom: boxGeom(0.12, 0.4, 0.12), x: -0.34, y: 0.58, z: -0.12, rz: -0.3 },
          { geom: boxGeom(0.12, 0.4, 0.12), x: 0.34, y: 0.58, z: -0.12, rz: 0.3 },
          { geom: boxGeom(0.16, 0.66, 0.16), x: 0, y: 0.52, z: -0.38, rx: -0.35 }
        ],
        headDark: [
          { geom: boxGeom(0.48, 0.44, 0.48), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.06, 0.26, 0.2), x: -0.26, y: 0.08, z: -0.03 },
          { geom: boxGeom(0.06, 0.26, 0.2), x: 0.26, y: 0.08, z: -0.03 }
        ],
        headAccent: [
          { geom: boxGeom(0.4, 0.1, 0.06), x: 0, y: 0.02, z: 0.26 },
          { geom: boxGeom(0.1, 0.48, 0.1), x: 0, y: 0.46, z: 0 },
          { geom: boxGeom(0.09, 0.36, 0.09), x: -0.2, y: 0.4, z: 0, rz: 0.25 },
          { geom: boxGeom(0.09, 0.36, 0.09), x: 0.2, y: 0.4, z: 0, rz: -0.25 }
        ],
        armL: { heavy: false },
        armR: { heavy: false, barrelR: 0.085, barrelLen: 0.82 },
        tread: { geom: boxGeom(0.32, 0.3, 1.0), glowGeom: boxGeom(0.26, 0.09, 0.74), glowY: -0.18, dx: 0.28, y: -0.68 }
      };
    }
    return null;
  }

  // Regular unit recipes: one real-world robot archetype per class (distinct
  // silhouette, chest/weapon detail, class colour on accents). Same six ragdoll
  // parts as the legacy rig (chassis/head/armL/armR/treadL/treadR), so hitscan,
  // grapple lists, pooling, low-tier Lambert swap and resetBot stay unchanged.
  function regularBotRecipe(name) {
    if (name === 'Juggernaut') {
      // Tracked demolition UGV: wide low hull, roll cage, hazard stripes, amber beacon.
      function trackSide() {
        return [
          { geom: boxGeom(0.46, 0.56, 1.46), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.52, 0.12, 1.3), x: 0, y: 0.32, z: 0 },
          { geom: cylGeom(0.2, 0.2, 0.48, 10), x: 0, y: 0.02, z: 0.55, rz: Math.PI / 2 },
          { geom: cylGeom(0.22, 0.22, 0.48, 10), x: 0, y: 0.02, z: -0.55, rz: Math.PI / 2 },
          { geom: cylGeom(0.16, 0.16, 0.48, 8), x: 0, y: -0.1, z: 0.27, rz: Math.PI / 2 },
          { geom: cylGeom(0.16, 0.16, 0.48, 8), x: 0, y: -0.1, z: -0.27, rz: Math.PI / 2 }
        ];
      }
      return {
        armorColor: 0xd7dde6, accentColor: 0xf59e0b, cannonMerge: true,
        chassis: [
          { geom: boxGeom(1.02, 0.5, 0.98), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.9, 0.3, 0.34), x: 0, y: 0.18, z: 0.5, rx: 0.42 },
          { geom: boxGeom(0.14, 0.44, 0.88), x: -0.56, y: 0.08, z: 0 },
          { geom: boxGeom(0.14, 0.44, 0.88), x: 0.56, y: 0.08, z: 0 },
          { geom: boxGeom(0.82, 0.3, 0.18), x: 0, y: -0.02, z: -0.54 }
        ],
        chassisDark: [
          { geom: boxGeom(0.06, 0.64, 0.06), x: -0.4, y: 0.52, z: 0.32 },
          { geom: boxGeom(0.06, 0.64, 0.06), x: 0.4, y: 0.52, z: 0.32 },
          { geom: boxGeom(0.06, 0.64, 0.06), x: -0.4, y: 0.52, z: -0.32 },
          { geom: boxGeom(0.06, 0.64, 0.06), x: 0.4, y: 0.52, z: -0.32 },
          { geom: boxGeom(0.06, 0.06, 0.7), x: -0.4, y: 0.84, z: 0 },
          { geom: boxGeom(0.06, 0.06, 0.7), x: 0.4, y: 0.84, z: 0 },
          { geom: cylGeom(0.07, 0.07, 0.42, 8), x: 0.44, y: 0.46, z: -0.46 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.26, 0.1, 0.05), x: -0.28, y: 0.1, z: 0.66 },
          { geom: boxGeom(0.26, 0.1, 0.05), x: 0.28, y: 0.1, z: 0.66 },
          { geom: boxGeom(0.18, 0.3, 0.04), x: 0, y: 0.1, z: 0.68, rz: 0.5 }
        ],
        headY: 0.48, headZ: 0.2,
        headDark: [
          { geom: boxGeom(0.44, 0.26, 0.38), x: 0, y: 0, z: 0 },
          { geom: cylGeom(0.06, 0.06, 0.16, 8), x: 0, y: 0.2, z: -0.05 },
          { geom: cylGeom(0.09, 0.09, 0.2, 8), x: 0, y: 0, z: 0.26, rx: Math.PI / 2 }
        ],
        headAccent: [
          { geom: cylGeom(0.07, 0.07, 0.14, 8), x: 0, y: 0.32, z: -0.05 },
          { geom: boxGeom(0.22, 0.06, 0.04), x: 0, y: 0, z: 0.2 }
        ],
        armL: { heavy: true },
        armR: { heavy: true, barrelR: 0.16, barrelLen: 0.72 },
        armSpread: 0.64, armY: 0.46,
        tread: {
          posL: [-0.46, -0.48, 0], posR: [0.46, -0.48, 0],
          entriesL: trackSide(), entriesR: trackSide(),
          glowEntriesL: [{ geom: boxGeom(0.05, 0.14, 0.5), x: -0.25, y: 0.06, z: 0 }],
          glowEntriesR: [{ geom: boxGeom(0.05, 0.14, 0.5), x: 0.25, y: 0.06, z: 0 }]
        }
      };
    }
    if (name === 'Sniper') {
      // Quadruped recon walker: graphite body, four splayed legs, tall sensor
      // mast with violet optics, long single rail barrel.
      function legSide(sx) {
        var out = [];
        for (var lz = -1; lz <= 1; lz += 2) {
          var zp = lz * 0.34;
          out.push({ geom: boxGeom(0.16, 0.14, 0.18), x: sx * 0.04, y: 0.02, z: zp });
          out.push({ geom: boxGeom(0.1, 0.44, 0.1), x: sx * 0.12, y: -0.19, z: zp, rz: sx * 0.35 });
          out.push({ geom: boxGeom(0.07, 0.32, 0.07), x: sx * 0.22, y: -0.49, z: zp, rz: -sx * 0.1 });
          out.push({ geom: boxGeom(0.16, 0.08, 0.26), x: sx * 0.24, y: -0.64, z: zp + 0.04 });
        }
        return out;
      }
      return {
        armorColor: 0x3b4450, accentColor: 0xa855f7, cannonMerge: true,
        chassis: [
          { geom: boxGeom(0.62, 0.36, 0.86), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.5, 0.16, 0.58), x: 0, y: 0.2, z: 0.02 },
          { geom: boxGeom(0.32, 0.22, 0.28), x: 0, y: 0.12, z: -0.42 }
        ],
        chassisDark: [
          { geom: boxGeom(0.5, 0.1, 0.72), x: 0, y: -0.18, z: 0 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.3, 0.05, 0.04), x: 0, y: 0.04, z: 0.44 },
          { geom: boxGeom(0.04, 0.06, 0.2), x: -0.32, y: 0.06, z: 0 },
          { geom: boxGeom(0.04, 0.06, 0.2), x: 0.32, y: 0.06, z: 0 }
        ],
        headY: 0.2, headZ: 0.15,
        headDark: [
          { geom: cylGeom(0.06, 0.08, 0.86, 8), x: 0, y: 0.42, z: 0 },
          { geom: boxGeom(0.24, 0.2, 0.44), x: 0, y: 0.88, z: 0.12 },
          { geom: cylGeom(0.07, 0.07, 0.34, 8), x: 0, y: 0.88, z: 0.42, rx: Math.PI / 2 },
          { geom: cylGeom(0.015, 0.015, 0.5, 6), x: 0.12, y: 1.1, z: -0.12 },
          { geom: boxGeom(0.2, 0.18, 0.24), x: 0, y: 0.8, z: -0.28 }
        ],
        headAccent: [
          { geom: sphereGeom(0.07, 8, 6), x: 0, y: 0.88, z: 0.6 },
          { geom: boxGeom(0.2, 0.05, 0.04), x: 0, y: 0.96, z: 0.2 },
          { geom: sphereGeom(0.035, 6, 5), x: 0.12, y: 1.36, z: -0.12 }
        ],
        armL: { heavy: false },
        armR: { heavy: false, barrelR: 0.065, barrelLen: 1.18 },
        armSpread: 0.36, armY: 0.28,
        tread: {
          posL: [-0.26, -0.3, 0], posR: [0.26, -0.3, 0],
          entriesL: legSide(-1), entriesR: legSide(1)
        }
      };
    }
    if (name === 'Assault') {
      // Humanoid security patrol android: high-vis yellow torso + shoulder pads
      // over a dark frame, white-top helmet with a single visor slit, compact carbine.
      function shinSide() {
        return [
          { geom: boxGeom(0.2, 0.44, 0.24), x: 0, y: 0.04, z: 0 },
          { geom: boxGeom(0.22, 0.12, 0.1), x: 0, y: -0.1, z: 0.14 },
          { geom: boxGeom(0.16, 0.4, 0.18), x: 0, y: -0.28, z: 0 },
          { geom: boxGeom(0.22, 0.14, 0.44), x: 0, y: -0.55, z: 0.08 }
        ];
      }
      return {
        armorColor: 0xfacc15, accentColor: 0x7dd3fc, cannonMerge: true,
        chassis: [
          { geom: boxGeom(0.72, 0.62, 0.48), x: 0, y: 0.02, z: 0 },
          { geom: boxGeom(0.54, 0.32, 0.08), x: 0, y: 0.12, z: 0.27 },
          { geom: cylGeom(0.16, 0.16, 0.18, 10), x: -0.5, y: 0.3, z: 0, rz: Math.PI / 2 },
          { geom: cylGeom(0.16, 0.16, 0.18, 10), x: 0.5, y: 0.3, z: 0, rz: Math.PI / 2 },
          { geom: boxGeom(0.46, 0.2, 0.36), x: 0, y: -0.34, z: 0 },
          { geom: boxGeom(0.42, 0.4, 0.16), x: 0, y: 0.08, z: -0.28 }
        ],
        chassisDark: [
          { geom: boxGeom(0.4, 0.12, 0.34), x: 0, y: 0.38, z: 0 },
          { geom: boxGeom(0.52, 0.1, 0.4), x: 0, y: -0.24, z: 0 }
        ],
        chassisAccent: [
          { geom: boxGeom(0.28, 0.06, 0.04), x: 0, y: 0.17, z: 0.32 }
        ],
        headY: 0.56, headZ: 0,
        headDark: [
          { geom: boxGeom(0.46, 0.42, 0.46), x: 0, y: 0, z: 0 },
          { geom: boxGeom(0.36, 0.1, 0.1), x: 0, y: -0.19, z: 0.2 },
          { geom: boxGeom(0.06, 0.16, 0.22), x: -0.26, y: 0, z: 0 },
          { geom: boxGeom(0.06, 0.16, 0.22), x: 0.26, y: 0, z: 0 }
        ],
        headAccent: [
          { geom: boxGeom(0.34, 0.08, 0.05), x: 0, y: 0.04, z: 0.235 },
          { geom: boxGeom(0.14, 0.07, 0.36), x: 0, y: 0.24, z: -0.02 },
          { geom: boxGeom(0.26, 0.16, 0.04), x: 0, y: -0.04, z: -0.24 }
        ],
        armL: { heavy: false },
        armR: { heavy: false, barrelR: 0.075, barrelLen: 0.62 },
        armSpread: 0.54, armY: 0.36,
        tread: {
          posL: [-0.2, -0.4, 0], posR: [0.2, -0.4, 0],
          entriesL: shinSide(), entriesR: shinSide()
        }
      };
    }
    return null;
  }

  function createBot(spawnIdx, clsOverride, spawnOverride) {
    var cls = computeBotStats(clsOverride || BOT_CLASSES[spawnIdx % BOT_CLASSES.length], difficultyPref);
    var group = new THREE.Group();
    var spawnPos = spawnOverride || BOT_SPAWNS[spawnIdx % BOT_SPAWNS.length];
    group.position.copy(spawnPos);
    group.scale.setScalar(cls.scale);

    var bv = cls.visual || null;
    var bossRecipe = bv ? bossModelRecipe(bv.key) : null;
    var modelRecipe = bossRecipe || ((cls.name !== 'Boss') ? regularBotRecipe(cls.name) : null);
    var actualArmorColor = (modelRecipe && modelRecipe.armorColor != null) ? modelRecipe.armorColor : cls.color;
    var accentColor = (modelRecipe && modelRecipe.accentColor != null) ? modelRecipe.accentColor : ((cls.accentColor != null) ? cls.accentColor : cls.color);
    var armorMat = botMat('armor:' + actualArmorColor, function () { return new THREE.MeshStandardMaterial({ color: actualArmorColor, roughness: 0.4, metalness: 0.35 }); });
    var darkMat = botMat('dark', function () { return new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.4 }); });
    var accentMat = botMat('accent:' + accentColor, function () { return new THREE.MeshStandardMaterial({ color: 0x111827, emissive: accentColor, emissiveIntensity: 0.9, roughness: 0.4 }); });
    var cannonMat = botMat('cannon:' + accentColor, function () { return new THREE.MeshStandardMaterial({ color: 0x334155, emissive: accentColor, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.5 }); });

    // Part 0: chassis torso (armor boxes merged; chest light — and recipe
    // extras such as exhaust stacks or shoulder crystals — ride as children)
    var chassisEntries;
    if (modelRecipe) {
      chassisEntries = modelRecipe.chassis;
    } else {
      chassisEntries = [{ geom: boxGeom(0.9, 0.8, 0.62), x: 0, y: 0, z: 0 }];
      if (cls.name === 'Assault') {
        chassisEntries.push({ geom: boxGeom(0.2, 0.26, 0.36), x: -0.55, y: 0.22, z: 0 });
        chassisEntries.push({ geom: boxGeom(0.2, 0.26, 0.36), x: 0.55, y: 0.22, z: 0 });
      }
    }
    var chassis = new THREE.Mesh(mergePartGeoms(chassisEntries), armorMat);
    chassis.position.set(0, 0.1, 0);
    if (modelRecipe) {
      if (modelRecipe.chassisDark && modelRecipe.chassisDark.length) {
        chassis.add(new THREE.Mesh(mergePartGeoms(modelRecipe.chassisDark), darkMat));
      }
      if (modelRecipe.chassisAccent && modelRecipe.chassisAccent.length) {
        chassis.add(new THREE.Mesh(mergePartGeoms(modelRecipe.chassisAccent), accentMat));
      }
    } else {
      var chestLight = new THREE.Mesh(boxGeom(0.4, 0.18, 0.06), accentMat);
      chestLight.position.set(0, 0.12, 0.34);
      chassis.add(chestLight);
    }

    // Part 1: visor head unit — dark shell + accent eye-bar/antenna-tip/horns
    // merged into two meshes inside one group (one part for ragdoll physics).
    var headGroup = new THREE.Group();
    headGroup.position.set(0,
      (modelRecipe && modelRecipe.headY != null) ? modelRecipe.headY : 0.85,
      (modelRecipe && modelRecipe.headZ != null) ? modelRecipe.headZ : 0);
    var headDarkEntries;
    var headAccentEntries;
    if (modelRecipe) {
      headDarkEntries = modelRecipe.headDark;
      headAccentEntries = modelRecipe.headAccent;
    } else {
      headDarkEntries = [
        { geom: boxGeom(0.56, 0.52, 0.56), x: 0, y: 0, z: 0 },
        { geom: cylGeom(0.03, 0.03, 0.5, 6), x: 0.18, y: 0.48, z: -0.1 }
      ];
      if (cls.name === 'Sniper') headDarkEntries.push({ geom: boxGeom(0.06, 0.5, 0.3), x: 0, y: 0.5, z: -0.05 });
      headAccentEntries = [
        { geom: boxGeom(0.44, 0.11, 0.06), x: 0, y: 0.05, z: 0.3 },
        { geom: sphereGeom(0.08, 8, 6), x: 0.18, y: 0.74, z: -0.1 }
      ];
      if (cls.name === 'Boss') {
        // Fallback silhouette when a boss has no visual recipe (older saved data).
        headAccentEntries.push({ geom: boxGeom(0.09, 0.55, 0.09), x: -0.34, y: 0.42, z: 0, rz: 0.5 });
        headAccentEntries.push({ geom: boxGeom(0.09, 0.55, 0.09), x: 0.34, y: 0.42, z: 0, rz: -0.5 });
      }
    }
    var headDarkMesh = new THREE.Mesh(mergePartGeoms(headDarkEntries), darkMat);
    var headAccentMesh = new THREE.Mesh(mergePartGeoms(headAccentEntries), accentMat);
    headGroup.add(headDarkMesh);
    headGroup.add(headAccentMesh);

    // Parts 2/3: mirrored robot arms (shared builder with the player chassis);
    // the right arm carries the class barrel under its forearm. Boss recipes
    // can request hammer arms, twin barrels or a wider arm spread.
    var isHeavyCls = (cls.name === 'Juggernaut' || cls.name === 'Boss');
    var armLOpts = modelRecipe ? modelRecipe.armL : { heavy: isHeavyCls };
    // Regular recipes merge the barrel into the dark arm mesh (one fewer draw
    // call per bot); boss recipes keep their own cannon material.
    var armRExtra = (modelRecipe && modelRecipe.cannonMerge) ? {} : { cannonMat: cannonMat };
    var armROpts = modelRecipe ? copyOpts(modelRecipe.armR, armRExtra) : {
      heavy: isHeavyCls,
      barrelR: isHeavyCls ? 0.14 : 0.085,
      barrelLen: isHeavyCls ? 0.6 : 0.8,
      cannonMat: cannonMat
    };
    var armSpread = (modelRecipe && modelRecipe.armSpread) ? modelRecipe.armSpread : 0.56;
    var armY = (modelRecipe && modelRecipe.armY) ? modelRecipe.armY : 0.42;
    var armL = buildRobotArm(-1, armorMat, darkMat, accentMat, armLOpts);
    armL.group.position.set(-armSpread, armY, 0);
    var armR = buildRobotArm(1, armorMat, darkMat, accentMat, armROpts);
    armR.group.position.set(armSpread, armY, 0);

    // Parts 4/5: hover tread bases (instead of legs) — or custom merged leg /
    // track recipes for the regular classes (entries local to each side's pivot).
    var tRec = modelRecipe ? modelRecipe.tread : null;
    var treadL, treadR;
    if (tRec && tRec.entriesL) {
      treadL = new THREE.Mesh(mergePartGeoms(tRec.entriesL), darkMat);
      treadL.position.set(tRec.posL[0], tRec.posL[1], tRec.posL[2]);
      treadR = new THREE.Mesh(mergePartGeoms(tRec.entriesR), darkMat);
      treadR.position.set(tRec.posR[0], tRec.posR[1], tRec.posR[2]);
      if (tRec.glowEntriesL && tRec.glowEntriesL.length) {
        treadL.add(new THREE.Mesh(mergePartGeoms(tRec.glowEntriesL), accentMat));
      }
      if (tRec.glowEntriesR && tRec.glowEntriesR.length) {
        treadR.add(new THREE.Mesh(mergePartGeoms(tRec.glowEntriesR), accentMat));
      }
    } else {
      var treadGeomMain = (tRec && tRec.geom) ? tRec.geom : boxGeom(0.36, 0.34, 0.95);
      var treadGlowGeom = (tRec && tRec.glowGeom) ? tRec.glowGeom : boxGeom(0.3, 0.1, 0.7);
      var treadY = (tRec && tRec.y != null) ? tRec.y : -0.72;
      var treadGlowY = (tRec && tRec.glowY != null) ? tRec.glowY : -0.2;
      var treadDX = (tRec && tRec.dx != null) ? tRec.dx : 0.3;
      treadL = new THREE.Mesh(treadGeomMain, darkMat);
      treadL.position.set(-treadDX, treadY, 0);
      var treadGlowL = new THREE.Mesh(treadGlowGeom, accentMat);
      treadGlowL.position.set(0, treadGlowY, 0);
      treadL.add(treadGlowL);

      treadR = new THREE.Mesh(treadGeomMain, darkMat);
      treadR.position.set(treadDX, treadY, 0);
      var treadGlowR = new THREE.Mesh(treadGlowGeom, accentMat);
      treadGlowR.position.set(0, treadGlowY, 0);
      treadR.add(treadGlowR);
    }
    // Module 22: crawling glow lugs around tracked pods (Juggernaut, bosses,
    // escorts). They are children of the tread meshes, so ragdoll physics and
    // the low-tier material swap inherit them for free.
    var lugMeshes = null, lugRz = 0.5, lugRy = 0.2;
    if (cls.name !== 'Sniper' && cls.name !== 'Assault') {
      lugRz = (cls.name === 'Juggernaut') ? 0.78 : 0.49;
      lugRy = (cls.name === 'Juggernaut') ? 0.31 : 0.19;
      var lugGeom = boxGeom((cls.name === 'Juggernaut') ? 0.5 : 0.4, 0.055, 0.16);
      lugMeshes = [];
      for (var lugSide = 0; lugSide < 2; lugSide++) {
        var lugParent = lugSide === 0 ? treadL : treadR;
        for (var lugI = 0; lugI < 3; lugI++) {
          var lug = new THREE.Mesh(lugGeom, accentMat);
          lug.position.set(0, 0, 0);
          lugParent.add(lug);
          lugMeshes.push(lug);
        }
      }
    }

    var parts = [
      { mesh: chassis, restPos: chassis.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3() },
      { mesh: headGroup, restPos: headGroup.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3(), grappleMeshes: [headDarkMesh, headAccentMesh] },
      { mesh: armL.group, restPos: armL.group.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3(), grappleMeshes: armL.meshes },
      { mesh: armR.group, restPos: armR.group.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3(), grappleMeshes: armR.meshes },
      { mesh: treadL, restPos: treadL.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3() },
      { mesh: treadR, restPos: treadR.position.clone(), vel: new THREE.Vector3(), ang: new THREE.Vector3() }
    ];

    // Grapple rope for this unit (shown while it grapples)
    var ropeMesh = new THREE.Mesh(cylGeom(0.035, 0.035, 1, 6), botMat('rope:' + cls.color, function () { return new THREE.MeshBasicMaterial({ color: cls.color }); }));
    ropeMesh.visible = false;
    scene.add(ropeMesh);

    // Sniper telegraph beam (only the Sniper class uses it)
    var teleMesh = null;
    if (cls.name === 'Sniper') {
      teleMesh = new THREE.Mesh(
        cylGeom(0.09, 0.09, 1, 6),
        new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0.75 })
      );
      teleMesh.visible = false;
      scene.add(teleMesh);
    }

    var hullHolder = new THREE.Group();
    hullHolder.position.set(spawnPos.x, spawnPos.y + 2.3 * cls.scale, spawnPos.z);
    var hullBgMesh = new THREE.Mesh(hullBgGeom, hullBgMat);
    hullBgMesh.renderOrder = 10;
    var hullFgMesh = new THREE.Mesh(hullFgGeom, botMat('hullfg:' + cls.color, function () { return new THREE.MeshBasicMaterial({ color: cls.color, depthTest: false, transparent: true, opacity: 0.95 }); }));
    hullFgMesh.position.x = -0.55;
    hullFgMesh.renderOrder = 11;
    hullHolder.add(hullBgMesh);
    hullHolder.add(hullFgMesh);
    hullHolder.visible = false;
    scene.add(hullHolder);

    var bot = {
      id: spawnIdx,
      isBoss: !!clsOverride,
      bossSpawn: spawnOverride ? spawnOverride.clone() : null,
      pendingBossRemoval: false,
      isAdd: false,
      addOfBoss: false,
      pendingAddRemoval: false,
      bossProfile: null,
      bossPhase: 1,
      bossSlamState: 0,
      bossSlamTimer: 0,
      bossSlamCd: 0,
      bossSlamRadius: 0,
      bossAddsSpawned: 0,
      bossGrowthStacks: 0,
      bossGrowthTimer: 0,
      bossDmgMul: 1,
      bossSpecialState: 0,
      bossSpecialKind: null,
      bossSpecialSpec: null,
      bossAutoSpec: null,
      bossSpecialTimer: 0,
      bossSpecialRecoverTimer: 0,
      bossSpecialCd: 0,
      bossSpecialElapsed: 0,
      bossSpecialActiveTime: 0,
      bossSpecialHitPlayer: false,
      bossSpecialDirX: 0,
      bossSpecialDirZ: 1,
      bossSpecialAimX: 0,
      bossSpecialAimY: 0,
      bossSpecialAimZ: 0,
      bossSpecialOriginX: 0,
      bossSpecialOriginY: 0,
      bossSpecialOriginZ: 0,
      bossSpecialOriginFloorY: 0,
      bossSpecialWaveRadius: 0,
      bossSpecialWavesFired: 0,
      bossSpecialMortarDetonated: [false, false, false, false],
      bossSpecialMortarX: [0, 0, 0, 0],
      bossSpecialMortarY: [0, 0, 0, 0],
      bossSpecialMortarZ: [0, 0, 0, 0],
      cls: cls,
      className: cls.name,
      classColor: cls.color,
      classCss: cls.css,
      baseColor: actualArmorColor,
      classScale: cls.scale,
      group: group,
      parts: parts,
      armLTip: armL.tip,
      armRTip: armR.tip,
      armorMat: armorMat,
      pos: spawnPos.clone(),
      vel: new THREE.Vector3(),
      hp: cls.hp,
      maxHp: cls.hp,
      alive: true,
      ragdollTimer: 0,
      burstLeft: 0,
      burstTimer: 0,
      burstPause: 0.8 + Math.random() * 1.2,
      strafeDir: Math.random() < 0.5 ? -1 : 1,
      strafeFlipAt: 1.2 + Math.random() * 1.2,
      jumpTimer: 1.0 + Math.random() * 3,
      flashTimer: 0,
      grounded: false,
      evadeCooldown: 0,
      stuckTimer: 0,
      healTimer: 3 + Math.random() * 3,
      grappleTimer: 4 + Math.random() * 5,
      grappleActive: false,
      grappleTime: 0,
      grappleAnchor: new THREE.Vector3(),
      ropeMesh: ropeMesh,
      teleMesh: teleMesh,
      hullHolder: hullHolder,
      hullFg: hullFgMesh,
      sniperState: 0,
      sniperTimer: 0,
      sniperCooldown: (cls.name === 'Sniper' ? 6 : 1.5),
      sniperTarget: new THREE.Vector3(),
      lastKnownPlayerPos: spawnPos.clone(),
      lastSeenAt: -9999,
      moveGoal: new THREE.Vector3(spawnPos.x, 1.5, spawnPos.z),
      moveGoalUntil: -9999,
      losCacheAt: -9999,
      losCacheOk: false,
      downs: 0,
      scrappedYou: 0,
      anim: null
    };
    bot.anim = makeBotAnim();
    bot.anim.lugs = lugMeshes;
    bot.anim.lugRz = lugRz;
    bot.anim.lugRy = lugRy;

    for (var i = 0; i < parts.length; i++) {
      parts[i].mesh.userData.botRef = bot;
      parts[i].mesh.castShadow = true;
      parts[i].mesh.receiveShadow = true;
      group.add(parts[i].mesh);
      // Arm parts are Groups (not raycastable): register their surface meshes
      var partSurfaces = parts[i].grappleMeshes || [parts[i].mesh];
      for (var psi = 0; psi < partSurfaces.length; psi++) {
        var psm = partSurfaces[psi];
        psm.userData.botRef = bot;
        psm.castShadow = true;
        psm.receiveShadow = true;
        botPartMeshes.push(psm);
        registerLambertMesh(psm, false);
        grappleTargets.push(psm);
        botGrappleMeshes.push(psm);
      }
    }

    scene.add(group);
    return bot;
  }

  for (var bi = 0; bi < 3; bi++) {
    bots.push(createBot(bi));
  }

  // Boss lifecycle: one boss at a time in Arena Combat, every 30-60s.
  var bossBot = null;
  var botPoolBoss = null;
  var botAddPool = {};
  // Boss identity per arena variant. The pooled boss is keyed by the variant's visual
  // recipe: ensureBossPoolForVariant drops a parked boss from another variant and
  // pre-creates the active one parked off-scene (no mid-fight geometry upload).
  function bossVisualForVariantId(variantId) {
    var v = ARENA_VARIANTS[variantId];
    var vis = (v && v.boss && v.boss.visual) ? v.boss.visual : null;
    return vis || BOSS_DEFAULT_VISUAL;
  }
  function bossClassForVariantId(variantId) {
    var vis = bossVisualForVariantId(variantId);
    var c = {};
    for (var bk in BOSS_CLASS) if (Object.prototype.hasOwnProperty.call(BOSS_CLASS, bk)) c[bk] = BOSS_CLASS[bk];
    c.visual = vis;
    c.bossName = vis.name;
    c.css = vis.primary;
    c.color = vis.primaryHex;
    c.cssAccent = vis.accent;
    c.accentColor = vis.accentHex;
    return c;
  }
  function ensureBossPoolForVariant(variantId) {
    var vis = bossVisualForVariantId(variantId);
    if (botPoolBoss && botPoolBoss.poolVisualKey === vis.key) return;
    botPoolBoss = null;
    try {
      var parkedSpawn = new THREE.Vector3(0, 1.5, 0);
      var pwBoss = createBot(3, bossClassForVariantId(variantId), parkedSpawn);
      pwBoss.poolVisualKey = vis.key;
      parkBot(pwBoss);
      botPoolBoss = pwBoss;
    } catch (ePrewarm) { botPoolBoss = null; }
  }
  (function prewarmEscortPool() {
    try {
      var pwLabels = ['ESCORT A', 'ESCORT B'];
      for (var pwi = 0; pwi < pwLabels.length; pwi++) {
        var pwAdd = createBot(100 + pwi, bossEscortClass(pwLabels[pwi], 0xffa54d, '#ffa54d'), new THREE.Vector3(0, 1.5, 0));
        pwAdd.isBoss = false;
        pwAdd.isAdd = true;
        pwAdd.addOfBoss = true;
        pwAdd.bossSpawn = null;
        pwAdd.bossProfile = null;
        parkBot(pwAdd);
        botAddPool[pwLabels[pwi]] = pwAdd;
      }
    } catch (ePrewarmEsc) { botAddPool = {}; }
  })();
  var bossNextAt = 30 + Math.random() * 30;
  function scheduleBoss() {
    bossNextAt = simNow + 30 + Math.random() * 30;
  }
  function bossPointClear(x, z) {
    var bCols = collidersInXZRange(x - 2.2, x + 2.2, z - 2.2, z + 2.2);
    for (var bpc = 0; bpc < bCols.length; bpc++) {
      var bc = bCols[bpc];
      if (bc.enabled === false) continue;
      if (x > bc.minX - 2.2 && x < bc.maxX + 2.2 && z > bc.minZ - 2.2 && z < bc.maxZ + 2.2) return false;
    }
    return true;
  }
  function spawnBoss() {
    if (bossBot || gameMode !== 'arena') return;
    // Open-ground drop points (never inside/behind pillars): two clear rings,
    // pick the clear candidate farthest from the player.
    var radii = [ARENA_HALF - 6, ARENA_HALF - 11];
    var best = null;
    var bestD = -1;
    for (var rdi = 0; rdi < radii.length; rdi++) {
      for (var adi = 0; adi < 8; adi++) {
        var ang = adi * Math.PI / 4;
        var cx = Math.sin(ang) * radii[rdi];
        var cz = Math.cos(ang) * radii[rdi];
        if (!bossPointClear(cx, cz)) continue;
        var candV = new THREE.Vector3(cx, 1.5, cz);
        var cd = candV.distanceTo(playerPos);
        if (cd > bestD) { bestD = cd; best = candV; }
      }
    }
    if (currentVariantIslands) {
      // Island variants have no global floor: only spawn above a real slab
      // with enough room for the boss, otherwise it would drop into the void.
      var bestIsland = null;
      var bestIslandD = -1;
      for (var bci = 0; bci < colliders.length; bci++) {
        var bcol = colliders[bci];
        var bw = bcol.maxX - bcol.minX;
        var bd = bcol.maxZ - bcol.minZ;
        if (bw < 7 || bd < 7) continue;
        if (bcol.maxY - bcol.minY > 3.5) continue;
        if (bcol.maxY < 0.5 || bcol.maxY > 18) continue;
        var bmx = (bcol.minX + bcol.maxX) * 0.5;
        var bmz = (bcol.minZ + bcol.maxZ) * 0.5;
        var bBlock = collidersInXZRange(bmx - 2.2, bmx + 2.2, bmz - 2.2, bmz + 2.2);
        var bBlocked = false;
        for (var bbi = 0; bbi < bBlock.length; bbi++) {
          var bb = bBlock[bbi];
          if (bb === bcol) continue;
          if (bb.maxY > bcol.maxY + 0.4 && bb.minY < bcol.maxY + 2.5) { bBlocked = true; break; }
        }
        if (bBlocked) continue;
        var bCand = new THREE.Vector3(bmx, bcol.maxY + 1.5, bmz);
        var bDist = bCand.distanceTo(playerPos);
        if (bDist > bestIslandD) { bestIslandD = bDist; bestIsland = bCand; }
      }
      if (bestIsland) best = bestIsland;
    }
    if (!best) best = new THREE.Vector3(0, 1.5, -(ARENA_HALF - 6));
    var bossCls = bossClassForVariantId(activeArenaVariantId);
    ensureBossPoolForVariant(activeArenaVariantId);
    if (botPoolBoss && botPoolBoss.poolVisualKey === bossCls.visual.key) {
      bossBot = botPoolBoss;
      botPoolBoss = null;
      reactivatePooledBot(bossBot, computeBotStats(bossCls, difficultyPref), best, true);
    } else {
      bossBot = createBot(3, bossCls, best);
      bossBot.poolVisualKey = bossCls.visual.key;
    }
    var bossVariant = ARENA_VARIANTS[activeArenaVariantId];
    bossBot.bossProfile = (bossVariant && bossVariant.boss) ? bossVariant.boss : BOSS_DEFAULT_PROFILE;
    bossBot.bossPhase = 1;
    bossBot.bossSlamState = 0;
    bossBot.bossSlamTimer = 0;
    var bossAtk = bossBot.bossProfile.attack || BOSS_DEFAULT_PROFILE.attack;
    bossBot.bossSlamCd = Math.max(2.2, (bossAtk.cooldown || 7) * 0.55);
    bossBot.bossSlamRadius = bossScaledRadius(bossBot, bossAtk);
    bossBot.bossAddsSpawned = 0;
    bossBot.bossGrowthStacks = 0;
    bossBot.bossGrowthTimer = 0;
    bossBot.bossDmgMul = 1;
    resetBossSpecialFields(bossBot);
    var bRawSpec = (bossBot.bossProfile && bossBot.bossProfile.special) ? bossBot.bossProfile.special : BOSS_DEFAULT_PROFILE.special;
    var bSpecType = (bRawSpec && bRawSpec.type) ? bRawSpec.type : 'charge';
    bossBot.bossAutoSpec = bossSpecialSpecFor(bossBot, bSpecType);
    // Idle gap after the entrance cutscene before the signature special unlocks/fires.
    bossBot.bossSpecialCd = Math.max(2.0, (bossBot.bossAutoSpec.cooldown || 10) * 0.5);
    clearBossSpecialVisuals();
    bossSlamRing.visible = false;
    setBossHudVisible(false);
    bots.push(bossBot);
    // Boss meshes must join the hitscan target snapshot or shots pass through it
    refreshWeaponTargets();
    // Entrance cutscene: the boss drops from the sky while the camera orbits it
    bossBot.cutToY = best.y;
    bossBot.cutFromY = best.y + 17;
    bossBot.pos.y = bossBot.cutFromY;
    bossBot.vel.set(0, 0, 0);
    bossBot.group.position.copy(bossBot.pos);
    bossCutsceneT = BOSS_CUTSCENE_LEN;
    setBossCutsceneVisuals(true);
    var bossVis = bossCls.visual;
    var bossPrimary = bossVis.primaryHex;
    if (bossSlamRing && bossSlamRing.material && bossSlamRing.material.color) bossSlamRing.material.color.setHex(bossPrimary);
    if (bossShockMesh && bossShockMesh.material && bossShockMesh.material.color) bossShockMesh.material.color.setHex(bossPrimary);
    if (bossBannerEl && bossBannerEl.style && bossBannerEl.style.setProperty) {
      bossBannerEl.style.setProperty('--boss-primary', bossVis.primary);
      bossBannerEl.style.setProperty('--boss-accent', bossVis.accent);
    }
    setText(bossBannerTitleEl, bossVis.name + ' INCOMING');
    setText(bossBannerSubEl, 'Heavy hull · ' + (bossBot.bossProfile.phases || 1) + ' phases · down it for +' + BOSS_SCRAP + ' scrap');
    spawnExplosion(best, bossPrimary, 2.5);
    playGameSfx('bossIncoming');
    addKillfeed(bossVis.name + ' INCOMING');
  }
  var BOSS_CUTSCENE_LEN = 3.4;
  var bossCutsceneT = 0;
  var bossShockT = 0;
  var bossShockMesh = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.09, 8, 44),
    new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  bossShockMesh.rotation.x = Math.PI / 2;
  bossShockMesh.visible = false;
  scene.add(bossShockMesh);

  var BOSS_DEFAULT_PROFILE = {
    phases: 2,
    thresholds: [0.5],
    attack: { type: 'slam', telegraph: 1.1, cooldown: 7, radius: 8, verticalReach: 5, damage: 15, knockback: 7, recover: 0.6 },
    adds: { count: 0, atPhase: 99, class: 'Assault' },
    enrage: { onPhase: 99, speedMul: 1, burstCooldownMul: 1 },
    growth: { interval: 12, maxStacks: 5, hpMul: 0.15, dmgMul: 0.12, speedMul: 0.04, scaleMul: 0.06 },
    special: {
      type: 'charge', name: 'BULL CHARGE', hint: 'SIDESTEP THE RED LANE',
      cooldown: 10, telegraph: 0.95, lockFrac: 0.6, damage: 18, knockback: 8,
      speed: 28, duration: 0.55, width: 3.4, range: 24, hitRadius: 2.6,
      recover: 0.7, minRange: 4, maxRange: 38, unlockPhase: 2, unlockGrowth: 1
    }
  };

  // Telegraphed boss slam ring (drawn at the boss feet before the shockwave)
  var bossSlamRing = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.08, 8, 44),
    new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  bossSlamRing.rotation.x = Math.PI / 2;
  bossSlamRing.visible = false;
  scene.add(bossSlamRing);

  function bossProfileFor(bot) {
    return (bot && bot.bossProfile) ? bot.bossProfile : BOSS_DEFAULT_PROFILE;
  }

  // Boss escalation: the longer the boss stays alive after its entrance
  // cutscene, the bigger / stronger / harder to kill it gets (soft-enrage timer
  // on top of the HP-threshold phases). Per-variant `boss.growth` config:
  //   interval  seconds between growth steps
  //   maxStacks cap on steps
  //   hpMul     max HP grows by this fraction per step, healing the added amount
  //             (current HP% is preserved, so it is genuinely harder to kill)
  //   dmgMul    slam + bolt damage multiplier per step (1 + n * dmgMul)
  //   speedMul  move speed multiplied incrementally per step (composes with enrage)
  //   scaleMul  model scale grows by this fraction per step (n * scaleMul)
  function bossGrowthConfig(bot) {
    var prof = bossProfileFor(bot);
    return (prof && prof.growth) ? prof.growth : BOSS_DEFAULT_PROFILE.growth;
  }
  function bossScaledRadius(bot, atk) {
    var base = (atk && atk.radius) ? atk.radius : 8;
    var baseScale = (bot && bot.cls && bot.cls.scale) ? bot.cls.scale : 1;
    var cur = (bot && bot.classScale) ? bot.classScale : baseScale;
    return base * Math.max(1, cur / baseScale);
  }
  function updateBossGrowth(dt, bot) {
    if (!bot || !bot.isBoss || !bot.alive) return;
    var g = bossGrowthConfig(bot);
    var maxStacks = Math.max(0, g.maxStacks || 0);
    if (maxStacks <= 0 || (bot.bossGrowthStacks || 0) >= maxStacks) return;
    if (bossCutsceneT > 0 || playerDead) return;
    bot.bossGrowthTimer = (bot.bossGrowthTimer || 0) + dt;
    if (bot.bossGrowthTimer >= (g.interval || 12)) {
      bot.bossGrowthTimer = 0;
      applyBossGrowthStep(bot);
    }
  }
  function applyBossGrowthStep(bot) {
    if (!bot || !bot.isBoss || !bot.alive) return false;
    var g = bossGrowthConfig(bot);
    var maxStacks = Math.max(0, g.maxStacks || 0);
    if ((bot.bossGrowthStacks || 0) >= maxStacks) return false;
    bot.bossGrowthStacks = (bot.bossGrowthStacks || 0) + 1;
    var n = bot.bossGrowthStacks;
    // Harder to kill: more max hitpoints, healing the added amount (HP% kept)
    var newMax = Math.max(bot.maxHp + 1, Math.round(bot.maxHp * (1 + (g.hpMul || 0))));
    var addHp = newMax - bot.maxHp;
    bot.maxHp = newMax;
    bot.hp = Math.min(newMax, bot.hp + addHp);
    // Stronger: slam + bolt damage multiplier
    bot.bossDmgMul = 1 + (g.dmgMul || 0) * n;
    // Faster (incremental multiply composes with phase enrage)
    if (bot.cls) bot.cls.speedMul *= (1 + (g.speedMul || 0));
    // Bigger: model scale; ring / offsets / hit surfaces read classScale / group.scale
    var baseScale = (bot.cls && bot.cls.scale) ? bot.cls.scale : 1;
    bot.classScale = baseScale * (1 + (g.scaleMul || 0) * n);
    if (bot.group) bot.group.scale.setScalar(bot.classScale);
    var vis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    spawnExplosion(bot.pos, vis.primaryHex, 1.4 + 0.25 * n);
    bossShockT = 0.45;
    bossShockMesh.position.set(bot.pos.x, Math.max(0.08, bot.pos.y - bot.classScale + 0.2), bot.pos.z);
    bossShockMesh.material.opacity = 0.7;
    bossShockMesh.visible = true;
    addTrauma(0.25);
    playGameSfx('bossPhase');
    addKillfeed('BOSS ESCALATION ×' + n);
    showToast('BOSS ESCALATING ×' + n + ' — IT IS GROWING');
    updateBossHUD();
    return true;
  }

  function setBossHudVisible(on) {
    if (!bossHudEl || !bossHudEl.classList) return;
    bossHudEl.classList.toggle('show', !!on);
  }

  function updateBossHUD() {
    if (!bossHudEl) return;
    if (!bossBot || !bossBot.alive || bossCutsceneT > 0) {
      setBossHudVisible(false);
      return;
    }
    var prof = bossProfileFor(bossBot);
    var phases = Math.max(1, prof.phases || 1);
    var phase = Math.max(1, Math.min(phases, bossBot.bossPhase || 1));
    var growthStacks = bossBot.bossGrowthStacks || 0;
    var pct = Math.max(0, Math.min(1, bossBot.hp / bossBot.maxHp));
    setBossHudVisible(true);
    var bossVisNow = (bossBot.cls && bossBot.cls.visual) ? bossBot.cls.visual : BOSS_DEFAULT_VISUAL;
    setText(bossHudNameEl, bossVisNow.name);
    setText(bossHudPhaseEl, 'PHASE ' + phase + '/' + phases + (growthStacks > 0 ? ' · ×' + growthStacks : ''));
    if (bossHudEl.style && bossHudEl.style.setProperty && bossHudEl._bossVisKey !== bossVisNow.key) {
      bossHudEl._bossVisKey = bossVisNow.key;
      bossHudEl.style.setProperty('--boss-primary', bossVisNow.primary);
      bossHudEl.style.setProperty('--boss-accent', bossVisNow.accent);
    }
    if (bossHudFillEl) {
      var w = (pct * 100).toFixed(1) + '%';
      if (bossHudFillEl._lastW !== w) { bossHudFillEl.style.width = w; bossHudFillEl._lastW = w; }
    }
    if (bossHudTicksEl && bossHudTicksEl.childNodes.length !== phases) {
      try {
        bossHudTicksEl.innerHTML = '';
        for (var bti = 0; bti < phases; bti++) {
          var tick = document.createElement('span');
          tick.className = 'boss-hud-tick';
          bossHudTicksEl.appendChild(tick);
        }
      } catch (eBossTicks) {}
    }
    if (bossHudTicksEl) {
      for (var btj = 0; btj < bossHudTicksEl.childNodes.length; btj++) {
        var tickEl = bossHudTicksEl.childNodes[btj];
        if (tickEl && tickEl.classList) tickEl.classList.toggle('done', btj < phase - 1);
      }
    }
    if (bossHudHintEl) {
      var hint = '';
      var danger = false;
      if (bossBot.bossSpecialState === 1) {
        var bSpecHint = bossBot.bossSpecialSpec || bossSpecialConfig(bossBot);
        hint = (bSpecHint && bSpecHint.name ? bSpecHint.name : 'BOSS SPECIAL') + ' — MOVE';
        danger = true;
      } else if (bossBot.bossSpecialState === 2) {
        var bSpecHint2 = bossBot.bossSpecialSpec || bossSpecialConfig(bossBot);
        hint = (bSpecHint2 && bSpecHint2.name ? bSpecHint2.name : 'BOSS SPECIAL') + ' ACTIVE';
        danger = true;
      } else if (bossBot.bossSlamState === 1) {
        hint = 'SLAM INCOMING — MOVE';
        danger = true;
      } else if (bossBot.bossSlamState === 2) {
        hint = 'BOSS RECOVERING';
      } else if (pct <= 0.15) {
        hint = 'CRITICAL — FINISH IT';
        danger = true;
      } else if (growthStacks > 0) {
        hint = 'ESCALATION ×' + growthStacks;
      }
      if (bossHudHintEl._lastHint !== hint) {
        bossHudHintEl._lastHint = hint;
        bossHudHintEl.textContent = hint;
      }
      if (bossHudHintEl.classList) bossHudHintEl.classList.toggle('danger', danger);
    }
  }

  function startBossSlamTelegraph(bot) {
    var prof = bossProfileFor(bot);
    var atk = prof.attack || BOSS_DEFAULT_PROFILE.attack;
    bot.bossSlamState = 1;
    bot.bossSlamTimer = atk.telegraph || 1.1;
    bot.bossSlamRadius = bossScaledRadius(bot, atk);
    bot.vel.x *= 0.25;
    bot.vel.z *= 0.25;
    bossSlamRing.position.set(bot.pos.x, Math.max(0.08, bot.pos.y - bot.classScale + 0.12), bot.pos.z);
    bossSlamRing.scale.setScalar(bot.bossSlamRadius);
    bossSlamRing.material.opacity = 0.55;
    bossSlamRing.visible = true;
    showToast('BOSS SLAM — CLEAR THE RING');
    addTrauma(0.2);
  }

  function executeBossSlam(bot) {
    var prof = bossProfileFor(bot);
    var atk = prof.attack || BOSS_DEFAULT_PROFILE.attack;
    var radius = bossScaledRadius(bot, atk);
    var reach = atk.verticalReach || 5;
    bossSlamRing.visible = false;
    bossShockMesh.position.set(bot.pos.x, bot.pos.y - bot.classScale + 0.2, bot.pos.z);
    bossShockMesh.scale.setScalar(1);
    bossShockMesh.material.opacity = 0.9;
    bossShockT = 0.7;
    bossShockMesh.visible = true;
    addTrauma(0.65);
    playGameSfx('bossSlam');
    spawnShockRing(bot.pos.x, Math.max(0.08, bot.pos.y - bot.classScale + 0.1), bot.pos.z, 0xff3355, radius * 0.9, 0.45, 0.8);
    spawnSparkBurst(bot.pos, 0xffaa33, 10, 4.8);
    var dx = playerPos.x - bot.pos.x;
    var dz = playerPos.z - bot.pos.z;
    var hd = Math.sqrt(dx * dx + dz * dz);
    var vy = Math.abs(playerPos.y - (bot.pos.y - bot.classScale * 0.4));
    if (!playerDead && hd <= radius && vy <= reach) {
      damagePlayer(Math.round((atk.damage || 15) * (bot.bossDmgMul || 1)), 'BOSS', bot.pos);
      if (!playerDead) {
        var inv = hd > 0.05 ? 1 / hd : 0;
        velocity.x += dx * inv * (atk.knockback || 7);
        velocity.z += dz * inv * (atk.knockback || 7);
        velocity.y = Math.max(velocity.y, 6.5);
      }
    }
    bot.bossSlamState = 2;
    bot.bossSlamTimer = atk.recover || 0.6;
  }

  // ==== Module 22: per-variant boss signature special attacks ====
  // Every arena boss keeps its radial slam + shotgun bursts and gains one
  // archetype-defining special configured by `boss.special` in
  // levels/arena-variants.json (fallback BOSS_DEFAULT_PROFILE.special):
  //   charge        (tyrant/classic)  telegraphed lane band + fast dash
  //   mortar_volley (forge/foundry)   4 sequential molten blast circles
  //   laser_lance   (warden/spire)    tracking -> locked hitscan beam (walls block)
  //   shockwave     (colossus/crater) expanding, jumpable ground ring
  //   fan_barrage   (monarch/shatter) 2 waves of 7 pooled bolts in a horizontal fan
  // Unlock rule: the special is available automatically once
  //   bossPhase >= special.unlockPhase (default 2)
  //   OR bossGrowthStacks >= special.unlockGrowth (default 1).
  // While locked, auto-cast never picks it. `ScraplineDebug.bossSpecialNow`
  // bypasses unlock/cooldown/range/LOS gates for verification.
  // State machine per boss (`bossSpecialState`): 0 idle, 1 telegraph,
  // 2 active + recover. It never overlaps `bossSlamState !== 0`: a special
  // only starts while the slam state is 0 and the slam never starts while the
  // special is in state 1 or 2. All telegraph meshes are preallocated once at
  // init, added to the scene hidden, and only toggled visible by the state
  // machine; ONE helper `clearBossSpecialVisuals()` hides every one of them.
  var BOSS_SPECIAL_DEFAULTS = {
    charge: {
      type: 'charge', name: 'BULL CHARGE', hint: 'SIDESTEP THE RED LANE',
      cooldown: 9, telegraph: 0.95, lockFrac: 0.6, damage: 20, knockback: 9,
      speed: 30, duration: 0.55, width: 3.4, range: 26, hitRadius: 2.6,
      recover: 0.75, minRange: 4, maxRange: 38, unlockPhase: 2, unlockGrowth: 1
    },
    mortar_volley: {
      type: 'mortar_volley', name: 'MOLTEN ERUPTION', hint: 'LEAVE THE MOLTEN CIRCLES',
      cooldown: 10, telegraph: 0.5, damage: 18, radius: 4.2, count: 4,
      verticalReach: 4.5, knockback: 5,
      offsets: [[0, 0], [5.2, 0], [0, 5.2], [-4.4, 4.4]],
      delays: [0.95, 1.35, 1.75, 2.15],
      recover: 0.6, maxRange: 34, unlockPhase: 2, unlockGrowth: 1
    },
    laser_lance: {
      type: 'laser_lance', name: 'RAIL LANCE', hint: 'BREAK LINE OF SIGHT OR SIDESTEP',
      cooldown: 9, telegraph: 1.15, lockTail: 0.4, damage: 22, radius: 1.1,
      range: 70, activeDur: 0.22, recover: 0.55, minRange: 4, maxRange: 38,
      unlockPhase: 2, unlockGrowth: 1
    },
    shockwave: {
      type: 'shockwave', name: 'SEISMIC RING', hint: 'JUMP THE RING',
      cooldown: 10, telegraph: 1.0, damage: 16, radius: 26, speed: 17,
      startRadius: 1.5, knockback: 8, recover: 0.6, maxRange: 32,
      unlockPhase: 2, unlockGrowth: 1
    },
    fan_barrage: {
      type: 'fan_barrage', name: 'MONARCH FAN', hint: 'SIDESTEP THE FAN LINES',
      cooldown: 10, telegraph: 0.85, lockTail: 0.3, count: 7, waves: 2,
      waveGap: 0.32, spreadDeg: 30, damage: 9, damageMul: 1.5, speed: 28,
      range: 38, recover: 0.6, minRange: 4, maxRange: 38, unlockPhase: 2, unlockGrowth: 1
    }
  };

  // Preallocated telegraph meshes (one-time init; hidden until a cast).
  var bossChargeBandGeom = new THREE.PlaneGeometry(1, 1);
  bossChargeBandGeom.rotateX(Math.PI / 2);
  var bossChargeBand = new THREE.Mesh(
    bossChargeBandGeom,
    new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  );
  bossChargeBand.visible = false;
  scene.add(bossChargeBand);
  var bossMortarRingGeom = new THREE.TorusGeometry(1, 0.07, 8, 32);
  var bossMortarRings = [];
  for (var bmrInit = 0; bmrInit < 4; bmrInit++) {
    var bmrMesh = new THREE.Mesh(
      bossMortarRingGeom,
      new THREE.MeshBasicMaterial({ color: 0xff7722, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    bmrMesh.rotation.x = Math.PI / 2;
    bmrMesh.visible = false;
    scene.add(bmrMesh);
    bossMortarRings.push(bmrMesh);
  }
  var bossLaserBeam = new THREE.Mesh(
    unitCylGeom,
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  bossLaserBeam.visible = false;
  scene.add(bossLaserBeam);
  var bossWaveRing = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.05, 8, 44),
    new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  bossWaveRing.rotation.x = Math.PI / 2;
  bossWaveRing.visible = false;
  scene.add(bossWaveRing);
  var bossFanLines = [];
  for (var bflInit = 0; bflInit < 3; bflInit++) {
    var bflMesh = new THREE.Mesh(
      unitCylGeom,
      new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    bflMesh.visible = false;
    scene.add(bflMesh);
    bossFanLines.push(bflMesh);
  }

  // Dedicated per-frame scratch vectors (never allocate inside update paths).
  var bsVecA = new THREE.Vector3();
  var bsVecB = new THREE.Vector3();
  var bsVecC = new THREE.Vector3();
  var bsVecD = new THREE.Vector3();

  function clearBossSpecialVisuals() {
    var i;
    if (bossChargeBand) bossChargeBand.visible = false;
    for (i = 0; i < bossMortarRings.length; i++) bossMortarRings[i].visible = false;
    if (bossLaserBeam) bossLaserBeam.visible = false;
    if (bossWaveRing) bossWaveRing.visible = false;
    for (i = 0; i < bossFanLines.length; i++) bossFanLines[i].visible = false;
  }

  function bossSpecialVisualsActiveCount() {
    var n = 0;
    var i;
    if (bossChargeBand && bossChargeBand.visible) n++;
    for (i = 0; i < bossMortarRings.length; i++) if (bossMortarRings[i].visible) n++;
    if (bossLaserBeam && bossLaserBeam.visible) n++;
    if (bossWaveRing && bossWaveRing.visible) n++;
    for (i = 0; i < bossFanLines.length; i++) if (bossFanLines[i].visible) n++;
    return n;
  }

  function resetBossSpecialFields(bot) {
    if (!bot) return;
    bot.bossSpecialState = 0;
    bot.bossSpecialKind = null;
    bot.bossSpecialSpec = null;
    bot.bossSpecialTimer = 0;
    bot.bossSpecialRecoverTimer = 0;
    bot.bossSpecialCd = 0;
    bot.bossSpecialElapsed = 0;
    bot.bossSpecialActiveTime = 0;
    bot.bossSpecialHitPlayer = false;
    bot.bossSpecialDirX = 0;
    bot.bossSpecialDirZ = 1;
    bot.bossSpecialAimX = 0;
    bot.bossSpecialAimY = 0;
    bot.bossSpecialAimZ = 0;
    bot.bossSpecialOriginX = 0;
    bot.bossSpecialOriginY = 0;
    bot.bossSpecialOriginZ = 0;
    bot.bossSpecialOriginFloorY = 0;
    bot.bossSpecialWaveRadius = 0;
    bot.bossSpecialWavesFired = 0;
    if (!bot.bossSpecialMortarDetonated) bot.bossSpecialMortarDetonated = [false, false, false, false];
    if (!bot.bossSpecialMortarX) bot.bossSpecialMortarX = [0, 0, 0, 0];
    if (!bot.bossSpecialMortarY) bot.bossSpecialMortarY = [0, 0, 0, 0];
    if (!bot.bossSpecialMortarZ) bot.bossSpecialMortarZ = [0, 0, 0, 0];
    for (var i = 0; i < bot.bossSpecialMortarDetonated.length; i++) bot.bossSpecialMortarDetonated[i] = false;
  }

  function clearBossSpecialState(bot) {
    clearBossSpecialVisuals();
    resetBossSpecialFields(bot);
  }

  function endBossSpecial(bot, sp) {
    clearBossSpecialVisuals();
    var cd = (sp && typeof sp.cooldown === 'number') ? sp.cooldown : 9;
    resetBossSpecialFields(bot);
    bot.bossSpecialCd = cd;
  }

  // Merge one type's defaults with the profile's `boss.special` (only when the
  // profile is configured for that type). Debug can force another type by name.
  function bossSpecialSpecFor(bot, type) {
    var prof = bot ? bossProfileFor(bot) : null;
    var profSp = (prof && prof.special) ? prof.special : null;
    var profType = (profSp && profSp.type) ? profSp.type : null;
    var key = type || profType || 'charge';
    var base = BOSS_SPECIAL_DEFAULTS[key] || BOSS_SPECIAL_DEFAULTS.charge;
    if (!profSp || !BOSS_SPECIAL_DEFAULTS[key] || (profType && profType !== key)) return base;
    var out = {};
    var k;
    for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = base[k];
    for (k in profSp) if (Object.prototype.hasOwnProperty.call(profSp, k)) out[k] = profSp[k];
    out.type = key;
    return out;
  }

  function bossSpecialConfig(bot) {
    if (bot && bot.bossAutoSpec) return bot.bossAutoSpec;
    return BOSS_SPECIAL_DEFAULTS.charge;
  }

  function bossSpecialUnlocked(bot, sp) {
    if (!bot || !sp) return false;
    var up = (typeof sp.unlockPhase === 'number') ? sp.unlockPhase : 2;
    var ug = (typeof sp.unlockGrowth === 'number') ? sp.unlockGrowth : 1;
    return ((bot.bossPhase || 1) >= up) || ((bot.bossGrowthStacks || 0) >= ug);
  }

  // Visual ground level under the boss: the bot AABB rests with its centre
  // 1.0 m (halfH) above the floor it stands on.
  function bossSpecialFloorY(bot) {
    var fy = bot.pos.y - 1.0 - 0.06;
    return Math.max(0.08, fy);
  }

  function bossSpecialEye(bot, out) {
    out.copy(bot.pos);
    out.y += 0.55 * (bot.classScale || 1);
    return out;
  }

  // Ray vs single AABB slab test; returns entry t in [0, maxDist] or Infinity.
  function rayAABBDist(ox, oy, oz, dx, dy, dz, c, maxDist) {
    var tmin = 0;
    var tmax = maxDist;
    var t1, t2, tmp;
    if (dx > -0.00000001 && dx < 0.00000001) {
      if (ox < c.minX || ox > c.maxX) return Infinity;
    } else {
      var invx = 1 / dx;
      t1 = (c.minX - ox) * invx;
      t2 = (c.maxX - ox) * invx;
      if (t1 > t2) { tmp = t1; t1 = t2; t2 = tmp; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return Infinity;
    }
    if (dy > -0.00000001 && dy < 0.00000001) {
      if (oy < c.minY || oy > c.maxY) return Infinity;
    } else {
      var invy = 1 / dy;
      t1 = (c.minY - oy) * invy;
      t2 = (c.maxY - oy) * invy;
      if (t1 > t2) { tmp = t1; t1 = t2; t2 = tmp; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return Infinity;
    }
    if (dz > -0.00000001 && dz < 0.00000001) {
      if (oz < c.minZ || oz > c.maxZ) return Infinity;
    } else {
      var invz = 1 / dz;
      t1 = (c.minZ - oz) * invz;
      t2 = (c.maxZ - oz) * invz;
      if (t1 > t2) { tmp = t1; t1 = t2; t2 = tmp; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return Infinity;
    }
    return tmin <= 0 ? 0 : tmin;
  }

  // Nearest solid collider along a ray (clamped to maxDist). Scans the active
  // variant's collider list; used by charge corridors / laser / fan lines so
  // telegraphs stop at walls and the laser cannot hit through cover.
  function bossCastWallDist(ox, oy, oz, dx, dy, dz, maxDist) {
    var best = maxDist;
    var cols = colliders;
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      if (!c || c.enabled === false) continue;
      var t = rayAABBDist(ox, oy, oz, dx, dy, dz, c, best);
      if (t < best) best = t;
    }
    return best;
  }

  function bossChargeCorridorLen(bot, dirX, dirZ, maxDist) {
    var eyeD = bossCastWallDist(bot.pos.x, bot.pos.y, bot.pos.z, dirX, 0, dirZ, maxDist);
    var lowD = bossCastWallDist(bot.pos.x, bot.pos.y - 0.45, bot.pos.z, dirX, 0, dirZ, maxDist);
    var d = Math.min(eyeD, lowD);
    return Math.max(0.8, d - 0.5);
  }

  function bossChargeBlockedAhead(bot, dirX, dirZ) {
    var d1 = bossCastWallDist(bot.pos.x, bot.pos.y, bot.pos.z, dirX, 0, dirZ, 1.05);
    if (d1 < 1.0) return true;
    var d2 = bossCastWallDist(bot.pos.x, bot.pos.y - 0.45, bot.pos.z, dirX, 0, dirZ, 1.05);
    return d2 < 1.0;
  }

  function layoutBossChargeBand(bot, len, sp, pulse, locked) {
    var w = sp.width || 3.4;
    var floorY = bossSpecialFloorY(bot);
    var cx = bot.pos.x + bot.bossSpecialDirX * len * 0.5;
    var cz = bot.pos.z + bot.bossSpecialDirZ * len * 0.5;
    bossChargeBand.position.set(cx, floorY + 0.07, cz);
    bossChargeBand.rotation.y = Math.atan2(bot.bossSpecialDirX, bot.bossSpecialDirZ);
    bossChargeBand.scale.set(w, 1, len);
    bossChargeBand.material.opacity = locked ? (0.55 + 0.25 * pulse) : (0.28 + 0.14 * pulse);
  }

  function bossFanLayout(bot, sp, pulse, locked) {
    var eye = bossSpecialEye(bot, bsVecA);
    var dx = bot.bossSpecialAimX - bot.pos.x;
    var dz = bot.bossSpecialAimZ - bot.pos.z;
    var dl = Math.sqrt(dx * dx + dz * dz);
    if (dl < 0.01) { dx = bot.bossSpecialDirX; dz = bot.bossSpecialDirZ; dl = 1; }
    dx /= dl; dz /= dl;
    bot.bossSpecialDirX = dx;
    bot.bossSpecialDirZ = dz;
    var spreadRad = ((sp.spreadDeg || 30) * Math.PI / 180);
    var maxR = sp.range || 38;
    var bVis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    var col = bVis.accentHex || 0xffaa33;
    for (var i = 0; i < 3; i++) {
      var t = i - 1;
      var ang = t * spreadRad;
      var ca = Math.cos(ang), sa = Math.sin(ang);
      var lx = dx * ca - dz * sa;
      var lz = dx * sa + dz * ca;
      var wallD = bossCastWallDist(eye.x, eye.y, eye.z, lx, 0, lz, maxR);
      bsVecD.set(eye.x + lx * wallD, eye.y, eye.z + lz * wallD);
      var line = bossFanLines[i];
      line.material.color.setHex(col);
      line.material.opacity = locked ? (0.8 + 0.2 * pulse) : (0.35 + 0.2 * pulse);
      setBeam(line, eye, bsVecD, locked ? 0.085 : 0.05);
      line.visible = true;
    }
  }

  function updateBossMortarBlasts(bot, sp) {
    var count = Math.min(bossMortarRings.length, sp.count || 4);
    var delays = sp.delays || BOSS_SPECIAL_DEFAULTS.mortar_volley.delays;
    var radius = sp.radius || 4.2;
    var reach = sp.verticalReach || 4.5;
    var el = bot.bossSpecialElapsed;
    var bVis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    var colHex = bVis.primaryHex || 0xff7722;
    for (var i = 0; i < count; i++) {
      if (bot.bossSpecialMortarDetonated[i]) continue;
      var delay = (delays && typeof delays[i] === 'number') ? delays[i] : (0.95 + i * 0.4);
      if (el < delay) continue;
      bot.bossSpecialMortarDetonated[i] = true;
      bossMortarRings[i].visible = false;
      var bx = bot.bossSpecialMortarX[i];
      var by = bot.bossSpecialMortarY[i];
      var bz = bot.bossSpecialMortarZ[i];
      bsVecA.set(bx, by + 0.35, bz);
      spawnExplosion(bsVecA, colHex, 2.4);
      playGameSfx('mortarImpact');
      var pdx = playerPos.x - bx;
      var pdz = playerPos.z - bz;
      var pdist = Math.sqrt(pdx * pdx + pdz * pdz);
      var nearMiss = false;
      if (!playerDead && pdist <= radius && hasLOS(bsVecA, playerPos)) {
        var feetY = playerPos.y - PLAYER_HALF_H;
        var relY = feetY - by;
        if (relY <= reach && relY >= -2.5) {
          var dmgM = Math.round((sp.damage || 18) * (bot.bossDmgMul || 1));
          damagePlayer(dmgM, 'BOSS', bot.pos);
          if (!playerDead) {
            var kbM = sp.knockback || 5;
            var inv = pdist > 0.05 ? 1 / pdist : 0;
            velocity.x += pdx * inv * kbM;
            velocity.z += pdz * inv * kbM;
            velocity.y = Math.max(velocity.y, 3.5);
          }
          addTrauma(0.35);
        } else {
          nearMiss = true;
        }
      } else {
        nearMiss = true;
      }
      if (nearMiss && pdist < radius + 6) addTrauma(0.15);
    }
  }

  function updateBossSpecialTelegraph(bot, sp, teleT) {
    var el = bot.bossSpecialElapsed;
    var pulse = 0.5 + 0.5 * Math.sin(el * 14);
    var bVis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    if (sp.type === 'charge') {
      var lockFrac = (typeof sp.lockFrac === 'number') ? sp.lockFrac : 0.6;
      var lockedC = el >= teleT * lockFrac;
      if (!lockedC) {
        var cdx = playerPos.x - bot.pos.x;
        var cdz = playerPos.z - bot.pos.z;
        var cdl = Math.sqrt(cdx * cdx + cdz * cdz);
        if (cdl > 0.01) {
          bot.bossSpecialDirX = cdx / cdl;
          bot.bossSpecialDirZ = cdz / cdl;
        }
      }
      var len = bossChargeCorridorLen(bot, bot.bossSpecialDirX, bot.bossSpecialDirZ, sp.range || 26);
      layoutBossChargeBand(bot, len, sp, pulse, lockedC);
      bossChargeBand.visible = true;
    } else if (sp.type === 'mortar_volley') {
      var count = Math.min(bossMortarRings.length, sp.count || 4);
      var radius = sp.radius || 4.2;
      for (var mi = 0; mi < count; mi++) {
        if (bot.bossSpecialMortarDetonated[mi]) continue;
        var ring = bossMortarRings[mi];
        ring.position.set(bot.bossSpecialMortarX[mi], bot.bossSpecialMortarY[mi] + 0.1, bot.bossSpecialMortarZ[mi]);
        ring.scale.setScalar(radius * (0.96 + 0.06 * pulse));
        ring.material.opacity = 0.35 + 0.45 * pulse;
        ring.visible = true;
      }
    } else if (sp.type === 'laser_lance') {
      var lockTail = (typeof sp.lockTail === 'number') ? sp.lockTail : 0.4;
      var lockedL = el >= Math.max(0, teleT - lockTail);
      if (!lockedL) {
        bot.bossSpecialAimX = playerPos.x;
        bot.bossSpecialAimY = playerPos.y + 0.15;
        bot.bossSpecialAimZ = playerPos.z;
      }
      var eyeL = bossSpecialEye(bot, bsVecA);
      bsVecB.set(bot.bossSpecialAimX, bot.bossSpecialAimY, bot.bossSpecialAimZ);
      bsVecC.subVectors(bsVecB, eyeL);
      var dlL = bsVecC.length();
      if (dlL < 0.01) bsVecC.set(bot.bossSpecialDirX, 0, bot.bossSpecialDirZ);
      else bsVecC.divideScalar(dlL);
      var maxRL = sp.range || 70;
      var wallDL = bossCastWallDist(eyeL.x, eyeL.y, eyeL.z, bsVecC.x, bsVecC.y, bsVecC.z, maxRL);
      bsVecD.copy(eyeL).addScaledVector(bsVecC, wallDL);
      bossLaserBeam.material.color.setHex(lockedL ? (bVis.accentHex || 0xffffff) : (bVis.primaryHex || 0xff3355));
      bossLaserBeam.material.opacity = lockedL ? (0.85 + 0.15 * pulse) : (0.35 + 0.2 * pulse);
      setBeam(bossLaserBeam, eyeL, bsVecD, lockedL ? 0.11 : 0.055);
      bossLaserBeam.visible = true;
    } else if (sp.type === 'shockwave') {
      var sr = sp.startRadius || 1.5;
      bossWaveRing.position.set(bot.bossSpecialOriginX, bot.bossSpecialOriginFloorY + 0.1, bot.bossSpecialOriginZ);
      bossWaveRing.scale.setScalar(sr * (0.85 + 0.25 * pulse));
      bossWaveRing.material.opacity = 0.45 + 0.4 * pulse;
      bossWaveRing.visible = true;
    } else if (sp.type === 'fan_barrage') {
      var lockTailF = (typeof sp.lockTail === 'number') ? sp.lockTail : 0.3;
      var lockedF = el >= Math.max(0, teleT - lockTailF);
      if (!lockedF) {
        bot.bossSpecialAimX = playerPos.x;
        bot.bossSpecialAimY = playerPos.y + 0.15;
        bot.bossSpecialAimZ = playerPos.z;
      }
      bossFanLayout(bot, sp, pulse, lockedF);
    }
  }

  function bossLaserFire(bot, sp) {
    var bVis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    var accHex = bVis.accentHex || 0xffffff;
    var eye = bossSpecialEye(bot, bsVecA);
    bsVecB.set(bot.bossSpecialAimX, bot.bossSpecialAimY, bot.bossSpecialAimZ);
    bsVecC.subVectors(bsVecB, eye);
    var dl = bsVecC.length();
    if (dl < 0.01) bsVecC.set(bot.bossSpecialDirX, 0, bot.bossSpecialDirZ);
    else bsVecC.divideScalar(dl);
    var maxR = sp.range || 70;
    var wallDist = bossCastWallDist(eye.x, eye.y, eye.z, bsVecC.x, bsVecC.y, bsVecC.z, maxR);
    bsVecD.copy(eye).addScaledVector(bsVecC, wallDist);
    bossLaserBeam.material.color.setHex(accHex);
    bossLaserBeam.material.opacity = 0.95;
    setBeam(bossLaserBeam, eye, bsVecD, Math.max(0.12, sp.beamRadius || 0.16));
    bossLaserBeam.visible = true;
    spawnTracer(eye, bsVecD, accHex, 0.22, 0.28);
    if (!playerDead) {
      var relX = playerPos.x - eye.x;
      var relY = playerPos.y - eye.y;
      var relZ = playerPos.z - eye.z;
      var tProj = relX * bsVecC.x + relY * bsVecC.y + relZ * bsVecC.z;
      var perp = pointSegmentDistance(playerPos, eye, bsVecD);
      if (tProj > 0 && tProj <= wallDist + 0.05 && perp <= (sp.radius || 1.1)) {
        var dmg = Math.round((sp.damage || 22) * (bot.bossDmgMul || 1));
        damagePlayer(dmg, 'BOSS', bot.pos);
        if (!playerDead && sp.knockback) {
          velocity.x += bsVecC.x * sp.knockback;
          velocity.z += bsVecC.z * sp.knockback;
        }
        bsVecB.copy(playerPos);
        spawnExplosion(bsVecB, accHex, 1.6);
      }
    }
    spawnExplosion(bsVecD, accHex, 1.8);
    addTrauma(0.45);
    playGameSfx('bossSlam');
  }

  // One fan-barrage volley: `count` pooled enemy bolts spread horizontally
  // (-spread..+spread around the locked aim azimuth), pitched at the locked aim
  // point. Uses the same pooled bolt path as fireBotBolt -> walls block bolts.
  function bossFanWave(bot, sp) {
    var eye = bossSpecialEye(bot, bsVecA);
    bsVecB.set(bot.bossSpecialAimX, bot.bossSpecialAimY, bot.bossSpecialAimZ);
    bsVecC.subVectors(bsVecB, eye);
    if (bsVecC.lengthSq() < 0.0001) bsVecC.set(bot.bossSpecialDirX, 0, bot.bossSpecialDirZ);
    bsVecC.normalize();
    var baseYaw = Math.atan2(bsVecC.x, bsVecC.z);
    var pitch = Math.asin(Math.max(-0.95, Math.min(0.95, bsVecC.y)));
    var cp = Math.cos(pitch);
    var count = Math.max(1, Math.min(13, sp.count || 7));
    var spreadRad = ((sp.spreadDeg || 30) * Math.PI / 180);
    var dmgBase = (typeof sp.damage === 'number') ? sp.damage : ((bot.cls.boltDamage || 6) * (sp.damageMul || 1.5));
    var dmg = Math.max(1, Math.round(dmgBase * (bot.bossDmgMul || 1)));
    var speed = sp.speed || bot.cls.boltSpeed || 26;
    for (var i = 0; i < count; i++) {
      var t = count > 1 ? (i / (count - 1)) * 2 - 1 : 0;
      var ang = baseYaw + t * spreadRad;
      bsVecD.set(Math.sin(ang) * cp, Math.sin(pitch), Math.cos(ang) * cp);
      spawnPooledBolt(bot, eye, bsVecD, speed, dmg);
    }
    playGameSfx('bossSlam');
    addTrauma(0.2);
  }

  function bossSpecialBeginActive(bot, sp) {
    bot.bossSpecialState = 2;
    bot.bossSpecialActiveTime = 0;
    if (sp.type === 'charge') {
      var spd = sp.speed || 30;
      bot.bossSpecialTimer = Math.max(0.05, sp.duration || 0.55);
      bot.vel.x = bot.bossSpecialDirX * spd;
      bot.vel.z = bot.bossSpecialDirZ * spd;
      bossChargeBand.visible = false;
      playGameSfx('bossSlam');
      addTrauma(0.25);
    } else if (sp.type === 'mortar_volley') {
      var teleT = (typeof sp.telegraph === 'number') ? sp.telegraph : 0.5;
      var delays = sp.delays || BOSS_SPECIAL_DEFAULTS.mortar_volley.delays;
      var lastDelay = teleT + 1.0;
      for (var di = 0; di < delays.length; di++) if (typeof delays[di] === 'number' && delays[di] > lastDelay) lastDelay = delays[di];
      bot.bossSpecialTimer = Math.max(0.05, lastDelay - teleT + 0.04);
    } else if (sp.type === 'laser_lance') {
      bossLaserFire(bot, sp);
      bot.bossSpecialTimer = Math.max(0.05, sp.activeDur || 0.22);
    } else if (sp.type === 'shockwave') {
      var maxR = sp.radius || 26;
      var startR = sp.startRadius || 1.5;
      var speedW = sp.speed || 17;
      bot.bossSpecialWaveRadius = 0;
      bot.bossSpecialTimer = Math.max(0.05, (Math.max(0.1, maxR - startR) / Math.max(1, speedW)) + 0.06);
      bossWaveRing.position.set(bot.bossSpecialOriginX, bot.bossSpecialOriginFloorY + 0.1, bot.bossSpecialOriginZ);
      bossWaveRing.scale.setScalar(startR);
      bossWaveRing.material.opacity = 0.85;
      bossWaveRing.visible = true;
      playGameSfx('bossSlam');
      addTrauma(0.25);
    } else if (sp.type === 'fan_barrage') {
      var waves = Math.max(1, Math.min(4, sp.waves || 2));
      var gap = sp.waveGap || 0.32;
      for (var fi3 = 0; fi3 < bossFanLines.length; fi3++) bossFanLines[fi3].visible = false;
      bossFanWave(bot, sp);
      bot.bossSpecialWavesFired = 1;
      bot.bossSpecialTimer = Math.max(0.05, (waves - 1) * gap + 0.16);
    }
  }

  function updateBossSpecialActive(dt, bot, sp) {
    var el = bot.bossSpecialElapsed;
    if (sp.type === 'charge') {
      var speed = sp.speed || 30;
      var hitRadius = sp.hitRadius || 2.6;
      var blocked = false;
      var bound = ARENA_HALF - 1.0;
      if (Math.abs(bot.pos.x) >= bound || Math.abs(bot.pos.z) >= bound) blocked = true;
      if (!blocked) blocked = bossChargeBlockedAhead(bot, bot.bossSpecialDirX, bot.bossSpecialDirZ);
      var hs = Math.sqrt(bot.vel.x * bot.vel.x + bot.vel.z * bot.vel.z);
      if (!blocked && bot.bossSpecialActiveTime > 0.03 && hs < speed * 0.35) blocked = true;
      if (!bot.bossSpecialHitPlayer && !playerDead) {
        var pdx = playerPos.x - bot.pos.x;
        var pdz = playerPos.z - bot.pos.z;
        var pdist = Math.sqrt(pdx * pdx + pdz * pdz);
        if (pdist <= hitRadius && Math.abs(playerPos.y - bot.pos.y) <= 4.0) {
          var eyeHit = bossSpecialEye(bot, bsVecA);
          if (hasLOS(eyeHit, playerPos)) {
            var dmgC = Math.round((sp.damage || 20) * (bot.bossDmgMul || 1));
            damagePlayer(dmgC, 'BOSS', bot.pos);
            if (!playerDead) {
              var kb = sp.knockback || 9;
              velocity.x += bot.bossSpecialDirX * kb;
              velocity.z += bot.bossSpecialDirZ * kb;
              velocity.y = Math.max(velocity.y, 4.5);
            }
            bot.bossSpecialHitPlayer = true;
          }
        }
      }
      bot.bossSpecialActiveTime += dt;
      if (blocked) {
        var bVisC = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
        bsVecA.set(
          bot.pos.x + bot.bossSpecialDirX * (bot.classScale || 1.5),
          bot.pos.y,
          bot.pos.z + bot.bossSpecialDirZ * (bot.classScale || 1.5)
        );
        spawnExplosion(bsVecA, bVisC.primaryHex || 0xff3355, 2.2);
        addTrauma(0.35);
        playGameSfx('bossSlam');
        bot.vel.x = 0;
        bot.vel.z = 0;
        bot.bossSpecialTimer = 0;
        return;
      }
      bot.bossSpecialTimer -= dt;
      if (bot.bossSpecialTimer <= 0) {
        bot.bossSpecialTimer = 0;
        bot.vel.x = 0;
        bot.vel.z = 0;
      }
    } else if (sp.type === 'mortar_volley') {
      updateBossMortarBlasts(bot, sp);
      bot.bossSpecialTimer -= dt;
    } else if (sp.type === 'laser_lance') {
      bossLaserBeam.material.opacity = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(el * 40));
      bot.bossSpecialTimer -= dt;
      if (bot.bossSpecialTimer <= 0) {
        bot.bossSpecialTimer = 0;
        bossLaserBeam.visible = false;
      }
    } else if (sp.type === 'shockwave') {
      var speedW = sp.speed || 17;
      var maxR = sp.radius || 26;
      var startR = sp.startRadius || 1.5;
      var prevExp = bot.bossSpecialWaveRadius;
      var exp = prevExp + speedW * dt;
      var maxExp = Math.max(0.1, maxR - startR);
      if (exp > maxExp) exp = maxExp;
      bot.bossSpecialWaveRadius = exp;
      var prevR = startR + prevExp;
      var r = startR + exp;
      bossWaveRing.position.set(bot.bossSpecialOriginX, bot.bossSpecialOriginFloorY + 0.1, bot.bossSpecialOriginZ);
      bossWaveRing.scale.setScalar(r);
      bossWaveRing.material.opacity = 0.85 * (1 - 0.55 * (r - startR) / Math.max(0.1, maxR - startR));
      bossWaveRing.visible = true;
      if (!bot.bossSpecialHitPlayer && !playerDead) {
        var wdx = playerPos.x - bot.bossSpecialOriginX;
        var wdz = playerPos.z - bot.bossSpecialOriginZ;
        var hd = Math.sqrt(wdx * wdx + wdz * wdz);
        var lo = (bot.bossSpecialActiveTime <= 0.0001) ? 0 : (prevR - 0.7);
        var hi = r + 0.7;
        if (hd >= lo && hd <= hi) {
          // Jumpable: the ring only hits low targets. Hit requires player feet
          // within 1.25 m of the wave's floor plane AND (grounded OR rising
          // slower than 2 m/s). A normal jump apex (>2 m) clears it; elevated
          // decks also clear it. One hit per cast (`bossSpecialHitPlayer`).
          var feetY = playerPos.y - PLAYER_HALF_H;
          var lowEnough = (feetY - bot.bossSpecialOriginFloorY) < 1.25 && (grounded || velocity.y < 2.0);
          if (lowEnough) {
            var dmgW = Math.round((sp.damage || 16) * (bot.bossDmgMul || 1));
            damagePlayer(dmgW, 'BOSS', bot.pos);
            if (!playerDead) {
              var kbW = sp.knockback || 8;
              if (hd > 0.01) {
                velocity.x += (wdx / hd) * kbW;
                velocity.z += (wdz / hd) * kbW;
              }
              velocity.y = Math.max(velocity.y, 4.0);
            }
            bot.bossSpecialHitPlayer = true;
          }
        }
      }
      bot.bossSpecialActiveTime += dt;
      bot.bossSpecialTimer -= dt;
      if (exp >= maxExp - 0.001 || bot.bossSpecialTimer <= 0) {
        bot.bossSpecialTimer = 0;
        bossWaveRing.visible = false;
      }
    } else if (sp.type === 'fan_barrage') {
      var waves = Math.max(1, Math.min(4, sp.waves || 2));
      var gap = sp.waveGap || 0.32;
      var teleT = Math.max(0.05, (typeof sp.telegraph === 'number') ? sp.telegraph : 0.85);
      while (bot.bossSpecialWavesFired < waves && el >= teleT + bot.bossSpecialWavesFired * gap) {
        bossFanWave(bot, sp);
        bot.bossSpecialWavesFired += 1;
      }
      bot.bossSpecialTimer -= dt;
    }
  }

  function updateBossSpecial(dt, bot) {
    if (!bot || !bot.alive || gameMode !== 'arena' || bossCutsceneT > 0) {
      clearBossSpecialState(bot);
      return;
    }
    var sp = bot.bossSpecialSpec || bossSpecialSpecFor(bot, bot.bossSpecialKind);
    if (!sp || !bot.bossSpecialKind) {
      clearBossSpecialState(bot);
      return;
    }
    bot.bossSpecialElapsed += dt;
    if (bot.bossSpecialState === 1) {
      var teleT = Math.max(0.05, (typeof sp.telegraph === 'number') ? sp.telegraph : 0.8);
      updateBossSpecialTelegraph(bot, sp, teleT);
      if (sp.type === 'mortar_volley') updateBossMortarBlasts(bot, sp);
      bot.bossSpecialTimer -= dt;
      if (bot.bossSpecialTimer <= 0) {
        bot.bossSpecialTimer = 0;
        bossSpecialBeginActive(bot, sp);
      }
      return;
    }
    if (bot.bossSpecialState === 2) {
      if (bot.bossSpecialTimer > 0) {
        updateBossSpecialActive(dt, bot, sp);
      } else {
        bot.bossSpecialRecoverTimer -= dt;
        if (bot.bossSpecialRecoverTimer <= 0) endBossSpecial(bot, sp);
      }
    }
  }

  function bossSpecialReadyToCast(bot, sp, flatDist) {
    if (!sp) return false;
    var minR = (typeof sp.minRange === 'number') ? sp.minRange : 0;
    var maxR = (typeof sp.maxRange === 'number') ? sp.maxRange : 999;
    if (flatDist < minR || flatDist > maxR) return false;
    if (sp.type === 'charge' || sp.type === 'laser_lance' || sp.type === 'fan_barrage') {
      var eye = bossSpecialEye(bot, bsVecA);
      if (!hasLOS(eye, playerPos)) return false;
    }
    return true;
  }

  // Runtime auto-cast gate (called from the bot loop while the special is idle).
  function tryStartAutoBossSpecial(bot) {
    if (!bot || !bot.isBoss || !bot.alive) return false;
    if (gameMode !== 'arena' || bossCutsceneT > 0 || playerDead) return false;
    if (bot.bossSpecialState !== 0 || bot.bossSlamState !== 0) return false;
    if ((bot.bossSpecialCd || 0) > 0) return false;
    if (!attacksAllowed()) return false;
    var sp = bossSpecialConfig(bot);
    if (!bossSpecialUnlocked(bot, sp)) return false;
    var dx = playerPos.x - bot.pos.x;
    var dz = playerPos.z - bot.pos.z;
    var flatDist = Math.sqrt(dx * dx + dz * dz);
    if (!bossSpecialReadyToCast(bot, sp, flatDist)) return false;
    return startBossSpecial(bot, sp.type);
  }

  function startBossSpecial(bot, type) {
    if (!bot || !bot.isBoss || !bot.alive) return false;
    var sp = bossSpecialSpecFor(bot, type);
    if (!sp) return false;
    clearBossSpecialVisuals();
    resetBossSpecialFields(bot);
    bot.bossSpecialSpec = sp;
    bot.bossSpecialKind = sp.type;
    bot.bossSpecialState = 1;
    bot.bossSpecialElapsed = 0;
    bot.bossSpecialTimer = Math.max(0.05, (typeof sp.telegraph === 'number') ? sp.telegraph : 0.8);
    bot.bossSpecialRecoverTimer = Math.max(0, (typeof sp.recover === 'number') ? sp.recover : 0.55);
    bot.bossSpecialHitPlayer = false;
    bot.bossSpecialActiveTime = 0;
    bot.bossSpecialWavesFired = 0;
    bot.bossSpecialWaveRadius = 0;
    var bVis = (bot.cls && bot.cls.visual) ? bot.cls.visual : BOSS_DEFAULT_VISUAL;
    var colHex = bVis.primaryHex || 0xff3355;
    var floorY = bossSpecialFloorY(bot);
    bot.bossSpecialOriginX = bot.pos.x;
    bot.bossSpecialOriginY = bot.pos.y;
    bot.bossSpecialOriginZ = bot.pos.z;
    bot.bossSpecialOriginFloorY = floorY;
    bot.bossSpecialAimX = playerPos.x;
    bot.bossSpecialAimY = playerPos.y + 0.15;
    bot.bossSpecialAimZ = playerPos.z;
    var dx = playerPos.x - bot.pos.x;
    var dz = playerPos.z - bot.pos.z;
    var dl = Math.sqrt(dx * dx + dz * dz);
    if (dl > 0.01) {
      bot.bossSpecialDirX = dx / dl;
      bot.bossSpecialDirZ = dz / dl;
    } else {
      bot.bossSpecialDirX = Math.sin(bot.group.rotation.y || 0);
      bot.bossSpecialDirZ = Math.cos(bot.group.rotation.y || 0);
      if (bot.bossSpecialDirX === 0 && bot.bossSpecialDirZ === 0) bot.bossSpecialDirZ = 1;
    }
    if (sp.type === 'charge') {
      bossChargeBand.material.color.setHex(colHex);
    } else if (sp.type === 'mortar_volley') {
      var count = Math.min(bossMortarRings.length, sp.count || 4);
      var offsets = sp.offsets || BOSS_SPECIAL_DEFAULTS.mortar_volley.offsets;
      var feetY = playerPos.y - PLAYER_HALF_H;
      for (var mi = 0; mi < bossMortarRings.length; mi++) {
        bot.bossSpecialMortarDetonated[mi] = true;
        bossMortarRings[mi].visible = false;
      }
      for (var bi3 = 0; bi3 < count; bi3++) {
        var off = offsets[bi3] || [0, 0];
        var tx = playerPos.x + off[0];
        var tz = playerPos.z + off[1];
        var lim = ARENA_HALF - 1.5;
        if (tx > lim) tx = lim; else if (tx < -lim) tx = -lim;
        if (tz > lim) tz = lim; else if (tz < -lim) tz = -lim;
        var ty = findDropSurfaceY(tx, tz, feetY + 0.6);
        bot.bossSpecialMortarX[bi3] = tx;
        bot.bossSpecialMortarY[bi3] = ty;
        bot.bossSpecialMortarZ[bi3] = tz;
        bot.bossSpecialMortarDetonated[bi3] = false;
        var ring = bossMortarRings[bi3];
        ring.material.color.setHex(colHex);
        ring.position.set(tx, ty + 0.1, tz);
        ring.scale.setScalar(sp.radius || 4.2);
        ring.material.opacity = 0.45;
        ring.visible = true;
      }
    } else if (sp.type === 'laser_lance') {
      bossLaserBeam.material.color.setHex(colHex);
    } else if (sp.type === 'shockwave') {
      var sr = sp.startRadius || 1.5;
      bossWaveRing.material.color.setHex(colHex);
      bossWaveRing.position.set(bot.bossSpecialOriginX, floorY + 0.1, bot.bossSpecialOriginZ);
      bossWaveRing.scale.setScalar(sr);
      bossWaveRing.material.opacity = 0.6;
      bossWaveRing.visible = true;
    }
    // Lay out initial telegraph visuals immediately so state() right after the
    // cast already reports the telegraph meshes.
    updateBossSpecialTelegraph(bot, sp, bot.bossSpecialTimer);
    playGameSfx('bossPhase');
    addKillfeed('BOSS SPECIAL — ' + (sp.name || String(sp.type).toUpperCase()));
    showToast((sp.name || 'BOSS SPECIAL') + ' — ' + (sp.hint || 'MOVE'));
    addTrauma(0.15);
    updateBossHUD();
    return true;
  }

  function bossEscortClass(label, colorHex, cssHex) {
    var base = BOT_CLASSES[2];
    var out = {};
    for (var bk in base) if (Object.prototype.hasOwnProperty.call(base, bk)) out[bk] = base[bk];
    out.name = label;
    out.hp = 70;
    out.scale = 0.9;
    out.color = colorHex;
    out.css = cssHex;
    out.speedMul = 1.02;
    out.range = 10;
    out.boltDamage = 3;
    out.burst = 2;
    out.burstPause = 1.35;
    return out;
  }

  var bossAddSerial = 0;

  function spawnBossAdds(boss, count) {
    if (!boss || !boss.alive || !count) return;
    var prof = bossProfileFor(boss);
    var labels = ['ESCORT A', 'ESCORT B', 'ESCORT C'];
    for (var bai = 0; bai < count; bai++) {
      var ang = (bai / count) * Math.PI * 2 + Math.PI * 0.25;
      var dist = 5.5 + bai * 1.5;
      var ax = boss.pos.x + Math.sin(ang) * dist;
      var az = boss.pos.z + Math.cos(ang) * dist;
      var ay = boss.pos.y + 0.6;
      var addPos = new THREE.Vector3(ax, ay, az);
      var addCls = bossEscortClass(labels[bai % labels.length], 0xffa54d, '#ffa54d');
      var add = botAddPool[addCls.name] || null;
      if (add) {
        delete botAddPool[addCls.name];
        reactivatePooledBot(add, computeBotStats(addCls, difficultyPref), addPos, false);
      } else {
        add = createBot(100 + (bossAddSerial++), addCls, addPos);
      }
      add.isBoss = false;
      add.bossSpawn = null;
      add.isAdd = true;
      add.addOfBoss = true;
      add.pendingAddRemoval = false;
      add.bossProfile = null;
      bots.push(add);
      spawnExplosion(addPos, 0xffa54d, 1.2);
    }
    refreshWeaponTargets();
    addKillfeed('BOSS DEPLOYS ' + count + ' ESCORT' + (count > 1 ? 'S' : ''));
  }

  function stripMeshRefs(arr, meshes) {
    var out = [];
    for (var smi = 0; smi < arr.length; smi++) {
      var keep = true;
      for (var smj = 0; smj < meshes.length; smj++) {
        if (arr[smi] === meshes[smj]) { keep = false; break; }
      }
      if (keep) out.push(arr[smi]);
    }
    return out;
  }

  function botSurfaceMeshes(bot) {
    var meshes = [];
    for (var bsm = 0; bsm < bot.parts.length; bsm++) {
      meshes.push(bot.parts[bsm].mesh);
      var bss = bot.parts[bsm].grappleMeshes || [];
      for (var bsj = 0; bsj < bss.length; bsj++) meshes.push(bss[bsj]);
    }
    return meshes;
  }

  // Detach a pooled bot from the scene and hit-testing lists. Its geometry and
  // materials live in shared caches, so nothing is disposed.
  function parkBot(bot) {
    if (!bot) return;
    var meshes = botSurfaceMeshes(bot);
    botPartMeshes = stripMeshRefs(botPartMeshes, meshes);
    grappleTargets = stripMeshRefs(grappleTargets, meshes);
    botGrappleMeshes = stripMeshRefs(botGrappleMeshes, meshes);
    for (var phk = 0; phk < hooks.length; phk++) {
      if (hooks[phk].attachedBot === bot) releaseHook(phk);
    }
    if (bot.ropeMesh) bot.ropeMesh.visible = false;
    if (bot.teleMesh) bot.teleMesh.visible = false;
    if (bot.hullHolder) bot.hullHolder.visible = false;
    if (bot.group) scene.remove(bot.group);
    if (bot.ropeMesh) scene.remove(bot.ropeMesh);
    if (bot.teleMesh) scene.remove(bot.teleMesh);
    if (bot.hullHolder) scene.remove(bot.hullHolder);
  }

  // Reset a previously parked boss/escort bot into a fresh active state.
  function reactivatePooledBot(bot, cls, spawnPos, isBoss) {
    bot.cls = cls;
    bot.className = cls.name;
    bot.classColor = cls.color;
    bot.classCss = cls.css;
    bot.baseColor = cls.color;
    bot.classScale = cls.scale;
    bot.isBoss = !!isBoss;
    bot.isAdd = !isBoss;
    bot.addOfBoss = !isBoss;
    bot.pendingBossRemoval = false;
    bot.pendingAddRemoval = false;
    bot.bossProfile = null;
    bot.bossPhase = 1;
    bot.bossSlamState = 0;
    bot.bossSlamTimer = 0;
    bot.bossSlamCd = 0;
    bot.bossSlamRadius = 0;
    bot.bossAddsSpawned = 0;
    bot.bossGrowthStacks = 0;
    bot.bossGrowthTimer = 0;
    bot.bossDmgMul = 1;
    resetBossSpecialFields(bot);
    bot.bossAutoSpec = null;
    if (isBoss) clearBossSpecialVisuals();
    bot.hp = cls.hp;
    bot.maxHp = cls.hp;
    bot.alive = true;
    bot.ragdollTimer = 0;
    bot.flashTimer = 0;
    bot.burstLeft = 0;
    bot.burstTimer = 0;
    bot.burstPause = 0.8 + Math.random() * 1.2;
    bot.strafeDir = Math.random() < 0.5 ? -1 : 1;
    bot.strafeFlipAt = simNow + 1.2 + Math.random() * 1.2;
    bot.lastSeenAt = -9999;
    bot.jumpTimer = 1.0 + Math.random() * 3;
    bot.evadeCooldown = 0;
    bot.stuckTimer = 0;
    bot.healTimer = 3 + Math.random() * 3;
    bot.grappleTimer = 4 + Math.random() * 5;
    bot.grappleActive = false;
    bot.grappleTime = 0;
    bot.sniperState = 0;
    bot.sniperTimer = 0;
    bot.sniperCooldown = (cls.name === 'Sniper' ? 6 : 1.5);
    bot.losCacheAt = -9999;
    bot.losCacheOk = false;
    bot.aimLosCacheAt = -9999;
    bot.aimLosCacheOk = false;
    bot.grounded = false;
    bot.pos.copy(spawnPos);
    bot.vel.set(0, 0, 0);
    if (bot.lastKnownPlayerPos) bot.lastKnownPlayerPos.copy(spawnPos);
    bot.moveGoalUntil = -9999;
    if (bot.moveGoal) bot.moveGoal.set(spawnPos.x, 1.5, spawnPos.z);
    if (isBoss) {
      if (bot.bossSpawn) bot.bossSpawn.copy(spawnPos); else bot.bossSpawn = spawnPos.clone();
    } else {
      bot.bossSpawn = null;
    }
    bot.group.position.copy(spawnPos);
    bot.group.rotation.set(0, 0, 0);
    bot.group.scale.setScalar(cls.scale);
    resetBotAnim(bot);
    bot.group.visible = true;
    for (var pi = 0; pi < bot.parts.length; pi++) {
      var p = bot.parts[pi];
      p.mesh.position.copy(p.restPos);
      p.mesh.rotation.set(0, 0, 0);
      p.vel.set(0, 0, 0);
      p.ang.set(0, 0, 0);
    }
    if (bot.hullHolder) {
      bot.hullHolder.position.set(spawnPos.x, spawnPos.y + 2.3 * cls.scale, spawnPos.z);
      bot.hullHolder.visible = false;
    }
    if (bot.ropeMesh) bot.ropeMesh.visible = false;
    if (bot.teleMesh) bot.teleMesh.visible = false;
    var meshes = botSurfaceMeshes(bot);
    var cast = (QUALITY_TIERS[currentTier] || QUALITY_TIERS.high).botPartsCastShadow;
    var lowNow = tierUsesLambert(currentTier);
    for (var mi = 0; mi < meshes.length; mi++) {
      var mm = meshes[mi];
      if (mm.userData.stdMat) {
        mm.material = lowNow ? lambertForMat(mm.userData.stdMat, mm.userData.isTrim) : mm.userData.stdMat;
      }
      mm.castShadow = cast;
      if (botPartMeshes.indexOf(mm) < 0) botPartMeshes.push(mm);
      if (grappleTargets.indexOf(mm) < 0) grappleTargets.push(mm);
      if (botGrappleMeshes.indexOf(mm) < 0) botGrappleMeshes.push(mm);
    }
    scene.add(bot.group);
    if (bot.ropeMesh) scene.add(bot.ropeMesh);
    if (bot.teleMesh) scene.add(bot.teleMesh);
    if (bot.hullHolder) scene.add(bot.hullHolder);
  }

  function removeAddBot(bot) {
    if (!bot) return;
    var idx = bots.indexOf(bot);
    if (idx >= 0) bots.splice(idx, 1);
    parkBot(bot);
    if (bot.className && !botAddPool[bot.className]) botAddPool[bot.className] = bot;
    refreshWeaponTargets();
  }

  function removeAllAddBots() {
    for (var rai = bots.length - 1; rai >= 0; rai--) {
      if (bots[rai] && bots[rai].isAdd) removeAddBot(bots[rai]);
    }
  }

  function advanceBossPhaseIfNeeded(bot) {
    if (!bot || !bot.isBoss || !bot.alive) return;
    var prof = bossProfileFor(bot);
    var phases = Math.max(1, prof.phases || 1);
    var thresholds = prof.thresholds || [];
    while (bot.bossPhase < phases) {
      var th = thresholds[bot.bossPhase - 1];
      if (typeof th !== 'number') break;
      if ((bot.hp / bot.maxHp) > th) break;
      bot.bossPhase += 1;
      var atk = prof.attack || BOSS_DEFAULT_PROFILE.attack;
      bossShockMesh.position.set(bot.pos.x, bot.pos.y - bot.classScale + 0.2, bot.pos.z);
      bossShockMesh.scale.setScalar(1);
      bossShockMesh.material.opacity = 0.9;
      bossShockT = 0.7;
      bossShockMesh.visible = true;
      addTrauma(0.5);
      playGameSfx('bossPhase');
      addKillfeed('BOSS PHASE ' + bot.bossPhase);
      showToast('BOSS PHASE ' + bot.bossPhase + ' — IT IS ANGRY');
      bot.bossSlamCd = Math.min(bot.bossSlamCd, 1.2);
      var enr = prof.enrage;
      if (enr && enr.onPhase === bot.bossPhase) {
        bot.cls.speedMul *= (enr.speedMul || 1);
        bot.cls.burstPause *= (enr.burstCooldownMul || 1);
      }
      var adds = prof.adds;
      if (adds && adds.atPhase === bot.bossPhase && adds.count > 0) {
        spawnBossAdds(bot, adds.count);
      }
    }
    updateBossHUD();
  }

  function setBossCutsceneVisuals(on) {
    try {
      if (document.body && document.body.classList) document.body.classList.toggle('boss-cutscene', on);
    } catch (eBossCut) { /* cosmetic */ }
    if (bossBannerEl && bossBannerEl.classList) bossBannerEl.classList.toggle('show', on);
  }
  function finishBossCutscene() {
    bossCutsceneT = 0;
    setBossCutsceneVisuals(false);
    camera.fov = settingsFov;
    camera.updateProjectionMatrix();
    if (bossBot) {
      bossBot.pos.y = bossBot.cutToY;
      bossBot.vel.set(0, 0, 0);
      bossBot.group.position.copy(bossBot.pos);
      spawnExplosion(bossBot.pos, 0xff3355, 3);
      spawnExplosion(bossBot.pos, 0xffaa33, 2);
      bossShockMesh.position.set(bossBot.pos.x, bossBot.pos.y - bossBot.classScale + 0.35, bossBot.pos.z);
      bossShockT = 0.7;
      bossShockMesh.visible = true;
    }
    addTrauma(0.7);
    playGameSfx('bossLanding');
    showToast('BOSS UNIT — DOWN IT FOR +40 SCRAP');
    updateBossHUD();
  }
  function updateBossCutscene(dt) {
    if (bossShockT > 0) {
      bossShockT -= dt;
      var shockP = 1 - Math.max(0, bossShockT) / 0.7;
      bossShockMesh.scale.setScalar(1 + shockP * 16);
      bossShockMesh.material.opacity = 0.85 * (1 - shockP);
      bossShockMesh.visible = bossShockT > 0;
    }
    if (bossCutsceneT <= 0) return;
    bossCutsceneT -= dt;
    if (bossBot) {
      var p = 1 - Math.max(0, bossCutsceneT) / BOSS_CUTSCENE_LEN;
      bossBot.pos.y = bossBot.cutFromY + (bossBot.cutToY - bossBot.cutFromY) * (p * p);
      bossBot.vel.set(0, 0, 0);
      bossBot.group.position.copy(bossBot.pos);
      if (Math.random() < 0.55) {
        tmpVecD.copy(bossBot.pos);
        tmpVecD.y -= 1.7 * bossBot.classScale;
        spawnExplosion(tmpVecD, 0xff7733, 0.8);
      }
    }
    if (bossCutsceneT <= 0) finishBossCutscene();
  }
  // ---- Boss drop reward (temporary superweapon OR a regular weapon) ----
  // Rolled when the boss dies (triggerBotRagdoll), spawned where the boss is
  // removed (removeBossBot). One active drop at a time; TTL + blink; cleared on
  // collect, expiry, resetGame and arena switches. Guaranteed drop on the
  // scripted boss enemy (no RNG drought), per Flukz / Kotaku power-weapon rules.
  var bossDrop = null;
  var bossDropRoll = null;
  function rollBossDrop(bot) {
    var chance = 0.5;
    var prof = bot ? bot.bossProfile : null;
    if (prof && prof.reward && typeof prof.reward.superChance === 'number') chance = prof.reward.superChance;
    var kind = (Math.random() < chance) ? 'super' : 'weapon';
    var pool = (kind === 'super') ? SUPER_WEAPON_IDS : NORMAL_DROP_IDS;
    var type = pool[Math.floor(Math.random() * pool.length) % pool.length];
    bossDropRoll = { kind: kind, type: type };
  }
  function findDropSurfaceY(x, z, fallbackY) {
    var cols = collidersInXZRange(x - 0.4, x + 0.4, z - 0.4, z + 0.4);
    var best = null;
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      if (!c || c.enabled === false) continue;
      if (x < c.minX || x > c.maxX || z < c.minZ || z > c.maxZ) continue;
      if (c.maxY <= fallbackY + 0.6 && (best === null || c.maxY > best)) best = c.maxY;
    }
    if (best !== null) return best + 0.03;
    var v = ARENA_VARIANTS[activeArenaVariantId];
    if (v && v.islands) return fallbackY;
    return 0.03;
  }
  function spawnBossDrop(kind, type, x, y, z) {
    clearBossDrop();
    var w = WEAPONS[type];
    if (!w) return null;
    var isSuper = (kind === 'super');
    var grp = buildPickupIcon(type, isSuper ? 0xffc83d : w.color);
    grp.scale.setScalar(1.35);
    var baseY = y + 1.05;
    grp.position.set(x, baseY, z);
    scene.add(grp);
    bossDrop = { kind: isSuper ? 'super' : 'weapon', type: type, mesh: grp, x: x, y: y, z: z, baseY: baseY, ttl: BOSS_DROP_TTL };
    playGameSfx('drop');
    addKillfeed('BOSS DROP — ' + w.name.toUpperCase());
    setStatus((isSuper ? 'BOSS SUPERWEAPON: ' : 'BOSS DROP: ') + w.name + ' — grab it!');
    return bossDrop;
  }
  function clearBossDrop() {
    if (!bossDrop) return;
    var m = bossDrop.mesh;
    bossDrop = null;
    if (!m) return;
    scene.remove(m);
    m.traverse(function (o) {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      if (o.material && o.material.dispose) o.material.dispose();
    });
  }
  function collectBossDrop() {
    if (!bossDrop) return;
    var d = bossDrop;
    var type = d.type, kind = d.kind;
    var w = WEAPONS[type];
    var nm = w ? w.name : type;
    clearBossDrop();
    if (kind === 'super') {
      if (equipSuperWeapon(type)) {
        addKillfeed('SUPERWEAPON — ' + nm.toUpperCase());
        setStatus(nm + ' online — temporary superweapon!');
      }
    } else {
      ownedWeapons[type] = true;
      ammoStore[type] = w ? w.maxAmmo : 0;
      equipWeapon(type);
      addKillfeed('BOSS DROP — ' + nm.toUpperCase());
      setStatus('Picked up ' + nm + ' from the boss!');
    }
    playGameSfx('pickup');
    incrementStat('pickups', 1);
  }
  function updateBossDrop(dt) {
    if (!bossDrop) return;
    if (gameMode !== 'arena') { clearBossDrop(); return; }
    bossDrop.ttl -= dt;
    if (bossDrop.ttl <= 0) { clearBossDrop(); setStatus('Boss drop expired'); return; }
    var m = bossDrop.mesh;
    m.rotation.y += 1.5 * dt;
    m.position.y = bossDrop.baseY + Math.sin(simNow * 2.4) * 0.16;
    m.visible = bossDrop.ttl > 5 || (Math.floor(bossDrop.ttl * 6) % 2) === 0;
    var dx = playerPos.x - bossDrop.x;
    var dz = playerPos.z - bossDrop.z;
    var dy = playerPos.y - bossDrop.y;
    if (dx * dx + dz * dz < 4.84 && Math.abs(dy) < 3.2) collectBossDrop();
  }

  function removeBossBot() {
    if (!bossBot) return;
    var b = bossBot;
    var bpos = b.pos.clone();
    bossBot = null;
    setBossHudVisible(false);
    bossSlamRing.visible = false;
    clearBossSpecialState(b);
    removeAllAddBots();
    if (bossCutsceneT > 0) {
      bossCutsceneT = 0;
      setBossCutsceneVisuals(false);
    }
    for (var rbi4 = bots.length - 1; rbi4 >= 0; rbi4--) {
      if (bots[rbi4] === b) bots.splice(rbi4, 1);
    }
    parkBot(b);
    if (!botPoolBoss) botPoolBoss = b;
    refreshWeaponTargets();
    var dropKind = bossDropRoll ? bossDropRoll.kind : null;
    var dropType = bossDropRoll ? bossDropRoll.type : null;
    bossDropRoll = null;
    if (dropKind && dropType && gameMode === 'arena' && !tutorialActive) {
      spawnBossDrop(dropKind, dropType, bpos.x, findDropSurfaceY(bpos.x, bpos.z, bpos.y), bpos.z);
    }
    scheduleBoss();
  }

  // Reusable sniper target ring shown at the telegraph aim point during charge
  var sniperTargetRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.9, 0.06, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0.85 })
  );
  sniperTargetRing.rotation.x = -Math.PI / 2;
  sniperTargetRing.visible = false;
  scene.add(sniperTargetRing);

  // --- Gauntlet husk cores + sentries (built per course into course groups) ---
  var coreGlowGeom = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  var coreCapGeom = new THREE.BoxGeometry(1.7, 0.18, 1.7);
  var coreBeaconGeom = new THREE.CylinderGeometry(0.18, 0.18, 12, 10);
  var coreBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff7722, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  var coreRaycastNoop = function () {};
  var huskCores = [];
  var sentryTmpA = new THREE.Vector3();
  var sentryTmpB = new THREE.Vector3();
  var sentryBaseGeom = new THREE.BoxGeometry(1.2, 0.5, 1.2);
  var sentryTorsoGeom = new THREE.BoxGeometry(0.9, 0.9, 0.9);
  var sentryHeadGeom = new THREE.BoxGeometry(0.62, 0.5, 0.62);
  var sentryVisorGeom = new THREE.BoxGeometry(0.5, 0.16, 0.05);
  var sentryBarrelGeom = new THREE.CylinderGeometry(0.09, 0.11, 0.85, 10);

  function buildCore(posArr, parentGroup, courseIdx, localIdx) {
    var cGroup = new THREE.Group();
    cGroup.position.set(posArr[0], posArr[1], posArr[2]);
    var glowMat = new THREE.MeshStandardMaterial({ color: 0x2a1206, emissive: 0xff7722, emissiveIntensity: 1.5, roughness: 0.35 });
    var chassisMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.6, metalness: 0.4 });
    var glowMesh = new THREE.Mesh(coreGlowGeom, glowMat);
    var capTop = new THREE.Mesh(coreCapGeom, chassisMat);
    capTop.position.y = 0.84;
    capTop.castShadow = true;
    capTop.receiveShadow = true;
    var capBottom = new THREE.Mesh(coreCapGeom, chassisMat);
    capBottom.position.y = -0.84;
    capBottom.castShadow = true;
    capBottom.receiveShadow = true;
    var beaconMesh = new THREE.Mesh(coreBeaconGeom, coreBeaconMat);
    cGroup.add(glowMesh);
    cGroup.add(capTop);
    cGroup.add(capBottom);
    cGroup.add(beaconMesh);
    var coreObj = {
      idx: localIdx,
      courseIdx: courseIdx,
      group: cGroup,
      glowMesh: glowMesh,
      glowMat: glowMat,
      chassisMat: chassisMat,
      beaconMesh: beaconMesh,
      meshes: [glowMesh, capTop, capBottom],
      pos: new THREE.Vector3(posArr[0], posArr[1], posArr[2]),
      baseY: posArr[1],
      hp: 30,
      alive: true,
      flashTimer: 0
    };
    glowMesh.userData.coreRef = coreObj;
    capTop.userData.coreRef = coreObj;
    capBottom.userData.coreRef = coreObj;
    glowMesh.userData.origRaycast = glowMesh.raycast;
    capTop.userData.origRaycast = capTop.raycast;
    capBottom.userData.origRaycast = capBottom.raycast;
    parentGroup.add(cGroup);
    huskCores.push(coreObj);
    return coreObj;
  }

  function buildSentry(course, courseIdx) {
    var sp = course.sentryPos;
    var sGroup = new THREE.Group();
    sGroup.position.set(sp[0], sp[1], sp[2]);
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x232b3a, roughness: 0.55, metalness: 0.45 });
    var baseM = new THREE.Mesh(sentryBaseGeom, darkMat);
    baseM.position.y = 0.25;
    baseM.castShadow = true;
    baseM.receiveShadow = true;
    var torsoM = new THREE.Mesh(sentryTorsoGeom, darkMat);
    torsoM.position.y = 0.95;
    torsoM.castShadow = true;
    torsoM.receiveShadow = true;
    sGroup.add(baseM);
    sGroup.add(torsoM);
    var yawGroup = new THREE.Group();
    yawGroup.position.y = 1.55;
    sGroup.add(yawGroup);
    var headM = new THREE.Mesh(sentryHeadGeom, darkMat);
    headM.castShadow = true;
    yawGroup.add(headM);
    var visorMat = new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0xff3355, emissiveIntensity: 0.6, roughness: 0.4 });
    var visorM = new THREE.Mesh(sentryVisorGeom, visorMat);
    visorM.position.set(0, 0.02, 0.33);
    yawGroup.add(visorM);
    var pitchGroup = new THREE.Group();
    pitchGroup.position.set(0, -0.08, 0.2);
    yawGroup.add(pitchGroup);
    var barrelM = new THREE.Mesh(sentryBarrelGeom, darkMat);
    barrelM.rotation.x = Math.PI / 2;
    barrelM.position.z = 0.45;
    pitchGroup.add(barrelM);
    var muzzleObj = new THREE.Object3D();
    muzzleObj.position.set(0, 0, 0.9);
    pitchGroup.add(muzzleObj);
    var sentryObj = {
      courseIdx: courseIdx,
      group: sGroup,
      yawGroup: yawGroup,
      pitchGroup: pitchGroup,
      visorMat: visorMat,
      darkMat: darkMat,
      muzzleObj: muzzleObj,
      pos: new THREE.Vector3(sp[0], sp[1], sp[2]),
      hp: 30,
      alive: true,
      state: 0,
      timer: 0,
      cooldown: 1.2,
      losCacheAt: -9999,
      losCacheOk: false,
      lastBoltToastAt: -9999,
      flashTimer: 0,
      meshes: [baseM, torsoM, headM, visorM, barrelM]
    };
    for (var smi = 0; smi < sentryObj.meshes.length; smi++) {
      sentryObj.meshes[smi].userData.sentryRef = sentryObj;
      sentryObj.meshes[smi].userData.origRaycast = sentryObj.meshes[smi].raycast;
    }
    course.group.add(sGroup);
    course.sentry = sentryObj;
    return sentryObj;
  }

  for (var gci = 0; gci < RUN_COURSES.length; gci++) {
    var gCourse = RUN_COURSES[gci];
    for (var gki = 0; gki < gCourse.corePositions.length; gki++) {
      gCourse.cores.push(buildCore(gCourse.corePositions[gki], gCourse.group, gci, gki));
    }
    if (gCourse.sentryPos) buildSentry(gCourse, gci);
  }

  // --- Pursuit Escape spider drones (pool of 5; no-death speed scrambles, never hull damage) ---
  var PURSUIT_DRONE_SPEED = 7.5;
  var PURSUIT_LUNGE_SPEED = 10;
  // Guard/wave spawn points + respawn candidates live per route on PURSUIT_ROUTES[].triggers
  var pursuitToastWoke = false;
  var spiderChassisGeom = new THREE.BoxGeometry(0.9, 0.5, 1.15);
  var spiderPlateGeom = new THREE.BoxGeometry(0.66, 0.16, 0.8);
  var spiderHeadGeom = new THREE.BoxGeometry(0.62, 0.42, 0.5);
  var spiderEyeGeom = new THREE.BoxGeometry(0.5, 0.1, 0.06);
  var spiderLegGeom = new THREE.BoxGeometry(0.09, 0.62, 0.09);
  var spiderFootGeom = new THREE.BoxGeometry(0.16, 0.06, 0.2);
  var spiderAntGeom = new THREE.CylinderGeometry(0.025, 0.025, 0.7, 6);
  var spiderTipGeom = new THREE.SphereGeometry(0.07, 8, 6);
  var spiderBodyMat = new THREE.MeshStandardMaterial({ color: 0x3b334e, roughness: 0.55, metalness: 0.5 });
  var spiderDarkMat = new THREE.MeshStandardMaterial({ color: 0x1f1b2c, roughness: 0.6, metalness: 0.45 });

  function setDroneRaycast(drone, on) {
    for (var srmi = 0; srmi < drone.meshes.length; srmi++) {
      var srm = drone.meshes[srmi];
      srm.raycast = on ? (srm.userData.origRaycast || srm.raycast) : coreRaycastNoop;
    }
  }

  function resetDroneParts(drone) {
    for (var rpi3 = 0; rpi3 < drone.parts.length; rpi3++) {
      var rp = drone.parts[rpi3];
      if (rp.mesh.parent !== rp.parent) rp.parent.add(rp.mesh);
      rp.mesh.position.copy(rp.homePos);
      rp.mesh.rotation.set(rp.homeRot.x, rp.homeRot.y, rp.homeRot.z);
      rp.vel.set(0, 0, 0);
      rp.ang.set(0, 0, 0);
    }
    for (var lpi3 = 0; lpi3 < drone.legPivots.length; lpi3++) {
      drone.legPivots[lpi3].rotation.set(0, 0, 0);
    }
  }

  function makeSpiderDrone(idx) {
    var dGroup = new THREE.Group();
    var dEyeMat = new THREE.MeshStandardMaterial({ color: 0x1a0505, emissive: 0xff4422, emissiveIntensity: 2.2, roughness: 0.4 });
    var dMeshes = [];
    var dParts = [];
    var dLegPivots = [];
    function dAddPart(mesh, scatter) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      dMeshes.push(mesh);
      if (scatter) {
        dParts.push({
          mesh: mesh,
          parent: mesh.parent,
          homePos: mesh.position.clone(),
          homeRot: new THREE.Euler(mesh.rotation.x, mesh.rotation.y, mesh.rotation.z),
          vel: new THREE.Vector3(),
          ang: new THREE.Vector3()
        });
      }
      return mesh;
    }
    var chassis = dAddPart(new THREE.Mesh(spiderChassisGeom, spiderBodyMat), true);
    dGroup.add(chassis);
    var plate = dAddPart(new THREE.Mesh(spiderPlateGeom, spiderDarkMat), false);
    plate.position.set(0, 0.32, -0.08);
    dGroup.add(plate);
    var head = dAddPart(new THREE.Mesh(spiderHeadGeom, spiderDarkMat), true);
    head.position.set(0, 0.02, 0.78);
    dGroup.add(head);
    var eye = dAddPart(new THREE.Mesh(spiderEyeGeom, dEyeMat), true);
    eye.position.set(0, 0.08, 1.04);
    dGroup.add(eye);
    var ant = dAddPart(new THREE.Mesh(spiderAntGeom, spiderDarkMat), false);
    ant.position.set(0.18, 0.55, -0.5);
    ant.rotation.x = -0.5;
    dGroup.add(ant);
    var tip = dAddPart(new THREE.Mesh(spiderTipGeom, dEyeMat), true);
    tip.position.set(0.18, 0.85, -0.68);
    dGroup.add(tip);
    var legZoffs = [-0.42, -0.14, 0.14, 0.42];
    for (var lsi = -1; lsi <= 1; lsi += 2) {
      for (var lzi = 0; lzi < legZoffs.length; lzi++) {
        var pivot = new THREE.Group();
        pivot.position.set(lsi * 0.42, -0.06, legZoffs[lzi]);
        dGroup.add(pivot);
        dLegPivots.push(pivot);
        var leg = dAddPart(new THREE.Mesh(spiderLegGeom, spiderDarkMat), true);
        if (leg.parent !== pivot) pivot.add(leg);
        leg.position.set(lsi * 0.2, -0.26, 0);
        leg.rotation.z = lsi * 0.55;
        // Refresh the scatter record now the leg sits in its pivot at home transform
        var legPart = dParts[dParts.length - 1];
        legPart.parent = pivot;
        legPart.homePos.copy(leg.position);
        legPart.homeRot.set(leg.rotation.x, leg.rotation.y, leg.rotation.z);
        var foot = dAddPart(new THREE.Mesh(spiderFootGeom, spiderDarkMat), false);
        pivot.add(foot);
        foot.position.set(lsi * 0.38, -0.52, 0);
      }
    }
    // Scatter homes are captured only now that every part sits at its build transform
    for (var hpi2 = 0; hpi2 < dParts.length; hpi2++) {
      var hp2 = dParts[hpi2];
      hp2.parent = hp2.mesh.parent;
      hp2.homePos.copy(hp2.mesh.position);
      hp2.homeRot.set(hp2.mesh.rotation.x, hp2.mesh.rotation.y, hp2.mesh.rotation.z);
    }
    var drone = {
      isSpiderDrone: true,
      idx: idx,
      group: dGroup,
      meshes: dMeshes,
      parts: dParts,
      legPivots: dLegPivots,
      eyeMat: dEyeMat,
      pos: new THREE.Vector3(0, 0.5, 0),
      vel: new THREE.Vector3(),
      yaw: 0,
      hp: PURSUIT_DRONE_HP,
      maxHp: PURSUIT_DRONE_HP,
      alive: true,
      active: false,
      state: 'idle',
      homePos: new THREE.Vector3(),
      deathPos: new THREE.Vector3(),
      lungeT: 0,
      lungeCd: 0,
      contactCd: 0,
      flashTimer: 0,
      scuttle: Math.random() * 6,
      wanderPhase: Math.random() * 6,
      deadT: 0,
      respawnAt: -9999
    };
    for (var dmi2 = 0; dmi2 < dMeshes.length; dmi2++) {
      dMeshes[dmi2].userData.droneRef = drone;
      dMeshes[dmi2].userData.origRaycast = dMeshes[dmi2].raycast;
      dMeshes[dmi2].raycast = coreRaycastNoop; // parked: invisible to fire/grapple outside pursuit
      spiderGrappleMeshes.push(dMeshes[dmi2]);
      grappleTargets.push(dMeshes[dmi2]);
      registerLambertMesh(dMeshes[dmi2], false);
    }
    dGroup.visible = false;
    scene.add(dGroup);
    return drone;
  }

  for (var sdi3 = 0; sdi3 < 5; sdi3++) {
    spiderDrones.push(makeSpiderDrone(sdi3));
  }

  function activateDrone(drone, x, z, state) {
    resetDroneParts(drone);
    setDroneRaycast(drone, true);
    drone.pos.set(x, 0.5, z);
    drone.vel.set(0, 0, 0);
    drone.yaw = Math.atan2(playerPos.x - x, playerPos.z - z);
    drone.hp = drone.maxHp;
    drone.alive = true;
    drone.active = true;
    drone.state = state;
    drone.homePos.set(x, 0.5, z);
    drone.lungeT = 0;
    drone.lungeCd = 0.6;
    drone.contactCd = 0.4;
    drone.flashTimer = 0;
    drone.eyeMat.emissiveIntensity = practiceMode ? 0.7 : 2.2;
    drone.group.position.copy(drone.pos);
    drone.group.rotation.set(0, drone.yaw, 0);
    drone.group.visible = true;
  }

  function parkSpiderDrones() {
    for (var pdi = 0; pdi < spiderDrones.length; pdi++) {
      var pd = spiderDrones[pdi];
      resetDroneParts(pd);
      setDroneRaycast(pd, false);
      pd.active = false;
      pd.state = 'idle';
      pd.alive = true;
      pd.hp = pd.maxHp;
      pd.group.visible = false;
    }
  }

  function damageDrone(drone, dmg, impulseDir, knockback) {
    if (!drone || !drone.alive || gameMode !== 'pursuit') return;
    drone.hp -= dmg;
    drone.flashTimer = 0.15;
    drone.eyeMat.emissiveIntensity = 4;
    showHitmarker();
    if (impulseDir) drone.vel.addScaledVector(impulseDir, (knockback || 0) * 0.25);
    if (drone.hp > 0) return;
    drone.alive = false;
    drone.state = 'dead';
    drone.deadT = 4;
    drone.respawnAt = simNow + 6;
    drone.deathPos.copy(drone.pos);
    drone.eyeMat.emissiveIntensity = 0.15;
    for (var hki2 = 0; hki2 < 2; hki2++) {
      if (hooks[hki2].active && hooks[hki2].attachedDrone === drone) releaseHook(hki2);
    }
    spawnExplosion(drone.pos, 0xff7733, 1.4);
    var scatPower = Math.max(6, (knockback || 8) * 0.6);
    for (var spi3 = 0; spi3 < drone.parts.length; spi3++) {
      var sp3 = drone.parts[spi3];
      try { scene.attach(sp3.mesh); } catch (eAttachDrone) { /* fall back: part stays put */ }
      sp3.vel.set(
        (impulseDir ? impulseDir.x * scatPower : 0) + (Math.random() - 0.5) * 7,
        4.5 + Math.random() * 5,
        (impulseDir ? impulseDir.z * scatPower : 0) + (Math.random() - 0.5) * 7
      );
      sp3.ang.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12);
    }
    drone.group.visible = false;
    if (pursuitDownIds.indexOf(drone.idx) < 0) {
      pursuitDownIds.push(drone.idx);
      pursuitDronesDown = pursuitDownIds.length;
    }
    setText(runCoresEl, 'DRONES DOWN ' + pursuitDronesDown + '/5');
    showToast('DRONE DOWN ' + pursuitDronesDown + '/5');
    setStatus('Spider drone down — ' + pursuitDronesDown + '/5');
    // Drone scrapping pays out a short stacking SURGE so shooting them matters.
    if (gameMode === 'pursuit' && !practiceMode) {
      pursuitSurgeStacks = Math.min(3, (simNow <= pursuitSurgeUntil ? pursuitSurgeStacks : 0) + 1);
      pursuitSurgeUntil = simNow + 2.2;
      setText(runSplitEl, 'SURGE ×' + pursuitSurgeStacks);
      if (runSplitEl && runSplitEl.classList) runSplitEl.classList.add('split-good');
      showToast('SURGE ×' + pursuitSurgeStacks + ' — speed boost');
    }
  }

  function scramblePlayerFromDrone(drone) {
    velocity.x *= 0.25;
    velocity.z *= 0.25;
    var ax = playerPos.x - drone.pos.x;
    var az = playerPos.z - drone.pos.z;
    var aLen = Math.sqrt(ax * ax + az * az) || 1;
    ax /= aLen;
    az /= aLen;
    velocity.x += ax * 5;
    velocity.z += az * 5;
    velocity.y = Math.max(velocity.y, 4);
    addTrauma(0.35);
    spawnExplosion(playerPos, 0xffaa33, 0.8);
    playDamageSfx(12);
    if (simNow - lastScrambleAt > 1.2) {
      lastScrambleAt = simNow;
      showToast('SKITTERED! speed scrambled');
    }
    drone.vel.x -= ax * 6;
    drone.vel.z -= az * 6;
    drone.lungeT = 0;
    drone.lungeCd = 2;
    drone.contactCd = 1.2;
  }

  function updateSpiderDrones(dt) {
    var dormant = !!practiceMode;
    for (var udi = 0; udi < spiderDrones.length; udi++) {
      var d = spiderDrones[udi];
      if (!d.active) continue;
      if (d.flashTimer > 0) {
        d.flashTimer -= dt;
        if (d.flashTimer <= 0) d.eyeMat.emissiveIntensity = dormant ? 0.7 : 2.2;
      }
      if (!d.alive) {
        // Ragdoll-lite: scattered parts fall and rest on the floor
        for (var pdi2 = 0; pdi2 < d.parts.length; pdi2++) {
          var dp = d.parts[pdi2];
          dp.vel.y += ARENA_GRAVITY * dt;
          dp.mesh.position.addScaledVector(dp.vel, dt);
          dp.mesh.rotation.x += dp.ang.x * dt;
          dp.mesh.rotation.y += dp.ang.y * dt;
          dp.mesh.rotation.z += dp.ang.z * dt;
          if (dp.mesh.position.y < 0.3) {
            dp.mesh.position.y = 0.3;
            dp.vel.y = Math.abs(dp.vel.y) * 0.35;
            dp.vel.x *= 0.7;
            dp.vel.z *= 0.7;
            dp.ang.multiplyScalar(0.6);
          }
        }
        d.deadT -= dt;
        if (simNow >= d.respawnAt && !pursuitFinished) {
          var bestPt = null;
          var bestPtD = Infinity;
          var routeRespawn = pursuitRoute();
          var respawnTriggers = routeRespawn.triggers || [];
          for (var tpi = 0; tpi < respawnTriggers.length; tpi++) {
            var tpt = respawnTriggers[tpi];
            var pdXZ = Math.sqrt((tpt.x - playerPos.x) * (tpt.x - playerPos.x) + (tpt.z - playerPos.z) * (tpt.z - playerPos.z));
            if (pdXZ <= 20) continue;
            var ddPt = tpt.distanceTo(d.deathPos);
            if (ddPt < bestPtD) { bestPtD = ddPt; bestPt = tpt; }
          }
          if (bestPt) {
            var respawnHunts = pursuitStarted || (pursuitWaveFired.length > 0 && !!pursuitWaveFired[0]);
            activateDrone(d, bestPt.x, bestPt.z, respawnHunts ? 'hunt' : 'guard');
            spawnExplosion(d.pos, 0xffaa33, 1.0);
          }
        }
        continue;
      }
      if (dormant) {
        d.eyeMat.emissiveIntensity = 0.7;
        continue; // visible statue: still shootable, never seeks/attacks
      }
      if (d.flashTimer <= 0) d.eyeMat.emissiveIntensity = 2.2 + 0.5 * Math.sin(simNow * 6 + d.idx * 1.7);
      if (d.lungeCd > 0) d.lungeCd -= dt;
      if (d.contactCd > 0) d.contactCd -= dt;

      var dxP = playerPos.x - d.pos.x;
      var dzP = playerPos.z - d.pos.z;
      var distP = Math.sqrt(dxP * dxP + dzP * dzP);
      if (d.state === 'guard' && distP < 18) d.state = 'hunt';

      var targetX = playerPos.x;
      var targetZ = playerPos.z;
      var speedNow = PURSUIT_DRONE_SPEED;
      var steerRate = 4;
      if (d.state === 'guard') {
        d.wanderPhase += dt * 0.5;
        targetX = d.homePos.x + Math.sin(d.wanderPhase) * 2.2;
        targetZ = d.homePos.z + Math.cos(d.wanderPhase * 0.8) * 2.2;
        speedNow = 2.2;
        steerRate = 2.5;
      }
      // Separation from pack mates
      var sepX = 0;
      var sepZ = 0;
      for (var odi = 0; odi < spiderDrones.length; odi++) {
        var od = spiderDrones[odi];
        if (od === d || !od.active || !od.alive) continue;
        var oxD = d.pos.x - od.pos.x;
        var ozD = d.pos.z - od.pos.z;
        var odD = Math.sqrt(oxD * oxD + ozD * ozD);
        if (odD > 0.01 && odD < 1.6) {
          var pushD = (1.6 - odD) / odD;
          sepX += oxD * pushD;
          sepZ += ozD * pushD;
        }
      }

      if (d.lungeT > 0) {
        d.lungeT -= dt; // burst velocity carries through the lunge
      } else {
        var wxD = targetX - d.pos.x;
        var wzD = targetZ - d.pos.z;
        var wLen = Math.sqrt(wxD * wxD + wzD * wzD);
        if (wLen > 0.05) {
          var targetYawD = Math.atan2(wxD, wzD);
          var dyawD = targetYawD - d.yaw;
          while (dyawD > Math.PI) dyawD -= Math.PI * 2;
          while (dyawD < -Math.PI) dyawD += Math.PI * 2;
          var maxTurn = 3.4 * dt;
          d.yaw += Math.max(-maxTurn, Math.min(maxTurn, dyawD));
          var wantSpeed = speedNow;
          if (d.state === 'hunt' && distP < 1.2) wantSpeed = speedNow * 0.3; // soft avoid: don't crowd the player
          var dvx = wxD / wLen * wantSpeed + sepX * 3;
          var dvz = wzD / wLen * wantSpeed + sepZ * 3;
          var blendD = Math.min(1, steerRate * dt);
          d.vel.x += (dvx - d.vel.x) * blendD;
          d.vel.z += (dvz - d.vel.z) * blendD;
        }
        if (d.state === 'hunt' && distP < 2.2 && distP > 0.01 && d.lungeCd <= 0) {
          d.lungeT = 0.35;
          d.lungeCd = 1.4;
          d.vel.x = dxP / distP * PURSUIT_LUNGE_SPEED;
          d.vel.z = dzP / distP * PURSUIT_LUNGE_SPEED;
        }
      }

      d.vel.y += ARENA_GRAVITY * dt;
      d.pos.addScaledVector(d.vel, dt);
      resolveEntityAABB(d.pos, d.vel, 0.55, 0.5, 0.55, false);
      clampToArena(d.pos, d.vel);
      d.group.position.copy(d.pos);
      d.group.rotation.y = d.yaw;
      var hSpeedD = Math.sqrt(d.vel.x * d.vel.x + d.vel.z * d.vel.z);
      d.scuttle += hSpeedD * dt * 2.4;
      var scuttleAmp = hSpeedD > 0.3 ? 0.3 : 0.05;
      for (var lpi4 = 0; lpi4 < d.legPivots.length; lpi4++) {
        var swingPhase = d.scuttle + (lpi4 % 2 ? Math.PI : 0) + Math.floor(lpi4 / 2) * 0.7;
        d.legPivots[lpi4].rotation.x = Math.sin(swingPhase) * scuttleAmp;
      }
      if ((d.state === 'hunt' || d.lungeT > 0) && d.contactCd <= 0 && !playerDead && !pursuitFinished &&
          distP < 1.1 && Math.abs(playerPos.y - d.pos.y) < 1.6) {
        scramblePlayerFromDrone(d);
      }
    }
  }

  // Weapon raycasts: grappleTargets + current course cores/sentry in run; grappleTargets only otherwise
  var weaponTargets = [];
  function refreshWeaponTargets() {
    weaponTargets = [];
    for (var wti = 0; wti < grappleTargets.length; wti++) {
      if (gameMode !== 'arena' && botPartMeshes.indexOf(grappleTargets[wti]) >= 0) continue;
      weaponTargets.push(grappleTargets[wti]);
    }
    if (gameMode === 'run') {
      var cc = currentCourse();
      var cmi;
      for (cmi = 0; cmi < cc.cores.length; cmi++) {
        for (var cmj = 0; cmj < cc.cores[cmi].meshes.length; cmj++) {
          weaponTargets.push(cc.cores[cmi].meshes[cmj]);
        }
      }
      if (cc.sentry) {
        for (cmi = 0; cmi < cc.sentry.meshes.length; cmi++) {
          weaponTargets.push(cc.sentry.meshes[cmi]);
        }
      }
    }
    if (gameMode === 'pursuit') {
      for (var pmiP = 0; pmiP < spiderDrones.length; pmiP++) {
        var pdMeshes = spiderDrones[pmiP].meshes;
        for (var pmjP = 0; pmjP < pdMeshes.length; pmjP++) {
          if (weaponTargets.indexOf(pdMeshes[pmjP]) < 0) weaponTargets.push(pdMeshes[pmjP]);
        }
      }
    }
  }
  refreshWeaponTargets();

  function damageCore(core, dmg) {
    if (!core || !core.alive || gameMode !== 'run') return;
    core.hp -= dmg;
    core.flashTimer = 0.15;
    core.glowMat.emissiveIntensity = 3.2;
    showHitmarker();
    if (core.hp > 0) return;
    core.alive = false;
    coreSinceGate = true;
    runCoresDown += 1;
    core.glowMat.color.setHex(0x2b2b2b);
    core.glowMat.emissive.setHex(0x000000);
    core.glowMat.emissiveIntensity = 0.05;
    if (core.chassisMat) core.chassisMat.color.setHex(0x14181f);
    if (core.beaconMesh) core.beaconMesh.visible = false;
    for (var dmi = 0; dmi < core.meshes.length; dmi++) {
      core.meshes[dmi].raycast = coreRaycastNoop;
    }
    core.group.rotation.z += 0.4;
    core.group.position.y = core.baseY - 0.3;
    var surged = false;
    if (velocity.length() > 0.1) {
      var surgeDir = velocity.clone().normalize();
      velocity.addScaledVector(surgeDir, 4.5);
      surged = true;
    }
    setText(runCoresEl, 'CORES ' + runCoresDown + '/' + ((RUN_COURSES[core.courseIdx] && RUN_COURSES[core.courseIdx].cores) ? RUN_COURSES[core.courseIdx].cores.length : 3));
    updateRunTargetsHUD();
    showToast('CORE DOWN ' + runCoresDown + '/' + ((RUN_COURSES[core.courseIdx] && RUN_COURSES[core.courseIdx].cores) ? RUN_COURSES[core.courseIdx].cores.length : 3) + (surged ? ' · SPEED SURGE' : ''));
    setStatus('HUSK CORE DOWN ' + runCoresDown + '/' + ((RUN_COURSES[core.courseIdx] && RUN_COURSES[core.courseIdx].cores) ? RUN_COURSES[core.courseIdx].cores.length : 3));
  }

  function gauntletHintText() {
    var ccH = currentCourse();
    if (practiceMode) {
      return ccH.cores.length === 0 ? 'Practice: untimed · reach the EXIT · R restart' : 'Practice: untimed · shoot cores · R restart';
    }
    return ccH.cores.length === 0 ? 'Gauntlet: first move, hook or shot starts timer · reach the EXIT · R restart' : 'Gauntlet: first move, hook or shot starts timer · shoot husk cores · R restart';
  }

  function updateRunTargetsHUD() {
    if (!runResultTargetsEl) return;
    var cc = currentCourse();
    if (runCoresEl && runCoresEl.style) runCoresEl.style.display = (cc.cores.length === 0) ? 'none' : '';
    if (!cc.sentry) {
      setText(runResultTargetsEl, cc.cores.length === 0 ? 'NO TARGETS — reach the exit' : ('CORES ' + runCoresDown + '/' + cc.cores.length));
      return;
    }
    var sentryTxt = cc.sentry.alive ? 'UP' : 'DOWN';
    setText(runResultTargetsEl, 'CORES ' + runCoresDown + '/' + cc.cores.length + ' · SENTRY ' + sentryTxt);
  }

  function sentryHasLOS(sentry, now) {
    if ((now - sentry.losCacheAt) < 150) return sentry.losCacheOk;
    sentry.muzzleObj.getWorldPosition(sentryTmpA);
    var ok = hasLOS(sentryTmpA, playerPos);
    sentry.losCacheAt = now;
    sentry.losCacheOk = ok;
    return ok;
  }

  function damageSentry(sentry, dmg) {
    if (!sentry || !sentry.alive || gameMode !== 'run') return;
    sentry.hp -= dmg;
    sentry.flashTimer = 0.15;
    sentry.visorMat.emissiveIntensity = 3.2;
    showHitmarker();
    if (sentry.hp > 0) return;
    sentry.alive = false;
    sentry.state = 0;
    var sCourse = RUN_COURSES[sentry.courseIdx];
    if (sCourse) sCourse.sentryDown = true;
    sentry.visorMat.emissive.setHex(0x000000);
    sentry.visorMat.emissiveIntensity = 0.05;
    if (sentry.darkMat) sentry.darkMat.color.setHex(0x14181f);
    for (var smi2 = 0; smi2 < sentry.meshes.length; smi2++) {
      sentry.meshes[smi2].raycast = coreRaycastNoop;
    }
    sentry.group.rotation.z += 0.35;
    if (velocity.length() > 0.1) {
      var sSurgeDir = velocity.clone().normalize();
      velocity.addScaledVector(sSurgeDir, 4.5);
    }
    updateRunTargetsHUD();
    showToast('SENTRY DOWN · SPEED SURGE');
    setStatus('Sentry down!');
  }

  function updateSentryAim(sentry, dt) {
    sentry.muzzleObj.getWorldPosition(sentryTmpA);
    var dx = playerPos.x - sentryTmpA.x;
    var dy = playerPos.y + 0.2 - sentryTmpA.y;
    var dz = playerPos.z - sentryTmpA.z;
    var targetYaw = Math.atan2(dx, dz);
    var dyaw = targetYaw - sentry.yawGroup.rotation.y;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    sentry.yawGroup.rotation.y += dyaw * Math.min(1, 10 * dt);
    var horiz = Math.sqrt(dx * dx + dz * dz) || 0.001;
    var targetPitch = -Math.atan2(dy, horiz);
    sentry.pitchGroup.rotation.x += (targetPitch - sentry.pitchGroup.rotation.x) * Math.min(1, 10 * dt);
  }

  function fireSentryBolt(sentry) {
    sentry.muzzleObj.getWorldPosition(sentryTmpA);
    var dist = sentryTmpA.distanceTo(playerPos);
    var sentryBoltSpeed = practiceMode ? 9.6 : 16;
    sentryTmpB.copy(playerPos).addScaledVector(velocity, dist / sentryBoltSpeed * 0.45);
    var dir = sentryTmpB.sub(sentryTmpA).normalize();
    var boltMesh = poolAcquire(boltPool, boltFactory);
    if (!boltMesh) return;
    boltMesh.material.color.setHex(0xff3355);
    boltMesh.position.copy(sentryTmpA);
    boltMesh.scale.set(1, 1, 2.2);
    boltMesh.quaternion.setFromUnitVectors(boltZAxisTmp, dir);
    var sentryBoltRec = acquireBoltRecord();
    sentryBoltRec.mesh = boltMesh;
    sentryBoltRec.pos.copy(sentryTmpA);
    sentryBoltRec.prevPos.copy(sentryTmpA);
    sentryBoltRec.vel.copy(dir).multiplyScalar(practiceMode ? 9.6 : 16);
    sentryBoltRec.life = 2.5;
    sentryBoltRec.damage = 0;
    sentryBoltRec.sourceClass = 'SENTRY';
    sentryBoltRec.sourceBot = null;
    sentryBoltRec.sentryRef = sentry;
    sentryBoltRec.originX = undefined;
    sentryBoltRec.originZ = undefined;
    enemyBolts.push(sentryBoltRec);
  }

  function updateSentryCycle(sentry, dt, now) {
    if (!sentry.alive) return;
    updateSentryAim(sentry, dt);
    if (sentry.flashTimer > 0) {
      sentry.flashTimer -= dt;
      if (sentry.flashTimer <= 0 && sentry.state !== 1) sentry.visorMat.emissiveIntensity = 0.6;
    }
    if (sentry.state === 1) {
      var teleDurNow = practiceMode ? 1.2 : 0.6;
      sentry.timer -= dt;
      var elapsed = Math.max(0, Math.min(1, (teleDurNow - sentry.timer) / teleDurNow));
      sentry.visorMat.emissiveIntensity = 0.6 + elapsed * 2.4;
      if (sentry.timer <= 0) {
        fireSentryBolt(sentry);
        sentry.state = 0;
        sentry.cooldown = practiceMode ? 3.3 : 2.2;
        sentry.visorMat.emissiveIntensity = 0.6;
      }
      return;
    }
    sentry.cooldown -= dt;
    if (sentry.cooldown <= 0) {
      sentry.muzzleObj.getWorldPosition(sentryTmpA);
      var sDist = sentryTmpA.distanceTo(playerPos);
      if (sDist < 26 && sentryHasLOS(sentry, now)) {
        sentry.state = 1;
        sentry.timer = practiceMode ? 1.2 : 0.6;
      }
    }
  }

  function resetBot(bot) {
    var sp = (bot.isBoss && bot.bossSpawn) ? bot.bossSpawn : BOT_SPAWNS[bot.id % BOT_SPAWNS.length];
    bot.pos.copy(sp);
    bot.vel.set(0, 0, 0);
    bot.cls = computeBotStats(bot.isBoss ? BOSS_CLASS : BOT_CLASSES[bot.id % BOT_CLASSES.length], difficultyPref);
    bot.classScale = bot.cls.scale;
    bot.bossGrowthStacks = 0;
    bot.bossGrowthTimer = 0;
    bot.bossDmgMul = 1;
    resetBossSpecialFields(bot);
    bot.bossAutoSpec = null;
    if (bot.isBoss) clearBossSpecialVisuals();
    if (bot.group) bot.group.scale.setScalar(bot.cls.scale);
    bot.maxHp = bot.cls.hp;
    bot.hp = bot.maxHp;
    bot.alive = true;
    bot.ragdollTimer = 0;
    bot.flashTimer = 0;
    bot.burstLeft = 0;
    bot.burstTimer = 0;
    bot.burstPause = 0.8 + Math.random() * 1.2;
    bot.strafeDir = Math.random() < 0.5 ? -1 : 1;
    bot.strafeFlipAt = simNow + 1.2 + Math.random() * 1.2;
    bot.lastSeenAt = -9999;
    if (bot.lastKnownPlayerPos) bot.lastKnownPlayerPos.copy(sp);
    bot.moveGoalUntil = -9999;
    if (bot.moveGoal) bot.moveGoal.set(sp.x, 1.5, sp.z);
    bot.jumpTimer = 1.0 + Math.random() * 3;
    bot.evadeCooldown = 0;
    bot.stuckTimer = 0;
    bot.healTimer = 3 + Math.random() * 3;
    bot.grappleTimer = 4 + Math.random() * 5;
    bot.grappleActive = false;
    bot.grappleTime = 0;
    bot.sniperState = 0;
    bot.sniperTimer = 0;
    bot.sniperCooldown = (bot.className === 'Sniper' ? 6 : 1.5);
    bot.losCacheAt = -9999;
    bot.losCacheOk = false;
    bot.aimLosCacheAt = -9999;
    bot.aimLosCacheOk = false;
    // Match stats (bot.downs / bot.scrappedYou) intentionally persist across reboots; resetGame wipes them.
    if (bot.ropeMesh) bot.ropeMesh.visible = false;
    if (bot.teleMesh) bot.teleMesh.visible = false;
    if (bot.hullHolder) bot.hullHolder.visible = false;
    if (sniperTargetRing) sniperTargetRing.visible = false;
    bot.armorMat.color.setHex(bot.baseColor);
    resetBotAnim(bot);
    bot.group.position.copy(bot.pos);
    bot.group.rotation.set(0, 0, 0);
    for (var i = 0; i < bot.parts.length; i++) {
      var p = bot.parts[i];
      p.mesh.position.copy(p.restPos);
      p.mesh.rotation.set(0, 0, 0);
      p.vel.set(0, 0, 0);
      p.ang.set(0, 0, 0);
    }
  }

  function triggerBotRagdoll(bot, impulseDir, power, fromStreak) {
    bot.alive = false;
    bot.ragdollTimer = 4;
    if (bot.isBoss) {
      setBossHudVisible(false);
      if (bossSlamRing) bossSlamRing.visible = false;
      // Module 22: abort any telegraphed/active special immediately on death so
      // no delayed blast or beam fires after the boss is gone.
      clearBossSpecialState(bot);
      rollBossDrop(bot);
    } else if (bot.isAdd) {
    }
    if (bot.ropeMesh) bot.ropeMesh.visible = false;
    bot.grappleActive = false;
    if (bot.teleMesh) bot.teleMesh.visible = false;
    if (sniperTargetRing) sniperTargetRing.visible = false;
    bot.sniperState = 0;
    // Module 22 death burst: class-colour shock ring + sparks (pooled).
    var dr = bot.isBoss ? 3.4 : 1.45 * (bot.classScale || 1);
    spawnShockRing(bot.pos.x, Math.max(0.06, bot.pos.y - 0.9 * (bot.classScale || 1)), bot.pos.z, bot.classColor || 0xffaa33, dr, 0.42, 0.72);
    spawnSparkBurst(bot.pos, bot.classColor || 0xffaa33, bot.isBoss ? 12 : 6, bot.isBoss ? 5 : 3.2);
    score += 1;
    matchKills += 1;
    // Multi-kill callouts: kills chained within 3s stack a bonus.
    if (gameMode === 'arena' && !tutorialActive) {
      if (!fromStreak) registerStreakKill();
      multikillCount = (simNow <= multikillUntil) ? multikillCount + 1 : 1;
      multikillUntil = simNow + 3.0;
      if (multikillCount >= 2) {
        var mkNames = ['', '', 'DOUBLE DOWN', 'TRIPLE DOWN', 'QUAD DOWN', 'RAMPAGE'];
        var mkName = mkNames[Math.min(multikillCount, 5)];
        var mkBonus = Math.min(15, (multikillCount - 1) * 5);
        playerScrap += mkBonus;
        addKillfeed(mkName + ' +' + mkBonus + ' SCRAP');
        showToast(mkName + ' +' + mkBonus);
        playGameSfx('multikill');
      }
    }
    bumpArenaBest();
    var scrapGain = bot.isBoss ? BOSS_SCRAP : ((bot.className === 'Juggernaut') ? 15 : SCRAP_KILL);
    if (lastKillAirStyle || (lastKillWeapon === 'railgun' && lastKillDist > 22)) {
      scrapGain += SCRAP_BONUS;
    }
    if (!tutorialActive) playerScrap += scrapGain;
    addKillfeed(bot.className.toUpperCase() + ' DOWN +' + (tutorialActive ? 0 : scrapGain));
    setStatus(bot.className + ' unit down! Score: ' + score);
    updateHUD();
    updateMatchHUD();
    checkScrapWin();

    // Detach any hook attached to this unit
    for (var hi = 0; hi < 2; hi++) {
      if (hooks[hi].active && hooks[hi].attachedBot === bot) {
        releaseHook(hi);
      }
    }

    for (var i = 0; i < bot.parts.length; i++) {
      var p = bot.parts[i];
      p.vel.set(
        impulseDir.x * power + (Math.random() - 0.5) * 9,
        Math.max(4, impulseDir.y * power + 5 + Math.random() * 6),
        impulseDir.z * power + (Math.random() - 0.5) * 9
      );
      p.ang.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      );
    }
  }

  function damageBot(bot, dmg, impulseDir, knockback, fromStreak) {
    if (!bot.alive || gameMode !== 'arena') return;
    tutPlayerDealtDamage = true;
    bot.hp -= dmg;
    if (bot.isBoss && bot.hp > 0) advanceBossPhaseIfNeeded(bot);
    if (bot.isBoss) updateBossHUD();
    bot.strafeFlipAt = simNow;
    bot.flashTimer = 0.12;
    bot.armorMat.color.setHex(0xffffff);
    kickBotFlinch(bot, impulseDir, knockback);
    bot.vel.addScaledVector(impulseDir, knockback);
    bot.vel.y = Math.max(bot.vel.y, knockback * 0.35);
    showHitmarker();

    // Evasion: sidestep perpendicular to the shot, sometimes hop
    if (bot.evadeCooldown <= 0 && bot.hp > 0) {
      var px = -impulseDir.z;
      var pz = impulseDir.x;
      var plen = Math.sqrt(px * px + pz * pz);
      if (plen > 0.01) {
        var side = Math.random() < 0.5 ? -1 : 1;
        var push = 4 + Math.random() * 3;
        bot.vel.x += (px / plen) * push * side;
        bot.vel.z += (pz / plen) * push * side;
        if (Math.random() < 0.35 && bot.grounded) {
          bot.vel.y = Math.max(bot.vel.y, 8);
          bot.grounded = false;
        }
        bot.evadeCooldown = 0.8;
      }
    }

    if (bot.hp <= 0) {
      bot.downs = (bot.downs || 0) + 1;
      lastKillAirborne = (!grounded || hooks[0].active || hooks[1].active || velocity.y > 3);
      var hookedToBotNow = (hooks[0].active && hooks[0].attachedBot) || (hooks[1].active && hooks[1].attachedBot);
      lastKillAirStyle = (!grounded && velocity.y > 3 && !hookedToBotNow);
      triggerBotRagdoll(bot, impulseDir, Math.max(8, knockback * 0.65), fromStreak);
    }
  }

  // Input & Pointer Lock
  var keys = Object.create(null);
  var actionCodeDown = Object.create(null);
  var isPointerLocked = false;
  var middleDragging = false;
  var lastMouseX = 0;
  var lastMouseY = 0;

  function clearKeys() {
    keys = Object.create(null);
    actionCodeDown = Object.create(null);
    middleDragging = false;
    heldFiring = false;
    mouseFiring = false;
    touchFiring = false;
    spaceHeld = false;
    isSliding = false;
    actionsDown = {};
    jumpHeldPad = false;
    padSlideHeld = false;
    hideScoreboard();
  }

  function enterLockFallback(reason) {
    lockFallback = true;
    paused = false;
    if (overlayEl) overlayEl.classList.add('hidden');
    try { applySettingsFromDOM(); } catch (eFbApply) {}
    if (gameMode === 'pursuit') {
      if (practiceMode) {
        setStatus('Pointer lock unavailable — drag to look · Practice: drones dormant, R restarts · Tab status · M mute');
      } else {
        setStatus('Pointer lock unavailable — drag to look · Timer starts on move · Outrun the drones · R restarts');
      }
    } else if (gameMode === 'run') {
      if (!runStarted && !runFinished) showStageIntro(currentCourse());
      if (practiceMode) {
        setStatus('Pointer lock unavailable — drag to look · Practice: timer off, R restarts, recall is free · Tab status · M mute');
      } else {
        setStatus('Pointer lock unavailable — drag to look · Timer starts on move · Tab status · M mute');
      }
    } else {
      setStatus('Pointer lock unavailable — drag to look (middle mouse / arrows) · LMB/RMB grapple · F fire · Tab scoreboard · M mute · Esc pause');
    }
  }

  function tryRequestPointerLock(isRetry) {
    var reqFn = canvas.requestPointerLock || canvas.webkitRequestPointerLock || null;
    if (!reqFn) {
      enterLockFallback('unavailable');
      return;
    }
    lockRequestAt = performance.now();
    var issuedAt = lockRequestAt;
    try {
      var res = reqFn.call(canvas);
      if (res && typeof res.catch === 'function') {
        res.catch(function () {
          if (isPointerLocked) return;
          if (!isRetry && !document.hidden) {
            // Chrome rejects relock for ~1.25s after an Esc/tab-exit; retry once
            // after the cooldown instead of latching drag-look fallback forever.
            lockRetryPending = true;
            setTimeout(function () {
              lockRetryPending = false;
              if (!isPointerLocked && !document.hidden) tryRequestPointerLock(true);
            }, 1400);
          } else {
            enterLockFallback('rejected');
          }
        });
      }
    } catch (err) {
      if (!isPointerLocked && !lockRetryPending) enterLockFallback('threw');
    }
    // Watchdog: silently-failing requests (old Safari) fall back after ~600ms
    setTimeout(function () {
      if (!isPointerLocked && !lockRetryPending && lockRequestAt === issuedAt && performance.now() - lockRequestAt >= 550) {
        enterLockFallback('timeout');
      }
    }, 650);
  }

  // Menu tabs: PLAY (default), HOW TO PLAY, SETTINGS. The start screen keeps one
  // obvious primary action (DEPLOY); reference material and settings are one click away.
  var overlayTabBtns = {
    play: document.getElementById('tabPlayBtn'),
    help: document.getElementById('tabHelpBtn'),
    settings: document.getElementById('tabSettingsBtn')
  };
  var overlayTabPanels = {
    play: document.getElementById('overlayPlayPanel'),
    help: document.getElementById('overlayHelpPanel'),
    settings: document.getElementById('overlaySettingsPanel')
  };
  function showOverlayTab(name) {
    if (!overlayTabPanels.play) return;
    if (!overlayTabPanels[name]) name = 'play';
    for (var otb in overlayTabBtns) {
      var ob = overlayTabBtns[otb];
      if (!ob) continue;
      var on = (otb === name);
      ob.classList.toggle('active', on);
      ob.setAttribute('aria-selected', on ? 'true' : 'false');
      ob.tabIndex = on ? 0 : -1;
    }
    for (var otp in overlayTabPanels) {
      var op = overlayTabPanels[otp];
      if (op) op.hidden = (otp !== name);
    }
  }
  (function bindOverlayTabs() {
    var tabNames = ['play', 'help', 'settings'];
    for (var tni = 0; tni < tabNames.length; tni++) {
      (function (nm) {
        var tb = overlayTabBtns[nm];
        if (tb) tb.addEventListener('click', function () { showOverlayTab(nm); });
      })(tabNames[tni]);
    }
  })();

  // Focus regain recovery: drop stuck keys, and if we somehow ended up unlocked
  // with the sim running (no lock, no fallback, no results card), force the pause
  // overlay back so steering/pause state can never silently desync.
  function recoverPointerState() {
    clearKeys();
    if (isPointerLocked || lockFallback || document.hidden) return;
    if (overlayEl && overlayEl.classList.contains('hidden')) {
      var resOpen = (runResultsEl && runResultsEl.classList && runResultsEl.classList.contains('show')) || (winResultsEl && winResultsEl.classList && winResultsEl.classList.contains('show'));
      if (!resOpen) {
        if (playBtn) playBtn.textContent = 'RESUME';
        showOverlayTab('play');
        overlayEl.classList.remove('hidden');
        paused = true;
        releaseAllHooks();
      }
    }
  }

  document.addEventListener('pointerlockchange', function () {
    isPointerLocked = (document.pointerLockElement === canvas);
    if (isPointerLocked) {
      unlockAudio();
      lockFallback = false;
      paused = false;
      clearKeys();
      if (overlayEl) overlayEl.classList.add('hidden');
      applySettingsFromDOM();
      if (gameMode === 'pursuit') {
        if (practiceMode) {
          setStatus('Practice — drones dormant. Reach the EXIT door · Tab status · M mute');
        } else {
          setStatus('Pursuit Escape — reach the EXIT door. Timer starts when you move · Tab status · M mute');
        }
      } else if (gameMode === 'run') {
        if (!runStarted && !runFinished) showStageIntro(currentCourse());
        if (practiceMode) {
          setStatus('Practice — timer off. Follow the pink beacon, R restarts, recall is free · Tab status · M mute');
        } else {
          setStatus('Gauntlet Run — follow the pink ring. Timer starts when you move · Tab status · M mute');
        }
      } else {
        setStatus('Smart click: LMB grapple/fire - RMB hook - Hold F/E fire - 1-6/Q/Wheel weapons - Space boost - Tab scoreboard - M mute - Esc pause');
      }
    } else {
      paused = true;
      hideScoreboard();
      releaseAllHooks();
      heldFiring = false;
      // Finishing a run exits pointer lock on purpose: keep the overlay hidden under results
      var runResultsOpen = (((gameMode === 'run' && runFinished) || (gameMode === 'pursuit' && pursuitFinished)) && runResultsEl && runResultsEl.classList && runResultsEl.classList.contains('show'));
      var winResultsOpen = (winResultsEl && winResultsEl.classList && winResultsEl.classList.contains('show'));
      if (!runResultsOpen && !winResultsOpen && !lockFallback) {
        if (playBtn) playBtn.textContent = 'RESUME';
        showOverlayTab('play');
        if (gameMode === 'arena' && overlaySubEl) {
          var pauseSummary = overlayArenaSub || ('Score ' + score);
          if (!tutorialActive) pauseSummary += ' · You ' + playerScrap + '/' + matchProfile.target + ' · Units ' + unitsScrap;
          if (arenaBestScore > 0) pauseSummary += ' · Best score ' + arenaBestScore;
          setText(overlaySubEl, pauseSummary);
        }
      }
      if (lockFallback) {
        paused = false;
      } else if (overlayEl && !runResultsOpen && !winResultsOpen) {
        overlayEl.classList.remove('hidden');
      }
      clearKeys();
    }
  });

  document.addEventListener('pointerlockerror', function () {
    // A stale error from a superseded request must not break a lock that is held
    if (document.pointerLockElement === canvas) {
      isPointerLocked = true;
      return;
    }
    isPointerLocked = false;
    // A failed request that was supposed to start play drops into drag-look fallback
    // instead of trapping the player on the menu (older Safari has no unprefixed API).
    enterLockFallback('error');
  });

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      unlockAudio();
      applySettingsFromDOM();
      // Overlay hides on confirmed lock; if lock is unavailable it drops to drag-look fallback instead
      tryRequestPointerLock();
      if (!lockFallback) {
        setStatus('Smart click: LMB grapple/fire - RMB hook - Hold F/E fire - 1-6/Q/Wheel weapons - Space boost - Tab scoreboard - M mute - Esc pause');
      }
    });
  }

  function resetGame() {
    if (bossBot) removeBossBot();
    clearBossSpecialVisuals();
    removeAllAddBots();
    setBossHudVisible(false);
    if (bossSlamRing) bossSlamRing.visible = false;
    bossCutsceneT = 0;
    setBossCutsceneVisuals(false);
    bossNextAt = simNow + 30 + Math.random() * 30;
    playerDead = false;
    deathTimer = 0;
    deathAnimT = 0;
    pendingRunRespawn = false;
    hideDeathScreen();
    resetPlayerBodyParts();
    hideScoreboard();
    clearDamageIndicators();
    lastHitSource = '';
    lastHitDirLabel = '';
    lastHitAtSim = -9999;
    releaseAllHooks();
    resetPlayerFeelState();
    heldFiring = false;
    mouseFiring = false;
    touchFiring = false;
    touchMoveX = 0;
    touchMoveY = 0;
    if (touchStickKnobEl) touchStickKnobEl.style.transform = '';
    pistolReloadLeft = 0;
    reloadTimer = 0;
    fireCooldown = 0;
    spikeTickCd = 0;
    resetStreakRewards();
    dashUntil = -9999;
    dashReadyAt = -9999;
    cheatInvulnUntil = 0;
    cheatBuffer = '';
    cheatBufferAt = -9999;
    matchCheated = false;
    matchCheatFlags = { golden: false, party: false, invuln: false, arsenal: false, goldenage: false };
    lastCentreHit = null;
    playerPos.set(0, PLAYER_HALF_H + 0.05, spawnZ);
    velocity.set(0, 0, 0);
    yaw = 0;
    pitch = 0;
    playerHealth = 100;
    playerBattery = 100;
    vignetteAmt = 0;
    score = 0;
    playerHasActed = false;
    spawnAtSim = simNow;
    shotsSinceRespawn = 0;
    burstSuppressUntil = 0;
    slideHintShownCtx = false;
    bhopHintShownArena = false;
    hookHintShownCtx = false;
    hookHeldTime = 0;
    matchWon = false;
    matchKills = 0;
    matchDeaths = 0;
    multikillCount = 0;
    multikillUntil = 0;
    matchStartSimNow = simNow;
    exitTutorialState();
    if (winResultsEl && winResultsEl.classList) winResultsEl.classList.remove('show');
    if (playBtn) { playBtn.textContent = 'DEPLOY'; playBtn.style.display = 'block'; }
    if (gameMode === 'arena' && overlaySubEl && overlayArenaSub) {
      overlaySubEl.textContent = overlayArenaSub;
    }
    playerScrap = 0;
    unitsScrap = 0;
    lockMatchProfile();
    // Clear run/pursuit state that persists across resets
    pursuitStarted = false;
    pursuitFinished = false;
    pursuitSavedCourseIdx = -1;
    pursuitWaveFired = [];
    pursuitSectorsDone = [];
    pursuitSectorSplits = [];
    pursuitSplitHudUntil = -1;
    rebootCount = 0;
    rebootWarned = false;
    stuckTimerRun = 0;
    wrongRingAt = new Array(RUN_COURSES[0] ? RUN_COURSES[0].rings.length : 10);
    for (var wri = 0; wri < wrongRingAt.length; wri++) wrongRingAt[wri] = 0;
  refreshCourseLocks();
    ownedWeapons = { pistol: true };
    ammoStore = { pistol: 12, pulse: 30, shotgun: 8, railgun: 5, rpg: 4, arc: 6, super_minigun: 0, super_rail: 0, golden_pistol: 0, party_popper: 0 };
    prevWeapon = 'pistol';
    currentWeapon = 'pistol';
    playerChoke = false;
    superWeapon = null;
    superExpireAt = 0;
    superHudLastSec = -1;
    bossDropRoll = null;
    clearBossDrop();
    for (var avKeyR in ARENA_VARIANTS) {
      if (!Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, avKeyR)) continue;
      var avEggR = ARENA_VARIANTS[avKeyR].eggPickups;
      if (!avEggR) continue;
      for (var aiEggR = 0; aiEggR < avEggR.length; aiEggR++) {
        avEggR[aiEggR].collected = false;
        if (avEggR[aiEggR].mesh) avEggR[aiEggR].mesh.visible = true;
      }
    }
    weaponAmmo = WEAPONS.pistol.maxAmmo;
    equipWeapon('pistol');
    if (killfeedEl) { try { killfeedEl.innerHTML = ''; } catch (e1) {} }
    if (toastEl && toastEl.classList) toastEl.classList.remove('show');
    toastTimer = 0;

    for (var i = 0; i < bots.length; i++) {
      bots[i].downs = 0;
      bots[i].scrappedYou = 0;
      resetBot(bots[i]);
    }
    for (var j = 0; j < pickups.length; j++) {
      pickups[j].respawnTimer = 0;
      pickups[j].mesh.visible = true;
    }
    resetPools();

    setStatus('Game reset! Click DEPLOY or canvas to grapple.');
    updateHUD();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      armButton(menuBtn, 'SURE?', 2500, function () { restartCurrentMode(); });
    });
  }

  canvas.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  // Settings wiring (sens / fov / quality). All guarded for absent elements.
  function persistSettings() {
    try {
      if (!window.localStorage) return;
      window.localStorage.setItem('scraplineSettings.v1', JSON.stringify({
        sens: sensRangeEl ? parseFloat(sensRangeEl.value) : null,
        fov: fovRangeEl ? parseFloat(fovRangeEl.value) : null,
        easy: easyControlsToggleEl ? !!easyControlsToggleEl.checked : null,
        fovKick: fovKickReduce,
        hudScale: hudScaleRangeEl ? parseFloat(hudScaleRangeEl.value) : null,
        reducedMotion: reducedMotion,
        shake: shakeEnabled,
        thirdPerson: thirdPerson
      }));
    } catch (eSetSave) { /* cosmetic */ }
  }

  function loadSettingsPref() {
    var parsedSet = {};
    try {
      var rawSet = window.localStorage ? window.localStorage.getItem('scraplineSettings.v1') : null;
      if (rawSet) parsedSet = JSON.parse(rawSet) || {};
    } catch (eSetLoad) { parsedSet = {}; }
    if (sensRangeEl && typeof parsedSet.sens === 'number') sensRangeEl.value = String(parsedSet.sens);
    if (fovRangeEl && typeof parsedSet.fov === 'number') fovRangeEl.value = String(parsedSet.fov);
    if (easyControlsToggleEl && typeof parsedSet.easy === 'boolean') easyControlsToggleEl.checked = parsedSet.easy;
    if (typeof parsedSet.fovKick === 'boolean') {
      fovKickReduce = parsedSet.fovKick;
      if (fovKickToggleEl) fovKickToggleEl.checked = fovKickReduce;
    } else if (fovKickToggleEl) {
      fovKickReduce = !!fovKickToggleEl.checked;
    }
    if (hudScaleRangeEl && typeof parsedSet.hudScale === 'number') {
      hudScaleRangeEl.value = String(parsedSet.hudScale);
    }
    applyHudScale(hudScaleRangeEl ? (parseFloat(hudScaleRangeEl.value) || 100) : 100);
    if (typeof parsedSet.reducedMotion === 'boolean') {
      reducedMotion = parsedSet.reducedMotion;
    } else {
      try { reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (eRmMq) { reducedMotion = false; }
    }
    if (reducedMotionToggleEl) reducedMotionToggleEl.checked = reducedMotion;
    applyReducedMotionClass();
    if (typeof parsedSet.shake === 'boolean') {
      shakeEnabled = parsedSet.shake;
      if (shakeToggleEl) shakeToggleEl.checked = shakeEnabled;
    } else if (shakeToggleEl) {
      shakeEnabled = !!shakeToggleEl.checked;
    }
    if (typeof parsedSet.thirdPerson === 'boolean') {
      thirdPerson = parsedSet.thirdPerson;
      if (thirdPersonToggleEl) thirdPersonToggleEl.checked = thirdPerson;
    }
  }

  function applyHudScale(v) {
    var pct = Math.max(50, Math.min(200, v || 100));
    if (arenaRootEl) arenaRootEl.style.fontSize = (16 * pct / 100) + 'px';
    setText(hudScaleValEl, Math.round(pct) + '%');
  }

  function applyReducedMotionClass() {
    try {
      if (document.body && document.body.classList) {
        document.body.classList.toggle('reduced-motion', reducedMotion);
      }
    } catch (eRmBody) {}
    if (reducedMotion) shakeTrauma = 0;
  }

  function addTrauma(x) {
    if (!shakeEnabled || reducedMotion) return;
    shakeTrauma = Math.min(1, shakeTrauma + x);
  }

  function applySettingsFromDOM() {
    if (sensRangeEl) {
      var sv = parseFloat(sensRangeEl.value);
      if (!isNaN(sv)) {
        var mult = Math.max(0.2, Math.min(3.5, sv));
        lookSens = LOOK_SENS_BASE * mult;
        setText(sensValEl, mult.toFixed(2));
      }
    }
    if (fovRangeEl) {
      var fv = parseFloat(fovRangeEl.value);
      if (!isNaN(fv)) {
        var fov = Math.max(55, Math.min(120, fv));
        settingsFov = fov;
        if (gameMode !== 'run') {
          camera.fov = fov;
          camera.updateProjectionMatrix();
        }
        setText(fovValEl, String(Math.round(fov)));
      }
    }
    if (qualityToggleEl && qualityMode === 'auto' && typeof applyTier === 'function') {
      // Auto mode: checkbox is a shadows-allowed preference, re-apply tier to honor it.
      // Manual tiers: the select is the source of truth and the checkbox is ignored.
      applyTier(currentTier, 'toggle');
    }
    persistSettings();
  }
  if (fovKickToggleEl) {
    fovKickToggleEl.addEventListener('change', function () {
      fovKickReduce = !!fovKickToggleEl.checked;
      persistSettings();
    });
  }
  if (hudScaleRangeEl) {
    hudScaleRangeEl.addEventListener('input', function () {
      applyHudScale(parseFloat(hudScaleRangeEl.value) || 100);
      persistSettings();
    });
  }
  if (reducedMotionToggleEl) {
    reducedMotionToggleEl.addEventListener('change', function () {
      reducedMotion = !!reducedMotionToggleEl.checked;
      if (reducedMotion) resetPlayerFeelState();
      applyReducedMotionClass();
      persistSettings();
    });
  }
  if (shakeToggleEl) {
    shakeToggleEl.addEventListener('change', function () {
      shakeEnabled = !!shakeToggleEl.checked;
      if (!shakeEnabled) shakeTrauma = 0;
      persistSettings();
    });
  }
  if (thirdPersonToggleEl) {
    thirdPersonToggleEl.addEventListener('change', function () {
      setThirdPerson(!!thirdPersonToggleEl.checked, false);
    });
  }
  if (sensRangeEl) sensRangeEl.addEventListener('input', applySettingsFromDOM);
  if (fovRangeEl) fovRangeEl.addEventListener('input', applySettingsFromDOM);
  if (qualityToggleEl) qualityToggleEl.addEventListener('change', applySettingsFromDOM);
  if (easyControlsToggleEl) {
    easyControlsToggleEl.addEventListener('change', function () {
      persistSettings();
      try { updateCrosshairRange(); } catch (eEasy) {}
    });
  }

  // --- Remappable keys (physical e.code, AZERTY-safe) ---
  var DEFAULT_BINDS = { forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', jump: 'Space', slide: 'KeyC', dash: 'ShiftLeft', fire: 'KeyF', grappleL: '', grappleR: '', prevWeapon: 'KeyQ', restartMatch: 'Backspace' };
  var binds = {};
  for (var dbk in DEFAULT_BINDS) binds[dbk] = DEFAULT_BINDS[dbk];
  try {
    var rawBinds = window.localStorage ? window.localStorage.getItem('scraplineKeys.v1') : null;
    if (rawBinds) {
      var parsedBinds = JSON.parse(rawBinds);
      for (var pbk in DEFAULT_BINDS) {
        if (parsedBinds && typeof parsedBinds[pbk] === 'string') binds[pbk] = parsedBinds[pbk];
      }
    }
  } catch (eBindsLoad) { /* defaults */ }
  var bindCodeToAction = {};
  function buildBindMap() {
    bindCodeToAction = {};
    for (var bmk in binds) {
      if (binds[bmk]) bindCodeToAction[binds[bmk]] = bmk;
    }
  }
  buildBindMap();
  function actionForCode(code) {
    if (!code) return null;
    if (code === 'ArrowUp') return 'forward';
    if (code === 'ArrowDown') return 'back';
    if (code === 'ArrowLeft') return 'left';
    if (code === 'ArrowRight') return 'right';
    if (bindCodeToAction[code]) return bindCodeToAction[code];
    if (code === 'ControlLeft' || code === 'ControlRight') return 'slide';
    if (code === 'KeyE' || code === 'ShiftRight') return 'fire';
    return null;
  }
  function codeToLabel(code) {
    if (!code) return '—';
    if (code === 'Space') return 'SPACE';
    if (code === 'ArrowUp') return '↑';
    if (code === 'ArrowDown') return '↓';
    if (code === 'ArrowLeft') return '←';
    if (code === 'ArrowRight') return '→';
    return code.replace(/^Key/, '').replace(/^Digit/, '');
  }
  function persistBinds() {
    try {
      if (window.localStorage) window.localStorage.setItem('scraplineKeys.v1', JSON.stringify(binds));
    } catch (eBindsSave) { /* cosmetic */ }
  }
  function refreshBindLabels() {
    try {
      var bindBtns = document.querySelectorAll('.bind-btn');
      for (var bbi = 0; bbi < bindBtns.length; bbi++) {
        var bbBtn = bindBtns[bbi];
        var bbAction = bbBtn.getAttribute ? bbBtn.getAttribute('data-action') : null;
        if (!bbAction) continue;
        var keySpan = bbBtn.querySelector ? bbBtn.querySelector('.bind-key') : null;
        var labelTxt = codeToLabel(binds[bbAction] || '');
        if (keySpan) keySpan.textContent = labelTxt;
        else if (capturingAction !== bbAction) bbBtn.textContent = labelTxt;
        if (bbBtn.classList && capturingAction !== bbAction) bbBtn.classList.remove('capturing');
      }
    } catch (eBindLabels) { /* cosmetic */ }
  }
  function endCapture(restoreLabel) {
    var wasAction = capturingAction;
    capturingAction = null;
    if (restoreLabel) refreshBindLabels();
    try {
      var allBindBtns = document.querySelectorAll('.bind-btn');
      for (var ebi2 = 0; ebi2 < allBindBtns.length; ebi2++) {
        if (allBindBtns[ebi2].classList) allBindBtns[ebi2].classList.remove('capturing');
      }
    } catch (eEndCap) {}
    return wasAction;
  }
  document.addEventListener('keydown', function (e) {
    if (!capturingAction) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.repeat) return;
    if (e.code === 'Escape') {
      endCapture(true);
      return;
    }
    if (!e.code) return;
    var capAction = capturingAction;
    var swappedNote = '';
    for (var swk in binds) {
      if (swk !== capAction && binds[swk] === e.code) {
        binds[swk] = '';
        swappedNote = ' (swapped with ' + swk + ')';
      }
    }
    binds[capAction] = e.code;
    buildBindMap();
    persistBinds();
    endCapture(false);
    refreshBindLabels();
    var modWarn = /^(Shift|Control|Alt|Meta)/.test(e.code) ? ' — modifier bound, may conflict' : '';
    setStatus('Bound ' + capAction + ' → ' + codeToLabel(e.code) + swappedNote + modWarn);
  }, true);
  try {
    var bindBtnNodes = document.querySelectorAll('.bind-btn');
    for (var bbn = 0; bbn < bindBtnNodes.length; bbn++) {
      (function (bbNode) {
        bbNode.addEventListener('click', function () {
          capturingAction = bbNode.getAttribute('data-action');
          if (bbNode.classList) bbNode.classList.add('capturing');
          var keySpan2 = bbNode.querySelector ? bbNode.querySelector('.bind-key') : null;
          if (keySpan2) keySpan2.textContent = 'press key…';
          else bbNode.textContent = 'press key…';
          setStatus('Press a key for ' + capturingAction + ' (Esc cancels)');
        });
      })(bindBtnNodes[bbn]);
    }
  } catch (eBindBtnBind) { /* cosmetic */ }
  if (resetKeysBtnEl) {
    resetKeysBtnEl.addEventListener('click', function () {
      binds = {};
      for (var rk in DEFAULT_BINDS) binds[rk] = DEFAULT_BINDS[rk];
      try {
        if (window.localStorage) window.localStorage.removeItem('scraplineKeys.v1');
      } catch (eKeysReset) {}
      buildBindMap();
      endCapture(false);
      refreshBindLabels();
      setStatus('Keys reset to defaults');
    });
  }
  refreshBindLabels();

  // Raycast helper
  var raycaster = new THREE.Raycaster();
  var centerNDC = new THREE.Vector2(0, 0);
  var tmpVecA = new THREE.Vector3();
  var tmpVecB = new THREE.Vector3();
  var tmpVecC = new THREE.Vector3();
  var tmpVecD = new THREE.Vector3();
  var tmpAnchor = new THREE.Vector3();
  var tmpMid = new THREE.Vector3();
  var SEG_SAMPLES = [0.25, 0.5, 0.75, 1];
  var rocketNextTmp = new THREE.Vector3();
  var muzzleTmp = new THREE.Vector3();
  var shotDirTmp = new THREE.Vector3();
  var shotAimTmp = new THREE.Vector3();
  var lookDirTmp = new THREE.Vector3();
  var pelletDirTmp = new THREE.Vector3();
  var endPtTmp = new THREE.Vector3();
  var arcAimTmp = new THREE.Vector3();
  var arcDirTmp = new THREE.Vector3();
  var lastCentreHit = null;

  function getAimNDC(clientX, clientY) {
    if (isPointerLocked || clientX === undefined) {
      return new THREE.Vector2(0, 0);
    }
    var rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return new THREE.Vector2(0, 0);
    return new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  // First alive hit from the camera centre (shared by hooks, crosshair, smart click)
  function centreHit() {
    raycaster.setFromCamera(centerNDC, camera);
    var hits = raycaster.intersectObjects((weaponTargets && weaponTargets.length) ? weaponTargets : grappleTargets, false);
    for (var i = 0; i < hits.length; i++) {
      var hObj = hits[i].object;
      if (hObj.userData && hObj.userData.botRef && !hObj.userData.botRef.alive) {
        continue;
      }
      if (hObj.userData && hObj.userData.coreRef && !hObj.userData.coreRef.alive) {
        continue;
      }
      if (hObj.userData && hObj.userData.sentryRef && !hObj.userData.sentryRef.alive) {
        continue;
      }
      if (hObj.userData && hObj.userData.droneRef && !hObj.userData.droneRef.alive) {
        continue;
      }
      return hits[i];
    }
    return null;
  }

  function shootHook(hookIndex, clientX, clientY, preHit) {
    if (playerDead || bossCutsceneT > 0) return;
    if (gameMode !== 'run' && gameMode !== 'pursuit' && playerBattery < HOOK_COST) {
      setStatus('CHARGE LOW');
      return;
    }
    var hit = preHit || null;
    if (!hit) {
      // Hooks raycast grappleTargets only: husk cores are never grapple anchors.
      var hookNdc = (clientX !== undefined) ? getAimNDC(clientX, clientY) : centerNDC;
      raycaster.setFromCamera(hookNdc, camera);
      var hits = raycaster.intersectObjects(grappleTargets, false);
      for (var i = 0; i < hits.length; i++) {
        var hObj = hits[i].object;
        if (hObj.userData && hObj.userData.botRef && !hObj.userData.botRef.alive) {
          continue;
        }
        if (hObj.userData && hObj.userData.droneRef && !hObj.userData.droneRef.alive) {
          continue;
        }
        hit = hits[i];
        break;
      }
    }
    if (!hit) return;

    // Reject anchors occluded by solid geometry (no grappling through walls).
    tmpVecA.set(playerPos.x, playerPos.y + EYE_OFFSET, playerPos.z);
    losDirTmp.subVectors(hit.point, tmpVecA);
    var hookOcclDist = losDirTmp.length();
    if (hookOcclDist > 0.05) {
      losDirTmp.divideScalar(hookOcclDist);
      losRaycaster.set(tmpVecA, losDirTmp);
      losRaycaster.far = hookOcclDist - 0.25;
      if (losRaycaster.intersectObjects(colliderMeshes, false).length) return;
    }

    var dist = playerPos.distanceTo(hit.point);
    var hookRangeNow = currentHookRange();
    if (dist > hookRangeNow) {
      return;
    }

    if (gameMode !== 'run' && gameMode !== 'pursuit') playerBattery = Math.max(0, playerBattery - HOOK_COST);
    var hook = hooks[hookIndex];
    hook.active = true;
    hook.attachAt = simNow;
    hookedSinceGate = true;
    if (wallriding) exitWallride();
    hook.anchor.copy(hit.point);
    hook.restLength = Math.max(2.0, dist * HOOK_ATTACH_SLACK);
    hook.ropeMesh.visible = true;
    hook.tipMesh.visible = true;
    spawnSparkBurst(hit.point, hook.colorHex, 5, 2.3);

    if (hit.object.userData && hit.object.userData.botRef) {
      hook.attachedBot = hit.object.userData.botRef;
      hook.localOffset.copy(hit.point).sub(hook.attachedBot.pos);
      hook.anchorMesh = hit.object;
      try {
        hit.object.updateWorldMatrix(true, false);
        tmpAnchor.copy(hit.point);
        hook.anchorLocal.copy(hit.object.worldToLocal(tmpAnchor));
      } catch (eAnchor) {
        hook.anchorLocal.copy(hook.localOffset);
      }
    } else if (hit.object.userData && hit.object.userData.droneRef) {
      // Pursuit v1 grapple choice: a drone is a moving bot-style anchor (attachedBot
      // carries it because the anchor update only reads pos/vel/alive); the tug
      // toward the player is skipped for drones (they are heavy, anchor static-ish).
      hook.attachedBot = hit.object.userData.droneRef;
      hook.attachedDrone = hit.object.userData.droneRef;
      hook.localOffset.copy(hit.point).sub(hook.attachedBot.pos);
      hook.anchorMesh = hit.object;
      try {
        hit.object.updateWorldMatrix(true, false);
        tmpAnchor.copy(hit.point);
        hook.anchorLocal.copy(hit.object.worldToLocal(tmpAnchor));
      } catch (eDroneAnchor) {
        hook.anchorLocal.copy(hook.localOffset);
      }
    } else {
      hook.attachedBot = null;
      hook.attachedDrone = null;
      hook.anchorMesh = null;
    }
    playGrappleSfx(!!hook.attachedBot);
    incrementStat('grapples', 1);
    markPlayerActed();
    if (tutorialActive && tutorialStepIdx === 8) finishTutorial(true);
    if (gameMode === 'run' || gameMode === 'pursuit') startRunTimer();
    updateHUD();
  }

  // Easy mode: grapple a world surface in range, otherwise fire. Legacy: always hook.
  function smartClick(hookIndex, useTouch) {
    if (playerDead || bossCutsceneT > 0) return;
    if (isEasyControls()) {
      var ch = centreHit();
      lastCentreHit = ch;
      if (ch && !(ch.object.userData && (ch.object.userData.botRef || ch.object.userData.coreRef || ch.object.userData.droneRef)) && playerPos.distanceTo(ch.point) <= currentHookRange()) {
        shootHook(hookIndex, undefined, undefined, ch);
      } else {
        if (useTouch) { touchFiring = true; } else { mouseFiring = true; }
        fireWeapon();
      }
    } else {
      shootHook(hookIndex);
    }
  }

  function exitWallride() {
    wallriding = false;
    wallGraceT = 0;
    wallGravScale = 1;
  }

  // Wallride state machine (run mode; tutorial-arena exception for step 8 teaching).
  // Entry needs a fresh wall contact, speed into the wall, and fast tangential motion.
  // Perimeter walls are contacted via the arena clamp bound (resolver never overlaps
  // them because clampToArena stops the player 0.25m short) — synthesized as bound contact.
  function updateWallride(dt) {
    var ridingAllowed = (gameMode === 'run' || gameMode === 'pursuit' || tutorialActive);
    if (!ridingAllowed) {
      if (wallriding) exitWallride();
      rideRoll += (0 - rideRoll) * Math.min(1, 10 * dt);
      return;
    }
    var boundNx = 0;
    var boundNz = 0;
    var boundFresh = false;
    var boundLim = ARENA_HALF - 0.61;
    if (playerPos.x >= boundLim && preResVelX > 0.5) { boundNx = -1; boundFresh = true; }
    else if (playerPos.x <= -boundLim && preResVelX < -0.5) { boundNx = 1; boundFresh = true; }
    else if (playerPos.z >= boundLim && preResVelZ > 0.5) { boundNz = -1; boundFresh = true; }
    else if (playerPos.z <= -boundLim && preResVelZ < -0.5) { boundNz = 1; boundFresh = true; }
    var resolverFresh = (simNow - lastWallAt < 0.06) && (lastWallNormalX !== 0 || lastWallNormalZ !== 0);
    var contactFresh = boundFresh || resolverFresh;
    var curNx = boundFresh ? boundNx : lastWallNormalX;
    var curNz = boundFresh ? boundNz : lastWallNormalZ;
    var anyHookedNow = hooks[0].active || hooks[1].active;
    var velDotCurN = velocity.x * curNx + velocity.z * curNz;
    var preDotCurN = preResVelX * curNx + preResVelZ * curNz;
    var tangX = velocity.x - curNx * velDotCurN;
    var tangZ = velocity.z - curNz * velDotCurN;
    var tangSpeed = Math.sqrt(tangX * tangX + tangZ * tangZ);
    if (!wallriding) {
      if (!grounded && contactFresh && !anyHookedNow && preDotCurN < -0.5) {
        var needSpeed = WALLRIDE_ENTRY_SPEED;
        if (simNow - lastRideJumpAt < 1.0 && (curNx * rideJumpNormalX + curNz * rideJumpNormalZ) > 0.7) {
          needSpeed = WALLRIDE_REENTRY_SPEED;
        }
        if (tangSpeed > needSpeed) {
          wallriding = true;
          wallNormalV.set(curNx, 0, curNz);
          wallContactAt = simNow;
          wallGraceT = 0;
          wallGravScale = WALLRIDE_GRAVITY_SCALE;
          var rightXNow = Math.cos(yaw);
          var rightZNow = -Math.sin(yaw);
          var sideDot = rightXNow * (-curNx) + rightZNow * (-curNz);
          wallSideSign = sideDot >= 0 ? 1 : -1;
          wallrideEnteredAt = simNow;
          fovPulseUntil = simNow + 0.25;
          sparkTimer = 0;
          scrapeTimer = 0;
          sfxWallrideTick('enter');
        }
      }
    } else {
      if (grounded || anyHookedNow || tangSpeed < WALLRIDE_EXIT_SPEED) {
        exitWallride();
      } else if (contactFresh) {
        // Adopt current contact normal (covers corner carry: perpendicular new wall)
        wallNormalV.set(curNx, 0, curNz);
        wallContactAt = simNow;
        wallGraceT = 0;
        var rightXNow2 = Math.cos(yaw);
        var rightZNow2 = -Math.sin(yaw);
        var sideDot2 = rightXNow2 * (-curNx) + rightZNow2 * (-curNz);
        wallSideSign = sideDot2 >= 0 ? 1 : -1;
      } else {
        wallGraceT += dt;
        if (wallGraceT > WALLRIDE_GRACE_SECS) exitWallride();
      }
    }
    if (wallriding) {
      // Stick force into the wall so resolver contact persists; tangential untouched.
      if (contactFresh) {
        velocity.x += -wallNormalV.x * WALLRIDE_STICK_ACCEL * dt;
        velocity.z += -wallNormalV.z * WALLRIDE_STICK_ACCEL * dt;
      }
      sparkTimer -= dt;
      if (sparkTimer <= 0 && contactFresh) {
        sparkTimer = 0.03;
        sparkTmpA.copy(playerPos);
        sparkTmpA.y -= 0.8;
        sparkTmpB.copy(sparkTmpA);
        sparkTmpB.x += -wallNormalV.x * 1.4 + (Math.random() - 0.5) * 0.6;
        sparkTmpB.z += -wallNormalV.z * 1.4 + (Math.random() - 0.5) * 0.6;
        sparkTmpB.y -= 0.4 + Math.random() * 0.5;
        spawnTracer(sparkTmpA, sparkTmpB, 0xffaa33, 0.03, 0.18);
      }
      scrapeTimer -= dt;
      if (scrapeTimer <= 0) {
        scrapeTimer = 0.09;
        sfxWallrideTick('tick');
      }
      wallrideTimeSinceGate += dt;
      var graceFrac = wallGraceT > 0 ? Math.min(1, wallGraceT / WALLRIDE_GRACE_SECS) : 0;
      wallGravScale = WALLRIDE_GRAVITY_SCALE + (1 - WALLRIDE_GRAVITY_SCALE) * graceFrac;
    }
    var targetRoll = 0;
    if (wallriding && !reducedMotion) {
      // camera.rotation.z positive rolls horizon CCW (left down); wall on right (side +1)
      // must drop the right side, hence negative z.
      targetRoll = -wallSideSign * WALLRIDE_TILT_RAD;
    }
    if (reducedMotion) rideRoll = 0;
    else rideRoll += (targetRoll - rideRoll) * Math.min(1, 10 * dt);
  }

  function doWallJump() {
    if (simNow - lastWallJumpAt < 0.25) return false;
    if (simNow - lastWallAt > 0.25) return false;
    if (lastWallNormalX === 0 && lastWallNormalZ === 0) return false;
    lastWallJumpAt = simNow;
    var vnWall = velocity.x * lastWallNormalX + velocity.z * lastWallNormalZ;
    if (vnWall < 0) {
      velocity.x -= lastWallNormalX * vnWall;
      velocity.z -= lastWallNormalZ * vnWall;
    }
    velocity.x += lastWallNormalX * 9;
    velocity.z += lastWallNormalZ * 9;
    velocity.y = Math.max(velocity.y, 11.5);
    tutWallKicked = true;
    return true;
  }

  function doJumpOrBoost() {
    if (playerDead || bossCutsceneT > 0) return;
    if (hooks[0].active || hooks[1].active) {
      tutBoostFired = true;
      if (tutorialActive && tutorialStepIdx === 7) tutBoostCount += 1;
      var hsNow = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
      // Shared tangential release: same hook-jump boost/tangent momentum in every mode.
      if (hsNow > 0.5) {
        var tangBoost = Math.min(hsNow * HOOK_TANG_FACTOR, HOOK_TANG_CAP) / hsNow;
        velocity.x += velocity.x * tangBoost;
        velocity.z += velocity.z * tangBoost;
      }
      releaseAllHooks();
      velocity.y = Math.max(velocity.y + HOOK_JUMP_BOOST, HOOK_JUMP_BOOST);
      playGameSfx('jump');
    } else if (((gameMode === 'run' || gameMode === 'pursuit') || tutorialActive) && wallriding && spacePressedEdge) {
      var vnRide = velocity.x * wallNormalV.x + velocity.z * wallNormalV.z;
      if (vnRide < 0) {
        velocity.x -= wallNormalV.x * vnRide;
        velocity.z -= wallNormalV.z * vnRide;
      }
      velocity.x += wallNormalV.x * WALLRIDE_JUMP_BOOST;
      velocity.z += wallNormalV.z * WALLRIDE_JUMP_BOOST;
      var hSpeedRide = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
      if (hSpeedRide > 0.1) {
        var boostedSpeed = Math.min(hSpeedRide * 1.06, hSpeedRide + 4);
        var boostScale = boostedSpeed / hSpeedRide;
        velocity.x *= boostScale;
        velocity.z *= boostScale;
      }
      velocity.y = Math.max(velocity.y, 11.5);
      rideJumpNormalX = wallNormalV.x;
      rideJumpNormalZ = wallNormalV.z;
      lastRideJumpAt = simNow;
      exitWallride();
      spacePressedEdge = false;
      jumpBufferUntil = -9999;
      tutRideJumped = true;
      sfxWallrideTick('jump');
    } else if (((gameMode === 'run' || gameMode === 'pursuit') || tutorialActive) && !grounded && spacePressedEdge && doWallJump()) {
      spacePressedEdge = false;
      jumpBufferUntil = -9999;
    } else if (grounded) {
      velocity.y = ((gameMode === 'run' || gameMode === 'pursuit') ? 11.5 : JUMP_SPEED);
      grounded = false;
      playGameSfx('jump');
    } else if ((gameMode === 'run' || gameMode === 'pursuit') && (simNow - lastGroundedAt) <= 0.12) {
      // Coyote jump (run + pursuit only)
      velocity.y = 11.5;
      lastGroundedAt = -9999;
      jumpBufferUntil = -9999;
    }
  }

  canvas.addEventListener('mousedown', function (e) {
    unlockAudio();
    if (e.button === 1) {
      e.preventDefault();
      middleDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      return;
    }
    if (paused || (!isPointerLocked && !lockFallback)) {
      tryRequestPointerLock();
      return;
    }
    if (e.button === 0) {
      smartClick(0, false);
    } else if (e.button === 2) {
      shootHook(1);
    }
  });

  window.addEventListener('mouseup', function (e) {
    if (e.button === 1) {
      middleDragging = false;
    } else if (e.button === 0) {
      mouseFiring = false;
      releaseHook(0);
    } else if (e.button === 2) {
      releaseHook(1);
    }
  });

  document.addEventListener('mousemove', function (e) {
    if (isPointerLocked) {
      yaw -= (e.movementX || 0) * lookSens;
      pitch -= (e.movementY || 0) * lookSens;
      pitch = Math.max(-Math.PI * 0.48, Math.min(Math.PI * 0.48, pitch));
    } else if (middleDragging) {
      var dx = e.clientX - lastMouseX;
      var dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      yaw -= dx * lookSens * 1.4;
      pitch -= dy * lookSens * 1.4;
      pitch = Math.max(-Math.PI * 0.48, Math.min(Math.PI * 0.48, pitch));
    }
  });

  // Weapon firing
  function getMuzzleWorldPos() {
    // Third person: shots leave from the actual barrel tip of the right arm
    if (thirdPerson && playerBodyGroup.visible && playerArmRMuzzle) {
      playerArmRMuzzle.getWorldPosition(muzzleTmp);
      return muzzleTmp;
    }
    muzzleTmp.set(0.28, -0.2, -0.75);
    muzzleTmp.applyMatrix4(camera.matrixWorld);
    return muzzleTmp;
  }

  function fireWeapon() {
    if (playerDead || bossCutsceneT > 0) return;
    if (fireCooldown > 0 || reloadTimer > 0) return;
    var w = WEAPONS[currentWeapon];
    if (!w) return;
    // Behaviour kind from weapons.json (hitscan/spread/pierce/rocket/chain,
    // plus the superweapon kinds spray + pierce_splash). Unknown -> legacy branch.
    var wk = w.kind || '';
    if (currentWeapon === 'shotgun' && playerChoke) {
      w = Object.assign({}, w, {
        spread: (w.chokeSpread !== undefined ? w.chokeSpread : w.spread),
        damage: (w.chokeDamage !== undefined ? w.chokeDamage : w.damage)
      });
    }

    if (weaponAmmo <= 0 && gameMode !== 'run' && gameMode !== 'pursuit') {
      if (w.infinite) {
        reloadTimer = w.reloadTime;
        setStatus('Reloading Pistol...');
      } else {
        equipWeapon('pistol');
      }
      return;
    }

    markPlayerActed();
    if (gameMode === 'run' || gameMode === 'pursuit') startRunTimer();
    if (gameMode !== 'run' && gameMode !== 'pursuit') {
      weaponAmmo -= 1;
      ammoStore[currentWeapon] = weaponAmmo;
      if (weaponAmmo <= 0 && w.infinite) {
        reloadTimer = w.reloadTime;
      }
    }
    fireCooldown = w.cooldown * ((simNow < aegisUntil) ? AEGIS_FIRE_RATE : 1);
    vmRecoil = 0.14;
    triggerViewModelShot(w, wk);
    playShotSfx(currentWeapon);

    var muzzle = getMuzzleWorldPos();
    var lookDir = lookDirTmp;
    camera.getWorldDirection(lookDir);
    // Shot origin/direction: in third person the camera sits behind the player,
    // so fire from the barrel tip converged on the crosshair aim point.
    var shotOrigin = muzzle;
    var baseDir = lookDir;
    if (thirdPerson && playerBodyGroup.visible) {
      shotAimTmp.copy(camera.position).addScaledVector(lookDir, 90);
      raycaster.set(camera.position, lookDir);
      var aimHits = raycaster.intersectObjects((weaponTargets && weaponTargets.length) ? weaponTargets : grappleTargets, false);
      if (aimHits.length) shotAimTmp.copy(aimHits[0].point);
      baseDir = shotDirTmp.subVectors(shotAimTmp, muzzle);
      if (baseDir.lengthSq() < 0.0001) baseDir = lookDir;
      else baseDir.normalize();
    }
    var muzzleFlashScale = 0.5;
    if (currentWeapon === 'shotgun') muzzleFlashScale = 1.1;
    else if (currentWeapon === 'railgun') muzzleFlashScale = 1.3;
    else if (currentWeapon === 'arc') muzzleFlashScale = 1.1;
    else if (currentWeapon === 'rpg') muzzleFlashScale = 1.2;
    else if (currentWeapon === 'super_minigun') muzzleFlashScale = 0.9;
    else if (currentWeapon === 'super_rail') muzzleFlashScale = 1.6;
    if (currentWeapon !== 'pulse' && currentWeapon !== 'super_minigun') spawnExplosion(muzzle, w.color, muzzleFlashScale);

    if (wk === 'rocket' || currentWeapon === 'rpg') {
      var rMesh = poolAcquire(rocketPool, rocketFactory);
      if (rMesh) {
        rMesh.position.copy(shotOrigin).addScaledVector(baseDir, 0.9);
        rockets.push({
          mesh: rMesh,
          pos: rMesh.position.clone(),
          vel: baseDir.clone().multiplyScalar(38),
          life: 3.5,
          smokeTimer: 0
        });
      }
    } else {
      var pellets = w.pellets || 1;
      var spread = w.spread || 0;
      for (var p = 0; p < pellets; p++) {
        var dir = pelletDirTmp;
        dir.copy(baseDir);
        if (spread > 0) {
          dir.x += (Math.random() - 0.5) * spread;
          dir.y += (Math.random() - 0.5) * spread;
          dir.z += (Math.random() - 0.5) * spread;
          dir.normalize();
        }
        raycaster.set(shotOrigin, dir);
        var hits = raycaster.intersectObjects((weaponTargets && weaponTargets.length) ? weaponTargets : grappleTargets, false);
        var endPt = endPtTmp;
        endPt.copy(shotOrigin).addScaledVector(dir, 90);
        var pelletHitAny = false;
        var pelletHitBot = null;
        for (var hi = 0; hi < hits.length; hi++) {
          var obj = hits[hi].object;
          if (obj.userData && obj.userData.botRef) {
            if (!obj.userData.botRef.alive) continue;
            lastKillWeapon = currentWeapon;
            lastKillDist = shotOrigin.distanceTo(hits[hi].point);
            damageBot(obj.userData.botRef, w.damage, dir, w.knockback);
            endPt.copy(hits[hi].point);
            pelletHitAny = true;
            pelletHitBot = obj.userData.botRef;
            if (wk === 'chain' || currentWeapon === 'arc') {
              spawnExplosion(endPt, w.color, 1.0);
              var chainBest = null;
              var chainBestD2 = 81;
              for (var abi = 0; abi < bots.length; abi++) {
                var chainBot = bots[abi];
                if (!chainBot.alive || chainBot === pelletHitBot) continue;
                var chDx = chainBot.pos.x - endPt.x;
                var chDy = chainBot.pos.y - endPt.y;
                var chDz = chainBot.pos.z - endPt.z;
                var chD2 = chDx * chDx + chDy * chDy + chDz * chDz;
                if (chD2 < chainBestD2) { chainBestD2 = chD2; chainBest = chainBot; }
              }
              if (chainBest) {
                arcAimTmp.copy(chainBest.pos);
                arcAimTmp.y += 0.45 * chainBest.classScale;
                arcDirTmp.subVectors(arcAimTmp, endPt);
                if (arcDirTmp.lengthSq() > 0.0001) arcDirTmp.normalize(); else arcDirTmp.set(0, 1, 0);
                damageBot(chainBest, w.chainDamage || 16, arcDirTmp, (w.knockback || 12) * 0.5);
                spawnTracer(endPt, arcAimTmp, 0x67e8f9, 0.03, 0.25);
                spawnExplosion(arcAimTmp, w.color, 0.8);
              }
            } else if (wk === 'pierce' || wk === 'pierce_splash' || currentWeapon === 'railgun') {
              var pierceBest = null;
              var pierceBestT = Infinity;
              for (var pbi2 = 0; pbi2 < bots.length; pbi2++) {
                var pierceBot = bots[pbi2];
                if (!pierceBot.alive || pierceBot === pelletHitBot) continue;
                var prx = pierceBot.pos.x - endPt.x;
                var pry = pierceBot.pos.y - endPt.y;
                var prz = pierceBot.pos.z - endPt.z;
                var pierceT = prx * dir.x + pry * dir.y + prz * dir.z;
                if (pierceT <= 0) continue;
                var piercePerp2 = prx * prx + pry * pry + prz * prz - pierceT * pierceT;
                if (piercePerp2 > 1.69) continue;
                if (shotOrigin.distanceTo(pierceBot.pos) > 90) continue;
                if (pierceT < pierceBestT) { pierceBestT = pierceT; pierceBest = pierceBot; }
              }
              if (pierceBest && hasLOS(endPt, pierceBest.pos)) {
                damageBot(pierceBest, w.damage * 0.5, dir, w.knockback * 0.5);
                spawnExplosion(pierceBest.pos, w.color, 1.2);
              }
              if (wk === 'pierce_splash' && w.splashRadius) {
                var sr2 = w.splashRadius * w.splashRadius;
                for (var sbi = 0; sbi < bots.length; sbi++) {
                  var sb = bots[sbi];
                  if (!sb.alive || sb === pelletHitBot || sb === pierceBest) continue;
                  var sdx = sb.pos.x - endPt.x;
                  var sdy = sb.pos.y - endPt.y;
                  var sdz = sb.pos.z - endPt.z;
                  if (sdx * sdx + sdy * sdy + sdz * sdz > sr2) continue;
                  arcDirTmp.set(sdx, sdy + 0.2, sdz);
                  if (arcDirTmp.lengthSq() > 0.0001) arcDirTmp.normalize(); else arcDirTmp.set(0, 1, 0);
                  damageBot(sb, w.splashDamage || 40, arcDirTmp, (w.knockback || 20) * 0.4);
                }
              }
            }
            break;
          } else if (obj.userData && obj.userData.sentryRef) {
            if (obj.userData.sentryRef.alive) damageSentry(obj.userData.sentryRef, w.damage);
            endPt.copy(hits[hi].point);
            pelletHitAny = true;
            break;
          } else if (obj.userData && obj.userData.droneRef) {
            if (obj.userData.droneRef.alive) damageDrone(obj.userData.droneRef, w.damage, dir, w.knockback);
            endPt.copy(hits[hi].point);
            pelletHitAny = true;
            break;
          } else if (obj.userData && obj.userData.coreRef) {
            damageCore(obj.userData.coreRef, w.damage);
            endPt.copy(hits[hi].point);
            pelletHitAny = true;
            break;
          } else {
            endPt.copy(hits[hi].point);
            pelletHitAny = true;
            break;
          }
        }
        var isPierceKind = (wk === 'pierce' || wk === 'pierce_splash' || currentWeapon === 'railgun');
        var isChainKind = (wk === 'chain' || currentWeapon === 'arc');
        if (isPierceKind && pelletHitAny) {
          spawnExplosion(endPt, w.color, wk === 'pierce_splash' ? 2.6 : 2.0);
        }
        if (isChainKind && pelletHitAny && !pelletHitBot) {
          spawnExplosion(endPt, w.color, 0.8);
        }
        var trWidth = (wk === 'pierce_splash' || wk === 'pierce' || currentWeapon === 'railgun') ? (wk === 'pierce_splash' ? 0.13 : 0.09)
          : (isChainKind ? 0.05 : (wk === 'spray' ? 0.035 : 0.024));
        var trLife = (wk === 'pierce_splash') ? 0.45
          : (isPierceKind ? 0.4 : (isChainKind ? 0.3 : (wk === 'spray' ? 0.06 : (wk === 'spread' || currentWeapon === 'shotgun' ? 0.16 : (currentWeapon === 'pulse' ? 0.15 : 0.11)))));
        spawnTracer(muzzle, endPt, w.color, trWidth, trLife);
      }
      if (wk === 'spread' || currentWeapon === 'shotgun') {
        velocity.addScaledVector(baseDir, ((gameMode === 'run' || gameMode === 'pursuit') ? -5.5 : -3.2));
      }
      if ((wk === 'pierce' || (wk === '' && currentWeapon === 'railgun')) && (gameMode === 'run' || gameMode === 'pursuit')) {
        velocity.addScaledVector(baseDir, -4);
      }
    }

    if (weaponAmmo <= 0 && !w.infinite) {
      if (w.super) {
        var superOffName = w.name.toUpperCase();
        clearSuperWeaponState(true);
        setStatus(superOffName + ' OFFLINE');
      } else {
        equipWeapon('pistol');
      }
    } else {
      updateHUD();
    }
  }

  var CODE_KEY_MAP = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyQ: 'q', KeyE: 'e', KeyF: 'f', KeyC: 'c', KeyM: 'm', KeyR: 'r', KeyT: 't', KeyB: 'b', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Digit6: '6', Space: ' ' };
  function codeToKey(e) {
    if (e && e.code && CODE_KEY_MAP[e.code]) return CODE_KEY_MAP[e.code];
    return (e && typeof e.key === 'string') ? e.key.toLowerCase() : '';
  }

  document.addEventListener('keydown', function (e) {
    if (capturingAction) return;
    // Esc while running unlocked (drag-look fallback) pauses back to the menu —
    // without this, fallback mode has no pause at all once the lock is gone.
    if ((e.code === 'Escape' || e.key === 'Escape') && !isPointerLocked && lockFallback && !paused && overlayEl && overlayEl.classList.contains('hidden')) {
      e.preventDefault();
      lockFallback = false;
      paused = true;
      releaseAllHooks();
      clearKeys();
      if (playBtn) playBtn.textContent = 'RESUME';
      overlayEl.classList.remove('hidden');
      return;
    }
    // Esc in the pause menu (RESUME showing) un-pauses straight back into the game
    if ((e.code === 'Escape' || e.key === 'Escape') && paused && !lockFallback && overlayEl && !overlayEl.classList.contains('hidden') && playBtn && playBtn.textContent === 'RESUME') {
      e.preventDefault();
      tryRequestPointerLock();
      return;
    }
    if (e.code === 'Tab' || e.key === 'Tab') {
      if (!paused) {
        e.preventDefault();
        if (!scoreboardOpen) showScoreboard();
      } else {
        hideScoreboard();
      }
      return;
    }
    if (typeof e.key !== 'string' && !e.code) return;
    var k = codeToKey(e);
    var actDown = actionForCode(e.code);
    var tagNow = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    cheatFeed(e, tagNow);
    if (!actDown && (e.code === 'KeyM' || k === 'm') && !e.repeat && tagNow !== 'INPUT' && tagNow !== 'SELECT' && tagNow !== 'TEXTAREA') {
      setSfxEnabled(!sfxEnabled, true);
      return;
    }
    if (actDown) {
      if (e.code) actionCodeDown[e.code] = true;
      actionsDown[actDown] = true;
    }
    if (k === ' ' || k === 'arrowup' || k === 'arrowdown' || k === 'arrowleft' || k === 'arrowright') {
      e.preventDefault();
    }
    keys[k] = true;
    if (actDown === 'jump') {
      spaceHeld = true;
      if (!e.repeat) {
        spacePressedEdge = true;
        jumpBufferUntil = simNow + 0.10;
      }
    }

    // Gauntlet/Pursuit restart works even while paused/results are up (single R);
    // pre-start R only fires with the overlay hidden (no lock request behind the menu)
    if (k === 'r' && (gameMode === 'run' || gameMode === 'pursuit') && tagNow !== 'INPUT' && tagNow !== 'SELECT' && tagNow !== 'TEXTAREA') {
      var rStartedNow = (gameMode === 'pursuit') ? (pursuitStarted || pursuitFinished) : (runStarted || runFinished);
      var rOverlayHidden = !(overlayEl && overlayEl.classList && !overlayEl.classList.contains('hidden'));
      if (rStartedNow || rOverlayHidden) {
        if (e.repeat) return;
        restartRunKey();
        return;
      }
    }

    if (k === 't' && tutorialActive && !(overlayEl && !overlayEl.classList.contains('hidden'))) {
      finishTutorial(false);
      return;
    }

    if (e.code === 'Backspace') e.preventDefault();
    if (actDown === 'restartMatch' && !e.repeat) {
      armRestartKey();
      return;
    }

    if (paused) return;

    if (actDown === 'forward' || actDown === 'back' || actDown === 'left' || actDown === 'right') {
      markPlayerActed();
      if ((gameMode === 'run' || gameMode === 'pursuit') && !runStarted) startRunTimer();
    }

    if (actDown === 'jump') {
      if (!e.repeat) doJumpOrBoost();
    } else if (actDown === 'dash') {
      if (!e.repeat) tryStartDash();
    } else if (k === 'r') {
      releaseAllHooks();
    } else if (actDown === 'fire') {
      heldFiring = true;
      fireWeapon();
    } else if (actDown === 'grappleL') {
      if (!e.repeat) smartClick(0, false);
    } else if (actDown === 'grappleR') {
      if (!e.repeat) shootHook(1);
    } else if (k === 'v' && !e.repeat) {
      setThirdPerson(!thirdPerson, true);
    } else if (k === 'b' && !e.repeat) {
      toggleChoke();
    } else if (actDown === 'prevWeapon') {
      if (prevWeapon && ownedWeapons[prevWeapon] && prevWeapon !== currentWeapon) {
        if (!WEAPONS[prevWeapon].infinite && ammoStore[prevWeapon] <= 0) {
          setStatus(WEAPONS[prevWeapon].name + ' empty - previous weapon skipped');
        } else {
          equipWeapon(prevWeapon);
        }
      }
    } else if (k >= '1' && k <= '8') {
      var target = WEAPON_ORDER[parseInt(k, 10) - 1];
      if (target) {
        if (ownedWeapons[target]) {
          equipWeapon(target);
        } else {
          hintFlashText = lockedWeaponHint(target);
          hintFlashUntil = simNow + 1.5;
          setText(controlHintEl, hintFlashText);
        }
      }
    }
  });

  document.addEventListener('keyup', function (e) {
    if (e.code === 'Tab' || e.key === 'Tab') {
      if (scoreboardOpen) e.preventDefault();
      hideScoreboard();
      return;
    }
    if (typeof e.key !== 'string' && !e.code) return;
    var k = codeToKey(e);
    var actUp = actionForCode(e.code);
    keys[k] = false;
    if (actUp) {
      if (e.code) delete actionCodeDown[e.code];
      var actStillHeld = false;
      for (var acCode in actionCodeDown) {
        if (actionForCode(acCode) === actUp) { actStillHeld = true; break; }
      }
      actionsDown[actUp] = actStillHeld;
    }
    if (actUp === 'jump') spaceHeld = !!actionsDown.jump;
    if (actUp === 'fire' && !actionsDown.fire) heldFiring = false;
    if (actUp === 'grappleL') {
      mouseFiring = false;
      releaseHook(0);
    }
    if (actUp === 'grappleR') releaseHook(1);
  });

  document.addEventListener('wheel', function (e) {
    if (!isPointerLocked) return;
    if (e.deltaY > 0) { cycleWeapon(1); }
    else if (e.deltaY < 0) { cycleWeapon(-1); }
  }, { passive: true });

  // --- Gamepad (guarded; zero-cost when absent) ---
  var padPrevButtons = [];
  var padIndex = null;
  var padAnnounced = false;
  window.addEventListener('gamepadconnected', function (e) {
    if (e && e.gamepad) padIndex = e.gamepad.index;
    if (!padAnnounced) {
      padAnnounced = true;
      setStatus('Gamepad connected — RT fire · LB/RB grapple · A jump');
    }
  });
  function padDeadzone(v) {
    var av = Math.abs(v);
    if (av < 0.18) return 0;
    return v;
  }
  function pollGamepad(dt) {
    padMoveMag = 0;
    pollGamepad._mx = 0;
    pollGamepad._my = 0;
    if (capturingAction || !window.navigator || !window.navigator.getGamepads) return;
    var gp = null;
    try {
      var pads = window.navigator.getGamepads();
      if (padIndex !== null && pads[padIndex]) gp = pads[padIndex];
      else {
        for (var gpi = 0; gpi < pads.length; gpi++) {
          if (pads[gpi]) { gp = pads[gpi]; padIndex = gpi; break; }
        }
      }
    } catch (ePadPoll) { return; }
    if (!gp || !gp.axes || !gp.buttons) return;
    var axMove = padDeadzone(gp.axes[0] || 0);
    var ayMove = padDeadzone(gp.axes[1] || 0);
    padMoveMag = Math.sqrt(axMove * axMove + ayMove * ayMove);
    if (padMoveMag > 0.25) {
      markPlayerActed();
      if ((gameMode === 'run' || gameMode === 'pursuit') && !runStarted) startRunTimer();
    }
    var sensMultPad = LOOK_SENS_BASE ? (lookSens / LOOK_SENS_BASE) : 1;
    var axLook = padDeadzone(gp.axes[2] || 0);
    var ayLook = padDeadzone(gp.axes[3] || 0);
    if (axLook !== 0 || ayLook !== 0) {
      yaw -= axLook * 2.6 * dt * sensMultPad;
      pitch -= ayLook * 2.2 * dt * sensMultPad;
      pitch = Math.max(-Math.PI * 0.48, Math.min(Math.PI * 0.48, pitch));
    }
    function padBtn(i) { return !!(gp.buttons[i] && gp.buttons[i].pressed); }
    function padEdge(i) { return padBtn(i) && !padPrevButtons[i]; }
    function padReleased(i) { return !padBtn(i) && !!padPrevButtons[i]; }
    if (padBtn(7)) heldFiring = true;
    else if (padPrevButtons[7]) heldFiring = false;
    if (padEdge(6)) smartClick(0, false);
    if (padReleased(6)) { mouseFiring = false; releaseHook(0); }
    if (padEdge(5)) shootHook(1);
    if (padReleased(5)) releaseHook(1);
    jumpHeldPad = padBtn(0);
    if (padEdge(0)) {
      spacePressedEdge = true;
      jumpBufferUntil = simNow + 0.10;
      doJumpOrBoost();
    }
    padSlideHeld = padBtn(2);
    if (padEdge(3)) cycleWeapon(1);
    if (padEdge(4)) tryStartDash();
    if (padEdge(9)) {
      try { if (document.exitPointerLock) document.exitPointerLock(); } catch (ePadPause) {}
      if (overlayEl) overlayEl.classList.remove('hidden');
    }
    for (var pbi2 = 0; pbi2 < gp.buttons.length; pbi2++) {
      padPrevButtons[pbi2] = padBtn(pbi2);
    }
    pollGamepad._mx = axMove;
    pollGamepad._my = ayMove;
  }
  pollGamepad._mx = 0;
  pollGamepad._my = 0;

  // --- Touch controls (guarded; desktop unaffected) ---
  document.addEventListener('touchstart', function () {
    unlockAudio();
    if (document.body && document.body.classList) {
      try { document.body.classList.add('touch-ui'); } catch (eTouchUi) {}
    }
  }, { passive: true });

  var stickPointerId = null;
  var stickOriginX = 0;
  var stickOriginY = 0;
  function stickClampOrigin(cx, cy) {
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;
    var ox = Math.max(50, Math.min(cx, vw * 0.55));
    var oy = Math.max(vh * 0.3, Math.min(cy, vh - 50));
    return { x: ox, y: oy };
  }
  function stickHandle(e) {
    if (!touchStickEl) return;
    var dx = (e.clientX || 0) - stickOriginX;
    var dy = (e.clientY || 0) - stickOriginY;
    var lenS = Math.sqrt(dx * dx + dy * dy);
    if (lenS > 42) { dx = dx / lenS * 42; dy = dy / lenS * 42; }
    touchMoveX = dx / 42;
    touchMoveY = dy / 42;
    if (touchStickKnobEl) {
      touchStickKnobEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }
  }
  function stickRelease() {
    stickPointerId = null;
    touchMoveX = 0;
    touchMoveY = 0;
    if (touchStickKnobEl) touchStickKnobEl.style.transform = '';
    if (touchStickEl) {
      touchStickEl.style.left = '';
      touchStickEl.style.top = '';
      touchStickEl.style.right = '';
      touchStickEl.style.bottom = '';
    }
  }
  if (touchStickEl) {
    touchStickEl.addEventListener('pointerdown', function (e) {
      stickPointerId = e.pointerId;
      var org = stickClampOrigin(e.clientX || 0, e.clientY || 0);
      stickOriginX = org.x;
      stickOriginY = org.y;
      touchStickEl.style.left = (org.x - 55) + 'px';
      touchStickEl.style.top = (org.y - 55) + 'px';
      touchStickEl.style.right = 'auto';
      touchStickEl.style.bottom = 'auto';
      try { touchStickEl.setPointerCapture(e.pointerId); } catch (eCap) {}
      stickHandle(e);
      e.preventDefault();
    });
    window.addEventListener('pointermove', function (e) {
      if (e.pointerId === stickPointerId) stickHandle(e);
    });
    window.addEventListener('pointerup', function (e) {
      if (e.pointerId === stickPointerId) stickRelease();
    });
    window.addEventListener('pointercancel', function (e) {
      if (e.pointerId === stickPointerId) stickRelease();
    });
  }

  var canvasTouchId = null;
  var lastCanvasTouchX = 0;
  var lastCanvasTouchY = 0;
  canvas.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) {
      canvasTouchId = e.touches[0].identifier;
      lastCanvasTouchX = e.touches[0].clientX;
      lastCanvasTouchY = e.touches[0].clientY;
    }
    if (!isPointerLocked) e.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchmove', function (e) {
    for (var ti = 0; ti < e.touches.length; ti++) {
      var tch = e.touches[ti];
      if (tch.identifier === canvasTouchId) {
        var tdx = tch.clientX - lastCanvasTouchX;
        var tdy = tch.clientY - lastCanvasTouchY;
        lastCanvasTouchX = tch.clientX;
        lastCanvasTouchY = tch.clientY;
        if (!paused) {
          yaw -= tdx * lookSens * 2.2;
          pitch -= tdy * lookSens * 2.2;
          pitch = Math.max(-Math.PI * 0.48, Math.min(Math.PI * 0.48, pitch));
        }
      }
    }
    if (!isPointerLocked) e.preventDefault();
  }, { passive: false });
  function canvasTouchEnd(e) {
    for (var ti2 = 0; ti2 < e.changedTouches.length; ti2++) {
      if (e.changedTouches[ti2].identifier === canvasTouchId) canvasTouchId = null;
    }
  }
  canvas.addEventListener('touchend', canvasTouchEnd);
  canvas.addEventListener('touchcancel', canvasTouchEnd);

  try {
    var touchBtns = document.querySelectorAll('.touch-btn');
    for (var tbi = 0; tbi < touchBtns.length; tbi++) {
      (function (btn) {
        var kind = btn.getAttribute ? btn.getAttribute('data-touch') : null;
        btn.addEventListener('touchstart', function (e) {
          e.preventDefault();
          if (paused) return;
          if (kind === 'grapple') {
            smartClick(0, true);
          } else if (kind === 'fire') {
            touchFiring = true;
            fireWeapon();
          } else if (kind === 'jump') {
            spaceHeld = true;
            spacePressedEdge = true;
            jumpBufferUntil = simNow + 0.10;
            doJumpOrBoost();
          } else if (kind === 'slide') {
            touchSlideHeld = true;
          } else if (kind === 'dash') {
            if (tryStartDash()) {
              try { if (window.navigator && window.navigator.vibrate) window.navigator.vibrate(15); } catch (eVibDash) {}
            }
          } else if (kind === 'weapon') {
            cycleWeapon(1);
            try { if (window.navigator && window.navigator.vibrate) window.navigator.vibrate(15); } catch (eVib) {}
          }
        }, { passive: false });
        btn.addEventListener('touchend', function (e) {
          e.preventDefault();
          if (kind === 'grapple') {
            releaseHook(0);
            touchFiring = false;
          } else if (kind === 'fire') {
            touchFiring = false;
          } else if (kind === 'slide') {
            touchSlideHeld = false;
          } else if (kind === 'jump') {
            spaceHeld = false;
          }
        }, { passive: false });
      })(touchBtns[tbi]);
    }
  } catch (eBtns) { /* touch buttons are cosmetic on desktop */ }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      releaseAllHooks();
      clearKeys();
      hideScoreboard();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      recoverPointerState();
      if (!rafId) {
        lastTime = performance.now();
        lastFpsTs = 0;
        rafId = requestAnimationFrame(animate);
      }
    }
  });

  window.addEventListener('focus', function () {
    recoverPointerState();
  });

  window.addEventListener('blur', function () {
    releaseAllHooks();
    clearKeys();
    hideScoreboard();
  });

  // AABB collision resolution
  // Hard positional safety net (runs after AABB resolution): entities can never
  // leave the arena laterally or pierce the ceiling, even if a fling tunnels a wall.
  function clampToArena(pos, vel) {
    var bound = ARENA_HALF - 0.6;
    if (pos.x > bound) {
      pos.x = bound;
      if (vel.x > 0) vel.x = 0;
    } else if (pos.x < -bound) {
      pos.x = -bound;
      if (vel.x < 0) vel.x = 0;
    }
    if (pos.z > bound) {
      pos.z = bound;
      if (vel.z > 0) vel.z = 0;
    } else if (pos.z < -bound) {
      pos.z = -bound;
      if (vel.z < 0) vel.z = 0;
    }
    if (pos.y > 30) {
      pos.y = 30;
      if (vel.y > 0) vel.y = 0;
    }
  }

  function resolveEntityAABB(pos, vel, halfW, halfH, halfD, recordWall) {
    var isGrounded = false;

    // Floor clamp (same for all arena variants)
    if (pos.y - halfH < 0) {
      pos.y = halfH;
      if (vel.y < 0) vel.y = 0;
      isGrounded = true;
    }

    var gridCols = collidersInXZRange(pos.x - halfW, pos.x + halfW, pos.z - halfD, pos.z + halfD);
    for (var gi = 0; gi < gridCols.length; gi++) {
      var c = gridCols[gi];
      if (c.enabled === false) continue;
      var ox = Math.min(pos.x + halfW, c.maxX) - Math.max(pos.x - halfW, c.minX);
      if (ox <= 0) continue;
      var oy = Math.min(pos.y + halfH, c.maxY) - Math.max(pos.y - halfH, c.minY);
      if (oy <= 0) continue;
      var oz = Math.min(pos.z + halfD, c.maxZ) - Math.max(pos.z - halfD, c.minZ);
      if (oz <= 0) continue;

      // Push along the minimum penetration axis and out through the NEAREST
      // face (centre side). Velocity must not pick the ejection side: an entity
      // grazing the far face while moving away would be teleported across the
      // whole collider (e.g. a bot snapping several metres sideways). Fast
      // player movement goes through sub-stepped integration instead, so a
      // single pass can never cross the centre plane of a collider.
      if (ox <= oy && ox <= oz) {
        var pushLeft = pos.x < (c.minX + c.maxX) * 0.5;
        if (recordWall) {
          lastWallNormalX = pushLeft ? -1 : 1;
          lastWallNormalZ = 0;
          lastWallAt = simNow;
        }
        if (pushLeft) {
          pos.x = c.minX - halfW;
          if (vel.x > 0) vel.x = 0;
        } else {
          pos.x = c.maxX + halfW;
          if (vel.x < 0) vel.x = 0;
        }
      } else if (oz <= oy && oz <= ox) {
        var pushBack = pos.z < (c.minZ + c.maxZ) * 0.5;
        if (recordWall) {
          lastWallNormalX = 0;
          lastWallNormalZ = pushBack ? -1 : 1;
          lastWallAt = simNow;
        }
        if (pushBack) {
          pos.z = c.minZ - halfD;
          if (vel.z > 0) vel.z = 0;
        } else {
          pos.z = c.maxZ + halfD;
          if (vel.z < 0) vel.z = 0;
        }
      } else {
        var pushDown = pos.y < (c.minY + c.maxY) * 0.5;
        if (pushDown) {
          pos.y = c.minY - halfH;
          if (vel.y > 0) vel.y = 0;
        } else {
          pos.y = c.maxY + halfH;
          if (vel.y < 0) vel.y = 0;
          isGrounded = true;
        }
      }
    }

    return isGrounded;
  }

  function rebuildColliderGrid() {
    colliderGrid = new Map();
    if (!colliders || !colliders.length) return;
    for (var ci = 0; ci < colliders.length; ci++) {
      var c = colliders[ci];
      if (!c) continue;
      var cIx0 = Math.floor(c.minX / COLLIDER_GRID_CELL);
      var cIx1 = Math.floor(c.maxX / COLLIDER_GRID_CELL);
      var cIz0 = Math.floor(c.minZ / COLLIDER_GRID_CELL);
      var cIz1 = Math.floor(c.maxZ / COLLIDER_GRID_CELL);
      for (var cIx = cIx0; cIx <= cIx1; cIx++) {
        for (var cIz = cIz0; cIz <= cIz1; cIz++) {
          var cKey = cIx + ',' + cIz;
          var cArr = colliderGrid.get(cKey);
          if (!cArr) { cArr = []; colliderGrid.set(cKey, cArr); }
          cArr.push(c);
        }
      }
    }
  }

  // Returns a SHARED scratch array. Never call this (or pointInAnyCollider /
  // bossPointClear) while iterating a previous result: the next query clears it.
  function collidersInXZRange(minX, maxX, minZ, maxZ) {
    var out = colliderQueryScratch;
    out.length = 0;
    if (!colliderGrid) return out;
    var qIx0 = Math.floor(minX / COLLIDER_GRID_CELL);
    var qIx1 = Math.floor(maxX / COLLIDER_GRID_CELL);
    var qIz0 = Math.floor(minZ / COLLIDER_GRID_CELL);
    var qIz1 = Math.floor(maxZ / COLLIDER_GRID_CELL);
    colliderGridStamp++;
    for (var qIx = qIx0; qIx <= qIx1; qIx++) {
      for (var qIz = qIz0; qIz <= qIz1; qIz++) {
        var qArr = colliderGrid.get(qIx + ',' + qIz);
        if (!qArr) continue;
        for (var qJ = 0; qJ < qArr.length; qJ++) {
          var qC = qArr[qJ];
          if (qC._gridStamp === colliderGridStamp) continue;
          qC._gridStamp = colliderGridStamp;
          out.push(qC);
        }
      }
    }
    return out;
  }

  function pointInAnyCollider(p) {
    var pCols = collidersInXZRange(p.x, p.x, p.z, p.z);
    for (var i = 0; i < pCols.length; i++) {
      var c = pCols[i];
      if (c.enabled === false) continue;
      if (p.x >= c.minX && p.x <= c.maxX && p.y >= c.minY && p.y <= c.maxY && p.z >= c.minZ && p.z <= c.maxZ) {
        return true;
      }
    }
    return false;
  }

  var losRaycaster = new THREE.Raycaster();
  var losDirTmp = new THREE.Vector3();
  function hasLOS(from, to) {
    losDirTmp.subVectors(to, from);
    var d = losDirTmp.length();
    if (d < 0.05) return true;
    losDirTmp.divideScalar(d);
    losRaycaster.set(from, losDirTmp);
    losRaycaster.far = d - 0.05;
    var hits = losRaycaster.intersectObjects(colliderMeshes, false);
    return !hits.length;
  }

  function explodeRocket(pos) {
    var w = WEAPONS.rpg;
    spawnExplosion(pos, 0xff5522, Math.min(w.splashRadius, 4.2));
    spawnShockRing(pos.x, Math.max(0.08, pos.y - 0.5), pos.z, 0xffa54d, Math.min(w.splashRadius, 4.2), 0.36, 0.75);
    spawnSparkBurst(pos, 0xffa54d, 9, 4.4);
    lastKillWeapon = 'rpg';

    // Damage & knockback bots
    for (var i = 0; i < bots.length; i++) {
      var bot = bots[i];
      if (!bot.alive) continue;
      var dist = bot.pos.distanceTo(pos);
      if (dist < w.splashRadius && hasLOS(pos, bot.pos)) {
        var falloff = 1 - dist / w.splashRadius;
        var dir = new THREE.Vector3().subVectors(bot.pos, pos);
        if (dir.lengthSq() < 0.001) dir.set(0, 1, 0);
        dir.normalize();
        lastKillDist = dist;
        damageBot(bot, w.damage * falloff, dir, w.knockback * falloff);
      }
    }

    // Splash also damages the course sentry (Gauntlet Run)
    var runCourseSplash = currentCourse();
    if (runCourseSplash && runCourseSplash.sentry && runCourseSplash.sentry.alive) {
      var sPosSplash = runCourseSplash.sentry.pos;
      var sDistSplash = sPosSplash.distanceTo(pos);
      if (sDistSplash < w.splashRadius && hasLOS(pos, sPosSplash)) {
        damageSentry(runCourseSplash.sentry, w.damage * (1 - sDistSplash / w.splashRadius));
      }
    }

    // Splash also damages spider drones (Pursuit Escape)
    for (var sdi2 = 0; sdi2 < spiderDrones.length; sdi2++) {
      var sDrone = spiderDrones[sdi2];
      if (!sDrone.active || !sDrone.alive) continue;
      var sdDist = sDrone.pos.distanceTo(pos);
      if (sdDist < w.splashRadius && hasLOS(pos, sDrone.pos)) {
        var sdDir = new THREE.Vector3().subVectors(sDrone.pos, pos);
        if (sdDir.lengthSq() < 0.001) sdDir.set(0, 1, 0);
        sdDir.normalize();
        damageDrone(sDrone, w.damage * (1 - sdDist / w.splashRadius), sdDir, w.knockback);
      }
    }

    // Splash also damages husk cores (Gauntlet Run)
    for (var hci2 = 0; hci2 < huskCores.length; hci2++) {
      var hcore3 = huskCores[hci2];
      if (!hcore3.alive || hcore3.courseIdx !== currentCourseIdx) continue;
      var cDist = hcore3.pos.distanceTo(pos);
      if (cDist < w.splashRadius && hasLOS(pos, hcore3.pos)) {
        damageCore(hcore3, w.damage * (1 - cDist / w.splashRadius));
      }
    }

    // Rocket-jump knockback for player (self-hit also costs hull in arena)
    var pDist = playerPos.distanceTo(pos);
    if (pDist < 8) addTrauma((1 - pDist / 8) * 0.5);
    if (pDist < w.splashRadius && hasLOS(pos, playerPos)) {
      var pFalloff = 1 - pDist / w.splashRadius;
      var pDir = new THREE.Vector3().subVectors(playerPos, pos);
      if (pDir.lengthSq() < 0.001) pDir.set(0, 1, 0);
      pDir.normalize();
      velocity.addScaledVector(pDir, 18 * pFalloff);
      if (pFalloff > 0.15) {
        incrementStat('rocketJumps', 1);
        addTrauma(0.25);
        if (gameMode !== 'run' && gameMode !== 'pursuit') damagePlayer(Math.round(18 * pFalloff), 'OWN RPG', pos);
      }
    }
  }

  // Distance from point P to segment A-B (sniper ray check)
  function pointSegmentDistance(p, a, b) {
    var abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
    var apx = p.x - a.x, apy = p.y - a.y, apz = p.z - a.z;
    var lenSq = abx * abx + aby * aby + abz * abz;
    var t = lenSq > 0.0001 ? (apx * abx + apy * aby + apz * abz) / lenSq : 0;
    t = Math.max(0, Math.min(1, t));
    var cx = a.x + abx * t, cy = a.y + aby * t, cz = a.z + abz * t;
    var dx = p.x - cx, dy = p.y - cy, dz = p.z - cz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  function updateHUD() {
    setText(hudHealthEl, String(Math.max(0, Math.ceil(playerHealth))));
    if (healthFillEl) {
      var hpctW = Math.max(0, Math.min(100, Math.round(playerHealth)));
      if (hpctW !== lastHealthWidthPct) {
        healthFillEl.style.width = hpctW + '%';
        lastHealthWidthPct = hpctW;
      }
    }
    if (hudShieldEl && hudShieldEl.style) {
      var shieldW = Math.max(0, Math.ceil(playerOvershield || 0));
      var shieldShownW = shieldW > 0;
      if (shieldShownW) setText(hudShieldEl, '+' + shieldW);
      if (shieldShownW !== hudShieldShownState) {
        hudShieldShownState = shieldShownW;
        hudShieldEl.style.display = shieldShownW ? 'inline' : 'none';
      }
    }
    if (batteryFillEl) {
      var bpctW = ((gameMode === 'run' || gameMode === 'pursuit') ? 100 : Math.max(0, Math.min(100, Math.round(playerBattery))));
      if (bpctW !== lastBatteryWidthPct) {
        batteryFillEl.style.width = bpctW + '%';
        lastBatteryWidthPct = bpctW;
      }
      if (batteryFillEl.classList) {
        var battLowW = bpctW < 24 && bpctW >= 12;
        var battCritW = bpctW < 12;
        try {
          if (battLowW !== lastBattLowState) {
            lastBattLowState = battLowW;
            batteryFillEl.classList.toggle('low', battLowW);
          }
          if (battCritW !== lastBattCritState) {
            lastBattCritState = battCritW;
            batteryFillEl.classList.toggle('crit', battCritW);
          }
        } catch (eBattCls) {}
      }
    }
    if (hudChargeEl) {
      var chargeDispW = ((gameMode === 'run' || gameMode === 'pursuit') ? 100 : Math.max(0, Math.min(100, Math.round(playerBattery))));
      var chargeLowW = chargeDispW < 24 && chargeDispW >= 12;
      var chargeCritW = chargeDispW < 12;
      try {
        if (chargeLowW !== lastChargeLowState) {
          lastChargeLowState = chargeLowW;
          hudChargeEl.classList.toggle('low', chargeLowW);
        }
        if (chargeCritW !== lastChargeCritState) {
          lastChargeCritState = chargeCritW;
          hudChargeEl.classList.toggle('crit', chargeCritW);
        }
      } catch (eHudChargeCls) {}
      setText(hudChargeEl, String(chargeDispW));
    }
    if (damageVignetteEl && damageVignetteEl.classList) {
      var vignetteLowW = playerHealth <= 30;
      if (vignetteLowW !== lastVignetteLowState) {
        lastVignetteLowState = vignetteLowW;
        try { damageVignetteEl.classList.toggle('low', vignetteLowW); } catch (e2) {}
      }
    }
    setText(hudScoreEl, String(score));
    if (hudWeaponEl) {
      var w = WEAPONS[currentWeapon];
      var chokeTag = (playerChoke && currentWeapon === 'shotgun') ? ' · CHOKE' : '';
      var superTag = '';
      if (w && w.super) {
        superTag = ' · ' + Math.max(0, Math.ceil(superExpireAt - simNow)) + 's';
      }
      setText(hudWeaponEl, reloadTimer > 0
        ? w.name + ' (Reload)'
        : w.name + ' (' + weaponAmmo + ')' + chokeTag + superTag);
    }
    if (hudSpeedEl) {
      if (gameMode === 'run') {
        var hSpdHud = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
        setText(hudSpeedEl, hSpdHud.toFixed(1) + ' m/s');
        try { hudSpeedEl.classList.toggle('fast', hSpdHud > 16); } catch (eFastCls) {}
        if (speedStateEl) {
          var speedStateTxt = isSliding ? 'SLIDE' : (wallriding ? 'WALLRIDE' : (!grounded ? 'AIR' : ((bhopChainCount > 0 && simNow < bhopChainUntil) ? 'BHOP' : '')));
          setText(speedStateEl, speedStateTxt);
          try { speedStateEl.classList.toggle('wallride', wallriding); } catch (eWallCls) {}
        }
      } else {
        setText(hudSpeedEl, velocity.length().toFixed(1) + ' m/s');
        try { hudSpeedEl.classList.remove('fast'); } catch (eFastCls2) {}
        if (speedStateEl) setText(speedStateEl, '');
      }
    }
    if (leftHookDot) {
      var leftHookedW = !!hooks[0].active;
      if (leftHookedW !== lastLeftHookActiveState) {
        lastLeftHookActiveState = leftHookedW;
        if (leftHookedW) leftHookDot.classList.add('active');
        else leftHookDot.classList.remove('active');
      }
    }
    if (rightHookDot) {
      var rightHookedW = !!hooks[1].active;
      if (rightHookedW !== lastRightHookActiveState) {
        lastRightHookActiveState = rightHookedW;
        if (rightHookedW) rightHookDot.classList.add('active');
        else rightHookDot.classList.remove('active');
      }
    }
    // Weapon slots: cached at init, single ammo branch, dirty-checked classes/text
    for (var si = 0; si < cachedWeaponSlots.length; si++) {
      var slot = cachedWeaponSlots[si];
      var wt = slot.weapon;
      if (slot.el && slot.el.classList) {
        var slotActiveW = (wt === currentWeapon);
        if (slotActiveW !== slot._lastActive) {
          slot._lastActive = slotActiveW;
          if (slotActiveW) slot.el.classList.add('active');
          else slot.el.classList.remove('active');
        }
        var slotLockedW = !(ownedWeapons[wt]);
        var slotReloadingW = (wt === currentWeapon && reloadTimer > 0);
        try {
          if (slotLockedW !== slot._lastLocked) {
            slot._lastLocked = slotLockedW;
            slot.el.classList.toggle('locked', slotLockedW);
          }
          if (slotReloadingW !== slot._lastReloading) {
            slot._lastReloading = slotReloadingW;
            slot.el.classList.toggle('reloading', slotReloadingW);
          }
        } catch (eSlotCls) {}
        if (slot.lockEl && ownedWeapons[wt] && slot._lastLockHidden !== true) {
          slot._lastLockHidden = true;
          slot.lockEl.style.display = 'none';
        }
      }
      if (slot.ammoEl && wt && WEAPONS[wt]) {
        setText(slot.ammoEl, !ownedWeapons[wt] ? '-' : String(wt === currentWeapon ? weaponAmmo : ammoStore[wt]));
      }
    }
  }

  function updateCrosshairRange() {
    var hit = centreHit();
    lastCentreHit = hit;
    var inRange = false;
    var isBot = false;
    if (hit) {
      var bRef = hit.object.userData && (hit.object.userData.botRef || hit.object.userData.coreRef || hit.object.userData.sentryRef || hit.object.userData.droneRef);
      isBot = !!bRef;
      inRange = playerPos.distanceTo(hit.point) <= currentHookRange();
    }
    if (crosshairEl && crosshairEl.classList) {
      if (inRange) crosshairEl.classList.add('in-range');
      else crosshairEl.classList.remove('in-range');
      if (isBot) crosshairEl.classList.add('target-bot');
      else crosshairEl.classList.remove('target-bot');
    }
    var hintTxt;
    var anyHookedH = hooks[0].active || hooks[1].active;
    var chargeLowH = (gameMode !== 'run' && playerBattery < 12);
    if (controlHintEl && controlHintEl.classList) {
      try {
        if (chargeLowH) controlHintEl.classList.add('low');
        else controlHintEl.classList.remove('low');
      } catch (eHintLowCls) {}
    }
    var touchUiHint = false;
    try { touchUiHint = !!(document.body && document.body.classList && document.body.classList.contains('touch-ui')); } catch (eTouchHint2) {}
    var touchHintTxt = 'GRAPPLE: hook or fire · FIRE: hold · JUMP: boost';
    if (hintFlashText && simNow < hintFlashUntil) {
      hintTxt = hintFlashText;
    } else if (anyHookedH) {
      hintTxt = 'Release LMB/RMB to drop · Space: boost off';
    } else if (chargeLowH) {
      hintTxt = 'CHARGE LOW — click does nothing · land to recharge faster';
    } else if (touchUiHint) {
      hintTxt = touchHintTxt;
    } else if (gameMode === 'run') {
      hintTxt = gauntletHintText();
    } else if (!isEasyControls()) {
      hintTxt = 'Hold LMB/RMB grapple · F fire';
    } else if (hit && isBot) {
      hintTxt = 'Over bot — LMB fires · RMB grapples the bot';
    } else if (hit && inRange) {
      hintTxt = 'HOLD LMB: grapple · RMB: 2nd hook · release mouse to let go';
    } else {
      hintTxt = 'LMB hold: fire · aim at wall/floor: LMB grapples';
    }
    setText(controlHintEl, hintTxt);
  }

  function updateHookVisual(hook, sideSign) {
    if (!hook.active) return;
    if (playerBodyGroup.visible) {
      // Third-person (or death tumble): ropes leave from the actual palm tips
      var handTip = sideSign < 0 ? playerHandLTip : playerHandRTip;
      if (handTip) handTip.getWorldPosition(tmpVecA);
      else { tmpVecA.set(sideSign * 0.38, -0.25, -0.4); tmpVecA.applyMatrix4(camera.matrixWorld); }
    } else {
      tmpVecA.set(sideSign * 0.38, -0.25, -0.4);
      tmpVecA.applyMatrix4(camera.matrixWorld);
    }

    tmpVecB.subVectors(hook.anchor, tmpVecA);
    var len = tmpVecB.length();
    if (len < 0.05) return;

    hook.ropeMesh.position.copy(tmpVecA).addScaledVector(tmpVecB, 0.5);
    var unitLen = tmpVecB.length(); // tmpVecB still holds anchor - origin before normalise below
    tmpVecB.divideScalar(unitLen);
    hook.ropeMesh.quaternion.setFromUnitVectors(beamUp, tmpVecB);
    hook.tipMesh.position.copy(hook.anchor);

    // Rope energy: beads stream from palm to anchor, rope thickens with tension,
    // tip pulses. Reduced motion keeps the rope steady and hides the beads.
    var taut = len > hook.restLength * 0.97;
    if (!reducedMotion) {
      var ropePulse = taut ? 1 + 0.22 * Math.sin(simNow * 26 + sideSign) : 1 + 0.06 * Math.sin(simNow * 9);
      hook.ropeMesh.scale.set(ropePulse, len, ropePulse);
      var tipPulse = 1 + 0.12 * Math.sin(simNow * 10 + sideSign * 1.7) + (taut ? 0.08 : 0);
      hook.tipMesh.scale.set(tipPulse, tipPulse, tipPulse);
      var beadSpeed = 2.3 + (taut ? 1.3 : 0);
      for (var hbvi = 0; hbvi < hook.beads.length; hbvi++) {
        var bm2 = hook.beads[hbvi];
        var frac = (simNow * beadSpeed + hbvi / hook.beads.length) % 1;
        var taper = Math.sin(frac * Math.PI);
        bm2.visible = true;
        bm2.position.copy(tmpVecA).addScaledVector(tmpVecB, frac * len);
        var bs = (0.55 + 0.65 * taper) * (taut ? 1.2 : 1) * (0.8 + 0.2 * Math.min(1, len / 10));
        bm2.scale.set(bs, bs, bs);
        bm2.material.color.setHex(hook.colorHex);
        bm2.material.opacity = 0.25 + 0.7 * taper;
      }
    } else {
      hook.ropeMesh.scale.set(1, len, 1);
      hook.tipMesh.scale.set(1, 1, 1);
      for (var hbri = 0; hbri < hook.beads.length; hbri++) hook.beads[hbri].visible = false;
    }
  }

  var PICKUP_CSS = { shotgun: '#f97316', pulse: '#facc15', railgun: '#22d3ee', rpg: '#ef4444', pistol: '#facc15', arc: '#67e8f9', super_minigun: '#f59e0b', super_rail: '#c084fc', golden_pistol: '#ffc83d', party_popper: '#ff4fd8' };
  var MINIMAP_DASH_ARRAY = [4, 3];
  function drawMinimap() {
    if (!minimapEl || !minimapCtx) return;
    try {
      var size = minimapEl.width || 140;
      var mapV = function (v) { return (v + ARENA_HALF) / (ARENA_HALF * 2) * size; };
      var ctx = minimapCtx;
      ctx.fillStyle = '#0b1020';
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, size - 4, size - 4);
      if (currentVariantIslands && ARENA_VARIANTS[activeArenaVariantId]) {
        ctx.fillStyle = '#1e293b';
        var islCols = ARENA_VARIANTS[activeArenaVariantId].colliders;
        for (var isci = 0; isci < islCols.length; isci++) {
          var isc = islCols[isci];
          if (!isc.mesh || (isc.maxY - isc.minY) > 4) continue;
          ctx.fillRect(mapV(isc.minX), mapV(isc.minZ), Math.max(1, mapV(isc.maxX) - mapV(isc.minX)), Math.max(1, mapV(isc.maxZ) - mapV(isc.minZ)));
        }
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('N', size * 0.5, 13);
      ctx.textAlign = 'left';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mapV(0), mapV(spawnZ), 4, 0, Math.PI * 2);
      ctx.stroke();
      var j;
      for (j = 0; j < jumpPads.length; j++) {
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(mapV(jumpPads[j].x), mapV(jumpPads[j].z), 4, 0, Math.PI * 2);
        ctx.fill();
      }
      for (j = 0; j < pickups.length; j++) {
        if (gameMode === 'run' || gameMode === 'pursuit' || pickups[j].respawnTimer > 0) continue;
        ctx.fillStyle = PICKUP_CSS[pickups[j].type] || '#ffffff';
        ctx.fillRect(mapV(pickups[j].pos.x) - 3, mapV(pickups[j].pos.z) - 3, 6, 6);
      }
      if (gameMode === 'run') {
        var mmCourse = currentCourse();
        var mmRings = mmCourse.rings;
        try {
          ctx.setLineDash(MINIMAP_DASH_ARRAY);
          ctx.strokeStyle = 'rgba(255,47,214,0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (j = 0; j < mmRings.length; j++) {
            var rpx = mapV(mmRings[j].pos.x);
            var rpy = mapV(mmRings[j].pos.z);
            if (j === 0) ctx.moveTo(rpx, rpy);
            else ctx.lineTo(rpx, rpy);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        } catch (eRouteDash) {}
        for (j = 0; j < mmCourse.cores.length; j++) {
          if (!mmCourse.cores[j].alive) continue;
          ctx.fillStyle = '#ff7722';
          ctx.fillRect(mapV(mmCourse.cores[j].pos.x) - 3, mapV(mmCourse.cores[j].pos.z) - 3, 6, 6);
        }
        if (mmCourse.sentry && mmCourse.sentry.alive) {
          var smx = mapV(mmCourse.sentry.pos.x);
          var smy = mapV(mmCourse.sentry.pos.z);
          ctx.fillStyle = '#ff3355';
          ctx.beginPath();
          ctx.moveTo(smx, smy - 5);
          ctx.lineTo(smx + 5, smy + 4);
          ctx.lineTo(smx - 5, smy + 4);
          ctx.closePath();
          ctx.fill();
        }
        ctx.font = '9px monospace';
        ctx.textAlign = 'center';
        for (j = 0; j < mmRings.length; j++) {
          var cpx = mapV(mmRings[j].pos.x);
          var cpy = mapV(mmRings[j].pos.z);
          if (j < currentCP) {
            ctx.fillStyle = '#8a2a77';
            ctx.fillRect(cpx - 2.5, cpy - 2.5, 5, 5);
          } else if (j === currentCP) {
            ctx.fillStyle = '#ff2fd6';
            ctx.beginPath();
            ctx.moveTo(cpx, cpy - 6);
            ctx.lineTo(cpx + 6, cpy);
            ctx.lineTo(cpx, cpy + 6);
            ctx.lineTo(cpx - 6, cpy);
            ctx.closePath();
            ctx.fill();
            var pulseW = 9 + 2 * Math.sin(performance.now() * 0.006);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(cpx - pulseW * 0.5, cpy - pulseW * 0.5, pulseW, pulseW);
          } else {
            ctx.strokeStyle = '#ff2fd6';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(cpx - 3, cpy - 3, 6, 6);
          }
          ctx.fillStyle = (j === currentCP) ? '#ffffff' : '#ffd7f4';
          ctx.fillText(String(j + 1), cpx, cpy + 3);
        }
        ctx.textAlign = 'left';
      }
      if (gameMode === 'pursuit') {
        var minPursuitRoute = pursuitRoute();
        try {
          ctx.setLineDash(MINIMAP_DASH_ARRAY);
          ctx.strokeStyle = 'rgba(255,47,214,0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          var pursuitRoutePts = minPursuitRoute.mapPts;
          for (var prpi = 0; prpi < pursuitRoutePts.length; prpi++) {
            var prpx = mapV(pursuitRoutePts[prpi][0]);
            var prpy = mapV(pursuitRoutePts[prpi][1]);
            if (prpi === 0) ctx.moveTo(prpx, prpy);
            else ctx.lineTo(prpx, prpy);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        } catch (ePursuitRoute) {}
        // Exit marker: magenta diamond (same read as the run current-ring diamond)
        var pexx = mapV(minPursuitRoute.exit.x);
        var pexy = mapV(minPursuitRoute.exit.z);
        ctx.fillStyle = '#ff2fd6';
        ctx.beginPath();
        ctx.moveTo(pexx, pexy - 6);
        ctx.lineTo(pexx + 6, pexy);
        ctx.lineTo(pexx, pexy + 6);
        ctx.lineTo(pexx - 6, pexy);
        ctx.closePath();
        ctx.fill();
        var pulseWP = 9 + 2 * Math.sin(performance.now() * 0.006);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(pexx - pulseWP * 0.5, pexy - pulseWP * 0.5, pulseWP, pulseWP);
        // Spider drones: red-orange dots, white stroke
        for (var pdmi = 0; pdmi < spiderDrones.length; pdmi++) {
          var pdDrone = spiderDrones[pdmi];
          if (!pdDrone.active || !pdDrone.alive) continue;
          ctx.fillStyle = '#ff6a00';
          ctx.beginPath();
          ctx.arc(mapV(pdDrone.pos.x), mapV(pdDrone.pos.z), 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.textAlign = 'left';
      }
      for (j = 0; j < bots.length; j++) {
        if (gameMode === 'run' || gameMode === 'pursuit' || !bots[j].alive) continue;
        ctx.fillStyle = bots[j].classCss || '#ff4455';
        ctx.beginPath();
        ctx.arc(mapV(bots[j].pos.x), mapV(bots[j].pos.z), 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        var botLetter = bots[j].className ? bots[j].className.charAt(0) : '?';
        ctx.strokeStyle = '#0b1020';
        ctx.lineWidth = 3;
        ctx.strokeText(botLetter, mapV(bots[j].pos.x), mapV(bots[j].pos.z) + 3);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(botLetter, mapV(bots[j].pos.x), mapV(bots[j].pos.z) + 3);
        ctx.textAlign = 'left';
      }
      // Player triangle rotated by yaw (forward = -sin/-cos yaw in XZ)
      var px = mapV(playerPos.x), py = mapV(playerPos.z);
      var fwdAngle = Math.atan2(-Math.cos(yaw), -Math.sin(yaw));
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(fwdAngle);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(7, 0);
      ctx.lineTo(-5, -4.5);
      ctx.lineTo(-5, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } catch (err) { /* minimap is cosmetic */ }
  }

  // --- Bot combat helpers ---

  var muzzleScratch = new THREE.Vector3();
  var botAimTmp = new THREE.Vector3();
  var botPelletDirTmp = new THREE.Vector3();
  var boltZAxisTmp = new THREE.Vector3(0, 0, 1);

  // Per-bot LOS cache (150ms TTL) so burst/sniper starts don't raycast every frame
  function botHasLOS(bot, target, now, aimCheck) {
    if (aimCheck) {
      if ((now - bot.aimLosCacheAt) < 150) return bot.aimLosCacheOk;
    } else if ((now - bot.losCacheAt) < 150) return bot.losCacheOk;
    var ok = hasLOS(botMuzzle(bot), target);
    if (aimCheck) {
      bot.aimLosCacheAt = now;
      bot.aimLosCacheOk = ok;
    } else {
      bot.losCacheAt = now;
      bot.losCacheOk = ok;
    }
    return ok;
  }

  function botMuzzle(bot, out) {
    var m = out || muzzleScratch;
    m.copy(bot.pos);
    m.y += 0.45 * bot.classScale;
    return m;
  }

  // Shared pooled enemy-bolt spawner (Module 22: also used by fan_barrage so
  // fan volleys reuse the existing pooled bolt/record path and wall blocking).
  function spawnPooledBolt(bot, origin, dir, speed, damage) {
    var cls = bot.cls;
    var boltMesh = poolAcquire(boltPool, boltFactory);
    if (!boltMesh) return false;
    boltMesh.material.color.setHex(cls.color);
    boltMesh.position.copy(origin);
    boltMesh.scale.set(1, 1, 2.2);
    boltMesh.quaternion.setFromUnitVectors(boltZAxisTmp, dir);
    var boltRec = acquireBoltRecord();
    boltRec.mesh = boltMesh;
    boltRec.pos.copy(origin);
    boltRec.prevPos.copy(origin);
    boltRec.vel.copy(dir).multiplyScalar(speed);
    boltRec.life = 2.5;
    boltRec.damage = damage;
    boltRec.sourceClass = cls.name.toUpperCase();
    boltRec.sourceBot = bot;
    boltRec.sentryRef = null;
    boltRec.originX = origin.x;
    boltRec.originZ = origin.z;
    enemyBolts.push(boltRec);
    return true;
  }

  function fireBotBolt(bot, now) {
    var cls = bot.cls;
    var muzzle = botMuzzle(bot);
    var dist = bot.pos.distanceTo(playerPos);
    var leadTime = dist / cls.boltSpeed * (cls.lead || 0.75);
    botAimTmp.copy(playerPos).addScaledVector(velocity, leadTime);
    botAimTmp.y += 0.15;
    // LOS recheck before EACH bolt via 150ms cache: abort the burst into its pause on blockage
    if (!botHasLOS(bot, botAimTmp, now, true)) {
      bot.burstLeft = 0;
      bot.burstPause = cls.burstPause * (0.85 + Math.random() * 0.4);
      return false;
    }
    kickBotRecoil(bot, 1.45);
    spawnSparkBurst(muzzle, cls.color, 3, 2.0);
    var baseDir = botAimTmp.sub(muzzle).normalize();
    var pellets = cls.pellets || 1;
    var boltDmg = Math.round(cls.boltDamage * (bot.isBoss ? (bot.bossDmgMul || 1) : 1));
    for (var pp = 0; pp < pellets; pp++) {
      var dir = botPelletDirTmp;
      dir.copy(baseDir);
      var spreadAmt = cls.spread + dist * 0.0015;
      dir.x += (Math.random() - 0.5) * spreadAmt * 2;
      dir.y += (Math.random() - 0.5) * spreadAmt;
      dir.z += (Math.random() - 0.5) * spreadAmt * 2;
      dir.normalize();
      spawnPooledBolt(bot, muzzle, dir, cls.boltSpeed, boltDmg);
    }
    return true;
  }

  function fireSniperShot(bot) {
    var muzzle = botMuzzle(bot);
    var target = bot.sniperTarget;
    if (!hasLOS(muzzle, target)) return false;
    kickBotRecoil(bot, 2.2);
    spawnSparkBurst(muzzle, 0xc084fc, 5, 2.8);
    spawnTracer(muzzle, target, 0xc084fc, 0.05, 0.3);
    var d = pointSegmentDistance(playerPos, muzzle, target);
    if (d < 0.9) {
      damagePlayer(bot.cls.boltDamage, bot.className.toUpperCase(), bot.pos);
    }
    shotsSinceRespawn += 1;
    return true;
  }

  function tryRepairHeal(bot) {
    var best = null;
    var bestMissing = 0.01;
    for (var i = 0; i < bots.length; i++) {
      var other = bots[i];
      if (other === bot || !other.alive) continue;
      if (bot.pos.distanceTo(other.pos) > 14) continue;
      var missing = other.maxHp - other.hp;
      if (missing > bestMissing) { bestMissing = missing; best = other; }
    }
    if (!best) return;
    if (!hasLOS(botMuzzle(bot), best.pos)) return;
    var healed = Math.min(20, bestMissing);
    best.hp = Math.min(best.maxHp, best.hp + healed);
    var from = bot.pos.clone(); from.y += 0.6;
    var to = best.pos.clone(); to.y += 0.4;
    spawnTracer(from, to, 0x22c55e, 0.045, 0.35);
    spawnExplosion(to, 0x22c55e, 1.6);
  }

  function pickBotGrappleAnchor(bot) {
    var best = null;
    var bestScore = Infinity;
    for (var i = 0; i < BOT_GRAPPLE_ANCHORS.length; i++) {
      var a = BOT_GRAPPLE_ANCHORS[i];
      var d = bot.pos.distanceTo(a);
      if (d < 7 || d > 27) continue;
      // Prefer anchors closest to the player (keeps the unit in the fight)
      var scoreD = a.distanceTo(playerPos);
      if (scoreD < bestScore) { bestScore = scoreD; best = a; }
    }
    return best;
  }

  // --- Adaptive quality (tiers, detection, governor) ---
  function persistQuality() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(QUALITY_STORAGE_KEY, JSON.stringify({ mode: qualityMode, resolved: currentTier, detected: detectedTier }));
        saveDirector();
      }
    } catch (ePersistQ) { /* cosmetic */ }
  }

  function resetGovernor() {
    govEmaMs = 16.7;
    govAccum = 0;
    govUpVotes = 0;
    govLastNow = 0;
    govPlayTime = 0;
    govManualLowVotes = 0;
    govWindowFrames = [];
    baselineSamples = [];
    sessionBaselineFps = 0;
    driftLowVotes = 0;
    fastLaneLowFrames = 0;
    longtaskCount = 0;
    try { lastGovStepAt = performance.now(); } catch (eGovNow) { lastGovStepAt = 0; }
  }

  function qualityAutoCapIndex() {
    var capIdx = QUALITY_LADDER.indexOf(detectedTier);
    if (capIdx < 0) capIdx = 0;
    if (probeTier) {
      var probeIdxCap = QUALITY_LADDER.indexOf(probeTier);
      if (probeIdxCap > capIdx) capIdx = probeIdxCap;
    }
    if (qualityToggleEl && !qualityToggleEl.checked) {
      capIdx = Math.max(capIdx, QUALITY_LADDER.indexOf('balanced'));
    }
    return capIdx;
  }

  function setPerfClass(el, clsName) {
    if (!el || !el.classList) return;
    try {
      el.classList.remove('perf-good');
      el.classList.remove('perf-mid');
      el.classList.remove('perf-bad');
      if (clsName) el.classList.add(clsName);
    } catch (ePerfCls) {}
  }

  function updatePerfHud() {
    if (hudFpsEl) {
      var fpsNow = Math.round(1000 / Math.max(1, govEmaMs));
      setText(hudFpsEl, String(fpsNow));
      setPerfClass(hudFpsEl, fpsNow >= 55 ? 'perf-good' : (fpsNow >= 30 ? 'perf-mid' : 'perf-bad'));
    }
  }

  // Ping v2: initiated from setInterval OUTSIDE animate() (no sim-dt distortion, no
  // pause staleness). Queue-free measurement via Performance Resource Timing: the
  // poll URL carries ?ping=<ts>; after fetch resolves we read the latest matching
  // resource entry and use responseEnd - startTime (network time only, so main-
  // thread jank cannot inflate it). JS timing is only a fallback when no entry
  // exists (e.g. file://). Median-of-3 smoothing; 1500ms AbortController timeout
  // shows '-'/dash and the next interval tick simply retries. Graphics decisions never
  // read ping; only cadence/display use it.
  function pollPing() {
    if (!hudPingEl || pingInFlight || document.hidden) return;
    pingInFlight = true;
    var pingT0 = 0;
    try { pingT0 = performance.now(); } catch (ePingNow) { pingT0 = 0; }
    var pingStamp = '';
    try { pingStamp = String(Date.now()); } catch (ePingStamp) { pingStamp = String(Math.round(pingT0)); }
    var pingUrl = '';
    try { pingUrl = window.location.href.split('#')[0] + (window.location.href.indexOf('?') >= 0 ? '&' : '?') + 'ping=' + pingStamp; } catch (ePingUrl) { pingUrl = ''; }
    var pingSettled = false;
    var pingTimeoutId = null;
    var pingAbort = null;
    try {
      if (window.AbortController) pingAbort = new window.AbortController();
    } catch (ePingAbortNew) { pingAbort = null; }
    function pingDone(msPing) {
      if (pingSettled) return;
      pingSettled = true;
      pingInFlight = false;
      if (pingTimeoutId) {
        try { clearTimeout(pingTimeoutId); } catch (ePingClr) {}
        pingTimeoutId = null;
      }
      if (!hudPingEl) return;
      if (msPing === null || typeof msPing !== 'number' || !isFinite(msPing) || msPing < 0) {
        pingSamples = [];
        setText(hudPingEl, '—');
        setPerfClass(hudPingEl, null);
        return;
      }
      pingSamples.push(msPing);
      if (pingSamples.length > 3) pingSamples = pingSamples.slice(pingSamples.length - 3);
      var pingSorted = pingSamples.slice().sort(function (pa, pb) { return pa - pb; });
      var pingDisplay;
      if (pingSorted.length === 1) pingDisplay = pingSorted[0];
      else if (pingSorted.length === 2) pingDisplay = Math.round((pingSorted[0] + pingSorted[1]) / 2);
      else pingDisplay = pingSorted[1];
      setText(hudPingEl, String(pingDisplay));
      setPerfClass(hudPingEl, pingDisplay >= 120 ? 'perf-bad' : (pingDisplay >= 60 ? 'perf-mid' : 'perf-good'));
    }
    if (pingAbort) {
      try {
        pingTimeoutId = setTimeout(function () {
          try { pingAbort.abort(); } catch (ePingAbortDo) {}
          pingDone(null);
        }, 1500);
      } catch (ePingAbortTimer) {}
    }
    var pingOpts = { method: 'HEAD', cache: 'no-store' };
    if (pingAbort) pingOpts.signal = pingAbort.signal;
    try {
      fetch(pingUrl, pingOpts).then(function () {
        if (pingSettled) return;
        var msPing = Math.round(performance.now() - pingT0);
        try {
          var pingEntries = performance.getEntriesByType('resource');
          if (pingEntries && pingEntries.length) {
            for (var pei = pingEntries.length - 1; pei >= 0; pei--) {
              var pingEntry = pingEntries[pei];
              if (pingEntry && typeof pingEntry.name === 'string' && pingEntry.name.indexOf('ping=') !== -1) {
                if (typeof pingEntry.responseEnd === 'number' && typeof pingEntry.startTime === 'number') {
                  msPing = Math.round(pingEntry.responseEnd - pingEntry.startTime);
                }
                break;
              }
            }
            if (pingEntries.length > 50) {
              try { performance.clearResourceTimings(); } catch (ePingClearRT) {}
            }
          }
        } catch (ePingRT) { /* fallback to JS timing above */ }
        pingDone(msPing);
      }).catch(function () { pingDone(null); });
    } catch (ePingFetch) {
      pingDone(null);
    }
  }
  try { pingTimerId = setInterval(pollPing, 2000); } catch (ePingInterval) { pingTimerId = null; }

  function disarmArmButton(btn) {
    if (!btn) return;
    btn._armed = false;
    if (btn._armTimer) {
      try { clearTimeout(btn._armTimer); } catch (eArmClr2) {}
      btn._armTimer = null;
    }
    if (btn._armLabel) btn.textContent = btn._armLabel;
    try {
      btn.classList.remove('arm');
      btn.classList.remove('armed');
    } catch (eArmCls3) {}
  }

  function armButton(btn, confirmedText, ms, fn) {
    if (!btn) return false;
    if (!btn._armed) {
      btn._armLabel = btn.textContent;
      btn._armed = true;
      btn.textContent = confirmedText;
      try {
        btn.classList.add('arm');
        btn.classList.add('armed');
      } catch (eArmCls4) {}
      btn._armTimer = setTimeout(function () { disarmArmButton(btn); }, ms || 2500);
      return false;
    }
    disarmArmButton(btn);
    if (fn) fn();
    return true;
  }

  function restartCurrentMode() {
    if (gameMode === 'pursuit') {
      setupPursuit();
    } else if (gameMode === 'run') {
      setupRun(currentCourseIdx);
    } else {
      resetGame();
    }
    if (overlayEl) overlayEl.classList.add('hidden');
    tryRequestPointerLock();
  }

  function armRestartKey() {
    var nowMsR = performance.now();
    if (restartKeyArmedAt && nowMsR - restartKeyArmedAt < 2000) {
      restartKeyArmedAt = 0;
      if (restartKeyTimer) {
        try { clearTimeout(restartKeyTimer); } catch (eRkClr) {}
        restartKeyTimer = null;
      }
      restartCurrentMode();
      return;
    }
    restartKeyArmedAt = nowMsR;
    showToast('Press BACKSPACE again to restart match');
    setStatus('Press BACKSPACE again to restart match');
    if (restartKeyTimer) {
      try { clearTimeout(restartKeyTimer); } catch (eRkClr2) {}
    }
    restartKeyTimer = setTimeout(function () { restartKeyArmedAt = 0; }, 2000);
  }

  if (pauseRestartBtnEl) {
    pauseRestartBtnEl.addEventListener('click', function () {
      armButton(pauseRestartBtnEl, 'SURE?', 2500, restartCurrentMode);
    });
  }

  function registerLambertMesh(mesh, isTrim) {
    if (!mesh || mesh.userData._lamReg) return;
    mesh.userData._lamReg = true;
    mesh.userData.stdMat = mesh.material;
    mesh.userData.isTrim = !!isTrim;
    // On low tiers swap immediately so late-spawned bots (boss/escorts/respawns)
    // never render with PBR materials until the next manual tier change.
    if (tierUsesLambert(currentTier)) {
      mesh.material = lambertForMat(mesh.userData.stdMat, mesh.userData.isTrim);
    }
    lambertSwapMeshes.push(mesh);
  }

  function lambertForMat(stdMat, isTrim) {
    if (!stdMat || !stdMat.color) return stdMat;
    if (isTrim) {
      var trimHex = stdMat.emissive ? stdMat.emissive.getHex() : stdMat.color.getHex();
      if (!trimBasicCache[trimHex]) {
        trimBasicCache[trimHex] = new THREE.MeshBasicMaterial({ color: trimHex });
      }
      return trimBasicCache[trimHex];
    }
    var cHex = stdMat.color.getHex();
    var emHex = 0;
    if (stdMat.emissive) {
      var emScaled = stdMat.emissive.clone().multiplyScalar(0.6);
      emHex = emScaled.getHex();
    }
    // Procedural floor textures must survive the low-tier swap: include the
    // map identity in the cache key and copy it onto the Lambert material.
    var mapUuid = stdMat.map ? stdMat.map.uuid : '';
    var key = cHex + '|' + emHex + '|' + mapUuid;
    if (!lambertCache[key]) {
      var lmMat = new THREE.MeshLambertMaterial({ color: cHex, emissive: emHex });
      if (stdMat.map) lmMat.map = stdMat.map;
      lambertCache[key] = lmMat;
    }
    return lambertCache[key];
  }

  var toneMappingEnabled = true;
  function setToneMappingEnabled(on) {
    if (on === toneMappingEnabled) return;
    toneMappingEnabled = on;
    renderer.toneMapping = on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
    // Tone mapping is compiled into every material's shader, so flag them for recompile.
    var seenMats = [];
    scene.traverse(function (o) {
      if (!o.material) return;
      var mats = Array.isArray(o.material) ? o.material : [o.material];
      for (var mi = 0; mi < mats.length; mi++) {
        var m = mats[mi];
        if (!m || seenMats.indexOf(m) >= 0) continue;
        seenMats.push(m);
        m.needsUpdate = true;
      }
    });
  }

  function applyDynamicScale() {
    var cap = (QUALITY_TIERS[currentTier] || QUALITY_TIERS.high).pixelRatioCap;
    var dpr = window.devicePixelRatio || 1;
    var maxScale = Math.min(dpr, cap);
    if (dynScale > maxScale) dynScale = maxScale;
    if (dynScale < 0.4) dynScale = 0.4;
    setRenderScale(dynScale);
  }

  function applyTier(tierName, reason) {
    var def = QUALITY_TIERS[tierName] || QUALITY_TIERS.high;
    if (!QUALITY_TIERS[tierName]) tierName = 'high';
    currentTier = tierName;
    var scale = Math.min(window.devicePixelRatio || 1, def.pixelRatioCap);
    dynScale = scale;
    dynBadVotes = 0;
    dynGoodVotes = 0;
    setToneMappingEnabled(def.toneMapping !== false);
    var shadowsOn = def.shadows;
    if (qualityMode === 'auto' && qualityToggleEl && !qualityToggleEl.checked) shadowsOn = false;
    dirLight.castShadow = shadowsOn;
    if (shadowsOn && def.shadowSize && dirLight.shadow && dirLight.shadow.mapSize) {
      if (dirLight.shadow.mapSize.x !== def.shadowSize) {
        dirLight.shadow.mapSize.set(def.shadowSize, def.shadowSize);
        if (dirLight.shadow.map) {
          dirLight.shadow.map.dispose();
          dirLight.shadow.map = null;
        }
      }
    }
    var isLowTier = (tierName === 'low' || tierName === 'low075' || tierName === 'performance');
    crosshairRate = def.crosshairRate;
    minimapRate = def.minimapRate;
    for (var bpi = 0; bpi < botPartMeshes.length; bpi++) {
      botPartMeshes[bpi].castShadow = def.botPartsCastShadow;
    }
    // Low tiers drop scene fog entirely: it costs per-fragment shader math and
    // per-material uniform uploads for an effect that is barely visible at the
    // short low-tier far plane.
    scene.fog = isLowTier ? null : arenaFog;
    if (arenaFog) arenaFog.far = def.fogFar;
    if (isLowTier) {
      for (var lmi = 0; lmi < lambertSwapMeshes.length; lmi++) {
        var lmMesh = lambertSwapMeshes[lmi];
        if (lmMesh.userData.stdMat) lmMesh.material = lambertForMat(lmMesh.userData.stdMat, lmMesh.userData.isTrim);
      }
      if (fillLight) fillLight.visible = false;
    } else {
      for (var lmi2 = 0; lmi2 < lambertSwapMeshes.length; lmi2++) {
        var lmMesh2 = lambertSwapMeshes[lmi2];
        if (lmMesh2.userData.stdMat) lmMesh2.material = lmMesh2.userData.stdMat;
      }
      if (fillLight) fillLight.visible = true;
    }
    camera.far = def.far;
    setRenderScale(scale);
    var statusTxt = def.label + ' · ' + scale.toFixed(2) + 'x';
    if (def.shadows && !shadowsOn) statusTxt += ' · shadows off';
    if (rendererAntialiasCreated && isLowTier) statusTxt += ' · restart for full Low';
    if (qualityStatusReason) statusTxt += ' · ' + qualityStatusReason;
    setText(qualityStatusEl, statusTxt);
    if (hudQualityEl) {
      var prTxt = scale.toFixed(2).replace(/0+$/, '').replace(/\.$/, '.0') + '×';
      var qTxt = def.label + ' ' + prTxt;
      var qTitle = '';
      if (isLowTier && rendererAntialiasCreated) {
        qTxt += '!';
        qTitle = 'Restart page for full Low (AA still on)';
      }
      setText(hudQualityEl, qTxt);
      try { hudQualityEl.title = qTitle; } catch (eQTtl) {}
      setPerfClass(hudQualityEl, tierName === 'high' ? 'perf-good' : (tierName === 'balanced' ? 'perf-mid' : 'perf-bad'));
    }
    applyArenaPalette();
    persistQuality();
    if (typeof reason === 'string' && (reason.indexOf('governor') === 0 || reason === 'manual-floor')) {
      showToast('Quality → ' + def.label + ' · ' + scale.toFixed(2) + 'x' + ((rendererAntialiasCreated && isLowTier) ? ' restart for full Low' : ''));
    }
  }

  function finishMenuProbe() {
    probeDone = true;
    if (!probeDts.length) return;
    var sumMs = 0;
    for (var pti = 0; pti < probeDts.length; pti++) sumMs += probeDts[pti];
    var meanMs = sumMs / probeDts.length;
    if (!meanMs || meanMs <= 0) return;
    var sortedDts = probeDts.slice().sort(function (pa, pb) { return pa - pb; });
    var p90Ms = sortedDts[Math.min(sortedDts.length - 1, Math.floor(sortedDts.length * 0.9))] || meanMs;
    // Honest probe: no fps inflation. Spiky frames penalize via p90 blend (conservative direction only).
    var effFps = 1000 / Math.max(meanMs, p90Ms * 0.85);
    var detIdx = QUALITY_LADDER.indexOf(detectedTier);
    if (detIdx < 0) detIdx = 0;
    var targetIdx = detIdx;
    if (effFps < 30) {
      targetIdx = QUALITY_LADDER.indexOf('low');
    } else if (effFps < 45) {
      targetIdx = Math.min(QUALITY_LADDER.indexOf('low'), detIdx + 1);
    }
    probeTier = QUALITY_LADDER[targetIdx];
    if (targetIdx > detIdx) {
      qualityStatusReason = 'menu probe';
      applyTier(probeTier, 'probe');
      saveDirector();
    }
  }

  function detectVotes() {
    if (cachedDetectVotes) return cachedDetectVotes;
    var votes = { weak: 0, med: 0, gpuWeak: false, gpuUnknown: false };
    try {
      var nav = window.navigator || {};
      if (typeof nav.deviceMemory === 'number') {
        if (nav.deviceMemory <= 2) votes.weak += 1;
        else if (nav.deviceMemory <= 4) votes.med += 1;
      } else {
        votes.med += 1;
      }
      if (typeof nav.hardwareConcurrency === 'number') {
        if (nav.hardwareConcurrency <= 2) votes.weak += 1;
        else if (nav.hardwareConcurrency <= 4) votes.med += 1;
      }
      var ua = String(nav.userAgent || '').toLowerCase();
      var coarse = false;
      try { coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (eMq) {}
      if (coarse || /android|iphone|ipad|ipod|mobile/.test(ua)) votes.med += 1;
      var gpuWeak = false;
      try {
        var probeCanvas = document.createElement('canvas');
        var gl = null;
        if (probeCanvas.getContext) {
          gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        }
        var rs = '';
        if (gl) {
          var ext = null;
          try { ext = gl.getExtension('WEBGL_debug_renderer_info'); } catch (eExt) {}
          if (ext) {
            try { rs = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || ''); } catch (eR1) {}
          }
          if (!rs) {
            try { rs = String(gl.getParameter(gl.RENDERER) || ''); } catch (eR2) {}
          }
        }
        rs = rs.toLowerCase();
        if (/swiftshader|llvmpipe|software/.test(rs)) { votes.weak += 1; gpuWeak = true; votes.gpuWeak = true; }
        else if (/hd graphics (2000|2500|3000|4000|4400|4600|5000|510|515|520|530|550|615|620)/.test(rs) || /adreno [345]\d\d/.test(rs)) { votes.weak += 1; gpuWeak = true; votes.gpuWeak = true; }
        else if (/(hd|uhd) graphics (610|620|630|640|650|655)/.test(rs) || /iris/.test(rs) || /adreno 6\d\d/.test(rs) || /mali-g(52|57)/.test(rs) || /intel|adreno|mali/.test(rs)) votes.med += 1;
        else if (!/(nvidia|geforce|amd|radeon|apple|qualcomm|samsung|powervr|imgtec|vivante)/.test(rs)) { votes.med += 1; votes.gpuUnknown = true; }
      } catch (eGlProbe) { votes.med += 1; votes.gpuUnknown = true; }
      if (!gpuWeak) {
        var bigScreen = false;
        try { bigScreen = !!(window.screen && window.screen.width >= 2560 && window.screen.height >= 1440); } catch (eScreen) {}
        if (bigScreen || (window.devicePixelRatio || 1) >= 2) votes.med += 1;
      }
    } catch (eDetect) { /* detection is best-effort */ }
    cachedDetectVotes = votes;
    return votes;
  }

  function tierFromVotes(votes) {
    // Weak-GPU vote dominates: legacy integrated/software GPUs start Low regardless of medium votes.
    if (votes.gpuWeak) return 'low';
    if (votes.weak >= 2) return 'low';
    if (votes.weak >= 1 || votes.med >= 2 || votes.gpuUnknown) return 'balanced';
    return 'high';
  }

  function detectInitialTier() {
    return tierFromVotes(detectVotes());
  }

  function loadDirector() {
    try {
      var rawDir = window.localStorage ? window.localStorage.getItem('scraplineDirector.v1') : null;
      if (rawDir) {
        var parsedDir = JSON.parse(rawDir);
        if (parsedDir) {
          if (parsedDir.detectedTier && QUALITY_TIERS[parsedDir.detectedTier]) directorData.detectedTier = parsedDir.detectedTier;
          if (parsedDir.lastGoodTier && QUALITY_TIERS[parsedDir.lastGoodTier]) directorData.lastGoodTier = parsedDir.lastGoodTier;
          if (parsedDir.lastResolvedTier && QUALITY_TIERS[parsedDir.lastResolvedTier]) directorData.lastResolvedTier = parsedDir.lastResolvedTier;
          if (typeof parsedDir.lastSessionMedianFps === 'number') directorData.lastSessionMedianFps = parsedDir.lastSessionMedianFps;
          if (parsedDir.manualMode && QUALITY_TIERS[parsedDir.manualMode]) directorData.manualMode = parsedDir.manualMode;
        }
      }
    } catch (eDirLoad) { /* defaults */ }
    if (!directorData.manualMode || !directorData.lastResolvedTier) {
      try {
        var rawLegacyDir = window.localStorage ? window.localStorage.getItem(QUALITY_STORAGE_KEY) : null;
        if (rawLegacyDir) {
          var parsedLegacyDir = JSON.parse(rawLegacyDir);
          if (parsedLegacyDir) {
            if (!directorData.manualMode && parsedLegacyDir.mode && parsedLegacyDir.mode !== 'auto' && QUALITY_TIERS[parsedLegacyDir.mode]) {
              directorData.manualMode = parsedLegacyDir.mode;
            }
            if (!directorData.lastResolvedTier && parsedLegacyDir.resolved && QUALITY_TIERS[parsedLegacyDir.resolved]) {
              directorData.lastResolvedTier = parsedLegacyDir.resolved;
            }
          }
        }
      } catch (eDirLegacy) { /* cosmetic */ }
    }
    directorData.detectedTier = detectInitialTier();
  }

  function saveDirector() {
    directorData.detectedTier = detectedTier;
    directorData.lastResolvedTier = currentTier;
    directorData.manualMode = (qualityMode === 'auto') ? null : qualityMode;
    try {
      // Persist only the known director fields: session-only scratch values
      // (underscore-prefixed keys on directorData, if any) must never be saved.
      var directorOut = {
        detectedTier: directorData.detectedTier,
        lastGoodTier: directorData.lastGoodTier,
        lastResolvedTier: directorData.lastResolvedTier,
        lastSessionMedianFps: directorData.lastSessionMedianFps,
        manualMode: directorData.manualMode
      };
      if (window.localStorage) window.localStorage.setItem('scraplineDirector.v1', JSON.stringify(directorOut));
    } catch (eDirSave) { /* cosmetic */ }
  }

  function refreshBatteryCap() {
    var navBat = window.navigator || {};
    if (!navBat.getBattery) return;
    stavBatteryRetry(navBat);
  }

  function stavBatteryRetry(navBat) {
    try {
      navBat.getBattery().then(function (batteryInfo) {
        function updateBatteryCap() {
          var dischargingNow = false;
          var lowNow = false;
          try {
            dischargingNow = !batteryInfo.charging;
            lowNow = typeof batteryInfo.level === 'number' && batteryInfo.level < 0.3;
          } catch (eBatRead) {}
          batteryCapActive = dischargingNow && lowNow;
          if (batteryCapActive && qualityMode === 'auto' && currentTier === 'high') {
            qualityStatusReason = 'battery below 30%';
            applyTier('balanced', 'battery-cap');
          }
        }
        updateBatteryCap();
        try {
          batteryInfo.addEventListener('levelchange', updateBatteryCap);
          batteryInfo.addEventListener('chargingchange', updateBatteryCap);
        } catch (eBatListen) {}
      }).catch(function () { /* battery API denied/absent */ });
    } catch (eBatCall) { /* guarded */ }
  }

  function initQuality() {
    var savedMode = null;
    var savedResolved = null;
    try {
      var rawSaved = window.localStorage ? window.localStorage.getItem(QUALITY_STORAGE_KEY) : null;
      if (rawSaved) {
        var parsedSaved = JSON.parse(rawSaved);
        if (parsedSaved) {
          if (parsedSaved.mode === 'auto' || parsedSaved.mode === 'high' || parsedSaved.mode === 'balanced' || parsedSaved.mode === 'low' || parsedSaved.mode === 'performance') {
            savedMode = parsedSaved.mode;
          }
          if (parsedSaved.resolved && QUALITY_TIERS[parsedSaved.resolved]) savedResolved = parsedSaved.resolved;
        }
      }
    } catch (eLoadQ) { /* cosmetic */ }
    // Storage wins over the DOM default; the select is then synced FROM storage.
    var modeVal = savedMode || (qualitySelectEl && qualitySelectEl.value) || 'auto';
    if (modeVal !== 'auto' && modeVal !== 'high' && modeVal !== 'balanced' && modeVal !== 'low' && modeVal !== 'performance') modeVal = 'auto';
    qualityMode = modeVal;
    if (qualitySelectEl) qualitySelectEl.value = modeVal;
    loadDirector();
    detectedTier = detectInitialTier();
    qualityStatusReason = detectVotes().gpuWeak ? 'weak GPU detected' : '';
    resetGovernor();
    refreshBatteryCap();
    var startTier;
    if (qualityMode === 'auto') {
      var worstIdx = QUALITY_LADDER.indexOf(detectedTier);
      if (savedResolved) {
        worstIdx = Math.max(worstIdx, QUALITY_LADDER.indexOf(savedResolved));
      }
      if (directorData.lastGoodTier && QUALITY_TIERS[directorData.lastGoodTier]) {
        worstIdx = Math.max(worstIdx, QUALITY_LADDER.indexOf(directorData.lastGoodTier));
      }
      worstIdx = Math.max(worstIdx, qualityAutoCapIndex());
      startTier = QUALITY_LADDER[worstIdx];
    } else {
      startTier = qualityMode;
    }
    applyTier(startTier, 'init');
  }

  if (qualitySelectEl) {
    qualitySelectEl.addEventListener('change', function () {
      qualityMode = qualitySelectEl.value || 'auto';
      if (qualityMode !== 'auto' && qualityMode !== 'high' && qualityMode !== 'balanced' && qualityMode !== 'low' && qualityMode !== 'performance') qualityMode = 'auto';
      resetGovernor();
      applyTier(qualityMode === 'auto' ? QUALITY_LADDER[Math.max(qualityAutoCapIndex(), Math.max(0, sessionTierFloorIdx - 1))] : qualityMode, 'select');
    });
  }

  // Reset Auto learning: clears the director history and resets the legacy
  // quality key to plain auto (no remembered manual/last-resolved tier), then
  // reloads so detection + the menu probe re-run cleanly from defaults.
  // Reload is the simplest reliable re-probe: initQuality()/loadDirector() only
  // run at startup, and AA/shadow decisions are init-time renderer settings.
  if (resetLearningBtnEl) {
    resetLearningBtnEl.addEventListener('click', function () {
      if (resetLearningInFlight) return;
      resetLearningInFlight = true;
      try { resetLearningBtnEl.disabled = true; } catch (eResetLearnDisable) {}
      try {
        if (window.localStorage) {
          window.localStorage.removeItem('scraplineDirector.v1');
          window.localStorage.setItem(QUALITY_STORAGE_KEY, JSON.stringify({ mode: 'auto' }));
        }
      } catch (eResetLearn) { /* cosmetic: reload still re-probes from defaults */ }
      try { window.location.reload(); } catch (eResetLearnReload) { resetLearningInFlight = false; }
    });
  }

  // --- Arena tutorial, match win, Gauntlet practice ---
  var TUTORIAL_STEPS = [
    { id: 'move', title: 'MOVE', text: 'WASD to move — travel 12m', pos: new THREE.Vector3(0, 2, 4) },
    { id: 'grapple', title: 'LOOK + GRAPPLE', text: 'Aim at any wall/floor and HOLD LMB to grapple. Let go to drop.', pos: new THREE.Vector3(0, 4, -10) },
    { id: 'boost', title: 'SWING BOOST', text: 'While hooked, press SPACE to boost off. Swing then boost!', pos: new THREE.Vector3(0, 12, 0) },
    { id: 'dual', title: 'DUAL HOOK', text: 'Hold RMB too — both hooks at once!', pos: new THREE.Vector3(-16, 5, 0) },
    { id: 'shoot', title: 'SHOOT', text: 'Hit a rival unit with your gun (F or smart LMB). Bots can hurt you now — regen saves you.', pos: null },
    { id: 'pickup', title: 'PICKUP', text: 'Grab a floating weapon icon. The yellow PULSE gun is dead ahead of spawn.', pos: new THREE.Vector3(0, 2, 11) },
    { id: 'slide', title: 'SLIDE', text: 'Run fast, then hold C to slide and keep your speed.', pos: new THREE.Vector3(-6, 1.5, 13) },
    { id: 'wallkick', title: 'WALL-KICK', text: 'Ride a wall: jump at a wall at speed to wallride, then SPACE to jump off!', pos: new THREE.Vector3(22, 4, 0) },
    { id: 'contracts', title: 'CONTRACTS', text: 'Training complete! SCRAP RACE: first to 100 scrap wins the match — destroy rival units (+10).', pos: null }
  ];

  var tutorialBeaconGroup = new THREE.Group();
  var tutorialBeaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.4, 0.1, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  tutorialBeaconRing.rotation.x = Math.PI / 2.4;
  tutorialBeaconGroup.add(tutorialBeaconRing);
  var tutorialBeaconBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xff2fd6, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  tutorialBeaconGroup.add(tutorialBeaconBeam);
  tutorialBeaconGroup.visible = false;
  scene.add(tutorialBeaconGroup);

  function tutorialTargetPos(out) {
    var st = TUTORIAL_STEPS[tutorialStepIdx];
    if (!st) return null;
    if (st.id === 'shoot') {
      var bestBot = null;
      var bestBotD = Infinity;
      for (var bi3 = 0; bi3 < bots.length; bi3++) {
        if (!bots[bi3].alive) continue;
        var bd2 = bots[bi3].pos.distanceTo(playerPos);
        if (bd2 < bestBotD) { bestBotD = bd2; bestBot = bots[bi3]; }
      }
      if (bestBot) {
        out.copy(bestBot.pos);
        out.y += 0.4;
        return out;
      }
      return null;
    }
    if (st.pos) {
      out.copy(st.pos);
      return out;
    }
    return null;
  }
  var tutTargetTmp = new THREE.Vector3();

  function updateTutorialHud() {
    var st = TUTORIAL_STEPS[tutorialStepIdx];
    if (!st) return;
    setText(tutorialStepTitleEl, st.title);
    setText(tutorialStepTextEl, st.text);
    setText(tutorialProgressEl, 'STEP ' + (tutorialStepIdx + 1) + '/9');
    if (tutorialKickerEl) setText(tutorialKickerEl, 'ARENA TRAINING');
    if (tutorialProgressFillEl) {
      var tw = Math.round(100 * (tutorialStepIdx + 1) / TUTORIAL_STEPS.length) + '%';
      if (tutorialProgressFillEl._lastW !== tw) {
        tutorialProgressFillEl.style.width = tw;
        tutorialProgressFillEl._lastW = tw;
      }
    }
    if (tutorialHudEl) tutorialHudEl.style.display = '';
  }

  function resetTutorialStepFlags() {
    tutMoveDist = 0;
    tutPrevX = playerPos.x;
    tutPrevZ = playerPos.z;
    tutBoostFired = false;
    tutPlayerDealtDamage = false;
    tutPickupDone = false;
    tutSlideDone = false;
    tutWallKicked = false;
    tutRideJumped = false;
    tutBoostCount = 0;
    tutStepTimer = 0;
  }

  function advanceTutorialStep() {
    tutorialStepIdx += 1;
    if (tutorialStepIdx >= TUTORIAL_STEPS.length) {
      finishTutorial(true);
      return;
    }
    if (TUTORIAL_STEPS[tutorialStepIdx].id === 'shoot') tutorialBlockAttacks = false;
    resetTutorialStepFlags();
    updateTutorialHud();
    showToast('STEP ' + (tutorialStepIdx + 1) + ' — ' + TUTORIAL_STEPS[tutorialStepIdx].title);
    setStatus(TUTORIAL_STEPS[tutorialStepIdx].text);
  }

  function exitTutorialState() {
    tutorialActive = false;
    tutorialBlockAttacks = false;
    tutorialBeaconGroup.visible = false;
    if (tutorialHudEl) tutorialHudEl.style.display = 'none';
    try { if (document.body && document.body.classList) document.body.classList.remove('tutorial-mode'); } catch (eTutBody) {}
  }

  function finishTutorial(success) {
    if (!tutorialActive) return;
    exitTutorialState();
    playerScrap = 0;
    unitsScrap = 0;
    updateMatchHUD();
    if (success) {
      try {
        if (window.localStorage) window.localStorage.setItem('scraplineTutorial.v1', JSON.stringify({ done: true, at: Date.now() }));
      } catch (eTutSave) {}
      if (tutorialBtnEl) tutorialBtnEl.textContent = 'REPLAY TRAINING';
      showToast('TRAINING COMPLETE — first to ' + matchProfile.target + ' scrap wins!');
      setStatus('Training complete! SCRAP RACE: first to ' + matchProfile.target + ' scrap wins the match.');
    } else {
      showToast('Training skipped — first to ' + matchProfile.target + ' scrap wins!');
      setStatus('Training skipped — SCRAP RACE: first to ' + matchProfile.target + ' scrap wins.');
    }
  }

  function startTutorial() {
    if (gameMode !== 'arena') switchMode('arena');
    resetGame();
    tutorialActive = true;
    tutorialStepIdx = 0;
    tutorialBlockAttacks = true;
    resetTutorialStepFlags();
    tutPrevX = playerPos.x;
    tutPrevZ = playerPos.z;
    try { if (document.body && document.body.classList) document.body.classList.add('tutorial-mode'); } catch (eTutBody2) {}
    tutorialBeaconGroup.visible = true;
    if (tutorialSkipBtnEl) tutorialSkipBtnEl.textContent = 'SKIP TRAINING (T)';
    updateTutorialHud();
    showToast('STEP 1 — MOVE');
    setStatus(TUTORIAL_STEPS[0].text);
  }

  function updateTutorial(dt, now) {
    if (!tutorialActive || gameMode !== 'arena') return;
    var st = TUTORIAL_STEPS[tutorialStepIdx];
    if (!st) return;
    var tdx = playerPos.x - tutPrevX;
    var tdz = playerPos.z - tutPrevZ;
    tutPrevX = playerPos.x;
    tutPrevZ = playerPos.z;
    if (st.id === 'move') {
      tutMoveDist += Math.sqrt(tdx * tdx + tdz * tdz);
      if (tutMoveDist >= 12) { advanceTutorialStep(); return; }
    } else if (st.id === 'grapple') {
      if ((hooks[0].active && hooks[0].attachAt && simNow - hooks[0].attachAt >= 0.4) ||
          (hooks[1].active && hooks[1].attachAt && simNow - hooks[1].attachAt >= 0.4)) {
        advanceTutorialStep(); return;
      }
    } else if (st.id === 'boost') {
      if (tutBoostFired) { advanceTutorialStep(); return; }
    } else if (st.id === 'dual') {
      if (hooks[0].active && hooks[1].active) { advanceTutorialStep(); return; }
    } else if (st.id === 'shoot') {
      if (tutPlayerDealtDamage) { advanceTutorialStep(); return; }
    } else if (st.id === 'pickup') {
      if (tutPickupDone) { advanceTutorialStep(); return; }
    } else if (st.id === 'slide') {
      if (tutSlideDone) { advanceTutorialStep(); return; }
    } else if (st.id === 'wallkick') {
      if (tutRideJumped || tutWallKicked) { advanceTutorialStep(); return; }
      if (tutBoostCount >= 2) {
        advanceTutorialStep();
        showToast('Wall-kick is fastest here: SPACE against a wall mid-air — wallride covered it');
        return;
      }
    } else if (st.id === 'contracts') {
      tutStepTimer += dt;
      if (tutStepTimer >= 1.5) { finishTutorial(true); return; }
    }
    // Beacon + arrow toward the current target
    var tgt = tutorialTargetPos(tutTargetTmp);
    if (tgt) {
      tutorialBeaconGroup.visible = true;
      tutorialBeaconGroup.position.copy(tgt);
      tutorialBeaconRing.rotation.z += dt * 1.2;
      if (tutorialArrowEl) {
        var adx = tgt.x - playerPos.x;
        var adz = tgt.z - playerPos.z;
        var dirYawT = Math.atan2(-adx, -adz);
        var signedT = dirYawT - yaw;
        while (signedT > Math.PI) signedT -= Math.PI * 2;
        while (signedT < -Math.PI) signedT += Math.PI * 2;
        var degT = -signedT * 180 / Math.PI;
        tutorialArrowEl.style.transform = 'translate(-50%, 0) rotate(' + degT.toFixed(1) + 'deg)';
        tutorialArrowEl.style.opacity = Math.abs(signedT) < 0.15 ? '0.35' : '1';
      }
    } else {
      tutorialBeaconGroup.visible = false;
      if (tutorialArrowEl) tutorialArrowEl.style.opacity = '0';
    }
  }

  function checkScrapWin() {
    if (gameMode !== 'arena' || tutorialActive || matchWon) return;
    if (playerScrap >= matchProfile.target) showMatchWin(true);
    else if (unitsScrap >= matchProfile.target) showMatchWin(false);
  }

  function updateMatchHUD() {
    setText(matchYouScoreEl, String(playerScrap));
    setText(matchUnitsScoreEl, String(unitsScrap));
    if (matchYouFillEl) {
      var yw = Math.min(100, Math.round(100 * playerScrap / matchProfile.target)) + '%';
      if (matchYouFillEl._lastW !== yw) { matchYouFillEl.style.width = yw; matchYouFillEl._lastW = yw; }
    }
    if (matchUnitsFillEl) {
      var uw = Math.min(100, Math.round(100 * unitsScrap / matchProfile.target)) + '%';
      if (matchUnitsFillEl._lastW !== uw) { matchUnitsFillEl.style.width = uw; matchUnitsFillEl._lastW = uw; }
    }
    if (matchWon) setText(matchSubEl, 'Match decided — freeplay scoring continues');
  }

  function showMatchWin(won) {
    matchWon = true;
    var matchTime = Math.max(0, simNow - matchStartSimNow);
    setText(winHeadingEl, won ? 'MATCH WON' : 'UNITS WIN');
    setText(winResultLineEl, won ? ('You reached ' + matchProfile.target + ' scrap first') : ('The units reached ' + matchProfile.target + ' scrap first'));
    setText(winGradeLineEl, won ? 'SCRAP RACE — CHAMPION' : 'SCRAP RACE — SCRAPED');
    if (winStatsEl) {
      try {
        winStatsEl.innerHTML = '<div>YOUR SCRAP ' + playerScrap + '</div><div>UNIT SCRAP ' + unitsScrap + '</div><div>KILLS ' + matchKills + '</div><div>REBOOTS ' + matchDeaths + '</div><div>TIME ' + fmtTime(matchTime) + '</div>';
      } catch (eWinStats) {}
    }
    playGameSfx(won ? 'win' : 'lose');
    showToast(won ? 'MATCH WON' : 'UNITS WIN');
    setStatus(won ? ('Match won — first to ' + matchProfile.target + ' scrap!') : ('Units reached ' + matchProfile.target + ' scrap first — match lost'));
    if (matchSubEl) setText(matchSubEl, 'Match decided — freeplay scoring continues');
    hideScoreboard();
    if (overlayEl) overlayEl.classList.add('hidden');
    if (winResultsEl && winResultsEl.classList) winResultsEl.classList.add('show');
    try { if (document.exitPointerLock) document.exitPointerLock(); } catch (eWinUnlock) {}
  }

  function compassRelAngle(dx, dz) {
    var bearing = Math.atan2(-dx, -dz);
    var rel = bearing - yaw;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    return rel;
  }

  function drawCompass() {
    if (!compassEl || !compassCtx) return;
    try {
      var W = compassEl.width || 440;
      var H = compassEl.height || 28;
      var cxx = W * 0.5;
      var cyy = H * 0.5;
      var pxPerRad = (W * 0.5) / 1.4;
      var ctx = compassCtx;
      ctx.fillStyle = 'rgba(10,15,24,0.85)';
      ctx.fillRect(0, 0, W, H);
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'center';
      var ci;
      for (ci = 0; ci < 24; ci++) {
        var aBearing = -ci * Math.PI / 12;
        var relT = aBearing - yaw;
        while (relT > Math.PI) relT -= Math.PI * 2;
        while (relT < -Math.PI) relT += Math.PI * 2;
        if (Math.abs(relT) > 1.4) continue;
        var tx = cxx - relT * pxPerRad;
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx, cyy - 5);
        ctx.lineTo(tx, cyy + 5);
        ctx.stroke();
        var cardLabel = '';
        if (ci === 0) cardLabel = 'N';
        else if (ci === 6) cardLabel = 'E';
        else if (ci === 12) cardLabel = 'S';
        else if (ci === 18) cardLabel = 'W';
        if (cardLabel) {
          ctx.fillStyle = '#ffffff';
          ctx.fillText(cardLabel, tx, cyy + 3);
        }
      }
      if (gameMode === 'arena') {
        for (ci = 0; ci < bots.length; ci++) {
          if (!bots[ci].alive) continue;
          var relB = compassRelAngle(bots[ci].pos.x - playerPos.x, bots[ci].pos.z - playerPos.z);
          if (Math.abs(relB) > 1.4) continue;
          var bx = cxx - relB * pxPerRad;
          ctx.fillStyle = bots[ci].classCss || '#ff4455';
          ctx.beginPath();
          ctx.moveTo(bx, cyy - 7);
          ctx.lineTo(bx + 5, cyy);
          ctx.lineTo(bx, cyy + 7);
          ctx.lineTo(bx - 5, cyy);
          ctx.closePath();
          ctx.fill();
        }
        for (ci = 0; ci < pickups.length; ci++) {
          if (pickups[ci].respawnTimer > 0 || ownedWeapons[pickups[ci].type]) continue;
          var relP = compassRelAngle(pickups[ci].pos.x - playerPos.x, pickups[ci].pos.z - playerPos.z);
          if (Math.abs(relP) > 1.4) continue;
          ctx.fillStyle = PICKUP_CSS[pickups[ci].type] || '#ffffff';
          ctx.fillRect(cxx - relP * pxPerRad - 3, cyy - 3, 6, 6);
        }
        for (ci = 0; ci < jumpPads.length; ci++) {
          var relPad = compassRelAngle(jumpPads[ci].x - playerPos.x, jumpPads[ci].z - playerPos.z);
          if (Math.abs(relPad) > 1.4) continue;
          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(cxx - relPad * pxPerRad, cyy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        var runCourseNow = currentCourse();
        if (currentCP < runCourseNow.rings.length) {
          var ringNow = runCourseNow.rings[currentCP];
          var relR = compassRelAngle(ringNow.pos.x - playerPos.x, ringNow.pos.z - playerPos.z);
          if (Math.abs(relR) <= 1.4) {
            var rx2 = cxx - relR * pxPerRad;
            ctx.fillStyle = '#ff2fd6';
            ctx.beginPath();
            ctx.moveTo(rx2, cyy - 6);
            ctx.lineTo(rx2 + 5, cyy);
            ctx.lineTo(rx2, cyy + 6);
            ctx.lineTo(rx2 - 5, cyy);
            ctx.closePath();
            ctx.fill();
          }
        }
        for (ci = 0; ci < runCourseNow.cores.length && gameMode !== 'pursuit'; ci++) {
          if (!runCourseNow.cores[ci].alive) continue;
          var relC = compassRelAngle(runCourseNow.cores[ci].pos.x - playerPos.x, runCourseNow.cores[ci].pos.z - playerPos.z);
          if (Math.abs(relC) > 1.4) continue;
          ctx.fillStyle = '#ff7722';
          ctx.beginPath();
          ctx.arc(cxx - relC * pxPerRad, cyy, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cxx, 3);
      ctx.lineTo(cxx - 5, H - 4);
      ctx.lineTo(cxx + 5, H - 4);
      ctx.closePath();
      ctx.fill();
      ctx.textAlign = 'left';
    } catch (eCompassDraw) { /* compass is cosmetic */ }
  }

  function updateEnemyArrow() {
    if (!enemyArrowEl) return;
    var arrowHiddenW = (gameMode !== 'arena' || tutorialActive);
    var nearBot = null;
    var nearDistSq = Infinity;
    if (!arrowHiddenW) {
      // Squared 3D distances (same metric as Vector3.distanceTo) — one sqrt-free loop.
      for (var eai = 0; eai < bots.length; eai++) {
        if (!bots[eai].alive) continue;
        var adxW = bots[eai].pos.x - playerPos.x;
        var adyW = bots[eai].pos.y - playerPos.y;
        var adzW = bots[eai].pos.z - playerPos.z;
        var ed2 = adxW * adxW + adyW * adyW + adzW * adzW;
        if (ed2 < nearDistSq) { nearDistSq = ed2; nearBot = bots[eai]; }
      }
      if (!nearBot || nearDistSq > 1600) {
        arrowHiddenW = true;
      }
    }
    if (arrowHiddenW) {
      if (enemyArrowEl._lastOpaStr !== '0') {
        enemyArrowEl._lastOpaStr = '0';
        enemyArrowEl.style.opacity = '0';
      }
      return;
    }
    var relA = compassRelAngle(nearBot.pos.x - playerPos.x, nearBot.pos.z - playerPos.z);
    var vfovRad = camera.fov * Math.PI / 180;
    var halfH = Math.atan(Math.tan(vfovRad * 0.5) * (camera.aspect || 1.33));
    if (Math.abs(relA) < halfH) {
      if (enemyArrowEl._lastOpaStr !== '0') {
        enemyArrowEl._lastOpaStr = '0';
        enemyArrowEl.style.opacity = '0';
      }
      return;
    }
    var sxA = -Math.sin(relA);
    var syA = -Math.cos(relA);
    var viewW = canvas.clientWidth || window.innerWidth || 1280;
    var viewH = canvas.clientHeight || window.innerHeight || 800;
    var edgeR = Math.min(viewW, viewH) * 0.5 - 70;
    if (edgeR < 40) edgeR = 40;
    var degA = Math.atan2(sxA, -syA) * 180 / Math.PI;
    var tfStrW = 'translate(-50%, -50%) translate3d(' + (sxA * edgeR).toFixed(1) + 'px,' + (syA * edgeR).toFixed(1) + 'px,0) rotate(' + degA.toFixed(1) + 'deg)';
    if (tfStrW !== enemyArrowEl._lastTfStr) {
      enemyArrowEl._lastTfStr = tfStrW;
      enemyArrowEl.style.transform = tfStrW;
    }
    var opaStrW = (nearDistSq < 625) ? '0.9' : '0.5';
    if (opaStrW !== enemyArrowEl._lastOpaStr) {
      enemyArrowEl._lastOpaStr = opaStrW;
      enemyArrowEl.style.opacity = opaStrW;
    }
  }

  var PRACTICE_TIPS = [
    'Practice: grapple beams, SPACE releases boost at swing bottom',
    'Practice: hold C on the cyan lane to slide, bhop the gaps',
    'Practice: SPACE against walls wall-kicks you up',
    'Practice: hold C on the cyan lane to slide, bhop the gaps',
    'Practice: grapple beams, SPACE releases boost at swing bottom',
    'Practice: SPACE against walls wall-kicks you up'
  ];
  var PRACTICE_CP_HINTS = [
    ['', 'Next: let go at the swing bottom — SPACE boosts', 'Next: ride the pad up, grapple out', 'Next: drop onto the gate — shoot cores on the way'],
    ['', 'Next: stay slid through the lane', 'Next: bhop the gaps to the pad', 'Next: launch off the pad toward the gate'],
    ['', 'Next: wall-kick off the fin', 'Next: grapple the pillar, boost off', 'Next: land the perch — grapples always work']
  ];

  function showCoachTip(txt) {
    if (!coachTipEl) return;
    setText(coachTipEl, txt);
    coachTipEl.style.opacity = '1';
    if (coachTipTimerId) {
      try { clearTimeout(coachTipTimerId); } catch (eCoachClr) {}
    }
    coachTipTimerId = setTimeout(function () {
      if (coachTipEl) {
        coachTipEl.textContent = '';
        coachTipEl._lastText = '';
        coachTipEl.style.opacity = '0';
      }
    }, 4500);
  }

  function applyPracticeBodyClass() {
    try {
      if (document.body && document.body.classList) {
        document.body.classList.toggle('practice-mode', practiceMode);
      }
    } catch (ePracticeBody) {}
    if (practiceToggleEl) practiceToggleEl.checked = practiceMode;
    if (practiceHudEl) practiceHudEl.style.display = practiceMode ? '' : 'none';
  }

  if (practiceToggleEl) {
    practiceToggleEl.addEventListener('change', function () {
      practiceMode = !!practiceToggleEl.checked;
      try {
        if (window.localStorage) window.localStorage.setItem('scraplinePractice.v1', practiceMode ? '1' : '0');
      } catch (ePracticeSave) {}
      applyPracticeBodyClass();
      if (gameMode === 'run' && runStarted) {
        setupRun(currentCourseIdx);
      } else if (gameMode === 'pursuit' && pursuitStarted) {
        setupPursuit();
      } else if (gameMode === 'run') {
        if (practiceMode) {
          setStatus('Practice — timer off. Follow the pink beacon, R restarts, recall is free.');
          setText(controlHintEl, gauntletHintText());
          showCoachTip(PRACTICE_TIPS[currentCourseIdx] || PRACTICE_TIPS[0]);
        } else {
          setStatus('Gauntlet Run — follow the pink ring. Timer starts when you move.');
          setText(controlHintEl, gauntletHintText());
        }
      }
    });
  }
  applyPracticeBodyClass();

  if (tutorialBtnEl) {
    tutorialBtnEl.addEventListener('click', function () { startTutorial(); });
    try {
      var rawTutDone = window.localStorage ? window.localStorage.getItem('scraplineTutorial.v1') : null;
      if (rawTutDone) {
        var parsedTutDone = JSON.parse(rawTutDone);
        if (parsedTutDone && parsedTutDone.done) tutorialBtnEl.textContent = 'REPLAY TRAINING';
      }
    } catch (eTutBtnInit) {}
  }
  if (tutorialSkipBtnEl) tutorialSkipBtnEl.addEventListener('click', function () { finishTutorial(false); });
  if (tutorialRestartBtnEl) tutorialRestartBtnEl.addEventListener('click', function () { startTutorial(); });
  if (winFreeBtnEl) {
    winFreeBtnEl.addEventListener('click', function () {
      if (winResultsEl && winResultsEl.classList) winResultsEl.classList.remove('show');
      tryRequestPointerLock();
    });
  }
  if (winRetryBtnEl) {
    winRetryBtnEl.addEventListener('click', function () {
      if (winResultsEl && winResultsEl.classList) winResultsEl.classList.remove('show');
      resetGame();
      tryRequestPointerLock();
    });
  }
  if (winMenuBtnEl) {
    winMenuBtnEl.addEventListener('click', function () {
      if (winResultsEl && winResultsEl.classList) winResultsEl.classList.remove('show');
      if (playBtn) { playBtn.textContent = 'DEPLOY'; playBtn.style.display = 'block'; }
      if (overlayEl) overlayEl.classList.remove('hidden');
    });
  }

  // --- Gauntlet Run mode logic ---
  function fmtTime(t) {
    if (t === null || t === undefined || isNaN(t)) return '0:00.00';
    var total = Math.max(0, t);
    var m = Math.floor(total / 60);
    var ss = (total - m * 60).toFixed(2);
    if (ss === '60.00') { m += 1; ss = '0.00'; }
    if (parseInt(ss, 10) < 10) ss = '0' + ss;
    return m + ':' + ss;
  }

  function saveBestRun() {
    try {
      if (window.localStorage) window.localStorage.setItem(GAUNTLET_BEST_KEY, JSON.stringify(bestRun));
    } catch (eSaveBest) { /* best time is cosmetic */ }
  }

  function updateRunBestHUD() {
    var recB = v3Data.courses[currentCourseIdx];
    setText(runBestEl, (recB && typeof recB.best === 'number') ? 'BEST ' + fmtTime(recB.best) : 'BEST --:--');
  }

  function startRunTimer() {
    if (gameMode === 'pursuit') {
      if (pursuitStarted || pursuitFinished) return;
      pursuitStarted = true;
      hideStageIntro();
      if (!practiceMode) setStatus('Pursuit running — outrun the spider drones!');
      return;
    }
    if (gameMode !== 'run' || runFinished) return;
    if (runStarted) return;
    runStarted = true;
    hideStageIntro();
    if (runCheckpointEl && runCheckpointEl.classList) {
      try { runCheckpointEl.classList.remove('ready'); } catch (eReadyRm) {}
    }
    if (!practiceMode && !currentCourse().training) setStatus('Gauntlet running - go!');
  }

  // Route picker UI + persistence (Module 23). Pursuit route rows show only in
  // pursuit mode (CSS body.pursuit-mode #pursuitRouteList); selecting a route
  // updates the persisted id, cached best and all route-relative UI text.
  function refreshPursuitRouteUI() {
    try {
      var activeRoute = pursuitRoute();
      var routeRows = document.querySelectorAll('.pursuit-route-row');
      for (var pri = 0; pri < routeRows.length; pri++) {
        var routeRowEl = routeRows[pri];
        var rid = routeRowEl.getAttribute ? routeRowEl.getAttribute('data-proute') : null;
        var rDef = findPursuitRouteById(rid);
        if (!rDef) continue;
        if (routeRowEl.classList) {
          if (rid === activePursuitRouteId) routeRowEl.classList.add('active');
          else routeRowEl.classList.remove('active');
        }
        var bestSpan = routeRowEl.querySelector ? routeRowEl.querySelector('.pr-best') : null;
        if (bestSpan) {
          var bestVal = loadPursuitBest(rDef);
          bestSpan.textContent = (typeof bestVal === 'number') ? ('BEST ' + fmtTime(bestVal)) : 'BEST --:--';
        }
      }
      var pursuitGoalBoxEl = document.getElementById('pursuitGoalBox');
      if (pursuitGoalBoxEl) pursuitGoalBoxEl.textContent = 'PURSUIT — ' + activeRoute.desc + ' R restarts instantly.';
      if (gameMode === 'pursuit' && runGoalTextEl) setText(runGoalTextEl, activeRoute.desc);
      if (overlayKickerEl && overlayKickerEl.textContent && overlayKickerEl.textContent.indexOf('Pursuit Escape') === 0) {
        setText(overlayKickerEl, 'Pursuit Escape // ' + activeRoute.name);
      }
    } catch (ePursuitRouteUI) { /* cosmetic */ }
  }

  function setPursuitRoute(id, restartInPursuit) {
    var routeSel = findPursuitRouteById(id);
    if (!routeSel) return false;
    activePursuitRouteId = routeSel.id;
    try {
      if (window.localStorage) window.localStorage.setItem(PURSUIT_ROUTE_KEY, routeSel.id);
    } catch (ePursuitRouteSave) { /* cosmetic */ }
    pursuitBest = loadPursuitBest(routeSel);
    refreshPursuitRouteUI();
    if (restartInPursuit !== false && gameMode === 'pursuit') setupPursuit();
    return routeSel.id;
  }

  function setPursuitResultSplits(route) {
    if (!runResultSplitsEl) return;
    try { runResultSplitsEl.textContent = ''; } catch (eSplitClear) {}
    runResultSplitsEl._lastText = null;
    for (var psiR = 0; psiR < route.sectors.length; psiR++) {
      var stVal = pursuitSectorSplits[psiR];
      var splitRow = document.createElement('div');
      splitRow.textContent = 'S' + (psiR + 1) + ' ' + route.sectors[psiR].label + '  ' + ((typeof stVal === 'number') ? fmtTime(stVal) : '—');
      runResultSplitsEl.appendChild(splitRow);
    }
  }

  function resetSpiderPoolForPursuit() {
    var routePool = pursuitRoute();
    parkSpiderDrones();
    if (spiderDrones[0] && routePool.guards && routePool.guards[0]) activateDrone(spiderDrones[0], routePool.guards[0][0], routePool.guards[0][1], 'guard');
    if (spiderDrones[1] && routePool.guards && routePool.guards[1]) activateDrone(spiderDrones[1], routePool.guards[1][0], routePool.guards[1][1], 'guard');
  }

  function spawnPursuitWave(points) {
    for (var swi = 0; swi < points.length; swi++) {
      var spawnPos4 = new THREE.Vector3(points[swi][0], 0, points[swi][1]);
      if (playerPos.distanceTo(spawnPos4) < 8) continue;
      for (var sdi4 = 0; sdi4 < spiderDrones.length; sdi4++) {
        var sd4 = spiderDrones[sdi4];
        if (sd4.active) continue;
        activateDrone(sd4, points[swi][0], points[swi][1], 'hunt');
        spawnExplosion(sd4.pos, 0xffaa33, 1.2);
        break; // one drone per trigger point
      }
    }
  }

  function setupPursuit() {
    var route = pursuitRoute();
    if (pursuitSavedCourseIdx < 0 && gameMode !== 'pursuit' && currentCourseIdx !== route.courseIdx) pursuitSavedCourseIdx = currentCourseIdx;
    exitTutorialState();
    exitWallride();
    if (bossBot) clearBossSpecialState(bossBot); else clearBossSpecialVisuals();
    pursuitBest = loadPursuitBest(route);
    var course = RUN_COURSES[route.courseIdx];
    applyArenaVariant('runbase', { forRun: true });
    currentCourseIdx = route.courseIdx;
    for (var acpiP = jumpPads.length - 1; acpiP >= 0; acpiP--) {
      if (activeCoursePads.indexOf(jumpPads[acpiP]) >= 0) jumpPads.splice(acpiP, 1);
    }
    activeCoursePads = course.pads ? course.pads.slice() : [];
    jumpPads = jumpPads.concat(activeCoursePads);
    colliders = colliders.concat(course.extraColliders || []);
    rebuildColliderGrid();
    colliderMeshes = colliderMeshes.concat(course.extraLosMeshes || []);
    grappleTargets = grappleTargets.concat(course.extraGrappleMeshes || []);
    gameMode = 'pursuit';
    runStarted = false;
    runFinished = false;
    runTime = 0;
    runActivityTime = 0;
    runPenalty = 0;
    runSplits = [];
    runCoresDown = 0;
    pursuitStarted = false;
    pursuitFinished = false;
    pursuitTime = 0;
    pursuitActivityTime = 0;
    pursuitDronesDown = 0;
    pursuitDownIds = [];
    pursuitWaveFired = [];
    for (var pwiP = 0; pwiP < route.waves.length; pwiP++) pursuitWaveFired.push(false);
    pursuitSectorsDone = [];
    pursuitSectorSplits = [];
    for (var psiP = 0; psiP < route.sectors.length; psiP++) {
      pursuitSectorsDone.push(false);
      pursuitSectorSplits.push(null);
    }
    pursuitSplitHudUntil = -1;
    pursuitSurgeUntil = -1;
    pursuitSurgeStacks = 0;
    pursuitToastWoke = false;
    lastScrambleAt = -9999;
    currentCP = 0;
    stuckTimerRun = 0;
    rebootCount = 0;
    rebootWarned = false;
    touchMoveTimerRun = 0;
    slideHintRunShown = false;
    bhopHintRunShown = false;
    lastRTapAt = 0;
    for (var wriP = 0; wriP < wrongRingAt.length; wriP++) wrongRingAt[wriP] = 0;
    resetGateFlags();
    isSliding = false;
    spaceHeld = false;
    spacePressedEdge = false;
    jumpBufferUntil = -9999;
    mouseFiring = false;
    touchFiring = false;
    heldFiring = false;
    pistolReloadLeft = 0;
    fireCooldown = 0;
    reloadTimer = 0;
    playerDead = false;
    deathTimer = 0;
    deathAnimT = 0;
    pendingRunRespawn = false;
    hideDeathScreen();
    resetPlayerBodyParts();
    hideScoreboard();
    clearDamageIndicators();
    lastHitSource = '';
    lastHitDirLabel = '';
    lastHitAtSim = -9999;
    releaseAllHooks();
    clearKeys();
    resetPools();
    playerPos.copy(route.spawn);
    velocity.set(0, 0, 0);
    yaw = route.yaw;
    pitch = route.pitch;
    playerHealth = 100;
    playerBattery = 100;
    vignetteAmt = 0;
    camera.fov = settingsFov;
    camera.updateProjectionMatrix();
    ownedWeapons = { pistol: true, pulse: true, shotgun: true, railgun: true, rpg: true, arc: true };
    ammoStore = { pistol: WEAPONS.pistol.maxAmmo, pulse: WEAPONS.pulse.maxAmmo, shotgun: WEAPONS.shotgun.maxAmmo, railgun: WEAPONS.railgun.maxAmmo, rpg: WEAPONS.rpg.maxAmmo, arc: WEAPONS.arc.maxAmmo, golden_pistol: 0, party_popper: 0 };
    superWeapon = null;
    superExpireAt = 0;
    superHudLastSec = -1;
    bossDropRoll = null;
    clearBossDrop();
    prevWeapon = 'pistol';
    currentWeapon = 'pistol';
    playerChoke = false;
    weaponAmmo = WEAPONS.pistol.maxAmmo;
    equipWeapon('pistol');
    lastPassedCenter.copy(route.spawn);
    prevGroundedFrame = false;
    lastGroundedAt = simNow;
    for (var sbiP = 0; sbiP < bots.length; sbiP++) {
      bots[sbiP].group.visible = false;
      bots[sbiP].grappleActive = false;
      if (bots[sbiP].ropeMesh) bots[sbiP].ropeMesh.visible = false;
      if (bots[sbiP].teleMesh) bots[sbiP].teleMesh.visible = false;
      if (bots[sbiP].hullHolder) bots[sbiP].hullHolder.visible = false;
    }
    for (var spiP = 0; spiP < pickups.length; spiP++) {
      pickups[spiP].mesh.visible = false;
    }
    for (var gviP = 0; gviP < RUN_COURSES.length; gviP++) {
      RUN_COURSES[gviP].group.visible = (gviP === route.courseIdx);
    }
    setActiveZone(route.courseIdx);
    for (var rciP = 0; rciP < course.rings.length; rciP++) {
      var rdefP = course.rings[rciP];
      if (rdefP.ringMat) {
        rdefP.ringMat.emissive.setHex(RUN_RING_COLOR);
        rdefP.ringMat.emissiveIntensity = 0.9;
        rdefP.ringMat.opacity = 1;
      }
      if (rdefP.ringMesh) rdefP.ringMesh.scale.set(1, 1, 1);
    }
    setRingStates();
    hideStageIntro();
    if (ringBeaconMesh) {
      ringBeaconMesh.visible = true;
      ringBeaconMesh.position.copy(route.exit);
    }
    resetSpiderPoolForPursuit();
    refreshWeaponTargets();
    if (runResultsEl && runResultsEl.classList) runResultsEl.classList.remove('show');
    if (runResultSplitsEl) {
      try { runResultSplitsEl.textContent = ''; } catch (eSplitSetupClr) {}
      runResultSplitsEl._lastText = null;
    }
    setText(runTimerEl, '0:00.00');
    setText(runCheckpointEl, 'REACH THE EXIT · ' + Math.round(route.spawn.distanceTo(route.exit)) + 'm');
    setText(runSplitEl, practiceMode ? 'PRACTICE — DRONES DORMANT' : '');
    setText(runCoresEl, 'DRONES DOWN 0/5');
    setText(runBestEl, (pursuitBest !== null && typeof pursuitBest === 'number') ? 'BEST ' + fmtTime(pursuitBest) : 'BEST --:--');
    if (runGradesEl) setText(runGradesEl, 'S <' + fmtTime(route.grades.S) + ' · A <' + fmtTime(route.grades.A) + ' · B <' + fmtTime(route.grades.B));
    if (runGoalTextEl) setText(runGoalTextEl, route.desc);
    if (runResultTargetsEl) setText(runResultTargetsEl, 'DRONES DOWN 0/5');
    setText(controlHintEl, 'Sprint — drones scramble your speed · shoot them or outrun · R restart');
    refreshPursuitRouteUI();
    showToast(route.name + ' — reach the EXIT door');
    setStatus(practiceMode ? 'Practice — drones dormant. Reach the EXIT door, R restarts.' : (route.name + ' — reach the EXIT door before the drones scramble you. First move starts the timer.'));
    updateHUD();
  }

  function finishPursuit() {
    var routeFin = pursuitRoute();
    var gradesFin = routeFin.grades;
    pursuitFinished = true;
    mouseFiring = false;
    touchFiring = false;
    heldFiring = false;
    hideScoreboard();
    releaseAllHooks();
    if (ringBeaconMesh) ringBeaconMesh.visible = false;
    var isPractice = !!practiceMode;
    var finalTime = isPractice ? pursuitActivityTime : pursuitTime;
    var grade = isPractice ? 'P' : (finalTime < gradesFin.S ? 'S' : (finalTime < gradesFin.A ? 'A' : (finalTime < gradesFin.B ? 'B' : 'C')));
    var isNewBest = !isPractice && (pursuitBest === null || typeof pursuitBest !== 'number' || finalTime < pursuitBest);
    if (isNewBest) {
      pursuitBest = finalTime;
      try {
        if (window.localStorage) window.localStorage.setItem(routeFin.bestKey, JSON.stringify({ best: finalTime, grade: grade }));
      } catch (ePursuitBestSave) { /* cosmetic */ }
    }
    if (runResultTitleEl) setText(runResultTitleEl, 'ESCAPED!');
    setText(runResultTimeEl, fmtTime(finalTime));
    setText(runResultGradeEl, isPractice ? 'PRACTICE' : grade);
    if (runResultGradeEl) {
      try { runResultGradeEl.className = isPractice ? '' : 'grade-' + grade.toLowerCase(); } catch (ePGradeCls) {}
    }
    setText(runResultGradeLabelEl, isPractice ? 'PRACTICE ESCAPE' : (grade + ' RANK'));
    setText(runResultNextEl, isPractice ? 'Practice done — the drones were dormant' : (grade === 'S' ? 'Clean escape — chase a new record' : ('S <' + fmtTime(gradesFin.S) + ' · A <' + fmtTime(gradesFin.A) + ' · B <' + fmtTime(gradesFin.B))));
    setText(runResultCoresEl, 'DRONES DOWN ' + pursuitDronesDown + '/5');
    if (runResultTargetsEl) setText(runResultTargetsEl, 'DRONES DOWN ' + pursuitDronesDown + '/5');
    setText(runResultBestEl, isPractice ? 'NOT SAVED — PRACTICE' : (isNewBest ? 'NEW BEST!' : 'BEST ' + fmtTime(pursuitBest)));
    setPursuitResultSplits(routeFin);
    setText(runTimerEl, fmtTime(finalTime));
    setText(runBestEl, (pursuitBest !== null && typeof pursuitBest === 'number') ? 'BEST ' + fmtTime(pursuitBest) : 'BEST --:--');
    refreshPursuitRouteUI();
    if (runResultTotalEl) runResultTotalEl.style.display = 'none';
    if (runNextBtnEl) runNextBtnEl.style.display = 'none';
    if (runResultsEl && runResultsEl.classList) runResultsEl.classList.add('show');
    if (overlayEl) overlayEl.classList.add('hidden');
    try { if (document.exitPointerLock) document.exitPointerLock(); } catch (ePExitLock) {}
    setStatus('Escaped! ' + (isPractice ? 'PRACTICE' : grade) + ' in ' + fmtTime(finalTime));
  }

  function updatePursuitMode(dt, now) {
    if (gameMode !== 'pursuit') return;
    var routeNow = pursuitRoute();
    if (pursuitStarted && !pursuitFinished) {
      pursuitActivityTime += dt;
      if (!practiceMode) pursuitTime += dt;
    }
    if (pursuitSurgeUntil >= 0 && simNow > pursuitSurgeUntil) {
      pursuitSurgeUntil = -1;
      pursuitSurgeStacks = 0;
      setText(runSplitEl, '');
      if (runSplitEl && runSplitEl.classList) runSplitEl.classList.remove('split-good');
    }
    // Sector splits: 2 route checkpoints crossed in the natural lane order.
    // Only recorded once the route has started (or practice activity is running);
    // store elapsed per index (graded clock in timed runs, activity clock in practice).
    if (!pursuitFinished && !playerDead && (pursuitStarted || (practiceMode && pursuitActivityTime > 0))) {
      for (var siU = 0; siU < routeNow.sectors.length; siU++) {
        if (pursuitSectorsDone[siU]) continue;
        var secU = routeNow.sectors[siU];
        var sdxU = playerPos.x - secU.x;
        var sdzU = playerPos.z - secU.z;
        if (Math.sqrt(sdxU * sdxU + sdzU * sdzU) <= secU.r) {
          pursuitSectorsDone[siU] = true;
          var stU = practiceMode ? pursuitActivityTime : pursuitTime;
          pursuitSectorSplits[siU] = stU;
          pursuitSplitHudUntil = simNow + 2.2;
          setText(runSplitEl, 'S' + (siU + 1) + ' ' + secU.label + ' · ' + fmtTime(stU));
          if (runSplitEl && runSplitEl.classList) {
            runSplitEl.classList.remove('split-bad');
            runSplitEl.classList.add('split-good');
          }
          showToast('SECTOR ' + (siU + 1) + ' · ' + secU.label + ' · ' + fmtTime(stU));
        }
      }
    }
    if (pursuitSplitHudUntil >= 0 && simNow > pursuitSplitHudUntil && pursuitSurgeUntil < 0) {
      pursuitSplitHudUntil = -1;
      setText(runSplitEl, practiceMode ? 'PRACTICE — DRONES DORMANT' : '');
      if (runSplitEl && runSplitEl.classList) runSplitEl.classList.remove('split-good');
    }
    var exitRing = RUN_COURSES[routeNow.courseIdx].rings[0];
    if (exitRing && exitRing.ringMat && exitRing.ringMesh && !pursuitFinished) {
      exitRing.ringMat.emissiveIntensity = 1.25 + 0.65 * Math.sin(now * 0.006);
      var pScale = 1 + 0.05 * Math.sin(now * 0.006);
      exitRing.ringMesh.scale.set(pScale, pScale, pScale);
    }
    if (ringBeaconMesh) {
      ringBeaconMesh.visible = !pursuitFinished;
      if (!pursuitFinished) ringBeaconMesh.position.copy(routeNow.exit);
    }
    if (!pursuitStarted && !pursuitFinished && playerHasActed) {
      var touchMagP = touchMoveX * touchMoveX + touchMoveY * touchMoveY;
      if (touchMagP > 0.04 || touchSlideHeld || padMoveMag > 0.2) {
        touchMoveTimerRun += dt;
        if (touchMoveTimerRun >= 0.25) startRunTimer();
      } else {
        touchMoveTimerRun = 0;
      }
    }
    // Speed FOV kick (mirrors the Gauntlet Run block in updateRunMode)
    var hSpdP = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    var targetFovP = settingsFov + Math.max(0, Math.min(14, hSpdP * 0.55)) * (reducedMotion ? 0 : (fovKickReduce ? 0.35 : 1));
    if (!reducedMotion && simNow < fovPulseUntil) {
      targetFovP += 3 * Math.max(0, (fovPulseUntil - simNow) / 0.25);
    }
    targetFovP += viewFovBonus();
    if (Math.abs(camera.fov - targetFovP) > 0.05) {
      camera.fov += (targetFovP - camera.fov) * Math.min(1, 6 * dt);
      camera.updateProjectionMatrix();
    }
    // Spawn triggers: "attack you for leaving" — waves wake up BEHIND the player.
    // Each route lists its wave thresholds/points/toast flag; fired once each.
    for (var wiU = 0; wiU < routeNow.waves.length; wiU++) {
      var wvU = routeNow.waves[wiU];
      if (!pursuitWaveFired[wiU] && playerPos.z < wvU.z) {
        pursuitWaveFired[wiU] = true;
        spawnPursuitWave(wvU.points);
        if (wvU.toast && !pursuitToastWoke) {
          pursuitToastWoke = true;
          showToast('Drones woke up — they\'re coming!');
        }
      }
    }
    updateSpiderDrones(dt);
    if (!pursuitFinished && !playerDead && playerPos.distanceTo(routeNow.exit) < routeNow.exitRadius) {
      finishPursuit();
    }
  }

  var activeCoursePads = [];
  function setupRun(courseIdx) {
    var hadExplicitCourse = (typeof courseIdx === 'number' && !!RUN_COURSES[courseIdx]);
    if (hadExplicitCourse && !isStageUnlocked(courseIdx)) {
      var posLocked2 = STAGE_ORDER.indexOf(courseIdx);
      var prevName2 = posLocked2 > 0 ? RUN_COURSES[STAGE_ORDER[posLocked2 - 1]].name : 'the previous floor';
      showToast('FLOOR LOCKED — clear ' + prevName2 + ' first');
      return;
    }
    if (hadExplicitCourse) currentCourseIdx = courseIdx;
    if (!isStageUnlocked(currentCourseIdx)) {
      var progFloor2 = progressFloorIdx();
      currentCourseIdx = progFloor2 >= 0 ? progFloor2 : STAGE_ORDER[STAGE_ORDER.length - 1];
    }
    exitTutorialState();
    exitWallride();
    if (speedStateEl && speedStateEl.classList) {
      try { speedStateEl.classList.remove('wallride'); } catch (eWallrideHudClr) {}
    }
    var course = currentCourse();
    // Classic geometry, fresh collider sets, then this course's decks/beams/perches/pads
    if (bossBot) clearBossSpecialState(bossBot); else clearBossSpecialVisuals();
    applyArenaVariant('runbase', { forRun: true });
    for (var acpi = jumpPads.length - 1; acpi >= 0; acpi--) {
      if (activeCoursePads.indexOf(jumpPads[acpi]) >= 0) jumpPads.splice(acpi, 1);
    }
    activeCoursePads = course.pads ? course.pads.slice() : [];
    jumpPads = jumpPads.concat(activeCoursePads);
    colliders = colliders.concat(course.extraColliders || []);
    rebuildColliderGrid();
    colliderMeshes = colliderMeshes.concat(course.extraLosMeshes || []);
    grappleTargets = grappleTargets.concat(course.extraGrappleMeshes || []);
    gameMode = 'run';
    runStarted = false;
    runFinished = false;
    runTime = 0;
    runActivityTime = 0;
    runPenalty = 0;
    runSplits = [];
    runCoresDown = 0;
    course.sentryDown = false;
    currentCP = 0;
    stuckTimerRun = 0;
    rebootCount = 0;
    rebootWarned = false;
    touchMoveTimerRun = 0;
    slideHintRunShown = false;
    bhopHintRunShown = false;
    lastRTapAt = 0;
    wrongRingAt = new Array(course.rings.length);
    for (var wri = 0; wri < wrongRingAt.length; wri++) wrongRingAt[wri] = 0;
    resetGateFlags();
    isSliding = false;
    spaceHeld = false;
    spacePressedEdge = false;
    jumpBufferUntil = -9999;
    mouseFiring = false;
    touchFiring = false;
    heldFiring = false;
    pistolReloadLeft = 0;
    fireCooldown = 0;
    reloadTimer = 0;
    playerDead = false;
    deathTimer = 0;
    deathAnimT = 0;
    pendingRunRespawn = false;
    hideDeathScreen();
    resetPlayerBodyParts();
    hideScoreboard();
    clearDamageIndicators();
    lastHitSource = '';
    lastHitDirLabel = '';
    lastHitAtSim = -9999;
    releaseAllHooks();
    clearKeys();
    resetPools();
    playerPos.copy(course.spawn);
    velocity.set(0, 0, 0);
    yaw = course.yaw;
    pitch = course.pitch;
    playerHealth = 100;
    playerBattery = 100;
    vignetteAmt = 0;
    camera.fov = settingsFov;
    camera.updateProjectionMatrix();
    ownedWeapons = { pistol: true, pulse: true, shotgun: true, railgun: true, rpg: true, arc: true };
    ammoStore = { pistol: WEAPONS.pistol.maxAmmo, pulse: WEAPONS.pulse.maxAmmo, shotgun: WEAPONS.shotgun.maxAmmo, railgun: WEAPONS.railgun.maxAmmo, rpg: WEAPONS.rpg.maxAmmo, arc: WEAPONS.arc.maxAmmo, golden_pistol: 0, party_popper: 0 };
    superWeapon = null;
    superExpireAt = 0;
    superHudLastSec = -1;
    bossDropRoll = null;
    clearBossDrop();
    prevWeapon = 'pistol';
    currentWeapon = 'pistol';
    playerChoke = false;
    weaponAmmo = WEAPONS.pistol.maxAmmo;
    equipWeapon('pistol');
    lastPassedCenter.copy(course.spawn);
    prevGroundedFrame = false;
    lastGroundedAt = simNow;
    for (var sbi = 0; sbi < bots.length; sbi++) {
      bots[sbi].group.visible = false;
      bots[sbi].grappleActive = false;
      if (bots[sbi].ropeMesh) bots[sbi].ropeMesh.visible = false;
      if (bots[sbi].teleMesh) bots[sbi].teleMesh.visible = false;
      if (bots[sbi].hullHolder) bots[sbi].hullHolder.visible = false;
    }
    for (var spi = 0; spi < pickups.length; spi++) {
      pickups[spi].mesh.visible = false;
    }
    for (var gvi = 0; gvi < RUN_COURSES.length; gvi++) {
      RUN_COURSES[gvi].group.visible = (gvi === currentCourseIdx);
    }
    setActiveZone(currentCourseIdx);
    for (var rci2 = 0; rci2 < course.rings.length; rci2++) {
      var rdef2 = course.rings[rci2];
      if (rdef2.ringMat) {
        rdef2.ringMat.emissive.setHex(RUN_RING_COLOR);
        rdef2.ringMat.emissiveIntensity = 0.9;
      }
      if (rdef2.ringMesh) {
        rdef2.ringMesh.scale.set(1, 1, 1);
      }
    }
    setRingStates();
    showStageIntro(course);
    for (var hci = 0; hci < course.cores.length; hci++) {
      var hcore2 = course.cores[hci];
      hcore2.alive = true;
      hcore2.hp = 30;
      hcore2.flashTimer = 0;
      hcore2.glowMat.color.setHex(0x2a1206);
      hcore2.glowMat.emissive.setHex(0xff7722);
      hcore2.glowMat.emissiveIntensity = 1.5;
      if (hcore2.chassisMat) hcore2.chassisMat.color.setHex(0x1f2937);
      if (hcore2.beaconMesh) hcore2.beaconMesh.visible = true;
      for (var rmi = 0; rmi < hcore2.meshes.length; rmi++) {
        if (hcore2.meshes[rmi].userData && hcore2.meshes[rmi].userData.origRaycast) {
          hcore2.meshes[rmi].raycast = hcore2.meshes[rmi].userData.origRaycast;
        }
      }
      hcore2.group.rotation.set(0, 0, 0);
      hcore2.group.position.y = hcore2.baseY;
    }
    if (course.sentry) {
      var sentryReset = course.sentry;
      sentryReset.alive = true;
      sentryReset.hp = 30;
      sentryReset.state = 0;
      sentryReset.timer = 0;
      sentryReset.cooldown = 1.2;
      sentryReset.flashTimer = 0;
      sentryReset.losCacheAt = -9999;
      sentryReset.losCacheOk = false;
      sentryReset.lastBoltToastAt = -9999;
      sentryReset.visorMat.emissive.setHex(0xff3355);
      sentryReset.visorMat.emissiveIntensity = 0.6;
      if (sentryReset.darkMat) sentryReset.darkMat.color.setHex(0x232b3a);
      for (var smi3 = 0; smi3 < sentryReset.meshes.length; smi3++) {
        if (sentryReset.meshes[smi3].userData && sentryReset.meshes[smi3].userData.origRaycast) {
          sentryReset.meshes[smi3].raycast = sentryReset.meshes[smi3].userData.origRaycast;
        }
      }
      sentryReset.group.rotation.set(0, 0, 0);
      sentryReset.yawGroup.rotation.set(0, 0, 0);
      sentryReset.pitchGroup.rotation.set(0, 0, 0);
    }
    refreshWeaponTargets();
    if (runResultsEl && runResultsEl.classList) runResultsEl.classList.remove('show');
    setText(runTimerEl, '0:00.00');
    setText(runCheckpointEl, 'RING 1/' + course.rings.length + ' · ' + course.rings[0].label);
    setText(runSplitEl, '');
    setText(runCoresEl, 'CORES 0/' + course.cores.length);
    updateRunTargetsHUD();
    updateRunBestHUD();
    if (runTotalStripEl) {
      if (currentCourseIdx === 4) {
        setText(runTotalStripEl, 'MVP BASELINE — one room · beat your best');
      } else {
        refreshCourseLocks();
      }
    }
    if (runGradesEl) {
      if (course.cores.length === 0 && !course.sentryPos) {
        setText(runGradesEl, 'S <' + fmtTime(course.grades.S) + ' · A <' + fmtTime(course.grades.A) + ' · B <' + fmtTime(course.grades.B));
      } else if (course.training) {
        setText(runGradesEl, 'TRAINING — no timer');
      } else {
        setText(runGradesEl, 'S <' + fmtTime(course.grades.S) + ' + ' + course.cores.length + '/' + course.cores.length + ' cores' + (course.sentryPos ? ' + sentry' : '') + ' · A <' + fmtTime(course.grades.A) + ' · B <' + fmtTime(course.grades.B));
      }
    }
    if (runGoalTextEl) setText(runGoalTextEl, course.goal);
    refreshCourseSelect();
    setText(controlHintEl, gauntletHintText());
    showToast('Ring 1 · ' + course.rings[0].label + ' — follow the pink beacon');
    if (practiceMode) showCoachTip(PRACTICE_TIPS[currentCourseIdx] || PRACTICE_TIPS[0]);
    setStatus(practiceMode ? 'Practice — timer off. Follow the pink beacon, R restarts, recall is free.' : ('FLOOR ' + course.name + ' — ' + course.goal));
    updateHUD();
  }

  function gradeForCourse(course, timeVal, cores, sentryDown) {
    if (timeVal < course.grades.S && cores >= course.cores.length && (course.sentryPos ? sentryDown : true)) return 'S';
    if (timeVal < course.grades.A) return 'A';
    if (timeVal < course.grades.B) return 'B';
    return 'C';
  }

  function saveV3Data() {
    try {
      if (window.localStorage) window.localStorage.setItem(GAUNTLET_V3_KEY, JSON.stringify(v3Data));
    } catch (eV3Save) { /* cosmetic */ }
  }

  function refreshCourseSelect() {
    try {
      var rows = document.querySelectorAll('.course-row');
      for (var cri = 0; cri < rows.length; cri++) {
        var rowEl = rows[cri];
        var cIdx = parseInt(rowEl.getAttribute('data-course'), 10);
        if (isNaN(cIdx)) continue;
        if (rowEl.classList) {
          if (cIdx === currentCourseIdx) rowEl.classList.add('active');
          else rowEl.classList.remove('active');
          if (isStageUnlocked(cIdx)) rowEl.classList.remove('locked');
          else rowEl.classList.add('locked');
          if (cIdx === progressFloorIdx()) rowEl.classList.add('current');
          else rowEl.classList.remove('current');
        }
        var bestSpan = rowEl.querySelector ? rowEl.querySelector('.course-best') : null;
        var gradeSpan = rowEl.querySelector ? rowEl.querySelector('.course-grade') : null;
        var rec = v3Data.courses[cIdx];
        if (bestSpan) {
          bestSpan.textContent = (rec && typeof rec.best === 'number') ? fmtTime(rec.best) : '—';
        }
        if (gradeSpan) {
          gradeSpan.textContent = (rec && rec.grade) ? rec.grade : '—';
        }
      }
    } catch (eCourseRows) { /* cosmetic */ }
    refreshCourseLocks();
  }

  function refreshCourseLocks() {
    try {
      var lockRows = document.querySelectorAll('.course-row');
      var progFloor = progressFloorIdx();
      for (var lri = 0; lri < lockRows.length; lri++) {
        var lRow = lockRows[lri];
        var lIdx = parseInt(lRow.getAttribute('data-course'), 10);
        if (isNaN(lIdx) || !lRow.classList) continue;
        if (isStageUnlocked(lIdx)) lRow.classList.remove('locked');
        else lRow.classList.add('locked');
        if (lIdx === progFloor) lRow.classList.add('current');
        else lRow.classList.remove('current');
      }
      if (runTotalStripEl) {
        var stripParts = [];
        for (var spi2 = 0; spi2 < STAGE_ORDER.length; spi2++) {
          var sIdx2 = STAGE_ORDER[spi2];
          var sStatus = stagesData.cleared.indexOf(sIdx2) >= 0 ? '✓' : (!isStageUnlocked(sIdx2) ? 'LOCKED' : '→ NEXT');
          stripParts.push(shortStageName(sIdx2) + ' ' + sStatus);
        }
        setText(runTotalStripEl, 'TOWER: ' + stripParts.join(' · '));
      }
    } catch (eCourseLocks) { /* cosmetic */ }
  }

  try {
    var courseRowNodes = document.querySelectorAll('.course-row');
    for (var crni = 0; crni < courseRowNodes.length; crni++) {
      (function (rowNode) {
        rowNode.addEventListener('click', function () {
          var cIdx2 = parseInt(rowNode.getAttribute('data-course'), 10);
          if (!isNaN(cIdx2) && RUN_COURSES[cIdx2]) {
            if (!isStageUnlocked(cIdx2)) {
              var posLocked = STAGE_ORDER.indexOf(cIdx2);
              var prevName = posLocked > 0 ? RUN_COURSES[STAGE_ORDER[posLocked - 1]].name : 'the previous floor';
              showToast('FLOOR LOCKED — clear ' + prevName + ' first');
              setStatus('FLOOR LOCKED — clear ' + prevName + ' first');
              return;
            }
            currentCourseIdx = cIdx2;
            refreshCourseSelect();
            if (gameMode === 'run') setupRun(cIdx2);
          }
        });
      })(courseRowNodes[crni]);
    }
  } catch (eCourseRowBind) { /* cosmetic */ }

  function refreshArenaSelect() {
    try {
      var arenaRows = document.querySelectorAll('.arena-row');
      for (var ari = 0; ari < arenaRows.length; ari++) {
        var arenaRowEl = arenaRows[ari];
        if (arenaRowEl.classList) {
          if (arenaRowEl.getAttribute('data-arena') === selectedArenaVariantId) arenaRowEl.classList.add('active');
          else arenaRowEl.classList.remove('active');
        }
      }
    } catch (eArenaRows) { /* cosmetic */ }
  }

  try {
    var arenaRowNodes = document.querySelectorAll('.arena-row');
    for (var arni = 0; arni < arenaRowNodes.length; arni++) {
      (function (arenaNode) {
        arenaNode.addEventListener('mouseenter', function () {
          // Priority hint: hovered arena moves to the front of the idle prebuild queue.
          var hoverId = arenaNode.getAttribute('data-arena');
          if (!hoverId || ARENA_VARIANTS[hoverId]) return;
          var hoverIdx = arenaPrebuildQueue.indexOf(hoverId);
          if (hoverIdx > 0) {
            arenaPrebuildQueue.splice(hoverIdx, 1);
            arenaPrebuildQueue.unshift(hoverId);
          }
        });
        arenaNode.addEventListener('click', function () {
          var arenaId = arenaNode.getAttribute('data-arena');
          // Lazy variants may not be built yet; applyArenaVariant builds on demand.
          if (!arenaId || (!ARENA_VARIANT_DEFS[arenaId] && arenaId !== RUN_BASE_VARIANT_ID)) return;
          if (gameMode === 'run' || gameMode === 'pursuit') return;
          if (applyArenaVariant(arenaId)) resetGame();
        });
      })(arenaRowNodes[arni]);
    }
  } catch (eArenaRowBind) { /* cosmetic */ }

  try {
    var pursuitRouteNodes = document.querySelectorAll('.pursuit-route-row');
    for (var prni = 0; prni < pursuitRouteNodes.length; prni++) {
      (function (pursuitRowNode) {
        pursuitRowNode.addEventListener('click', function () {
          var pRouteId = pursuitRowNode.getAttribute ? pursuitRowNode.getAttribute('data-proute') : null;
          if (!pRouteId || !findPursuitRouteById(pRouteId)) return;
          var pOverlayWasOpen = !!(overlayEl && overlayEl.classList && !overlayEl.classList.contains('hidden'));
          setPursuitRoute(pRouteId, true);
          // Selecting a route from the menu must never drop into the sim unlocked.
          if (pOverlayWasOpen && overlayEl && overlayEl.classList) overlayEl.classList.remove('hidden');
        });
      })(pursuitRouteNodes[prni]);
    }
  } catch (ePursuitRouteBind) { /* cosmetic */ }

  function switchMode(mode) {
    resetGovernor();
    var nextMode = (mode === 'run') ? 'run' : ((mode === 'pursuit') ? 'pursuit' : 'arena');
    var prevMode = gameMode;
    // Remember the pre-pursuit course once when ENTERING pursuit from another
    // mode; switching routes inside pursuit never overwrites it.
    if (nextMode === 'pursuit' && prevMode !== 'pursuit') {
      pursuitSavedCourseIdx = (currentCourseIdx !== pursuitRoute().courseIdx) ? currentCourseIdx : -1;
    } else if (nextMode !== 'pursuit' && prevMode !== 'pursuit') {
      pursuitSavedCourseIdx = -1;
    }
    gameMode = nextMode;
    if (modeArenaBtnEl && modeArenaBtnEl.classList) {
      if (gameMode === 'arena') modeArenaBtnEl.classList.add('active');
      else modeArenaBtnEl.classList.remove('active');
    }
    if (modeRunBtnEl && modeRunBtnEl.classList) {
      if (gameMode === 'run') modeRunBtnEl.classList.add('active');
      else modeRunBtnEl.classList.remove('active');
    }
    if (modePursuitBtnEl && modePursuitBtnEl.classList) {
      if (gameMode === 'pursuit') modePursuitBtnEl.classList.add('active');
      else modePursuitBtnEl.classList.remove('active');
    }
    try {
      if (document.body && document.body.classList) {
        document.body.classList.toggle('run-mode', gameMode === 'run');
        document.body.classList.toggle('pursuit-mode', gameMode === 'pursuit');
      }
    } catch (eBodyRun) { /* cosmetic */ }
    if (gameMode === 'pursuit') {
      var prOverlayRoute = pursuitRoute();
      setText(overlayKickerEl, 'Pursuit Escape // ' + prOverlayRoute.name);
      setText(overlaySubEl, 'Pick a route, then sprint to the EXIT door. Spider drones wake up behind you and scramble your speed on contact — shoot them or outrun them. No death, just lost time.');
    } else if (gameMode === 'run') {
      setText(overlayKickerEl, 'Gauntlet Run // Time Trial — no enemies');
      var ocIdx = isStageUnlocked(currentCourseIdx) ? currentCourseIdx : progressFloorIdx();
      var ocCourse = (ocIdx >= 0 && RUN_COURSES[ocIdx]) ? RUN_COURSES[ocIdx] : currentCourse();
      if (ocCourse.mvp || ocCourse.training) {
        setText(overlaySubEl, ocCourse.introGoal || ocCourse.goal);
      } else {
        setText(overlaySubEl, 'Time-trial sky course: 10 rings, grapple or parkour every gap. Touch the factory floor and you redeploy at the last ring (+3s).');
      }
    } else {
      if (overlayArenaKicker) setText(overlayKickerEl, overlayArenaKicker);
      if (overlayArenaSub) setText(overlaySubEl, overlayArenaSub);
    }
    if (ringBeaconMesh) ringBeaconMesh.visible = false;
    if (gameMode !== 'arena') {
      if (bossBot) removeBossBot();
      clearBossSpecialVisuals();
      bossCutsceneT = 0;
      setBossCutsceneVisuals(false);
    }
    if (gameMode !== 'pursuit') parkSpiderDrones();
    if (runResultsEl && runResultsEl.classList && gameMode === 'arena') {
      runResultsEl.classList.remove('show');
    }
    if (gameMode === 'pursuit') {
      // Pursuit rides the active route's real Gauntlet room (ROOM 01 east / ROOM 02 west).
      applyArenaVariant('runbase', { forRun: true });
      setupPursuit();
    } else if (gameMode === 'run') {
      // Courses ride the classic arena: force classic geometry before setupRun.
      // Leaving pursuit keeps its route course index so Gauntlet resumes on that
      // room when unlocked (setupRun falls back to the first unlocked floor otherwise).
      applyArenaVariant('runbase', { forRun: true });
      pursuitSavedCourseIdx = -1;
      // Mode select alone must not capture the mouse: Play launches (lock or fallback).
      setupRun();
    } else {
      pursuitSavedCourseIdx = -1;
      setActiveZone(null);
      for (var rci3 = 0; rci3 < RUN_COURSES.length; rci3++) {
        RUN_COURSES[rci3].group.visible = false;
      }
      for (var acpi2 = jumpPads.length - 1; acpi2 >= 0; acpi2--) {
        if (activeCoursePads.indexOf(jumpPads[acpi2]) >= 0) jumpPads.splice(acpi2, 1);
      }
      activeCoursePads = [];
      applyArenaVariant(selectedArenaVariantId);
      refreshWeaponTargets();
      camera.fov = settingsFov;
      camera.updateProjectionMatrix();
      resetGame();
      for (var sbi2 = 0; sbi2 < bots.length; sbi2++) {
        bots[sbi2].group.visible = true;
      }
      if (overlayEl) overlayEl.classList.remove('hidden');
    }
  }

  function restartRunKey() {
    runPenalty = 0;
    if (runResultsEl && runResultsEl.classList) runResultsEl.classList.remove('show');
    if (gameMode === 'pursuit') setupPursuit();
    else setupRun();
    tryRequestPointerLock();
  }

  function passCheckpoint() {
    var course = currentCourse();
    var rings = course.rings;
    var cp = rings[currentCP];
    if (!cp) return;
    var splitT = (practiceMode || course.training) ? runActivityTime : (runTime + runPenalty);
    runSplits[currentCP] = splitT;
    var prevCourseRec = v3Data.courses[currentCourseIdx];
    var bestSplit = (prevCourseRec && prevCourseRec.splits) ? prevCourseRec.splits[currentCP] : undefined;
    var deltaTxt = '';
    var dd = 0;
    if (typeof bestSplit === 'number') {
      dd = splitT - bestSplit;
      deltaTxt = (dd <= 0 ? '-' : '+') + Math.abs(dd).toFixed(2);
    }
    setText(runSplitEl, 'SPLIT ' + fmtTime(splitT) + (deltaTxt ? '  ' + deltaTxt : ''));
    if (runSplitEl && runSplitEl.classList) {
      try {
        runSplitEl.classList.remove('split-good');
        runSplitEl.classList.remove('split-bad');
        if (deltaTxt) runSplitEl.classList.add(dd <= 0 ? 'split-good' : 'split-bad');
      } catch (eSplitCls2) {}
    }
    if (cp.ringMat) {
      cp.ringMat.emissive.setHex(0x22c55e);
      cp.ringMat.emissiveIntensity = 0.35;
    }
    if (cp.ringMesh) cp.ringMesh.scale.set(1, 1, 1);
    lastPassedCenter.copy(cp.pos);
    var passedLabel = cp.label;
    currentCP += 1;
    setRingStates();
    var nextLabel = (currentCP < rings.length) ? rings[currentCP].label : 'DONE';
    if (!practiceMode && !course.training) {
      showToast('✓ ' + passedLabel + ' · Split ' + fmtTime(splitT) + (deltaTxt ? ' · ' + deltaTxt : '') + ' · Next: ' + nextLabel);
    }
    if (currentCP >= rings.length) {
      setStatus(passedLabel + ' split ' + fmtTime(splitT) + (deltaTxt ? ' (' + deltaTxt + ')' : ''));
      finishRun();
    } else {
      setText(runCheckpointEl, 'RING ' + (currentCP + 1) + '/' + rings.length + ' · ' + rings[currentCP].label);
      setStatus(passedLabel + ' split ' + fmtTime(splitT) + (deltaTxt ? ' (' + deltaTxt + ')' : '') + ' - next: ' + rings[currentCP].label);
      var courseHasBest = (v3Data.courses[currentCourseIdx] && typeof v3Data.courses[currentCourseIdx].best === 'number');
      if (practiceMode || !courseHasBest) {
        var cpHintPart = (PRACTICE_CP_HINTS[currentCourseIdx] && PRACTICE_CP_HINTS[currentCourseIdx][currentCP]) || '';
        showCoachTip('Next ring: ' + rings[currentCP].label + (cpHintPart ? ' — ' + cpHintPart.replace(/^Next: /, '') : ''));
      }
    }
  }

  function finishRun() {
    runFinished = true;
    mouseFiring = false;
    touchFiring = false;
    heldFiring = false;
    hideScoreboard();
    releaseAllHooks();
    if (ringBeaconMesh) ringBeaconMesh.visible = false;
    var course = currentCourse();
    var isPractice = !!practiceMode;
    var isTraining = !!course.training;
    var finalTime = (isPractice || isTraining) ? runActivityTime : (runTime + runPenalty);
    var grade = isTraining ? 'DONE' : (isPractice ? 'P' : gradeForCourse(course, finalTime, runCoresDown, course.sentryDown));
    var rec = v3Data.courses[currentCourseIdx] || { best: null, splits: [] };
    var prevBest = rec.best;
    var prevSplits = rec.splits;
    var isFirstRun = (typeof prevBest !== 'number');
    var isNewBest = !isPractice && !isTraining && (isFirstRun || finalTime < prevBest);
    if (!isPractice && stagesData.cleared.indexOf(currentCourseIdx) < 0) {
      stagesData.cleared.push(currentCourseIdx);
      saveStages();
    }
    if (!isPractice && isNewBest) {
      v3Data.courses[currentCourseIdx] = { best: finalTime, grade: grade, cores: runCoresDown, sentry: !!course.sentryDown, splits: runSplits.slice() };
      saveV3Data();
    }
    var gradeLabel = isTraining ? 'TRAINING CLEAR' : (isPractice ? 'PRACTICE' : grade + ' RANK');
    var gradeNext = '';
    if (isPractice) {
      gradeNext = 'Practice complete — turn off Practice to chase bests';
    } else if (isTraining) {
      gradeNext = 'Training clear — B1 Decommission Bay is unlocked';
    } else if (grade === 'S') {
      gradeNext = 'Perfect run — chase a new record';
    } else if (finalTime < course.grades.S && !(runCoresDown >= course.cores.length && (course.sentryPos ? course.sentryDown : true))) {
      var sBlock = [];
      if (course.cores.length && runCoresDown < course.cores.length) sBlock.push('cores ' + runCoresDown + '/' + course.cores.length);
      if (course.sentryPos && !course.sentryDown) sBlock.push('sentry up');
      gradeNext = 'S blocked by ' + (sBlock.join(' · ') || 'targets');
    } else if (grade === 'A') {
      gradeNext = 'S needs <' + fmtTime(course.grades.S) + (course.cores.length ? ' + all cores' : '') + ((course.sentryPos && !course.sentryDown) ? ' + sentry' : '');
    } else if (grade === 'B') {
      gradeNext = 'A needs <' + fmtTime(course.grades.A) + ' (' + (finalTime - course.grades.A).toFixed(2) + 's to go)';
    } else {
      gradeNext = 'B needs <' + fmtTime(course.grades.B) + ' (' + (finalTime - course.grades.B).toFixed(2) + 's to go)';
    }
    if (runResultTitleEl) setText(runResultTitleEl, course.mvp ? 'EXIT REACHED' : course.name);
    setText(runResultTimeEl, fmtTime(finalTime));
    setText(runResultGradeEl, isTraining ? 'DONE' : (isPractice ? 'PRACTICE' : grade));
    if (runResultGradeEl) {
      try { runResultGradeEl.className = (isPractice || isTraining) ? '' : 'grade-' + grade.toLowerCase(); } catch (eGradeCls) {}
    }
    setText(runResultGradeLabelEl, gradeLabel);
    setText(runResultNextEl, gradeNext);
    setText(runResultCoresEl, course.cores.length === 0 ? '' : ('CORES ' + runCoresDown + '/' + course.cores.length));
    updateRunTargetsHUD();
    var bestNow = (v3Data.courses[currentCourseIdx] || { best: null }).best;
    setText(runResultBestEl, isTraining ? 'TRAINING — no best' : (isPractice ? 'NOT SAVED — PRACTICE' : (isFirstRun ? 'FIRST RUN — this is your best to beat' : (isNewBest ? 'NEW BEST!' : 'BEST ' + fmtTime(bestNow)))));
    if (runResultSplitsEl) {
      var splitRows = [];
      for (var sri = 0; sri < runSplits.length; sri++) {
        var sDelta = '—';
        if (prevSplits && typeof prevSplits[sri] === 'number') {
          var sdVal = runSplits[sri] - prevSplits[sri];
          sDelta = (sdVal <= 0 ? '-' : '+') + Math.abs(sdVal).toFixed(2);
        }
        splitRows.push(course.rings[sri].label + '  ' + fmtTime(runSplits[sri]) + '  ' + sDelta);
      }
      setText(runResultSplitsEl, splitRows.join('\n'));
    }
    setText(runTimerEl, fmtTime(finalTime));
    // Total strip across all three course bests
    var totalBest = 0;
    var totalS = 0, totalA = 0, totalB = 0;
    var totalCourses = 0;
    var allBest = true;
    for (var tci = 0; tci < RUN_COURSES.length; tci++) {
      if (RUN_COURSES[tci].training) continue;
      totalCourses += 1;
      totalS += RUN_COURSES[tci].grades.S;
      totalA += RUN_COURSES[tci].grades.A;
      totalB += RUN_COURSES[tci].grades.B;
      var tb = (v3Data.courses[tci] || {}).best;
      if (typeof tb === 'number') totalBest += tb;
      else allBest = false;
    }
    if (runResultTotalEl && course.mvp) {
      runResultTotalEl.style.display = 'none';
    } else if (runResultTotalEl) {
      runResultTotalEl.style.display = '';
      if (allBest) {
        var totalGrade = (totalBest < totalS) ? 'S' : ((totalBest < totalA) ? 'A' : ((totalBest < totalB) ? 'B' : 'C'));
        setText(runResultTotalEl, 'TOTAL ' + fmtTime(totalBest) + ' · ' + totalGrade);
      } else {
        setText(runResultTotalEl, 'TOTAL — clear all ' + totalCourses + ' courses');
      }
    }
    updateRunBestHUD();
    refreshCourseSelect();
    if (runNextBtnEl) {
      var nextPosCalc = STAGE_ORDER.indexOf(currentCourseIdx);
      var nextDestIdx = STAGE_ORDER[(nextPosCalc + 1) % STAGE_ORDER.length];
      runNextBtnEl.textContent = 'NEXT ▸ ' + shortStageName(nextDestIdx);
      runNextBtnEl.style.display = (isPractice || nextPosCalc === STAGE_ORDER.length - 1) ? 'none' : '';
    }
    if (runResultsEl && runResultsEl.classList) runResultsEl.classList.add('show');
    if (overlayEl) overlayEl.classList.add('hidden');
    try { if (document.exitPointerLock) document.exitPointerLock(); } catch (eExitLock) {}
    setStatus('Run complete - ' + grade + ' in ' + fmtTime(finalTime));
    if (isPractice) showToast('PRACTICE — floor not unlocked');
  }

  function setRingStates() {
    var ringsNow = currentCourse().rings;
    for (var sri2 = 0; sri2 < ringsNow.length; sri2++) {
      var srDef = ringsNow[sri2];
      if (!srDef.ringMat) continue;
      if (sri2 < currentCP) {
        srDef.ringMat.emissive.setHex(0x22c55e);
        srDef.ringMat.emissiveIntensity = 0.35;
        srDef.ringMat.opacity = 1;
        if (srDef.ringMesh) srDef.ringMesh.scale.set(1, 1, 1);
        if (srDef.numSprite) srDef.numSprite.material.opacity = 0.35;
      } else if (sri2 === currentCP) {
        srDef.ringMat.emissive.setHex(RUN_RING_COLOR);
        srDef.ringMat.opacity = 1;
        if (srDef.numSprite) srDef.numSprite.material.opacity = 1;
      } else {
        srDef.ringMat.emissive.setHex(RUN_RING_COLOR);
        srDef.ringMat.emissiveIntensity = 0.5;
        srDef.ringMat.opacity = 0.10;
        if (srDef.ringMesh) srDef.ringMesh.scale.set(0.8, 0.8, 0.8);
        if (srDef.numSprite) srDef.numSprite.material.opacity = 0.55;
      }
    }
  }

  function runFloorDeath() {
    playerDead = true;
    pendingRunRespawn = true;
    deathTimer = RUN_DEATH_COOLDOWN;
    deathAnimT = 0;
    deathCause = 'FLOOR IMPACT';
    velocity.set(0, 0, 0);
    releaseAllHooks();
    clearKeys();
    addTrauma(0.5);
    vignetteAmt = 0.85;
    spawnExplosion(playerPos, 0xff5533, 1.8);
    triggerPlayerBodyDeath();
    rebootCount += 1;
    stuckTimerRun = 0;
    rebootWarned = false;
    if (!practiceMode) runPenalty += 3;
    showDeathScreen('UNIT DOWNED', practiceMode ? 'FLOOR IMPACT — REDEPLOYING AT LAST RING' : 'FLOOR IMPACT — REDEPLOY AT LAST RING (+3s)');
    showToast('FLOOR IMPACT — UNIT DOWN', { death: true });
  }

  function updateRunMode(dt, now) {
    if (gameMode !== 'run') return;
    var course = currentCourse();
    var rings = course.rings;
    if (runStarted && !runFinished) {
      runActivityTime += dt;
      if (!practiceMode && !course.training) runTime += dt;
    }
    var rci4;
    for (rci4 = 0; rci4 < rings.length; rci4++) {
      var rdef4 = rings[rci4];
      if (!rdef4.ringMesh) continue;
      if (rci4 === currentCP && !runFinished) {
        if (rdef4.ringMat) rdef4.ringMat.emissiveIntensity = 1.25 + 0.65 * Math.sin(now * 0.006);
        var rScale = 1 + 0.05 * Math.sin(now * 0.006);
        rdef4.ringMesh.scale.set(rScale, rScale, rScale);
      } else if (rci4 > currentCP) {
        if (rdef4.ringMat) { rdef4.ringMat.emissiveIntensity = 0.5; rdef4.ringMat.opacity = 0.10; }
        rdef4.ringMesh.scale.set(0.8, 0.8, 0.8);
      }
    }
    if (ringBeaconMesh) {
      if (currentCP < rings.length && !runFinished) {
        ringBeaconMesh.visible = true;
        ringBeaconMesh.position.copy(rings[currentCP].pos);
      } else {
        ringBeaconMesh.visible = false;
      }
    }
    for (rci4 = 0; rci4 < course.cores.length; rci4++) {
      var hcore4 = course.cores[rci4];
      if (hcore4.alive) {
        // Spin ONLY the glow cube; cap frame and beacon stay vertical/static
        hcore4.glowMesh.rotation.y += dt * 0.9;
        if (hcore4.flashTimer > 0) {
          hcore4.flashTimer -= dt;
          if (hcore4.flashTimer <= 0) hcore4.glowMat.emissiveIntensity = 1.5;
        } else {
          hcore4.glowMat.emissiveIntensity = 1.5 + 0.2 * Math.sin(now * 0.005 + hcore4.idx * 1.3);
        }
      }
    }
    if (course.sentry && course.sentry.alive && runStarted && !runFinished && !playerDead) {
      updateSentryCycle(course.sentry, dt, now);
    }
    // Touch slide button / stick held off-center starts the timer (sustained ~0.25s)
    if (!runStarted && !runFinished && !practiceMode && !course.training && playerHasActed) {
      var touchMag2 = touchMoveX * touchMoveX + touchMoveY * touchMoveY;
      if (touchMag2 > 0.04 || touchSlideHeld || padMoveMag > 0.2) {
        touchMoveTimerRun += dt;
        if (touchMoveTimerRun >= 0.25) startRunTimer();
      } else {
        touchMoveTimerRun = 0;
      }
    }
    // Run-mode FOV kick with horizontal speed: settingsFov + min(14, hSpeed*0.55), lerp 6/s
    var hSpdNow = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    var targetFov = settingsFov + Math.max(0, Math.min(14, hSpdNow * 0.55)) * (reducedMotion ? 0 : (fovKickReduce ? 0.35 : 1));
    if (!reducedMotion && simNow < fovPulseUntil) {
      targetFov += 3 * Math.max(0, (fovPulseUntil - simNow) / 0.25);
    }
    targetFov += viewFovBonus();
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, 6 * dt);
      camera.updateProjectionMatrix();
    }
    if (runFinished) return;
    // The factory floor is lethal on the gauntlet: grounded at floor height
    // downs the unit; it redeploys at the last passed ring (+3s, untimed in practice).
    if (!playerDead && !course.training && !course.mvp && (playerPos.y - PLAYER_HALF_H) < 0.6) {
      runFloorDeath();
      return;
    }
    if (currentCP < rings.length) {
      var passR = (currentCP === rings.length - 1) ? CP_FINISH_RADIUS : CP_RADIUS;
      if (!playerDead && playerPos.distanceTo(rings[currentCP].pos) < passR) {
        var cpGateNow = rings[currentCP];
        if (!cpGateNow.require || gateRequirementMet(cpGateNow)) {
          passCheckpoint();
          resetGateFlags();
          if (runFinished) return;
        } else if (now - lastGateCoachAt > 2500) {
          lastGateCoachAt = now;
          showCoachTip(cpGateNow.coach || 'Gate locked — do the move first');
        }
      }
    }
    // Wrong-ring nudge (throttled 3s per ring)
    if (runStarted) {
      for (var wri2 = 0; wri2 < rings.length; wri2++) {
        if (wri2 === currentCP) continue;
        if (playerPos.distanceTo(rings[wri2].pos) < CP_RADIUS && now - wrongRingAt[wri2] > 3000) {
          wrongRingAt[wri2] = now;
          showToast('Wrong ring — next is ' + rings[currentCP].label + ' (magenta arrow)');
        }
      }
    }
    // Stuck recall (free, no penalty): warn at 1.2s, teleport at 3.5s toward next ring
    if (runStarted && !playerDead && currentCP < rings.length) {
      var nextCp = rings[currentCP];
      var hSpeed2 = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
      var cpDx = nextCp.pos.x - playerPos.x;
      var cpDz = nextCp.pos.z - playerPos.z;
      var cpDistH = Math.sqrt(cpDx * cpDx + cpDz * cpDz);
      if (grounded && hSpeed2 < 0.5 && cpDistH > 12 && (currentCP >= 1 || runTime > 5 || runActivityTime > 5)) {
        stuckTimerRun += dt;
        if (stuckTimerRun >= 1.2 && !rebootWarned) {
          rebootWarned = true;
          showToast('REBOOT IMMINENT — keep moving');
        }
        if (stuckTimerRun >= 3.5) {
          releaseAllHooks();
          playerPos.copy(runRespawnPoint());
          var rbDx = nextCp.pos.x - playerPos.x;
          var rbDz = nextCp.pos.z - playerPos.z;
          var rbLen = Math.sqrt(rbDx * rbDx + rbDz * rbDz) || 1;
          velocity.set(rbDx / rbLen * 6, 0, rbDz / rbLen * 6);
          yaw = Math.atan2(-rbDx, -rbDz);
          pitch = 0.15;
          stuckTimerRun = 0;
          rebootWarned = false;
          showToast('RECALLED — no penalty · R to restart');
          setStatus('RECALLED AT CHECKPOINT (free)');
        }
      } else {
        stuckTimerRun = 0;
        rebootWarned = false;
      }
    }
  }

  if (modeRunBtnEl) modeRunBtnEl.addEventListener('click', function () { switchMode('run'); });
  if (modePursuitBtnEl) modePursuitBtnEl.addEventListener('click', function () { if (gameMode !== 'pursuit') switchMode('pursuit'); });
  if (modeArenaBtnEl) modeArenaBtnEl.addEventListener('click', function () { if (gameMode !== 'arena') switchMode('arena'); });
  if (runRetryBtnEl) runRetryBtnEl.addEventListener('click', function () { restartRunKey(); });
  if (runArenaBtnEl) runArenaBtnEl.addEventListener('click', function () { switchMode('arena'); });
  if (runNextBtnEl) {
    runNextBtnEl.addEventListener('click', function () {
      if (gameMode !== 'run') return;
      var nextPos = (STAGE_ORDER.indexOf(currentCourseIdx) + 1) % STAGE_ORDER.length;
      setupRun(STAGE_ORDER[nextPos]);
      tryRequestPointerLock();
    });
  }
  if (runCoursesBtnEl) {
    runCoursesBtnEl.addEventListener('click', function () {
      if (runResultsEl && runResultsEl.classList) runResultsEl.classList.remove('show');
      if (overlayEl) overlayEl.classList.remove('hidden');
      refreshCourseSelect();
    });
  }

  function showStageIntro(course) {
    if (!stageIntroEl) return;
    stageIntroToken += 1;
    var myToken = stageIntroToken;
    setText(stageIntroTitleEl, course.name);
    setText(stageIntroGoalEl, course.introGoal || course.goal);
    try { stageIntroEl.classList.add('show'); } catch (eIntroShow) {}
    setTimeout(function () {
      if (stageIntroToken === myToken && stageIntroEl && stageIntroEl.classList) {
        stageIntroEl.classList.remove('show');
      }
    }, 4500);
  }

  function hideStageIntro() {
    stageIntroToken += 1;
    if (stageIntroEl && stageIntroEl.classList) {
      try { stageIntroEl.classList.remove('show'); } catch (eIntroHide) {}
    }
  }

  function updateNextRingMarker() {
    if (!nextRingMarkerEl) return;
    var ringsNow = currentCourse().rings;
    var cpNow = ringsNow[currentCP];
    if ((gameMode !== 'run' && gameMode !== 'pursuit') || (gameMode === 'pursuit' ? pursuitFinished : runFinished) || !cpNow) {
      nextRingMarkerEl.style.opacity = '0';
      return;
    }
    nearProjTmp.copy(cpNow.pos).project(camera);
    var behindNow = nearProjTmp.z > 1;
    var sxN = nearProjTmp.x;
    var syN = nearProjTmp.y;
    if (behindNow) { sxN = -sxN; syN = -syN; }
    if (!behindNow && Math.abs(sxN) <= 0.92 && Math.abs(syN) <= 0.92) {
      nextRingMarkerEl.style.opacity = '0';
      return;
    }
    var lenN = Math.max(Math.abs(sxN), Math.abs(syN), 0.0001);
    var scaleN = 0.92 / lenN;
    sxN *= scaleN;
    syN *= scaleN;
    var viewWN = canvas.clientWidth || window.innerWidth || 1280;
    var viewHN = canvas.clientHeight || window.innerHeight || 800;
    var leftN = (sxN * 0.5 + 0.5) * viewWN;
    var topN = (-syN * 0.5 + 0.5) * viewHN;
    leftN = Math.max(48, Math.min(viewWN - 48, leftN));
    topN = Math.max(48, Math.min(viewHN - 48, topN));
    if (!nextRingMarkerEl.textContent) nextRingMarkerEl.textContent = '◆';
    nextRingMarkerEl.style.left = leftN + 'px';
    nextRingMarkerEl.style.top = topN + 'px';
    nextRingMarkerEl.style.opacity = '0.95';
  }

  function updateRunArrow() {
    if (gameMode !== 'run' && gameMode !== 'pursuit') return;
    var isPursuitArrow = (gameMode === 'pursuit');
    var rings = currentCourse().rings;
    var cp = rings[currentCP];
    if (runCheckpointEl && runCheckpointEl.classList) {
      try { runCheckpointEl.classList.toggle('ready', isPursuitArrow ? (!pursuitStarted && !pursuitFinished) : (!runStarted && !runFinished)); } catch (eReadyTgl) {}
    }
    if (!nextRingArrowEl) return;
    if (!cp || (isPursuitArrow ? pursuitFinished : runFinished)) {
      nextRingArrowEl.style.opacity = '0';
      if (isPursuitArrow && pursuitFinished) setText(runCheckpointEl, 'ESCAPED! · ' + fmtTime(practiceMode ? pursuitActivityTime : pursuitTime));
      else if (runFinished) setText(runCheckpointEl, 'FINISH · ' + fmtTime(runTime + runPenalty));
      return;
    }
    var dx = cp.pos.x - playerPos.x;
    var dz = cp.pos.z - playerPos.z;
    var dirYaw = Math.atan2(-dx, -dz);
    var signed = dirYaw - yaw;
    while (signed > Math.PI) signed -= Math.PI * 2;
    while (signed < -Math.PI) signed += Math.PI * 2;
    var deg = -signed * 180 / Math.PI;
    nextRingArrowEl.style.transform = 'translate(-50%, 0) rotate(' + deg.toFixed(1) + 'deg)';
    nextRingArrowEl.style.opacity = Math.abs(signed) < 0.15 ? '0.35' : '1';
    setText(runCheckpointEl, isPursuitArrow ? ('EXIT · ' + Math.round(playerPos.distanceTo(cp.pos)) + 'm') : ('RING ' + (currentCP + 1) + '/' + rings.length + ' · ' + cp.label + ' · ' + Math.round(playerPos.distanceTo(cp.pos)) + 'm'));
  }

  var lastTime = performance.now();
  var hudTick = 0;
  var minimapTick = 0;
  var fpsEl = document.getElementById('fps');
  var perfJsMs = 0;
  var perfRenderMs = 0;
  var fpsSamples = [];
  var lastFpsTs = 0;
  var lastFpsHudAt = 0;
  var rafId = 0;

  function animate(now) {
    if (document.hidden) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(animate);
    var perfT0 = performance.now();
    if (lastFpsTs > 0 && now > lastFpsTs) {
      fpsSamples.push(now - lastFpsTs);
      if (fpsSamples.length > 60) fpsSamples.shift();
      if (fpsEl && now - lastFpsHudAt >= 500) {
        lastFpsHudAt = now;
        var fpsSum = 0;
        for (var fpsI = 0; fpsI < fpsSamples.length; fpsI++) fpsSum += fpsSamples[fpsI];
        fpsEl.textContent = Math.round(1000 / (fpsSum / fpsSamples.length)) + ' fps';
      }
    }
    lastFpsTs = now;
    var dt = Math.min((now - lastTime) * 0.001, 0.05);
    lastTime = now;
    if (dt <= 0) return;

    // Paused while the overlay OR run results are visible: render only, no simulation
    var resultsOpen = (runResultsEl && runResultsEl.classList && runResultsEl.classList.contains('show'));
    var winOpenNow = (winResultsEl && winResultsEl.classList && winResultsEl.classList.contains('show'));
    paused = (overlayEl ? !overlayEl.classList.contains('hidden') : false) || !!resultsOpen || !!winOpenNow;

    if (paused) {
      if (scoreboardOpen) hideScoreboard();
      govAccum = 0;
      govUpVotes = 0;
      govManualLowVotes = 0;
      govLastNow = 0;
      // Menu probe (Auto only): while probing, render every rAF from the arena spawn
      // view and sample only frames where renderer.render actually executed.
      if (!probeDone && playerHasActed) probeDone = true;
      var probingNow = (!probeDone && qualityMode === 'auto' && !document.hidden);
      var probeSavedCam = null;
      if (probingNow) {
        probeSavedCam = { x: camera.position.x, y: camera.position.y, z: camera.position.z, rx: camera.rotation.x, ry: camera.rotation.y, rz: camera.rotation.z };
        camera.position.set(0, PLAYER_HALF_H + EYE_OFFSET, 16);
        camera.rotation.y = Math.sin(probeRenderedCount * 0.02) * 0.6;
        camera.rotation.x = 0.08 * Math.sin(probeRenderedCount * 0.013);
        camera.rotation.z = 0;
      }
      var doRenderPaused = true;
      if (!probingNow && currentTier !== 'high') {
        if (!resizePendingRender) {
          pausedFrameCount += 1;
          if (pausedFrameCount % 3 !== 0) doRenderPaused = false;
        }
      }
      if (doRenderPaused) {
        renderer.render(scene, camera);
        renderedFrameCount += 1;
        resizePendingRender = false;
        if (probingNow) {
          probeRenderedCount += 1;
          if (lastProbeNow > 0) {
            var probeDtMs = now - lastProbeNow;
            if (probeRenderedCount > 10 && probeDtMs > 0 && probeDtMs < 1000) {
              probeDts.push(probeDtMs);
            }
            if (probeDts.length >= 40) finishMenuProbe();
          }
          lastProbeNow = now;
        }
      }
      if (probeSavedCam) {
        camera.position.set(probeSavedCam.x, probeSavedCam.y, probeSavedCam.z);
        camera.rotation.set(probeSavedCam.rx, probeSavedCam.ry, probeSavedCam.rz);
      }
      return;
    }

    // Adaptive quality governor: RAW wall-clock frame times (unclamped), 1s evaluations.
    // Auto steps freely; manual High only has a floor rule (never below Balanced). Manual Balanced/Low locked.
    {
      var rawDtMs = (govLastNow > 0) ? (now - govLastNow) : 16.7;
      govLastNow = now;
      if (rawDtMs > 0 && rawDtMs < 1000) {
        govEmaMs = govEmaMs * 0.92 + rawDtMs * 0.08;
        govAccum += rawDtMs / 1000;
        govPlayTime += rawDtMs / 1000;
        govWindowFrames.push(rawDtMs);
        if (govWindowFrames.length > 900) govWindowFrames.length = 0;
        if (qualityMode === 'auto' && govPlayTime >= 1) {
          var emaFpsFast = 1000 / Math.max(1, govEmaMs);
          if (emaFpsFast < 30) {
            fastLaneLowFrames += 1;
            if (fastLaneLowFrames >= 10 && now - lastGovStepAt >= 1000) {
              var flIdxNow = QUALITY_LADDER.indexOf(currentTier);
              if (flIdxNow >= 0 && flIdxNow < QUALITY_LADDER.length - 1) {
                applyTier(QUALITY_LADDER[flIdxNow + 1], 'governor-fastlane');
                lastGovStepAt = now;
                govUpVotes = 0;
                fastLaneLowFrames = 0;
                sessionTierFloorIdx = Math.max(sessionTierFloorIdx, QUALITY_LADDER.indexOf(currentTier));
              }
            }
          } else {
            fastLaneLowFrames = 0;
          }
        }
      }
      if (govAccum >= 1 && govPlayTime >= 1) {
        govAccum = 0;
        var govFpsNow = 1000 / Math.max(1, govEmaMs);
        var govIdxNow = QUALITY_LADDER.indexOf(currentTier);
        if (govIdxNow < 0) govIdxNow = 0;
        var govPrevIdx = govIdxNow;
        var govSteppedThisEval = false;
        // p95 frame time this window
        var govP95Ms = 0;
        var govMedMs = 0;
        if (govWindowFrames.length >= 10) {
          var govSortedFrames = govWindowFrames.slice().sort(function (wa, wb) { return wa - wb; });
          govP95Ms = govSortedFrames[Math.floor(govSortedFrames.length * 0.95)] || 0;
          govMedMs = govSortedFrames[Math.floor(govSortedFrames.length * 0.5)] || 0;
        }
        if (govMedMs > 0) govMedianMs = govMedMs;
        govWindowFrames = [];
        // Session baseline: median fps over first 5s of play
        if (govPlayTime <= 5.5) baselineSamples.push(govFpsNow);
        if (!sessionBaselineFps && govPlayTime > 5 && baselineSamples.length >= 3) {
          var baseSorted = baselineSamples.slice().sort(function (ba, bb) { return ba - bb; });
          sessionBaselineFps = baseSorted[Math.floor(baseSorted.length / 2)] || 0;
          if (sessionBaselineFps > 0) {
            directorData.lastSessionMedianFps = Math.round(sessionBaselineFps);
            saveDirector();
          }
        }
        if (!lastGoodRecorded && govPlayTime >= 20) {
          lastGoodRecorded = true;
          directorData.lastGoodTier = currentTier;
          saveDirector();
        }
        if (qualityMode === 'auto') {
          if (govFpsNow < 18) {
            govUpVotes = 0;
            govDownVotes = 0;
            if (govIdxNow < 2) {
              applyTier('low', 'governor-fast');
              lastGovStepAt = now;
            } else if (currentTier === 'low') {
              applyTier('low075', 'governor-fast');
              lastGovStepAt = now;
            } else if (currentTier === 'low075') {
              applyTier('performance', 'governor-fast');
              lastGovStepAt = now;
            }
          } else if (govFpsNow < 42) {
            govUpVotes = 0;
            govDownVotes += 1;
            if (govDownVotes >= 2 && govIdxNow < QUALITY_LADDER.length - 1 && (govFpsNow < 25 || now - lastGovStepAt > 2000)) {
              applyTier(QUALITY_LADDER[govIdxNow + 1], (govFpsNow < 25) ? 'governor-fast' : 'governor-down');
              lastGovStepAt = now;
              govDownVotes = 0;
            }
          } else if (govFpsNow > 57) {
            govDownVotes = 0;
            govUpVotes += 1;
            if (govUpVotes >= 3 && govIdxNow > qualityAutoCapIndex() && govIdxNow - 1 >= Math.max(qualityAutoCapIndex(), sessionTierFloorIdx - 1) && now - lastGovStepAt > 6000) {
              applyTier(QUALITY_LADDER[govIdxNow - 1], 'governor-up');
              lastGovStepAt = now;
              govUpVotes = 0;
            }
          } else {
            govUpVotes = 0;
            govDownVotes = 0;
          }
          // Drift + longtask degradation (Auto only, one step per eval)
          if (qualityMode === 'auto') {
            var govIdxAfter = QUALITY_LADDER.indexOf(currentTier);
            if (govIdxAfter > govPrevIdx) {
              sessionTierFloorIdx = Math.max(sessionTierFloorIdx, govIdxAfter);
              govSteppedThisEval = true;
            }
            if (!govSteppedThisEval && govPlayTime >= 30 && now - lastDriftCheckAt >= 30000) {
              lastDriftCheckAt = now;
              var driftBad = false;
              if (sessionBaselineFps > 0 && govFpsNow < sessionBaselineFps * 0.75) driftBad = true;
              if (govP95Ms > 50) driftBad = true;
              if (window.performance && performance.memory && typeof performance.memory.usedJSHeapSize === 'number') {
                var heapNowBytes = performance.memory.usedJSHeapSize;
                if (!heapBaseBytes) heapBaseBytes = heapNowBytes;
                else if (heapNowBytes - heapBaseBytes > 100 * 1048576 && sessionBaselineFps > 0 && govFpsNow < sessionBaselineFps * 0.85) driftBad = true;
              }
              if (driftBad) driftLowVotes += 1; else driftLowVotes = 0;
              if (driftLowVotes >= 2) {
                var driftIdxNow = QUALITY_LADDER.indexOf(currentTier);
                if (driftIdxNow >= 0 && driftIdxNow < QUALITY_LADDER.length - 1) {
                  applyTier(QUALITY_LADDER[driftIdxNow + 1], 'governor-drift');
                  lastGovStepAt = now;
                  govUpVotes = 0;
                  driftLowVotes = 0;
                  sessionTierFloorIdx = Math.max(sessionTierFloorIdx, QUALITY_LADDER.indexOf(currentTier));
                  govSteppedThisEval = true;
                }
              }
            }
            if (!govSteppedThisEval && longtaskCount >= 3 && govFpsNow < 50) {
              var ltIdxNow = QUALITY_LADDER.indexOf(currentTier);
              if (ltIdxNow >= 0 && ltIdxNow < QUALITY_LADDER.length - 1 && now - lastGovStepAt > 2000) {
                applyTier(QUALITY_LADDER[ltIdxNow + 1], 'governor-longtask');
                lastGovStepAt = now;
                govUpVotes = 0;
                sessionTierFloorIdx = Math.max(sessionTierFloorIdx, QUALITY_LADDER.indexOf(currentTier));
                govSteppedThisEval = true;
              }
            }
            longtaskCount = 0;
          }
        } else if (qualityMode === 'high' && currentTier === 'high') {
          if (govFpsNow < 30) {
            govManualLowVotes += 1;
            if (govManualLowVotes >= 2) {
              govManualLowVotes = 0;
              applyTier('balanced', 'manual-floor');
              lastGovStepAt = now;
            }
          } else {
            govManualLowVotes = 0;
          }
        }
      }
    }

    // Dynamic resolution: float the render scale inside the tier cap from measured
    // frame time. Two consecutive bad / three good windows prevent oscillation.
    if (now - dynLastEvalAt >= 1000) {
      dynLastEvalAt = now;
      var dynCap = Math.min(window.devicePixelRatio || 1, (QUALITY_TIERS[currentTier] || QUALITY_TIERS.high).pixelRatioCap);
      // Vote on the window's MEDIAN frame time, not the EMA: combat spikes do not
      // drag the steady-state median, so resolution stops thrashing mid-fight.
      var dynMetric = govMedianMs > 0 ? govMedianMs : govEmaMs;
      // Every scale change reallocates the canvas drawing buffer, so changes are
      // deliberately rare and decisive: 3 bad one-second windows + 3 s cooldown.
      var dynCanChange = (now - dynLastChangeAt) >= 3000;
      if (dynMetric > 22 && dynScale > 0.4) {
        dynBadVotes += 1;
        dynGoodVotes = 0;
        if (dynBadVotes >= 3 && dynCanChange) {
          dynBadVotes = 0;
          dynLastChangeAt = now;
          // Proportional drop (cost ~ scale^2): jump most of the way to a 16 ms
          // frame in one resize instead of stepping repeatedly.
          var dynTarget = dynScale * Math.sqrt(16 / Math.max(16, dynMetric));
          dynScale = Math.max(0.4, Math.min(dynScale - 0.10, dynTarget));
          applyDynamicScale();
        }
      } else if (dynMetric < 13 && dynScale < dynCap && (now - dynLastChangeAt) >= 6000) {
        dynGoodVotes += 1;
        dynBadVotes = 0;
        if (dynGoodVotes >= 8) {
          dynGoodVotes = 0;
          dynLastChangeAt = now;
          dynScale = Math.min(dynCap, dynScale + 0.05);
          applyDynamicScale();
        }
      } else {
        dynBadVotes = 0;
        dynGoodVotes = 0;
      }
    }

    simNow += dt;
    expireSuperIfNeeded();
    updateBossDrop(dt);
    updateArenaSpikes(dt);
    updateEggPickups(dt);
    updateStreakSystems(dt);
    updateDashHud();
    updateDeath(dt);
    if (gameMode === 'arena' && !bossBot && !tutorialActive && !playerDead && simNow >= bossNextAt) spawnBoss();
    updateBossCutscene(dt);
    if (shakeTrauma > 0) shakeTrauma = Math.max(0, shakeTrauma - dt * 1.2);
    pollGamepad(dt);
    fpsHudTimer += dt;
    if (fpsHudTimer >= 0.25) {
      fpsHudTimer = 0;
      updatePerfHud();
    }
    // Weapon timers
    if (fireCooldown > 0) fireCooldown = Math.max(0, fireCooldown - dt);
    if (reloadTimer > 0) {
      reloadTimer -= dt;
      if (reloadTimer <= 0) {
        reloadTimer = 0;
        pistolReloadLeft = 0;
        weaponAmmo = WEAPONS[currentWeapon].maxAmmo;
        ammoStore[currentWeapon] = weaponAmmo;
        updateHUD();
      }
    }
    // Hold-to-fire for ALL weapons while mouse / fire key / touch fire is held (cooldown gates)
    if (heldFiring || mouseFiring || touchFiring) {
      fireWeapon();
    }

    supportTimers(dt);

    // Hull regen after 5s without damage (+12/s)
    if (playerHealth > 0 && playerHealth < 100 && simNow - lastDamageAt > 5) {
      playerHealth = Math.min(100, playerHealth + 12 * dt);
    }

    // Grapple battery regen (faster when grounded)
    var battRate = grounded ? 30 : 18;
    if (playerBattery < 100) {
      playerBattery = Math.min(100, playerBattery + battRate * dt);
    }

    // Holo rings idle motion (static on low tiers: leave last values)
    if (currentTier !== 'low' && currentTier !== 'low075') {
      for (var hri = 0; hri < holoRings.length; hri++) {
        var ring = holoRings[hri];
        ring.mesh.rotation.z += dt * 0.45;
        ring.mesh.rotation.x += dt * 0.18;
        ring.mesh.position.y = ring.baseY + Math.sin(now * 0.0012 + ring.phase) * 0.35;
      }
    }

    // Arrow-key look when unlocked (harmless fallback, drag-look is primary unlocked mode)
    if (!isPointerLocked) {
      if (keys['arrowleft']) yaw += 1.8 * dt;
      if (keys['arrowright']) yaw -= 1.8 * dt;
    }

    // Player movement input
    var fwdX = -Math.sin(yaw);
    var fwdZ = -Math.cos(yaw);
    var rightX = Math.cos(yaw);
    var rightZ = -Math.sin(yaw);

    var moveX = 0;
    var moveZ = 0;
    if (actionsDown.forward) { moveX += fwdX; moveZ += fwdZ; }
    if (actionsDown.back) { moveX -= fwdX; moveZ -= fwdZ; }
    if (actionsDown.right) { moveX += rightX; moveZ += rightZ; }
    if (actionsDown.left) { moveX -= rightX; moveZ -= rightZ; }
    // Touch stick blends in here (up on stick = forward); analog magnitude <= 1 is preserved
    if (touchMoveX !== 0 || touchMoveY !== 0) {
      moveX += -fwdX * touchMoveY + rightX * touchMoveX;
      moveZ += -fwdZ * touchMoveY + rightZ * touchMoveX;
    }
    if (pollGamepad._mx || pollGamepad._my) {
      moveX += -fwdX * pollGamepad._my + rightX * pollGamepad._mx;
      moveZ += -fwdZ * pollGamepad._my + rightZ * pollGamepad._mx;
    }

    if (playerDead || bossCutsceneT > 0) { moveX = 0; moveZ = 0; }
    var moveLen = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (moveLen > 1) {
      moveX /= moveLen;
      moveZ /= moveLen;
    }
    var dashingNow = simNow < dashUntil;
    if (dashingNow) {
      velocity.x = dashDirX * DASH_SPEED;
      velocity.z = dashDirZ * DASH_SPEED;
    }

    var anyHooked = hooks[0].active || hooks[1].active;
    var accel;
    if (gameMode === 'run' || gameMode === 'pursuit') {
      accel = grounded && !anyHooked ? 90 : 42;
    } else {
      accel = grounded && !anyHooked ? GROUND_ACCEL : AIR_ACCEL;
    }
    // Slide: C / Control (or touch slide) while grounded and fast; exempts ground damping, drops accel, lowers camera
    var horizSpeedNow = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
    var slideKey = actionsDown.slide || keys['control'] || touchSlideHeld || padSlideHeld;
    var slideEntrySpeed = ((gameMode === 'run' || gameMode === 'pursuit') ? 5 : 3);
    if (!isSliding && slideKey && grounded && horizSpeedNow > slideEntrySpeed) {
      isSliding = true;
      tutSlideDone = true;
      slidSinceGate = true;
      if (gameMode === 'run' && !slideHintRunShown) {
        slideHintRunShown = true;
        showToast('Hold C to slide and keep speed');
      }
      if (gameMode === 'arena' && !slideHintShownCtx) {
        slideHintShownCtx = true;
        setStatus('Hold C to slide and keep your speed');
      }
      if (!slideHintShown) {
        slideHintShown = true;
        setStatus('Sliding! Release C to stand - Space jumps out of a slide');
      }
    }
    if (isSliding && (!slideKey || !grounded || horizSpeedNow < (((gameMode === 'run' || gameMode === 'pursuit')) ? 3.5 : 2.5))) isSliding = false;
    if (isSliding) accel *= ((gameMode === 'run' || gameMode === 'pursuit') ? 0.25 : 0.35);
    var pursuitSurgeActive = (gameMode === 'pursuit' && simNow <= pursuitSurgeUntil);
    var surgeMul = pursuitSurgeActive ? (1 + 0.07 * pursuitSurgeStacks) : 1;
    accel *= surgeMul;
    if (anyHooked) {
      hookHeldTime += dt;
      if (hookHeldTime > 1.5 && !hookHintShownCtx) {
        hookHintShownCtx = true;
        setStatus('Space while hooked = boost off');
      }
    } else {
      hookHeldTime = 0;
    }
    var accXNow = moveX * accel;
    var accZNow = moveZ * accel;
    if (!grounded) {
      // Air-accel projection guard (all modes): drop the component opposing current velocity
      var vDotAcc = accXNow * velocity.x + accZNow * velocity.z;
      if (vDotAcc < 0) {
        var vLen2Acc = velocity.x * velocity.x + velocity.z * velocity.z;
        if (vLen2Acc > 0.0001) {
          var accProj = vDotAcc / vLen2Acc;
          accXNow -= velocity.x * accProj;
          accZNow -= velocity.z * accProj;
        }
      }
    }
    if (dashingNow) { accXNow = 0; accZNow = 0; }
    velocity.x += accXNow * dt;
    velocity.z += accZNow * dt;

    // Gravity
    velocity.y += ((gameMode === 'run' || gameMode === 'pursuit') ? GRAVITY * (wallriding ? wallGravScale : 1) : ARENA_GRAVITY) * dt;

    // Grapple Hook Physics
    for (var hi = 0; hi < 2; hi++) {
      var h = hooks[hi];
      if (!h.active) continue;
      if (h.attachedBot) {
        if (!h.attachedBot.alive) {
          releaseHook(hi);
          continue;
        }
        if (h.anchorMesh) {
          try {
            h.anchorMesh.updateWorldMatrix(true, false);
            tmpAnchor.copy(h.anchorLocal);
            h.anchor.copy(h.anchorMesh.localToWorld(tmpAnchor));
          } catch (eAnchor2) {
            h.anchor.copy(h.attachedBot.pos).add(h.localOffset);
          }
        } else {
          h.anchor.copy(h.attachedBot.pos).add(h.localOffset);
        }
      }

      tmpVecA.subVectors(h.anchor, playerPos);
      var dist = tmpVecA.length();
      if (dist > 0.1) {
        var dir = tmpVecA.divideScalar(dist);
        // Gauntlet/pursuit now share the arena grapple tuning (same pull/reel/spring/slack).
        var reelRateNow = HOOK_REEL_SPEED;
        var pullAccNow = HOOK_PULL_ACCEL;
        var stretchSpringNow = HOOK_STRETCH_SPRING;
        h.restLength = Math.max(2.2, h.restLength - reelRateNow * dt);

        // Pull player toward anchor
        velocity.addScaledVector(dir, pullAccNow * dt);

        // Taut-rope pendulum constraint
        if (dist > h.restLength) {
          var vRad = velocity.dot(dir);
          if (vRad < 0) {
            velocity.addScaledVector(dir, -vRad);
          }
          var stretch = dist - h.restLength;
          velocity.addScaledVector(dir, stretch * stretchSpringNow * dt);
        }

        // Tug attached bot toward player (drones are heavy: no tug, anchor follows them)
        if (h.attachedBot && !h.attachedDrone) {
          h.attachedBot.vel.addScaledVector(dir, -HOOK_BOT_TUG * dt);
        }
      }
    }

    // Gentle soft cap on hook-driven horizontal speed (both modes, calmer tuning)
    if (anyHooked) {
      var hSpdHook = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
      if (hSpdHook > HOOK_MAX_HSPEED) {
        var excessHook = hSpdHook - HOOK_MAX_HSPEED;
        var softTarget = HOOK_MAX_HSPEED + excessHook * Math.exp(-8 * dt);
        var softScale = softTarget / hSpdHook;
        velocity.x *= softScale;
        velocity.z *= softScale;
      }
    }

    // Frame-rate independent damping (run cruise: 5.5 ground / 0.35 air, grace windows use air coeff)
    var xzDamp;
    if (gameMode === 'run' || gameMode === 'pursuit') {
      var runAirDamp = !grounded || anyHooked || isSliding || simNow < landGraceUntil || simNow < bhopGraceUntil;
      xzDamp = runAirDamp ? Math.exp(-0.35 * dt) : Math.exp(-5.5 * dt);
    } else {
      xzDamp = grounded && !anyHooked && !isSliding ? Math.exp(-9.5 * dt) : Math.exp(-0.55 * dt);
    }
    // Sliding keeps momentum but bleeds speed; it no longer uses near-zero air friction
    if (isSliding && !anyHooked) xzDamp *= Math.exp(-0.8 * dt); // slide bleeds speed slowly; hard cap handles the rest
    if (!dashingNow) {
      velocity.x *= xzDamp;
      velocity.z *= xzDamp;
    }

    // Horizontal speed cap for non-hook movement (prevents runaway air/slide speed):
    // run/pursuit clamp hard; arena decays excess toward 12 (~0.25s) to keep swing momentum.
    if (!anyHooked && !dashingNow) {
      var spdH = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
      if (gameMode === 'run' || gameMode === 'pursuit') {
        var capH = MAX_HSPEED_RUN * surgeMul;
        if (spdH > capH) {
          var capScale = capH / spdH;
          velocity.x *= capScale;
          velocity.z *= capScale;
        }
      } else if (spdH > MAX_HSPEED_ARENA) {
        var softTargetArena = MAX_HSPEED_ARENA + (spdH - MAX_HSPEED_ARENA) * Math.exp(-8 * dt);
        var softScaleArena = softTargetArena / spdH;
        velocity.x *= softScaleArena;
        velocity.z *= softScaleArena;
      }
    }
    if (velocity.y > MAX_VSPEED_PLAYER) velocity.y = MAX_VSPEED_PLAYER;
    else if (velocity.y < -MAX_VSPEED_PLAYER) velocity.y = -MAX_VSPEED_PLAYER;

    // Integrate player & resolve AABB collisions. Sub-step fast motion (max 0.2 m
    // per pass) so 22 m/s grapple swings cannot tunnel through thin gauntlet walls.
    var preLandVelY = velocity.y;
    var wasGroundedBeforeStep = grounded;
    var frameDist = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z) * dt;
    var subSteps = Math.max(1, Math.ceil(frameDist / 0.15));
    var subDt = dt / subSteps;
    var groundedThisFrame = false;
    for (var subI = 0; subI < subSteps; subI++) {
      preResVelX = velocity.x;
      preResVelZ = velocity.z;
      playerPos.addScaledVector(velocity, subDt);
      // Keep ground contact across every substep: later substeps have vel.y=0
      // and no fresh penetration, so overwriting grounded would lose it and
      // turn walking/sliding into low-friction air motion on fast frames.
      if (resolveEntityAABB(playerPos, velocity, PLAYER_HALF_W, PLAYER_HALF_H, PLAYER_HALF_D, true)) groundedThisFrame = true;
      // Second pass settles corner overlaps created by the first push.
      if (resolveEntityAABB(playerPos, velocity, PLAYER_HALF_W, PLAYER_HALF_H, PLAYER_HALF_D, true)) groundedThisFrame = true;
      clampToArena(playerPos, velocity);
    }
    grounded = groundedThisFrame;
    if (!wasGroundedBeforeStep && grounded && preLandVelY < -5 && !playerDead) {
      playGameSfx('land');
      triggerLandingFeel(preLandVelY);
    }
    if (grounded && !playerDead && simNow - lastFootstepAt >= 0.32 && Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z) > 3.2) {
      lastFootstepAt = simNow;
      playGameSfx('footstep');
    }
    // Island maps: the void kills — falling below the islands (or flinging
    // out of bounds) downs the unit like any other death.
    if (currentVariantIslands && !playerDead && gameMode === 'arena' && (playerPos.y < -8 || Math.abs(playerPos.x) > ARENA_HALF + 2 || Math.abs(playerPos.z) > ARENA_HALF + 2)) {
      damagePlayer(10000, 'VOID', null);
    }
    if (!playerDead && (Math.abs(playerPos.x) > ARENA_HALF + 2 || Math.abs(playerPos.z) > ARENA_HALF + 2)) {
      if (gameMode === 'pursuit') {
        var rescuePursuitRoute = pursuitRoute();
        playerPos.copy(rescuePursuitRoute.spawn);
        yaw = rescuePursuitRoute.yaw;
        pitch = rescuePursuitRoute.pitch;
      } else if (gameMode === 'run') {
        var rescueCourse = currentCourse();
        playerPos.copy(rescueCourse.spawn);
        yaw = rescueCourse.yaw;
        pitch = rescueCourse.pitch;
      } else {
        playerPos.set(0, PLAYER_HALF_H + 0.05, spawnZ);
        yaw = 0;
        pitch = 0;
      }
      velocity.set(0, 0, 0);
      releaseAllHooks();
      showToast('RETURNED TO ARENA');
      setStatus('RETURNED TO ARENA');
    }
    updateWallride(dt);
    if (grounded && !prevGroundedFrame) landGraceUntil = simNow + 0.12;
    if (grounded) lastGroundedAt = simNow;
    // Run: buffered jump consumed on landing
    if (!playerDead && (gameMode === 'run' || gameMode === 'pursuit') && !anyHooked && grounded && simNow <= jumpBufferUntil) {
      velocity.y = 11.5;
      grounded = false;
      jumpBufferUntil = -9999;
      bhopGraceUntil = simNow + 0.12;
      if (simNow > bhopChainUntil) bhopChainCount = 0;
      bhopChainCount += 1;
      bhopChainUntil = simNow + 1.2;
    }
    // Bhop: holding Space re-jumps on landing (keydown path handles the initial jump/boost)
    if (!playerDead && (spaceHeld || jumpHeldPad) && grounded && !anyHooked) {
      if (gameMode === 'run' && !bhopHintRunShown) {
        bhopHintRunShown = true;
        showToast('Bhop! Holding Space re-jumps on landing');
      }
      if (gameMode === 'arena' && !bhopHintShownArena) {
        bhopHintShownArena = true;
        showToast('Bhop! Holding Space re-jumps on landing');
      }
      velocity.y = ((gameMode === 'run' || gameMode === 'pursuit') ? 11.5 : JUMP_SPEED);
      grounded = false;
      if (gameMode === 'run' || gameMode === 'pursuit') {
        bhopGraceUntil = simNow + 0.12;
        if (simNow > bhopChainUntil) bhopChainCount = 0;
        bhopChainCount += 1;
        bhopChainUntil = simNow + 1.2;
      }
    }
    prevGroundedFrame = grounded;
    spacePressedEdge = false;

    // Jump pads (player)
    for (var jpi = 0; jpi < jumpPads.length; jpi++) {
      var jp = jumpPads[jpi];
      if (jp.cooldown > 0) jp.cooldown -= dt;
      var jdx = playerPos.x - jp.x;
      var jdz = playerPos.z - jp.z;
      var jpFeetY = playerPos.y - PLAYER_HALF_H;
      var jpNearY = (typeof jp.y === 'number') ? Math.abs(jpFeetY - jp.y) < 1.3 : jpFeetY < 0.9;
      if (!playerDead && jp.cooldown <= 0 && jdx * jdx + jdz * jdz <= jp.radius * jp.radius && jpNearY) {
        velocity.y = ((gameMode === 'run' || gameMode === 'pursuit') ? jp.boostY : 19);
        grounded = false;
        jp.cooldown = 0.35;
        padSinceGate = true;
        if (gameMode === 'run' && currentCP < currentCourse().rings.length && currentCourse().rings[currentCP].padTrigger) {
          var padCpNow = currentCourse().rings[currentCP];
          if (!padCpNow.require || gateRequirementMet(padCpNow)) {
            passCheckpoint();
          } else if (now - lastGateCoachAt > 2500) {
            lastGateCoachAt = now;
            showCoachTip(padCpNow.coach || 'Gate locked — do the move first');
          }
        }
        setStatus('Jump Pad Boost!');
        incrementStat('padLaunches', 1);
        triggerPadLaunchFeel(jp);
      }
      if (currentTier !== 'low' && currentTier !== 'low075') {
        jp.glowMesh.material.emissiveIntensity = 0.65 + 0.35 * Math.sin(now * 0.006);
      }
    }

    // Pickups (arena mode only; run/pursuit field every weapon and hide them)
    for (var pki = 0; pki < pickups.length; pki++) {
      if (gameMode === 'run' || gameMode === 'pursuit') break;
      var pk = pickups[pki];
      if (pk.respawnTimer > 0) {
        pk.respawnTimer -= dt;
        if (pk.respawnTimer <= 0) {
          pk.mesh.visible = true;
        }
        continue;
      }
      pk.mesh.rotation.y += 1.8 * dt;
      pk.mesh.position.y = pk.baseY + Math.sin(now * 0.004 + pki) * 0.18;
      if (playerPos.distanceTo(pk.pos) < 1.8) {
        ownedWeapons[pk.type] = true;
        ammoStore[pk.type] = WEAPONS[pk.type].maxAmmo;
        equipWeapon(pk.type);
        tutPickupDone = true;
        pk.mesh.visible = false;
        pk.respawnTimer = 25;
        setStatus('Picked up ' + WEAPONS[pk.type].name + '!');
        playGameSfx('pickup');
        incrementStat('pickups', 1);
        spawnShockRing(pk.pos.x, Math.max(0.06, pk.pos.y - 0.6), pk.pos.z, 0xfde047, 1.7, 0.32, 0.65);
        spawnSparkBurst(pk.pos, 0xfde047, 5, 2.6);
      }
    }

    // Update camera & viewmodel (eye height dips while sliding)
    updatePlayerFeel(dt, now);
    var targetEyeOff = EYE_OFFSET - (isSliding ? 0.28 : 0);
    eyeOff += (targetEyeOff - eyeOff) * Math.min(1, 10 * dt);
    if (bossCutsceneT > 0 && bossBot) {
      // Boss entrance: swooping orbit around the descending boss — radius
      // closes in, angle sweeps, FOV punches mid-drop, boss rotates to face
      // you for the landing. Letterboxed; camera pull is clamped against
      // arena geometry so the boss is never hidden behind a pillar.
      var cutP = 1 - Math.max(0, bossCutsceneT) / BOSS_CUTSCENE_LEN;
      var cutEase = cutP * cutP * (3 - 2 * cutP);
      var faceAng = Math.atan2(playerPos.x - bossBot.pos.x, playerPos.z - bossBot.pos.z);
      var cutAng = faceAng + (0.5 - cutEase) * 2.4;
      var cutR = 16 - 7 * cutEase;
      tmpVecB.set(bossBot.pos.x, bossBot.pos.y + 1.7, bossBot.pos.z);
      tmpVecA.set(bossBot.pos.x + Math.sin(cutAng) * cutR, bossBot.pos.y + 3.8 - 2.4 * cutEase, bossBot.pos.z + Math.cos(cutAng) * cutR);
      tmpVecC.subVectors(tmpVecA, tmpVecB);
      var cutLen = tmpVecC.length() || 1;
      tmpVecC.divideScalar(cutLen);
      raycaster.set(tmpVecB, tmpVecC);
      raycaster.far = cutLen;
      var cutHits = raycaster.intersectObjects(colliderMeshes, false);
      var cutDist = cutLen;
      if (cutHits.length) cutDist = Math.max(4.5, cutHits[0].distance - 0.6);
      raycaster.far = Infinity;
      camera.position.copy(tmpVecB).addScaledVector(tmpVecC, cutDist);
      if (camera.position.y < 0.5) camera.position.y = 0.5;
      camera.lookAt(tmpVecB);
      camera.rotateZ(Math.sin(now * 0.005) * 0.035);
      bossBot.group.rotation.y = faceAng + (1 - cutEase) * 1.5;
      var cutFov = settingsFov + Math.sin(cutP * Math.PI) * 10;
      if (Math.abs(camera.fov - cutFov) > 0.05) {
        camera.fov = cutFov;
        camera.updateProjectionMatrix();
      }
      viewModelGroup.visible = false;
    } else if (playerDead) {
      // Death cam: the view collapses to the floor with a roll as the chassis tumbles apart
      var dieT = Math.min(1, deathAnimT * 1.7);
      var dieEase = dieT * dieT * (3 - 2 * dieT);
      var floorEyeY = (playerPos.y - PLAYER_HALF_H) + 0.45;
      var eyeYNow = playerPos.y + eyeOff;
      camera.position.set(playerPos.x, eyeYNow + (floorEyeY - eyeYNow) * dieEase, playerPos.z);
      camera.rotation.y = yaw;
      camera.rotation.x = pitch + dieEase * 0.5;
      camera.rotation.z = -dieEase * 0.85;
    } else if (thirdPerson) {
      tmpVecA.set(playerPos.x, playerPos.y + eyeOff, playerPos.z);
      tmpVecB.set(-Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), -Math.cos(pitch) * Math.cos(yaw));
      tmpVecC.copy(tmpVecA).addScaledVector(tmpVecB, -6.2);
      tmpVecC.y += 1.7;
      tmpVecB.copy(tmpVecC).sub(tmpVecA);
      var camLen = tmpVecB.length() || 1;
      tmpVecB.divideScalar(camLen);
      raycaster.set(tmpVecA, tmpVecB);
      raycaster.far = camLen;
      var camHits = raycaster.intersectObjects(colliderMeshes, false);
      var camDist = camLen;
      if (camHits.length) camDist = Math.max(0.9, camHits[0].distance - 0.5);
      raycaster.far = Infinity;
      camera.position.copy(tmpVecA).addScaledVector(tmpVecB, camDist);
      if (camera.position.y < 0.45) camera.position.y = 0.45;
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
      camera.rotation.z = 0;
      viewModelGroup.visible = false;
    } else {
      var fpRightX = Math.cos(yaw);
      var fpRightZ = -Math.sin(yaw);
      camera.position.set(
        playerPos.x + fpRightX * camBobX,
        playerPos.y + eyeOff + camDipNow + camBobY,
        playerPos.z + fpRightZ * camBobX
      );
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
      camera.rotation.z = rideRoll + camRollAdd;
      viewModelGroup.visible = true;
    }
    playerBodyGroup.visible = thirdPerson || playerDead;
    if (playerBodyGroup.visible) {
      playerBodyGroup.position.copy(playerPos);
      playerBodyGroup.rotation.y = yaw + Math.PI;
    }
    if (shakeTrauma > 0 && shakeEnabled && !reducedMotion) {
      var traumaSq = shakeTrauma * shakeTrauma;
      camera.rotation.y += Math.sin(now * 0.047) * 0.045 * traumaSq;
      camera.rotation.x += Math.sin(now * 0.039 + 1.7) * 0.045 * traumaSq;
      camera.rotation.z += Math.sin(now * 0.053) * 0.03 * traumaSq;
    }
    camera.updateMatrixWorld();

    if (vmRecoil > 0) vmRecoil = Math.max(0, vmRecoil - dt * 0.9);
    updateViewModel(dt, now, grounded, moveX, moveZ, rightX, rightZ);

    updateHookVisual(hooks[0], -1);
    updateHookVisual(hooks[1], 1);

    updateRunMode(dt, now);
    if (gameMode === 'pursuit') updatePursuitMode(dt, now);
    updateTutorial(dt, now);

    // Arena FOV: shared dash/pad/landing pulse layered on the settings FOV.
    // Boss cutscene, death cam and third person own their framing, so skip them.
    if (gameMode === 'arena' && !playerDead && bossCutsceneT <= 0 && !thirdPerson) {
      var arenaFovTarget = settingsFov + viewFovBonus();
      if (Math.abs(camera.fov - arenaFovTarget) > 0.05) {
        camera.fov += (arenaFovTarget - camera.fov) * Math.min(1, 6 * dt);
        camera.updateProjectionMatrix();
      }
    }

    // Update rockets
    for (var ri = rockets.length - 1; ri >= 0; ri--) {
      var rk = rockets[ri];
      rk.life -= dt;
      var nextPos = rocketNextTmp.copy(rk.pos).addScaledVector(rk.vel, dt);
      var hitSomething = false;

      // Check bot hit (radius scales with class size; arena only — bots are hidden elsewhere)
      for (var bi2 = 0; bi2 < bots.length; bi2++) {
        if (gameMode === 'arena' && bots[bi2].alive && bots[bi2].pos.distanceTo(nextPos) < 1.35 * bots[bi2].classScale) {
          hitSomething = true;
          break;
        }
      }
      // Check floor/colliders along the travelled segment (prev -> next samples)
      if (!hitSomething && nextPos.y <= 0.2) hitSomething = true;
      if (!hitSomething) {
        for (var si2 = 0; si2 < SEG_SAMPLES.length && !hitSomething; si2++) {
          tmpMid.lerpVectors(rk.pos, nextPos, SEG_SAMPLES[si2]);
          if (pointInAnyCollider(tmpMid)) hitSomething = true;
        }
      }

      if (hitSomething || rk.life <= 0) {
        explodeRocket(nextPos);
        poolRelease(rocketPool, rk.mesh);
        rockets.splice(ri, 1);
      } else {
        rk.pos.copy(nextPos);
        rk.mesh.position.copy(nextPos);
        rk.smokeTimer -= dt;
        if (rk.smokeTimer <= 0) {
          if (QUALITY_LADDER.indexOf(currentTier) <= 1) spawnExplosion(nextPos, 0xffaa55, 0.45);
          rk.smokeTimer = 0.05;
        }
      }
    }

    // Update enemy bots (robot units)
    for (var bIdx = 0; bIdx < bots.length; bIdx++) {
      if (gameMode === 'run' || gameMode === 'pursuit') continue;
      var bot = bots[bIdx];
      if (!bot.alive) {
        if (bot.hullHolder) bot.hullHolder.visible = false;
        bot.ragdollTimer -= dt;
        // Keep the whole wreck synced to the physics body so parts rest on the floor correctly
        bot.group.position.copy(bot.pos);
        for (var pi2 = 0; pi2 < bot.parts.length; pi2++) {
          var part = bot.parts[pi2];
          part.vel.y += ARENA_GRAVITY * dt;
          part.mesh.position.addScaledVector(part.vel, dt);
          part.mesh.rotation.x += part.ang.x * dt;
          part.mesh.rotation.y += part.ang.y * dt;
          part.mesh.rotation.z += part.ang.z * dt;
          var worldY = bot.pos.y + part.mesh.position.y;
          if (worldY < 0.25) {
            part.mesh.position.y = 0.25 - bot.pos.y;
            part.vel.y = Math.abs(part.vel.y) * 0.4;
            part.vel.x *= 0.8;
            part.vel.z *= 0.8;
          }
        }
        if (bot.ragdollTimer <= 0) {
          if (bot.isBoss) {
            bot.pendingBossRemoval = true;
          } else if (bot.isAdd) {
            bot.pendingAddRemoval = true;
          } else {
            resetBot(bot);
            spawnExplosion(bot.pos, 0x22d3ee, 2);
          }
        }
        continue;
      }

      // Boss entrance cutscene scripts position/rotation; skip AI during it.
      if (bot.isBoss && bossCutsceneT > 0) {
        bot.group.position.copy(bot.pos);
        continue;
      }
      if (bot.flashTimer > 0) {
        bot.flashTimer -= dt;
        if (bot.flashTimer <= 0) bot.armorMat.color.setHex(bot.baseColor);
      }
      if (bot.evadeCooldown > 0) bot.evadeCooldown -= dt;

      var cls = bot.cls;
      var toPlayer = tmpVecC.subVectors(playerPos, bot.pos);
      var flatDist = Math.sqrt(toPlayer.x * toPlayer.x + toPlayer.z * toPlayer.z);
      var dirX = flatDist > 0.01 ? toPlayer.x / flatDist : 0;
      var dirZ = flatDist > 0.01 ? toPlayer.z / flatDist : 1;

      // Boss 2.0: telegraphed radial slam with per-variant phases/adds/enrage.
      // Module 22: signature special state machine never overlaps the slam.
      var bossLocked = false;
      if (bot.isBoss) {
        var bProf = bossProfileFor(bot);
        var bAtk = bProf.attack || BOSS_DEFAULT_PROFILE.attack;
        var bSpecialActive = (bot.bossSpecialState !== 0);
        if (bSpecialActive) {
          bossLocked = true;
          bot.burstLeft = 0;
          updateBossSpecial(dt, bot);
        } else {
          bot.bossSpecialCd -= dt;
          if (tryStartAutoBossSpecial(bot)) {
            bSpecialActive = true;
            bossLocked = true;
            bot.burstLeft = 0;
          }
        }
        if (bSpecialActive) {
          bossLocked = true;
          bot.burstLeft = 0;
        } else if (bot.bossSlamState === 0) {
          bot.bossSlamCd -= dt;
          if (bot.bossSlamCd <= 0 && attacksAllowed() && !playerDead && flatDist < bossScaledRadius(bot, bAtk) * 0.95) {
            startBossSlamTelegraph(bot);
          }
        } else if (bot.bossSlamState === 1) {
          bossLocked = true;
          bot.burstLeft = 0;
          bot.bossSlamTimer -= dt;
          var slamP = 1 - Math.max(0, bot.bossSlamTimer) / Math.max(0.01, bAtk.telegraph || 1.1);
          var slamPulse = 1 + Math.sin(now * 0.02) * 0.06;
          bossSlamRing.position.set(bot.pos.x, Math.max(0.08, bot.pos.y - bot.classScale + 0.12), bot.pos.z);
          bossSlamRing.scale.setScalar((bot.bossSlamRadius || 8) * slamPulse);
          bossSlamRing.material.opacity = 0.35 + 0.4 * slamP;
          if (bot.bossSlamTimer <= 0) executeBossSlam(bot);
        } else if (bot.bossSlamState === 2) {
          bossLocked = true;
          bot.burstLeft = 0;
          bot.bossSlamTimer -= dt;
          if (bot.bossSlamTimer <= 0) {
            bot.bossSlamState = 0;
            bot.bossSlamCd = bAtk.cooldown || 7;
          }
        }
        updateBossGrowth(dt, bot);
        updateBossHUD();
      }

      var playerLOS = botHasLOS(bot, playerPos, now);
      if (playerLOS && bot.lastKnownPlayerPos) {
        bot.lastKnownPlayerPos.copy(playerPos);
        bot.lastSeenAt = simNow;
      }

      if (simNow >= bot.strafeFlipAt) {
        bot.strafeDir = -bot.strafeDir;
        bot.strafeFlipAt = simNow + 1.2 + Math.random() * 1.2;
      }

      // Per-class preferred range movement
      var radial = 0;
      if (flatDist > cls.range + 1.5) {
        radial = 6.8 * cls.speedMul;
      } else if (flatDist < cls.range - 1.5) {
        radial = -3.2 * cls.speedMul;
      }
      var strafeMag = cls.strafe;
      if (playerLOS && !bot.grappleActive && attacksAllowed()) {
        if (bot.className === 'Assault') strafeMag = 3.5;
        else if (bot.className === 'Sniper') strafeMag = 1.2;
        else if (bot.className === 'Juggernaut') strafeMag = 0.8;
      }
      var strafeSpeed = strafeMag * bot.strafeDir;
      var desiredVX = dirX * radial - dirZ * strafeSpeed;
      var desiredVZ = dirZ * radial + dirX * strafeSpeed;

      // Steer onto a ready jump pad when nearby
      var padTarget = null;
      var padBest = 5.5;
      for (var pbi = 0; pbi < jumpPads.length; pbi++) {
        var pad = jumpPads[pbi];
        if (pad.cooldown > 0) continue;
        var pdx = pad.x - bot.pos.x;
        var pdz = pad.z - bot.pos.z;
        var pd = Math.sqrt(pdx * pdx + pdz * pdz);
        if (pd < padBest && pd > 0.01) { padBest = pd; padTarget = pad; }
      }
      if (padTarget) {
        desiredVX = (padTarget.x - bot.pos.x) / padBest * 6.5 * cls.speedMul;
        desiredVZ = (padTarget.z - bot.pos.z) / padBest * 6.5 * cls.speedMul;
      }

      // Seek last known player pos on lost LOS; timed moveGoal (sniper relocation) reuses this
      if (!bot.grappleActive && !playerLOS && bot.lastSeenAt > -100 && (simNow - bot.lastSeenAt) > 1.5 && bot.lastKnownPlayerPos && simNow >= bot.moveGoalUntil) {
        var seekDx = bot.lastKnownPlayerPos.x - bot.pos.x;
        var seekDz = bot.lastKnownPlayerPos.z - bot.pos.z;
        if (seekDx * seekDx + seekDz * seekDz > 4) {
          bot.moveGoal.copy(bot.lastKnownPlayerPos);
          bot.moveGoal.y = 1.5;
          bot.moveGoalUntil = simNow + 0.5;
        }
      }
      if (!bot.grappleActive && simNow < bot.moveGoalUntil) {
        var goalDx = bot.moveGoal.x - bot.pos.x;
        var goalDz = bot.moveGoal.z - bot.pos.z;
        var goalD2 = goalDx * goalDx + goalDz * goalDz;
        if (goalD2 <= 4) {
          bot.moveGoalUntil = -9999;
          // Seek goal reached: stop re-arming until LOS is regained (updates lastSeenAt)
          bot.lastSeenAt = -9999;
        } else {
          var goalD = Math.sqrt(goalD2);
          var goalSpeed = 6.8 * cls.speedMul;
          desiredVX = goalDx / goalD * goalSpeed;
          desiredVZ = goalDz / goalD * goalSpeed;
        }
      }

      if (bossLocked) {
        desiredVX = 0;
        desiredVZ = 0;
      }

      var lerpF = Math.min(1, 5 * dt);
      bot.vel.x += (desiredVX - bot.vel.x) * lerpF;
      bot.vel.z += (desiredVZ - bot.vel.z) * lerpF;

      // Bot-bot separation (pairwise push apart under 1.4m)
      for (var ob = 0; ob < bots.length; ob++) {
        var otherBot = bots[ob];
        if (otherBot === bot || !otherBot.alive) continue;
        var sx = bot.pos.x - otherBot.pos.x;
        var sz = bot.pos.z - otherBot.pos.z;
        var sd2 = sx * sx + sz * sz;
        if (sd2 < 1.96 && sd2 > 0.0001) {
          var sd = Math.sqrt(sd2);
          var pushAmt = (1.4 - sd) * 10 * dt;
          bot.vel.x += (sx / sd) * pushAmt;
          bot.vel.z += (sz / sd) * pushAmt;
        }
      }

      // Grapple: pull toward an anchor for ~1.2s, then release with an upward boost
      if (bot.grappleActive) {
        bot.grappleTime -= dt;
        tmpVecD.subVectors(bot.grappleAnchor, bot.pos);
        var gDist = tmpVecD.length();
        if (gDist > 0.1) {
          tmpVecD.divideScalar(gDist);
          bot.vel.addScaledVector(tmpVecD, 42 * dt);
        }
        if (bot.ropeMesh) {
          bot.ropeMesh.visible = true;
          if (bot.armLTip) bot.armLTip.getWorldPosition(tmpVecD);
          else { tmpVecD.copy(bot.pos); tmpVecD.y += 0.6 * bot.classScale; }
          setBeam(bot.ropeMesh, tmpVecD, bot.grappleAnchor);
        }
        if (bot.grappleTime <= 0 || gDist < 1.3) {
          bot.grappleActive = false;
          if (bot.ropeMesh) bot.ropeMesh.visible = false;
          bot.vel.y = Math.max(bot.vel.y + 5, 9);
          bot.grappleTimer = cls.grappleMin + Math.random() * (cls.grappleMax - cls.grappleMin);
        }
      } else {
        bot.grappleTimer -= dt;
        if (bot.grappleTimer <= 0) {
          var anchor = pickBotGrappleAnchor(bot);
          if (anchor) {
            bot.grappleActive = true;
            bot.grappleTime = 1.2;
            bot.grappleAnchor.copy(anchor);
            if (bot.ropeMesh) bot.ropeMesh.visible = true;
          } else {
            bot.grappleTimer = 2;
          }
        }
      }

      // Module 22: charge special overrides horizontal velocity (sub-stepped
      // AABB resolution below still prevents wall clipping and stops on contact).
      if (bot.isBoss && bot.bossSpecialState === 2 && bot.bossSpecialKind === 'charge' && bot.bossSpecialTimer > 0) {
        var bChargeSp = bot.bossSpecialSpec || bossSpecialConfig(bot);
        var bChargeSpeed = bChargeSp.speed || 30;
        bot.vel.x = bot.bossSpecialDirX * bChargeSpeed;
        bot.vel.z = bot.bossSpecialDirZ * bChargeSpeed;
      }

      bot.vel.y += ARENA_GRAVITY * dt;

      // Random hop
      bot.jumpTimer -= dt;
      if (bot.grounded && bot.jumpTimer <= 0) {
        bot.vel.y = 8.2;
        bot.grounded = false;
        bot.jumpTimer = 2.0 + Math.random() * 2.5;
      }

      // Stuck detection: wants to move, barely moving, grounded -> hop out
      var intended = Math.abs(desiredVX) + Math.abs(desiredVZ);
      var horizSpeed = Math.sqrt(bot.vel.x * bot.vel.x + bot.vel.z * bot.vel.z);
      if (bot.grounded && intended > 1.5 && horizSpeed < 0.5) {
        bot.stuckTimer += dt;
        if (bot.stuckTimer > 0.8) {
          bot.vel.y = 8.2;
          bot.grounded = false;
          bot.stuckTimer = 0;
        }
      } else {
        bot.stuckTimer = 0;
      }

      // Jump pads arm under bots too (standing on a ready pad launches)
      for (var bpp = 0; bpp < jumpPads.length; bpp++) {
        var bpad = jumpPads[bpp];
        var bdx = bot.pos.x - bpad.x;
        var bdz = bot.pos.z - bpad.z;
        var bpadNearY = (typeof bpad.y === 'number') ? Math.abs((bot.pos.y - 1.0) - bpad.y) < 1.3 : (bot.pos.y - 1.0) < 0.9;
        if (bpad.cooldown <= 0 && bdx * bdx + bdz * bdz <= bpad.radius * bpad.radius && bpadNearY) {
          bot.vel.y = (gameMode === 'run' ? bpad.boostY : 19);
          bot.grounded = false;
          bpad.cooldown = 0.35;
        }
      }

      // Sub-step the bot integration (max 0.25 m per pass) so a frame spike
      // cannot tunnel a fast bot through a thin block or prop.
      var botStepDist = Math.sqrt(bot.vel.x * bot.vel.x + bot.vel.y * bot.vel.y + bot.vel.z * bot.vel.z) * dt;
      var botSub = Math.max(1, Math.ceil(botStepDist / 0.25));
      var botSubDt = dt / botSub;
      var botGroundedNow = false;
      for (var bsi = 0; bsi < botSub; bsi++) {
        bot.pos.addScaledVector(bot.vel, botSubDt);
        if (resolveEntityAABB(bot.pos, bot.vel, 0.5, 1.0, 0.5)) botGroundedNow = true;
        clampToArena(bot.pos, bot.vel);
      }
      bot.grounded = botGroundedNow;
      // Island maps: falling into the void destroys the unit (no scrap credit)
      if (currentVariantIslands && bot.alive && bot.pos.y < -8) {
        spawnExplosion(bot.pos, bot.cls.color, 1.6);
        if (bot.isAdd) {
          bot.alive = false;
          bot.ragdollTimer = 0;
          bot.pendingAddRemoval = true;
        } else {
          resetBot(bot);
        }
        continue;
      }
      if (!currentVariantIslands && (Math.abs(bot.pos.x) > ARENA_HALF + 2 || Math.abs(bot.pos.z) > ARENA_HALF + 2)) {
        if (bot.isAdd) {
          bot.alive = false;
          bot.ragdollTimer = 0;
          bot.pendingAddRemoval = true;
          continue;
        }
        bot.pos.copy((bot.isBoss && bot.bossSpawn) ? bot.bossSpawn : BOT_SPAWNS[bot.id % BOT_SPAWNS.length]);
        bot.vel.set(0, 0, 0);
      }
      updateBotAnimation(bot, dt, now, dirX, dirZ, flatDist);
      // Boss specials lock facing (charge dir / laser+fan aim) over the smoothed anim yaw.
      if (bot.isBoss && bot.bossSpecialState !== 0) {
        var bsFaceYaw = null;
        if (bot.bossSpecialKind === 'charge') {
          bsFaceYaw = Math.atan2(bot.bossSpecialDirX, bot.bossSpecialDirZ);
        } else if (bot.bossSpecialKind === 'laser_lance' || bot.bossSpecialKind === 'fan_barrage') {
          var bsFdx = bot.bossSpecialAimX - bot.pos.x;
          var bsFdz = bot.bossSpecialAimZ - bot.pos.z;
          if (bsFdx * bsFdx + bsFdz * bsFdz > 0.0001) bsFaceYaw = Math.atan2(bsFdx, bsFdz);
        }
        if (bsFaceYaw !== null) {
          if (bot.anim) bot.anim.yaw = bsFaceYaw;
          bot.group.rotation.y = bsFaceYaw;
        }
      }
      if (bot.hullHolder) {
        bot.hullHolder.visible = bot.hp < bot.maxHp;
        if (bot.hullHolder.visible) {
          bot.hullHolder.position.set(bot.pos.x, bot.pos.y + 2.3 * bot.classScale, bot.pos.z);
          bot.hullHolder.quaternion.copy(camera.quaternion);
          if (bot.hullFg) {
            bot.hullFg.scale.x = Math.max(0, bot.hp / bot.maxHp) * 1.1;
          }
        }
      }

      // --- Combat by class ---
      if (cls.name === 'Sniper') {
        if (bot.sniperState === 1) {
          bot.sniperTimer -= dt;
          if (bot.teleMesh) {
            bot.teleMesh.visible = true;
            bot.teleMesh.material.opacity = (bot.sniperTimer < 0.2) ? (Math.sin(now * 0.05) > 0 ? 0.95 : 0.35) : 0.75;
            setBeam(bot.teleMesh, botMuzzle(bot), bot.sniperTarget);
            if (sniperTargetRing) {
              sniperTargetRing.visible = true;
              sniperTargetRing.position.copy(bot.sniperTarget);
            }
          }
          if (bot.sniperTimer <= 0) {
            var sniperFiredOk = fireSniperShot(bot);
            bot.sniperState = 0;
            bot.sniperCooldown = sniperFiredOk ? (bot.cls.postShotCd || 2.2) : 1.0;
            if (sniperFiredOk && BOT_GRAPPLE_ANCHORS && BOT_GRAPPLE_ANCHORS.length && bot.moveGoal) {
              var snrBest = null;
              var snrBestD2 = -1;
              for (var snrI = 0; snrI < 4; snrI++) {
                var snrCand = BOT_GRAPPLE_ANCHORS[Math.floor(Math.random() * BOT_GRAPPLE_ANCHORS.length)];
                var snrDx = snrCand.x - bot.pos.x;
                var snrDz = snrCand.z - bot.pos.z;
                var snrD2 = snrDx * snrDx + snrDz * snrDz;
                if (snrD2 > snrBestD2) { snrBestD2 = snrD2; snrBest = snrCand; }
              }
              if (snrBest) {
                bot.moveGoal.copy(snrBest);
                bot.moveGoal.y = 1.5;
                bot.moveGoalUntil = simNow + 5;
              }
            }
            if (bot.teleMesh) bot.teleMesh.visible = false;
            if (sniperTargetRing) sniperTargetRing.visible = false;
          }
        } else {
          bot.sniperCooldown -= dt;
          if (bot.sniperCooldown <= 0 && flatDist < 38 && flatDist > 4 && attacksAllowed() && simNow >= burstSuppressUntil) {
            bot.sniperTarget.copy(playerPos).addScaledVector(velocity, (bot.cls.telegraph || 0.85) * 0.45);
            bot.sniperTarget.y += 0.1;
            if (botHasLOS(bot, bot.sniperTarget, now)) {
              bot.sniperState = 1;
              bot.sniperTimer = (bot.cls.telegraph || 0.85) * ((shotsSinceRespawn < 2) ? 1.235 : 1);
            }
          }
        }
      } else {
        if (cls.name === 'Repairer') {
          bot.healTimer -= dt;
          if (bot.healTimer <= 0) {
            bot.healTimer = 6 + Math.random() * 2;
            tryRepairHeal(bot);
          }
        }
        if (bot.burstPause > 0) {
          bot.burstPause -= dt;
        } else if (bot.burstLeft > 0) {
          bot.burstTimer -= dt;
          if (bot.burstTimer <= 0 && flatDist < 38) {
            if (fireBotBolt(bot, now)) {
              bot.burstLeft -= 1;
              bot.burstTimer = cls.burstInterval;
              if (bot.burstLeft <= 0) {
                bot.burstPause = cls.burstPause * (0.85 + Math.random() * 0.4);
              }
            }
          }
        } else if (flatDist < 36 && attacksAllowed() && simNow >= burstSuppressUntil && !bossLocked) {
          // Only start a burst with line-of-sight to the predicted aim point
          botAimTmp.copy(playerPos).addScaledVector(velocity, flatDist / cls.boltSpeed * (cls.lead || 0.75));
          botAimTmp.y += 0.15;
          if (botHasLOS(bot, botAimTmp, now, true)) {
            bot.burstLeft = cls.burst;
            bot.burstTimer = 0;
          }
        }
      }
    }

    if (bossBot && bossBot.pendingBossRemoval) {
      spawnExplosion(bossBot.pos, 0xff3355, 3);
      removeBossBot();
    }
    for (var rai2 = bots.length - 1; rai2 >= 0; rai2--) {
      if (bots[rai2] && bots[rai2].isAdd && bots[rai2].pendingAddRemoval) {
        removeAddBot(bots[rai2]);
      }
    }

    // Update enemy bolts: swept segment vs player + sampled colliders (no tunneling)
    for (var ebi = enemyBolts.length - 1; ebi >= 0; ebi--) {
      var eb = enemyBolts[ebi];
      eb.life -= dt;
      eb.prevPos.copy(eb.pos);
      eb.pos.addScaledVector(eb.vel, dt);
      eb.mesh.position.copy(eb.pos);
      var boltSegDist = pointSegmentDistance(playerPos, eb.prevPos, eb.pos);

      if (gameMode === 'run' && eb.sentryRef && boltSegDist < 0.95) {
        velocity.x *= 0.55;
        velocity.z *= 0.55;
        velocity.y *= 0.7;
        vignetteAmt = 0.85;
        if (now - eb.sentryRef.lastBoltToastAt > 3000) {
          eb.sentryRef.lastBoltToastAt = now;
          showToast('BOLT HIT — SPEED SCRAMBLED');
        }
        poolRelease(boltPool, eb.mesh);
        releaseBoltRecord(eb);
        enemyBolts.splice(ebi, 1);
        continue;
      }
      if (boltSegDist < 0.95) {
        var ebSrcPos = (eb.sourceBot && eb.sourceBot.alive) ? eb.sourceBot.pos : ((typeof eb.originX === 'number') ? { x: eb.originX, z: eb.originZ } : eb.prevPos);
        damagePlayer(eb.damage || 8, eb.sourceClass || 'UNIT', ebSrcPos);
        poolRelease(boltPool, eb.mesh);
        releaseBoltRecord(eb);
        enemyBolts.splice(ebi, 1);
        continue;
      }
      var boltHitWall = false;
      if (eb.pos.y <= 0.2 || Math.abs(eb.pos.x) > ARENA_HALF + 0.5 || Math.abs(eb.pos.z) > ARENA_HALF + 0.5) {
        boltHitWall = true;
      } else {
        for (var bsi = 0; bsi < SEG_SAMPLES.length && !boltHitWall; bsi++) {
          tmpMid.lerpVectors(eb.prevPos, eb.pos, SEG_SAMPLES[bsi]);
          if (pointInAnyCollider(tmpMid)) boltHitWall = true;
        }
      }
      if (eb.life <= 0 || boltHitWall) {
        poolRelease(boltPool, eb.mesh);
        releaseBoltRecord(eb);
        enemyBolts.splice(ebi, 1);
      }
    }

    // Update visual FX
    for (var fi = fxList.length - 1; fi >= 0; fi--) {
      var fx = fxList[fi];
      fx.life -= dt;
      if (fx.life <= 0) {
        releaseFxEntry(fx);
        fxList.splice(fi, 1);
      } else {
        var t = 1 - fx.life / fx.maxLife;
        if (fx.kind === 'spark') {
          fx.vy -= 15 * dt;
          fx.mesh.position.x += fx.vx * dt;
          fx.mesh.position.y += fx.vy * dt;
          fx.mesh.position.z += fx.vz * dt;
          if (fx.mesh.position.y < 0.06) {
            fx.mesh.position.y = 0.06;
            fx.vy = -fx.vy * 0.35;
            fx.vx *= 0.6;
            fx.vz *= 0.6;
          }
          fx.mesh.material.opacity = 1 - t;
          var sks = 1 - t * 0.75;
          fx.mesh.scale.set(sks, sks, sks);
        } else if (fx.kind === 'ring') {
          fx.mesh.material.opacity = fx.baseOpacity * (1 - t) * (1 - t);
          var rsNow = 0.3 + fx.maxRadius * (1 - (1 - t) * (1 - t));
          fx.mesh.scale.set(rsNow, rsNow, rsNow);
        } else {
          fx.mesh.material.opacity = 0.85 * (1 - t);
          if (fx.expand) {
            var s = 0.4 + fx.maxRadius * t;
            fx.mesh.scale.set(s, s, s);
          }
        }
      }
    }

    hudTick += dt;
    if (hudTick >= crosshairRate) {
      hudTick = 0;
      updateHUD();
      updateCrosshairRange();
      updateMatchHUD();
      drawCompass();
      updateEnemyArrow();
      if (gameMode === 'run') {
        setText(runTimerEl, fmtTime(runTime + runPenalty));
        updateRunArrow();
        updateNextRingMarker();
      }
      if (gameMode === 'pursuit') {
        setText(runTimerEl, fmtTime(practiceMode ? pursuitActivityTime : pursuitTime));
        updateRunArrow();
        updateNextRingMarker();
      }
    }
    minimapTick += dt;
    if (minimapTick >= minimapRate) {
      minimapTick = 0;
      drawMinimap();
    }
    if (scoreboardOpen) {
      scoreboardTick += dt;
      if (scoreboardTick >= 0.18) {
        scoreboardTick = 0;
        updateScoreboard();
      }
    }

    resizePendingRender = false;
    renderedFrameCount += 1;
    var perfRenderT0 = performance.now();
    perfJsMs = perfJsMs * 0.9 + (perfRenderT0 - perfT0) * 0.1;
    renderer.render(scene, camera);
    perfRenderMs = perfRenderMs * 0.9 + (performance.now() - perfRenderT0) * 0.1;
  }

  // Toast / hitmarker / vignette / directional damage decay (extracted so animate stays readable)
  var toastReposAcc = 0;
  function supportTimers(dt) {
    if (toastTimer > 0) {
      // Keep the toast anchored below the top-centre HUD while it is visible:
      // the boss bar / slam hint / match strip can appear or resize mid-toast.
      if (toastEl && toastEl.classList && toastEl.classList.contains('show')) {
        toastReposAcc += dt;
        if (toastReposAcc >= 0.12) { toastReposAcc = 0; positionToast(); }
      } else {
        toastReposAcc = 0;
      }
      toastTimer -= dt;
      if (toastTimer <= 0 && toastEl && toastEl.classList) {
        toastEl.classList.remove('show');
        toastEl.classList.remove('death');
      }
    }
    if (hitmarkerTimer > 0) {
      hitmarkerTimer -= dt;
      if (hitmarkerTimer <= 0 && hitmarkerEl && hitmarkerEl.classList) hitmarkerEl.classList.remove('show');
    }
    if (damageDirTimer > 0) {
      damageDirTimer = Math.max(0, damageDirTimer - dt);
      if (damageDirTimer > 0) {
        if (!reducedMotion && damageDirHasWorld) {
          damageDirDeg = computeDamageBearingDeg(damageDirPosX, damageDirPosZ);
        }
        updateDamageDirectionVisual(damageDirDeg, Math.min(1, damageDirTimer / DAMAGE_DIR_DURATION));
      } else {
        updateDamageDirectionVisual(damageDirDeg, 0);
      }
    }
    if (vignetteAmt > 0) vignetteAmt = Math.max(0, vignetteAmt - dt * 0.55);
    if (damageVignetteEl) {
      var opStr = Math.max(vignetteAmt, playerHealth <= 30 ? 0.28 : 0).toFixed(2);
      if (opStr !== lastVignetteStr) {
        damageVignetteEl.style.opacity = opStr;
        lastVignetteStr = opStr;
      }
    }
  }

  // Debug/verification hook (harmless in prod; used by copy-mode screenshots)
  window.ScraplineDebug = {
    perf: function () {
      var info = renderer.info && renderer.info.render ? renderer.info.render : null;
      return {
        tier: currentTier,
        qualityMode: qualityMode,
        dynScale: dynScale,
        dpr: window.devicePixelRatio || 1,
        toneMapping: renderer.toneMapping,
        toneOn: toneMappingEnabled,
        fogOn: !!scene.fog,
        drawCalls: info ? info.calls : 0,
        triangles: info ? info.triangles : 0,
        frameMs: govEmaMs,
        jsMs: perfJsMs,
        submitMs: perfRenderMs,
        bots: bots.length
      };
    },
    state: function () {
      var dbgDrones = [];
      for (var dbgI = 0; dbgI < spiderDrones.length; dbgI++) {
        var dbgD = spiderDrones[dbgI];
        dbgDrones.push({ pos: dbgD.pos.toArray(), state: dbgD.state, alive: dbgD.alive, active: dbgD.active, hp: dbgD.hp });
      }
      return {
        pos: playerPos.toArray(),
        vel: velocity.toArray(),
        riding: wallriding,
        normal: wallNormalV ? wallNormalV.toArray() : null,
        mode: gameMode,
        arenaId: activeArenaVariantId,
        arenaHalf: ARENA_HALF,
        hp: playerHealth,
        dead: playerDead,
        scrap: playerScrap,
        unitsScrap: unitsScrap,
        multikill: multikillCount,
        weapon: currentWeapon,
        weaponAmmo: weaponAmmo,
        superWeapon: superWeapon,
        superRemain: superWeapon ? Math.max(0, superExpireAt - simNow) : 0,
        bossDrop: bossDrop ? { kind: bossDrop.kind, type: bossDrop.type, ttl: bossDrop.ttl, x: bossDrop.x, y: bossDrop.y, z: bossDrop.z } : null,
        botList: (function () {
          var bl = [];
          for (var bi2 = 0; bi2 < bots.length; bi2++) {
            var bb2 = bots[bi2];
            if (bb2) bl.push({ cls: bb2.className, alive: bb2.alive, boss: !!bb2.isBoss, add: !!bb2.isAdd, pos: bb2.pos.toArray(), hp: bb2.hp });
          }
          return bl;
        })(),
        pursuit: (function () {
          var dbgRoute = pursuitRoute();
          var dbgSectDone = 0;
          for (var dbgSi = 0; dbgSi < dbgRoute.sectors.length; dbgSi++) if (pursuitSectorsDone[dbgSi]) dbgSectDone++;
          var dbgCourse = currentCourse();
          var dbgSectorTimes = [];
          for (var dbgSti = 0; dbgSti < dbgRoute.sectors.length; dbgSti++) dbgSectorTimes.push(typeof pursuitSectorSplits[dbgSti] === 'number' ? pursuitSectorSplits[dbgSti] : null);
          return {
            started: pursuitStarted,
            finished: pursuitFinished,
            time: pursuitTime,
            dronesDown: pursuitDronesDown,
            trigMid: !!(pursuitWaveFired.length > 0 && pursuitWaveFired[0]),
            trigLate: !!(pursuitWaveFired.length > 1 && pursuitWaveFired[1]),
            surgeStacks: pursuitSurgeStacks,
            surgeUntil: pursuitSurgeUntil,
            routeId: dbgRoute.id,
            courseIdx: dbgRoute.courseIdx,
            routeName: dbgRoute.name,
            best: pursuitBest,
            exit: dbgRoute.exit.toArray(),
            spawn: dbgRoute.spawn.toArray(),
            sectorsTotal: dbgRoute.sectors.length,
            sectorsDone: dbgSectDone,
            sectorTimes: dbgSectorTimes,
            sectors: dbgRoute.sectors.map(function (sdSec) { return { label: sdSec.label, x: sdSec.x, z: sdSec.z, r: sdSec.r }; }),
            waveFired: pursuitWaveFired.slice(),
            sectorHudUntil: pursuitSplitHudUntil,
            activeCourseIdx: currentCourseIdx,
            activeRing0: (dbgCourse && dbgCourse.rings && dbgCourse.rings[0]) ? dbgCourse.rings[0].pos.toArray() : null,
            drones: dbgDrones
          };
        })(),
        bossSpecial: (function () {
          var spb = bossBot ? bossSpecialConfig(bossBot) : null;
          return {
            type: spb ? spb.type : '',
            kind: bossBot ? (bossBot.bossSpecialKind || '') : '',
            state: bossBot ? (bossBot.bossSpecialState || 0) : 0,
            timer: bossBot ? (bossBot.bossSpecialTimer || 0) : 0,
            cd: bossBot ? (bossBot.bossSpecialCd || 0) : 0,
            unlocked: bossBot ? bossSpecialUnlocked(bossBot, spb) : false,
            visualsActive: bossSpecialVisualsActiveCount()
          };
        })()
      };
    },
    variantBuildState: function () {
      var warmed = [];
      for (var vbk in arenaWarmedIds) {
        if (Object.prototype.hasOwnProperty.call(arenaWarmedIds, vbk) && arenaWarmedIds[vbk]) warmed.push(vbk);
      }
      return {
        initialBuilt: initialBuiltVariantIds.slice(),
        built: Object.keys(ARENA_VARIANTS),
        builtCount: Object.keys(ARENA_VARIANTS).length,
        warmed: warmed,
        queueRemaining: arenaPrebuildQueue.slice(),
        warmRemaining: arenaWarmQueue.slice(),
        stats: {
          buildsInIdle: arenaIdleStats.buildsInIdle,
          buildsSyncOnDemand: arenaIdleStats.buildsSyncOnDemand,
          warmsInIdle: arenaIdleStats.warmsInIdle,
          lastPumpBlockedReason: arenaIdleStats.lastPumpBlockedReason
        }
      };
    },
    buildAllVariantsNow: function () { return ensureAllArenaVariantsBuilt(); },
    arenaPrebuildPending: function () {
      return { build: arenaPrebuildQueue.length, warm: arenaWarmQueue.length };
    },
    // Debug-only deterministic step: respects the production safety gates
    // unless force === true (headless tests); production timers never force.
    pumpArenaNow: function (force) {
      var stepped = pumpArenaPrebuildTick(force === true);
      if (!force && !arenaIdlePumpScheduled && (arenaPrebuildQueue.length || arenaWarmQueue.length)) scheduleArenaIdlePump(40);
      return stepped;
    },
    warmVariantNow: function (id) {
      if (!ARENA_VARIANTS[id]) return false;
      warmArenaVariantGpu(id);
      return !!arenaWarmedIds[id];
    },
    collisionAudit: function () {
      ensureAllArenaVariantsBuilt();
      var out = {};
      for (var vid in ARENA_VARIANTS) {
        if (!Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, vid)) continue;
        var v = ARENA_VARIANTS[vid];
        var def = ARENA_VARIANT_DEFS[vid];
        if (!v || !def) continue;
        var sx = v.scaleXZ || 1;
        var issues = [];
        var info = { colliders: v.colliders.length, propColliders: 0 };
        for (var ci = 0; ci < v.colliders.length; ci++) if (v.colliders[ci].prop) info.propColliders++;
        function chk(name, x, y, z, hw, hh, hd) {
          for (var i = 0; i < v.colliders.length; i++) {
            var c = v.colliders[i];
            if (c.enabled === false) continue;
            var ox = Math.min(x + hw, c.maxX) - Math.max(x - hw, c.minX);
            var oy = Math.min(y + hh, c.maxY) - Math.max(y - hh, c.minY);
            var oz = Math.min(z + hd, c.maxZ) - Math.max(z - hd, c.minZ);
            if (ox > 0.03 && oy > 0.03 && oz > 0.03) {
              issues.push(name + ' (' + x.toFixed(1) + ',' + y.toFixed(1) + ',' + z.toFixed(1) + ') overlaps collider#' + i + ' ' + (c.prop || 'block') + ' by ' + ox.toFixed(2) + '/' + oy.toFixed(2) + '/' + oz.toFixed(2));
              break;
            }
          }
        }
        chk('playerSpawn', 0, 1.0, v.half - 8, 0.45, 0.9, 0.45);
        var pp2 = def.padPositions || [];
        for (var pi = 0; pi < pp2.length; pi++) chk('pad' + pi, pp2[pi][0] * sx, 0.8, pp2[pi][1] * sx, 0.7, 0.5, 0.7);
        var bs2 = def.botSpawns || [];
        for (var bi2 = 0; bi2 < bs2.length; bi2++) chk('bot' + bi2, bs2[bi2][0] * sx, bs2[bi2][1], bs2[bi2][2] * sx, 0.5, 1.0, 0.5);
        var pk2 = def.pickupPositions || [];
        for (var ki = 0; ki < pk2.length; ki++) chk('pickup' + ki, pk2[ki][0] * sx, pk2[ki][1], pk2[ki][2] * sx, 0.5, 0.5, 0.5);
        out[vid] = { info: info, issues: issues };
      }
      return out;
    },
    bossCandidateCounts: function () {
      ensureAllArenaVariantsBuilt();
      var out = {};
      for (var vid in ARENA_VARIANTS) {
        if (!Object.prototype.hasOwnProperty.call(ARENA_VARIANTS, vid)) continue;
        var v = ARENA_VARIANTS[vid];
        var cols = v.colliders || [];
        var clear = 0, blocked = 0;
        var radii = [v.half - 6, v.half - 11];
        for (var ri = 0; ri < radii.length; ri++) {
          for (var ai = 0; ai < 8; ai++) {
            var ang = ai * Math.PI / 4;
            var x = Math.sin(ang) * radii[ri];
            var z = Math.cos(ang) * radii[ri];
            var ok = true;
            for (var ci = 0; ci < cols.length; ci++) {
              var c = cols[ci];
              if (c.enabled === false) continue;
              if (x > c.minX - 2.2 && x < c.maxX + 2.2 && z > c.minZ - 2.2 && z < c.maxZ + 2.2) { ok = false; break; }
            }
            if (ok) clear++; else blocked++;
          }
        }
        out[vid] = { clear: clear, blocked: blocked };
      }
      return out;
    },
    colliderAt: function (x, y, z) {
      var cols = collidersInXZRange(x - 0.1, x + 0.1, z - 0.1, z + 0.1);
      var hits = [];
      for (var i = 0; i < cols.length; i++) {
        var c = cols[i];
        if (c.enabled === false) continue;
        if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ && y >= c.minY && y <= c.maxY) hits.push({ prop: c.prop || 'block', maxY: c.maxY, minY: c.minY });
      }
      return hits;
    },
    setMode: function (m) { switchMode(m); },
    pursuitRoute: function (id) {
      if (id === undefined || id === null) return activePursuitRouteId;
      var prDbgRoute = findPursuitRouteById(id);
      if (!prDbgRoute) return false;
      setPursuitRoute(prDbgRoute.id, false);
      if (gameMode === 'pursuit') setupPursuit();
      return activePursuitRouteId;
    },
    placeDrone: function (i, x, z, state) {
      var pdDbg = spiderDrones[i];
      if (pdDbg) {
        activateDrone(pdDbg, x, z, state || 'hunt');
        pdDbg.contactCd = 0;
        pdDbg.lungeCd = 0;
      }
    },
    hurtDrone: function (i, dmg) {
      var hdDbg = spiderDrones[i];
      if (hdDbg) damageDrone(hdDbg, (typeof dmg === 'number') ? dmg : 60, new THREE.Vector3(0, 0, -1), 8);
    },
    teleport: function (x, y, z, yawIn, pitchIn) {
      playerPos.set(x, y, z);
      yaw = (typeof yawIn === 'number') ? yawIn : yaw;
      pitch = (typeof pitchIn === 'number') ? pitchIn : pitch;
      velocity.set(0, 0, 0);
      releaseAllHooks();
      if (typeof exitWallride === 'function') exitWallride();
    },
    setVel: function (x, y, z) { velocity.set(x, y, z); },
    bossState: function () {
      if (!bossBot) return null;
      var addCount = 0;
      for (var bsi = 0; bsi < bots.length; bsi++) if (bots[bsi] && bots[bsi].isAdd) addCount++;
      return {
        hp: bossBot.hp,
        maxHp: bossBot.maxHp,
        phase: bossBot.bossPhase,
        slamState: bossBot.bossSlamState,
        slamCd: bossBot.bossSlamCd,
        specialType: (bossSpecialConfig(bossBot) || {}).type || '',
        specialKind: bossBot.bossSpecialKind || '',
        specialState: bossBot.bossSpecialState || 0,
        specialTimer: bossBot.bossSpecialTimer || 0,
        specialCd: bossBot.bossSpecialCd || 0,
        specialUnlocked: bossSpecialUnlocked(bossBot, bossSpecialConfig(bossBot)),
        visualsActive: bossSpecialVisualsActiveCount(),
        growthStacks: bossBot.bossGrowthStacks || 0,
        growthIn: (function () {
          var gg = bossGrowthConfig(bossBot);
          if ((bossBot.bossGrowthStacks || 0) >= Math.max(0, gg.maxStacks || 0)) return 0;
          return Math.max(0, (gg.interval || 12) - (bossBot.bossGrowthTimer || 0));
        })(),
        dmgMul: bossBot.bossDmgMul || 1,
        scale: bossBot.classScale,
        baseScale: (bossBot.cls && bossBot.cls.scale) ? bossBot.cls.scale : 1,
        speedMul: (bossBot.cls && bossBot.cls.speedMul) ? bossBot.cls.speedMul : 1,
        slamRadius: bossBot.bossSlamRadius || 0,
        adds: addCount,
        name: (bossBot.cls && bossBot.cls.visual) ? bossBot.cls.visual.name : '',
        visualKey: (bossBot.cls && bossBot.cls.visual) ? bossBot.cls.visual.key : '',
        color: bossBot.cls ? bossBot.cls.css : '',
        accent: bossBot.cls ? bossBot.cls.cssAccent : '',
        alive: bossBot.alive,
        profile: bossBot.bossProfile ? bossBot.bossProfile.phases : 0,
        pos: bossBot.pos.toArray(),
        playerDist: Math.sqrt(Math.pow(playerPos.x - bossBot.pos.x, 2) + Math.pow(playerPos.z - bossBot.pos.z, 2)),
        hudShown: !!(bossHudEl && bossHudEl.classList && bossHudEl.classList.contains('show')),
        uid: bossBot.group.uuid,
        mat: bossBot.parts[0] && bossBot.parts[0].mesh && bossBot.parts[0].mesh.material ? bossBot.parts[0].mesh.material.type : '',
        addUids: (function () { var au = []; for (var ai = 0; ai < bots.length; ai++) if (bots[ai] && bots[ai].isAdd) au.push(bots[ai].group.uuid); return au; })()
      };
    },
    bossSlamNow: function () {
      if (!bossBot || !bossBot.alive) return false;
      startBossSlamTelegraph(bossBot);
      return true;
    },
    bossSkipCutscene: function () {
      if (!bossBot || bossCutsceneT <= 0) return false;
      finishBossCutscene();
      return true;
    },
    bossSpecialNow: function (type) {
      if (!bossBot || !bossBot.alive || gameMode !== 'arena') return false;
      if (bossCutsceneT > 0) finishBossCutscene();
      var sp = bossSpecialSpecFor(bossBot, typeof type === 'string' && type ? type : null);
      if (!sp) return false;
      if (bossBot.bossSlamState !== 0) {
        bossBot.bossSlamState = 0;
        bossBot.bossSlamTimer = 0;
        bossSlamRing.visible = false;
      }
      startBossSpecial(bossBot, sp.type);
      return bossBot.bossSpecialState;
    },
    bossTryAutoSpecial: function (ignoreCd) {
      if (!bossBot || !bossBot.alive) return false;
      if (ignoreCd) bossBot.bossSpecialCd = 0;
      return tryStartAutoBossSpecial(bossBot);
    },
    bossSpecialDebug: function () {
      var out = {
        hasBoss: !!bossBot, mode: gameMode, paused: paused, dead: playerDead,
        cutscene: bossCutsceneT, acted: playerHasActed,
        sinceSpawn: Math.round((simNow - spawnAtSim) * 100) / 100,
        attacksAllowed: attacksAllowed(),
        visualsActive: bossSpecialVisualsActiveCount()
      };
      if (!bossBot) return out;
      var spDbg = bossSpecialConfig(bossBot);
      var ddx = playerPos.x - bossBot.pos.x;
      var ddz = playerPos.z - bossBot.pos.z;
      var flat = Math.sqrt(ddx * ddx + ddz * ddz);
      var eyeDbg = bossSpecialEye(bossBot, bsVecA);
      out.state = bossBot.bossSpecialState;
      out.slamState = bossBot.bossSlamState;
      out.cd = Math.round((bossBot.bossSpecialCd || 0) * 100) / 100;
      out.unlocked = bossSpecialUnlocked(bossBot, spDbg);
      out.type = spDbg.type;
      out.flatDist = Math.round(flat * 100) / 100;
      out.rangeOk = bossSpecialReadyToCast(bossBot, spDbg, flat);
      out.los = hasLOS(eyeDbg, playerPos);
      return out;
    },
    spawnBossNow: function () {
      if (gameMode !== 'arena') return false;
      if (bossCutsceneT > 0) finishBossCutscene();
      if (!bossBot) spawnBoss();
      if (bossCutsceneT > 0) finishBossCutscene();
      return !!bossBot;
    },
    damageBoss: function (dmg) {
      if (!bossBot) return null;
      damageBot(bossBot, typeof dmg === 'number' ? dmg : 10, new THREE.Vector3(0, 0, -1), 0);
      return bossBot ? bossBot.hp : null;
    },
    killBot: function (i) {
      var kb = bots[typeof i === 'number' ? i : 0];
      if (!kb || !kb.alive) return false;
      damageBot(kb, 99999, new THREE.Vector3(0, 0, -1), 0);
      return true;
    },
    dropNow: function (kind, type, x, z) {
      var k = (kind === 'super') ? 'super' : 'weapon';
      var pool = (k === 'super') ? SUPER_WEAPON_IDS : NORMAL_DROP_IDS;
      var ty = (type && WEAPONS[type]) ? type : pool[0];
      var dx = (typeof x === 'number') ? x : playerPos.x + 6;
      var dz = (typeof z === 'number') ? z : playerPos.z;
      spawnBossDrop(k, ty, dx, findDropSurfaceY(dx, dz, playerPos.y - 1), dz);
      return true;
    },
    collectDrop: function () { collectBossDrop(); return true; },
    expireSuper: function () { if (superWeapon) superExpireAt = simNow - 0.001; return true; },
    bossGrowNow: function () { return bossBot ? applyBossGrowthStep(bossBot) : false; },
    bossSkipGrowth: function (sec) { if (!bossBot || !bossBot.alive) return false; bossBot.bossGrowthTimer += (typeof sec === 'number' ? sec : 60); return true; },
    spikes: function () {
      return {
        radius: SPIKE_TRIGGER_RADIUS,
        tickCd: spikeTickCd,
        count: ARENA_SPIKES.length,
        list: ARENA_SPIKES.map(function (s) { return [s[0], s[1], s[2]]; })
      };
    },
    eggPickups: function () {
      return EGG_PICKUPS.map(function (e) { return [e.type, e.x, e.y, e.z, !!e.collected]; });
    },
    unlockSecret: function (type) { unlockSecretWeapon(type, true); return true; },
    cheat: function (code) { triggerCheatByName(String(code || '')); return matchCheated; },
    streakState: function () {
      return {
        lifeStreak: lifeKillStreak,
        droneActive: !!(watchdogDrone && watchdogDrone.active),
        droneRemain: (watchdogDrone && watchdogDrone.active) ? Math.max(0, watchdogDrone.expireAt - simNow) : 0,
        mortarShells: MORTAR_SHELLS.length,
        aegisRemain: Math.max(0, aegisUntil - simNow),
        overshield: playerOvershield,
        cheated: matchCheated,
        invulnRemain: Math.max(0, cheatInvulnUntil - simNow)
      };
    },
    forceStreakKill: function () { registerStreakKill(); return lifeKillStreak; },
    hurtPlayer: function (dmg) { damagePlayer(typeof dmg === 'number' ? dmg : 20, 'TEST', null); return playerHealth; },
    dashNow: function () { return tryStartDash(); }
  };

  if (modeArenaBtnEl && modeArenaBtnEl.classList) modeArenaBtnEl.classList.add('active');
  if (modeRunBtnEl && modeRunBtnEl.classList) modeRunBtnEl.classList.remove('active');
  updateRunBestHUD();
  refreshPursuitRouteUI();
  initQuality();
  if (difficultySelectEl) difficultySelectEl.value = difficultyPref;
  lockMatchProfile();
  loadSettingsPref();
  applySettingsFromDOM();
  resize();
  selectedArenaVariantId = loadArenaVariantId();
  if (applyArenaVariant(selectedArenaVariantId)) resetGame();
  updateHUD();
  setStatus('Click DEPLOY or canvas to grapple!');
  startArenaIdlePrebuild();
  rafId = requestAnimationFrame(animate);
})();
