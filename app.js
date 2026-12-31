const KEY = "tdr-hotel-alert-searches-v1";

const form = document.getElementById("searchForm");
const list = document.getElementById("savedList");
const count = document.getElementById("count");
const dateInput = document.getElementById("date");
const hotelInput = document.getElementById("hotel");
const roomInput = document.getElementById("roomType");

dateInput.min = new Date().toISOString().slice(0, 10);

// ホテルごとの客室タイプ
const ROOM_TYPES = {
  "東京ディズニーランドホテル": [
    "スタンダード・スーペリアルーム",
    "スタンダード・スーペリアアルコーヴルーム",
    "スタンダード・スーペリアルーム（パークビュー）",
    "スタンダード・スーペリアアルコーヴルーム（パークビュー）",
    "スタンダード・スーペリアルーム（パークグランドビュー）",
    "スタンダード・デラックスルーム",
    "スタンダード・ファミリールーム",
    "キャラクタールーム・ティンカーベル",
    "キャラクタールーム・ふしぎの国のアリス",
    "キャラクタールーム・美女と野獣",
    "キャラクタールーム・シンデレラ",
    "コンシェルジュ・スーペリアルーム",
    "コンシェルジュ・スーペリアアルコーヴルーム",
    "コンシェルジュ・スーペリアルーム（パークビュー）",
    "コンシェルジュ・スーペリアルーム（パークグランドビュー）",
    "コンシェルジュ・バルコニールーム",
    "コンシェルジュ・タレットルーム",
    "コンシェルジュ・ディズニーシンデレラルーム",
    "コンシェルジュ・ディズニーシンデレラルーム（パークビュー）",
    "コンシェルジュ・ファミリールーム",
    "スイートルーム"
  ],

  "東京ディズニーシー・ホテルミラコスタ": [
    "トスカーナ・サイド スーペリアルーム",
    "トスカーナ・サイド カピターノ・ミッキー・スーペリアルーム",
    "ヴェネツィア・サイド スーペリアルーム",
    "ヴェネツィア・サイド トリプルルーム",
    "ヴェネツィア・サイド テラスルーム",
    "ポルト・パラディーゾ・サイド スーペリアルーム（パーシャルビュー）",
    "ポルト・パラディーゾ・サイド スーペリアルーム（ピアッツァビュー）",
    "ポルト・パラディーゾ・サイド スーペリアルーム（ピアッツァグランドビュー）",
    "ポルト・パラディーゾ・サイド スーペリアルーム（ハーバービュー）",
    "ポルト・パラディーゾ・サイド バルコニールーム（ピアッツァビュー）",
    "ポルト・パラディーゾ・サイド バルコニールーム（ハーバービュー）",
    "ポルト・パラディーゾ・サイド テラスルーム（ピアッツァビュー）",
    "ポルト・パラディーゾ・サイド テラスルーム（ハーバービュー）",
    "ポルト・パラディーゾ・サイド ハーバールーム",
    "ポルト・パラディーゾ・サイド ポルト・パラディーゾ・スイート",
    "ミラコスタ・スイート",
    "イル・マニーフィコ・スイート",
    "スペチアーレ・ルーム＆スイート"
  ],

  "ディズニーアンバサダーホテル": [
    "スタンダードルーム",
    "スーペリアルーム",
    "デラックスルーム",
    "トリプルルーム",
    "パームガーデンビュールーム",
    "パームガーデンビュールーム（アクセシブル）",
    "ミッキーマウスルーム",
    "ミニーマウスルーム",
    "ドナルドダックルーム",
    "チップとデールルーム",
    "スティッチルーム",
    "ファンタジア・スイート",
    "ミッキーズ・ペントハウス・スイート"
  ],

  "東京ディズニーリゾート・トイ・ストーリーホテル": [
    "スタンダードルーム",
    "スタンダードルーム（スクエアビュー）",
    "スタンダードルーム（ベイビュー）",
    "スタンダードルーム（パーシャルビュー）",
    "スーペリアルーム",
    "スーペリアルーム（スクエアビュー）",
    "スーペリアルーム（ベイビュー）",
    "アクセシブルルーム",
    "アクセシブルルーム（スクエアビュー）"
  ],

  "東京ディズニーシー・ファンタジースプリングスホテル": [
    "ファンタジーシャトー スーペリア・アルコーヴルーム",
    "ファンタジーシャトー スーペリアルーム",
    "ファンタジーシャトー デラックス・アルコーヴルーム",
    "ファンタジーシャトー デラックスルーム",
    "ファンタジーシャトー デラックス・バルコニールーム",
    "ファンタジーシャトー デラックス・テラスルーム",
    "ファンタジーシャトー デラックス・アクセシブルルーム",
    "ファンタジーシャトー スーペリア・アクセシブルルーム",
    "ファンタジーシャトー アルコーヴルーム",
    "グランドシャトー ラグジュアリー・アルコーヴルーム",
    "グランドシャトー ラグジュアリー・テラスルーム",
    "グランドシャトー ラグジュアリー・アルコーヴルーム（パークビュー）",
    "グランドシャトー テラス＆アルコーヴルーム"
  ],

  "東京ディズニーセレブレーションホテル": [
    "ウィッシュ スタンダードルーム",
    "ウィッシュ スタンダードルーム（ガーデンサイド）",
    "ウィッシュ スタンダードルーム（オーシャンサイド）",
    "ウィッシュ スタンダードルーム（アクセシブル）",
    "ウィッシュ トリプルルーム",
    "ウィッシュ クインテットルーム",
    "ディスカバー スタンダードルーム",
    "ディスカバー スタンダードルーム（ガーデンサイド）",
    "ディスカバー スタンダードルーム（オーシャンサイド）",
    "ディスカバー スタンダードルーム（アクセシブル）",
    "ディスカバー トリプルルーム",
    "ディスカバー クインテットルーム"
  ]
};

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function save(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  render();
  updateCalendarSearch();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// ホテル変更時に部屋タイプを切り替える
function updateRoomTypes() {
  const hotel = hotelInput.value;
  const rooms = ROOM_TYPES[hotel] || [];

  roomInput.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = rooms.length
    ? "部屋タイプを選択してください"
    : "選択できる部屋タイプがありません";

  roomInput.appendChild(first);

  rooms.forEach(room => {
    const option = document.createElement("option");
    option.value = room;
    option.textContent = room;
    roomInput.appendChild(option);
  });

  roomInput.disabled = rooms.length === 0;
  roomInput.required = rooms.length > 0;
}

hotelInput.addEventListener("change", updateRoomTypes);
updateRoomTypes();

// 保存済み条件の表示
function render() {
  const items = load();

  count.textContent = items.length + "件";

  if (!items.length) {
    list.innerHTML =
      '<p class="empty">まだ条件が保存されていません。</p>';
    return;
  }

  list.innerHTML = items.map((x, i) => `
    <article class="saved-item">
      <strong>${esc(x.hotel)}</strong>
      <p>
        部屋タイプ：${esc(x.roomType || "未設定")}<br>
        チェックイン：${esc(x.date)} ／ ${x.nights}泊<br>
        人数：大人${x.adults}名・子ども${x.children}名
      </p>
      <div class="actions">
        <button class="check" data-open="${i}">
          公式サイトで確認 ↗
        </button>
        <button class="delete" data-delete="${i}">
          削除
        </button>
      </div>
    </article>
  `).join("");
}

// 検索条件を保存
form.addEventListener("submit", e => {
  e.preventDefault();

  const item = {
    hotel: hotelInput.value,
    roomType: roomInput.value,
    date: dateInput.value,
    nights: +document.getElementById("nights").value,
    adults: +document.getElementById("adults").value,
    children: +document.getElementById("children").value
  };

  if (ROOM_TYPES[item.hotel] && !item.roomType) {
    alert("部屋タイプを選択してください。");
    return;
  }

  const items = load();
  items.unshift(item);
  save(items);

  form.reset();

  document.getElementById("nights").value = 1;
  document.getElementById("adults").value = 2;
  document.getElementById("children").value = 0;

  dateInput.min = new Date().toISOString().slice(0, 10);
  updateRoomTypes();
});

// 保存済み条件の操作
list.addEventListener("click", e => {
  const open = e.target.closest("[data-open]");
  const del = e.target.closest("[data-delete]");

  if (open) {
    window.open(
      "https://reserve.tokyodisneyresort.jp/",
      "_blank",
      "noopener"
    );
  }

  if (del) {
    const items = load();
    items.splice(+del.dataset.delete, 1);
    save(items);
  }
});

// Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(() => {});
  });
}

