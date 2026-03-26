// =====================================================
//  命運羅盤 · script.js
//  所有占卜結果資料集中在 FORTUNE_DATA 物件內，
//  方便日後修改主題、新增或調整內容。
// =====================================================

// ─────────────────────────────────────────────────────
//  ★ 占卜結果資料庫 ★
//  每個類別下可任意新增結果物件。
//  格式說明：
//    name   : 運勢類型名稱
//    emoji  : 代表 emoji
//    scores : { love, work, study, money } 各項分數 (0~100)
//    desc   : 詳細說明文字
//    lucky  : 幸運提示陣列（顏色、數字、物品等）
//    quote  : 結語（鼓勵/有趣）
// ─────────────────────────────────────────────────────
const FORTUNE_DATA = {

  love: [
    {
      name: "桃花盛開",
      emoji: "🌸",
      scores: { love: 95, work: 60, study: 55, money: 65 },
      desc: "今日桃花運旺盛！無論是現有感情還是心儀對象，都可能有令人心動的互動。展現真實的自己，讓溫柔與自信成為你最迷人的魅力。",
      lucky: ["幸運顏色：粉紅", "幸運數字：3", "幸運物：玫瑰花"],
      quote: "「最美的邂逅，往往發生在你放下期待的那一刻。」✨"
    },
    {
      name: "緣分待種",
      emoji: "🌱",
      scores: { love: 55, work: 70, study: 75, money: 68 },
      desc: "感情方面目前宜穩不宜急，現在是播種的時期而非採收。專注提升自己，耐心等待，緣分自然會在適當的時機到來。",
      lucky: ["幸運顏色：綠色", "幸運數字：7", "幸運物：植物"],
      quote: "「把自己活成一束光，你才能吸引同頻的人靠近。」🌿"
    },
    {
      name: "甜蜜升溫",
      emoji: "🔥",
      scores: { love: 82, work: 65, study: 60, money: 70 },
      desc: "感情溫度正在上升！現有關係將更加穩固，若尚在單身，可能很快就有意外的心動時刻。主動表達心意，愛會給你正面的回應。",
      lucky: ["幸運顏色：紅色", "幸運數字：2", "幸運物：香氛蠟燭"],
      quote: "「勇敢說出口的愛，才有機會成真。」💌"
    },
    {
      name: "心靈充電",
      emoji: "🌙",
      scores: { love: 45, work: 72, study: 80, money: 60 },
      desc: "近期感情能量偏低，這並非壞事——宇宙正給你時間充電與自我整頓。好好照顧自己的身心，愛自己才是一切良好關係的基礎。",
      lucky: ["幸運顏色：紫色", "幸運數字：9", "幸運物：日記本"],
      quote: "「你不需要另一半讓你完整，你本來就已經完整了。」🌟"
    }
  ],

  work: [
    {
      name: "職場大爆發",
      emoji: "🚀",
      scores: { love: 60, work: 95, study: 70, money: 85 },
      desc: "今日工作運勢達到高峰！你的能力和付出即將被看見，主管或客戶的認可近在眼前。把握機會主動出擊，大膽提出你的想法！",
      lucky: ["幸運顏色：金色", "幸運數字：1", "幸運物：筆記本"],
      quote: "「機會從來不是等來的，是你準備好之後自然出現的。」⚡"
    },
    {
      name: "穩紮穩打",
      emoji: "🏗️",
      scores: { love: 62, work: 75, study: 72, money: 70 },
      desc: "工作運勢平穩，雖無驚人突破，但每一步的積累都是日後成功的基石。今日宜專注執行，把手邊的事做扎實，不必追求速度而忽略品質。",
      lucky: ["幸運顏色：藍色", "幸運數字：5", "幸運物：時間規劃表"],
      quote: "「平凡的堅持，造就不平凡的成果。」🔨"
    },
    {
      name: "貴人相助",
      emoji: "🤝",
      scores: { love: 70, work: 88, study: 65, money: 78 },
      desc: "今日貴人運極強！可能在會議中、社交場合或偶然閒聊時，遇到能為你開啟新機遇的人。保持開放態度，主動交流，貴人就在你身邊。",
      lucky: ["幸運顏色：橙色", "幸運數字：8", "幸運物：名片夾"],
      quote: "「每個看似偶然的相遇，都是命運精心安排的禮物。」🌠"
    },
    {
      name: "蓄勢待發",
      emoji: "⚡",
      scores: { love: 65, work: 58, study: 78, money: 60 },
      desc: "目前工作可能遇到一些阻礙或瓶頸，但這只是暫時的蟄伏期。趁此時深化技能、補充知識，下一波機會來臨時你將以全新姿態迎接。",
      lucky: ["幸運顏色：深藍", "幸運數字：4", "幸運物：書籍"],
      quote: "「暫時的停滯，只是為了更大的飛躍做準備。」🌊"
    }
  ],

  study: [
    {
      name: "學霸模式",
      emoji: "🎓",
      scores: { love: 55, work: 68, study: 96, money: 62 },
      desc: "今日學習效率爆棚！你的大腦如同一塊海綿，吸收知識的速度令人驚嘆。專注投入學習，難題將迎刃而解，這是考前最佳的衝刺時機。",
      lucky: ["幸運顏色：黃色", "幸運數字：6", "幸運物：螢光筆"],
      quote: "「今天多拼一分鐘，明天少悔一輩子。」📖"
    },
    {
      name: "靈感爆發",
      emoji: "💡",
      scores: { love: 65, work: 72, study: 88, money: 65 },
      desc: "創意與靈感今日異常活躍！不論是研究報告、設計作業還是創作項目，你的思路將格外清晰。把握這股靈感流，記錄下每個腦中閃過的好點子。",
      lucky: ["幸運顏色：珊瑚紅", "幸運數字：11", "幸運物：塗鴉本"],
      quote: "「靈感是天才的禮物，但準備是接住它的容器。」✏️"
    },
    {
      name: "循序漸進",
      emoji: "📐",
      scores: { love: 60, work: 65, study: 72, money: 63 },
      desc: "學習進度目前較為緩慢，但切勿因此焦慮。試著將大目標切割成小步驟，每天完成一小部分，日積月累的進步往往比衝刺更紮實持久。",
      lucky: ["幸運顏色：米白", "幸運數字：7", "幸運物：番茄鐘"],
      quote: "「不要與他人的進度比較，你的學習是專屬於你的旅程。」🐢"
    }
  ],

  money: [
    {
      name: "財源廣進",
      emoji: "💸",
      scores: { love: 68, work: 85, study: 62, money: 95 },
      desc: "財運大爆發！今日可能有意外收入、投資回報或加薪機會降臨。保持敏銳的財務嗅覺，對於合理的機會大膽把握，但仍需謹慎評估風險。",
      lucky: ["幸運顏色：金色", "幸運數字：8", "幸運物：錢包"],
      quote: "「財富喜歡準備好的人，機會只敲一次門。」💰"
    },
    {
      name: "節流智慧",
      emoji: "🏦",
      scores: { love: 60, work: 65, study: 68, money: 70 },
      desc: "今日財運宜守不宜攻。衝動消費前三思而行，把錢用在刀口上。整理收支狀況，制定未來的儲蓄目標，小心謹慎才能累積更穩固的財富基礎。",
      lucky: ["幸運顏色：深綠", "幸運數字：2", "幸運物：記帳本"],
      quote: "「省下的每一塊錢，都是給未來自己的禮物。」🌱"
    },
    {
      name: "機遇潛伏",
      emoji: "🎯",
      scores: { love: 65, work: 78, study: 70, money: 80 },
      desc: "財運正在累積能量，雖然目前沒有明顯的大收益，但只要持續努力，突破口即將出現。關注身邊的副業機會或技能變現的可能性，財富正悄悄靠近。",
      lucky: ["幸運顏色：橙色", "幸運數字：3", "幸運物：技能書"],
      quote: "「財富是努力的影子，你跑得越快，它追得越近。」🏃‍♂️"
    }
  ],

  overall: [
    {
      name: "天時地利",
      emoji: "🌠",
      scores: { love: 88, work: 90, study: 85, money: 87 },
      desc: "今日是難得的全面大吉之日！無論在感情、事業、學業還是財運上，宇宙的能量都與你同在。大膽採取行動，任何長期猶豫不決的計畫都可在今日啟動。",
      lucky: ["幸運顏色：紫金", "幸運數字：1、8", "幸運物：水晶"],
      quote: "「當所有的星星都為你發光，就是最好的出發時機。」🌟"
    },
    {
      name: "順水行舟",
      emoji: "⛵",
      scores: { love: 72, work: 74, study: 70, money: 73 },
      desc: "整體運勢平順，沒有明顯的阻礙，也沒有特別突出的爆發。就像輕風吹拂的湖面，一切都在穩定向前。維持目前的步調，不急不躁地前行。",
      lucky: ["幸運顏色：天藍", "幸運數字：5", "幸運物：羽毛"],
      quote: "「平靜的日子，不是空白，而是生命給你的溫柔照顧。」🌈"
    },
    {
      name: "浴火重生",
      emoji: "🦅",
      scores: { love: 65, work: 80, study: 75, money: 78 },
      desc: "雖然近期可能經歷挑戰或低谷，但今日是轉機的起點。宇宙正在淬煉你，讓你從壓力中提煉出更強大的自己。放下過去，展翅高飛的時刻已到。",
      lucky: ["幸運顏色：火焰橘", "幸運數字：9", "幸運物：羽毛筆"],
      quote: "「最黑暗的時刻，也是黎明最近的時候。」🌅"
    },
    {
      name: "蝶變時刻",
      emoji: "🦋",
      scores: { love: 75, work: 78, study: 82, money: 72 },
      desc: "你正處於蛻變的關鍵時期，許多改變正在內部悄悄發生。不要害怕不確定性，這是成長的必經過程。給自己多一點耐心與信任，美麗的蛻變正在進行中。",
      lucky: ["幸運顏色：薰衣草紫", "幸運數字：12", "幸運物：日記本"],
      quote: "「破繭而出的痛苦，是翅膀生長的代價。」🌺"
    }
  ]
};

