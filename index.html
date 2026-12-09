<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#050505">
<title>OnyxPrime — Life OS & Gamification</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;900&family=Vazirmatn:wght@400;700;900&display=swap" rel="stylesheet">
<style>
/* ==========================================================================
   1. DESIGN SYSTEM & VARIABLES
   ========================================================================== */
:root {
  --bg: #050505;
  --surface: rgba(22, 22, 28, 0.6);
  --surface-hover: rgba(38, 38, 48, 0.8);
  --border: rgba(255, 255, 255, 0.08);
  --border-glow: rgba(251, 191, 36, 0.3);
  
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  
  --gold: #fbbf24;
  --gold-glow: rgba(251, 191, 36, 0.4);
  --violet: #8b5cf6;
  --violet-glow: rgba(139, 92, 246, 0.4);
  --cyan: #22d3ee;
  --danger: #ef4444;
  --success: #10b981;
  
  --font-fa: 'Vazirmatn', system-ui, -apple-system, sans-serif;
  --font-en: 'Outfit', system-ui, sans-serif;
  
  --spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --smooth: cubic-bezier(0.4, 0, 0.2, 1);
}

[data-theme="light"] {
  --bg: #f8fafc;
  --surface: rgba(255, 255, 255, 0.7);
  --surface-hover: rgba(255, 255, 255, 0.9);
  --border: rgba(0, 0, 0, 0.08);
  --border-glow: rgba(217, 119, 6, 0.3);
  --text-main: #0f172a;
  --text-muted: #64748b;
  --gold: #d97706;
  --violet: #6d28d9;
  --cyan: #0891b2;
}

* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

body {
  font-family: var(--font-fa);
  background-color: var(--bg);
  color: var(--text-main);
  min-height: 100vh;
  overflow-x: hidden;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.4s var(--smooth), color 0.4s var(--smooth);
}

/* ==========================================================================
   2. BACKGROUND & BOOT SCREEN
   ========================================================================== */
.bg-mesh {
  position: fixed; inset: 0; z-index: -2; overflow: hidden; pointer-events: none;
}
.bg-mesh::before, .bg-mesh::after {
  content: ''; position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.1;
  animation: breathe 15s infinite alternate ease-in-out;
}
.bg-mesh::before { width: 70vw; height: 70vw; background: var(--gold); top: -15%; right: -15%; }
.bg-mesh::after { width: 60vw; height: 60vw; background: var(--violet); bottom: -15%; left: -15%; animation-delay: -7s; }
@keyframes breathe { 0% { transform: scale(1) translate(0, 0); } 100% { transform: scale(1.2) translate(-5%, 5%); } }

#boot-screen {
  position: fixed; inset: 0; background: var(--bg); z-index: 99999;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  transition: opacity 0.8s var(--smooth), visibility 0.8s var(--smooth);
}
#boot-screen.hidden { opacity: 0; visibility: hidden; }
.boot-logo { font-family: var(--font-en); font-size: 42px; font-weight: 900; letter-spacing: 4px; margin-bottom: 20px; }
.boot-logo span { color: var(--gold); text-shadow: 0 0 30px var(--gold-glow); }
.boot-bar-bg { width: 250px; height: 4px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
.boot-bar { height: 100%; width: 0%; background: var(--gold); box-shadow: 0 0 15px var(--gold); animation: load 1.5s var(--smooth) forwards; }
@keyframes load { 0% { width: 0%; } 100% { width: 100%; } }

/* ==========================================================================
   3. APP LAYOUT & NAVIGATION
   ========================================================================== */
.app-container { max-width: 1000px; margin: 0 auto; padding: 0 16px 100px; position: relative; z-index: 10; }

header {
  position: sticky; top: 0; z-index: 100;
  display: flex; justify-content: space-between; align-items: center;
  padding: 20px 16px; margin: 0 -16px 20px;
  background: rgba(var(--bg), 0.7); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid var(--border);
}
.brand h1 { font-family: var(--font-en); font-size: 24px; font-weight: 900; letter-spacing: 1px; }
.brand h1 span { color: var(--gold); text-shadow: 0 0 20px var(--gold-glow); }
.hdr-actions { display: flex; gap: 12px; align-items: center; }
.clock-box { text-align: left; }
.clock-time { font-family: var(--font-en); font-size: 18px; font-weight: 800; }
.clock-date { font-size: 10px; color: var(--gold); font-weight: 700; }
.icon-btn { background: var(--surface); border: 1px solid var(--border); color: var(--text-main); width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; cursor: pointer; transition: 0.2s; font-size: 18px; }
.icon-btn:hover { background: var(--surface-hover); transform: scale(1.05); }

.tabs-wrapper { position: relative; margin-bottom: 24px; overflow: hidden; }
.tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 5px; scrollbar-width: none; scroll-behavior: smooth; }
.tabs::-webkit-scrollbar { display: none; }
.tab-btn {
  flex: 0 0 auto; padding: 10px 20px; font-size: 13px; font-weight: 700;
  background: var(--surface); color: var(--text-muted); border: 1px solid var(--border);
  border-radius: 12px; transition: all 0.3s var(--spring); cursor: pointer; font-family: var(--font-fa);
}
.tab-btn.active { background: var(--gold); color: #000; border-color: var(--gold); box-shadow: 0 4px 15px var(--gold-glow); transform: translateY(-2px); }

/* ==========================================================================
   4. VIEWS & GRIDS
   ========================================================================== */
.view { display: none; animation: fadeSlide 0.4s var(--smooth); }
.view.active { display: block; }
@keyframes fadeSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.bento-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.bento-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 600px) { .bento-grid, .bento-grid-3 { grid-template-columns: 1fr; } }