render();
const AVAILABILITY_KEY = "tdr-hotel-alert-availability-v1";

const calendarSearch = document.getElementById("calendarSearch");
const calendarMonth = document.getElementById("calendarMonth");
const calendarGrid = document.getElementById("availabilityCalendar");

let currentMonth = new Date();
currentMonth.setDate(1);

function loadAvailability() {
  try {
    return JSON.parse(localStorage.getItem(AVAILABILITY_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveAvailability(data) {
  localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(data));
}

function getSearchKey(item) {
  return [
    item.hotel,
    item.roomType,
    item.date,
    item.nights,
    item.adults,
    item.children
  ].join("|");
}

function updateCalendarSearch() {
  const items = load();
  const previous = calendarSearch.value;

  calendarSearch.innerHTML =
    '<option value="">検索条件を選択してください</option>';

  items.forEach((item, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent =
      item.hotel + " ／ " + (item.roomType || "部屋タイプ未設定") +
      " ／ " + item.date;
    calendarSearch.appendChild(option);
  });

  if (items[Number(previous)] && previous !== "") {
    calendarSearch.value = previous;
  }

  renderCalendar();
}

function renderCalendar() {
  if (!calendarSearch || !calendarMonth || !calendarGrid) return;

  const items = load();
  const selectedIndex = calendarSearch.value;

  if (selectedIndex === "" || !items[Number(selectedIndex)]) {
    calendarMonth.textContent = "検索条件を選択してください";
    calendarGrid.innerHTML = "";
    return;
  }

  const item = items[Number(selectedIndex)];
  const key = getSearchKey(item);
  const availability = loadAvailability()[key] || {};

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  calendarMonth.textContent =
    year + "年" + (month + 1) + "月";

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

  let html = weekdays.map(day =>
    <div class="calendar-weekday">${day}</div>
  ).join("");

  for (let i = 0; i < firstDay; i++) {
    html += "<div></div>";
  }

  for (let day = 1; day <= lastDate; day++) {
    const date =
      year + "-" +
      String(month + 1).padStart(2, "0") + "-" +
      String(day).padStart(2, "0");

    const record = availability[date];
    let status = "未登録";
    let className = "unknown";

    if (record) {
      if (record.status === "満室") {
        status = "満室";
        className = "soldout";
      } else if (record.status === "未確認") {
        status = "未確認";
        className = "unknown";
      } else {
        status = record.status;
        className = "available";
      }
    }

    html +=       <button type="button"         class="calendar-day ${className}"         data-date="${date}">         <span class="day-number">${day}</span>         <span class="day-status">${esc(status)}</span>         <span class="day-price">           ${record && record.price ? Number(record.price).toLocaleString() + "円" : ""}         </span>       </button>    ;
  }

  calendarGrid.innerHTML = html;
}

calendarSearch.addEventListener("change", () => {
  renderCalendar();
});

document.getElementById("prevMonth").addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() - 1);
  renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() + 1);
  renderCalendar();
});

