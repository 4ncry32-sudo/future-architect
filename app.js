const STORAGE_KEY = 'life_architecture_data_v1';

const defaultData = {
tree: [
{
  layer: "LAYER 1：最終到達点（~70歳）",
  title: "金銭・時間・仕事・死の不安から解放された状態",
  detail: "すべての行動・投資・環境構築が収束する最上位の目的。"
},
{
  layer: "LAYER 2：自由を生む時間と選択肢の拡張",
  title: "空いた時間で技術・スキルを磨き、選択肢を増やす",
  detail: "生活自動化と在宅勤務によって捻出した時間を自己投資へ再配分する。"
},
{
  layer: "LAYER 3：生活システム化＆資金基盤",
  title: "生活自動化家電の導入 ＋ 必要資金の確保",
  detail: "前提条件：初期投資のための資金調達と、時間を削られない働き方の確立。"
},
{
  layer: "LAYER 4：キャリア戦略（在宅・大手/中堅）",
  title: "在宅勤務が可能で時間の余白を作れる職への就職",
  detail: "資金力と働き方の柔軟性を両立するため、在学中に基礎スキルと実績を作る。"
}
],
items: [
{
  id: 1,
  category: "roadmap",
  phase: "現在（大学2年後期）",
  title: "生活基盤のシステム化と課題の洗い出し",
  detail: "【済】生活ルーティン・筋トレ・食事管理・自己分析の定着\n【課題】資金不足の解消、資格勉強の開始（具体スケジュール化）",
  status: "active"
},
{
  id: 2,
  category: "roadmap",
  phase: "大学2年 春休み",
  title: "短期インターン参加（目標：2社）",
  detail: "目的：現場の業務イメージ把握、就活の早期スタート、ガクチカの材料作り。\n※業界・職種の選定と応募スケジュールを詰める。",
  status: "pending"
},
{
  id: 3,
  category: "roadmap",
  phase: "大学3年",
  title: "本格就職活動 ＆ 資格取得",
  detail: "大手・中堅の在宅勤務可能なIT・インフラ・開発系職種を軸に選考対策。基礎スキル証明としての資格取得。",
  status: "pending"
},
{
  id: 4,
  category: "roadmap",
  phase: "大学4年",
  title: "内定獲得 ＆ 入社準備・技術学習",
  detail: "卒業要件の充足と、入社後すぐに業務を回せるだけの実務基礎・技術スタックの習得。",
  status: "pending"
},
{
  id: 5,
  category: "systems",
  phase: "自動化設備（導入予定）",
  title: "ドラム式洗濯機",
  detail: "目的：洗濯物を干す・取り込む時間の完全削減。\n前提：初期資金の確保、設置スペースの確保。",
  status: "pending"
},
{
  id: 6,
  category: "systems",
  phase: "自動化設備（導入予定）",
  title: "食洗機",
  detail: "目的：食後の皿洗い時間と心理的コストの削減。\n前提：導入資金、設置環境。",
  status: "pending"
},
{
  id: 7,
  category: "systems",
  phase: "導線設計（導入・改善）",
  title: "分別用ゴミ箱の複数配置",
  detail: "目的：ゴミ捨て・分別の判断コストと移動の手間をゼロにする導線化。",
  status: "pending"
},
{
  id: 8,
  category: "status",
  phase: "稼働中システム（強み）",
  title: "生活基盤・筋トレ・食事管理・自己分析",
  detail: "すでに習慣としてシステム化できており、自己管理の土台が機能している状態。",
  status: "active"
},
{
  id: 9,
  category: "status",
  phase: "現在のボトルネック（課題）",
  title: "資金不足 ＆ 資格勉強の未着手",
  detail: "【要詳細化】\n1. 資格勉強：どの資格を・いつまでに・毎日どの枠で進めるか\n2. 資金：今すぐできる収入確保または固定費最適化の手段",
  status: "issue"
}
]
};

let appData = loadData();
let currentTab = 'tree';

function loadData() {
const saved = localStorage.getItem(STORAGE_KEY);
return saved ? JSON.parse(saved) : defaultData;
}

function saveData() {
localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

const statusOrder = ['active', 'pending', 'issue', 'done'];
const statusLabels = {
active: '稼働中 / 進行中',
pending: '未着手 / 計画中',
issue: '課題 / 要対応',
done: '完了'
};

function cycleStatus(id) {
const item = appData.items.find(i => i.id === id);
if (!item) return;
const nextIndex = (statusOrder.indexOf(item.status) + 1) % statusOrder.length;
item.status = statusOrder[nextIndex];
saveData();
render();
}

function render() {
const container = document.getElementById('app-content');
container.innerHTML = '';

if (currentTab === 'tree') {
appData.tree.forEach((node, idx) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-phase">${node.layer}</div>
    <div class="card-title">${node.title}</div>
    <p class="card-detail" style="margin-top:6px;">${node.detail}</p>
  `;
  container.appendChild(card);

  if (idx < appData.tree.length - 1) {
    const arrow = document.createElement('div');
    arrow.className = 'tree-arrow';
    arrow.textContent = '▲ 支える・実現する';
    container.appendChild(arrow);
  }
});
return;
}

const filtered = appData.items.filter(item => item.category === currentTab);
filtered.forEach(item => {
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = `
  <div class="card-header">
    <div>
      <div class="card-phase">${item.phase}</div>
      <div class="card-title">${item.title}</div>
    </div>
    <button class="status-pill status-${item.status}" onclick="cycleStatus(${item.id})">
      ${statusLabels[item.status]}
    </button>
  </div>
  <div class="card-detail">${item.detail}</div>
`;
container.appendChild(card);
});
}

document.querySelectorAll('.tab-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
currentTab = btn.dataset.tab;
render();
});
});

const modal = document.getElementById('modal');
document.getElementById('addModalBtn').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('cancelModalBtn').addEventListener('click', () => modal.classList.add('hidden'));

document.getElementById('saveItemBtn').addEventListener('click', () => {
const category = document.getElementById('inputCategory').value;
const phase = document.getElementById('inputPhase').value.trim() || '未分類';
const title = document.getElementById('inputTitle').value.trim();
const detail = document.getElementById('inputDetail').value.trim();
const status = document.getElementById('inputStatus').value;

if (!title) return alert('タイトルを入力してください');

appData.items.push({
id: Date.now(),
category,
phase,
title,
detail,
status
});
saveData();
modal.classList.add('hidden');
document.getElementById('inputTitle').value = '';
document.getElementById('inputDetail').value = '';
currentTab = category;
document.querySelectorAll('.tab-btn').forEach(b => {
  b.classList.toggle('active', b.dataset.tab === category);
});
render();
});

document.getElementById('exportBtn').addEventListener('click', () => {
const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'life_architecture.json';
a.click();
});

render();