.card {
  background: var(--surface); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  border: 1px solid var(--border); border-radius: 24px; padding: 24px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05);
  position: relative; overflow: hidden; will-change: transform;
  transition: transform 0.15s var(--smooth), border-color 0.3s, box-shadow 0.3s;
  transform-style: preserve-3d;
}
.card.col-span-2 { grid-column: span 2; }
@media (max-width: 600px) { .card.col-span-2 { grid-column: span 1; } }
.card:hover { border-color: var(--border-glow); box-shadow: 0 15px 40px rgba(0,0,0,0.3), 0 0 30px rgba(251,191,36,0.05); }
.card::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(800px circle at var(--x, 0) var(--y, 0), rgba(251, 191, 36, 0.08), transparent 40%);
  opacity: 0; transition: opacity 0.3s; z-index: 1;
}
.card:hover::before { opacity: 1; }
.card-content { position: relative; z-index: 2; transform: translateZ(30px); }
.card-title { font-size: 14px; font-weight: 800; color: var(--text-muted); margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between; text-transform: uppercase; letter-spacing: 1px; }

/* ==========================================================================
   5. COMPONENTS (Inputs, Buttons, Lists)
   ========================================================================== */
.input-group { display: flex; gap: 8px; margin-bottom: 16px; }
input[type="text"], input[type="date"], textarea, select {
  width: 100%; background: rgba(0,0,0,0.3); border: 1px solid var(--border);
  color: var(--text-main); padding: 12px 16px; border-radius: 12px;
  font-family: var(--font-fa); font-size: 14px; transition: 0.3s;
}
input:focus, textarea:focus, select:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 15px var(--gold-glow); }
.btn {
  padding: 12px 20px; border-radius: 12px; border: none; font-weight: 800; font-size: 14px;
  cursor: pointer; transition: 0.2s var(--spring); font-family: var(--font-fa);
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.btn-gold { background: var(--gold); color: #000; box-shadow: 0 4px 15px var(--gold-glow); }
.btn-gold:hover { transform: translateY(-2px); box-shadow: 0 6px 20px var(--gold-glow); }
.btn-outline { background: transparent; border: 1px solid var(--border); color: var(--text-main); }
.btn-outline:hover { background: var(--surface-hover); }

.list-item { display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border); border-radius: 14px; margin-bottom: 10px; transition: 0.3s; }
.list-item:hover { background: rgba(255,255,255,0.05); transform: translateX(-4px); }
.checkbox { width: 24px; height: 24px; border: 2px solid var(--text-muted); border-radius: 8px; cursor: pointer; display: grid; place-items: center; flex-shrink: 0; transition: 0.3s var(--spring); }
.checkbox svg { width: 14px; height: 14px; stroke: #000; stroke-width: 3; fill: none; opacity: 0; transform: scale(0.5); transition: 0.3s; }
.checkbox.done { background: var(--gold); border-color: var(--gold); }
.checkbox.done svg { opacity: 1; transform: scale(1); }
.item-content { flex: 1; }
.item-title { font-size: 15px; font-weight: 700; transition: 0.3s; }
.item-title.done { text-decoration: line-through; color: var(--text-muted); }
.del-btn { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 4px; transition: 0.2s; }
.del-btn:hover { color: var(--danger); transform: scale(1.2); }

/* ==========================================================================
   6. GAMIFICATION (XP, Levels, Badges)
   ========================================================================== */
.xp-bar-container { width: 100%; height: 12px; background: rgba(0,0,0,0.5); border-radius: 6px; overflow: hidden; margin: 10px 0; position: relative; }
.xp-bar-fill { height: 100%; background: linear-gradient(90deg, var(--gold), #f59e0b); width: 0%; transition: width 0.5s var(--smooth); box-shadow: 0 0 10px var(--gold-glow); }
.badge-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 15px; }
.badge { width: 100%; aspect-ratio: 1; border-radius: 50%; background: rgba(255,255,255,0.05); border: 2px dashed var(--border); display: grid; place-items: center; font-size: 24px; filter: grayscale(1); opacity: 0.4; transition: 0.3s; }
.badge.unlocked { filter: grayscale(0); opacity: 1; border: 2px solid var(--gold); box-shadow: 0 0 15px var(--gold-glow); background: rgba(251, 191, 36, 0.1); }

/* ==========================================================================
   7. FOCUS TIMER & ANALYTICS
   ========================================================================== */
.timer-box { text-align: center; padding: 20px 0; }
.timer-svg { transform: rotate(-90deg); width: 200px; height: 200px; }
.timer-ring { stroke: var(--gold); fill: none; stroke-width: 6; stroke-linecap: round; stroke-dasharray: 565; stroke-dashoffset: 0; transition: stroke-dashoffset 1s linear; filter: drop-shadow(0 0 12px var(--gold-glow)); }
.timer-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-family: var(--font-en); font-size: 48px; font-weight: 900; font-variant-numeric: tabular-nums; }

.chart-container { display: flex; align-items: flex-end; gap: 8px; height: 150px; padding-top: 20px; border-bottom: 2px solid var(--border); }
.chart-bar { flex: 1; background: var(--surface-hover); border-radius: 8px 8px 0 0; transition: height 0.5s var(--smooth); position: relative; }
.chart-bar:hover { background: var(--gold); }
.chart-label { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); font-size: 10px; color: var(--text-muted); }

/* Toast */
.toast { position: fixed; bottom: 30px; left: 50%; transform: translate(-50%, 100px); background: var(--gold); color: #000; padding: 12px 24px; border-radius: 12px; font-weight: 800; font-size: 14px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); z-index: 9999; transition: 0.4s var(--spring); opacity: 0; pointer-events: none; }
.toast.show { transform: translate(-50%, 0); opacity: 1; }
</style>
</head>
<body>

<div class="bg-mesh"></div>

<div id="boot-screen">
  <div class="boot-logo">ONYX<span>PRIME</span></div>
  <div class="boot-bar-bg"><div class="boot-bar"></div></div>
</div>

<div class="app-container">
  <header>
    <div class="brand"><h1><span>Onyx</span>Prime</h1></div>
    <div class="hdr-actions">
      <div class="clock-box">
        <div class="clock-time" id="clock-time">00:00</div>
        <div class="clock-date" id="clock-date">—</div>
      </div>
      <button class="icon-btn" id="theme-toggle" aria-label="تغییر تم">🌙</button>
    </div>
  </header>

  <div class="tabs-wrapper">
    <nav class="tabs" id="tabs">
      <button class="tab-btn active" data-view="dashboard">داشبورد</button>
      <button class="tab-btn" data-view="tasks">مأموریت‌ها</button>
      <button class="tab-btn" data-view="habits">عادت‌ها</button>
      <button class="tab-btn" data-view="focus">تمرکز</button>
      <button class="tab-btn" data-view="analytics">آمار و تحلیل</button>
      <button class="tab-btn" data-view="profile">پروفایل و نشان‌ها</button>
      <button class="tab-btn" data-view="settings">تنظیمات</button>
    </nav>
  </div>

  <!-- 1. DASHBOARD VIEW -->
  <section class="view active" id="v-dashboard">
    <div class="bento-grid">
      <div class="card col-span-2 tilt">
        <div class="card-content" style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
          <div>
            <div class="card-title">سیستم آماده است</div>
            <h2 style="font-size:24px; font-weight:900;" id="dash-greeting">سلام رفیق.</h2>
            <p style="color:var(--text-muted); font-size:13px;">امروز چه چیزی رو قراره فتح کنی؟</p>
          </div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-en); font-size:12px; color:var(--gold); font-weight:800;">LEVEL <span id="user-level">1</span></div>
            <div style="font-family:var(--font-en); font-size:36px; font-weight:900; color:var(--gold);" id="user-xp">0 XP</div>
          </div>
        </div>
      </div>
      
      <div class="card tilt">
        <div class="card-content">
          <div class="card-title">✅ مأموریت‌های امروز</div>
          <div style="font-family:var(--font-en); font-size:36px; font-weight:900; color:var(--gold);" id="dash-tasks-count">0</div>
          <div id="dash-task-list" style="margin-top:15px;"></div>
        </div>
      </div>

      <div class="card tilt">
        <div class="card-content">
          <div class="card-title">🔥 عادت‌ها</div>
          <div style="font-family:var(--font-en); font-size:36px; font-weight:900; color:var(--violet);" id="dash-habits-count">0</div>
          <div id="dash-habit-list" style="margin-top:15px;"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. TASKS VIEW -->
  <section class="view" id="v-tasks">
    <div class="card tilt">
      <div class="card-content">
        <div class="card-title">مدیریت مأموریت‌ها <span style="font-size:11px; color:var(--gold);">+۱۰ XP برای هر تسک</span></div>
        <div class="input-group" style="flex-wrap:wrap;">
          <input type="text" id="task-input" placeholder="مأموریت جدید..." style="flex:1; min-width:200px;">
          <select id="task-priority" style="width:120px;">
            <option value="high">🔴 اولویت بالا</option>
            <option value="med" selected>🟡 متوسط</option>
            <option value="low">🟢 پایین</option>
          </select>
          <button class="btn btn-gold" id="task-add">افزودن</button>
        </div>
        <div id="task-list"></div>
      </div>
    </div>
  </section>

  <!-- 3. HABITS VIEW -->
  <section class="view" id="v-habits">
    <div class="card tilt">
      <div class="card-content">
        <div class="card-title">پروتکل‌های روزانه <span style="font-size:11px; color:var(--gold);">+۱۵ XP برای هر عادت</span></div>
        <div class="input-group">
          <input type="text" id="habit-input" placeholder="عادت جدید..." autocomplete="off">
          <button class="btn btn-gold" id="habit-add">افزودن</button>
        </div>
        <div id="habit-list"></div>
      </div>
    </div>
  </section>

  <!-- 4. FOCUS VIEW -->
  <section class="view" id="v-focus">
    <div class="card tilt">
      <div class="card-content timer-box">
        <div class="card-title" style="justify-content:center;">تمرکز عمیق (پومودورو)</div>
        <div style="position:relative; width:200px; height:200px; margin:20px auto;">
          <svg class="timer-svg"><circle class="ring-bg" cx="100" cy="100" r="90" stroke="rgba(255,255,255,0.05)" stroke-width="6" fill="none"></circle><circle class="timer-ring" id="timer-ring" cx="100" cy="100" r="90"></circle></svg>
          <div class="timer-text" id="focus-clock">25:00</div>
        </div>
        <div style="display:flex; gap:12px;">
          <button class="btn btn-gold" id="focus-toggle" style="flex:1;">شروع (+۲۵ XP)</button>
          <button class="btn btn-outline" id="focus-reset" style="flex:1;">ریست</button>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. ANALYTICS VIEW -->
  <section class="view" id="v-analytics">
    <div class="card tilt">
      <div class="card-content">
        <div class="card-title">آمار عملکرد شما (۷ روز اخیر)</div>
        <div class="chart-container" id="chart-container">
          <!-- Bars injected via JS -->
        </div>
        <div style="margin-top:40px; display:flex; justify-content:space-between;">
          <div>
            <div style="font-size:12px; color:var(--text-muted);">نرخ تکمیل تسک‌ها</div>
            <div style="font-family:var(--font-en); font-size:24px; font-weight:900; color:var(--cyan);" id="stat-task-rate">0%</div>
          </div>
          <div>
            <div style="font-size:12px; color:var(--text-muted);">مجموع جلسات تمرکز</div>
            <div style="font-family:var(--font-en); font-size:24px; font-weight:900; color:var(--violet);" id="stat-focus-total">0</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. PROFILE VIEW -->
  <section class="view" id="v-profile">
    <div class="card tilt">
      <div class="card-content">
        <div class="card-title">پروفایل کاربری</div>
        <div style="text-align:center; margin-bottom:20px;">
          <div style="width:80px; height:80px; border-radius:50%; background:linear-gradient(135deg, var(--gold), var(--violet)); margin:0 auto 10px; display:grid; place-items:center; font-size:36px;">👑</div>
          <h2 style="font-size:20px; font-weight:900;">فرمانده</h2>
          <div style="color:var(--gold); font-family:var(--font-en); font-weight:800;">Level <span id="profile-level">1</span></div>
          <div class="xp-bar-container"><div class="xp-bar-fill" id="profile-xp-bar"></div></div>
          <div style="font-size:11px; color:var(--text-muted);"><span id="profile-xp-current">0</span> / <span id="profile-xp-next">100</span> XP</div>
        </div>
        
        <div class="card-title" style="margin-top:30px;">نشان‌های افتخار</div>
        <div class="badge-grid">
          <div class="badge" id="badge-first-task" title="اولین مأموریت">🎯</div>
          <div class="badge" id="badge-streak-3" title="۳ روز استریک عادت">🔥</div>
          <div class="badge" id="badge-focus-1" title="اولین تمرکز کامل">⏱</div>
          <div class="badge" id="badge-level-5" title="رسیدن به لول ۵">⭐</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. SETTINGS VIEW -->
  <section class="view" id="v-settings">
    <div class="card tilt">
      <div class="card-content">
        <div class="card-title">تنظیمات و داده‌ها</div>
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:20px;">
          <button class="btn btn-outline" id="export-data">📤 دانلود پشتیبان (JSON)</button>
          <label class="btn btn-outline" style="cursor:pointer;">📥 بازیابی از فایل<input type="file" id="import-data" accept=".json" style="display:none;"></label>
          <button class="btn btn-outline" id="reset-data" style="color:var(--danger); border-color:var(--danger);">⚠️ پاک کردن کل داده‌ها</button>
        </div>
      </div>
    </div>
  </section>
</div>

<div class="toast" id="toast">پیام</div>

<script>
(function(){
'use strict';

// ==========================================================================
// 1. STATE & STORAGE (The Core Engine)
// ==========================================================================
const STORAGE_KEY = 'onyx_prime_v8';
const DEFAULT_STATE = {
  tasks: [],
  habits: [],
  stats: { xp: 0, level: 1, focusSessions: 0 },
  history: {}, // For analytics { '2024-05-10': { tasksDone: 2, focusMins: 50 } }
  badges: { firstTask: false, streak3: false, focus1: false, level5: false },
  settings: { theme: 'dark' },
  timer: { end: null, duration: 1500 }
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state = Object.assign(state, JSON.parse(saved));
  } catch (e) { console.warn('Load failed', e); }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } 
  catch (e) { showToast('خطا در ذخیره‌سازی'); }
}

function generateId() { return Math.random().toString(36).substr(2, 9); }
function getTodayKey() { return new Date().toISOString().split('T')[0]; }
function escapeHTML(str) { return String(str).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

// ==========================================================================
// 2. AUDIO ENGINE (Web Audio API for UI sounds)
// ==========================================================================
let audioCtx;
function playSound(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    
    if (type === 'click') {
      osc.type = 'sine'; osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      osc.start(); osc.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'levelup') {
      osc.type = 'triangle'; 
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.setValueAtTime(554, audioCtx.currentTime + 0.1);
      osc.frequency.setValueAtTime(659, audioCtx.currentTime + 0.2);
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      osc.start(); osc.stop(audioCtx.currentTime + 0.5);
    }
  } catch(e){}
}

// ==========================================================================
// 3. GAMIFICATION ENGINE (XP, Levels, Badges)
// ==========================================================================
function addXP(amount) {
  state.stats.xp += amount;
  const xpForNextLevel = state.stats.level * 100;
  
  if (state.stats.xp >= xpForNextLevel) {
    state.stats.level++;
    state.stats.xp -= xpForNextLevel;
    playSound('levelup');
    showToast(`🎉 تبریک! شما به Level ${state.stats.level} رسیدید!`);
    checkBadges();
  }
  saveState();
  updateProfileUI();
}

function checkBadges() {
  if (state.tasks.some(t => t.done) && !state.badges.firstTask) {
    state.badges.firstTask = true;
  }
  if (state.stats.focusSessions >= 1 && !state.badges.focus1) {
    state.badges.focus1 = true;
  }
  if (state.stats.level >= 5 && !state.badges.level5) {
    state.badges.level5 = true;
  }
  saveState();
}

function updateProfileUI() {
  const level = state.stats.level;
  const xp = state.stats.xp;
  const nextXp = level * 100;
  const pct = Math.min(100, (xp / nextXp) * 100);
  
  document.getElementById('user-level').textContent = level;
  document.getElementById('user-xp').textContent = xp + ' XP';
  
  document.getElementById('profile-level').textContent = level;
  document.getElementById('profile-xp-current').textContent = xp;
  document.getElementById('profile-xp-next').textContent = nextXp;
  document.getElementById('profile-xp-bar').style.width = pct + '%';
  
  if (state.badges.firstTask) document.getElementById('badge-first-task').classList.add('unlocked');
  if (state.badges.focus1) document.getElementById('badge-focus-1').classList.add('unlocked');
  if (state.badges.level5) document.getElementById('badge-level-5').classList.add('unlocked');
}

// ==========================================================================
// 4. TASKS MODULE
// ==========================================================================
function initTasks() {
  const input = document.getElementById('task-input');
  const priority = document.getElementById('task-priority');
  const btn = document.getElementById('task-add');
  
  const addTask = () => {
    const text = input.value.trim();
    if (!text) return;
    state.tasks.unshift({ id: generateId(), title: text, done: false, priority: priority.value, date: getTodayKey() });
    input.value = '';
    saveState();
    renderTasks();
    renderDashboard();
    playSound('click');
  };
  
  btn.onclick = addTask;
  input.onkeypress = (e) => { if (e.key === 'Enter') addTask(); };
  
  document.getElementById('task-list').onclick = (e) => {
    const item = e.target.closest('.list-item');
    if (!item) return;
    const id = item.dataset.id;
    
    if (e.target.closest('.checkbox')) {
      const task = state.tasks.find(t => t.id === id);
      if (task) { 
        task.done = !task.done; 
        if (task.done) {
          addXP(10); // Reward for completing
          if (!state.history[getTodayKey()]) state.history[getTodayKey()] = { tasksDone: 0, focusMins: 0 };
          state.history[getTodayKey()].tasksDone++;
        }
        saveState(); renderTasks(); renderDashboard(); renderAnalytics(); 
        playSound('click');
      }
    }
    
    if (e.target.closest('.del-btn')) {
      state.tasks = state.tasks.filter(t => t.id !== id);
      saveState(); renderTasks(); renderDashboard(); renderAnalytics();
    }
  };
}

function renderTasks() {
  const list = document.getElementById('task-list');
  if (!state.tasks.length) {
    list.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:20px;">مأموریتی وجود ندارد.</div>';
    return;
  }
  list.innerHTML = state.tasks.map(t => `
    <div class="list-item" data-id="${t.id}">
      <div class="checkbox ${t.done ? 'done' : ''}"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
      <div class="item-content">
        <div class="item-title ${t.done ? 'done' : ''}">${escapeHTML(t.title)}</div>
        <div style="font-size:10px; color:${t.priority==='high'?'var(--danger)':t.priority==='med'?'var(--gold)':'var(--success)'}">${t.priority.toUpperCase()}</div>
      </div>
      <button class="del-btn">✕</button>
    </div>
  `).join('');
}

// ==========================================================================
// 5. HABITS MODULE
// ==========================================================================
function initHabits() {
  const input = document.getElementById('habit-input');
  const btn = document.getElementById('habit-add');
  
  btn.onclick = () => {
    const text = input.value.trim();
    if (!text) return;
    state.habits.push({ id: generateId(), title: text, history: {} });
    input.value = '';
    saveState(); renderHabits(); renderDashboard();
    playSound('click');
  };
  
  document.getElementById('habit-list').onclick = (e) => {
    const item = e.target.closest('.list-item');
    if (!item) return;
    const id = item.dataset.id;
    
    if (e.target.closest('.del-btn')) {
      state.habits = state.habits.filter(h => h.id !== id);
      saveState(); renderHabits(); renderDashboard(); return;
    }
    
    const dayCell = e.target.closest('.habit-day');
    if (dayCell) {
      const habit = state.habits.find(h => h.id === id);
      if (habit) {
        const date = dayCell.dataset.date;
        if (habit.history[date]) {
          delete habit.history[date];
        } else {
          habit.history[date] = true;
          addXP(15); // Reward for habit
        }
        saveState(); renderHabits(); renderDashboard(); renderAnalytics();
      }
    }
  };
}

function renderHabits() {
  const list = document.getElementById('habit-list');
  if (!state.habits.length) {
    list.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:20px;">عادتی ثبت نشده.</div>';
    return;
  }
  
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last7Days.push(d.toISOString().split('T')[0]);
  }
  const today = getTodayKey();
  
  list.innerHTML = state.habits.map(h => {
    const daysHTML = last7Days.map(d => {
      const isDone = h.history[d] ? 'on' : '';
      const isToday = d === today ? 'today' : '';
      return `<div class="habit-day ${isDone} ${isToday}" data-date="${d}">${new Date(d).getDate()}</div>`;
    }).join('');
    
    return `
      <div class="list-item" data-id="${h.id}" style="flex-direction:column; align-items:stretch;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div class="item-title">${escapeHTML(h.title)}</div>
          <button class="del-btn">✕</button>
        </div>
        <div class="habit-grid">${daysHTML}</div>
      </div>
    `;
  }).join('');
}

