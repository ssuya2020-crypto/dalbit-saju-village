/* =========================================================
   사주 운세 마을 — app.js
   달빛 아래, 오늘의 이야기
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- 기본 상수 ---------------- */
  var STEMS = [
    { h: "甲", k: "갑", el: "mok" }, { h: "乙", k: "을", el: "mok" },
    { h: "丙", k: "병", el: "hwa" }, { h: "丁", k: "정", el: "hwa" },
    { h: "戊", k: "무", el: "to" }, { h: "己", k: "기", el: "to" },
    { h: "庚", k: "경", el: "geum" }, { h: "辛", k: "신", el: "geum" },
    { h: "壬", k: "임", el: "su" }, { h: "癸", k: "계", el: "su" }
  ];
  var BRANCHES = [
    { h: "子", k: "자", el: "su", animal: "쥐" }, { h: "丑", k: "축", el: "to", animal: "소" },
    { h: "寅", k: "인", el: "mok", animal: "호랑이" }, { h: "卯", k: "묘", el: "mok", animal: "토끼" },
    { h: "辰", k: "진", el: "to", animal: "용" }, { h: "巳", k: "사", el: "hwa", animal: "뱀" },
    { h: "午", k: "오", el: "hwa", animal: "말" }, { h: "未", k: "미", el: "to", animal: "양" },
    { h: "申", k: "신", el: "geum", animal: "원숭이" }, { h: "酉", k: "유", el: "geum", animal: "닭" },
    { h: "戌", k: "술", el: "to", animal: "개" }, { h: "亥", k: "해", el: "su", animal: "돼지" }
  ];
  var EL = {
    mok: { k: "목", h: "木", color: "#7fae6f" },
    hwa: { k: "화", h: "火", color: "#dd6a5a" },
    to: { k: "토", h: "土", color: "#c99a45" },
    geum: { k: "금", h: "金", color: "#9aa3b2" },
    su: { k: "수", h: "水", color: "#5b8fb0" }
  };
  var EL_ORDER = ["mok", "hwa", "to", "geum", "su"];
  var GEN = { mok: "hwa", hwa: "to", to: "geum", geum: "su", su: "mok" }; // 상생
  var OVERCOME = { mok: "to", to: "su", su: "hwa", hwa: "geum", geum: "mok" }; // 상극
  var WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];
  var HOUR_BRANCH = ["자시", "축시", "인시", "묘시", "진시", "사시", "오시", "미시", "신시", "유시", "술시", "해시"];

  /* ---------------- 음력 데이터 (1900~2049, 한국천문연구원 기준) ---------------- */
  var LUNAR_INFO = [
    0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
    0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x0da95, 0x0b550, 0x056a0, 0x0ada2, 0x095d0, 0x04bb7,
    0x049b0, 0x0a4b0, 0x0b4b5, 0x06a90, 0x0ad40, 0x0bb54, 0x02b60, 0x095b0, 0x05372, 0x04970,
    0x06566, 0x0e4a0, 0x0ea50, 0x16a95, 0x05b50, 0x02b60, 0x18ae3, 0x092e0, 0x1c8d7, 0x0c950,
    0x0d4a0, 0x1d8a6, 0x0b690, 0x056d0, 0x125b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0d557,
    0x0b4a0, 0x0b550, 0x15555, 0x04db0, 0x025b0, 0x18573, 0x052b0, 0x0a9b8, 0x06950, 0x06aa0,
    0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05270, 0x07263, 0x0d950, 0x06b57, 0x056a0,
    0x09ad0, 0x04dd5, 0x04ae0, 0x0a4e0, 0x0d4d4, 0x0d250, 0x0d598, 0x0b540, 0x0d6a0, 0x195a6,
    0x095b0, 0x049b0, 0x0a9b4, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0b756, 0x02b60, 0x095b0,
    0x04b75, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06d98, 0x05ad0, 0x02b60, 0x096e5, 0x092e0,
    0x0c960, 0x0e954, 0x0d4a0, 0x0da50, 0x07552, 0x056c0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
    0x0a950, 0x0b4a0, 0x1b4a3, 0x0b550, 0x055d9, 0x04ba0, 0x0a5b0, 0x05575, 0x052b0, 0x0a950,
    0x0b954, 0x06aa0, 0x0ad50, 0x06b52, 0x04b60, 0x0a6e6, 0x0a570, 0x05270, 0x06a65, 0x0d930,
    0x05aa0, 0x0b6a3, 0x096d0, 0x04afb, 0x04ae0, 0x0a4d0, 0x1d0d6, 0x0d250, 0x0d520, 0x0dd45,
    0x0b6a0, 0x096d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0b250, 0x1b255, 0x06d40, 0x0ada0
  ];
  var LUNAR_BASE = Date.UTC(1900, 0, 31); // 음력 1900-01-01

  function leapMonthOf(y) { return LUNAR_INFO[y - 1900] & 0xf; }
  function leapDaysOf(y) { return leapMonthOf(y) ? ((LUNAR_INFO[y - 1900] & 0x10000) ? 30 : 29) : 0; }
  function monthDaysOf(y, m) { return (LUNAR_INFO[y - 1900] & (0x10000 >> m)) ? 30 : 29; }
  function lunarYearDays(y) {
    var sum = 348, i;
    for (i = 0x8000; i > 0x8; i >>= 1) { sum += (LUNAR_INFO[y - 1900] & i) ? 1 : 0; }
    return sum + leapDaysOf(y);
  }
  function dayDiff(y, m, d) { return Math.round((Date.UTC(y, m - 1, d) - LUNAR_BASE) / 86400000); }

  function solar2lunar(y, m, d) {
    if (y < 1900 || y > 2049) return null;
    var offset = dayDiff(y, m, d);
    if (offset < 0) return null;
    var i, temp = 0;
    for (i = 1900; i < 2050 && offset > 0; i++) { temp = lunarYearDays(i); offset -= temp; }
    if (offset < 0) { offset += temp; i--; }
    var ly = i;
    var leap = leapMonthOf(ly);
    var isLeap = false;
    for (i = 1; i < 13 && offset > 0; i++) {
      if (leap > 0 && i === leap + 1 && !isLeap) { --i; isLeap = true; temp = leapDaysOf(ly); }
      else { temp = monthDaysOf(ly, i); }
      if (isLeap && i === leap + 1) isLeap = false;
      offset -= temp;
    }
    if (offset === 0 && leap > 0 && i === leap + 1) {
      if (isLeap) { isLeap = false; } else { isLeap = true; --i; }
    }
    if (offset < 0) { offset += temp; --i; }
    return { y: ly, m: i, d: offset + 1, leap: isLeap };
  }

  function lunar2solar(y, m, d, isLeapMonth) {
    if (y < 1900 || y > 2049) return null;
    var leap = leapMonthOf(y), isLeap = !!isLeapMonth, offset = 0, i;
    for (i = 1900; i < y; i++) offset += lunarYearDays(i);
    for (i = 1; i < m; i++) {
      if (leap > 0 && i === leap + 1 && !isLeap) { --i; isLeap = true; offset += leapDaysOf(y); }
      else offset += monthDaysOf(y, i);
      if (isLeap && i === leap + 1) isLeap = false;
    }
    if (isLeapMonth && leap === m) offset += monthDaysOf(y, m);
    offset += d - 1;
    var t = new Date(LUNAR_BASE + offset * 86400000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  /* ---------------- 일진 / 절기 ---------------- */
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) -
      Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function ganjiIndex(y, m, d) { return ((jdn(y, m, d) + 49) % 60 + 60) % 60; }
  function ganOf(idx) { return idx % 10; }
  function jiOf(idx) { return idx % 12; }

  // 절기 시작일(근사) : [월, 일, 지지index, 절기명]
  function monthTerm(m, d) {
    var i, cur = { branch: 0, name: "소한" }, best = null;
    var order = [[2, 4, 2, "입춘"], [3, 5, 3, "경칩"], [4, 5, 4, "청명"], [5, 5, 5, "입하"],
      [6, 5, 6, "망종"], [7, 7, 7, "소서"], [8, 7, 8, "입추"], [9, 7, 9, "백로"],
      [10, 8, 10, "한로"], [11, 7, 11, "입동"], [12, 7, 0, "대설"]];
    var passed = [];
    for (i = 0; i < order.length; i++) {
      var t = order[i];
      if (m > t[0] || (m === t[0] && d >= t[1])) passed.push(t);
    }
    if (passed.length) { best = passed[passed.length - 1]; cur = { branch: best[2], name: best[3] }; }
    else { cur = { branch: 0, name: "대설" }; } // 1월 1~5일: 전년 대설 이후 → 자월
    return cur;
  }

  /* ---------------- 사주 계산 ---------------- */
  function calcSaju(b) {
    // b: {y,m,d,hour,minute,gender}
    var y = b.y, m = b.m, d = b.d;
    var solar = b.solar || { y: y, m: m, d: d };
    // 연주: 입춘(2/4) 기준
    var sy = solar.y;
    if (solar.m < 2 || (solar.m === 2 && solar.d < 4)) sy = solar.y - 1;
    var yIdx = ((sy - 4) % 60 + 60) % 60;

    // 월주
    var term = monthTerm(solar.m, solar.d);
    var mb = term.branch;
    var steps = (mb - 2 + 12) % 12; // 인월 기준
    var mg = ((ganOf(yIdx) % 5) * 2 + 2 + steps) % 10;
    var mIdx = -1;
    for (var i = 0; i < 60; i++) { if (i % 10 === mg && i % 12 === mb) { mIdx = i; break; } }

    // 일주
    var dIdx = ganjiIndex(solar.y, solar.m, solar.d);

    // 시주
    var hIdx = null;
    if (b.hour !== null && b.hour !== undefined && b.hour !== "") {
      var hb = Math.floor(((Number(b.hour) + 1) % 24) / 2);
      var hg = ((ganOf(dIdx) % 5) * 2 + hb) % 10;
      for (var j = 0; j < 60; j++) { if (j % 10 === hg && j % 12 === hb) { hIdx = j; break; } }
    }

    var counts = { mok: 0, hwa: 0, to: 0, geum: 0, su: 0 };
    function addEl(el) { counts[el] += 1; }
    [yIdx, mIdx, dIdx].forEach(function (idx) {
      addEl(STEMS[ganOf(idx)].el); addEl(BRANCHES[jiOf(idx)].el);
    });
    if (hIdx !== null) { addEl(STEMS[ganOf(hIdx)].el); addEl(BRANCHES[jiOf(hIdx)].el); }

    var pillars = [
      { label: "년주", idx: yIdx },
      { label: "월주", idx: mIdx },
      { label: "일주", idx: dIdx }
    ];
    if (hIdx !== null) pillars.push({ label: "시주", idx: hIdx });

    var sorted = EL_ORDER.slice().sort(function (a, b2) { return counts[b2] - counts[a]; });
    return {
      pillars: pillars,
      yearIdx: yIdx, monthIdx: mIdx, dayIdx: dIdx, hourIdx: hIdx,
      dayGan: ganOf(dIdx), dayJi: jiOf(dIdx),
      yearGan: ganOf(yIdx),
      counts: counts,
      strongest: sorted[0],
      weakest: sorted[sorted.length - 1],
      term: term.name,
      total: pillars.length * 2,
      solar: solar,
      gender: b.gender || "f",
      name: b.name || "",
      lunar: b.lunar || null,
      birthLabel: b.birthLabel || ""
    };
  }

  /* ---------------- 저장소 ---------------- */
  var memStore = {};
  var store = {
    get: function (k, def) {
      try {
        var v = localStorage.getItem("dsv." + k);
        if (v !== null) return JSON.parse(v);
      } catch (e) { /* file:// 등 제한 환경 */ }
      return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : def;
    },
    set: function (k, v) {
      memStore[k] = v;
      try { localStorage.setItem("dsv." + k, JSON.stringify(v)); } catch (e) {}
    },
    del: function (k) {
      delete memStore[k];
      try { localStorage.removeItem("dsv." + k); } catch (e) {}
    }
  };

  /* ---------------- 유틸 ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }
  function pick(arr, r) { return arr[Math.floor(r * arr.length) % arr.length]; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function todayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function elBadge(el, text) {
    return '<span class="tag">' + (text || EL[el].k + "(" + EL[el].h + ")") + "</span>";
  }
  function hasBatchim(word) {
    if (!word) return false;
    var c = word.charCodeAt(word.length - 1);
    if (!(c >= 0xac00 && c <= 0xd7a3)) return false;
    return (c - 0xac00) % 28 !== 0;
  }
  function withWaGwa(w) { return w + (hasBatchim(w) ? "과" : "와"); }
  function withIGa(w) { return w + (hasBatchim(w) ? "이" : "가"); }

  /* ---------------- 운세 데이터 ---------------- */
  var BAND_TITLES = {
    high: ["하늘이 문을 열어준 날", "바람이 등 뒤에서 불어오는 날", "달빛이 유난히 밝은 날"],
    good: ["기운이 힘차게 흐르는 날", "작은 용기가 큰 결실이 되는 날", "손끝이 잘 풀리는 날"],
    mid: ["고요히 힘이 쌓이는 날", "한 걸음씩 나아가기 좋은 날", "마음이 정돈되는 날"],
    low: ["천천히 걸어도 좋은 날", "잠시 숨을 고르는 날", "안으로 돌아보는 날"],
    rest: ["스스로를 다독여야 하는 날", "무리하지 않는 것이 지혜인 날", "쉼표가 필요한 날"]
  };
  var BAND_DESC = {
    high: ["머뭇거리던 일이 자연스럽게 풀립니다. 오늘의 직감을 믿어보세요.", "누군가의 도움이나 우연한 기회가 문을 두드립니다. 열어두세요.", "그동안의 노력이 드러나는 날입니다. 자신 있게 밝혀도 좋아요."],
    good: ["흐름이 좋습니다. 미뤄둔 연락 하나쯤은 오늘 건네보세요.", "작은 시도가 좋은 반응을 부릅니다. 완벽하지 않아도 괜찮아요.", "기분이 가벼워지는 하루입니다. 산책이나 정리가 잘 어울려요."],
    mid: ["큰 변화보다는 정돈이 잘 맞는 날입니다. 책상과 마음을 함께 정리해보세요.", "결정은 조금 미뤄도 좋습니다. 대신 관찰을 늘려보세요.", "평온한 기운이 흐릅니다. 익숙한 사람과의 시간이 힘이 됩니다."],
    low: ["서두르면 작은 일이 꼬일 수 있어요. 한 박자 천천히 움직이세요.", "기운이 아래로 가라앉는 날입니다. 따뜻한 차 한 잔이 약이 됩니다.", "남의 속도에 맞추지 말고 내 페이스로 걸어보세요."],
    rest: ["오늘은 나를 돌보는 일이 가장 중요한 과업입니다. 일찍 쉬어요.", "기대를 조금 내려놓으면 오히려 편안해집니다. 내일의 일은 내일로.", "몸이 보내는 신호를 무시하지 마세요. 수분과 수면이 보약입니다."]
  };
  var CATS = [
    { key: "money", name: "재물", el: "to", adv: ["들어오는 돈은 감사히, 나가는 돈은 천천히.", "작은 저축이 반짝이는 하루입니다.", "충동구매만 피하면 알찬 하루예요."] },
    { key: "love", name: "애정", el: "hwa", adv: ["표현을 아끼지 마세요. 한 마디가 온기를 만듭니다.", "상대의 말을 끝까지 들어보면 마음이 가까워져요.", "혼자만의 시간도 사랑의 일부입니다."] },
    { key: "work", name: "직장·학업", el: "geum", adv: ["우선순위를 세 개로 줄이면 성과가 보입니다.", "집중이 잘 되는 시간대를 붙잡으세요.", "완벽보다 마무리가 점수를 만듭니다."] },
    { key: "health", name: "건강", el: "mok", adv: ["목과 어깨를 풀어주면 머리가 맑아집니다.", "물 한 잔을 자주, 늦은 야식은 잠시 미뤄두세요.", "가벼운 스트레칭 열 분이면 충분합니다."] }
  ];
  var LUCKY_COLORS = [
    ["복숭아빛", "#f3b9a3"], ["쪽빛", "#4a5f8f"], ["연둣빛", "#a8c48e"], ["먹빛", "#3b3543"],
    ["금빛", "#d8a84c"], ["살구빛", "#f5c9a1"], ["장밋빛", "#d98a86"], ["옥빛", "#7fb1a0"],
    ["우윳빛", "#f4ead8"], ["자줏빛", "#8a6a94"]
  ];
  var LUCKY_NUM = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 17, 21, 24, 27, 31, 33, 38, 42, 47];
  var LUCKY_DIR = ["동쪽", "서쪽", "남쪽", "북쪽", "동남쪽", "서남쪽", "동북쪽", "서북쪽", "정면", "안쪽"];
  var LUCKY_ITEM = ["따뜻한 차 한 잔", "걷기 15분", "오래된 친구에게 연락", "창문 열고 환기", "종이에 세 줄 메모",
    "좋아하는 노래 세 곡", "손 씻고 물 한 잔", "사진 한 장 정리", "작은 초콜릿 하나", "산책길의 낙엽 하나"];
  var ADVICE_POOL = [
    "서두르지 않아도 오늘의 문은 닫히지 않아요.",
    "말 한 마디를 아끼면 마음의 여유가 한 칸 늘어납니다.",
    "오늘 만나는 사람 중 한 명이 작은 행운을 건넬지 몰라요.",
    "정리의 순서는 마음의 순서와 같습니다. 하나씩만.",
    "당신이 이미 잘하고 있는 일을 한 번 더 인정해 주세요.",
    "기회는 준비된 사람에게 인사합니다. 오늘의 작은 준비가 그 시작이에요.",
    "비교는 멀리, 감사는 가까이 두는 하루.",
    "돈보다 먼저 시간을 아끼는 선택이 이득이 됩니다.",
    "미뤄둔 결정은 오늘 한 번, 작게 실험해보세요.",
    "기분이 흐려질 때는 물 한 잔과 깊은 숨 세 번이면 충분해요.",
    "누군가에게 친절을 베풀면 그 온기가 오늘 안에 돌아옵니다.",
    "혼자 해결하려던 일 하나를 오늘은 나눠보세요.",
    "달빛은 서두르지 않아도 모든 길을 비춥니다.",
    "당신의 페이스가 오늘의 정답이에요.",
    "오래 미룬 인사 하나가 오늘의 작은 행운입니다.",
    "감정은 기록하면 가벼워집니다. 세 줄만 적어보세요.",
    "지출 앞에서 하루만 숨 고르는 습관이 복을 부릅니다.",
    "몸을 움직이면 마음의 막힘이 함께 풀립니다.",
    "오늘의 선택은 오늘 기준으로 하면 됩니다.",
    "끝맺음을 잘하면 다음이 편해집니다. 마지막 한 줄까지."
  ];
  var DAILY_ILJIN_LINES = {
    0: "새로운 씨앗을 심기 좋은 날, 시작이 가볍습니다.",
    1: "차곡차곡 쌓는 날, 인내가 값을 만듭니다.",
    2: "뻗어 나가는 기운, 먼저 다가가면 문이 열립니다.",
    3: "부드러움이 강함을 이기는 날, 말투를 다듬어 보세요.",
    4: "변화의 기운이 감도는 날, 미뤄둔 정리를 시작하세요.",
    5: "직감이 날카로운 날, 첫 느낌을 믿어보세요.",
    6: "한낮처럼 밝은 기운, 드러내면 기회가 됩니다.",
    7: "감정의 기복이 있는 날, 한 템포 쉬어가세요.",
    8: "결단의 날, 미룬 일에 마침표를 찍기 좋습니다.",
    9: "완성과 수확의 기운, 마무리에 힘을 주세요.",
    10: "지키는 힘이 강한 날, 약속을 확인하세요.",
    11: "흐름을 읽는 날, 물처럼 유연하게."
  };

  /* ---------------- 타로 ---------------- */
  var TAROT = [
    { n: "바보", s: "🌱", kw: "시작·모험", up: "아직 아무것도 정해지지 않았기에 무엇이든 될 수 있는 카드입니다. 완벽한 준비보다 가벼운 첫걸음이 지금의 문을 열어요.", rev: "준비 없이 뛰어들면 발목을 잡힐 수 있습니다. 한 번만 더 주변을 살피고 움직여도 늦지 않아요." },
    { n: "마법사", s: "🪄", kw: "의지·재능", up: "필요한 도구는 이미 당신 손안에 있습니다. 말과 행동을 같은 방향으로 맞추면 뜻밖의 성과가 따라옵니다.", rev: "재능을 엉뚱한 곳에 쓰거나 말과 행동이 어긋나기 쉽습니다. 하고 싶은 일 하나로 좁혀보세요." },
    { n: "여사제", s: "🌙", kw: "직관·비밀", up: "말보다 직감이 정확한 때입니다. 서두르지 않고 조용히 관찰하면 답이 스스로 드러납니다.", rev: "혼자만의 생각이 깊어져 오해가 생길 수 있습니다. 믿을 만한 사람에게 한 번은 물어보세요." },
    { n: "여황제", s: "🌺", kw: "풍요·돌봄", up: "돌보고 가꾸는 기운이 충만합니다. 몸과 마음에 좋은 것을 먼저 주면 결실도 자연스럽게 따라옵니다.", rev: "과한 돌봄이 부담이 되거나, 나를 뒤로 미루고 있을 수 있어요. 오늘은 나에게 먼저 한 조각." },
    { n: "황제", s: "🏛", kw: "질서·책임", up: "규칙과 구조를 세우면 일이 단단해집니다. 결정을 내리고 기준을 분명히 하기 좋은 날이에요.", rev: "고집이 유연함을 밀어낼 수 있습니다. 통제할 수 없는 것 하나는 내려놓아 보세요." },
    { n: "교황", s: "📜", kw: "배움·전통", up: "경험자에게 조언을 구하거나 익숙한 방식으로 돌아가면 길이 보입니다. 배움이 곧 복이 됩니다.", rev: "형식에 매이면 본질을 놓칩니다. 이미 아는 것에서 한 걸음 벗어나 보세요." },
    { n: "연인", s: "💞", kw: "선택·조화", up: "마음이 끌리는 쪽을 선택해도 좋습니다. 사람과의 관계에서 온기가 흐르는 날이에요.", rev: "선택을 미루면 관계가 흐려집니다. 기준을 하나로 정하면 답이 보여요." },
    { n: "전차", s: "🐎", kw: "추진·승리", up: "목표를 정하고 밀고 나가면 성취합니다. 속도보다 방향을 먼저 확인하세요.", rev: "힘만 앞서면 균형을 잃습니다. 잠깐 지도를 펼쳐보는 시간이 필요해요." },
    { n: "힘", s: "🦁", kw: "용기·인내", up: "부드러운 용기가 강한 힘을 이깁니다. 감정을 다스리면 일이 뜻대로 흘러갑니다.", rev: "자신감이 흔들리는 날입니다. 작은 성공 하나를 서둘러 만들어보세요." },
    { n: "은둔자", s: "🕯", kw: "성찰·고요", up: "잠시 물러나 혼자만의 시간을 가지면 답이 보입니다. 조용함이 당신의 무기가 됩니다.", rev: "너무 오래 숨으면 기회를 놓칩니다. 문을 조금 열어두세요." },
    { n: "운명의 수레바퀴", s: "🎡", kw: "전환·기회", up: "흐름이 바뀌는 지점입니다. 예상 밖의 변화가 오히려 좋은 방향으로 이어져요.", rev: "잠시 정체되는 때입니다. 버티는 것도 전략이 됩니다." },
    { n: "정의", s: "⚖️", kw: "균형·진실", up: "공정하고 정확하게 판단할 수 있는 날입니다. 계약·서류·비용을 확인하기 좋아요.", rev: "한쪽으로 치우친 판단이 갈등을 만듭니다. 양쪽 이야기를 다 들어보세요." },
    { n: "매달린 사람", s: "🙃", kw: "멈춤·관점", up: "멈춰 있는 것처럼 보여도 시야가 넓어지는 중입니다. 관점을 바꾸면 새 길이 보여요.", rev: "결정을 미루기만 하면 시간이 흐릅니다. 지금 정할 수 있는 것 하나만 정하세요." },
    { n: "죽음", s: "🖤", kw: "끝맺음·새로움", up: "끝나는 것이 나쁜 일은 아닙니다. 오래된 습관 하나를 놓으면 새 기운이 들어옵니다.", rev: "놓지 못하는 미련이 발목을 잡습니다. 작은 정리부터 시작하세요." },
    { n: "절제", s: "🍶", kw: "중용·회복", up: "적당함이 오늘의 정답입니다. 균형을 찾으면 몸도 마음도 천천히 회복됩니다.", rev: "과함이나 부족함이 흔들림을 만듭니다. 한 가지 습관만 조금 조절해 보세요." },
    { n: "악마", s: "⛓", kw: "집착·유혹", up: "끊고 싶은 습관이 있다면 원인이 이미 보입니다. 인정하는 순간 절반은 벗어난 것과 같아요.", rev: "유혹에서 조금씩 멀어지는 중입니다. 한 번 참으면 다음이 쉬워집니다." },
    { n: "탑", s: "🗼", kw: "붕괴·각성", up: "예상치 못한 사건이 오래된 틀을 허물 수 있습니다. 그 자리에 더 단단한 것을 세우게 됩니다.", rev: "큰 흔들림은 피해가지만 작은 균열은 보입니다. 미리 보수해 두세요." },
    { n: "별", s: "✨", kw: "희망·치유", up: "지친 마음에 빛이 들어옵니다. 바라는 것을 다시 적어보면 방향이 잡혀요.", rev: "기대가 흐려져 마음이 무거울 수 있습니다. 작은 목표 하나만 다시 세워보세요." },
    { n: "달", s: "🌗", kw: "모호함·감정", up: "분명하지 않은 것들이 많아도 괜찮습니다. 지금은 느끼는 대로 두고 조금 기다려 보세요.", rev: "안개가 조금씩 걷히고 있습니다. 확인하지 않은 추측은 잠시 내려두세요." },
    { n: "태양", s: "☀️", kw: "기쁨·성취", up: "힘을 빼고 자연스럽게 행동하면 좋은 결과가 따릅니다. 웃음이 행운을 부르는 날이에요.", rev: "조금 흐린 마음이지만 빛은 여전히 있습니다. 스스로에게 상을 주세요." },
    { n: "심판", s: "📯", kw: "부름·회고", up: "미뤄둔 일에서 부름이 옵니다. 용기를 내어 다시 시작하면 생각보다 빠르게 정리됩니다.", rev: "지난 일에 머물기 쉽습니다. 결론을 내고 앞으로 넘어갈 때입니다." },
    { n: "세계", s: "🌍", kw: "완성·여행", up: "한 주기가 완성되고 다음이 열립니다. 멀리 있는 사람, 멀리 가는 길과 인연이 깊은 날이에요.", rev: "마지막 한 조각이 남았습니다. 끝맺음만 잘하면 모든 것이 제자리를 찾아요." }
  ];

  /* ---------------- 꿈 데이터 ---------------- */
  var DREAMS = [
    { t: "뱀", c: "동물", k: "뱀, 구렁이, 뱀이 나오는", e: "🐍", luck: "good", m: "뱀은 재물과 지혜, 잠재된 힘을 뜻합니다. 뱀이 몸에 감기면 큰 이익이나 인연이 가까이 온다는 길몽이에요. 다만 뱀에게 물리는 꿈은 재물운이 강하게 들어오는 대신 건강을 챙기라는 신호로 봅니다." },
    { t: "돼지", c: "동물", k: "돼지, 멧돼지, 돼지고기", e: "🐖", luck: "good", m: "돼지는 풍요와 재물의 상징입니다. 돼지가 집에 들어오거나 품에 안기는 꿈은 금전운이 크게 열린다는 뜻이에요. 살찐 돼지를 보면 노력의 결실이 곧 나타납니다." },
    { t: "용", c: "동물", k: "용, 용이 하늘로", e: "🐉", luck: "good", m: "용은 큰 성취와 권위, 승진을 상징합니다. 용이 하늘로 오르는 꿈은 오랫동안 준비한 일이 드러나 성공하는 길몽이에요. 물속의 용은 아직 때를 기다리는 힘을 뜻합니다." },
    { t: "호랑이", c: "동물", k: "호랑이, 범", e: "🐯", luck: "mid", m: "호랑이는 힘과 권위, 경쟁자를 뜻합니다. 호랑이가 다가와도 해치지 않으면 귀인의 도움을 받는다는 뜻이고, 쫓기는 꿈은 부담이 되는 경쟁이나 상사를 상징해요." },
    { t: "개", c: "동물", k: "개, 강아지, 개가 짖는", e: "🐕", luck: "mid", m: "개는 충성과 친구, 가까운 사람을 상징합니다. 순한 개가 따라오면 든든한 조력자가 생기고, 개가 짖으면 사람 사이의 오해를 조심하라는 신호예요." },
    { t: "고양이", c: "동물", k: "고양이, 냥이", e: "🐈", luck: "mid", m: "고양이는 직감과 섬세한 감정, 때로는 여성 인연을 뜻합니다. 고양이가 무릎에 앉으면 마음이 편안해지고, 할퀴면 말하지 못한 서운함이 쌓여 있다는 신호예요." },
    { t: "새", c: "동물", k: "새, 참새, 새가 날아가는", e: "🐦", luck: "good", m: "새는 소식과 자유, 가벼운 시작을 뜻합니다. 새가 손에 앉으면 반가운 소식이, 새 떼가 날아오르면 좋은 기회가 여러 갈래로 열린다는 길몽이에요." },
    { t: "물고기", c: "동물", k: "물고기, 잉어, 붕어", e: "🐟", luck: "good", m: "물고기는 재물과 풍요, 때로는 새 생명을 상징합니다. 커다란 물고기를 잡는 꿈은 큰 이익이나 좋은 소식이 들어오는 길몽으로 봅니다." },
    { t: "거북이", c: "동물", k: "거북이, 자라", e: "🐢", luck: "good", m: "거북이는 장수와 안정, 꾸준함을 뜻합니다. 거북이가 집으로 들어오면 가정이 평안해지고 오래 걸리던 일이 안정적으로 마무리됩니다." },
    { t: "말", c: "동물", k: "말, 말을 타는", e: "🐎", luck: "good", m: "말은 추진력과 출세를 상징합니다. 말을 타고 달리는 꿈은 일이 빠르게 진척되고 좋은 자리로 옮겨간다는 뜻이에요. 말이 멈춰 서면 잠시 속도를 줄이라는 조언입니다." },
    { t: "소", c: "동물", k: "소, 황소", e: "🐄", luck: "good", m: "소는 근면과 재물, 가족의 안정을 뜻합니다. 소가 밭을 가는 꿈은 노력이 결실로 이어지고, 소를 얻는 꿈은 큰 재물이 들어온다는 길몽이에요." },
    { t: "쥐", c: "동물", k: "쥐, 생쥐", e: "🐀", luck: "mid", m: "쥐는 작은 이익과 잔근심을 함께 뜻합니다. 쥐가 곡식을 옮기면 재물이 모이고, 쥐가 도망가면 새는 돈을 막으라는 신호로 봅니다." },
    { t: "나비", c: "동물", k: "나비, 나비가 날아오는", e: "🦋", luck: "good", m: "나비는 변화와 아름다운 인연을 상징합니다. 나비가 어깨에 앉으면 좋은 소식과 함께 마음이 설레는 일이 생깁니다." },
    { t: "벌", c: "동물", k: "벌, 꿀벌, 벌에 쏘이는", e: "🐝", luck: "mid", m: "벌은 성실과 작은 성과를 뜻합니다. 꿀을 모으는 꿈은 꾸준한 노력이 재물이 된다는 길몽이고, 벌에 쏘이면 사람 사이의 잔소리가 부담이 될 수 있어요." },
    { t: "사자", c: "동물", k: "사자, 사자가 우는", e: "🦁", luck: "good", m: "사자는 자신감과 리더십, 큰 힘을 뜻합니다. 사자가 나를 지켜주면 든든한 후원자가 생기고, 사자와 눈을 맞추면 자신감을 회복할 때라는 신호예요." },
    { t: "뱀에게 물리는", c: "동물", k: "뱀에 물리다, 뱀한테", e: "🐍", luck: "good", m: "뱀에 물리는 꿈은 흔히 재물이 크게 들어오는 길몽으로 봅니다. 다만 아프게 느껴졌다면 몸의 피로를 살피고, 사람과의 약속을 한 번 더 확인해 보세요." },

    { t: "물", c: "자연", k: "맑은 물, 물이 흐르는", e: "💧", luck: "good", m: "물은 감정과 재물의 흐름을 뜻합니다. 맑은 물이 흐르면 마음이 정리되고 돈의 흐름도 좋아집니다. 흐린 물은 풀어야 할 감정이 남아 있다는 신호예요." },
    { t: "바다", c: "자연", k: "바다, 파도, 해변", e: "🌊", luck: "good", m: "바다는 넓은 가능성과 큰 재물을 상징합니다. 잔잔한 바다는 마음의 평화와 안정된 수입을, 거친 파도는 큰 변화가 다가온다는 뜻이에요." },
    { t: "비", c: "자연", k: "비, 소나기, 장마", e: "🌧", luck: "mid", m: "비는 정화와 감정의 배출을 뜻합니다. 비를 맞는 꿈은 묵은 감정이 씻겨 내려가고 새 기운이 들어온다는 의미예요. 우산을 챙기는 꿈은 스스로를 지키는 지혜를 상징합니다." },
    { t: "눈", c: "자연", k: "눈, 첫눈, 눈이 오는", e: "❄️", luck: "good", m: "눈은 정리와 새로운 시작, 순수함을 뜻합니다. 눈이 소복이 쌓이면 재물이 쌓이고, 눈밭을 걷는 꿈은 마음이 맑아지는 시기를 알려줘요." },
    { t: "불", c: "자연", k: "불, 화재, 불꽃", e: "🔥", luck: "mid", m: "불은 열정과 변화의 힘입니다. 따뜻한 불은 기운이 오르는 길몽이지만, 불이 크게 번지면 감정이 앞서지 않도록 조심하라는 신호로 봅니다." },
    { t: "산", c: "자연", k: "산, 산에 오르는", e: "⛰", luck: "good", m: "산은 목표와 성취를 뜻합니다. 산에 오르는 꿈은 노력 끝에 좋은 자리에 도달한다는 길몽이고, 산 정상의 전망은 시야가 넓어질 때라는 뜻이에요." },
    { t: "나무", c: "자연", k: "나무, 큰 나무, 나무가 쓰러지는", e: "🌳", luck: "good", m: "나무는 성장과 안정, 가족의 뿌리를 상징합니다. 푸른 나무는 기운이 뻗어 나가는 시기, 나무가 쓰러지면 기대던 일에 변화가 생긴다는 뜻이에요." },
    { t: "꽃", c: "자연", k: "꽃, 꽃이 피는", e: "🌸", luck: "good", m: "꽃은 인기와 좋은 인연, 결실을 뜻합니다. 꽃이 활짝 피는 꿈은 그동안의 노력이 드러나고 주변의 호감이 모이는 길몽이에요." },
    { t: "해", c: "자연", k: "태양, 해가 뜨는", e: "☀️", luck: "good", m: "해는 생명력과 성취, 명예를 뜻합니다. 해가 밝게 뜨면 일이 환해지고 인정을 받게 됩니다. 해가 지는 꿈은 한 주기가 마무리된다는 뜻이에요." },
    { t: "달", c: "자연", k: "달, 보름달", e: "🌙", luck: "good", m: "달은 직관과 감정, 서서히 차오르는 운을 뜻합니다. 보름달은 바라던 일이 무르익는 때이고, 초승달은 시작의 씨앗이 막 떠오른 시기예요." },
    { t: "별", c: "자연", k: "별, 별이 쏟아지는", e: "✨", luck: "good", m: "별은 희망과 소망의 성취를 상징합니다. 별이 쏟아지는 꿈은 오래 바라던 일이 이루어질 조짐으로 봅니다." },
    { t: "무지개", c: "자연", k: "무지개, 쌍무지개", e: "🌈", luck: "good", m: "무지개는 화해와 행운, 좋은 소식을 뜻합니다. 두 갈래의 무지개를 보면 관계와 일이 함께 풀린다는 길몽이에요." },
    { t: "번개", c: "자연", k: "번개, 천둥", e: "⚡", luck: "bad", m: "번개는 갑작스러운 사건과 깨달음을 뜻합니다. 놀라는 꿈은 예상치 못한 소식이 온다는 신호이니, 중요한 서류와 약속을 미리 챙겨두세요." },
    { t: "홍수", c: "자연", k: "홍수, 물이 넘치는", e: "🌊", luck: "bad", m: "물이 넘치는 꿈은 감정이나 일이 통제를 벗어날 수 있다는 신호입니다. 다만 물이 빠지는 꿈은 어려움이 정리되는 길몽으로 봅니다." },
    { t: "구름", c: "자연", k: "구름, 먹구름", e: "☁️", luck: "mid", m: "구름은 마음의 상태와 잠시 머무는 일을 뜻합니다. 구름 사이로 해가 비치면 막혀 있던 일이 서서히 풀린다는 의미예요." },

    { t: "아기", c: "인물", k: "아기, 갓난아기", e: "👶", luck: "good", m: "아기는 새 시작과 귀한 소식을 상징합니다. 아기를 안는 꿈은 좋은 일이 생기고 마음이 충만해진다는 길몽이에요." },
    { t: "어머니", c: "인물", k: "엄마, 어머니", e: "👩‍👦", luck: "good", m: "어머니는 보호와 안식, 근본적인 힘을 뜻합니다. 어머니가 웃는 꿈은 마음의 안정과 가정의 평안을 알려줍니다." },
    { t: "아버지", c: "인물", k: "아빠, 아버지", e: "👨", luck: "mid", m: "아버지는 기준과 책임, 사회적 힘을 상징합니다. 아버지와 대화하는 꿈은 중요한 결정을 앞두고 조언이 필요하다는 신호예요." },
    { t: "조상", c: "인물", k: "조상, 할머니, 할아버지", e: "🕯", luck: "good", m: "조상이 나타나는 꿈은 뿌리와 보호의 기운을 뜻합니다. 조용히 웃고 계시면 가족의 안녕과 함께 도움을 받는다는 길몽이에요." },
    { t: "연인", c: "인물", k: "연인, 애인, 남자친구, 여자친구", e: "💕", luck: "good", m: "연인의 꿈은 마음이 향하는 대상과 애정의 흐름을 비춥니다. 다정한 장면은 관계가 깊어지고, 다투는 장면은 표현하지 못한 서운함을 풀라는 신호예요." },
    { t: "전 연인", c: "인물", k: "전 애인, 옛 연인", e: "💭", luck: "mid", m: "옛 연인이 나오는 꿈은 미련보다 그때 배운 것을 정리하는 과정입니다. 반갑게 만나면 마음의 정리가 끝나가고 있다는 뜻이에요." },
    { t: "옛 친구", c: "인물", k: "친구, 옛 친구", e: "🫂", luck: "good", m: "옛 친구는 잊고 있던 기쁨과 연결을 뜻합니다. 연락이 닿는 꿈은 실제로 반가운 소식이나 도움으로 이어지기 쉬워요." },
    { t: "낯선 사람", c: "인물", k: "모르는 사람, 낯선 사람", e: "🧑‍🤝‍🧑", luck: "mid", m: "낯선 사람은 아직 모르는 가능성이나 새 인연을 뜻합니다. 함께 걷는 꿈은 새로운 기회가 다가오고 있다는 신호예요." },
    { t: "돌아가신 분", c: "인물", k: "죽은 사람, 고인", e: "🕊", luck: "mid", m: "돌아가신 분이 꿈에 나타나면 그리움과 보호의 의미를 담고 있습니다. 평온한 모습이면 마음의 위로를, 무언가 건네면 삶의 방향에 대한 조언으로 봅니다." },
    { t: "유명인", c: "인물", k: "연예인, 유명인, 아이돌", e: "🌟", luck: "good", m: "유명인은 인정받고 싶은 마음과 사회적 성취를 상징합니다. 함께 웃는 꿈은 자신감을 회복하고 사람들 앞에서 빛날 때가 왔다는 뜻이에요." },
    { t: "아이", c: "인물", k: "어린아이, 아이가 웃는", e: "🧒", luck: "good", m: "아이는 순수한 기쁨과 새로 시작하는 마음을 뜻합니다. 아이와 노는 꿈은 마음의 여유가 생기고 걱정이 가벼워진다는 길몽이에요." },
    { t: "웃는 사람", c: "인물", k: "웃는 얼굴, 누가 웃는", e: "😊", luck: "good", m: "웃는 얼굴은 좋은 소식과 화해를 상징합니다. 모르는 사람이 크게 웃으면 예상치 못한 데서 도움을 받는다는 뜻이에요." },

    { t: "돈", c: "재물", k: "돈, 지폐, 현금", e: "💵", luck: "good", m: "돈이 보이는 꿈은 재물의 흐름을 비춥니다. 돈을 줍는 꿈은 작은 이익이 생기고, 돈을 잃는 꿈은 지출을 정리하라는 신호로 봅니다." },
    { t: "금", c: "재물", k: "금, 금괴, 금반지", e: "🥇", luck: "good", m: "금은 단단한 가치와 성취를 뜻합니다. 금을 얻는 꿈은 노력의 결실이 인정받는 길몽이고, 금이 빛나면 귀한 인연이 다가옵니다." },
    { t: "보석", c: "재물", k: "보석, 다이아몬드", e: "💎", luck: "good", m: "보석은 재능과 매력, 값진 기회를 상징합니다. 보석을 발견하는 꿈은 숨은 강점이 드러나 주목받게 된다는 길몽이에요." },
    { t: "지갑", c: "재물", k: "지갑, 지갑을 잃어버리는", e: "👛", luck: "mid", m: "지갑은 소유와 안정감을 뜻합니다. 지갑을 잃는 꿈은 새는 돈을 점검하라는 신호이고, 새 지갑을 사는 꿈은 재물운이 새로 열린다는 의미예요." },
    { t: "가방", c: "재물", k: "가방, 가방을 싸는", e: "👜", luck: "mid", m: "가방은 책임과 준비를 상징합니다. 가방이 무거운 꿈은 부담이 커졌다는 신호, 가방을 정리하는 꿈은 마음이 가벼워진다는 뜻이에요." },
    { t: "복권", c: "재물", k: "복권, 로또, 숫자", e: "🎟", luck: "good", m: "복권이나 숫자가 선명하게 보이는 꿈은 우연한 기회와 재물운의 상승을 뜻합니다. 숫자가 기억난다면 메모해보세요. 다만 큰 기대보다 가벼운 마음이 좋아요." },
    { t: "보물", c: "재물", k: "보물, 황금 상자", e: "🏺", luck: "good", m: "보물을 찾는 꿈은 그동안 쌓아온 것의 가치를 발견하는 일을 뜻합니다. 땅을 파서 상자를 얻으면 오래 미뤄둔 일에서 이익이 생깁니다." },
    { t: "집", c: "재물", k: "집, 새 집, 이사", e: "🏠", luck: "good", m: "집은 안정과 삶의 기반을 상징합니다. 새 집으로 이사하는 꿈은 처지가 나아지고 마음의 자리가 정돈된다는 길몽이에요." },
    { t: "밭", c: "재물", k: "밭, 논, 농사", e: "🌾", luck: "good", m: "밭과 논은 꾸준한 노력의 결실을 뜻합니다. 곡식이 무르익는 꿈은 그동안의 수고가 풍성한 결과로 돌아온다는 의미예요." },
    { t: "쌀", c: "재물", k: "쌀, 쌀가마니", e: "🍚", luck: "good", m: "쌀은 재물과 먹거리, 가정의 풍요를 뜻합니다. 쌀가마니가 가득한 꿈은 가정이 안정되고 재물이 쌓이는 길몽이에요." },
    { t: "열쇠", c: "재물", k: "열쇠, 열쇠를 얻는", e: "🔑", luck: "good", m: "열쇠는 해결책과 문이 열리는 기회를 상징합니다. 열쇠를 얻는 꿈은 오래 막혀 있던 일이 풀린다는 길몽이에요." },
    { t: "도둑", c: "재물", k: "도둑, 도둑이 드는", e: "🥷", luck: "bad", m: "도둑은 손실에 대한 불안이나 주변을 돌볼 필요를 뜻합니다. 문단속과 지출을 한 번 점검하고, 사람 사이의 신뢰를 확인해 보세요." },
    { t: "빚", c: "재물", k: "빚, 빚을 갚는", e: "📉", luck: "mid", m: "빚을 갚는 꿈은 부담이 정리되고 마음이 가벼워진다는 길몽입니다. 빚에 쫓기는 꿈은 재정의 우선순위를 다시 세우라는 신호예요." },

    { t: "시험", c: "상황", k: "시험, 시험공부, 합격", e: "📝", luck: "mid", m: "시험은 평가에 대한 긴장과 준비 상태를 반영합니다. 답을 쓰는 꿈은 자신감이 올라가는 신호이고, 늦는 꿈은 계획에 여유를 두라는 뜻이에요." },
    { t: "이사", c: "상황", k: "이사, 새 집으로", e: "📦", luck: "good", m: "이사는 환경의 변화와 새 출발을 상징합니다. 짐을 싸는 꿈은 정리와 전환의 시기, 새 집에 들어가는 꿈은 좋은 변화가 다가온다는 길몽이에요." },
    { t: "결혼", c: "상황", k: "결혼, 웨딩", e: "💍", luck: "good", m: "결혼은 약속과 결합, 새로운 단계를 뜻합니다. 결혼식 장면은 중요한 관계나 일이 공식화되는 시기를 알려줘요." },
    { t: "장례", c: "상황", k: "장례식, 장례, 관", e: "⚰️", luck: "mid", m: "장례는 끝맺음과 재생을 뜻합니다. 슬프게 느껴져도 한 단계가 마무리되고 새 기운이 들어온다는 의미로 봅니다." },
    { t: "쫓기는", c: "상황", k: "쫓기다, 도망가다", e: "🏃", luck: "bad", m: "쫓기는 꿈은 미뤄둔 일이나 압박감을 반영합니다. 숨을 고르고 가장 부담스러운 일 하나를 작게 시작하면 압박이 줄어듭니다." },
    { t: "떨어지는", c: "상황", k: "떨어지다, 추락", e: "🪂", luck: "mid", m: "떨어지는 꿈은 통제감을 잃을까 하는 불안을 비춥니다. 착지하거나 날개가 돋으면 오히려 문제를 가볍게 넘긴다는 뜻이에요." },
    { t: "날아가는", c: "상황", k: "하늘을 나는, 날다", e: "🕊", luck: "good", m: "하늘을 나는 꿈은 자유와 성취, 시야의 확장을 뜻합니다. 높이 오를수록 목표에 가까워지고 있다는 길몽이에요." },
    { t: "물에 빠지는", c: "상황", k: "물에 빠지다, 익사", e: "🌊", luck: "bad", m: "물에 빠지는 꿈은 감정에 압도되는 상태를 반영합니다. 누군가 건져주면 도움을 받게 되고, 스스로 나오면 회복의 힘이 있다는 뜻이에요." },
    { t: "이빨 빠지는", c: "상황", k: "이빨, 이가 빠지다", e: "🦷", luck: "mid", m: "이빨 빠지는 꿈은 말이나 건강, 가족의 안부에 대한 무의식을 반영합니다. 크게 걱정할 일은 아니지만 몸의 피로와 말조심을 살펴보세요." },
    { t: "죽는", c: "상황", k: "죽다, 내가 죽는", e: "🖤", luck: "mid", m: "죽는 꿈은 흔히 재생과 변화의 상징입니다. 지금의 나를 정리하고 새 단계로 넘어간다는 뜻으로, 두려움보다 기대를 가져도 좋아요." },
    { t: "싸우는", c: "상황", k: "싸우다, 다투다", e: "💥", luck: "bad", m: "다투는 꿈은 표현하지 못한 감정이 쌓였음을 보여줍니다. 화해의 장면이 이어지면 관계가 오히려 단단해진다는 길몽이에요." },
    { t: "울는", c: "상황", k: "울다, 눈물", e: "😢", luck: "good", m: "우는 꿈은 감정의 배출과 회복을 뜻합니다. 크게 울고 나서 마음이 가벼워졌다면 오래된 감정이 정리되고 있다는 길몽이에요." },
    { t: "늦는", c: "상황", k: "지각, 늦다, 시간에 쫓기는", e: "⏰", luck: "bad", m: "늦는 꿈은 시간에 대한 부담과 여유 부족을 반영합니다. 일정을 조금 비우고 우선순위를 다시 정하면 마음이 편해집니다." },
    { t: "잃어버리는", c: "상황", k: "잃어버리다, 분실", e: "🔍", luck: "mid", m: "무언가를 잃는 꿈은 소중한 것에 대한 관심을 비춥니다. 다시 찾는 꿈은 관계나 일이 회복된다는 길몽이에요." },
    { t: "청소", c: "상황", k: "청소, 정리, 쓰레기", e: "🧹", luck: "good", m: "청소하는 꿈은 마음과 환경을 정돈하는 시기를 뜻합니다. 쓰레기를 버리는 꿈은 묵은 걱정이 사라지고 새 일을 받을 자리가 생긴다는 길몽이에요." },
    { t: "문", c: "상황", k: "문, 문이 열리는", e: "🚪", luck: "good", m: "문은 기회와 경계를 상징합니다. 문이 스스로 열리면 새로운 기회가 다가오고, 닫힌 문 앞에 서 있으면 시기를 기다리라는 뜻이에요." },
    { t: "계단", c: "상황", k: "계단, 올라가는", e: "🪜", luck: "good", m: "계단을 오르는 꿈은 단계적인 성취를 뜻합니다. 힘들게 올라도 끝이 보이면 곧 목표에 닿는다는 길몽이에요." },
    { t: "다리", c: "상황", k: "다리, 다리를 건너는", e: "🌉", luck: "good", m: "다리는 전환과 연결을 뜻합니다. 다리를 건너는 꿈은 한 단계에서 다음 단계로 넘어가는 시기, 누군가와의 관계가 이어진다는 의미예요." },
    { t: "길", c: "상황", k: "길, 갈림길", e: "🛤", luck: "mid", m: "길은 삶의 방향을 상징합니다. 곧은 길은 순조로움, 갈림길은 선택을 앞두고 있다는 신호예요. 밝은 쪽으로 가는 꿈은 좋은 선택이 기다립니다." }
  ];
  var DREAM_CATS = ["전체", "동물", "자연", "인물", "재물", "상황"];

  /* ---------------- 작명 데이터 ---------------- */
  var HANJA = [
    { h: "賢", k: "현", m: "어질고 지혜롭다", el: "su", tags: ["지혜"] },
    { h: "智", k: "지", m: "지혜롭다", el: "hwa", tags: ["지혜"] },
    { h: "慧", k: "혜", m: "슬기롭다", el: "hwa", tags: ["지혜"] },
    { h: "哲", k: "철", m: "밝고 슬기롭다", el: "hwa", tags: ["지혜"] },
    { h: "敏", k: "민", m: "총명하고 재빠르다", el: "su", tags: ["지혜"] },
    { h: "秀", k: "수", m: "빼어나다", el: "mok", tags: ["지혜", "성장"] },
    { h: "光", k: "광", m: "빛나다", el: "hwa", tags: ["빛"] },
    { h: "明", k: "명", m: "밝다", el: "hwa", tags: ["빛"] },
    { h: "華", k: "화", m: "빛나고 아름답다", el: "hwa", tags: ["빛"] },
    { h: "熙", k: "희", m: "빛나다", el: "hwa", tags: ["빛"] },
    { h: "昊", k: "호", m: "넓고 밝은 하늘", el: "hwa", tags: ["빛"] },
    { h: "映", k: "영", m: "빛을 비추다", el: "hwa", tags: ["빛"] },
    { h: "瑞", k: "서", m: "상서롭다", el: "geum", tags: ["빛", "재물"] },
    { h: "安", k: "안", m: "편안하다", el: "to", tags: ["평안"] },
    { h: "宇", k: "우", m: "집, 세상", el: "to", tags: ["평안"] },
    { h: "容", k: "용", m: "너그럽다", el: "to", tags: ["평안", "사랑"] },
    { h: "恩", k: "은", m: "은혜롭다", el: "to", tags: ["사랑", "평안"] },
    { h: "圓", k: "원", m: "둥글고 온전하다", el: "to", tags: ["평안"] },
    { h: "基", k: "기", m: "터를 다지다", el: "to", tags: ["평안", "성장"] },
    { h: "培", k: "배", m: "북돋우다", el: "to", tags: ["성장"] },
    { h: "松", k: "송", m: "소나무처럼 곧다", el: "mok", tags: ["자연", "성장"] },
    { h: "林", k: "림", m: "수풀이 우거지다", el: "mok", tags: ["자연"] },
    { h: "東", k: "동", m: "동녘, 새벽", el: "mok", tags: ["자연", "빛"] },
    { h: "春", k: "춘", m: "봄", el: "mok", tags: ["자연", "성장"] },
    { h: "槿", k: "근", m: "무궁화", el: "mok", tags: ["자연", "사랑"] },
    { h: "根", k: "근", m: "뿌리", el: "mok", tags: ["성장"] },
    { h: "榮", k: "영", m: "영화롭다", el: "mok", tags: ["성장", "빛"] },
    { h: "浩", k: "호", m: "넓고 크다", el: "su", tags: ["자연"] },
    { h: "海", k: "해", m: "바다", el: "su", tags: ["자연"] },
    { h: "潤", k: "윤", m: "윤택하다", el: "su", tags: ["자연", "재물"] },
    { h: "泰", k: "태", m: "크고 평안하다", el: "su", tags: ["평안"] },
    { h: "河", k: "하", m: "큰 물", el: "su", tags: ["자연"] },
    { h: "源", k: "원", m: "근원", el: "su", tags: ["성장"] },
    { h: "雨", k: "우", m: "비", el: "su", tags: ["자연"] },
    { h: "淳", k: "순", m: "순박하다", el: "su", tags: ["평안"] },
    { h: "洙", k: "수", m: "물가", el: "su", tags: ["자연"] },
    { h: "錦", k: "금", m: "비단처럼 아름답다", el: "geum", tags: ["빛"] },
    { h: "鉉", k: "현", m: "단단하고 반듯하다", el: "geum", tags: ["지혜"] },
    { h: "鎭", k: "진", m: "든든히 지키다", el: "geum", tags: ["평안"] },
    { h: "鎬", k: "호", m: "넓고 밝다", el: "geum", tags: ["빛"] },
    { h: "承", k: "승", m: "이어받다", el: "geum", tags: ["성장"] },
    { h: "銓", k: "전", m: "공정하게 가리다", el: "geum", tags: ["지혜"] },
    { h: "勇", k: "용", m: "날래고 씩씩하다", el: "hwa", tags: ["용기"] },
    { h: "武", k: "무", m: "굳세다", el: "geum", tags: ["용기"] },
    { h: "健", k: "건", m: "굳세고 건강하다", el: "mok", tags: ["용기"] },
    { h: "剛", k: "강", m: "굳세다", el: "geum", tags: ["용기"] },
    { h: "俊", k: "준", m: "준걸, 뛰어나다", el: "hwa", tags: ["용기", "지혜"] },
    { h: "珍", k: "진", m: "귀하다", el: "geum", tags: ["재물", "사랑"] },
    { h: "富", k: "부", m: "넉넉하다", el: "to", tags: ["재물"] },
    { h: "成", k: "성", m: "이루다", el: "to", tags: ["재물", "성장"] },
    { h: "守", k: "수", m: "지키다", el: "to", tags: ["평안"] }
  ];
  var NAME_MEANINGS = ["지혜", "빛", "평안", "자연", "용기", "사랑", "성장", "재물"];
  var NAMING_DISCLAIMER = "이름은 뜻과 소리, 가족의 마음이 함께 어우러질 때 가장 좋습니다. 실제 작명 전에는 한자 사전과 가족의 의견을 꼭 확인해 주세요.";

  /* ---------------- 마을 주민 ---------------- */
  var VILLAGERS = [
    { name: "보름", hat: "🎋", x: 32, y: 69, lines: [
      "오늘 달이 참 곱지 않아요? 이런 날엔 마음이 하는 말을 들어보세요.",
      "복주머니는 뽑아보셨어요? 저는 오늘 세 번째 도전이에요.",
      "연못에 소원등을 띄우면 달까지 닿는다는 이야기가 있어요.",
      "이 마을에서는 서두르는 사람을 아무도 재촉하지 않아요."
    ] },
    { name: "동이", hat: "🎏", x: 57, y: 66, lines: [
      "사주는 여덟 글자지만, 이야기는 훨씬 길어요.",
      "찻집 주인 어르신이 꿈 이야기를 참 잘 들어주신다니까요.",
      "엽전 세 개를 던지면 오늘의 괘가 나와요. 재미있어요!",
      "타로 천막은 해 질 무렵이 제일 예뻐요."
    ] },
    { name: "솔비", hat: "🌸", x: 76, y: 74, lines: [
      "작명소에 가면 예쁜 한자를 잔뜩 보여주신대요.",
      "궁합은 점수보다 서로의 기운을 이해하는 게 중요하대요.",
      "명상 정자에서 숨을 세 번만 고르면 마음이 가벼워져요.",
      "오늘은 유난히 벚꽃이 많이 날려요. 행운의 조각일지도요."
    ] }
  ];

  /* ---------------- 상태 ---------------- */
  var state = {
    profile: store.get("profile", null),
    tab: "today",
    tarotMode: null,
    breath: { running: false, patternId: "478", phase: 0, remain: 0, cycles: 0, elapsed: 0, raf: 0, last: 0, chime: true },
    currentDreamCat: "전체",
    dreamQuery: "",
    naming: { meaning: "지혜", element: "" },
    bgm: store.get("bgm", false),
    chime: store.get("chime", true),
    matchA: null, matchB: null
  };

  /* ---------------- 오디오 ---------------- */
  var Sound = {
    ctx: null,
    master: null,
    bgmTimer: 0,
    bgmStep: 0,
    ensure: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.5;
          this.master.connect(this.ctx.destination);
        } catch (e) { return null; }
      }
      if (this.ctx.state === "suspended") { this.ctx.resume().catch(function () {}); }
      return this.ctx;
    },
    tone: function (opt) {
      var ctx = this.ensure();
      if (!ctx) return;
      var t = ctx.currentTime + (opt.delay || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = opt.type || "sine";
      o.frequency.setValueAtTime(opt.freq, t);
      if (opt.glide) o.frequency.exponentialRampToValueAtTime(opt.glide, t + (opt.dur || 0.4));
      var vol = opt.gain == null ? 0.18 : opt.gain;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + (opt.attack || 0.012));
      g.gain.exponentialRampToValueAtTime(0.0001, t + (opt.dur || 0.4));
      o.connect(g); g.connect(opt.bus || this.master);
      o.start(t); o.stop(t + (opt.dur || 0.4) + 0.05);
    },
    bell: function () {
      var self = this;
      var base = 528;
      [1, 2.02, 3.01, 4.12, 5.43].forEach(function (m, i) {
        self.tone({ freq: base * m, dur: 2.6 - i * 0.35, gain: 0.16 / (i + 1), type: "sine", attack: 0.005 });
      });
    },
    chime: function () {
      var self = this;
      [880, 1174.7, 1568].forEach(function (f, i) {
        self.tone({ freq: f, dur: 1.5 - i * 0.2, gain: 0.09 / (i + 1), type: "sine", attack: 0.004 });
      });
    },
    pop: function () { this.tone({ freq: 620, glide: 980, dur: 0.18, gain: 0.12, type: "triangle" }); },
    coin: function () {
      var self = this;
      self.tone({ freq: 1180, dur: 0.5, gain: 0.1, type: "triangle" });
      setTimeout(function () { self.tone({ freq: 1560, dur: 0.45, gain: 0.08, type: "sine" }); }, 90);
    },
    startBgm: function () {
      var self = this;
      if (this.bgmTimer) return;
      if (!this.ensure()) return;
      var scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25]; // D 펜타토닉 음역
      var idx = 0;
      var step = function () {
        var f = scale[idx % scale.length];
        var pickIdx = Math.floor(Math.random() * scale.length);
        f = scale[pickIdx];
        self.tone({ freq: f, dur: 2.2, gain: 0.045, type: "triangle", attack: 0.08 });
        if (Math.random() < 0.35) {
          self.tone({ freq: f * 2, dur: 1.2, gain: 0.02, type: "sine", attack: 0.05, delay: 0.25 });
        }
        if (idx % 8 === 0) {
          self.tone({ freq: 73.42, dur: 4.2, gain: 0.035, type: "sine", attack: 0.6 });
        }
        idx++;
      };
      step();
      this.bgmTimer = setInterval(step, 1900);
    },
    stopBgm: function () {
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = 0; }
    }
  };

  /* ---------------- 공통 UI ---------------- */
  var toastTimer = 0;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.toggle("is-top", !!document.querySelector("#sheetRoot.is-open"));
    t.style.bottom = "";
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 2200);
  }

  var sheetEl = null;
  function openSheet(opts) {
    closeSheet();
    var root = $("#sheetRoot");
    root.innerHTML =
      '<div class="sheet-backdrop" data-close="1"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
      '<div class="sheet__grip"></div>' +
      '<div class="sheet__head"><div><h2>' + esc(opts.title) + "</h2>" +
      (opts.sub ? "<p>" + esc(opts.sub) + "</p>" : "") +
      '</div><button class="sheet__close" type="button" data-close="1" aria-label="닫기">✕</button></div>' +
      '<div class="sheet__body">' + (opts.body || "") + "</div></div>";
    root.classList.add("is-open");
    root.onclick = function (e) {
      if (e.target.closest("[data-close]")) closeSheet();
    };
    sheetEl = root;
    if (opts.onMount) opts.onMount(root);
    return root;
  }
  function closeSheet() {
    var root = $("#sheetRoot");
    root.innerHTML = "";
    root.classList.remove("is-open");
    root.onclick = null;
    sheetEl = null;
  }

  function goTab(name) {
    if (state.tab === name && name === "today") { /* 아래로 스크롤 */ }
    state.tab = name;
    $$(".screen").forEach(function (s) { s.classList.toggle("is-active", s.dataset.screen === name); });
    $$(".tab").forEach(function (b) { b.classList.toggle("is-active", b.dataset.tab === name); });
    var scr = $("#screen-" + name);
    if (scr) scr.scrollTop = 0;
    if (name === "saju") renderSajuScreen();
    if (name === "match") prefillMatch();
    if (name === "naming") renderNamingChips();
    if (name === "dream") renderDreams();
  }

  /* ---------------- 날짜 텍스트 ---------------- */
  function lunarText(date) {
    var l = solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
    if (!l) return "";
    var monthNames = ["정월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
    return "음력 " + (l.leap ? "윤" : "") + monthNames[l.m - 1] + " " + l.d + "일";
  }

  /* ---------------- 오늘 화면 ---------------- */
  function todayFortune(profile) {
    var d = new Date();
    var key = todayKey(d);
    var l = solar2lunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
    var seedStr = key + "|" + (profile ? (profile.name || "") + (profile.y || "") + (profile.m || "") + (profile.d || "") : "guest");
    var r = rng(hash(seedStr));
    var score = 60 + Math.floor(r() * 38);        // 60~97
    var cats = CATS.map(function (c, i) {
      var v = clamp(score + Math.floor((r() - 0.5) * 34), 42, 99);
      return { key: c.key, name: c.name, el: c.el, score: v, adv: pick(c.adv, r()) };
    });
    var band = score >= 88 ? "high" : score >= 76 ? "good" : score >= 66 ? "mid" : score >= 56 ? "low" : "rest";
    var title = pick(BAND_TITLES[band], r());
    var desc = pick(BAND_DESC[band], r());
    var color = LUCKY_COLORS[Math.floor(r() * LUCKY_COLORS.length)];
    var num = LUCKY_NUM[Math.floor(r() * LUCKY_NUM.length)];
    var dir = LUCKY_DIR[Math.floor(r() * LUCKY_DIR.length)];
    var item = LUCKY_ITEM[Math.floor(r() * LUCKY_ITEM.length)];
    var advice = pick(ADVICE_POOL, r());
    var il = l ? ganjiIndex(d.getFullYear(), d.getMonth() + 1, d.getDate()) : null;
    var ilLine = il !== null ? DAILY_ILJIN_LINES[jiOf(il) % 12] : "";
    return {
      score: score, band: band, title: title, desc: desc, cats: cats,
      color: color, num: num, dir: dir, item: item, advice: advice,
      iljin: il !== null ? STEMS[ganOf(il)].k + BRANCHES[jiOf(il)].k + "일" : "",
      iljinHanja: il !== null ? STEMS[ganOf(il)].h + BRANCHES[jiOf(il)].h : "",
      ilLine: ilLine, lunar: l
    };
  }

  function greetingText(profile) {
    var h = new Date().getHours();
    var who = profile && profile.name ? profile.name + "님, " : "";
    if (h < 5) return who + "아직 깨어 있는 달빛 아래, 마음이 조용해지는 시간이에요.";
    if (h < 11) return who + "아침의 기운이 마을에 번지고 있어요. 오늘의 첫걸음은 가볍게.";
    if (h < 16) return who + "햇살이 한가운데 있는 시간, 마을에 잔잔한 기운이 흐릅니다.";
    if (h < 20) return who + "해가 지고 등불이 켜집니다. 오늘의 이야기를 풀어볼까요.";
    return who + "달빛이 마을을 감싸고 있어요. 오늘 하루도 수고 많았습니다.";
  }

  function renderToday() {
    var d = new Date();
    var f = todayFortune(state.profile);
    $("#solarDate").textContent = d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + WEEKDAY[d.getDay()] + "요일";
    var lt = f.lunar ? "음력 " + (f.lunar.leap ? "윤" : "") + f.lunar.m + "월 " + f.lunar.d + "일" : "음력 정보 없음";
    $("#lunarDate").textContent = lt;
    $("#iljinChip").textContent = f.iljin || "—";
    $("#greeting").textContent = greetingText(state.profile);

    $("#scoreTitle").textContent = f.title;
    $("#scoreNum").textContent = "0";
    $("#scoreDesc").textContent = f.desc;
    $("#scoreRing").style.setProperty("--p", 0);
    setTimeout(function () {
      $("#scoreRing").style.setProperty("--p", f.score);
      animateNumber($("#scoreNum"), f.score, 900);
    }, 180);

    $("#catList").innerHTML = f.cats.map(function (c) {
      return '<div class="cat"><div class="cat__top"><b>' + c.name + "</b><span>" + c.score + "</span></div>" +
        '<div class="cat__bar"><i class="cat__fill" data-el="' + c.el + '" style="width:' + c.score + '%"></i></div></div>';
    }).join("");

    $("#luckyRow").innerHTML =
      '<div class="lucky"><small>행운의 색</small><b><i class="lucky__swatch" style="background:' + f.color[1] + '"></i>' + f.color[0] + "</b></div>" +
      '<div class="lucky"><small>행운의 숫자</small><b>' + f.num + "</b></div>" +
      '<div class="lucky"><small>행운의 방향</small><b>' + f.dir + "</b></div>";

    $("#adviceText").textContent = f.advice + " " + (f.cats[0] ? f.cats[0].adv : "");
    $("#todayTags").innerHTML = '<span class="tag">오늘 해볼 일 · ' + f.item + "</span>" +
      '<span class="tag">' + f.iljin + (f.ilLine ? " · " + f.ilLine.split(",")[0] : "") + "</span>";

    var nudge = $("#profileNudge");
    nudge.innerHTML = state.profile ? "" :
      '<button class="nudge" type="button" data-go="saju"><span class="nudge__ico">📜</span>' +
      '<span class="nudge__body"><b>내 사주를 등록해두면</b>' +
      '<small>오늘의 운세와 궁합이 당신의 여덟 글자로 바뀌어요</small></span>' +
      '<span class="nudge__arrow">›</span></button>';

    var grid = [
      { go: "saju", e: "📜", t: "사주팔자", s: state.profile ? "내 여덟 글자 다시 보기" : "태어난 날로 읽는 기운", badge: state.profile ? "MY" : "시작" },
      { go: "tarot", e: "🃏", t: "타로", s: "한 장으로 보는 오늘", badge: "오늘" },
      { go: "dream", e: "🍵", t: "꿈풀이", s: "간밤의 꿈을 검색", badge: DREAMS.length + "가지" },
      { go: "match", e: "💞", t: "궁합", s: "두 사람의 오행 이야기", badge: "NEW" }
    ];
    $("#featureGrid").innerHTML = grid.map(function (g) {
      return '<button class="feature" type="button" data-go="' + g.go + '">' +
        '<span class="feature__badge">' + g.badge + "</span>" +
        '<span class="feature__emoji">' + g.e + "</span>" +
        '<span class="feature__title">' + g.t + "</span>" +
        '<span class="feature__sub">' + g.s + "</span></button>";
    }).join("");

    $("#liveCount").textContent = String(9 + Math.floor(Math.random() * 8));
  }

  function animateNumber(node, to, dur) {
    var start = performance.now();
    function frame(t) {
      var p = clamp((t - start) / dur, 0, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- 벚꽃 / 주민 ---------------- */
  function spawnPetals() {
    var box = $("#petals");
    box.innerHTML = "";
    for (var i = 0; i < 14; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.style.left = (Math.random() * 100) + "%";
      p.style.animationDuration = (7 + Math.random() * 9) + "s";
      p.style.animationDelay = (-Math.random() * 12) + "s";
      p.style.setProperty("--drift", (Math.random() * 60 - 30) + "px");
      p.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      p.style.transform = "scale(" + (0.6 + Math.random() * 0.8).toFixed(2) + ")";
      box.appendChild(p);
    }
  }

  function spawnVillagers() {
    var box = $("#villagers");
    box.innerHTML = VILLAGERS.map(function (v, i) {
      return '<button class="villager" type="button" data-villager="' + i + '" ' +
        'style="left:calc(' + v.x + '% - 17px); top:calc(' + v.y + '% - 17px); animation-delay:' + (i * 0.7) + 's" ' +
        'aria-label="마을 주민 ' + v.name + '">' +
        '<span class="villager__face"><span class="villager__hat">' + v.hat + '</span>' +
        '<span class="villager__blush villager__blush--l"></span><span class="villager__blush villager__blush--r"></span>' +
        '<span class="villager__mouth"></span></span></button>';
    }).join("");
  }

  function showVillagerSpeech(btn, i) {
    var v = VILLAGERS[i];
    var line = v.name + ": " + v.lines[Math.floor(Math.random() * v.lines.length)];
    var old = $(".bubble");
    if (old) old.remove();
    var b = document.createElement("div");
    b.className = "bubble";
    b.textContent = line;
    var host = btn.parentElement;
    host.appendChild(b);
    var r = btn.getBoundingClientRect(), hr = host.getBoundingClientRect();
    var left = btn.offsetLeft + 26;
    left = Math.min(left, hr.width - 200);
    b.style.left = Math.max(6, left) + "px";
    b.style.top = (btn.offsetTop - 42) + "px";
    Sound.pop();
    clearTimeout(b._t);
    b._t = setTimeout(function () { b.remove(); }, 4200);
  }

  /* ---------------- 사주 화면 ---------------- */
  function yearOptions() {
    var now = new Date().getFullYear();
    var out = [];
    for (var y = now; y >= 1930; y--) out.push(y);
    return out;
  }
  function fillDateSelects() {
    var ySel = $("#sajuYear"), mSel = $("#sajuMonth"), dSel = $("#sajuDay");
    ySel.innerHTML = yearOptions().map(function (y) { return "<option value='" + y + "'" + (y === 1995 ? " selected" : "") + ">" + y + "년</option>"; }).join("");
    mSel.innerHTML = Array.from({ length: 12 }, function (_, i) { return "<option value='" + (i + 1) + "'>" + (i + 1) + "월</option>"; }).join("");
    dSel.innerHTML = Array.from({ length: 31 }, function (_, i) { return "<option value='" + (i + 1) + "'>" + (i + 1) + "일</option>"; }).join("");
    var hourSel = $("#sajuHour");
    var opts = ['<option value="">모름 (시주 제외)</option>'];
    for (var h = 0; h < 24; h++) {
      var ji = HOUR_BRANCH[Math.floor(((h + 1) % 24) / 2)];
      opts.push('<option value="' + h + '">' + pad(h) + "시 · " + ji + "</option>");
    }
    hourSel.innerHTML = opts.join("");
    ["#matchHourA", "#matchHourB"].forEach(function (sel) {
      $(sel).innerHTML = opts.join("");
    });
  }

  function daysInMonth(y, m, cal, leap) {
    if (cal === "lunar") {
      if (y < 1900 || y > 2049) return 29;
      if (leap) return leapDaysOf(y) || 29;
      return monthDaysOf(y, m) || 30;
    }
    return new Date(y, m, 0).getDate();
  }

  function syncDayOptions() {
    var cal = readSeg("calendar") || "solar";
    var y = +$("#sajuYear").value, m = +$("#sajuMonth").value;
    var leap = cal === "lunar" && $("#sajuLeap").checked;
    var dim = daysInMonth(y, m, cal, leap);
    var dSel = $("#sajuDay");
    var cur = +dSel.value || 1;
    if (dSel.options.length !== dim) {
      var html = "";
      for (var i = 1; i <= dim; i++) html += "<option value='" + i + "'>" + i + "일</option>";
      dSel.innerHTML = html;
      dSel.value = String(Math.min(cur, dim));
    }
  }

  function readSeg(name) {
    var box = $('.segmented[data-seg="' + name + '"]');
    var on = box ? box.querySelector(".is-on") : null;
    return on ? on.dataset.v : null;
  }

  function sajuInputFromForm() {
    var y = +$("#sajuYear").value, m = +$("#sajuMonth").value, d = +$("#sajuDay").value;
    var hv = $("#sajuHour").value;
    var cal = readSeg("calendar") || "solar";
    var leap = $("#sajuLeap").checked;
    return {
      name: $("#sajuName").value.trim(),
      cal: cal, y: y, m: m, d: d, leap: leap,
      hour: hv === "" ? null : +hv,
      gender: readSeg("gender") || "f"
    };
  }

  function buildSaju(input) {
    var solar = { y: input.y, m: input.m, d: input.d };
    var lunar = null;
    if (input.cal === "lunar") {
      if (input.y < 1900 || input.y > 2049) return null;
      if (input.leap && leapMonthOf(input.y) !== input.m) return null;
      var maxD = input.leap ? leapDaysOf(input.y) : monthDaysOf(input.y, input.m);
      if (!maxD || input.d > maxD) return null;
      var conv = lunar2solar(input.y, input.m, input.d, input.leap);
      if (!conv) return null;
      solar = conv;
      lunar = { y: input.y, m: input.m, d: input.d, leap: !!input.leap };
    } else {
      if (input.d > new Date(input.y, input.m, 0).getDate()) return null;
      var l = solar2lunar(input.y, input.m, input.d);
      if (l) lunar = l;
    }
    var s = calcSaju({
      y: solar.y, m: solar.m, d: solar.d, hour: input.hour,
      name: input.name, gender: input.gender, solar: solar, lunar: lunar
    });
    s.input = input;
    s.solar = solar;
    s.lunar = lunar;
    s.birthLabel = solar.y + "년 " + solar.m + "월 " + solar.d + "일" +
      (input.hour !== null && input.hour !== undefined ? " " + pad(input.hour) + "시" : " (시각 모름)");
    return s;
  }

  function pillarHTML(p) {
    var st = STEMS[ganOf(p.idx)], br = BRANCHES[jiOf(p.idx)];
    return '<div class="pillar"><div class="pillar__label">' + p.label + "</div>" +
      '<span class="pillar__char pillar__char--stem">' + st.h + "</span>" +
      '<span class="pillar__ko">' + st.k + " · " + EL[st.el].k + "</span>" +
      '<span class="pillar__char pillar__char--branch">' + br.h + "</span>" +
      '<span class="pillar__ko">' + br.k + " · " + EL[br.el].k + "</span>" +
      '<span class="pillar__els"><i class="pillar__el el-' + st.el + '">' + EL[st.el].h +
      '</i><i class="pillar__el el-' + br.el + '">' + EL[br.el].h + "</i></span></div>";
  }

  var STEM_READING = {
    0: { nick: "큰 나무", body: "곧게 뻗어 하늘을 향하는 나무의 기운입니다. 방향이 정해지면 흔들리지 않고 밀고 나가는 힘이 있어, 주변에서 자연스럽게 중심을 맡게 됩니다. 정직하고 책임감이 강한 대신, 한 번 세운 뜻을 굽히지 않아 고집으로 보일 때가 있습니다." },
    1: { nick: "유연한 덩굴", body: "바람에 따라 모양을 바꾸며 자라는 덩굴의 기운입니다. 사람 사이의 결을 잘 읽고 섬세하게 적응하는 재능이 있어, 어디에 놓여도 자기 자리를 만들어 냅니다. 다만 마음이 여려 결정을 미루는 습관을 조심하면 좋습니다." },
    2: { nick: "한낮의 태양", body: "세상을 환하게 비추는 태양의 기운입니다. 감정이 밝고 표현이 시원해 사람들을 끌어당기며, 시작하는 일에 열정이 넘칩니다. 기운이 크게 오르내리므로, 지칠 때를 미리 알아채고 쉬어주는 것이 오래 빛나는 비결입니다." },
    3: { nick: "촛불", body: "어둠 속을 조용히 밝히는 촛불의 기운입니다. 겉으로는 차분해 보여도 안에는 뜨거운 집중력이 있어, 한 가지에 깊이 파고드는 힘이 뛰어납니다. 섬세한 대신 서운함을 오래 담아두는 편이라, 표현을 조금만 더 하면 좋습니다." },
    4: { nick: "큰 산", body: "자리를 지키며 만물을 품는 산의 기운입니다. 신뢰가 두터워 사람들이 기대를 걸고, 급한 일에도 흔들리지 않는 안정감이 있습니다. 변화에 대한 저항이 조금 있어, 작은 새로움부터 받아들이면 더 넓어집니다." },
    5: { nick: "기름진 밭", body: "무엇이든 자라게 하는 밭의 기운입니다. 현실 감각이 좋고 돌보는 일에 능해, 가까운 사람들을 실질적으로 돕습니다. 정성에 비해 인정을 잘 받지 못할 때가 있으니, 자신의 몫도 챙기는 연습이 필요합니다." },
    6: { nick: "단단한 원석", body: "아직 다듬어지지 않은 원석의 기운입니다. 결단이 빠르고 옳고 그름이 분명해, 어려운 자리에서 힘을 발휘합니다. 강한 추진력 뒤에 부드러운 말 한마디를 더하면 사람이 더 따르게 됩니다." },
    7: { nick: "세공된 보석", body: "정교하게 빛나는 보석의 기운입니다. 미적 감각과 판단이 예리해 완성도를 높이는 일에 강합니다. 스스로에게 기준이 높아 쉽게 만족하지 못하니, 잘된 부분을 먼저 인정해 주세요." },
    8: { nick: "큰 바다", body: "모든 물을 받아들이는 바다의 기운입니다. 생각이 넓고 포부가 커, 긴 호흡으로 큰일을 해냅니다. 흐름을 타는 능력이 뛰어난 만큼, 때로는 방향을 스스로 정해보면 성취가 빨라집니다." },
    9: { nick: "이슬비", body: "조용히 스며들어 만물을 적시는 이슬비의 기운입니다. 지혜롭고 섬세하며, 말보다 분위기로 사람을 움직입니다. 감정을 안으로 삭이는 편이라, 믿는 사람에게는 마음을 소리 내어 말해보세요." }
  };

  var YEAR_2026 = {
    0: "2026년은 나무가 더 깊이 뿌리내리는 해입니다. 성장의 속도보다 방향이 중요한 때이니, 하나를 골라 오래 가져가 보세요.",
    1: "2026년은 덩굴이 담장을 넘어 새 가지를 뻗는 해입니다. 낯선 자리에서 뜻밖의 인연이 생기니, 먼저 인사하는 쪽이 되어 보세요.",
    2: "2026년은 태양이 한껏 높이 뜨는 해입니다. 드러내고 싶었던 일을 세상에 꺼내기 좋으며, 건강한 휴식이 성취의 크기를 결정합니다.",
    3: "2026년은 촛불이 여럿 모여 방을 밝히는 해입니다. 혼자 하던 일을 나누면 빛이 커집니다. 표현을 조금 더 늘려보세요.",
    4: "2026년은 산에 새 길이 나는 해입니다. 지키던 것을 조금 내려놓으면 오히려 더 큰 안정이 찾아옵니다.",
    5: "2026년은 밭에 좋은 씨앗이 떨어지는 해입니다. 꾸준히 가꾼 일이 결실을 맺으니, 기록과 정리를 게을리하지 마세요.",
    6: "2026년은 원석이 세공되어 빛을 보는 해입니다. 결단한 일이 평가로 돌아오니, 중요한 선택을 미루지 마세요.",
    7: "2026년은 보석이 제자리를 찾는 해입니다. 기준을 조금 낮추면 사람과 일이 함께 편안해집니다.",
    8: "2026년은 바다에 새 물길이 트이는 해입니다. 멀리 보는 판단이 맞으니 큰 그림을 그려보세요.",
    9: "2026년은 이슬비가 마른 땅을 적시는 해입니다. 조용한 노력이 드디어 눈에 띄니, 서두르지 않아도 괜찮습니다."
  };
  var EL_BOOST = {
    mok: "숲이나 나무가 있는 곳에서 걷고, 초록색 소품을 곁에 두세요. 아침 시간을 가볍게 시작하는 습관이 기운을 살립니다.",
    hwa: "햇빛을 충분히 받고, 밝은 대화를 나누세요. 붉은 계열의 작은 소품이 기운을 북돋웁니다.",
    to: "규칙적으로 먹고 자는 것이 가장 좋은 보약입니다. 도자기나 흙색 소품, 정돈된 공간이 안정을 줍니다.",
    geum: "물건을 정리하고 결정을 미루지 않는 것이 힘을 만듭니다. 흰색·회색 계열, 서쪽 방향이 도움이 됩니다.",
    su: "물을 자주 마시고 잠을 충분히 자세요. 남색·검정 계열과 북쪽 방향, 조용한 음악이 기운을 채웁니다."
  };

  function renderSajuScreen() {
    if (state.profile) {
      var s = buildSaju(state.profile);
      if (s) { renderSajuResult(s, true); return; }
    }
    if (state.lastSaju) { renderSajuResult(state.lastSaju, false); return; }
    $("#sajuEmpty").hidden = false;
    $("#sajuResult").hidden = true;
  }

  function renderSajuResult(s, saved) {
    $("#sajuEmpty").hidden = true;
    var out = $("#sajuResult");
    out.hidden = false;
    var strongest = EL[s.strongest].k + "(" + EL[s.strongest].h + ")";
    var weakest = EL[s.weakest].k + "(" + EL[s.weakest].h + ")";
    var dayStem = s.dayGan;
    var reading = STEM_READING[dayStem];
    var maxCount = Math.max.apply(null, EL_ORDER.map(function (e) { return s.counts[e]; })) || 1;

    var elRows = EL_ORDER.map(function (e) {
      var n = s.counts[e];
      var pct = Math.round((n / s.total) * 100);
      return '<div class="oheng__row"><span class="oheng__name">' + EL[e].k + " " + EL[e].h + "</span>" +
        '<span class="oheng__track"><i class="oheng__fill" data-el="' + e + '" style="width:' + (n / maxCount * 100) + '%"></i></span>' +
        '<span class="oheng__num">' + n + '·' + pct + "%</span></div>";
    }).join("");

    var fill = s.counts[s.weakest] === 0
      ? "여덟 글자에 " + EL[s.weakest].k + " 기운이 거의 없어, 그 자리를 생활 속에서 채워주면 균형이 좋아집니다."
      : EL[s.weakest].k + " 기운이 가장 적습니다. 아래 보완법을 참고해 보세요.";

    var genderTip = s.gender === "m"
      ? "남성 사주로 보았을 때, 지금의 기운은 책임을 지는 자리에서 더 단단해집니다."
      : "여성 사주로 보았을 때, 지금의 기운은 관계와 감정의 결을 다듬을수록 빛이 납니다.";

    var dateText = s.birthLabel + (s.lunar ? " · 음력 " + (s.lunar.leap ? "윤" : "") + s.lunar.m + "월 " + s.lunar.d + "일" : "");
    var yearGan = s.yearGan;

    out.innerHTML =
      '<div class="result-head"><div class="name">' + (s.name ? esc(s.name) : "당신") + "의 사주</div>" +
      '<div class="meta">' + dateText + " · " + s.term + " 절기</div></div>" +
      '<div class="card" style="padding:14px 12px 12px"><div class="pillars" style="grid-template-columns:repeat(' + s.pillars.length + ',1fr)">' + s.pillars.map(pillarHTML).join("") + "</div>" +
      '<p class="mini-note">일간은 <b>' + STEMS[dayStem].h + "(" + STEMS[dayStem].k + ")</b> — " + reading.nick + "의 기운입니다." +
      (s.hourIdx === null ? " 태어난 시각을 알면 시주까지 함께 볼 수 있어요." : "") + "</p></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head">' +
      '<span class="seal seal--sm">運</span><h3>오행의 분포</h3></div>' +
      '<div class="oheng">' + elRows + "</div>" +
      '<p class="mini-note">가장 강한 기운은 <b>' + strongest + "</b>, 가장 적은 기운은 <b>" + weakest + "</b>입니다. " + fill + "</p></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head">' +
      '<span class="seal seal--sm">性</span><h3>타고난 성정</h3></div>' +
      "<p>" + reading.body + "</p>" +
      '<div class="tag-row"><span class="tag">강점 · ' + strongest + '</span><span class="tag">보완 · ' + weakest + '</span>' +
      '<span class="tag">일간 ' + STEMS[dayStem].k + "</span></div></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head">' +
      '<span class="seal seal--sm">年</span><h3>' + new Date().getFullYear() + "년의 흐름</h3></div>" +
      "<p>" + (YEAR_2026[dayStem] || YEAR_2026[0]) + "</p>" +
      '<p class="mini-note">' + genderTip + "</p></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head">' +
      '<span class="seal seal--sm">補</span><h3>' + EL[s.weakest].k + " 기운 채우기</h3></div>" +
      "<p>" + EL_BOOST[s.weakest] + "</p></div>" +

      '<div class="row-actions">' +
      (saved ? '<button class="btn btn--ghost" type="button" id="editProfileBtn">정보 수정</button>' +
        '<button class="btn btn--soft" type="button" id="recalcBtn">다시 보기</button>'
        : '<button class="btn btn--ghost" type="button" id="recalcBtn">다시 입력</button>' +
        '<button class="btn btn--primary" type="button" id="saveProfileBtn">프로필 저장</button>') +
      "</div>" +
      (saved ? "" : '<p class="footnote">프로필을 저장하면 오늘의 운세와 궁합에 자동으로 쓰여요.</p>') +
      '<p class="mini-note" style="text-align:center">양력·음력 변환은 한국천문연구원 음력 데이터를 기준으로 하며, 절기 경계일은 하루쯤 어긋날 수 있어요. 해석은 재미와 참고용입니다.</p>';

    var saveBtn = $("#saveProfileBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        var p = {
          name: s.input.name, cal: s.input.cal, y: s.input.y, m: s.input.m, d: s.input.d,
          leap: s.input.leap, hour: s.input.hour, gender: s.input.gender, savedAt: Date.now()
        };
        state.profile = p;
        store.set("profile", p);
        toast("사주 프로필을 저장했어요");
        Sound.chime();
        renderToday();
        renderSajuResult(buildSaju(p), true);
      });
    }
    var edit = $("#editProfileBtn");
    if (edit) edit.addEventListener("click", function () {
      $("#sajuEmpty").hidden = false;
      out.hidden = true;
      prefillSajuForm(state.profile);
      $("#sajuName").focus();
    });
    var re = $("#recalcBtn");
    if (re) re.addEventListener("click", function () {
      $("#sajuEmpty").hidden = false;
      out.hidden = true;
      if (!saved) { $("#sajuName").focus(); }
      prefillSajuForm(saved ? state.profile : null);
    });

    // 애니메이션
    setTimeout(function () {
      $$(".oheng__fill", out).forEach(function (n) { n.style.width = n.style.width; });
    }, 30);
  }

  function prefillSajuForm(p) {
    if (!p) return;
    $("#sajuName").value = p.name || "";
    $("#sajuYear").value = p.y;
    $("#sajuMonth").value = p.m;
    $("#sajuDay").value = p.d;
    $("#sajuLeap").checked = !!p.leap;
    $("#sajuHour").value = p.hour === null || p.hour === undefined ? "" : p.hour;
    setSeg("calendar", p.cal || "solar");
    setSeg("gender", p.gender || "f");
    updateCalendarHint();
  }
  function setSeg(name, v) {
    var box = $('.segmented[data-seg="' + name + '"]');
    if (!box) return;
    $$("button", box).forEach(function (b) { b.classList.toggle("is-on", b.dataset.v === v); });
  }
  function updateCalendarHint() {
    var cal = readSeg("calendar");
    $("#calendarHint").textContent = cal === "lunar"
      ? "음력으로 계산해요. 윤달이면 위의 체크를 눌러주세요."
      : "양력 그대로 계산해요. 절기 경계일은 하루쯤 어긋날 수 있어요.";
    $("#sajuLeap").closest(".checkline").style.display = cal === "lunar" ? "" : "none";
    syncDayOptions();
  }

  /* ---------------- 타로 ---------------- */
  function roman(n) {
    if (!n) return "0";
    var table = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    var out = "";
    table.forEach(function (t) { while (n >= t[0]) { out += t[1]; n -= t[0]; } });
    return out;
  }

  function renderTarotStage() {
    $("#tarotIntro").hidden = true;
    $("#tarotStage").hidden = false;
    $("#tarotCards").innerHTML = "";
    $("#tarotReadings").innerHTML = "";
    var deck = $("#tarotDeck");
    deck.innerHTML = "";
    var n = 4;
    for (var i = 0; i < n; i++) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "tdeck-card";
      c.style.transform = "rotate(" + ((i - (n - 1) / 2) * 4) + "deg) translateX(" + ((i - (n - 1) / 2) * 10) + "px)";
      c.setAttribute("aria-label", "카드 뽑기");
      c.addEventListener("click", drawTarot);
      deck.appendChild(c);
    }
    $("#tarotHint").textContent = state.tarotMode === "one" ? "덱을 눌러 오늘의 카드를 뽑아보세요" : "덱을 눌러 세 장을 뽑아보세요";
  }

  function drawTarot() {
    var isThree = state.tarotMode === "three";
    var count = isThree ? 3 : 1;
    var positions = isThree ? ["과거", "현재", "미래"] : ["오늘의 카드"];
    var deck = $("#tarotDeck");
    $$(".tdeck-card", deck).forEach(function (c) {
      c.disabled = true;
      c.style.opacity = "0.35";
    });
    var cards = shuffle(TAROT).slice(0, count);
    var box = $("#tarotCards");
    if (count === 1) {
      box.style.gridTemplateColumns = "minmax(0,170px)";
      box.style.justifyContent = "center";
      box.className = "tarot-cards tarot-cards--one";
    } else {
      box.style.gridTemplateColumns = "repeat(3,1fr)";
      box.style.justifyContent = "";
      box.className = "tarot-cards";
    }
    box.innerHTML = cards.map(function (c, i) {
      var rev = Math.random() < 0.42;
      c._rev = rev;
      return '<button class="tcard" type="button" data-i="' + i + '" aria-label="카드 뒤집기">' +
        '<span class="tcard__inner"><span class="tcard__face tcard__back"></span>' +
        '<span class="tcard__face tcard__front' + (rev ? " is-rev" : "") + '">' +
        '<span class="tcard__num">' + roman(TAROT.indexOf(c)) + "</span>" +
        '<span class="tcard__pos">' + positions[i] + "</span>" +
        '<span class="tcard__symbol">' + c.s + "</span>" +
        '<span class="tcard__name">' + c.n + "</span>" +
        '<span class="tcard__kw">' + c.kw + "</span>" +
        (rev ? '<span class="tcard__rev">역방향</span>' : "") +
        "</span></span></button>";
    }).join("");
    $("#tarotHint").textContent = "카드를 눌러 뒤집어 보세요";

    $$(".tcard", box).forEach(function (el, i) {
      el.addEventListener("click", function () {
        if (el.classList.contains("is-flipped")) return;
        el.classList.add("is-flipped");
        Sound.chime();
        var all = $$(".tcard", box).filter(function (x) { return x.classList.contains("is-flipped"); });
        if (all.length === count) renderTarotReadings(cards, positions);
      });
    });
    // 조금 뒤 자동으로 살짝 안내
    setTimeout(function () {
      if (count === 1) {
        var first = $(".tcard", box);
        if (first) first.classList.add("is-flipped");
        Sound.chime();
        renderTarotReadings(cards, positions);
      }
    }, 700);
    Sound.pop();
  }

  function renderTarotReadings(cards, positions) {
    var box = $("#tarotReadings");
    box.innerHTML = cards.map(function (c, i) {
      return '<div class="card tread" style="animation-delay:' + (i * 0.12) + 's">' +
        '<div class="tread__head"><span class="tread__pos">' + positions[i] + "</span>" +
        '<span class="tread__name">' + c.s + " " + c.n + (c._rev ? " (역방향)" : "") + "</span>" +
        '<span class="tread__lucky">' + c.kw + "</span></div>" +
        "<p>" + (c._rev ? c.rev : c.up) + "</p></div>";
    }).join("");
  }

  /* ---------------- 꿈풀이 ---------------- */
  function renderDreamCats() {
    $("#dreamCats").innerHTML = DREAM_CATS.map(function (c) {
      return '<button class="chip' + (state.currentDreamCat === c ? " is-on" : "") +
        '" type="button" data-cat="' + c + '">' + c + "</button>";
    }).join("");
  }

  function renderDreams() {
    renderDreamCats();
    var q = state.dreamQuery.trim();
    var list = DREAMS.filter(function (d) {
      if (state.currentDreamCat !== "전체" && d.c !== state.currentDreamCat) return false;
      if (!q) return true;
      return (d.t + " " + d.k + " " + d.m).indexOf(q) > -1;
    });
    $("#dreamCount").textContent = q || state.currentDreamCat !== "전체"
      ? "검색 결과 " + list.length + "가지" : "꿈 " + DREAMS.length + "가지를 모았어요";
    var host = $("#dreamList");
    if (!list.length) {
      host.innerHTML = '<p class="empty">그 꿈은 아직 찻집 장부에 없어요.<br>다른 낱말로 검색해 보시겠어요? 예) 뱀, 물, 돈, 이사</p>';
      return;
    }
    host.innerHTML = list.map(function (d, i) {
      var luckClass = d.luck === "good" ? "luck--good" : d.luck === "bad" ? "luck--bad" : "luck--mid";
      var luckText = d.luck === "good" ? "길몽" : d.luck === "bad" ? "주의" : "중립";
      return '<button class="dream-item" type="button" data-dream="' + DREAMS.indexOf(d) + '">' +
        '<span class="dream-item__emoji">' + d.e + "</span>" +
        '<span class="dream-item__body"><span class="dream-item__title">' + d.t +
        '<span class="luck ' + luckClass + '">' + luckText + "</span></span>" +
        '<span class="dream-item__preview">' + d.m.slice(0, 46) + "…</span></span></button>";
    }).join("");
  }

  function openDream(i) {
    var d = DREAMS[i];
    var luckText = d.luck === "good" ? "길몽" : d.luck === "bad" ? "마음 챙김" : "중립";
    openSheet({
      title: d.e + " " + d.t + " 꿈",
      sub: d.c + " · " + luckText,
      body: "<p style=\"font-size:12.5px;line-height:1.85;color:var(--ink-2)\">" + d.m + "</p>" +
        '<div class="tag-row">' + d.k.split(",").map(function (k) { return '<span class="tag">' + k.trim() + "</span>"; }).join("") + "</div>" +
        '<div class="card read-card" style="padding:14px 15px;margin-top:14px"><div class="read-card__head"><span class="seal seal--sm">夢</span><h3>오늘 이 꿈을 꿨다면</h3></div>' +
        "<p>" + (d.luck === "good"
          ? "좋은 기운이 들어오는 꿈이에요. 오늘은 미뤄둔 연락이나 작은 시도를 해보면 그 기운을 이어받기 좋습니다."
          : d.luck === "bad"
            ? "마음이 긴장하고 있다는 신호로 읽어요. 오늘은 무리한 결정을 피하고, 몸과 마음을 쉬게 해주세요."
            : "특별한 길흉보다 지금의 마음 상태를 비추는 꿈이에요. 잠시 앉아 스스로에게 물어보면 답이 보입니다.") +
        "</p></div>" +
        '<button class="btn btn--primary btn--block" type="button" data-close="1" style="margin-top:14px">찻집 나가기</button>'
    });
  }

  /* ---------------- 작명 ---------------- */
  function renderNamingChips() {
    $("#namingMeanings").innerHTML = NAME_MEANINGS.map(function (m) {
      return '<button class="chip' + (state.naming.meaning === m ? " is-on" : "") +
        '" type="button" data-meaning="' + m + '">' + m + "</button>";
    }).join("");
    var els = [{ id: "", label: "자동" }].concat(EL_ORDER.map(function (e) { return { id: e, label: EL[e].k }; }));
    $("#namingElements").innerHTML = els.map(function (e) {
      return '<button class="chip' + (state.naming.element === e.id ? " is-on" : "") +
        '" type="button" data-element="' + e.id + '">' + e.label + "</button>";
    }).join("");
  }

  function generateNames(surname, meaning, element) {
    var pool = HANJA.filter(function (c) {
      if (element && c.el !== element) return false;
      return c.tags.indexOf(meaning) > -1;
    });
    var fallback = HANJA.filter(function (c) { return element ? c.el === element : true; });
    if (pool.length < 3) pool = pool.concat(fallback);
    var r = rng(hash(surname + meaning + element + todayKey()));
    var out = [];
    var usedGiven = {};
    var pairs = [];
    for (var i = 0; i < pool.length; i++) {
      for (var j = 0; j < pool.length; j++) {
        if (i === j) continue;
        if (pool[i].h === pool[j].h) continue;
        pairs.push([pool[i], pool[j]]);
      }
    }
    pairs = shuffle(pairs);
    for (var k = 0; k < pairs.length && out.length < 4; k++) {
      var a = pairs[k][0], b = pairs[k][1];
      var given = a.k + b.k;
      if (usedGiven[given]) continue;
      var ko = surname + given;
      if (ko.length > 5) continue;
      usedGiven[given] = 1;
      out.push({
        ko: ko, h: a.h + b.h, chars: [a, b], score: 76 + Math.floor(r() * 21),
        mean: surname + " " + given + " — ‘" + a.m + "’, ‘" + b.m + "’의 뜻을 담았습니다. " +
          EL[a.el].k + "·" + EL[b.el].k + " 기운이 나란히 흐르는 이름입니다."
      });
    }
    return out;
  }

  function renderNamingResults(list, surname) {
    var host = $("#namingResults");
    if (!list.length) {
      host.innerHTML = '<p class="empty">조건에 맞는 이름을 찾지 못했어요. 뜻이나 기운을 조금 바꿔보세요.</p>';
      return;
    }
    host.innerHTML = list.map(function (n, i) {
      return '<div class="card name-card" style="animation-delay:' + (i * .08) + 's">' +
        '<div class="name-card__top"><div><span class="name-card__name">' + esc(n.ko) + "</span>" +
        '<span class="name-card__hanja">' + n.h + "</span></div>" +
        '<div class="name-card__score"><b>' + n.score + "</b> / 100</div></div>" +
        '<p class="name-card__mean">' + esc(n.mean) + "</p>" +
        '<div class="name-card__els">' + n.chars.map(function (c) {
          return '<span class="tag">' + c.h + " " + c.k + " · " + EL[c.el].k + "</span>";
        }).join("") + "</div></div>";
    }).join("") +
      '<button class="btn btn--soft btn--block" type="button" id="namingAgain" style="margin-top:12px">다른 이름 더 보기</button>' +
      '<p class="footnote">' + NAMING_DISCLAIMER + "</p>";
  }

  /* ---------------- 궁합 ---------------- */
  function personFromDate(name, dateStr, hour) {
    if (!dateStr) return null;
    var parts = dateStr.split("-");
    var y = +parts[0], m = +parts[1], d = +parts[2];
    return buildSaju({ name: name, cal: "solar", y: y, m: m, d: d, leap: false, hour: hour === "" ? null : +hour, gender: "f" });
  }

  function relationText(a, b) {
    if (a === b) return { icon: "🤝", label: "비화(같은 기운)", tone: "친구" };
    if (GEN[a] === b) return { icon: "🌱", label: EL[a].k + "생" + EL[b].k + " (상생)", tone: "生" };
    if (GEN[b] === a) return { icon: "🌿", label: EL[b].k + "생" + EL[a].k + " (상생)", tone: "生" };
    if (OVERCOME[a] === b) return { icon: "⚡", label: EL[a].k + "극" + EL[b].k + " (상극)", tone: "克" };
    if (OVERCOME[b] === a) return { icon: "⚡", label: EL[b].k + "극" + EL[a].k + " (상극)", tone: "克" };
    return { icon: "🫧", label: "무난한 흐름", tone: "平" };
  }

  function matchScore(sa, sb) {
    var ea = STEMS[sa.dayGan].el, eb = STEMS[sb.dayGan].el;
    var rel = relationText(ea, eb);
    var base = rel.tone === "生" ? 82 : rel.tone === "친구" ? 74 : rel.tone === "克" ? 60 : 68;
    // 오행 균형 보완
    var diff = 0;
    EL_ORDER.forEach(function (e) { diff += Math.abs(sa.counts[e] - sb.counts[e]); });
    base += clamp(8 - diff, -4, 8);
    // 서로의 부족한 기운을 채워주면 가산
    if (sa.counts[sa.weakest] === 0 && sb.counts[sa.weakest] >= 2) base += 4;
    if (sb.counts[sb.weakest] === 0 && sa.counts[sb.weakest] >= 2) base += 4;
    return { score: clamp(Math.round(base), 52, 97), rel: rel, ea: ea, eb: eb };
  }

  function matchAdvice(res, sa, sb) {
    var el1 = EL[res.ea].k, el2 = EL[res.eb].k;
    if (res.rel.tone === "生") {
      return el1 + "의 기운이 " + el2 + "의 기운을 자연스럽게 키워주는 사이입니다. 한 사람이 말을 꺼내면 다른 한 사람이 받아주는 흐름이 좋아요. 다만 주는 쪽이 지치지 않도록, 받는 쪽에서 먼저 고마움을 표현해 주세요.";
    }
    if (res.rel.tone === "친구") {
      return withWaGwa(el1) + " " + withIGa(el2) + " 같은 결을 가진 사이입니다. 취향과 속도가 비슷해 함께 있으면 편안하지만, 비슷한 약점이 같은 순간에 나올 수 있어요. 중요한 결정은 서로 다른 사람의 조언을 한 번씩 들어보세요.";
    }
    if (res.rel.tone === "克") {
      return withWaGwa(el1) + " " + withIGa(el2) + " 서로를 눌러 세우는 관계입니다. 부딪히기 쉽지만 그만큼 서로를 단단하게 만드는 힘도 큽니다. 말의 속도와 세기를 한 단계 낮추고, 결정은 하루 뒤에 다시 이야기하는 규칙을 만들어 보세요.";
    }
    return withWaGwa(el1) + " " + withIGa(el2) + " 큰 마찰 없이 흐르는 사이입니다. 특별한 불꽃보다 편안한 온기가 오래갑니다. 다만 익숙함이 무뎌지지 않도록 작은 이벤트와 새로운 경험을 함께 만들어 보세요.";
  }

  function renderMatchResult(sa, sb, res) {
    var box = $("#matchResult");
    var c = 2 * Math.PI * 54;
    var rel = res.rel;
    var aName = sa.name || "나";
    var bName = sb.name || "상대";
    box.innerHTML =
      '<div class="match-hero" style="padding-top:16px">' +
      '<div class="match-score"><svg viewBox="0 0 120 120">' +
      '<circle class="ring-bg" cx="60" cy="60" r="54"></circle>' +
      '<circle class="ring-fg" cx="60" cy="60" r="54" style="stroke-dasharray:' + c + ";stroke-dashoffset:" + c + '"></circle>' +
      "</svg>" +
      '<div class="match-score__num"><b>0</b><small>궁합 지수</small></div></div>' +
      '<div class="match-names">' + esc(aName) + '<span>♥</span>' + esc(bName) + "</div>" +
      '<div class="match-sub">' + res.rel.label + " · " + aName + "의 일간 " + STEMS[sa.dayGan].k + "(" + EL[res.ea].k + "), " +
      bName + "의 일간 " + STEMS[sb.dayGan].k + "(" + EL[res.eb].k + ")</div></div>" +

      '<div class="card" style="padding:14px 16px"><div class="pair">' +
      '<div class="pair__box"><b>' + EL[res.ea].h + "</b><small>" + aName + " · " + EL[res.ea].k + "</small></div>" +
      '<div class="pair__rel">' + rel.icon + "</div>" +
      '<div class="pair__box"><b>' + EL[res.eb].h + "</b><small>" + bName + " · " + EL[res.eb].k + "</small></div>" +
      '</div><p class="mini-note" style="text-align:center;margin-top:10px"><span class="rel-badge">' + rel.label + "</span></p></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head"><span class="seal seal--sm">合</span><h3>두 사람의 기운</h3></div>' +
      "<p>" + matchAdvice(res, sa, sb) + "</p></div>" +

      '<div class="card read-card" style="padding:15px 16px"><div class="read-card__head"><span class="seal seal--sm">衡</span><h3>오행 균형</h3></div>' +
      '<div class="oheng">' + EL_ORDER.map(function (e) {
        var total = sa.counts[e] + sb.counts[e];
        var max = Math.max(1, Math.max.apply(null, EL_ORDER.map(function (x) { return sa.counts[x] + sb.counts[x]; })));
        return '<div class="oheng__row"><span class="oheng__name">' + EL[e].k + "</span>" +
          '<span class="oheng__track"><i class="oheng__fill" data-el="' + e + '" style="width:' + (total / max * 100) + '%"></i></span>' +
          '<span class="oheng__num">' + total + "</span></div>";
      }).join("") + "</div></div>" +

      "<p class=\"footnote\">궁합은 두 사람의 일간과 오행 분포를 바탕으로 한 재미용 해석이에요. 관계를 정의하는 것은 언제나 두 사람의 대화입니다.</p>";

    setTimeout(function () {
      var fg = $(".match-score .ring-fg", box);
      if (fg) fg.style.strokeDashoffset = String(c - c * res.score / 100);
      var num = $(".match-score__num b", box);
      if (num) animateNumber(num, res.score, 900);
      $$(".oheng__fill", box).forEach(function (n) { n.style.width = n.style.width; });
    }, 60);
    Sound.chime();
  }

  function prefillMatch() {
    if (!state.profile || !$("#matchDateA").value) {
      if (state.profile) {
        $("#matchNameA").value = state.profile.name || "";
        var m = state.profile.cal === "solar" ? { y: state.profile.y, m: state.profile.m, d: state.profile.d }
          : lunar2solar(state.profile.y, state.profile.m, state.profile.d, state.profile.leap);
        if (m) $("#matchDateA").value = m.y + "-" + pad(m.m) + "-" + pad(m.d);
        if (state.profile.hour !== null && state.profile.hour !== undefined) {
          $("#matchTimeA").checked = true;
          $("#matchHourA").hidden = false;
          $("#matchHourA").value = state.profile.hour;
        }
      }
    }
  }

  /* ---------------- 명상 ---------------- */
  var BREATH_PATTERNS = [
    { id: "478", label: "4-7-8 호흡", phases: [["들숨", 4], ["멈춤", 7], ["날숨", 8]], guide: "들숨 4초 · 멈춤 7초 · 날숨 8초", ring: "4 · 7 · 8" },
    { id: "box", label: "4-4-4-4 호흡", phases: [["들숨", 4], ["멈춤", 4], ["날숨", 4], ["멈춤", 4]], guide: "네 박자로 고르게 · 들숨·멈춤·날숨·멈춤 각 4초", ring: "4 · 4 · 4 · 4" },
    { id: "55", label: "5-5 이완 호흡", phases: [["들숨", 5], ["날숨", 5]], guide: "들숨 5초 · 날숨 5초, 편안한 속도로", ring: "5 · 5" }
  ];

  function currentPattern() {
    return BREATH_PATTERNS.filter(function (p) { return p.id === state.breath.patternId; })[0] || BREATH_PATTERNS[0];
  }

  function renderBreathModes() {
    $("#breathModes").innerHTML = BREATH_PATTERNS.map(function (p) {
      return '<button class="chip' + (state.breath.patternId === p.id ? " is-on" : "") +
        '" type="button" data-breath="' + p.id + '">' + p.label + "</button>";
    }).join("");
    var p = currentPattern();
    $("#breathGuide").textContent = p.guide;
    $("#breathRing").textContent = p.ring;
  }

  function setBreathPhase(idx) {
    var p = currentPattern();
    var ph = p.phases[idx % p.phases.length];
    state.breath.phase = idx;
    state.breath.remain = ph[1];
    var circle = $("#breathCircle");
    circle.classList.remove("is-inhale", "is-hold", "is-exhale");
    var cls = ph[0] === "들숨" ? "is-inhale" : ph[0] === "날숨" ? "is-exhale" : "is-hold";
    circle.classList.add(cls);
    circle.style.setProperty("--d", ph[1] + "s");
    $("#breathPhase").textContent = ph[0];
    $("#breathCount").textContent = String(ph[1]);
    if (ph[0] === "날숨" && state.breath.chime) Sound.bell();
  }

  function breathStart() {
    var b = state.breath;
    if (b.running) { breathStop(); return; }
    Sound.ensure();
    b.running = true;
    b.cycles = 0;
    b.elapsed = 0;
    b.last = performance.now();
    $("#breathToggle").textContent = "명상 멈추기";
    $("#breathToggle").classList.add("is-running");
    setBreathPhase(0);
    b.raf = requestAnimationFrame(breathTick);
  }

  function breathStop() {
    var b = state.breath;
    b.running = false;
    cancelAnimationFrame(b.raf);
    $("#breathToggle").textContent = "명상 시작";
    $("#breathToggle").classList.remove("is-running");
    $("#breathPhase").textContent = "쉼";
    $("#breathCount").textContent = "—";
    $("#breathCircle").className = "breath-circle";
  }

  function breathTick(now) {
    var b = state.breath;
    if (!b.running) return;
    var dt = Math.min(now - b.last, 250);
    b.last = now;
    b.elapsed += dt;
    b.remain -= dt / 1000;
    var p = currentPattern();
    if (b.remain <= 0) {
      var next = (b.phase + 1) % p.phases.length;
      if (next === 0) {
        b.cycles += 1;
        $("#meditCycles").textContent = String(b.cycles);
      }
      setBreathPhase(next);
    }
    $("#breathCount").textContent = String(Math.max(1, Math.ceil(b.remain)));
    var mm = Math.floor(b.elapsed / 60000), ss = Math.floor((b.elapsed % 60000) / 1000);
    $("#meditTime").textContent = pad(mm) + ":" + pad(ss);
    b.raf = requestAnimationFrame(breathTick);
  }

  /* ---------------- 설정 / 빠른 상호작용 ---------------- */
  function openSettings() {
    var p = state.profile;
    openSheet({
      title: "설정",
      sub: "사주 프로필과 마을 환경을 관리해요",
      body:
        '<div class="profile-box">' +
        '<label class="field"><span class="field__label">이름</span>' +
        '<input class="input" id="setName" type="text" maxlength="20" placeholder="이름" value="' + esc(p ? p.name || "" : "") + '" /></label>' +
        '<label class="field"><span class="field__label">생년월일 (양력)</span>' +
        '<input class="input" id="setDate" type="date" value="' + (p && p.cal === "solar" ? p.y + "-" + pad(p.m) + "-" + pad(p.d) : "") + '" /></label>' +
        '<p class="mini-note">음력 생일은 사주 화면에서 입력할 수 있어요.</p>' +
        "</div>" +
        '<div class="set-row"><div><div class="set-row__label">배경 음악</div>' +
        '<div class="set-row__sub">달빛 아래 잔잔한 가야금 선율</div></div>' +
        '<button class="switch" id="setBgm" type="button" role="switch" aria-checked="' + (state.bgm ? "true" : "false") + '"></button></div>' +
        '<div class="set-row"><div><div class="set-row__label">명상 종소리</div>' +
        '<div class="set-row__sub">호흡이 끝날 때 울리는 맑은 종</div></div>' +
        '<button class="switch" id="setChime" type="button" role="switch" aria-checked="' + (state.chime ? "true" : "false") + '"></button></div>' +
        '<div class="set-row"><div><div class="set-row__label">저장된 정보</div>' +
        '<div class="set-row__sub">' + (p ? "사주 프로필 · 소원 " + (store.get("wishes", []) || []).length + "개" : "아직 저장된 정보가 없어요") + "</div></div>" +
        '<button class="btn btn--ghost danger" id="resetBtn" type="button" style="height:34px;padding:0 12px;font-size:11.5px">초기화</button></div>' +
        '<button class="btn btn--primary btn--block" id="saveSettings" type="button" style="margin-top:14px">저장하기</button>' +
        '<p class="footnote">사주 운세 마을은 재미를 위한 앱이에요. 입력한 정보는 이 기기 안에만 저장됩니다.</p>',
      onMount: function (root) {
        var bgm = $("#setBgm", root), chime = $("#setChime", root);
        bgm.addEventListener("click", function () {
          state.bgm = !state.bgm;
          bgm.setAttribute("aria-checked", String(state.bgm));
          applyBgm();
        });
        chime.addEventListener("click", function () {
          state.chime = !state.chime;
          state.breath.chime = state.chime;
          chime.setAttribute("aria-checked", String(state.chime));
          store.set("chime", state.chime);
          $("#chimeToggle").setAttribute("aria-pressed", String(state.chime));
        });
        $("#resetBtn", root).addEventListener("click", function () {
          store.del("profile"); store.del("wishes"); store.del("bgm"); store.del("chime");
          state.profile = null;
          state.bgm = false; state.chime = true;
          Sound.stopBgm();
          $("#bgmBtn").classList.remove("is-playing", "is-off");
          $("#chimeToggle").setAttribute("aria-pressed", "true");
          renderToday();
          renderSajuScreen();
          closeSheet();
          toast("저장된 정보를 모두 지웠어요");
        });
        $("#saveSettings", root).addEventListener("click", function () {
          var name = $("#setName", root).value.trim();
          var dv = $("#setDate", root).value;
          if (name || dv) {
            var base = state.profile || { cal: "solar", hour: null, gender: "f", leap: false };
            var next = {
              name: name, cal: "solar",
              y: base.y, m: base.m, d: base.d, leap: false,
              hour: base.hour, gender: base.gender, savedAt: Date.now()
            };
            if (dv) {
              var parts = dv.split("-");
              next.y = +parts[0]; next.m = +parts[1]; next.d = +parts[2];
            }
            state.profile = next;
            store.set("profile", next);
          }
          store.set("bgm", state.bgm);
          store.set("chime", state.chime);
          applyBgm();
          renderToday();
          renderSajuScreen();
          closeSheet();
          toast("설정을 저장했어요");
        });
      }
    });
  }

  function applyBgm() {
    var btn = $("#bgmBtn");
    if (state.bgm) {
      Sound.startBgm();
      btn.classList.add("is-playing");
      btn.classList.remove("is-off");
      store.set("bgm", true);
    } else {
      Sound.stopBgm();
      btn.classList.remove("is-playing");
      store.set("bgm", false);
    }
  }

  var CHARMS = [
    { e: "🍀", t: "네잎클로버", m: "생각지 못한 곳에서 도움이 옵니다. 오늘은 작은 인연을 소홀히 하지 마세요." },
    { e: "🧿", t: "푸른 구슬", m: "나쁜 기운을 막아주는 부적이에요. 말조심만 하면 하루가 순탄합니다." },
    { e: "🌰", t: "밤알", m: "작지만 단단한 재물이 들어옵니다. 아껴 쓴 돈이 씨앗이 돼요." },
    { e: "🪶", t: "새의 깃", m: "오래 미룬 소식이 움직입니다. 먼저 연락해 보세요." },
    { e: "🪙", t: "엽전 한 닢", m: "오늘의 지출은 내일의 이익이 됩니다. 단, 충동은 빼고요." },
    { e: "🌸", t: "벚꽃 한 송이", m: "사람에게 베푼 친절이 곧 돌아옵니다. 미소가 최고의 부적이에요." },
    { e: "🕯", t: "작은 등불", m: "마음이 어두울 때 길을 밝혀줄 사람이 곁에 있습니다." },
    { e: "🐚", t: "조개껍질", m: "감정의 파도가 잔잔해집니다. 오늘은 자기 목소리를 들어보세요." },
    { e: "🎋", t: "대나무 잎", m: "유연하게 굽힐수록 크게 자랍니다. 오늘은 한 번 양보해 보세요." },
    { e: "🪷", t: "연꽃", m: "먼지 묻은 일도 씻기면 맑아집니다. 미뤄둔 정리가 행운을 부릅니다." },
    { e: "🌙", t: "달 조각", m: "직감이 정확한 날입니다. 첫 느낌을 메모해 두세요." },
    { e: "🍑", t: "복숭아", m: "사람 사이에 온기가 돌아옵니다. 고마운 마음을 전해 보세요." }
  ];

  function openPouche() {
    var r = Math.random();
    var c = CHARMS[Math.floor(r * CHARMS.length)];
    var item = LUCKY_ITEM[Math.floor(Math.random() * LUCKY_ITEM.length)];
    openSheet({
      title: "복주머니",
      sub: "달빛 마을의 복주머니를 열어보세요",
      body: '<div class="pouche"><span class="pouche__shine"></span><span class="pouche__char">福</span></div>' +
        '<div class="reveal"><div class="reveal__title">' + c.e + " " + c.t + "</div>" +
        '<p class="reveal__text">' + c.m + "</p>" +
        '<div class="reveal__chips"><span class="tag">오늘의 부적 · ' + c.t + "</span>" +
        '<span class="tag">해볼 일 · ' + item + "</span></div></div>" +
        '<button class="btn btn--primary btn--block" id="poucheAgain" type="button" style="margin-top:16px">한 번 더 열기</button>',
      onMount: function (root) {
        Sound.chime();
        $("#poucheAgain", root).addEventListener("click", function () { openPouche(); });
      }
    });
  }

  var TRIGRAMS = [
    { n: "건", h: "乾", lines: [1, 1, 1], m: "하늘 · 강한 추진력이 필요한 날입니다. 미뤄둔 일에 결단을 내보세요." },
    { n: "태", h: "兌", lines: [1, 1, 0], m: "연못 · 기쁨과 대화의 기운. 사람을 만나면 좋은 소식이 따라옵니다." },
    { n: "리", h: "離", lines: [1, 0, 1], m: "불 · 밝힘과 열정. 드러내면 기회가 되지만 감정 조절이 필요합니다." },
    { n: "진", h: "震", lines: [1, 0, 0], m: "우레 · 움직임의 시작. 작은 용기가 큰 변화를 부릅니다." },
    { n: "손", h: "巽", lines: [0, 1, 1], m: "바람 · 부드러운 스며듦. 서두르지 않을수록 잘 풀립니다." },
    { n: "감", h: "坎", lines: [0, 1, 0], m: "물 · 흐름과 지혜. 감정을 가라앉히면 길이 보입니다." },
    { n: "간", h: "艮", lines: [0, 0, 1], m: "산 · 멈춤과 지킴. 오늘은 쉬어가는 것이 전략입니다." },
    { n: "곤", h: "坤", lines: [0, 0, 0], m: "땅 · 포용과 수용. 받아들이고 돌보면 복이 쌓입니다." }
  ];

  function openCoins() {
    openSheet({
      title: "엽전 점",
      sub: "엽전 세 닢으로 오늘의 괘를 봅니다",
      body: '<div class="coins" id="coinRow">' +
        [0, 1, 2].map(function (i) { return '<div class="coin" data-i="' + i + '">福</div>'; }).join("") +
        "</div>" +
        '<p class="tarot-hint" id="coinHint" style="margin-top:12px">엽전을 던져 괘를 뽑아보세요</p>' +
        '<div id="hexHost"></div>' +
        '<button class="btn btn--primary btn--block" id="tossBtn" type="button">엽전 던지기</button>',
      onMount: function (root) {
        var tossing = false;
        $("#tossBtn", root).addEventListener("click", function () {
          if (tossing) return;
          tossing = true;
          var coins = $$(".coin", root);
          coins.forEach(function (c, i) {
            c.classList.remove("is-spin");
            void c.offsetWidth;
            c.classList.add("is-spin");
            c.style.animationDelay = (i * 0.08) + "s";
            Sound.coin();
          });
          $("#hexHost", root).innerHTML = "";
          setTimeout(function () {
            var lines = coins.map(function (c) {
              var yang = Math.random() < 0.5;
              if (!yang) c.classList.add("coin--back");
              else c.classList.remove("coin--back");
              c.textContent = yang ? "陽" : "陰";
              return yang ? 1 : 0;
            });
            var tri = TRIGRAMS.filter(function (t) {
              return t.lines[0] === lines[0] && t.lines[1] === lines[1] && t.lines[2] === lines[2];
            })[0] || TRIGRAMS[0];
            $("#coinHint", root).textContent = "오늘의 괘는 " + tri.n + "(" + tri.h + ")괘";
            $("#hexHost", root).innerHTML =
              '<div class="hexagram">' + tri.lines.map(function (l) {
                return l ? '<div class="hex-line"></div>' : '<div class="hex-line hex-line--yin"></div>';
              }).join("") + "</div>" +
              '<div class="reveal" style="margin-top:14px"><p class="reveal__text">' + tri.m + "</p></div>";
            Sound.chime();
            tossing = false;
          }, 950);
        });
      }
    });
  }

  function openWish() {
    var wishes = store.get("wishes", []) || [];
    openSheet({
      title: "소원등",
      sub: "연못에 소원등을 띄워 달님께 전해보세요",
      body: '<div class="pond" id="wishPond"><span class="pond__moon"></span><div class="pond__water"></div></div>' +
        '<div class="wish-form"><input id="wishInput" type="text" maxlength="40" placeholder="소원을 한 줄로 적어주세요" />' +
        '<button class="btn btn--primary" id="wishSend" type="button" style="height:42px;padding:0 16px">띄우기</button></div>' +
        '<div class="wish-list" id="wishList"></div>',
      onMount: function (root) {
        var pond = $("#wishPond", root);
        function floatLantern(text, delay) {
          if (!pond) return;
          var l = document.createElement("div");
          l.className = "lantern";
          l.style.left = (12 + Math.random() * 70) + "%";
          l.style.animationDuration = (6 + Math.random() * 3) + "s";
          l.style.animationDelay = (delay || 0) + "s";
          l.innerHTML = '<span class="lantern__body"></span>' + (text ? '<span class="lantern__wish">' + esc(text) + "</span>" : "");
          pond.appendChild(l);
          setTimeout(function () { l.remove(); }, 11000);
        }
        wishes.slice(-4).forEach(function (w, i) { floatLantern(w.text, i * 0.6); });
        function renderList() {
          $("#wishList", root).innerHTML = wishes.length
            ? wishes.slice().reverse().map(function (w, idx) {
              var ridx = wishes.length - 1 - idx;
              return '<div class="wish-line"><span>' + esc(w.text) + "</span><time>" +
                (w.date ? esc(w.date.slice(5)) : "") + '</time><button class="wish-del" type="button" data-del="' + ridx + '">✕</button></div>';
            }).join("")
            : '<p class="empty" style="padding:16px 0">아직 띄운 소원이 없어요.<br>첫 소원을 적어 달님께 보내보세요.</p>';
          $$("[data-del]", root).forEach(function (b) {
            b.addEventListener("click", function () {
              wishes.splice(+b.dataset.del, 1);
              store.set("wishes", wishes);
              renderList();
            });
          });
        }
        renderList();
        $("#wishSend", root).addEventListener("click", function () {
          var v = $("#wishInput", root).value.trim();
          if (!v) { toast("소원을 적어주세요"); return; }
          wishes.push({ text: v, date: todayKey() });
          store.set("wishes", wishes);
          $("#wishInput", root).value = "";
          floatLantern(v, 0);
          Sound.chime();
          renderList();
          toast("소원등을 띄웠어요 🏮");
        });
      }
    });
  }

  var POND_MSGS = [
    "동전이 세 번 튕겼습니다. 오늘은 작은 인연이 큰 도움이 됩니다.",
    "동전이 물 위에 동그랗게 떴어요. 오늘의 선택은 당신 편입니다.",
    "동전이 가라앉으며 파문을 그립니다. 마음에 걸리던 일이 정리됩니다.",
    "물빛이 밝아졌어요. 미뤄둔 연락 하나가 행운의 시작이 됩니다.",
    "동전이 조용히 가라앉았습니다. 오늘은 말보다 듣는 것이 이득입니다.",
    "연못이 잔잔해졌어요. 당신의 페이스대로 가면 됩니다."
  ];

  function openPond() {
    var msg = "";
    openSheet({
      title: "연못 동전",
      sub: "동전을 던져 오늘의 기운을 물어보세요",
      body: '<div class="pond" id="coinPond"><span class="pond__moon"></span><div class="pond__water"></div>' +
        '<div class="coin" id="flyingCoin" style="position:absolute;left:50%;bottom:40%;transform:translateX(-50%);width:44px;height:44px;font-size:14px">福</div></div>' +
        '<p class="tarot-hint" id="pondHint" style="margin-top:14px">동전을 손에 쥐고 소원을 하나 떠올려 보세요</p>' +
        '<div id="pondResult"></div>' +
        '<button class="btn btn--primary btn--block" id="tossPond" type="button">동전 던지기</button>',
      onMount: function (root) {
        var busy = false;
        $("#tossPond", root).addEventListener("click", function () {
          if (busy) return;
          busy = true;
          var c = $("#flyingCoin", root);
          c.classList.remove("is-spin");
          void c.offsetWidth;
          c.classList.add("is-spin");
          Sound.coin();
          $("#pondResult", root).innerHTML = "";
          setTimeout(function () {
            msg = POND_MSGS[Math.floor(Math.random() * POND_MSGS.length)];
            $("#pondHint", root).textContent = "물결이 잔잔해집니다";
            $("#pondResult", root).innerHTML = '<div class="reveal"><p class="reveal__text">' + msg + "</p></div>";
            // 물결 애니메이션
            var pond = $("#coinPond", root);
            for (var i = 0; i < 3; i++) {
              (function (i) {
                setTimeout(function () {
                  var w = document.createElement("span");
                  w.className = "wave";
                  w.style.cssText = "bottom:" + (10 + i * 6) + "%;opacity:" + (0.5 - i * 0.13) + ";animation:fadeIn .6s both";
                  pond.appendChild(w);
                }, i * 160);
              })(i);
            }
            Sound.chime();
            busy = false;
          }, 900);
        });
      }
    });
  }

  /* ---------------- 이벤트 바인딩 ---------------- */
  function bindEvents() {
    // 탭
    $("#tabbar").addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      Sound.pop();
      goTab(b.dataset.tab);
    });

    // 핫스팟 + 기능 카드
    document.addEventListener("click", function (e) {
      var go = e.target.closest("[data-go]");
      if (go) {
        var t = go.dataset.go;
        Sound.pop();
        if (t === "wish") openWish();
        else goTab(t);
        return;
      }
      var quick = e.target.closest("[data-quick]");
      if (quick) {
        var q = quick.dataset.quick;
        Sound.pop();
        if (q === "pouche") openPouche();
        else if (q === "coins") openCoins();
        else if (q === "lantern") openWish();
        else if (q === "pond") openPond();
        return;
      }
      var v = e.target.closest("[data-villager]");
      if (v) { showVillagerSpeech(v, +v.dataset.villager); return; }
      var dream = e.target.closest("[data-dream]");
      if (dream) { openDream(+dream.dataset.dream); return; }
    });

    // 설정 / BGM
    $("#settingsBtn").addEventListener("click", openSettings);
    $("#bgmBtn").addEventListener("click", function () {
      state.bgm = !state.bgm;
      applyBgm();
      toast(state.bgm ? "배경 음악을 켰어요" : "배경 음악을 껐어요");
    });

    // 세그먼트
    document.addEventListener("click", function (e) {
      var seg = e.target.closest(".segmented button");
      if (seg) {
        $$("button", seg.parentElement).forEach(function (b) { b.classList.remove("is-on"); });
        seg.classList.add("is-on");
        if (seg.parentElement.dataset.seg === "calendar") updateCalendarHint();
        Sound.pop();
        return;
      }
      var chip = e.target.closest(".chip");
      if (chip) {
        if (chip.dataset.breath) {
          state.breath.patternId = chip.dataset.breath;
          renderBreathModes();
          if (state.breath.running) { breathStop(); }
          return;
        }
        if (chip.dataset.cat) {
          state.currentDreamCat = chip.dataset.cat;
          renderDreams();
          return;
        }
        if (chip.dataset.meaning) {
          state.naming.meaning = chip.dataset.meaning;
          renderNamingChips();
          return;
        }
        if (chip.dataset.element !== undefined) {
          state.naming.element = chip.dataset.element;
          renderNamingChips();
          return;
        }
      }
    });

    // 사주 폼: 월/년/윤달 변경 시 일자 목록 동기화
    ["#sajuYear", "#sajuMonth", "#sajuLeap"].forEach(function (sel) {
      var el = $(sel);
      if (el) el.addEventListener("change", syncDayOptions);
    });

    // 사주 폼
    $("#sajuForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = sajuInputFromForm();
      if (!input.y || !input.m || !input.d) { toast("생년월일을 선택해 주세요"); return; }
      var s = buildSaju(input);
      if (!s) { toast("그 달에 없는 날짜예요. 생년월일을 다시 확인해 주세요"); return; }
      Sound.chime();
      state.lastSaju = s;
      renderSajuResult(s, false);
      $("#screen-saju").scrollTop = 0;
    });

    // 타로
    $$("[data-tarot]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tarotMode = b.dataset.tarot;
        Sound.pop();
        renderTarotStage();
      });
    });
    $("#tarotAgain").addEventListener("click", function () { renderTarotStage(); });
    $("#tarotBack").addEventListener("click", function () {
      state.tarotMode = null;
      $("#tarotStage").hidden = true;
      $("#tarotIntro").hidden = false;
    });

    // 꿈 검색
    $("#dreamSearch").addEventListener("input", function (e) {
      state.dreamQuery = e.target.value;
      renderDreams();
    });

    // 작명
    $("#namingForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var surname = $("#namingSurname").value.trim();
      if (!surname) { toast("성씨를 적어주세요"); $("#namingSurname").focus(); return; }
      if (surname.length > 1 && surname.length > 2) surname = surname.slice(0, 2);
      var list = generateNames(surname, state.naming.meaning, state.naming.element);
      renderNamingResults(list, surname);
      Sound.chime();
      var again = $("#namingAgain");
      if (again) again.addEventListener("click", function () {
        var more = generateNames(surname, state.naming.meaning, state.naming.element);
        renderNamingResults(more, surname);
      });
    });

    // 궁합 시간 체크박스
    ["A", "B"].forEach(function (k) {
      $("#matchTime" + k).addEventListener("change", function (e) {
        $("#matchHour" + k).hidden = !e.target.checked;
      });
    });

    // 궁합 제출
    $("#matchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var a = personFromDate($("#matchNameA").value.trim(), $("#matchDateA").value,
        $("#matchTimeA").checked ? $("#matchHourA").value : "");
      var b = personFromDate($("#matchNameB").value.trim(), $("#matchDateB").value,
        $("#matchTimeB").checked ? $("#matchHourB").value : "");
      if (!a || !b) { toast("두 사람의 생년월일을 모두 선택해 주세요"); return; }
      if (a.input.y < 1930 || b.input.y < 1930) { toast("1930년 이후 날짜로 선택해 주세요"); return; }
      state.matchA = a; state.matchB = b;
      var res = matchScore(a, b);
      renderMatchResult(a, b, res);
      $("#matchResult").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // 명상
    $("#breathToggle").addEventListener("click", breathStart);
    $("#chimeToggle").addEventListener("click", function () {
      state.chime = !state.chime;
      state.breath.chime = state.chime;
      this.setAttribute("aria-pressed", String(state.chime));
      store.set("chime", state.chime);
      if (state.chime) Sound.bell();
    });
  }

  /* ---------------- 초기화 ---------------- */
  function init() {
    fillDateSelects();
    bindEvents();
    renderToday();
    spawnPetals();
    spawnVillagers();
    renderSajuScreen();
    renderNamingChips();
    renderBreathModes();
    updateCalendarHint();
    $("#chimeToggle").setAttribute("aria-pressed", String(state.chime));
    if (state.bgm) {
      // 자동재생 제한이 있으므로 첫 터치에 시작
      var once = function () {
        document.removeEventListener("pointerdown", once);
        if (state.bgm) { Sound.startBgm(); $("#bgmBtn").classList.add("is-playing"); }
      };
      document.addEventListener("pointerdown", once);
    }
    // 오늘 날짜가 바뀌면 갱신
    setInterval(function () {
      var k = todayKey();
      if (init._day && init._day !== k) { init._day = k; renderToday(); }
      if (!init._day) init._day = k;
    }, 60000);
    init._day = todayKey();

    // 이름 저장된 경우 사주 폼 미리 채우기
    if (state.profile) prefillSajuForm(state.profile);
    prefillMatch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* 테스트용 내부 노출 */
  window.__DSV = {
    solar2lunar: solar2lunar,
    lunar2solar: lunar2solar,
    ganjiIndex: ganjiIndex,
    calcSaju: calcSaju,
    buildSaju: buildSaju,
    todayFortune: todayFortune,
    DREAMS: DREAMS,
    TAROT: TAROT,
    HANJA: HANJA,
    matchScore: matchScore
  };
})();
