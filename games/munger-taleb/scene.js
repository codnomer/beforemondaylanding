/* Kaan'ın İki Yılı — 3B sahne (three.js r149).
   Platformun üstünde: kira evi, kırmızı kart borcu kulesi (her dilim 10.000 TL),
   altın birikim sütunları (her para 10.000 TL), Kaan ve arkada Güvenlik Günü ile
   yükselen güneş. Her çeyrek sonunda maaş, 10.000 TL'lik paralar halinde gökten
   düşüp gittiği yere uçar. WebGL yoksa sahne gizlenir, oyun aynen çalışır. */
(function (root) {
  var API = { ok: false, setState: function () {}, flow: function (a, cb) { if (cb) cb(); }, flash: function () {}, finale: function () {}, theme: function () {}, reset: function () {} };
  root.Scene3D = API;
  var box = document.getElementById('stage3d');
  if (!box || !root.THREE) { if (box) box.hidden = true; return; }
  var T = root.THREE, test = document.createElement('canvas');
  if (!(test.getContext('webgl2') || test.getContext('webgl'))) { box.hidden = true; return; }

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputEncoding = T.sRGBEncoding;
  box.appendChild(renderer.domElement);

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(34, 2, 0.1, 100);
  var CAM = new T.Vector3(0, 6.2, 13.5), LOOK = new T.Vector3(0, 1.6, 0);

  // ---- ışık ----
  var hemi = new T.HemisphereLight(0xffe2c4, 0x2a120a, 0.85); scene.add(hemi);
  var key = new T.DirectionalLight(0xffc58a, 1.25);
  key.position.set(5, 9, 6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  var sc = key.shadow.camera; sc.left = -8; sc.right = 8; sc.top = 8; sc.bottom = -8; sc.near = 1; sc.far = 30;
  scene.add(key);
  var pulse = new T.PointLight(0xff4d2e, 0, 14); pulse.position.set(0, 3, 3); scene.add(pulse);

  // ---- arka plan: güneş ve tepeler (sitenin gün doğumu) ----
  function glowTex() {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,224,163,1)'); r.addColorStop(.25, 'rgba(255,190,98,.55)');
    r.addColorStop(.6, 'rgba(255,129,99,.15)'); r.addColorStop(1, 'rgba(255,129,99,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  }
  var sun = new T.Group();
  var sunCore = new T.Mesh(new T.SphereGeometry(1.1, 32, 16), new T.MeshBasicMaterial({ color: 0xffd27f }));
  var sunGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), transparent: true, depthWrite: false }));
  sunGlow.scale.set(9, 9, 1); sun.add(sunGlow); sun.add(sunCore);
  sun.position.set(0, -1.2, -10); scene.add(sun);
  var hills = [[0xe63916, -6, -8.5, 7, .55], [0xff8a3d, 5, -9, 8, .5], [0xff4d2e, 0, -7.2, 9, .45]].map(function (h) {
    var m = new T.Mesh(new T.SphereGeometry(1, 32, 16), new T.MeshStandardMaterial({ color: h[0], roughness: 1, transparent: true, opacity: h[4] }));
    m.scale.set(h[3], 2.2, 3); m.position.set(h[1], -1.1, h[2]); scene.add(m); return m;
  });

  // ---- platform ----
  var groundMat = new T.MeshStandardMaterial({ color: 0x2b1a12, roughness: .9 });
  var ground = new T.Mesh(new T.CylinderGeometry(7, 7.5, .6, 64), groundMat);
  ground.position.y = -.3; ground.receiveShadow = true; scene.add(ground);
  var rimMat = new T.MeshStandardMaterial({ color: 0xff4d2e, emissive: 0xff4d2e, emissiveIntensity: .35, roughness: .6 });
  var rim = new T.Mesh(new T.TorusGeometry(7.02, .05, 8, 96), rimMat); rim.rotation.x = Math.PI / 2; rim.position.y = .01; scene.add(rim);

  function std(c, o) { var m = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .55 }, o || {})); return m; }
  function cast(m) { m.castShadow = true; m.receiveShadow = true; return m; }

  // ---- kira evi ----
  var house = new T.Group(); house.position.set(-4.1, 0, -.8);
  var walls = cast(new T.Mesh(new T.BoxGeometry(2, 1.6, 1.7), std(0xf3e2d3)));
  walls.position.y = .8; house.add(walls);
  var roof = cast(new T.Mesh(new T.ConeGeometry(1.65, 1.1, 4), std(0xe63916)));
  roof.position.y = 2.15; roof.rotation.y = Math.PI / 4; house.add(roof);
  var door = new T.Mesh(new T.BoxGeometry(.45, .8, .05), std(0x5a3425)); door.position.set(0, .4, .86); house.add(door);
  [-.6, .6].forEach(function (x) { var w = new T.Mesh(new T.BoxGeometry(.38, .34, .05), std(0xffd27f, { emissive: 0xffbe62, emissiveIntensity: .5 })); w.position.set(x, 1.05, .86); house.add(w); });
  scene.add(house);

  // ---- Kaan ----
  var kaan = new T.Group(); kaan.position.set(.35, 0, 2.1);
  var body = cast(new T.Mesh(new T.CapsuleGeometry(.34, .75, 6, 16), std(0x2e6f8e)));
  body.position.y = .72; kaan.add(body);
  var head = cast(new T.Mesh(new T.SphereGeometry(.3, 24, 16), std(0xf1c9a5)));
  head.position.y = 1.55; kaan.add(head);
  var hair = new T.Mesh(new T.SphereGeometry(.31, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.2), std(0x2a1a12)); hair.position.y = 1.58; kaan.add(hair);
  var tie = new T.Mesh(new T.BoxGeometry(.09, .4, .04), std(0xff4d2e)); tie.position.set(0, 1.0, .33); kaan.add(tie);
  scene.add(kaan);

  // ---- yığınlar ----
  var DEBT = new T.Vector3(-1.5, 0, .2), SAVE = [new T.Vector3(2.4, 0, .5), new T.Vector3(3.45, 0, .15), new T.Vector3(2.85, 0, -.75)];
  var slabGeo = new T.BoxGeometry(1.35, .15, .86), coinGeo = new T.CylinderGeometry(.42, .42, .13, 32);
  var slabMat = std(0xff4d2e, { roughness: .45, emissive: 0x5a0a00, emissiveIntensity: .25 });
  var coinMat = std(0xffb547, { metalness: .65, roughness: .28, emissive: 0x3a2000, emissiveIntensity: .25 });
  var slabs = [], coins = [], want = { slabs: 14, coins: 0 }, PER = 10000, MAXS = 40, PERCOL = 14;
  function slabPos(i) { return new T.Vector3(DEBT.x + Math.sin(i * 2.1) * .06, .075 + i * .165, DEBT.z + Math.cos(i * 1.7) * .05); }
  function coinPos(i) { var c = Math.min(2, Math.floor(i / PERCOL)), k = i - c * PERCOL, b = SAVE[c]; return new T.Vector3(b.x + Math.sin(i * 2.7) * .04, .065 + k * .14, b.z + Math.cos(i * 1.9) * .04); }
  function addItem(arr, geo, mat, pos, rot) {
    var m = cast(new T.Mesh(geo, mat)); m.position.copy(pos); m.position.y += 3.5; m.rotation.y = rot;
    m.userData = { to: pos, v: 0, out: false }; scene.add(m); arr.push(m);
  }
  function stepStacks(dt) {
    [[slabs, want.slabs, slabGeo, slabMat, slabPos], [coins, want.coins, coinGeo, coinMat, coinPos]].forEach(function (s) {
      var arr = s[0], live = arr.filter(function (m) { return !m.userData.out; });
      if (live.length < s[1] && (stepStacks.cool -= dt) <= 0) { addItem(arr, s[2], s[3], s[4](live.length), (Math.random() - .5) * .5); stepStacks.cool = reduce ? 0 : .045; }
      else if (live.length > s[1] && (stepStacks.cool -= dt) <= 0) { live[live.length - 1].userData.out = true; stepStacks.cool = reduce ? 0 : .045; }
      for (var i = arr.length - 1; i >= 0; i--) {
        var m = arr[i], u = m.userData;
        if (u.out) { m.scale.multiplyScalar(.86); m.position.y += dt * 4; if (m.scale.x < .05) { scene.remove(m); arr.splice(i, 1); } continue; }
        if (m.position.y > u.to.y) { u.v -= 26 * dt; m.position.y = Math.max(u.to.y, m.position.y + u.v * dt); if (m.position.y === u.to.y) u.v = 0; }
        if (reduce) m.position.y = u.to.y;
      }
    });
  }
  stepStacks.cool = 0;

  // ---- uçan paralar ----
  var flyers = [], flyMats = {
    rent: std(0xffb547, { metalness: .6, roughness: .3 }), debt: std(0xffb547, { metalness: .6, roughness: .3 }),
    save: std(0xffb547, { metalness: .6, roughness: .3 }), leak: std(0xff8a3d, { transparent: true, opacity: 1 })
  };
  var TGT = { rent: new T.Vector3(-4.1, 2.4, -.8), debt: null, save: null, leak: null };
  function spawn(kind, delay) {
    var m = cast(new T.Mesh(coinGeo, kind === 'leak' ? flyMats.leak.clone() : flyMats[kind]));
    var start = new T.Vector3((Math.random() - .5) * 3, 8 + Math.random() * 1.5, (Math.random() - .5) * 2);
    var end = kind === 'rent' ? TGT.rent.clone() : kind === 'debt' ? slabPos(Math.min(slabs.length, MAXS)).add(new T.Vector3(0, .3, 0))
      : kind === 'save' ? coinPos(Math.max(0, coins.length)).add(new T.Vector3(0, .4, 0))
      : new T.Vector3((Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 3), 2 + Math.random() * 3, 3 + Math.random() * 2);
    var mid = start.clone().lerp(end, .5); mid.y += 2.5;
    m.position.copy(start); m.visible = false;
    m.userData = { kind: kind, a: start, b: mid, c: end, t: -delay, dur: kind === 'leak' ? 1.5 : 1.05, spin: (Math.random() - .5) * 14 };
    scene.add(m); flyers.push(m);
  }
  var bounce = { house: 0, debt: 0 };
  function stepFlyers(dt) {
    for (var i = flyers.length - 1; i >= 0; i--) {
      var m = flyers[i], u = m.userData; u.t += dt;
      if (u.t < 0) continue; m.visible = true;
      if (u.ballistic) {
        u.vel.y -= 14 * dt; m.position.addScaledVector(u.vel, dt); m.rotation.x += u.spin * dt; m.rotation.z += u.spin * dt * .6;
        if (u.t > 2.6) { scene.remove(m); flyers.splice(i, 1); } continue;
      }
      var p = Math.min(1, u.t / u.dur), q = 1 - p;
      m.position.set(q * q * u.a.x + 2 * q * p * u.b.x + p * p * u.c.x, q * q * u.a.y + 2 * q * p * u.b.y + p * p * u.c.y, q * q * u.a.z + 2 * q * p * u.b.z + p * p * u.c.z);
      m.rotation.x += u.spin * dt; m.rotation.z += u.spin * dt * .5;
      if (u.kind === 'leak') m.material.opacity = 1 - p;
      if (p >= 1) {
        if (u.kind === 'rent') bounce.house = 1; if (u.kind === 'debt') bounce.debt = 1;
        scene.remove(m); flyers.splice(i, 1);
      }
    }
  }

  // ---- etiketler (HTML) ----
  var labels = [];
  function label(cls, obj, offY) { var el = document.createElement('div'); el.className = 'lbl ' + cls; box.appendChild(el); labels.push({ el: el, obj: obj, off: offY }); return el; }
  var debtTop = new T.Object3D(), saveTop = new T.Object3D(); scene.add(debtTop); scene.add(saveTop);
  var lDebt = label('l-debt', debtTop, .5), lSave = label('l-save', saveTop, .5), lHouse = label('l-house', house, 3.0);
  lHouse.textContent = 'Kira';
  var v3 = new T.Vector3();
  function placeLabels(W, H) {
    labels.forEach(function (l) {
      l.obj.getWorldPosition(v3); v3.y += l.off; v3.project(camera);
      l.el.style.transform = 'translate(-50%,-100%) translate(' + ((v3.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - v3.y) / 2 * H).toFixed(1) + 'px)';
    });
  }

  // ---- durum ----
  var sunY = -1.2, sunTo = -1.2, shake = 0, mood = 0, moodTo = 0, fin = null;
  function setState(s) {
    var K = root.Kaan, sav = K.savings(s), days = K.safetyDays(s);
    want.slabs = Math.min(MAXS, Math.ceil(s.card / PER));
    want.coins = Math.min(PERCOL * 3, Math.floor(sav / PER));
    lDebt.innerHTML = 'Kart borcu<b>' + K.num(s.card) + '</b>';
    lSave.innerHTML = 'Birikim<b>' + K.num(sav) + '</b>';
    sunTo = -1.4 + Math.min(days, 365) / 365 * 6.2;
    moodTo = s.card > 100000 && sav < 20000 ? -1 : days >= 90 ? 1 : 0;
  }
  function flow(a, cb) {
    var list = [], n = function (v) { return v > 0 ? Math.max(1, Math.round(v / PER)) : 0; };
    for (var i = 0; i < n(a.rent + a.living); i++) list.push('rent');
    for (i = 0; i < n(a.cardPay + a.extra + a.loan + a.inst + a.side); i++) list.push('debt');
    for (i = 0; i < n(a.saved + a.free); i++) list.push('save');
    for (i = 0; i < n(a.leak); i++) list.push('leak');
    if (reduce) { if (cb) cb(); return; }
    list.sort(function () { return Math.random() - .5; }).forEach(function (k, i) { spawn(k, i * .07); });
    setTimeout(function () { if (cb) cb(); }, list.length * 70 + 1150);
  }
  function flash(kind) { pulse.color.set(kind === 'good' ? 0x4fb489 : 0xff4d2e); pulse.intensity = 6; if (kind !== 'good') shake = .35; }
  function finale(ok) {
    fin = ok ? 'win' : 'lose';
    if (ok) { sunTo = 5; moodTo = 1; for (var i = 0; i < (reduce ? 0 : 46); i++) { var m = cast(new T.Mesh(coinGeo, flyMats.save)); m.position.set(SAVE[0].x + (Math.random() - .5), 1, SAVE[0].z); m.userData = { ballistic: 1, vel: new T.Vector3((Math.random() - .5) * 6, 7 + Math.random() * 6, (Math.random() - .2) * 4), t: -i * .03, spin: (Math.random() - .5) * 16 }; scene.add(m); flyers.push(m); } }
    else { sunTo = -2; moodTo = -1; flash('bad'); slabMat.emissiveIntensity = 1; }
  }
  function reset() { fin = null; slabMat.emissiveIntensity = .25; }
  function theme() {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    groundMat.color.set(light ? 0xf0dfd0 : 0x2b1a12);
    hemi.groundColor.set(light ? 0xe8cbb8 : 0x2a120a);
    hills.forEach(function (h) { h.material.opacity = light ? .32 : .5; });
  }
  theme();

  // ---- döngü ----
  var clock = new T.Clock(), W = 0, H = 0, tt = 0;
  function size() {
    var r = box.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height; renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W < 520 ? 44 : 34;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(box); size();
  var running = true;
  new IntersectionObserver(function (e) { running = e[0].isIntersecting; if (running) { clock.getDelta(); requestAnimationFrame(loop); } }).observe(box);
  function loop() {
    if (!running) return;
    var dt = Math.min(.05, clock.getDelta()); tt += dt;
    stepStacks(dt); stepFlyers(dt);
    sunY += (sunTo - sunY) * Math.min(1, dt * 1.6); sun.position.y = sunY;
    sunGlow.material.opacity = .55 + .45 * Math.min(1, Math.max(0, (sunY + 1.4) / 6));
    key.intensity = .9 + .5 * Math.min(1, Math.max(0, (sunY + 1.4) / 6));
    pulse.intensity *= Math.pow(.04, dt);
    mood += (moodTo - mood) * Math.min(1, dt * 3);
    kaan.position.y = reduce ? 0 : Math.abs(Math.sin(tt * (mood > .5 ? 5 : 2))) * (mood > .5 ? .25 : .04);
    kaan.rotation.x = mood < 0 ? mood * -.28 : 0; head.position.z = mood < 0 ? mood * -.12 : 0;
    kaan.rotation.y = Math.sin(tt * .7) * .25;
    bounce.house *= Math.pow(.02, dt); bounce.debt *= Math.pow(.02, dt);
    house.scale.set(1 + bounce.house * .06, 1 - bounce.house * .05, 1 + bounce.house * .06);
    var nS = slabs.filter(function (m) { return !m.userData.out; }).length, nC = coins.filter(function (m) { return !m.userData.out; }).length;
    debtTop.position.set(DEBT.x, .2 + Math.max(nS, 1) * .165, DEBT.z);
    var col = Math.min(2, Math.floor(Math.max(0, nC - 1) / PERCOL)), k = nC ? (nC - 1) - col * PERCOL + 1 : 1;
    saveTop.position.set(SAVE[col].x, .2 + k * .14, SAVE[col].z);
    var sw = reduce ? 0 : Math.sin(tt * .25) * .9;
    camera.position.set(CAM.x + sw + (Math.random() - .5) * shake, CAM.y + (Math.random() - .5) * shake, CAM.z);
    shake *= Math.pow(.02, dt);
    camera.lookAt(LOOK);
    renderer.render(scene, camera);
    placeLabels(W, H);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  API.ok = true; API.setState = setState; API.flow = flow; API.flash = flash; API.finale = finale; API.theme = theme; API.reset = reset;
})(window);