// ==========================================================================
// 6. FOCUS TIMER MODULE
// ==========================================================================
let timerInterval = null;
let isTimerRunning = false;

function initFocus() {
  const toggle = document.getElementById('focus-toggle');
  const reset = document.getElementById('focus-reset');
  
  if (state.timer.end) {
    const remaining = Math.round((state.timer.end - Date.now()) / 1000);
    if (remaining > 0) {
      isTimerRunning = true;
      startTimerInterval(remaining);
    } else {
      state.timer.end = null;
    }
  }
  updateTimerUI();

  toggle.onclick = () => {
    playSound('click');
    if (isTimerRunning) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      state.timer.end = null;
      saveState();
    } else {
      isTimerRunning = true;
      state.timer.end = Date.now() + (state.timer.duration * 1000);
      saveState();
      startTimerInterval(state.timer.duration);
    }
    updateTimerUI();
  };

  reset.onclick = () => {
    playSound('click');
    clearInterval(timerInterval);
    isTimerRunning = false;
    state.timer.end = null;
    saveState();
    updateTimerUI();
  };
}

function startTimerInterval(seconds) {
  clearInterval(timerInterval);
  let remaining = seconds;
  
  timerInterval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      state.timer.end = null;
      state.stats.focusSessions++;
      if (!state.history[getTodayKey()]) state.history[getTodayKey()] = { tasksDone: 0, focusMins: 0 };
      state.history[getTodayKey()].focusMins += 25;
      addXP(25);
      saveState();
      playSound('levelup');
      showToast('زمان تمرکز به پایان رسید! +۲۵ XP 🎉');
      remaining = state.timer.duration;
      renderAnalytics();
    }
    updateTimerUI(remaining);
  }, 1000);
}

