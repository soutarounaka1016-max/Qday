const lessons = [
  { time: "10:30", end: "12:00", period: "2限", name: "基幹教育セミナー", room: "センター2号館 2305", tone: "blue" },
  { time: "13:00", end: "14:30", period: "3限", name: "線形代数Ⅰ", room: "センター1号館 1402", tone: "purple" },
  { time: "14:50", end: "16:20", period: "4限", name: "力学基礎", room: "センター2号館 2403", tone: "green" },
];

const weekdays = ["月", "火", "水", "木", "金"];
const schedule = [
  ["微分積分学Ⅰ", "基幹教育セミナー", "線形代数Ⅰ", "力学基礎"],
  ["英語Ⅰ", "情報科学", "空きコマ", "化学基礎"],
  ["健康・スポーツ科学", "微分積分学Ⅰ", "課題協学科目", "空きコマ"],
  ["線形代数Ⅰ", "英語Ⅰ", "力学基礎", "情報科学"],
  ["化学基礎", "空きコマ", "課題協学科目", "空きコマ"],
];

const news = [
  { id: 1, tag: "重要", title: "履修登録の修正期間は8月14日まで", detail: "全学部1年生向け・学生ポータルから手続き", source: "九州大学公式", time: "10分前", urgent: true },
  { id: 2, tag: "今日", title: "伊都図書館が21時まで開館", detail: "3限後の空き時間にも利用できます", source: "図書館公式", time: "1時間前" },
  { id: 3, tag: "イベント", title: "工学部 新入生交流会", detail: "18:00〜 センターゾーン・予約不要", source: "学生団体提供", time: "確認済み" },
];

const state = {
  tab: "today",
  importStep: 0,
  saved: JSON.parse(localStorage.getItem("qday-saved") || "[]"),
};

const content = document.querySelector("#content");

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll("[data-tab]").forEach((button) => {
    if (button.closest("nav")) button.classList.toggle("active", button.dataset.tab === tab);
  });
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSaved(id) {
  state.saved = state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved, id];
  localStorage.setItem("qday-saved", JSON.stringify(state.saved));
  render();
}

function newsCard(item) {
  const saved = state.saved.includes(item.id);
  return `<article class="news-card">
    <div class="news-tag ${item.urgent ? "urgent" : ""}">${item.tag}</div>
    <div class="news-copy"><h3>${item.title}</h3><p>${item.detail}</p><small>${item.source} ・ ${item.time}</small></div>
    <button class="save-button ${saved ? "saved" : ""}" data-save="${item.id}" aria-label="${saved ? "保存を解除" : "保存"}">${saved ? "◆" : "◇"}</button>
  </article>`;
}

function renderToday() {
  return `<section class="greeting"><p class="eyebrow">8月12日 水曜日</p><h1>おはよう、九大生。</h1><p>今日の九大を、3分で確認しよう。</p></section>
  <section class="next-class-card">
    <div class="card-label"><span class="pulse"></span>次の授業まで <strong>42分</strong></div>
    <div class="next-class-main"><div class="time-block"><strong>10:30</strong><span>2限</span></div><div class="class-info"><h2>基幹教育セミナー</h2><p>センター2号館 2305</p></div></div>
    <div class="route-row"><span>現在地から徒歩8分</span><button data-action="route">経路を見る →</button></div>
  </section>
  <section class="section"><div class="section-heading"><div><p class="eyebrow">YOUR DAY</p><h2>今日の流れ</h2></div><button data-tab="schedule">時間割を見る</button></div>
    <div class="timeline">${lessons.map((lesson, index) => `<div class="lesson"><div class="lesson-time"><strong>${lesson.time}</strong><span>${lesson.end}</span></div><div class="lesson-line ${lesson.tone}"><span class="timeline-dot"></span></div><div class="lesson-content"><span>${lesson.period}</span><h3>${lesson.name}</h3><p>${lesson.room}</p></div>${index === 1 ? '<span class="move-badge">移動12分</span>' : ""}</div>`).join("")}</div>
  </section>
  <section class="quiet-tip"><div class="tip-icon">空</div><div><span>3限後、20分の空き時間</span><strong>近くなら中央図書館1Fが使えます</strong></div><button aria-label="詳細" data-action="library">›</button></section>
  <section class="section news-section"><div class="section-heading"><div><p class="eyebrow">FOR YOU</p><h2>あなた向けの情報</h2></div><span class="verified">情報源を確認済み</span></div><div class="news-list">${news.map(newsCard).join("")}</div></section>
  <section class="bus-card"><div><p class="eyebrow">帰りの交通</p><h3>九大学研都市駅方面</h3><span>次のバス 16:32 ／ あと12分</span></div><div class="bus-time">16:32</div></section>`;
}

