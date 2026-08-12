const GROUPS={
  "Ⅰ群":["S1-14","S1-15"],
  "Ⅱ群":["S1-16","S1-17","S1-18"],
  "Ⅲ群":["S1-19","S1-20","S1-21(1)","S1-21(2)"],
  "Ⅳ群":["S1-22","S1-23"],
  "Ⅴ群":["S1-24"],
  "Ⅵ群":["S1-25","S1-26","S1-27"]
};
const TIMES={1:["8:40","10:10"],2:["10:30","12:00"],3:["13:00","14:30"],4:["14:50","16:20"],5:["16:40","18:10"]};
const DAYS=["月","火","水","木","金"];
const ALL_CLASSES=Object.values(GROUPS).flat();
const C=(id,name,term,day,period,classes,room,teacher,type="指定",note="",code="")=>({id,name,term,day,period:Array.isArray(period)?period:[period],classes,room,teacher,type,note,code});
const courses=[
  C("26531016","微分積分学Ⅰ","前期","月",1,["S1-14"],"2306","松坂 俊輝","指定","","26531016"),
  C("26531017","微分積分学Ⅰ","前期","月",1,["S1-15"],"1303","森下 昌紀","指定","","26531017"),
  C("26531036","図形科学Ⅰ","春学期","月",1,["S1-16"],"2210","安東 潤","指定"),
  C("26531037","図形科学Ⅰ","春学期","月",1,["S1-17"],"2201","武石 直樹","指定"),
  C("26531038","図形科学Ⅰ","春学期","月",1,["S1-18"],"2202","佐久間 臣耶","指定"),
  C("26531027","無機物質化学Ⅰ","春学期","月",1,["S1-19","S1-20","S1-21(1)","S1-21(2)"],"2403","佐伯 龍聖","指定"),
  C("26531029","無機物質化学Ⅱ","夏学期","月",1,["S1-19","S1-20","S1-21(1)","S1-21(2)"],"2403","佐伯 龍聖","指定"),
  C("26531028","無機物質化学Ⅰ","春学期","月",1,["S1-22","S1-23"],"2407","藤井 進","指定"),
  C("26531018","微分積分学Ⅰ","前期","月",1,["S1-24","S1-25"],"2305","樋上 和弘","指定"),
  C("26531019","微分積分学Ⅰ","前期","月",1,["S1-26","S1-27"],"2304","大津 幸男","指定"),
  C("26531115","微分積分学Ⅰ","前期","月",2,["S1-16","S1-17"],"2307","翁 林","本人確認","クラス割掲示で担当を確認してください"),
  C("26531116","微分積分学Ⅰ","前期","月",2,["S1-17","S1-18"],"1402→2305","竹田 雄一郎","本人確認","クラス割掲示で担当を確認してください"),
  C("26531215","微分積分学Ⅰ","前期","月",3,["S1-22","S1-23"],"2306","樋上 和弘","指定"),
  C("26531123","図形科学Ⅰ","春学期","月",2,["S1-24"],"1303","志賀 勉","指定"),
  C("26531122","図形科学Ⅱ","夏学期","月",2,["S1-24"],"1303","志賀 勉","指定"),
  C("26531217","空間表現実習Ⅰ","前期","月",[3,4],["S1-24"],"製図室","志賀 勉","指定","3・4限連続"),
  C("26533220","線形代数学Ⅰ","前期","水",3,["S1-24","S1-25"],"2306","松井 卓","指定"),
  C("26533221","線形代数学Ⅰ","前期","水",3,["S1-26","S1-27"],"2305","溝口 佳寛","指定"),
  C("26533225","力学基礎","前期","水",3,["S1-14"],"2208","木原 尚","本人確認","クラス割掲示を確認してください"),
  C("26533226","力学基礎","前期","水",3,["S1-15"],"1402","外本 伸治","本人確認","クラス割掲示を確認してください"),
  C("26532018","力学基礎","前期","火",1,["S1-18"],"2204","井上 元ほか","指定"),
  C("26534119","力学基礎","前期","木",2,["S1-21(1)","S1-21(2)"],"2207","井上 卓見","指定"),
  C("26534120","力学基礎","前期","木",2,["S1-27"],"1403","田原 健二","指定"),
  C("26534121","図形科学Ⅰ","春学期","木",2,["S1-14"],"2305","本田 博之","指定"),
  C("26534122","図形科学Ⅰ","春学期","木",2,["S1-15"],"2306","佐藤 辰郎","指定"),
  C("26534123","図形科学Ⅰ","春学期","木",2,["S1-25"],"2215","八木 和行","指定"),
  C("26534124","図形科学Ⅰ","春学期","木",2,["S1-26"],"2216","佐久間 臣耶","指定"),
  C("26534255","学術英語・アカデミックリテラシー","夏学期","木",3,["S1-14"],"2107","志水 俊広","指定"),
  C("26534256","学術英語・アカデミックリテラシー","夏学期","木",3,["S1-15"],"2203","大津 隆広","指定"),
  C("eng1618","学術英語・インタラクション","前期","木",3,["S1-16","S1-17","S1-18"],"複数候補","クラス割掲示で確認","本人確認","担当教員・教室を学内掲示で選択してください"),
  C("eng1920","学術英語・インタラクション","前期","月",4,["S1-19","S1-20"],"複数候補","クラス割掲示で確認","本人確認","担当教員・教室を学内掲示で選択してください"),
  C("eng21","学術英語・インタラクション","前期","月",3,["S1-21(1)","S1-21(2)"],"複数候補","クラス割掲示で確認","本人確認","担当教員・教室を学内掲示で選択してください"),
  C("eng2527","学術英語・インタラクション","前期","月",2,["S1-25","S1-26","S1-27"],"複数候補","クラス割掲示で確認","本人確認","担当教員・教室を学内掲示で選択してください"),
  C("26534154","学術英語・アカデミックリテラシー","春学期","木",2,["S1-24"],"2209","吉村 理一","指定"),
  C("26535154","学術英語・アカデミックリテラシー","夏学期","金",2,["S1-19"],"2108","担当教員","指定"),
  C("26535156","学術英語・アカデミックリテラシー","夏学期","金",2,["S1-20"],"2215","担当教員","指定"),
  C("26532202","サイバーセキュリティ基礎論","春学期","火",3,["S1-22"],"2404","末廣 大貴","指定"),
  C("26532201","サイバーセキュリティ基礎論","春学期","火",3,["S1-23"],"2304","西郷 浩人","指定"),
  C("26531106","人間・社会・文化A","春学期","月",2,ALL_CLASSES,"2407","忠 聡太","選択候補","A表上の履修可能枠と事前申請を必ず確認","26531106"),
  C("26531107","人間・社会・文化B","夏学期","月",2,ALL_CLASSES,"2407","忠 聡太","選択候補","A表上の履修可能枠と抽選結果を必ず確認","26531107")
];
const news=[
 {id:1,tag:"重要",title:"Qdayの履修情報は正式登録ではありません",detail:"履修はCampusmate-J・Moodle・公式資料で最終確認してください",source:"Qday",urgent:true},
 {id:2,tag:"公式",title:"2026年度 基幹教育A表・B表を確認できます",detail:"授業追加画面の下部に公式資料へのリンクがあります",source:"九州大学基幹教育院"},
 {id:3,tag:"MVP",title:"工学部15クラスの選択に対応",detail:"まず確認済み初期データから時間割を作れます",source:"Qday"}
];
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const state={tab:"today",term:"前期",query:"",filter:"all",profile:load("qday-profile",{year:"2026",group:"Ⅰ群",className:"S1-14"}),added:load("qday-courses",[]),saved:load("qday-saved",[])};
const content=document.querySelector("#content");
const esc=v=>String(v).replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
function persist(){localStorage.setItem("qday-profile",JSON.stringify(state.profile));localStorage.setItem("qday-courses",JSON.stringify(state.added));}
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2400)}
function setTab(tab){state.tab=tab;document.querySelectorAll("nav [data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));render();scrollTo({top:0,behavior:"smooth"})}
function termOverlaps(a,b){if(a===b)return true;const sets={"前期":["春学期","夏学期"],"後期":["秋学期","冬学期"]};return(sets[a]||[]).includes(b)||(sets[b]||[]).includes(a)}
function getCourse(id){return courses.find(c=>c.id===id)}
function conflicts(course){return state.added.map(getCourse).filter(Boolean).filter(c=>termOverlaps(c.term,course.term)&&c.day===course.day&&c.period.some(p=>course.period.includes(p)))}
function addCourse(id){const c=getCourse(id);if(!c||state.added.includes(id))return;const hit=conflicts(c);if(hit.length){toast(`${hit[0].name}と時間が重なっています`);return}state.added.push(id);persist();render();toast(`${c.name}を追加しました`)}
function removeCourse(id){state.added=state.added.filter(x=>x!==id);persist();render();toast("時間割から削除しました")}
function saveProfile(group,className){state.profile={year:"2026",group,className};state.added=state.added.filter(id=>getCourse(id)?.classes.includes(className));persist()}
function badge(type){const cls=type==="指定"?"required":"";return `<span class="tag ${cls}">${esc(type)}</span>`}
function renderToday(){const today="水";const todays=state.added.map(getCourse).filter(c=>c&&c.day===today).sort((a,b)=>a.period[0]-b.period[0]);const next=todays[0];return `<section class="greeting"><p class="eyebrow">QDAY・2026 SAMPLE</p><h1>おはよう、九大生。</h1><p>${esc(state.profile.group)}・${esc(state.profile.className)}の今日を確認しよう。</p></section>${next?`<section class="next-class-card"><div class="card-label">今日の最初の授業</div><div class="next-class-main"><div class="time-block"><strong>${TIMES[next.period[0]][0]}</strong><span>${next.period.join("・")}限</span></div><div class="class-info"><h2>${esc(next.name)}</h2><p>${esc(next.room)}</p></div></div></section>`:`<div class="notice"><strong>まだ今日の授業がありません</strong>授業追加から公式データを選んで時間割を作れます。</div>`}<section class="section"><div class="section-heading"><div><p class="eyebrow">TODAY</p><h2>今日の授業</h2></div><button class="text-link" data-tab="schedule">時間割を見る</button></div>${todays.length?`<div class="timeline">${todays.map(c=>`<div class="lesson"><div class="lesson-time"><strong>${TIMES[c.period[0]][0]}</strong><span>${TIMES[c.period.at(-1)][1]}</span></div><div class="lesson-line"><span class="timeline-dot"></span></div><div class="lesson-content"><span>${c.period.join("・")}限・${esc(c.term)}</span><h3>${esc(c.name)}</h3><p>${esc(c.room)}</p></div></div>`).join("")}</div>`:`<div class="empty-state"><span>▦</span><h2>水曜日の授業は未登録です</h2><button class="primary" data-tab="catalog">授業を追加</button></div>`}</section><section class="section"><div class="section-heading"><div><p class="eyebrow">FOR YOU</p><h2>あなた向けの情報</h2></div></div><div class="news-list">${news.map(newsCard).join("")}</div></section>`}
function newsCard(n){const saved=state.saved.includes(n.id);return `<article class="news-card"><div class="news-tag ${n.urgent?"urgent":""}">${n.tag}</div><div class="news-copy"><h3>${n.title}</h3><p>${n.detail}</p><small>${n.source}</small></div><button class="save-button ${saved?"saved":""}" data-save="${n.id}">${saved?"◆":"◇"}</button></article>`}
function renderGrid(){let html=`<div></div>${DAYS.map(d=>`<strong>${d}</strong>`).join("")}`;for(let p=1;p<=5;p++){html+=`<div class="grid-row"><span class="period-label">${p}</span>`;for(const d of DAYS){const list=state.added.map(getCourse).filter(c=>c&&c.day===d&&c.period.includes(p)&&termOverlaps(c.term,state.term));html+=list.length?`<button class="class-cell ${list[0].type==="本人確認"?"pending":""}" data-course-detail="${list[0].id}">${esc(list.map(c=>c.name).join(" / "))}</button>`:`<button class="empty-cell" data-tab="catalog">＋</button>`}html+=`</div>`}return html}
function renderSchedule(){return `<section class="page-section"><p class="eyebrow">MY TIMETABLE</p><h1>時間割</h1><p class="page-lead">${esc(state.profile.group)}・${esc(state.profile.className)}／端末内に保存</p><div class="term-tabs">${["前期","春学期","夏学期","後期","秋学期","冬学期"].map(t=>`<button data-term="${t}" class="${state.term===t?"active":""}">${t}</button>`).join("")}</div><div class="week-wrap"><div class="week-grid">${renderGrid()}</div></div><div class="notice warn"><strong>大学への正式な履修登録ではありません</strong>Qdayは計画・確認用です。Campusmate-J、Moodle、A表・B表で最終確認してください。</div><div class="schedule-tools"><button class="secondary" data-action="profile">群・クラスを変更</button><button class="primary" data-tab="catalog">授業を追加</button></div></section>`}
function eligibleCourses(){return courses.filter(c=>c.classes.includes(state.profile.className)).filter(c=>!state.query||`${c.name}${c.teacher}${c.code}`.toLowerCase().includes(state.query.toLowerCase())).filter(c=>state.filter==="all"||c.type===state.filter)}
function courseCard(c){const added=state.added.includes(c.id);const hit=!added?conflicts(c):[];return `<article class="course-card"><div class="course-head">${badge(c.type)}<span class="tag">${esc(c.term)}</span>${c.code?`<span class="tag">${esc(c.code)}</span>`:""}</div><h3>${esc(c.name)}</h3><div class="course-meta">${esc(c.day)}曜 ${c.period.join("・")}限（${TIMES[c.period[0]][0]}〜${TIMES[c.period.at(-1)][1]}）<br>${esc(c.room)} ／ ${esc(c.teacher)}</div>${c.note?`<p class="course-note">${esc(c.note)}</p>`:""}${hit.length?`<div class="conflict">⚠ ${esc(hit[0].name)}と同じ時間です。先に時間割から削除してください。</div>`:""}<div class="course-actions"><button class="secondary" data-course-detail="${c.id}">詳細</button>${added?`<button class="danger-button" data-remove-course="${c.id}">削除</button>`:`<button class="primary" data-add-course="${c.id}" ${hit.length?"disabled":""}>Qdayに追加</button>`}</div></article>`}
function renderCatalog(){const list=eligibleCourses();return `<section class="page-section"><p class="eyebrow">2026 COURSE CATALOG</p><h1>授業を追加</h1><p class="page-lead">自分の群・クラスに関係する確認済み初期データから選べます。</p><div class="selector-card"><div class="selector-grid"><div class="field"><label>学科群</label><select id="group-select">${Object.keys(GROUPS).map(g=>`<option ${g===state.profile.group?"selected":""}>${g}</option>`).join("")}</select></div><div class="field"><label>クラス</label><select id="class-select">${GROUPS[state.profile.group].map(c=>`<option ${c===state.profile.className?"selected":""}>${c}</option>`).join("")}</select></div><div class="field full"><label>科目名・講義コードで検索</label><input id="course-search" type="search" value="${esc(state.query)}" placeholder="例：微分積分学Ⅰ"></div></div></div><div class="term-tabs"><button class="filter-chip ${state.filter==="all"?"active":""}" data-filter="all">すべて</button>${["指定","選択候補","本人確認"].map(f=>`<button class="filter-chip ${state.filter===f?"active":""}" data-filter="${f}">${f}</button>`).join("")}</div><div class="summary-row"><strong>${list.length}件の候補</strong><span>${state.added.length}件を追加済み</span></div><div class="catalog-list">${list.length?list.map(courseCard).join(""):`<div class="empty-state"><span>⌕</span><h2>該当する授業がありません</h2><p>検索条件を変えてください。</p></div>`}</div><div class="source-links"><strong>公式資料</strong><br><a href="https://www.artsci.kyushu-u.ac.jp/campus_life/course.html" target="_blank" rel="noopener">九州大学 基幹教育・履修資料</a><br><a href="https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026_jikan_tableA_20260414.pdf" target="_blank" rel="noopener">2026年度 A表</a> ／ <a href="https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026z_jikan_tableB_20260616.pdf" target="_blank" rel="noopener">前期 B表</a> ／ <a href="https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026k_jikan_tableB_20260401.pdf" target="_blank" rel="noopener">後期 B表</a><br>資料更新日：前期B表 2026-06-16／後期B表 2026-04-01</div></section>`}
function renderSaved(){const items=news.filter(n=>state.saved.includes(n.id));return `<section class="page-section"><p class="eyebrow">SAVED</p><h1>あとで見る</h1><p class="page-lead">重要情報を端末内に保存します。</p>${items.length?`<div class="news-list">${items.map(newsCard).join("")}</div>`:`<div class="empty-state"><span>◇</span><h2>保存した情報はありません</h2></div>`}</section>`}
function showProfile(){document.querySelector("#dialog").innerHTML=`<div class="dialog"><h2>履修プロフィール</h2><p>クラスを変えると、別クラス向けに追加済みの授業は時間割から外れます。</p><div class="selector-grid"><div class="field"><label>学科群</label><select id="dialog-group">${Object.keys(GROUPS).map(g=>`<option ${g===state.profile.group?"selected":""}>${g}</option>`).join("")}</select></div><div class="field"><label>クラス</label><select id="dialog-class">${GROUPS[state.profile.group].map(c=>`<option ${c===state.profile.className?"selected":""}>${c}</option>`).join("")}</select></div></div><div class="dialog-actions"><button class="secondary" data-action="close-dialog">キャンセル</button><button class="primary" data-action="save-profile">保存</button></div></div>`}
function showCourse(c){document.querySelector("#dialog").innerHTML=`<div class="dialog"><div class="course-head">${badge(c.type)}<span class="tag">${c.term}</span></div><h2>${esc(c.name)}</h2><p>${esc(c.day)}曜 ${c.period.join("・")}限<br>教室：${esc(c.room)}<br>担当：${esc(c.teacher)}${c.code?`<br>講義コード：${esc(c.code)}`:""}</p>${c.note?`<div class="notice warn">${esc(c.note)}</div>`:""}<div class="dialog-actions"><button class="secondary" data-action="close-dialog">閉じる</button>${state.added.includes(c.id)?`<button class="danger-button" data-remove-course="${c.id}">削除</button>`:`<button class="primary" data-add-course="${c.id}">追加</button>`}</div></div>`}
function render(){content.innerHTML=({today:renderToday,schedule:renderSchedule,catalog:renderCatalog,saved:renderSaved})[state.tab]();}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.tab)return setTab(b.dataset.tab);if(b.dataset.save){const id=Number(b.dataset.save);state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];localStorage.setItem("qday-saved",JSON.stringify(state.saved));return render()}if(b.dataset.term){state.term=b.dataset.term;return render()}if(b.dataset.filter){state.filter=b.dataset.filter;return render()}if(b.dataset.addCourse){addCourse(b.dataset.addCourse);document.querySelector("#dialog").innerHTML="";return}if(b.dataset.removeCourse){removeCourse(b.dataset.removeCourse);document.querySelector("#dialog").innerHTML="";return}if(b.dataset.courseDetail)return showCourse(getCourse(b.dataset.courseDetail));const a=b.dataset.action;if(a==="profile")showProfile();if(a==="close-dialog")document.querySelector("#dialog").innerHTML="";if(a==="save-profile"){saveProfile(document.querySelector("#dialog-group").value,document.querySelector("#dialog-class").value);document.querySelector("#dialog").innerHTML="";render();toast("履修プロフィールを保存しました")}if(a==="more")toast("その他の機能は次のMVPで追加予定です")});
document.addEventListener("change",e=>{if(e.target.id==="group-select"){saveProfile(e.target.value,GROUPS[e.target.value][0]);render()}if(e.target.id==="class-select"){saveProfile(state.profile.group,e.target.value);render()}if(e.target.id==="dialog-group"){document.querySelector("#dialog-class").innerHTML=GROUPS[e.target.value].map(c=>`<option>${c}</option>`).join("")}});
document.addEventListener("input",e=>{if(e.target.id==="course-search"){state.query=e.target.value;const list=eligibleCourses();document.querySelector(".summary-row strong").textContent=`${list.length}件の候補`;document.querySelector(".catalog-list").innerHTML=list.length?list.map(courseCard).join(""):`<div class="empty-state"><span>⌕</span><h2>該当する授業がありません</h2></div>`}});
render();
