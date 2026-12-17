import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// =========================
// 場景基本設定
// =========================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd5ed);
scene.fog = new THREE.Fog(0x9bd5ed, 35, 100);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    200
);

camera.position.set(20, 23, 27);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);
controls.maxPolarAngle = Math.PI / 2.05;
controls.minDistance = 12;
controls.maxDistance = 65;

// =========================
// 光線
// =========================

const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x78916d,
    2
);
scene.add(ambient);

const sunlight = new THREE.DirectionalLight(0xffffff, 3);
sunlight.position.set(-15, 25, 15);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
scene.add(sunlight);

// =========================
// 材質工具
// =========================

function material(color) {
    return new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.85
    });
}

// =========================
// 建立立方體
// =========================

function cube(w, h, d, color, x, y, z) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material(color)
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);
    return mesh;
}

// =========================
// 地面與道路
// =========================

cube(50, 0.5, 50, 0x78b86b, 0, -0.35, 0);

// 十字道路
cube(50, 0.08, 9, 0x454c55, 0, -0.06, 0);
cube(9, 0.08, 50, 0x454c55, 0, -0.05, 0);

// 人行道
cube(50, 0.15, 1.5, 0xd0c9b9, 0, 0.02, 5.3);
cube(50, 0.15, 1.5, 0xd0c9b9, 0, 0.02, -5.3);
cube(1.5, 0.15, 50, 0xd0c9b9, 5.3, 0.02, 0);
cube(1.5, 0.15, 50, 0xd0c9b9, -5.3, 0.02, 0);

// 道路中央虛線
for (let i = -22; i <= 22; i += 4) {
    cube(1.8, 0.04, 0.18, 0xffffff, i, 0.02, 0);
    cube(0.18, 0.04, 1.8, 0xffffff, 0, 0.02, i);
}

// 斑馬線
for (let i = -3; i <= 3; i++) {
    cube(0.65, 0.04, 3.8, 0xffffff, i * 0.9, 0.02, 4);
    cube(3.8, 0.04, 0.65, 0xffffff, 4, 0.02, i * 0.9);
}

// =========================
// 房屋建築
// =========================

function createHouse(x, z, options = {}) {
    const wallColor = options.wall || 0xffd6a0;
    const roofColor = options.roof || 0x9d5144;
    const width = options.width || 6;
    const depth = options.depth || 5;

    // 房屋主體
    cube(width, 3.5, depth, wallColor, x, 1.85, z);

    // 屋頂
    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.85, 2.5, 4),
        material(roofColor)
    );
    roof.position.set(x, 4.85, z);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1, 1, depth / width);
    roof.castShadow = true;
    scene.add(roof);

    // 門
    cube(1.1, 2, 0.12, 0x75442e, x, 1, z + depth / 2 + 0.07);

    // 窗戶
    for (let i of [-1, 1]) {
        cube(1.1, 1.1, 0.12, 0x75c8e9, x + i * 1.7, 2.3, z + depth / 2 + 0.08);
        cube(1.2, 0.12, 0.15, 0xffffff, x + i * 1.7, 2.3, z + depth / 2 + 0.15);
    }
}

// 左上住宅
createHouse(-12, -12, { wall: 0xffd7a0, roof: 0x9c5040 });
// 右上住宅
createHouse(12, -12, { wall: 0xf3b7c4, roof: 0x714b75 });
// 左下住宅
createHouse(-12, 12, { wall: 0xd8e6a4, roof: 0x536e50 });

// =========================
// 電玩店
// =========================