function renderSchedule() {
  const cells = [1, 2, 3, 4].map((period, periodIndex) => `<div class="grid-row"><span class="period-label">${period}</span>${weekdays.map((day, dayIndex) => { const name = schedule[dayIndex][periodIndex]; return `<button class="${name === "空きコマ" ? "empty-cell" : "class-cell"}" aria-label="${day}曜日${period}限 ${escapeHtml(name)}">${escapeHtml(name)}</button>`; }).join("")}</div>`).join("");
  return `<section class="page-section"><p class="eyebrow">SPRING TERM</p><h1>今週の時間割</h1><p class="page-lead">基幹教育・伊都キャンパス</p><div class="week-grid"><div></div>${weekdays.map((day) => `<strong>${day}</strong>`).join("")}${cells}</div><div class="schedule-note"><span>✓</span><div><strong>登録済み 16コマ</strong><p>スクリーンショットから取り込んだ内容を含みます</p></div></div></section>`;
}

function renderImport() {
  if (state.importStep === 0) return `<section class="page-section import-page"><p class="eyebrow">AI IMPORT</p><h1>時間割を、すぐ移そう。</h1><p class="page-lead">Penmarkなどの時間割スクリーンショットから、授業名・曜日・時限を下書きします。</p><div class="upload-zone"><div class="upload-icon">⇧</div><h2>スクリーンショットを選択</h2><p>最大3枚・PNG / JPG</p><button data-action="choose-image">画像を選ぶ</button></div><div class="privacy-box"><strong>画像の扱い</strong><p>このMVPでは実際の画像を外部へ送信しません。正式版では必要項目だけを読み取り、処理後に原画像を削除する設計を予定しています。</p></div></section>`;
  if (state.importStep === 1) return `<section class="page-section import-page"><p class="eyebrow">STEP 2 OF 3</p><h1>読み取り結果を確認</h1><p class="page-lead">AIの下書きには間違いがありえます。黄色の項目を確認してください。</p><div class="scan-preview"><div class="scan-line"></div><span>時間割を解析しました</span><strong>15 / 16コマを認識</strong></div><div class="review-list"><label><span>月曜 2限</span><input value="基幹教育セミナー"></label><label class="needs-review"><span>水曜 3限・要確認</span><input value="課題協学科目"></label><label><span>木曜 4限</span><input value="情報科学"></label></div><button class="primary-button" data-action="confirm-import">この内容で登録する</button><button class="text-button" data-action="reset-import">画像を選び直す</button></section>`;
  return `<section class="page-section import-page complete-state"><div class="complete-check">✓</div><p class="eyebrow">IMPORT COMPLETE</p><h1>時間割を登録しました</h1><p>15コマを登録し、1コマを確認待ちとして保存しました。</p><button class="primary-button" data-action="view-schedule">時間割を見る</button></section>`;
}

function renderSaved() {
  const items = news.filter((item) => state.saved.includes(item.id));
  return `<section class="page-section"><p class="eyebrow">SAVED</p><h1>あとで見る</h1><p class="page-lead">期限やイベントを忘れないようにまとめます。</p>${items.length ? `<div class="news-list saved-list">${items.map(newsCard).join("")}</div>` : '<div class="empty-state"><span>◇</span><h2>保存した情報はありません</h2><p>「あなた向けの情報」の◇を押すと、ここに追加されます。</p></div>'}</section>`;
}

function render() {
  content.innerHTML = ({ today: renderToday, schedule: renderSchedule, import: renderImport, saved: renderSaved })[state.tab]();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.tab) return setTab(target.dataset.tab);
  if (target.dataset.save) return toggleSaved(Number(target.dataset.save));
  const action = target.dataset.action;
  if (action === "choose-image") { state.importStep = 1; render(); }
  if (action === "confirm-import") { state.importStep = 2; render(); }
  if (action === "reset-import") { state.importStep = 0; render(); }
  if (action === "view-schedule") { state.importStep = 0; setTab("schedule"); }
  if (action === "route") showToast("地図案内は次のMVPで接続予定です");
  if (action === "library") showToast("中央図書館の詳細は次のMVPで追加予定です");
  if (action === "more") showToast("この機能は次の検証で追加予定です");
});

render();