// ─────────────────────────────────────────────────────
//  類別中文對照
// ─────────────────────────────────────────────────────
const CATEGORY_LABELS = {
  love:    "愛情運勢",
  work:    "工作運勢",
  study:   "學業運勢",
  money:   "財運運勢",
  overall: "整體運勢"
};

// 分數欄標籤對照
const SCORE_LABELS = {
  love:  "💕 愛情",
  work:  "💼 工作",
  study: "📚 學業",
  money: "💰 財運"
};

// 分數顏色漸層
const SCORE_COLORS = {
  love:  "linear-gradient(90deg,#ff6fd8,#ff8fd8)",
  work:  "linear-gradient(90deg,#5b86e5,#36d1dc)",
  study: "linear-gradient(90deg,#f7971e,#ffd200)",
  money: "linear-gradient(90deg,#56ab2f,#a8e063)"
};

// ─────────────────────────────────────────────────────
//  DOM References
// ─────────────────────────────────────────────────────
const sectionSelect  = document.getElementById('sectionSelect');
const sectionResult  = document.getElementById('sectionResult');
const crystalCanvas  = document.getElementById('crystalCanvas');
const crystalHint    = document.getElementById('crystalHint');
const divinateBtn    = document.getElementById('divinateBtn');
const againBtn       = document.getElementById('againBtn');
const selectedLabel  = document.getElementById('selectedLabel');
const categoryBtns   = document.querySelectorAll('.category-btn');
const resultEmoji    = document.getElementById('resultEmoji');
const resultType     = document.getElementById('resultType');
const resultCatBadge = document.getElementById('resultCategoryBadge');
const fortuneBars    = document.getElementById('fortuneBars');
const resultDesc     = document.getElementById('resultDesc');
const luckyItems     = document.getElementById('luckyItems');
const resultQuote    = document.getElementById('resultQuote');

