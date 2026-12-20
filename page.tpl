<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#bfeaf0">
  <meta name="description" content="SEALO 小海豹基地：一隻用即時 3D 捏出來的可愛海豹桌寵，收錄全世界 20 種海豹科動物，附圖鑑與療癒音效。">
  <title>SEALO · 小海豹基地</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="page-aurora" aria-hidden="true">
    <span class="aurora-blob aurora-a"></span>
    <span class="aurora-blob aurora-b"></span>
    <span class="aurora-blob aurora-c"></span>
    <span class="page-grain"></span>
  </div>

  <div class="app" id="app">
    <header class="topbar">
      <a class="brand" href="#" aria-label="SEALO 小海豹基地首頁" data-i18n-aria="brand.aria">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
            <defs>
              <linearGradient id="brandBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#17505f"/>
                <stop offset="1" stop-color="#0d2f39"/>
              </linearGradient>
              <radialGradient id="brandFur" cx="0.38" cy="0.3" r="0.9">
                <stop offset="0" stop-color="#fffaf0"/>
                <stop offset="0.72" stop-color="#f7ecd6"/>
                <stop offset="1" stop-color="#ecdcc0"/>
              </radialGradient>
            </defs>
            <rect width="48" height="48" rx="15" fill="url(#brandBg)"/>
            <path d="M8 41c3.4-4.6 7-4.6 10.4 0 3.4 4.6 7 4.6 10.4 0 2.2-3 4.2-3.6 5.6-2" fill="none" stroke="#6fd0e2" stroke-width="2" stroke-linecap="round" opacity=".75"/>
            <ellipse cx="24" cy="23" rx="14.4" ry="12.6" fill="url(#brandFur)"/>
            <ellipse cx="24" cy="27.6" rx="9.6" ry="6.7" fill="#f3e3c8"/>
            <ellipse cx="18.4" cy="21" rx="2.5" ry="3" fill="#16333b"/>
            <ellipse cx="29.6" cy="21" rx="2.5" ry="3" fill="#16333b"/>
            <circle cx="19.2" cy="19.9" r=".95" fill="#fff"/>
            <circle cx="30.4" cy="19.9" r=".95" fill="#fff"/>
            <ellipse cx="24" cy="25.6" rx="2.7" ry="2" fill="#2c3a41"/>
            <ellipse cx="23.3" cy="24.9" rx=".85" ry=".5" fill="#fff" opacity=".55"/>
            <path d="M24 27.4v1.7" stroke="#2c3a41" stroke-width="1" stroke-linecap="round"/>
            <path d="M21.6 30.3c1.5 1.5 3.3 1.5 4.8 0" fill="none" stroke="#2c3a41" stroke-width="1.15" stroke-linecap="round"/>
            <ellipse cx="15.4" cy="24.8" rx="2.5" ry="1.55" fill="#ff9d8a" opacity=".72"/>
            <ellipse cx="32.6" cy="24.8" rx="2.5" ry="1.55" fill="#ff9d8a" opacity=".72"/>
            <g stroke="#fff6e8" stroke-width="1.25" stroke-linecap="round" opacity=".9">
              <path d="M17.4 27.4 11.6 26.4M17.9 28.8 11.2 30.2M18.3 30.2 12.7 33.6"/>
              <path d="M30.6 27.4 36.4 26.4M30.1 28.8 36.8 30.2M29.7 30.2 35.3 33.6"/>
            </g>
            <path d="M39.2 12.2c-1-1.7-3.2-1.1-3.5.5-.3-1.6-2.5-2.2-3.5-.5.8 1.1 3.2 1.8 3.5 2.9.3-1.1 2.7-1.8 3.5-2.9Z" fill="#ff8d7e"/>
          </svg>
        </span>
        <span class="brand-text">
          <strong>SEALO</strong>
          <small data-i18n="brand.sub">小海豹基地</small>
        </span>
      </a>

      <button type="button" id="quickLibrary" aria-haspopup="dialog" aria-controls="libraryDialog"><svg aria-hidden="true" viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="13" r="11" fill="#6dc9c3" stroke="#ffe7ad"/><path d="m7 8 7-4 3 4-5 2-1 5-4-1m16-7-4 4 2 4 5-1" fill="#fff1c7" stroke="none"/><path d="M2 16q7 0 14 5 7-5 14-5v10q-8-1-14 4-6-5-14-4Z" fill="#fff1cd" stroke="#db9e52"/><path d="M16 21v9m-11-9 7 2m8 0 7-2" stroke="#b66f44"/></svg><b data-i18n="library.entry">海豹圖書館</b></button>
      <div class="top-actions">
        <span class="live-pill"><i aria-hidden="true"></i><span data-i18n="live">海豹在線</span></span>
        <select class="lang-select" id="langSelect" aria-label="切換語言">
          <option value="zh-Hant">繁體中文</option>
          <option value="zh-Hans">简体中文</option>
          <option value="en">English</option>
          <option value="ja">日本語</option>
        </select>
        <button class="icon-btn" id="soundBtn" type="button" aria-pressed="true" aria-label="切換音效（目前開啟）" title="切換音效">
          <svg class="icon icon-sound-on" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10v4h4l5 4V6L8 10H4Z" fill="currentColor"/>
            <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <svg class="icon icon-sound-off" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10v4h4l5 4V6L8 10H4Z" fill="currentColor"/>
            <path d="m16.5 9 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <span id="soundLabel" data-i18n="sound.on">音效開</span>
        </button>
        <button class="icon-btn" type="button" id="pipBtn" data-i18n-aria="float" data-i18n-title="float" hidden>
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M9 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3"/><rect x="11" y="11" width="11" height="9" rx="2" fill="currentColor"/></svg>
          <span data-i18n="float"></span>
        </button>
        <button class="icon-btn" id="desktopBtn" type="button" aria-label="進入桌寵模式" data-i18n-title="desktop.aria" data-i18n-aria="desktop.aria">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4.5" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
            <path d="M9 20h6M12 16.5V20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            <path d="m9.5 10.5 2.5-2.5 2.5 2.5M12 8v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span data-i18n="desktop.mode">桌寵模式</span>
        </button>
        <button class="icon-btn round" id="aboutBtn" type="button" aria-label="關於 SEALO 與資料來源" data-i18n-title="about.aria" data-i18n-aria="about.aria">?</button>
      </div>
    </header>

    <p id="storageNotice" role="status" data-i18n="storage.error" hidden></p>
    <main class="main-grid">
      <div id="pipPlaceholder" hidden><b data-i18n="float.active"></b><button type="button" class="detail-btn" id="bringBack" data-i18n="float.return"></button></div>
      <section class="pet-column" data-i18n-aria="pet.area" aria-label="海豹互動區">
        <div class="stage" id="stage">
          <div class="stage-sky" aria-hidden="true">
            <div class="polar-lights" aria-hidden="true"></div>
            <span class="stage-stars" id="stageStars"></span>
            <span class="celestial"></span>
            <div class="terrain">
              <img class="shore" alt="">
              <span class="tide"></span>
            </div>
            <span class="sea-fog"></span>
          </div>
          <span aria-hidden="true" class="weather-field"></span>

          <canvas id="sealCanvas" aria-label="一隻可以互動的立體海豹，在棲地裡休息" data-i18n-aria="canvas.aria"></canvas>

          <div class="fallback-seal" id="fallbackSeal" role="img" hidden aria-hidden="true">
            <svg viewBox="0 0 440 360" aria-hidden="true">
              <defs>
                <linearGradient id="fallbackFur" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#d7dde0"/>
                  <stop offset=".55" stop-color="var(--fur)"/>
                  <stop offset="1" stop-color="var(--fur)"/>
                </linearGradient>
                <radialGradient id="fallbackBelly" cx=".5" cy=".35" r=".65">
                  <stop offset="0" stop-color="#fffaf0"/>
                  <stop offset="1" stop-color="#e8ddca"/>
                </radialGradient>
                <filter id="fallbackShadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#1b5160" flood-opacity=".25"/>
                </filter>
              </defs>
              <ellipse cx="220" cy="275" rx="142" ry="20" fill="#0d2440" opacity=".34"/>
              <g filter="url(#fallbackShadow)">
                <path d="M120 220c0-52 34-84 92-91 54-7 103 10 130 49 22 32 2 77-50 86-45 8-136 8-160-4-8-4-12-20-12-40Z" fill="url(#fallbackFur)"/>
                <ellipse cx="220" cy="226" rx="93" ry="55" fill="var(--tummy)"/>
                <path class="flipper-l" d="M118 204c-29-12-52 3-55 31-2 17 12 29 26 20 13-8 25-23 38-35Z" fill="var(--fur)"/>
                <path class="flipper-r" d="M322 204c29-12 52 3 55 31 2 17-12 29-26 20-13-8-25-23-38-35Z" fill="var(--fur)"/>
                <g class="pup-head"><ellipse cx="220" cy="137" rx="79" ry="69" fill="url(#fallbackFur)"/>
                <ellipse cx="220" cy="165" rx="54" ry="40" fill="var(--tummy)"/>
                <ellipse cx="220" cy="182" rx="18" ry="12" fill="#ef9d8f"/>
                <ellipse cx="220" cy="184" rx="9" ry="6" fill="#403d3a"/>
                <ellipse cx="220" cy="188" rx="3" ry="2" fill="#fff" opacity=".65"/>
                <g class="left-eye"><ellipse cx="188" cy="143" rx="10" ry="12" fill="#263337"/>
                </g><g class="right-eye"><ellipse cx="252" cy="143" rx="10" ry="12" fill="#263337"/>
                <ellipse cx="185" cy="139" rx="3.5" ry="4" fill="#fff"/>
                <ellipse cx="249" cy="139" rx="3.5" ry="4" fill="#fff"/>
                </g><ellipse cx="164" cy="168" rx="15" ry="8" fill="#f3b0a6" opacity=".65"/>
                <ellipse cx="276" cy="168" rx="15" ry="8" fill="#f3b0a6" opacity=".65"/>
                <ellipse class="pup-jaw" cx="220" cy="200" rx="11" ry="10" fill="#743b43" opacity="0"/><path d="M205 194c5 5 10 7 15 7s10-2 15-7" fill="none" stroke="#5b4a43" stroke-width="3" stroke-linecap="round"/>
                <g stroke="#fffdf4" stroke-width="2" stroke-linecap="round" opacity=".9">
                  <path d="M197 184 160 176M198 190 157 191M200 196 163 205M243 184 280 176M242 190 283 191M240 196 277 205"/>
                </g>
                </g>
              </g>
            </svg>
            <p class="fallback-note" data-i18n="fallback.note">你的瀏覽器沒有開啟 WebGL，先讓 2D 海豹陪你玩。</p>
          </div>

          <div class="stage-ui">
            <div class="stage-top">
              <button class="pet-id" id="petProfile" type="button" aria-expanded="false" aria-controls="habitCard">
                <svg class="habit-art" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <g class="habit-watch"><circle cx="13.5" cy="13.5" r="8" fill="#edfffa"/><path d="m19.5 19.5 6 6" stroke-width="3"/><path d="M10 13.5q0-3 3.5-4" stroke="#24968d"/><path d="M23 3v6m-3-3h6"/></g>
                  <g class="habit-rest"><path fill="#fff9dc" d="M12 5a11 11 0 1 0 15 14A11 11 0 0 1 12 5Z"/><path d="M18 5h6l-6 7h6M9 19q2 3 4 1"/></g>
                  <g class="habit-bounce"><path fill="#fff8e6" d="m16 4 3.5 7 7.5 1-5.5 5 1.5 7-7-3.5L9 24l1.5-7L5 12l7.5-1Z"/><path d="M4 20v5m24-5v5M13 27h6"/></g>
                  <g class="habit-water"><path fill="#e8ffff" d="M3 21C10 20 11 5 21 7q5 .5 6 6c-5-4-10 0-8 5q2 3 8 2l-3 4H5Z"/><path d="M4 24q3-4 6 0t6 0 6 0 6 0"/><circle cx="8" cy="9" r="2"/></g>
                </svg>
                <span class="pet-id-text">
                  <span class="pet-caption"><b id="petName">麻糬</b><strong id="habitName"></strong></span>
                  <span id="petSpecies">港海豹</span>
                </span>
                <svg class="habit-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div id="habitCard" hidden>
                <div><small data-i18n="habit.label">遊戲個性</small><b id="habitTitle"></b></div>
                <p id="habitLine"></p>
              </div>
              <div class="stage-badges">
                <button id="auroraBtn" class="badge power" type="button" aria-pressed="true" title="切換成白天" data-i18n-aria="sky"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10 3a9 9 0 1 0 11 11A8 8 0 0 1 10 3Z"/><path d="m17 2 1.2 3.8L22 7l-3.8 1.2L17 12l-1.2-3.8L12 7l3.8-1.2Z"/></svg><span data-i18n="sky">北極光</span></button>
                <button type="button" class="badge power" id="powerBtn" data-i18n-title="power" aria-pressed="false"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20 16 8M6 18C-2 5 12 7 20 3c1 11-2 19-14 15Z"/></svg><span data-i18n="power"></span></button>
                <span class="badge soft" id="zeroClipBadge">即時 3D</span>
              </div>
            </div>

            <div class="dream-bubbles" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></div>
            <div class="trick-buttons">
              <button data-trick="wave" type="button"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M6 23C4 17 10 5 17 6c6 2-1 11 4 16Q16 28 6 23Z" fill="#9de8d2"/><path d="M7 9 4 8m6-3L9 2m14 8q4 3 0 7m3-10q6 6 0 13"/></svg><span data-atlas="wave"></span></button>
              <button data-trick="hop" type="button"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M8 13q0-7 7-7t7 7-7 7-7-7Z" fill="#ffd47f"/><path d="M5 25q10 3 20 0M5 14l-2-4m22 4 2-4M11 22l-1 2m9-2 1 2"/></svg><span data-atlas="hop"></span></button>
            </div>
            <button class="nap" type="button" id="napBtn"><span aria-hidden="true">☾</span><span id="napLabel"></span></button>
            <div class="speech" id="speech" role="status" aria-live="polite">
              <span id="speechText">嗨！我是麻糬，今天想被摸幾下？</span>
            </div>

            <div class="fx-layer" id="fxLayer" aria-hidden="true"></div>

            <div class="stage-bottom">
              <button type="button" id="swimBtn" hidden>
                <svg width="23" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16q3-3 5 0t5 0 5 0 5 0M2 20q3-3 5 0t5 0 5 0 5 0M4 12q4-7 12-4-5 0-3 4l3 1"/><circle cx="19" cy="5" r="2"/><path d="M4 4l2 2m5-4v2"/></svg>
                <span></span>
              </button>
              <button type="button" id="habitatBtn">
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85"><path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span id="habitatPlace"></span><span id="habitatWeather" aria-live="polite"></span>
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 0 1 17-3l1 2m0-6v6h-6M21 13a9 9 0 0 1-17 3l-1-2m0 6v-6h6"/></svg>
              </button>
              <span class="stage-hint" id="stageHint">點一下摸摸 · 拖曳旋轉 · 滾輪遠近</span>
              <span class="sound-wave" id="soundWave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>
          </div>

          <div class="loading" id="loading">
            <span class="loading-seal" aria-hidden="true">
              <span class="loading-body"></span>
              <span class="loading-eye eye-a"></span>
              <span class="loading-eye eye-b"></span>
            </span>
            <span id="loadingText" data-i18n="loading.text">正在把海豹捏胖一點…</span>
          </div>

          <button class="exit-desktop" id="exitDesktop" type="button" hidden data-i18n="exit.desktop">← 離開桌寵模式</button>
        </div>

        <div class="observation-bar">
          <button type="button" id="dailyBtn">
            <svg class="field-icon" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13l3 3 5-6" stroke-linecap="round"/></svg>
            <span><b id="dailyTitle"></b><small id="dailyHint"></small></span>
          </button>
          <button id="journalBtn" type="button"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 8h4m-4 4h4m-4 4h4m4-13v9l2.5-2 2.5 2V3"/></svg><span data-i18n="notes"></span><b id="noteCount">0</b></button>
        </div>
        <div class="pet-console">
          <div class="vitals" aria-label="麻糬的狀態" data-i18n-aria="vitals.aria">
            <div class="vital">
              <span class="vital-icon mood" aria-hidden="true">♥</span>
              <span class="vital-label" data-i18n="vital.mood">心情</span>
              <span class="vital-track"><i id="moodBar"></i></span>
              <b id="moodValue">82</b>
            </div>
            <div class="vital">
              <span class="vital-icon full" aria-hidden="true">●</span>
              <span class="vital-label" data-i18n="vital.full">飽足</span>
              <span class="vital-track"><i id="fullBar"></i></span>
              <b id="fullValue">64</b>
            </div>
            <div class="vital">
              <span class="vital-icon energy" aria-hidden="true">✦</span>
              <span class="vital-label" data-i18n="vital.energy">活力</span>
              <span class="vital-track"><i id="energyBar"></i></span>
              <b id="energyValue">88</b>
            </div>
          </div>

          <div class="action-dock" role="group" aria-label="和海豹互動" data-i18n-aria="actions.aria">
            <button class="action-btn primary" type="button" data-action="pet" aria-label="摸摸海豹" data-i18n-aria="action.pet">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28C13 25 3 19 3 11A7 7 0 0 1 16 8A7 7 0 0 1 29 11C29 19 19 26 16 28Z" fill="#ff7869"/><path d="M7 12q0-4 4-4" stroke="#fff3da" fill="none"/><path d="m20 19 3-3" stroke="#c34938"/></svg>
              </span>
              <span><b data-i18n="action.pet">摸摸</b><small data-i18n="action.pet.sub">摸摸頭</small></span>
            </button>
            <button class="action-btn" type="button" data-action="feed" aria-label="餵小魚" data-i18n-aria="action.feed">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 2 9q0-2 2-1l7 4q10-9 18 4-7 12-18 4l-7 4q-2 1-2-1Z" fill="#fb9567"/><path d="m13 11 4-6 4 4M16 22l3 4 3-4" fill="#ffd77f"/><path d="M18 12q-4 5 1 8" fill="none"/><circle cx="24" cy="15" r="1.5" fill="#193544"/><circle cx="27" cy="5" r="2" fill="#92e3ed" stroke="#29748b"/></svg>
              </span>
              <span><b data-i18n="action.feed">餵小魚</b><small data-i18n="action.feed.sub">補充飽足</small></span>
            </button>
            <button class="action-btn" type="button" data-action="play" aria-label="丟雪球" data-i18n-aria="action.play">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h6M2 17h3m0 6h5" stroke="#35859b"/><circle cx="19" cy="16" r="10" fill="#99d9f4"/><path d="M10 17A9 9 0 0 1 25 9Q26 19 15 21Z" fill="#fff" stroke="none"/><path d="M18 11v8m-4-6 8 4m-8 0 8-4" stroke="#529dc1" fill="none"/></svg>
              </span>
              <span><b data-i18n="action.play">丟雪球</b><small data-i18n="action.play.sub">一起玩耍</small></span>
            </button>
            <button class="action-btn" type="button" data-action="dance" aria-label="轉圈圈" data-i18n-aria="action.dance">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path fill="#b6a2ed" d="M5 15a11 11 0 0 1 19-7l3-3v10l-10-2 3-2q-7-5-15 4ZM27 17A11 11 0 0 1 8 25l-3 3V18l10 2-3 2q7 5 15-5Z"/><path d="m7 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#ffcd58" stroke-width="1"/></svg>
              </span>
              <span><b data-i18n="action.dance">轉圈圈</b><small data-i18n="action.dance.sub">開心一下</small></span>
            </button>
            <button class="action-btn" type="button" data-action="belly" aria-label="拍肚皮" data-i18n-aria="action.belly">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="16" cy="18" rx="10" ry="11" fill="#87c6bf"/><ellipse cx="16" cy="21" rx="7" ry="7" fill="#fff5d6"/><path d="M7 12Q1 24 12 20q4-3-5-8M25 12Q31 24 20 20q-4-3 5-8" fill="#76b2ab"/><path d="m11 3 1 2m4-3v2m5-1-1 2" stroke="#da693e"/></svg>
              </span>
              <span><b data-i18n="action.belly">拍肚皮</b><small data-i18n="action.belly.sub">咕嘟咕嘟</small></span>
            </button>
            <button class="action-btn ghost" type="button" id="followBtn" data-action="follow" aria-pressed="true" aria-label="跟隨手指" data-i18n-aria="action.follow">
              <span class="action-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4 27 15l-9 2-3 10Z" fill="#7edac3"/><path d="m20 20 6 7m-2-7 5 1m-9 4 1 4" stroke="#148269"/></svg>
              </span>
              <span><b data-i18n="action.follow">跟隨手指</b><small id="followState" data-i18n="follow.on">已開啟</small></span>
            </button>
          </div>

          <div class="expression-row" id="exprRow" role="group" aria-label="切換表情" data-i18n-aria="expr.aria">
            <span class="expr-label" data-i18n="expr.label">表情</span>
          </div>
        </div>
      </section>

      <aside class="dex" aria-label="世界海豹圖鑑" data-i18n-aria="dex.aria">
        <div class="dex-head">
          <div>
            <p class="eyebrow">WORLD SEAL DEX</p>
            <h1 data-i18n="dex.title">世界海豹圖鑑</h1>
            <p class="dex-sub" data-i18n="dex.sub">海豹科 20 種 · 19 現生 + 1 已滅絕 · SMM 2026</p>
            <button class="library-entry" id="libraryBtn" type="button">
              <span class="library-entry-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" stroke="#203e4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="13" r="11" fill="#6dc9c3" stroke="#ffe7ad"/><path d="m7 8 7-4 3 4-5 2-1 5-4-1m16-7-4 4 2 4 5-1" fill="#fff1c7" stroke="none"/><path d="M2 16q7 0 14 5 7-5 14-5v10q-8-1-14 4-6-5-14-4Z" fill="#fff1cd" stroke="#db9e52"/><path d="M16 21v9m-11-9 7 2m8 0 7-2" stroke="#b66f44"/></svg>
              </span>
              <span class="library-entry-text">
                <b data-i18n="library.entry">海豹圖書館</b>
                <small data-atlas="guide">20 篇自然史文章</small>
              </span>
              <span class="library-entry-arrow" aria-hidden="true">→</span>
            </button>
          </div>
          <div class="dex-progress" title="已遇見的海豹" data-i18n-title="dex.progress.title">
            <strong id="foundCount">1</strong>
            <span class="species-total">/ 20</span>
          </div>
        </div>

        <div class="filter-row" id="filterRow" role="group" aria-label="依棲地篩選" data-i18n-aria="filter.aria">
          <button class="filter-chip active" type="button" data-filter="all" data-i18n="filter.all">全部</button>
          <button class="filter-chip" type="button" data-filter="arctic" data-i18n="filter.arctic">北極</button>
          <button class="filter-chip" type="button" data-filter="antarctic" data-i18n="filter.antarctic">南極</button>
          <button class="filter-chip" type="button" data-filter="temperate" data-i18n="filter.temperate">溫帶</button>
          <button class="filter-chip" type="button" data-filter="tropical" data-i18n="filter.tropical">熱帶</button>
          <button class="filter-chip" type="button" data-filter="extinct" data-i18n="filter.extinct">已滅絕</button>
        </div>

        <div class="species-grid" id="speciesGrid" aria-live="polite"></div>

        <article class="detail-card" id="detailCard" aria-live="polite"></article>
      </aside>
    </main>

    <footer class="footer">
      <p data-i18n="footer.line1">用即時光線步進（SDF）捏出的一體成形海豹 · 沒有任何外部圖片或音檔</p>
      <p class="footer-meta" data-i18n="footer.meta">分類依 Society for Marine Mammalogy 2026 · 保育狀態依 IUCN Red List</p>
    </footer>
  </div>

  <dialog id="journal" aria-labelledby="journalTitle">
    <div class="journal-top"><div><p class="eyebrow">SEALO · FIELD NOTES</p><h2 id="journalTitle"></h2></div>
      <button class="dialog-close" id="journalClose" type="button" data-i18n-aria="about.close">×</button>
    </div>
    <div id="journalBody"></div>
  </dialog>

  <dialog class="about-dialog" id="aboutDialog" aria-labelledby="aboutTitle">
    <div class="dialog-inner">
      <button class="dialog-close" id="dialogClose" type="button" aria-label="關閉" data-i18n-aria="about.close">×</button>
      <p class="eyebrow">ABOUT SEALO</p>
      <h2 id="aboutTitle" data-i18n="about.title">一隻一體成形的胖海豹</h2>
      <p class="dialog-lede" data-i18n="about.lede">麻糬不是預錄動畫，也不是拼接的 3D 模型。牠是用 signed distance field（SDF）即時捏出來的一體成形小海豹：身體、頭、鳍與尾巴以平滑融合連接，所以怎麼動都不會有接縫或破洞。</p>

      <div class="dialog-grid">
        <section>
          <h3 data-i18n="about.how.title">怎麼玩</h3>
          <ul>
            <li data-i18n="about.how.li1">點擊海豹：摸摸牠，會眨眼、愛心爆擊。</li>
            <li data-i18n="about.how.li2">拖曳舞台：旋轉 3D 視角；滾輪可拉近拉遠。</li>
            <li data-i18n="about.how.li3">餵小魚、丟雪球、轉圈圈、拍肚皮：各有不同反應與音效。</li>
            <li data-i18n="about.how.li4">下方可切換表情；右側圖鑑切換全世界 20 種海豹科動物。</li>
            <li data-i18n="about.how.li5">桌寵模式：把整頁變成一個跟著你互動的海豹視窗。</li>
          </ul>
        </section>
        <section>
          <h3 data-i18n="about.know.title">小知識</h3>
          <ul>
            <li data-i18n="about.know.li1">本作收錄海豹科（Phocidae）2026 年 4 月分類的 20 種，其中加勒比僧海豹已滅絕。</li>
            <li data-i18n-html="about.know.li2">塞馬環斑海豹於 2025 年升格為獨立物種 <i>Pusa saimensis</i>；拉多加環斑海豹仍是亞種，因此不另立一種。</li>
            <li data-i18n="about.know.li3">音效全部由 Web Audio 即時合成，是可愛的「撒嬌聲」，不是真實海豹錄音。</li>
            <li data-i18n="about.know.li4">保育狀態為 IUCN Red List 2025 年 10 月資料，可能隨最新評估變動。</li>
          </ul>
        </section>
      </div>

      <div class="dialog-sources">
        <span data-i18n="about.sources">資料來源</span>
        <a href="https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/" target="_blank" rel="noopener noreferrer">Society for Marine Mammalogy</a>
        <a href="https://www.iucnredlist.org/" target="_blank" rel="noopener noreferrer">IUCN Red List</a>
        <a href="https://www.noaa.gov/" target="_blank" rel="noopener noreferrer">NOAA</a>
      </div>
      <p class="dialog-footnote" data-i18n="about.note"></p>
    </div>
  </dialog>

  <dialog class="library-dialog" id="libraryDialog" aria-labelledby="libraryTitle">
    <div class="library-shell">
      <header class="library-top">
        <div class="library-heading">
          <p class="eyebrow">SEALO LIBRARY</p>
          <h2 id="libraryTitle" data-i18n="library.title">海豹圖書館</h2>
          <p class="library-sub" data-atlas="open">20 種海豹科動物的詳細自然史</p>
        </div>
        <div class="library-top-right">
          <button type="button" class="bookmark" id="bookmark" aria-pressed="false"><svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z"/></svg></button>
          <div class="library-readcount"><span data-i18n="library.read">已讀</span> <b id="libReadCount">0</b> <span class="species-total">/ 20</span></div>
          <button class="dialog-close" id="libraryClose" type="button" aria-label="關閉圖書館" data-i18n-aria="library.close">×</button>
        </div>
      </header>

      <div class="library-body">
        <aside class="library-index">
          <label class="library-search">
            <span class="sr-only" data-i18n="library.search">搜尋海豹</span>
            <svg class="library-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15 15 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <input id="libSearch" type="search" placeholder="搜尋名稱或學名…" data-i18n-placeholder="library.search" autocomplete="off" />
          </label>
          <div class="library-list-head">
            <span data-i18n="library.index">館藏索引</span>
            <span id="libListCount">20</span>
          </div>
          <div class="library-list" id="libList"></div>
        </aside>

        <article class="library-article" id="libArticle"></article>
      </div>

      <footer class="library-bottom">
        <button class="lib-nav" id="libPrev" type="button" data-i18n="library.prev">← 上一種</button>
        <button id="confirmReading" class="detail-btn" type="button" data-i18n="read.done" hidden></button>
        <div class="library-progress" aria-hidden="true"><i id="libProgressBar"></i></div>
        <button class="lib-nav" id="libNext" type="button" data-i18n="library.next">下一種 →</button>
      </footer>
    </div>
  </dialog>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <noscript>
    <div class="noscript" data-i18n="noscript">請開啟 JavaScript，麻糬才能在冰上蹦蹦跳。</div>
  </noscript>

  <script src="script.js"></script>
</body>
</html>