calendarGrid.addEventListener("click", e => {
  const button = e.target.closest("[data-date]");
  if (!button) return;

  const items = load();
  const item = items[Number(calendarSearch.value)];
  if (!item) return;

  const date = button.dataset.date;
  const key = getSearchKey(item);

  const allData = loadAvailability();
  if (!allData[key]) allData[key] = {};

  const current = allData[key][date] || {};

  const status = prompt(
    "空室状況を入力してください。\n\n" +
    "0：満室\n" +
    "1：1室\n" +
    "2：2室\n" +
    "3：3室以上\n" +
    "4：未確認",
    current.status === "満室" ? "0" :
    current.status === "1室" ? "1" :
    current.status === "2室" ? "2" :
    current.status === "3室以上" ? "3" :
    current.status === "未確認" ? "4" : ""
  );

  if (status === null) return;

  const statusMap = {
    "0": "満室",
    "1": "1室",
    "2": "2室",
    "3": "3室以上",
    "4": "未確認"
  };

  if (!Object.prototype.hasOwnProperty.call(statusMap, status)) {
    alert("0〜4の数字で入力してください。");
    return;
  }

  const price = prompt(
    "料金を入力してください（円）。\n料金が不明なら空欄でOKです。",
    current.price || ""
  );

  if (price === null) return;

  if (price !== "" && (!/^\d+$/.test(price) || Number(price) <= 0)) {
    alert("料金は半角数字で入力してください。");
    return;
  }

  allData[key][date] = {
    status: statusMap[status],
    price: price === "" ? "" : Number(price)
  };

  saveAvailability(allData);
  renderCalendar();
});

updateCalendarSearch();