function updateTimerUI(remainingSeconds) {
  let remaining = remainingSeconds;
  if (remaining === undefined) {
    remaining = state.timer.end ? Math.round((state.timer.end - Date.now()) / 1000) : state.timer.duration;
    if (remaining < 0) remaining = 0;
  }
  
  const m = Math.floor(remaining / 60).toString().padStart(2, '0');
  const s = (remaining % 60).toString().padStart(2, '0');
  document.getElementById('focus-clock').textContent = `${m}:${s}`;
  document.getElementById('focus-toggle').textContent = isTimerRunning ? 'توقف' : 'شروع (+۲۵ XP)';
  
  const ring = document.getElementById('timer-ring');
  const circumference = 565;
  const offset = circumference - (remaining / state.timer.duration) * circumference;
  ring.style.strokeDashoffset = offset;
}

// ==========================================================================
// 7. ANALYTICS MODULE
// ==========================================================================
function renderAnalytics() {
  const container = document.getElementById('chart-container');
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last7Days.push(d.toISOString().split('T')[0]);
  }
  
  const maxTasks = Math.max(...last7Days.map(d => state.history[d] ? state.history[d].tasksDone : 0), 1);
  
  container.innerHTML = last7Days.map(d => {
    const count = state.history[d] ? state.history[d].tasksDone : 0;
    const height = (count / maxTasks) * 100;
    const dayName = new Date(d).toLocaleDateString('fa-IR', { weekday: 'narrow' });
    return `
      <div class="chart-bar" style="height: ${Math.max(height, 5)}%;">
        <div class="chart-label">${dayName}</div>
      </div>
    `;
  }).join('');
  
  const totalTasks = state.tasks.length;
  const doneTasks = state.tasks.filter(t => t.done).length;
  const rate = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);
  document.getElementById('stat-task-rate').textContent = rate + '%';
  document.getElementById('stat-focus-total').textContent = state.stats.focusSessions;
}