// ─────────────────────────────────────────────────────
//  State
// ─────────────────────────────────────────────────────
let selectedCategory = null;
let crystalAnimId    = null;
let crystalPhase     = 0;

// ─────────────────────────────────────────────────────
//  Stars Background
// ─────────────────────────────────────────────────────
function createStars() {
  const container = document.getElementById('starsBg');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random()*100}%;
      left:${Math.random()*100}%;
      --dur:${(Math.random()*3+1.5).toFixed(1)}s;
      animation-delay:${(Math.random()*3).toFixed(1)}s;
    `;
    container.appendChild(s);
  }
}

// ─────────────────────────────────────────────────────
//  Crystal Ball (Canvas)
// ─────────────────────────────────────────────────────
function drawCrystal(phase, active) {
  const cv  = crystalCanvas;
  const ctx = cv.getContext('2d');
  const cx  = cv.width / 2;
  const cy  = cv.height / 2;
  const r   = 88;
  ctx.clearRect(0, 0, cv.width, cv.height);

  // Outer glow
  const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * 1.4);
  glowGrad.addColorStop(0, active ? 'rgba(192,155,255,0.35)' : 'rgba(80,60,140,0.15)');
  glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
  ctx.fillStyle = glowGrad;
  ctx.fill();

  // Main sphere gradient
  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  grad.addColorStop(0,   active ? '#e0d4ff' : '#c5b8f0');
  grad.addColorStop(0.3, active ? '#9b72f5' : '#6b4fa0');
  grad.addColorStop(0.7, active ? '#4a2090' : '#2e1460');
  grad.addColorStop(1,   '#0d0820');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner swirl aurora
  if (active) {
    for (let i = 0; i < 3; i++) {
      const angle = phase + (i * Math.PI * 2 / 3);
      const sx = cx + Math.cos(angle) * r * 0.35;
      const sy = cy + Math.sin(angle) * r * 0.35;
      const sGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.55);
      const hue = (240 + i * 60 + phase * 30) % 360;
      sGrad.addColorStop(0, `hsla(${hue},100%,80%,0.45)`);
      sGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = sGrad;
      ctx.fill();
    }

    // Floating particles
    for (let i = 0; i < 10; i++) {
      const angle = phase * 1.5 + (i * Math.PI * 2 / 10);
      const dist  = r * (0.3 + 0.4 * Math.abs(Math.sin(phase + i)));
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist * 0.7;
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(phase * 2 + i))})`;
      ctx.fill();
    }
  } else {
    // Static subtle nebula
    const nebGrad = ctx.createRadialGradient(cx, cy + 10, 0, cx, cy, r * 0.85);
    nebGrad.addColorStop(0,   'rgba(140,100,220,0.3)');
    nebGrad.addColorStop(0.6, 'rgba(80,40,150,0.15)');
    nebGrad.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = nebGrad;
    ctx.fill();
  }

  // Highlight
  const hiGrad = ctx.createRadialGradient(cx - r*0.35, cy - r*0.35, 0, cx - r*0.3, cy - r*0.3, r*0.5);
  hiGrad.addColorStop(0, 'rgba(255,255,255,0.55)');
  hiGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = hiGrad;
  ctx.fill();

  // Border
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = active ? 'rgba(192,155,255,0.8)' : 'rgba(100,80,170,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function animateCrystal(active) {
  if (crystalAnimId) cancelAnimationFrame(crystalAnimId);
  function loop() {
    crystalPhase += 0.025;
    drawCrystal(crystalPhase, active);
    crystalAnimId = requestAnimationFrame(loop);
  }
  loop();
}