function createGameStore() {
    const x = 12;
    const z = 12;

    cube(7, 4, 5.5, 0x303c66, x, 2.1, z);
    cube(7.5, 0.35, 6, 0x252b48, x, 4.3, z);
    cube(6.3, 1.15, 0.2, 0x15152c, x, 3.55, z + 2.85);

    function makeText(text, color, size, tx, ty, tz) {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = color;
        ctx.font = `bold ${size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 512, 128);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;

        const sprite = new THREE.Mesh(
            new THREE.PlaneGeometry(6, 1.1),
            new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                side: THREE.DoubleSide
            })
        );
        sprite.position.set(tx, ty, tz);
        scene.add(sprite);
    }

    makeText('VIDEO GAME SHOP', '#00ffff', 100, x, 3.55, z + 3);

    cube(5.5, 1.8, 0.12, 0x51bce0, x, 1.7, z + 2.8);
    cube(5.8, 0.15, 0.2, 0xffd64f, x, 2.65, z + 2.9);
    cube(1.1, 2.1, 0.18, 0x303040, x - 2.4, 1.1, z + 2.9);
    cube(0.8, 1, 0.4, 0xf5c342, x - 1, 1.4, z + 2.3);
    cube(0.8, 1, 0.4, 0xf05b65, x + 0.2, 1.4, z + 2.3);
    cube(0.8, 1, 0.4, 0x67d9a5, x + 1.4, 1.4, z + 2.3);
    cube(4, 0.12, 0.15, 0x00eaff, x, 4.65, z + 2.8);
}

createGameStore();

// =========================
// 樹木
// =========================

function createTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2 * scale, 0.3 * scale, 1.5 * scale, 6),
        material(0x79502d)
    );
    trunk.position.set(x, 0.75 * scale, z);
    trunk.castShadow = true;
    scene.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.2 * scale, 1),
        material(0x398d54)
    );
    leaves.position.set(x, 2 * scale, z);
    leaves.castShadow = true;
    scene.add(leaves);

    const top = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.85 * scale, 1),
        material(0x58aa65)
    );
    top.position.set(x, 2.8 * scale, z);
    top.castShadow = true;
    scene.add(top);
}

const treePositions = [
    [-20, -17], [-18, -9],
    [-20, 10], [-19, 18],
    [19, -18], [21, -8],
    [20, 18], [18, 8],
    [-9, -20], [9, -20],
    [-9, 20], [9, 20],
    [-16, 0], [16, 0]
];

treePositions.forEach((p, i) => {
    createTree(p[0], p[1], 0.9 + (i % 3) * 0.15);
});

// =========================
// 路燈
// =========================

function createLamp(x, z) {
    cube(0.15, 2.5, 0.15, 0x333333, x, 1.25, z);
    cube(0.8, 0.15, 0.5, 0xffdf86, x, 2.55, z);

    const light = new THREE.PointLight(0xffe6a0, 0.5, 6);
    light.position.set(x, 2.4, z);
    scene.add(light);
}

createLamp(-5, -7);
createLamp(5, -7);
createLamp(-5, 7);
createLamp(5, 7);

// =========================
// 雲朵
// =========================

function createCloud(x, y, z) {
    const group = new THREE.Group();
    const cloudMat = material(0xffffff);

    for (let i = 0; i < 4; i++) {
        const ball = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 12, 12),
            cloudMat
        );
        ball.position.set(i * 0.8, Math.sin(i) * 0.25, 0);
        group.add(ball);
    }

    group.position.set(x, y, z);
    scene.add(group);
}

createCloud(-12, 15, -15);
createCloud(10, 18, -18);
createCloud(20, 13, 5);

// =========================
// 動畫與視窗自適應
// =========================

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================
// 載入完成與讀取題目
// =========================

renderer.render(scene, camera);

const loadingEl = document.getElementById('loading');
if (loadingEl) {
    loadingEl.style.display = 'none';
}

// 讀取 data/questions.csv
let quizQuestions = [];

async function loadQuestions() {
    try {
        // 若 sketch.js 在 game/ 資料夾內且 data/ 在上一層，請改成 '../data/questions.csv'
        const res = await fetch('./data/questions.csv');
        if (!res.ok) {
            throw new Error(`HTTP 錯誤！狀態碼：${res.status}`);
        }
        const csvText = await res.text();
        
        // 移除 BOM 並依換行切割，濾掉空白行
        const lines = csvText.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
        
        // 跳過第一列標題，從第二列開始解析成題目物件
        quizQuestions = lines.slice(1).map(line => {
            const cols = line.split(',');
            return {
                question: cols[0],
                options: {
                    A: cols[1],
                    B: cols[2],
                    C: cols[3],
                    D: cols[4]
                },
                answer: cols[5]?.trim()
            };
        });

        console.log('成功讀取 CSV 題目：', quizQuestions);
    } catch (err) {
        console.error('讀取題目失敗：', err);
    }
}

loadQuestions();