// ==========================================================================
// 8. UI, NAVIGATION & THEME
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => document.getElementById('boot-screen').classList.add('hidden'), 1500);
  
  loadState();
  applyTheme(state.settings.theme);
  updateClock();
  setInterval(updateClock, 1000);
  
  initNavigation();
  initTasks();
  initHabits();
  initFocus();
  initSettings();
  initTilt();
  renderAll();
});

function updateClock() {
  const now = new Date();
  document.getElementById('clock-time').textContent = now.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('clock-date').textContent = now.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-toggle').textContent = theme === 'dark' ? '🌙' : '☀️';
  state.settings.theme = theme;
  saveState();
}

document.getElementById('theme-toggle').onclick = () => {
  playSound('click');
  applyTheme(state.settings.theme === 'dark' ? 'light' : 'dark');
};

function initNavigation() {
  const tabs = document.querySelectorAll('.tab-btn');
  const views = document.querySelectorAll('.view');
  
  tabs.forEach(tab => {
    tab.onclick = () => {
      playSound('click');
      tabs.forEach(t => t.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('v-' + tab.dataset.view).classList.add('active');
      renderAll();
    };
  });
}

function renderDashboard() {
  const done = state.tasks.filter(t => t.done).length;
  const today = getTodayKey();
  const habitsDone = state.habits.filter(h => h.history[today]).length;
  
  document.getElementById('dash-tasks-count').textContent = done + ' / ' + state.tasks.length;
  document.getElementById('dash-habits-count').textContent = habitsDone + ' / ' + state.habits.length;
  
  const recentTasks = state.tasks.filter(t => !t.done).slice(0, 3);
  document.getElementById('dash-task-list').innerHTML = recentTasks.length 
    ? recentTasks.map(t => `<div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">🔸 ${escapeHTML(t.title)}</div>`).join('')
    : '<div style="font-size:12px; color:var(--success);">همه تسک‌ها انجام شده!</div>';
    
  const recentHabits = state.habits.slice(0, 3);
  document.getElementById('dash-habit-list').innerHTML = recentHabits.length
    ? recentHabits.map(h => `<div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">${h.history[today] ? '✅' : '⭕'} ${escapeHTML(h.title)}</div>`).join('')
    : '<div style="font-size:12px; color:var(--text-muted);">عادتی تعریف نشده.</div>';
}

function initSettings() {
  document.getElementById('export-data').onclick = () => {
    playSound('click');
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `onyx-backup-${getTodayKey()}.json`; a.click();
    URL.revokeObjectURL(url);
  };
  
  document.getElementById('import-data').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        state = Object.assign(DEFAULT_STATE, data);
        saveState(); applyTheme(state.settings.theme); renderAll();
        showToast('بازیابی انجام شد');
      } catch (err) { showToast('فایل نامعتبر است'); }
    };
    reader.readAsText(file);
  };
  
  document.getElementById('reset-data').onclick = () => {
    if (confirm('آیا مطمئن هستید؟ همه داده‌ها پاک می‌شوند!')) {
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      saveState(); applyTheme('dark'); renderAll();
      showToast('ریست شد');
    }
  };
}

function initTilt() {
  document.querySelectorAll('.tilt').forEach(el => {
    let rect;
    el.addEventListener('mouseenter', () => { rect = el.getBoundingClientRect(); });
    el.addEventListener('mousemove', (e) => {
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--x', x + 'px');
      el.style.setProperty('--y', y + 'px');
      const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -4;
      const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.01, 1.01, 1.01)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      rect = null;
    });
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function renderAll() {
  renderTasks();
  renderHabits();
  renderDashboard();
  renderAnalytics();
  updateProfileUI();
}

})();
</script>
</body>
</html>