// ─────────────────────────────────────────────────────
//  Category Selection
// ─────────────────────────────────────────────────────
categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCategory = btn.dataset.category;
    selectedLabel.textContent = `已選擇：${CATEGORY_LABELS[selectedCategory]}`;
    divinateBtn.disabled = false;
    crystalHint.textContent = '👆 點擊水晶球或按下方按鈕開始占卜';
    animateCrystal(true);
  });
});

// Click crystal ball to divinate
crystalCanvas.addEventListener('click', () => {
  if (selectedCategory) triggerDivination();
});

// ─────────────────────────────────────────────────────
//  Divination Logic
// ─────────────────────────────────────────────────────
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function triggerDivination() {
  const pool   = FORTUNE_DATA[selectedCategory];
  const result = pickRandom(pool);
  showResult(result, selectedCategory);
}

divinateBtn.addEventListener('click', triggerDivination);

// ─────────────────────────────────────────────────────
//  Show Result
// ─────────────────────────────────────────────────────
function showResult(data, category) {
  // Fill result fields
  resultEmoji.textContent          = data.emoji;
  resultType.textContent           = data.name;
  resultCatBadge.textContent       = CATEGORY_LABELS[category];
  resultDesc.textContent           = data.desc;
  resultQuote.textContent          = data.quote;

  // Fortune bars
  fortuneBars.innerHTML = '';
  Object.entries(data.scores).forEach(([key, val]) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <span class="bar-label">${SCORE_LABELS[key]}</span>
      <div class="bar-track">
        <div class="bar-fill" data-val="${val}" style="background:${SCORE_COLORS[key]}"></div>
      </div>
      <span class="bar-score">${val}</span>
    `;
    fortuneBars.appendChild(row);
  });

  // Lucky items
  luckyItems.innerHTML = data.lucky.map(t => `<span class="lucky-tag">${t}</span>`).join('');

  // Show result section
  sectionSelect.classList.add('hidden');
  sectionResult.classList.remove('hidden');
  sectionResult.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Animate bars after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.val + '%';
      });
    });
  });

  // Stop active crystal animation
  if (crystalAnimId) cancelAnimationFrame(crystalAnimId);
}

// ─────────────────────────────────────────────────────
//  Again Button
// ─────────────────────────────────────────────────────
againBtn.addEventListener('click', () => {
  // Reset UI
  sectionResult.classList.add('hidden');
  sectionSelect.classList.remove('hidden');
  sectionSelect.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Reset selection
  categoryBtns.forEach(b => b.classList.remove('active'));
  selectedCategory = null;
  selectedLabel.textContent = '尚未選擇類別';
  divinateBtn.disabled = true;
  crystalHint.textContent = '👆 選擇類別後點擊水晶球';

  // Reset crystal
  animateCrystal(false);
});

// ─────────────────────────────────────────────────────
//  Init
// ─────────────────────────────────────────────────────
createStars();
drawCrystal(0, false);
animateCrystal(false);
