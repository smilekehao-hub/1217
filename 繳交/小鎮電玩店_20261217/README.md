---
title: 程式設計與實習（一）：小鎮電玩店（三小時實作）　作業筆記

---


# 程式設計與實習（一）：小鎮電玩店（三小時實作）　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://smilekehao-hub.github.io/1217/
📦 **程式碼壓縮檔下載**：https://smilekehao-hub.github.io/1217/%E7%B9%B3%E4%BA%A4/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97_20261217/%E5%B0%8F%E9%8E%AE%E9%9B%BB%E7%8E%A9%E5%BA%97_20261217_%E7%A8%8B%E5%BC%8F%E7%A2%BC.zip
💻 **GitHub 原始碼**：https://github.com/smilekehao-hub/1217
📝 **HackMD 筆記**：https://hackmd.io/@Eric611021/Syo5A-b-ml
:::

## 詢問AI_1

> 需求卡｜結果：部分成功｜2026/12/17 14:29:21

:::success
```tex!
【角色】你是熟悉 three.js 和p5.js網頁遊戲的程式老師，請用大一同學聽得懂的話說明你做了什麼，另外開一個書店，進入之後，可以有簡單的加減乘除的問答。
【本專案需求書】
1. 用 three.js 做一塊 3D 小鎮街區：有道路、至少 3 棟房子和一些樹，其中一棟是「電玩店」，招牌要看得出是電玩店。
2. 主角可以在小鎮裡走動，走路時手腳會擺動，相機跟在主角後面；主角不能穿過房子，也不能走出小鎮。
3. 主角靠近電玩店門口時，畫面提示可以開門；開門時門要真的轉開，主角再走進去。
4. 進到店裡後，畫面換成 game 資料夾的 p5.js 電動玩具遊戲（角色闖關測驗）。
5. 在遊戲裡答完三位關主的題目、走到遊戲最右邊的「出口」，就回到 three.js 小鎮。
6. 回到小鎮時，主角從電玩店的門跑出來，畫面上顯示闖關完成和得分。
7. 手機上也能玩：要有方向按鈕和開門按鈕。
8. 每段程式都有中文註解，最後放上 GitHub Pages。
【目標】依照本專案需求書，做出一個 3D 小鎮網頁：主角可以走進電玩店玩 p5.js 遊戲，闖關完成後從店裡跑出來
【使用對象】大一同學與老師，用電腦（鍵盤）和手機（觸控）試玩
【內容】40×40 草地、十字道路、多棟顏色不同的房子（方塊加四角錐屋頂，多邊形與圓形屋頂）、8 棵樹；電玩店是深紫色大房子，屋頂招牌用 CanvasTexture 寫「GAME 電玩店」（霓虹粉紅字）；主角用方塊身體、球形頭、圓柱手腳組成，戴紅色帽子；帶著一隻貓，遊戲在 game/index.html，數學題目內容寫在math/index.html
【版面】網頁全螢幕；相機在主角後上方跟隨；提示文字在畫面下方中央；遊戲用全螢幕 iframe 蓋在 3D 畫面上；過關橫幅在畫面上方中央；手機時左下角放 ↑↓←→ 按鈕、右下角放圓形「E」按鈕，提示文字改放畫面上方
【互動】滑鼠按到哪，主角就會走到哪，方向鍵或 WASD 走路和轉彎，碰到房子停住；走到電玩店門口 2 公尺內顯示「按 E 開門」；
按 E：門繞著門邊轉開 → 主角自動走進門裡、畫面變黑 → 顯示 game/index.html（載入後讓遊戲取得鍵盤焦點）；
遊戲走到出口時會送出 postMessage 訊息 { type: "game-cleared", score }：收到後關掉遊戲，主角從門裡往外跑、跳一下舉起雙手，上方跳出「闖關完成！得分 n / 3」，然後門關上、可以繼續走
【限制】three.js 用 lib/three.module.js（在 index.html 用 importmap 設定 "three"），不要用 CDN，也不要載入外部模型、圖片或字型；3D 物件全部用 three.js 內建幾何組合；game 資料夾不要修改；請給我完整的檔案內容並註明檔名，每一段程式都加中文註解
【驗收條件】
1. 當我開啟網頁，應該看到小鎮、電玩店招牌和主角
2. 當我按住 ↑，應該看到主角往前走、手腳擺動，撞到房子會停住
3. 當我走到電玩店門口按 E，應該看到門轉開、主角走進去，接著出現 p5.js 遊戲
4. 當我在遊戲裡答完題、走到出口，應該看到回到小鎮、主角從門裡跑出來，上方顯示得分
5. 當我用 F12 切換成手機模式，應該看到方向按鈕和 E 按鈕可以用

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
**game/index.html**
```html=
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
<title>角色闖關測驗</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<!-- 老師已寫好：載入本機的 p5.js 與你的 sketch.js（不用改這個檔案） -->
<script src="lib/p5.min.js"></script>
<script src="sketch.js"></script>
</body>
</html>
```
:::
:::info
**game/math/index.html**
```html=
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>書店：加減乘除問答</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0; width: 100%; height: 100%;
      background: linear-gradient(135deg, #3e2723, #6d4c41);
      color: #fff8e1;
      font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
      display: flex; align-items: center; justify-content: center;
    }
    .card {
      width: min(92vw, 460px);
      background: rgba(30, 18, 12, 0.9);
      border: 3px solid #d4a373;
      border-radius: 20px;
      padding: 28px;
      text-align: center;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
    }
    h1 { margin: 0 0 8px; color: #ffe082; font-size: 26px; }
    .sub { font-size: 15px; color: #d7ccc8; margin-bottom: 18px; }
    .question { font-size: 40px; font-weight: bold; margin: 16px 0; color: #fff; }
    .options { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 18px; }
    button {
      padding: 14px; font-size: 22px; font-weight: bold;
      border-radius: 12px; border: 2px solid #ffe082;
      background: #8d6e63; color: #fff; cursor: pointer;
    }
    button:hover { background: #a1887f; }
    .msg { min-height: 28px; margin-top: 16px; font-size: 18px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>BOOK 書店數學挑戰</h1>
    <div class="sub" id="progress">第 1 / 3 題</div>
    <div class="question" id="question">出題中...</div>
    <div class="options" id="options"></div>
    <div class="msg" id="msg"></div>
  </div>

  <script>
    // 隨機產生加減乘除題目
    function makeQuestion() {
      const ops = ['+', '-', '×', '÷'];
      const op = ops[Math.floor(Math.random() * ops.length)];
      let a, b, ans;

      if (op === '+') {
        a = Math.floor(Math.random() * 20) + 1;
        b = Math.floor(Math.random() * 20) + 1;
        ans = a + b;
      } else if (op === '-') {
        a = Math.floor(Math.random() * 20) + 10;
        b = Math.floor(Math.random() * a) + 1;
        ans = a - b;
      } else if (op === '×') {
        a = Math.floor(Math.random() * 9) + 2;
        b = Math.floor(Math.random() * 9) + 2;
        ans = a * b;
      } else {
        b = Math.floor(Math.random() * 8) + 2;
        ans = Math.floor(Math.random() * 9) + 1;
        a = b * ans;
      }

      const choices = new Set([ans]);
      while (choices.size < 4) {
        const candidate = ans + (Math.floor(Math.random() * 7) - 3);
        if (candidate >= 0) choices.add(candidate);
      }

      return {
        text: `${a} ${op} ${b} = ?`,
        ans,
        list: Array.from(choices).sort(() => Math.random() - 0.5)
      };
    }

    const total = 3;
    let current = 0;
    let score = 0;
    let locked = false;

    const progressEl = document.getElementById('progress');
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const msgEl = document.getElementById('msg');

    function render() {
      locked = false;
      msgEl.textContent = '';
      progressEl.textContent = `第 ${current + 1} / ${total} 題`;
      const q = makeQuestion();
      questionEl.textContent = q.text;
      optionsEl.innerHTML = '';

      q.list.forEach((val) => {
        const btn = document.createElement('button');
        btn.textContent = val;
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          if (val === q.ans) {
            score++;
            msgEl.textContent = '答對了！';
          } else {
            msgEl.textContent = `答錯了，正確答案是 ${q.ans}`;
          }
          setTimeout(() => {
            current++;
            if (current < total) {
              render();
            } else {
              // 答完 3 題，傳送與電玩店相同的過關訊息回到 3D 小鎮
              window.parent.postMessage({ type: 'game-cleared', score }, '*');
            }
          }, 800);
        };
        optionsEl.appendChild(btn);
      });
    }

    render();
  </script>
</body>
</html>
```
:::
:::info
**index.html**
```html=
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />
  <title>3D 小鎮：電玩店與書店</title>

  <!-- 使用 importmap 指定本地的 three.module.js，不使用 CDN -->
  <script type="importmap">
    {
      "imports": {
        "three": "./lib/three.module.js"
      }
    }
  </script>

  <style>
    /* 全螢幕版面設定，避免手機滑動時選取到文字或出現捲軸 */
    * { box-sizing: border-box; user-select: none; -webkit-user-select: none; }
    html, body {
      margin: 0; padding: 0; width: 100%; height: 100%;
      overflow: hidden; background: #87ceeb;
      font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif;
    }

    /* 3D 畫布容器 */
    #app { width: 100%; height: 100%; display: block; }

    /* 提示文字：電腦版在畫面下方中央 */
    #hint {
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.72); color: #fff;
      padding: 10px 24px; border-radius: 999px;
      font-size: 16px; font-weight: bold; letter-spacing: 1px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      pointer-events: none; opacity: 0; transition: opacity 0.25s;
      z-index: 10; white-space: nowrap;
    }
    #hint.show { opacity: 1; }

    /* 過關橫幅：畫面上方中央 */
    #banner {
      position: fixed; top: 24px; left: 50%;
      transform: translateX(-50%) translateY(-130px);
      background: linear-gradient(135deg, #ff4da6, #ff9800);
      color: #fff; padding: 14px 32px; border-radius: 16px;
      font-size: 22px; font-weight: bold; z-index: 20;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      transition: transform 0.45s cubic-bezier(0.18, 0.89, 0.32, 1.28);
      pointer-events: none; white-space: nowrap;
    }
    #banner.show { transform: translateX(-50%) translateY(0); }

    /* 進店過場黑幕 */
    #fade {
      position: fixed; inset: 0; background: #000;
      opacity: 0; pointer-events: none; transition: opacity 0.55s; z-index: 30;
    }
    #fade.show { opacity: 1; pointer-events: auto; }

    /* 全螢幕遊戲 iframe（蓋在 3D 畫面上） */
    #game-frame {
      position: fixed; inset: 0; width: 100%; height: 100%;
      border: none; display: none; z-index: 40; background: #000;
    }
    #game-frame.show { display: block; }

    /* 手機觸控控制區：電腦版隱藏 */
    #mobile-controls {
      position: fixed; inset: 0; pointer-events: none; display: none; z-index: 15;
    }

    /* 左下角十字方向鍵 ↑↓←→ */
    .dpad {
      position: fixed; left: 20px; bottom: 20px;
      display: grid;
      grid-template-columns: 56px 56px 56px;
      grid-template-rows: 56px 56px 56px;
      gap: 6px; pointer-events: auto;
    }
    .btn {
      background: rgba(255, 255, 255, 0.28); color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.6);
      border-radius: 14px; font-size: 22px; font-weight: bold;
      display: flex; align-items: center; justify-content: center;
      backdrop-filter: blur(4px); touch-action: none;
    }
    .btn:active, .btn.active { background: rgba(255, 255, 255, 0.6); color: #111; }
    #btn-up    { grid-column: 2; grid-row: 1; }
    #btn-left  { grid-column: 1; grid-row: 2; }
    #btn-down  { grid-column: 2; grid-row: 3; }
    #btn-right { grid-column: 3; grid-row: 2; }

    /* 右下角圓形「E」按鈕 */
    #btn-e {
      position: fixed; right: 28px; bottom: 44px;
      width: 78px; height: 78px; border-radius: 50%;
      font-size: 28px; pointer-events: auto;
      background: rgba(255, 77, 166, 0.72);
      border: 3px solid rgba(255, 255, 255, 0.85);
    }

    /* 手機模式或觸控裝置：顯示虛擬按鈕，提示文字改放畫面上方 */
    @media (max-width: 900px), (pointer: coarse) {
      #mobile-controls { display: block; }
      #hint { bottom: auto; top: 18px; font-size: 15px; }
      #banner { top: 68px; font-size: 18px; padding: 10px 22px; }
    }
  </style>
</head>
<body>
  <div id="app"></div>
  <div id="hint">按 E 開門</div>
  <div id="banner">闖關完成！</div>
  <div id="fade"></div>
  <iframe id="game-frame" title="店內遊戲"></iframe>

  <!-- 手機虛擬按鈕 -->
  <div id="mobile-controls">
    <div class="dpad">
      <div class="btn" id="btn-up">↑</div>
      <div class="btn" id="btn-left">←</div>
      <div class="btn" id="btn-down">↓</div>
      <div class="btn" id="btn-right">→</div>
    </div>
    <div class="btn" id="btn-e">E</div>
  </div>

  <script type="module">
    import * as THREE from 'three';

    // ==================== 1. 初始化場景、相機與燈光 ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 34, 78);

    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 120);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById('app').appendChild(renderer.domElement);

    // 環境光 + 太陽光
    scene.add(new THREE.HemisphereLight(0xffffff, 0x446644, 0.85));
    const sun = new THREE.DirectionalLight(0xfff5e4, 1.0);
    sun.position.set(18, 28, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -24;
    sun.shadow.camera.right = 24;
    sun.shadow.camera.top = 24;
    sun.shadow.camera.bottom = -24;
    scene.add(sun);

    // ==================== 2. 地面、十字道路與碰撞陣列 ====================
    const WORLD_HALF = 19.2; // 40x40 草地的可移動邊界
    const colliders = [];    // 儲存房子與樹幹的碰撞範圍

    // 40x40 草地
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: 0x5ca84f, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // 十字道路
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x444850, roughness: 0.9 });
    const roadX = new THREE.Mesh(new THREE.BoxGeometry(40, 0.04, 4.4), roadMat);
    roadX.position.y = 0.02;
    roadX.receiveShadow = true;
    scene.add(roadX);

    const roadZ = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.04, 40), roadMat);
    roadZ.position.y = 0.02;
    roadZ.receiveShadow = true;
    scene.add(roadZ);

    // 道路黃色虛線
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffd54f });
    for (let i = -18; i <= 18; i += 4) {
      if (Math.abs(i) < 3) continue;
      const sx = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 0.18), stripeMat);
      sx.position.set(i, 0.03, 0);
      scene.add(sx);
      const sz = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 1.8), stripeMat);
      sz.position.set(0, 0.03, i);
      scene.add(sz);
    }

    // ==================== 3. 用 CanvasTexture 製作發光招牌 ====================
    function createSignTexture(text, bgColor, textColor, glowColor) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, 512, 160);
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 10;
      ctx.strokeRect(8, 8, 496, 144);

      ctx.font = 'bold 58px "Microsoft JhengHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 18;
      ctx.fillStyle = textColor;
      ctx.fillText(text, 256, 84);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    // ==================== 4. 建造住宅、電玩店與書店 ====================
    const shops = []; // 存放可進入的商店（電玩店、書店）

    // 一般住宅：roofType 可選 'square'（四角錐）、'poly'（多邊形）、'round'（圓形）
    function addHouse(x, z, w, h, d, wallColor, roofColor, roofType) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.7 })
      );
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const segs = roofType === 'round' ? 24 : (roofType === 'poly' ? 6 : 4);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(w, d) * 0.72, h * 0.65, segs),
        new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.6 })
      );
      roof.position.y = h + (h * 0.65) / 2;
      if (roofType === 'square') roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      group.add(roof);

      scene.add(group);
      colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
    }

    addHouse(9.5, -9.5, 5, 3.6, 5, 0xf2c94c, 0xc0392b, 'square'); // 四角錐屋頂
    addHouse(-9.5, 9.5, 5, 3.8, 5, 0x56ccf2, 0x2c3e50, 'poly');   // 多邊形屋頂
    addHouse(9.5, 9.5, 4.8, 3.5, 4.8, 0xeb8c5c, 0x27ae60, 'round'); // 圓形屋頂

    // 建立可開門進入的商店函式
    function createShop({ id, name, x, z, w, h, d, wallColor, roofColor, doorColor, signText, signBg, signColor, signGlow, url }) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.6 })
      );
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.6, 0.5, d + 0.6),
        new THREE.MeshStandardMaterial({ color: roofColor })
      );
      roof.position.y = h + 0.25;
      roof.castShadow = true;
      group.add(roof);

      // 屋頂招牌
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.85, 1.5, 0.25),
        new THREE.MeshBasicMaterial({ map: createSignTexture(signText, signBg, signColor, signGlow) })
      );
      sign.position.set(0, h + 1.35, d / 2 - 0.1);
      group.add(sign);

      // 黑色門洞背景
      const doorW = 1.6, doorH = 2.4;
      const hole = new THREE.Mesh(
        new THREE.PlaneGeometry(doorW, doorH),
        new THREE.MeshBasicMaterial({ color: 0x111111 })
      );
      hole.position.set(0, doorH / 2, d / 2 + 0.02);
      group.add(hole);

      // 門軸 pivot 放在門左邊，旋轉時就會「繞著門邊轉開」
      const doorPivot = new THREE.Group();
      doorPivot.position.set(-doorW / 2, 0, d / 2 + 0.04);

      const doorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(doorW, doorH, 0.12),
        new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.5 })
      );
      doorPanel.position.set(doorW / 2, doorH / 2, 0);
      doorPanel.castShadow = true;
      doorPivot.add(doorPanel);

      const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.7, roughness: 0.3 })
      );
      knob.position.set(doorW - 0.25, doorH * 0.48, 0.1);
      doorPivot.add(knob);

      group.add(doorPivot);
      scene.add(group);

      colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });

      const shop = {
        id, name, url, doorPivot,
        doorWorldPos: new THREE.Vector3(x, 0, z + d / 2 + 0.8),
        insidePos: new THREE.Vector3(x, 0, z + d / 2 - 0.3),
        outPos: new THREE.Vector3(x, 0, z + d / 2 + 2.5),
        openAngle: 0, targetAngle: 0
      };
      shops.push(shop);
      return shop;
    }

    // 電玩店（深紫色大房子 + 霓虹粉紅字招牌）
    const gameShop = createShop({
      id: 'game', name: '電玩店',
      x: -9.5, z: -9.5, w: 6.4, h: 4.8, d: 5.4,
      wallColor: 0x3b1f5c, roofColor: 0x241038, doorColor: 0x8e44ad,
      signText: 'GAME 電玩店', signBg: '#1b0b2e', signColor: '#ff4da6', signGlow: '#ff1493',
      url: './game/index.html'
    });

    // 新增：書店（咖啡木頭色 + 加減乘除數學測驗）
    const bookShop = createShop({
      id: 'math', name: '書店',
      x: 0, z: -13.5, w: 5.8, h: 4.2, d: 4.8,
      wallColor: 0x8b5a2b, roofColor: 0x5c3a21, doorColor: 0xd4a373,
      signText: 'BOOK 書店', signBg: '#2b1d12', signColor: '#ffe082', signGlow: '#ffb300',
      url: './math/index.html'
    });

    // ==================== 5. 種 8 棵樹 ====================
    function addTree(x, z) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x6d4c41 })
      );
      trunk.position.y = 0.9;
      trunk.castShadow = true;
      group.add(trunk);

      const leaves = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.35, 0),
        new THREE.MeshStandardMaterial({ color: 0x2e7d32 })
      );
      leaves.position.y = 2.6;
      leaves.castShadow = true;
      group.add(leaves);

      scene.add(group);
      colliders.push({ minX: x - 0.55, maxX: x + 0.55, minZ: z - 0.55, maxZ: z + 0.55 });
    }

    [[-16, -4], [-15, 5], [-5, 14], [-15, 15], [5, 14], [15, 15], [16, 4], [15, -5]]
      .forEach(([tx, tz]) => addTree(tx, tz));

    // ==================== 6. 主角（方塊身體、球形頭、圓柱手腳、紅帽子） ====================
    const player = new THREE.Group();
    player.position.set(-4, 0, 4);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3498db });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd5b5 });
    const limbMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50 });
    const hatMat  = new THREE.MeshStandardMaterial({ color: 0xe74c3c });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.45), bodyMat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    player.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), skinMat);
    head.position.y = 1.98;
    head.castShadow = true;
    player.add(head);

    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.25, 16), hatMat);
    hatCrown.position.y = 2.24;
    const hatBrim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.45), hatMat);
    hatBrim.position.set(0, 2.13, 0.22);
    player.add(hatCrown, hatBrim);

    // 眼睛（辨認正面）
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat);
    eyeL.position.set(-0.12, 2.0, 0.32);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.12;
    player.add(eyeL, eyeR);

    function makeLimb(x, y, r, h, mat) {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), mat);
      mesh.position.y = -h / 2;
      mesh.castShadow = true;
      pivot.add(mesh);
      return pivot;
    }

    const leftArm  = makeLimb(-0.52, 1.56, 0.12, 0.72, bodyMat);
    const rightArm = makeLimb( 0.52, 1.56, 0.12, 0.72, bodyMat);
    const leftLeg  = makeLimb(-0.20, 0.70, 0.13, 0.70, limbMat);
    const rightLeg = makeLimb( 0.20, 0.70, 0.13, 0.70, limbMat);
    player.add(leftArm, rightArm, leftLeg, rightLeg);
    scene.add(player);

    // ==================== 7. 跟著主角的小貓 ====================
    const cat = new THREE.Group();
    cat.position.set(-5.2, 0, 4.5);
    const catMat = new THREE.MeshStandardMaterial({ color: 0xf5a623 });

    const catBody = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.75), catMat);
    catBody.position.y = 0.32;
    catBody.castShadow = true;
    const catHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), catMat);
    catHead.position.set(0, 0.55, 0.38);
    catHead.castShadow = true;
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 4), catMat);
    earL.position.set(-0.13, 0.76, 0.38);
    const earR = earL.clone();
    earR.position.x = 0.13;
    const catTail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 6), catMat);
    catTail.position.set(0, 0.52, -0.45);
    catTail.rotation.x = -0.6;
    cat.add(catBody, catHead, earL, earR, catTail);
    scene.add(cat);

    // ==================== 8. 操作與狀態管理 ====================
    const keys = { up: false, down: false, left: false, right: false };
    let moveTarget = null;
    let mode = 'roam'; // roam | entering | inGame | exiting | celebrate
    let activeShop = null;
    let nearbyShop = null;
    let stateTimer = 0;
    let walkPhase = 0;

    const hintEl = document.getElementById('hint');
    const bannerEl = document.getElementById('banner');
    const fadeEl = document.getElementById('fade');
    const gameFrame = document.getElementById('game-frame');

    function showHint(text) { hintEl.textContent = text; hintEl.classList.add('show'); }
    function hideHint() { hintEl.classList.remove('show'); }
    function showBanner(text) {
      bannerEl.textContent = text;
      bannerEl.classList.add('show');
      setTimeout(() => bannerEl.classList.remove('show'), 4000);
    }

    // 鍵盤操作
    window.addEventListener('keydown', (e) => {
      if (mode !== 'roam') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w')    { keys.up = true; moveTarget = null; }
      if (k === 'arrowdown' || k === 's')  { keys.down = true; moveTarget = null; }
      if (k === 'arrowleft' || k === 'a')  { keys.left = true; moveTarget = null; }
      if (k === 'arrowright' || k === 'd') { keys.right = true; moveTarget = null; }
      if (k === 'e' && nearbyShop) startEnterShop(nearbyShop);
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w')    keys.up = false;
      if (k === 'arrowdown' || k === 's')  keys.down = false;
      if (k === 'arrowleft' || k === 'a')  keys.left = false;
      if (k === 'arrowright' || k === 'd') keys.right = false;
    });

    // 手機虛擬按鈕操作
    function bindHoldButton(id, keyName) {
      const el = document.getElementById(id);
      const down = (e) => { e.preventDefault(); keys[keyName] = true; moveTarget = null; el.classList.add('active'); };
      const up   = (e) => { e.preventDefault(); keys[keyName] = false; el.classList.remove('active'); };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', up);
    }
    bindHoldButton('btn-up', 'up');
    bindHoldButton('btn-down', 'down');
    bindHoldButton('btn-left', 'left');
    bindHoldButton('btn-right', 'right');

    document.getElementById('btn-e').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (mode === 'roam' && nearbyShop) startEnterShop(nearbyShop);
    });

    // 滑鼠按到哪，主角就走到哪
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    renderer.domElement.addEventListener('pointerdown', (e) => {
      if (mode !== 'roam') return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(ground);
      if (hits.length > 0) {
        moveTarget = hits[0].point.clone();
        moveTarget.y = 0;
      }
    });

    // 碰撞檢查
    function isBlocked(x, z) {
      if (x < -WORLD_HALF || x > WORLD_HALF || z < -WORLD_HALF || z > WORLD_HALF) return true;
      const r = 0.48;
      for (const c of colliders) {
        if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
      }
      return false;
    }

    // 開始進入商店
    function startEnterShop(shop) {
      mode = 'entering';
      activeShop = shop;
      stateTimer = 0;
      moveTarget = null;
      hideHint();
      shop.targetAngle = -Math.PI * 0.62;
    }

    // 顯示全螢幕 iframe 遊戲並把鍵盤焦點交給它
    function openShopIframe(shop) {
      mode = 'inGame';
      gameFrame.src = shop.url;
      gameFrame.classList.add('show');
      gameFrame.onload = () => {
        try { gameFrame.contentWindow.focus(); } catch (_) {}
      };
      fadeEl.classList.remove('show');
    }

    // 接收 iframe 傳回來的過關訊息 { type: "game-cleared", score }
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || data.type !== 'game-cleared') return;

      gameFrame.classList.remove('show');
      gameFrame.src = 'about:blank';
      fadeEl.classList.remove('show');

      if (!activeShop) activeShop = gameShop;
      player.position.copy(activeShop.insidePos);
      player.rotation.y = 0;
      activeShop.openAngle = -Math.PI * 0.62;
      activeShop.targetAngle = -Math.PI * 0.62;

      const score = data.score ?? 0;
      showBanner(`闖關完成！得分 ${score} / 3`);

      mode = 'exiting';
      stateTimer = 0;
    });

    // ==================== 9. 主動畫迴圈 ====================
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      // 門旋轉動畫
      for (const s of shops) {
        s.openAngle += (s.targetAngle - s.openAngle) * Math.min(1, dt * 6);
        s.doorPivot.rotation.y = s.openAngle;
      }

      if (mode === 'roam') {
        let moving = false;
        const speed = 6.2;

        if (keys.left)  player.rotation.y += 2.6 * dt;
        if (keys.right) player.rotation.y -= 2.6 * dt;

        let forward = 0;
        if (keys.up) forward += 1;
        if (keys.down) forward -= 1;

        if (forward !== 0) {
          const dx = Math.sin(player.rotation.y) * forward * speed * dt;
          const dz = Math.cos(player.rotation.y) * forward * speed * dt;
          if (!isBlocked(player.position.x + dx, player.position.z)) player.position.x += dx;
          if (!isBlocked(player.position.x, player.position.z + dz)) player.position.z += dz;
          moving = true;
        } else if (moveTarget) {
          const toX = moveTarget.x - player.position.x;
          const toZ = moveTarget.z - player.position.z;
          const dist = Math.hypot(toX, toZ);
          if (dist < 0.25) {
            moveTarget = null;
          } else {
            player.rotation.y = Math.atan2(toX, toZ);
            const dx = (toX / dist) * speed * dt;
            const dz = (toZ / dist) * speed * dt;
            if (!isBlocked(player.position.x + dx, player.position.z)) player.position.x += dx;
            if (!isBlocked(player.position.x, player.position.z + dz)) player.position.z += dz;
            moving = true;
          }
        }

        // 手腳擺動
        if (moving) {
          walkPhase += dt * 10;
          const swing = Math.sin(walkPhase) * 0.65;
          leftArm.rotation.x = swing;
          rightArm.rotation.x = -swing;
          leftLeg.rotation.x = -swing;
          rightLeg.rotation.x = swing;
        } else {
          leftArm.rotation.x *= 0.85;
          rightArm.rotation.x *= 0.85;
          leftLeg.rotation.x *= 0.85;
          rightLeg.rotation.x *= 0.85;
        }

        // 偵測靠近哪家店門口（2 公尺內）
        nearbyShop = null;
        for (const s of shops) {
          if (player.position.distanceTo(s.doorWorldPos) < 2.2) {
            nearbyShop = s;
            break;
          }
        }
        if (nearbyShop) {
          showHint(nearbyShop.id === 'game' ? '按 E 開門' : '按 E 進入書店');
        } else {
          hideHint();
        }
      } else if (mode === 'entering' && activeShop) {
        stateTimer += dt;
        player.position.lerp(activeShop.insidePos, Math.min(1, dt * 4));
        if (stateTimer > 0.7) fadeEl.classList.add('show');
        if (stateTimer > 1.3) openShopIframe(activeShop);
      } else if (mode === 'exiting' && activeShop) {
        stateTimer += dt;
        player.position.lerp(activeShop.outPos, Math.min(1, dt * 4.5));
        walkPhase += dt * 12;
        leftLeg.rotation.x = Math.sin(walkPhase) * 0.7;
        rightLeg.rotation.x = -Math.sin(walkPhase) * 0.7;
        if (stateTimer > 0.8) { mode = 'celebrate'; stateTimer = 0; }
      } else if (mode === 'celebrate') {
        stateTimer += dt;
        player.position.y = Math.abs(Math.sin(stateTimer * 6)) * 0.8;
        leftArm.rotation.x = -Math.PI * 0.85;
        rightArm.rotation.x = -Math.PI * 0.85;
        if (stateTimer > 1.0 && activeShop) {
          player.position.y = 0;
          leftArm.rotation.x = 0;
          rightArm.rotation.x = 0;
          activeShop.targetAngle = 0;
          mode = 'roam';
        }
      }

      // 貓咪平滑跟隨主角
      const catTargetX = player.position.x - Math.sin(player.rotation.y) * 1.3;
      const catTargetZ = player.position.z - Math.cos(player.rotation.y) * 1.3;
      cat.position.x += (catTargetX - cat.position.x) * Math.min(1, dt * 3.5);
      cat.position.z += (catTargetZ - cat.position.z) * Math.min(1, dt * 3.5);
      cat.lookAt(player.position.x, 0, player.position.z);

      // 相機跟隨主角後上方
      const camOffset = new THREE.Vector3(0, 5.2, -8.5).applyAxisAngle(new THREE.Vector3(0, 1, 0), player.rotation.y);
      camera.position.lerp(player.position.clone().add(camOffset), Math.min(1, dt * 5));
      camera.lookAt(player.position.x, player.position.y + 1.4, player.position.z);

      renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
  </script>
</body>
</html>
```
:::
::::

![貼圖_1]()

---


## 作業檢核清單

> 完成 1 / 8 項（打包時間：2026/12/17 15:26:11）

- [x] 有詢問 AI 的筆記紀錄（1 段）
- [ ] 驗收條件全部通過（0 / 5）
- [ ] 筆記有網頁截圖（0 張）
- [ ] 反思三題都寫了（0 / 3）
- [ ] GitHub Pages 網址打得開，電腦和手機都能玩　*自行勾選*
- [ ] 程式每一段都有中文註解　*自行勾選*
- [ ] 筆記裡有每一次詢問 AI 的提示和截圖　*自行勾選*
- [ ] 繳交資料夾已上傳到學校作業區　*自行勾選*
