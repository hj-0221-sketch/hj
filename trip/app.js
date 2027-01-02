/* ============================================================
   솔직한쩡 · 여행·호캉스 번호 검색 — 화면 로직
   ------------------------------------------------------------
   ▶ 클릭 추적 설정 (추후 별도 Supabase 테이블 연동용)
     · 기본: 브라우저 localStorage 에만 카운팅합니다. (외부 전송 없음)
     · 추후 연동: 아래 TRACK_CONFIG 에 supabaseUrl / supabaseAnonKey 를 채우고,
       Supabase 에 아래 컬럼을 가진 "별도" 테이블을 만든 뒤 그 이름을 적습니다.
         trip_click_logs ( id bigint generated always as identity primary key,
                           event_type text, item_no int, partner text, created_at timestamptz default now() )
     · ⚠️ 뷰티차트 일일 통계가 쓰는 consent_logs 테이블은 절대 건드리지 않습니다.
       이 파일의 TRACK_CONFIG.table 기본값도 trip_click_logs 로 고정해 두었습니다.
   ============================================================ */
var TRACK_CONFIG = {
  supabaseUrl: "",                 // 예: "https://xxxxx.supabase.co"
  supabaseAnonKey: "",             // Supabase anon key
  table: "trip_click_logs",        // 별도 테이블 이름 (consent_logs 사용 금지)
  localStorageKey: "soljikhanjjung_trip_clicks_v1"
};

(function () {
  "use strict";

  var DATA = window.TRIP_DATA || { items: [], channel: {} };
  var CHANNEL = DATA.channel || {};
  var ITEMS = (DATA.items || []).slice().sort(function (a, b) { return a.no - b.no; });
  var ITEM_BY_NO = {};
  ITEMS.forEach(function (it) { ITEM_BY_NO[it.no] = it; });

  var FILTERS = [
    { key: "all", label: "전체", test: function () { return true; } },
    { key: "hotel", label: "🏨 국내 호캉스", test: function (i) { return i.type === "hotel"; } },
    { key: "item", label: "🍷 필수템·장비", test: function (i) { return i.type === "item"; } },
    { key: "서울", label: "서울", test: function (i) { return i.type === "hotel" && i.region === "서울"; } },
    { key: "경기·인천", label: "경기·인천", test: function (i) { return i.type === "hotel" && i.region === "경기·인천"; } },
    { key: "강원", label: "강원", test: function (i) { return i.type === "hotel" && i.region === "강원"; } }
  ];
  var FILTER_BY_KEY = {};
  FILTERS.forEach(function (f) { FILTER_BY_KEY[f.key] = f; });

  var state = { query: "", filter: "all", sort: "no" };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var elQ = $("#q");
  var elClear = $("#clear-btn");
  var elChips = $("#chips");
  var elGrid = $("#grid");
  var elEmpty = $("#empty");
  var elEmptyTitle = $("#empty-title");
  var elEmptyReset = $("#empty-reset");
  var elCount = $("#result-count");
  var elSort = $("#sort");
  var elModalRoot = $("#modal-root");
  var elBackdrop = $("#backdrop");
  var elSheet = $("#sheet");
  var elSheetBody = $("#sheet-body");
  var elSheetClose = $("#sheet-close");
  var elToast = $("#toast");
  var toastTimer = null;
  var lastFocused = null;
  var modalOpen = false;

  /* ───────── 유틸 ───────── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/\s+/g, "").replace(/[·•・|｜,]/g, "");
  }
  function won(n) { return Number(n).toLocaleString("ko-KR"); }
  function plural(n) { return "No. " + n; }
  function isHotel(item) { return item.type === "hotel"; }
  function shortTitle(item) {
    if (isHotel(item)) return item.title;
    return String(item.title).split(" · ")[0];
  }

  /* ───────── 클릭 추적 (localStorage + 추후 Supabase 훅) ───────── */
  function track(eventType, item, extra) {
    var entry = {
      type: eventType,
      no: item ? item.no : null,
      partner: item && item.partner ? item.partner.platform : null,
      ts: new Date().toISOString(),
      extra: extra || null
    };
    try {
      var db = JSON.parse(localStorage.getItem(TRACK_CONFIG.localStorageKey) || "{}");
      if (typeof db !== "object" || db === null) db = {};
      var k = entry.type + ":" + (entry.no == null ? "-" : entry.no);
      db[k] = (db[k] || 0) + 1;
      db._total = (db._total || 0) + 1;
      db._last = entry;
      localStorage.setItem(TRACK_CONFIG.localStorageKey, JSON.stringify(db));
    } catch (e) { /* 저장 불가 환경 무시 */ }
    sendToSupabase(entry);
  }

  /* 추후 별도 Supabase 테이블(trip_click_logs) 연동 훅 — 설정이 비어 있으면 동작하지 않음 */
  function sendToSupabase(entry) {
    if (!TRACK_CONFIG.supabaseUrl || !TRACK_CONFIG.supabaseAnonKey) return;
    if (TRACK_CONFIG.table === "consent_logs") return; // 안전장치: 뷰티차트 통계 테이블 금지
    try {
      fetch(TRACK_CONFIG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + TRACK_CONFIG.table, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          "apikey": TRACK_CONFIG.supabaseAnonKey,
          "Authorization": "Bearer " + TRACK_CONFIG.supabaseAnonKey,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          event_type: entry.type,
          item_no: entry.no,
          partner: entry.partner,
          created_at: entry.ts
        })
      }).catch(function () { /* 추적 실패는 화면에 영향 주지 않음 */ });
    } catch (e) { /* noop */ }
  }

  /* ───────── 검색 로직 ───────── */
  function parseNumbers(q) {
    var t = String(q || "").trim().replace(/#/g, "").replace(/번/g, " ");
    if (!t) return null;
    if (!/^[0-9]+([\s,，/·]+[0-9]+)*$/.test(t)) return null;
    var nums = t.split(/[^0-9]+/).filter(Boolean).map(Number);
    return nums.length ? nums : null;
  }

  function haystack(item) {
    return norm([
      item.no,
      item.title,
      item.region || "",
      (item.tags || []).join(" "),
      (item.keywords || []).join(" "),
      isHotel(item) ? "국내 호캉스 호텔 숙소 호캉스" : "필수템 장비 아이템 호캉스 와인",
      item.partner ? item.partner.name : ""
    ].join(" "));
  }

  function computeList() {
    var q = state.query.trim();
    var nums = parseNumbers(q);
    var list;

    if (nums) {
      // 번호 검색: 카테고리 필터와 무관하게 해당 번호만
      var wanted = {};
      nums.forEach(function (n) { wanted[n] = true; });
      list = ITEMS.filter(function (i) { return wanted[i.no]; });
      return { list: list, mode: "number", nums: nums };
    }

    list = ITEMS.filter(function (i) {
      var f = FILTER_BY_KEY[state.filter] || FILTER_BY_KEY.all;
      return f.test(i);
    });

    if (q) {
      var tokens = q.split(/\s+/).map(norm).filter(Boolean);
      list = list.filter(function (i) {
        var hay = haystack(i);
        return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      });
      return { list: list, mode: "keyword", nums: null };
    }

    return { list: list, mode: state.filter === "all" ? "all" : "filter", nums: null };
  }

  function sortList(list) {
    var arr = list.slice();
    if (state.sort === "new") arr.sort(function (a, b) { return b.no - a.no; });
    else arr.sort(function (a, b) { return a.no - b.no; });
    return arr;
  }

  /* ───────── 렌더: 필터 칩 ───────── */
  function renderChips() {
    var html = FILTERS.map(function (f) {
      var cnt = ITEMS.filter(f.test).length;
      var active = state.filter === f.key;
      return '<button type="button" class="chip' + (active ? " active" : "") + '" data-filter="' + esc(f.key) +
        '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(f.label) +
        '<span class="cnt">' + cnt + "</span></button>";
    }).join("");
    elChips.innerHTML = html;
  }

  /* ───────── 렌더: 카드 ───────── */
  function cardHTML(item) {
    var hotel = isHotel(item);
    var numCls = item.no >= 10 ? "num two" : "num";
    var tags = (item.tags || []).join(" · ");
    var priceHTML = "";
    if (item.price) {
      priceHTML = '<p class="price"><strong>' + won(item.price) + '원</strong>' +
        (item.originalPrice ? "<s>" + won(item.originalPrice) + "원</s>" : "") + "</p>";
    }
    return '' +
      '<article class="card" data-no="' + item.no + '">' +
        '<div class="card-top">' +
          '<div class="thumb" data-fallback="쩡"><img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async" width="90" height="90"></div>' +
          '<div class="' + numCls + '" aria-label="번호 ' + item.no + '">' + item.no + "</div>" +
          '<div class="info">' +
            '<div class="krow">' +
              '<span class="kicker' + (hotel ? "" : " item") + '">' + (hotel ? "국내 호캉스" : "필수템 · 장비") + "</span>" +
              (hotel ? '<span class="region">' + esc(item.region) + "</span>" : "") +
            "</div>" +
            '<h3 class="title">' + esc(item.title) + "</h3>" +
            '<p class="tags">' + esc(tags) + "</p>" +
            priceHTML +
          "</div>" +
        "</div>" +
        '<button type="button" class="card-btn" data-open="' + item.no + '" aria-label="' + esc(item.title) + ' 정보 및 최저가 보기">정보 및 최저가 보기 <span class="chev" aria-hidden="true">›</span></button>' +
      "</article>";
  }

  function bindImageFallback(root) {
    $$("img", root).forEach(function (img) {
      img.addEventListener("error", function () {
        var box = img.parentNode;
        if (box && box.classList) box.classList.add("fallback");
      });
      if (img.complete && img.naturalWidth === 0) {
        var box = img.parentNode;
        if (box && box.classList) box.classList.add("fallback");
      }
    });
  }

  function render() {
    var res = computeList();
    var list = sortList(res.list);

    // 번호 검색일 때는 필터 칩을 '전체'로 되돌린다
    if (res.mode === "number" && state.filter !== "all") {
      state.filter = "all";
      renderChips();
    }

    elGrid.innerHTML = list.map(cardHTML).join("");
    bindImageFallback(elGrid);
    elGrid.hidden = list.length === 0;
    elEmpty.hidden = list.length !== 0;

    // 결과 문구
    if (res.mode === "number") {
      var existing = list.map(function (i) { return i.no + "번"; }).join(", ");
      if (list.length) {
        elCount.innerHTML = "번호 검색 <strong>" + esc(existing) + "</strong> · <strong>" + list.length + "</strong>개";
      } else {
        elCount.innerHTML = "<strong>" + esc(res.nums.join(", ")) + "번</strong>은 아직 등록되지 않았어요";
      }
    } else if (res.mode === "keyword") {
      elCount.innerHTML = "‘<span class=\"hl\">" + esc(state.query.trim()) + "</span>’ 검색 결과 <strong>" + list.length + "</strong>개";
    } else if (res.mode === "filter") {
      elCount.innerHTML = "<strong>" + esc(FILTER_BY_KEY[state.filter].label.replace(/^[^가-힣A-Za-z]+/, "")) + "</strong> <strong>" + list.length + "</strong>개";
    } else {
      var hotels = ITEMS.filter(function (i) { return i.type === "hotel"; }).length;
      var items = ITEMS.length - hotels;
      elCount.innerHTML = "총 <strong>" + ITEMS.length + "</strong>개 · 호캉스 <strong>" + hotels + "</strong> · 필수템 <strong>" + items + "</strong>";
    }

    // 빈 결과 안내
    if (!list.length) {
      if (res.mode === "number") {
        elEmptyTitle.textContent = res.nums.join(", ") + "번은 아직 없어요";
      } else if (res.mode === "keyword") {
        elEmptyTitle.textContent = "‘" + state.query.trim() + "’ 검색 결과가 없어요";
      } else {
        elEmptyTitle.textContent = "이 카테고리에는 아직 항목이 없어요";
      }
    }

    elSort.value = state.sort;
    elClear.hidden = !state.query;
  }

  /* ───────── 모달 (바텀시트) ───────── */
  function icon(kind) {
    if (kind === "blog") {
      return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4.5" fill="#03C75A"/><path fill="#fff" d="M7.4 16.4V7.6h2.05l4.2 5.5V7.6h2.0v8.8h-2.0l-4.25-5.6v5.6H7.4Z"/></svg>';
    }
    if (kind === "youtube") {
      return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="1.5" y="5" width="21" height="14" rx="4.2" fill="#FF0000"/><path fill="#fff" d="M10 9.1v5.8l5-2.9-5-2.9Z"/></svg>';
    }
    return "";
  }

  function reviewBlock(kind, r) {
    var isBlog = kind === "blog";
    var exact = !!(r && r.exact && r.url);
    var url = (r && r.url) || (isBlog ? CHANNEL.blog : CHANNEL.youtube);
    var strong = exact
      ? (isBlog ? "노마드쩡 블로그 후기" : "솔직한쩡 유튜브 후기")
      : (isBlog ? "노마드쩡 블로그 보기" : "솔직한쩡 유튜브 채널 보기");
    var sub;
    if (exact) {
      sub = r.title || (isBlog ? "직접 써본 후기 보기" : "영상으로 보기");
    } else {
      sub = isBlog ? "이 항목 단독 후기는 아직 없어요 · 블로그에서 더 찾아보기" : "이 항목 단독 영상은 아직 없어요 · 채널 영상 전체 보기";
    }
    return '' +
      '<a class="cta cta-review ' + (isBlog ? "blog" : "yt") + (exact ? "" : " is-home") + '" href="' + esc(url) + '" target="_blank" rel="noopener" data-track="' + (isBlog ? "blog_click" : "youtube_click") + '">' +
        '<span class="cta-ico">' + icon(kind) + "</span>" +
        '<span class="cta-txt"><strong>' + esc(strong) + "</strong><small>" + esc(sub) + "</small></span>" +
        '<span class="cta-chev" aria-hidden="true">›</span>' +
      "</a>";
  }

  function relatedItems(item) {
    var others = ITEMS.filter(function (i) { return i.no !== item.no; });
    var picked = [];
    if (isHotel(item)) {
      picked = others.filter(function (i) { return i.type === "hotel" && i.region === item.region; });
      others.filter(function (i) { return i.type === "hotel"; }).forEach(function (i) {
        if (picked.length < 3 && picked.indexOf(i) === -1) picked.push(i);
      });
    } else {
      var idx = others.filter(function (i) { return i.type === "item"; });
      var start = idx.findIndex(function (i) { return i.no === item.no; });
      for (var k = 1; k <= idx.length && picked.length < 3; k++) {
        picked.push(idx[(start + k + idx.length) % idx.length]);
      }
    }
    return picked.slice(0, 3);
  }

  function modalHTML(item) {
    var hotel = isHotel(item);
    var p = item.partner || {};
    var platform = p.platform === "coupang" ? "coupang" : "trip";
    var ctaText = p.cta || (platform === "coupang" ? "쿠팡에서 보기" : "트립닷컴에서 최저가 보기");
    var ctaSub = p.sub || (platform === "coupang" ? "가격 및 후기 확인" : "가격 및 예약 정보 확인");
    var icoText = platform === "coupang" ? "쿠팡" : "TRIP";

    var priceHTML = "";
    if (item.price) {
      priceHTML = '<p class="sheet-price"><strong>' + won(item.price) + "원</strong>" +
        (item.originalPrice ? "<s>" + won(item.originalPrice) + "원</s>" : "") +
        "<small>등록 당시 쿠팡 기준가 · 시점에 따라 달라질 수 있어요</small></p>";
    }

    var related = relatedItems(item);
    var relatedHTML = related.map(function (r) {
      return '<button type="button" class="mini" data-open="' + r.no + '"><b>' + r.no + "</b>" + esc(shortTitle(r)) + "</button>";
    }).join("");

    var mapHTML = "";
    if (hotel) {
      var mapQ = encodeURIComponent(item.mapQuery || item.title);
      mapHTML = '<p class="more-title">위치</p><div class="mini-row">' +
        '<a class="mini" href="https://www.google.com/maps/search/?api=1&query=' + mapQ + '" target="_blank" rel="noopener">📍 지도에서 위치 보기</a>' +
        "</div>";
    }

    return '' +
      '<div class="sheet-head">' +
        '<div class="sheet-thumb" data-fallback="쩡"><img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" width="76" height="76"></div>' +
        '<div class="sheet-headtxt">' +
          '<div class="sheet-kicker">' +
            '<span class="numpill">' + plural(item.no) + "</span>" +
            '<span class="kicker' + (hotel ? "" : " item") + '">' + (hotel ? "국내 호캉스" : "필수템 · 장비") + "</span>" +
            (hotel ? '<span class="region">' + esc(item.region) + "</span>" : "") +
          "</div>" +
          '<h2 id="sheet-title">' + esc(item.title) + "</h2>" +
          '<p class="sheet-tags">' + esc((item.tags || []).join(" · ")) + "</p>" +
          priceHTML +
        "</div>" +
      "</div>" +

      '<p class="disclosure"><b>공정위 제휴 안내</b>이 페이지에는 트립닷컴 어필리에이트 및 쿠팡 파트너스 활동의 일환으로 제휴 링크가 포함되어 있으며, 예약·구매 시 일정액의 수수료를 제공받습니다.</p>' +

      '<a class="cta cta-primary ' + platform + '" href="' + esc(p.url) + '" target="_blank" rel="sponsored noopener" data-track="primary_click">' +
        '<span class="cta-ico">' + icoText + "</span>" +
        '<span class="cta-txt"><strong>' + esc(ctaText) + "</strong><small>" + esc(ctaSub) + "</small></span>" +
        '<span class="cta-chev" aria-hidden="true">›</span>' +
      "</a>" +

      '<p class="review-label">직접 다녀오고 써본 후기 보기</p>' +
      reviewBlock("blog", item.blog) +
      reviewBlock("youtube", item.youtube) +

      '<details class="more">' +
        "<summary>보조 정보 · 함께 보기</summary>" +
        '<div class="more-body">' +
          mapHTML +
          '<p class="more-title">' + (hotel ? "같은 권역 호텔" : "함께 챙기면 좋은 필수템") + "</p>" +
          '<div class="mini-row">' + relatedHTML + "</div>" +
          '<p class="more-title">공유</p>' +
          '<div class="mini-row"><button type="button" class="mini" data-copy="' + item.no + '">🔗 이 번호 링크 복사</button></div>' +
          '<p class="more-note">아고다 · 네이버 여행 커넥트 제휴 링크는 추후 추가될 예정이에요.</p>' +
        "</div>" +
      "</details>";
  }

  function fillModal(item) {
    elSheetBody.innerHTML = modalHTML(item);
    bindImageFallback(elSheetBody);
    elSheet.scrollTop = 0;

    // 추적 이벤트 연결
    var primary = $('[data-track="primary_click"]', elSheetBody);
    if (primary) {
      primary.addEventListener("click", function () { track("primary_click", item, item.partner ? item.partner.platform : null); });
    }
    var blogA = $('[data-track="blog_click"]', elSheetBody);
    if (blogA) blogA.addEventListener("click", function () { track("blog_click", item, item.blog && item.blog.exact ? "post" : "home"); });
    var ytA = $('[data-track="youtube_click"]', elSheetBody);
    if (ytA) ytA.addEventListener("click", function () { track("youtube_click", item, item.youtube && item.youtube.exact ? "video" : "home"); });

    $$("[data-open]", elSheetBody).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var no = Number(btn.getAttribute("data-open"));
        if (ITEM_BY_NO[no]) fillModal(ITEM_BY_NO[no]);
        history.replaceState(null, "", "#" + no);
        track("modal_open", ITEM_BY_NO[no], "related");
      });
    });

    $$("[data-copy]", elSheetBody).forEach(function (btn) {
      btn.addEventListener("click", function () { copyItemLink(item); });
    });
  }

  function openModal(no, opts) {
    opts = opts || {};
    var item = ITEM_BY_NO[no];
    if (!item) return;
    if (!modalOpen) {
      lastFocused = document.activeElement;
      elModalRoot.hidden = false;
      document.body.classList.add("modal-open");
      // 다음 프레임에 open 클래스 → 슬라이드 업 애니메이션
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { elModalRoot.classList.add("open"); });
      });
      modalOpen = true;
    }
    fillModal(item);
    if (!opts.fromHash) {
      try { history.replaceState(null, "", "#" + no); } catch (e) {}
    }
    track("modal_open", item, opts.fromHash ? "deeplink" : "card");
    if (elSheet && elSheet.focus) {
      setTimeout(function () { try { elSheet.focus({ preventScroll: true }); } catch (e) {} }, 60);
    }
  }

  function closeModal(opts) {
    opts = opts || {};
    if (!modalOpen) return;
    modalOpen = false;
    elModalRoot.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (!opts.keepHash) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
    setTimeout(function () {
      if (!modalOpen) {
        elModalRoot.hidden = true;
        elSheetBody.innerHTML = "";
      }
    }, 280);
    if (lastFocused && lastFocused.focus) {
      try { lastFocused.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function copyItemLink(item) {
    var url = location.origin + location.pathname + "#" + item.no;
    var done = function () { track("copy_link", item); showToast("🔗 " + item.no + "번 링크가 복사됐어요"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(function () { fallbackCopy(url, done); });
    } else {
      fallbackCopy(url, done);
    }
  }
  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (e) { showToast("링크를 복사하지 못했어요: " + text); }
  }

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.hidden = false;
    requestAnimationFrame(function () { elToast.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.classList.remove("show");
      setTimeout(function () { elToast.hidden = true; }, 220);
    }, 1900);
  }

  function hashNo() {
    var h = (location.hash || "").replace(/^#/, "");
    if (/^[0-9]+$/.test(h)) return Number(h);
    var m = h.match(/^no=([0-9]+)$/);
    return m ? Number(m[1]) : null;
  }

  /* ───────── 이벤트 연결 ───────── */
  function bindEvents() {
    // 검색 입력
    elQ.addEventListener("input", function () {
      state.query = elQ.value;
      render();
    });
    $("#search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      elQ.blur();
      state.query = elQ.value;
      render();
    });
    elClear.addEventListener("click", function () {
      elQ.value = ""; state.query = ""; render(); elQ.focus();
    });
    $$(".examples button").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-example");
        elQ.value = v; state.query = v; state.filter = "all";
        renderChips(); render();
        var first = $(".card-btn", elGrid);
        if (first) first.focus({ preventScroll: false });
      });
    });

    // 필터 칩
    elChips.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".chip") : null;
      if (!btn) return;
      state.filter = btn.getAttribute("data-filter");
      // 필터를 바꾸면 번호 검색어는 지운다 (번호→필터 혼동 방지)
      if (state.query && parseNumbers(state.query)) { state.query = ""; elQ.value = ""; }
      renderChips(); render();
    });

    // 정렬
    elSort.addEventListener("change", function () {
      state.sort = elSort.value; render();
    });

    // 카드 열기 (이벤트 위임) — '정보 및 최저가 보기' 버튼을 누르면 모달 오픈
    elGrid.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-open]") : null;
      if (!t) return;
      var no = Number(t.getAttribute("data-open"));
      if (no && ITEM_BY_NO[no]) openModal(no);
    });

    // 빈 결과 초기화
    elEmptyReset.addEventListener("click", function () {
      state.query = ""; state.filter = "all"; elQ.value = "";
      renderChips(); render(); elQ.focus();
    });

    // 모달 닫기
    elSheetClose.addEventListener("click", function () { closeModal(); });
    elBackdrop.addEventListener("click", function () { closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (!modalOpen) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); }
      if (e.key === "Tab") {
        // 간단한 포커스 트랩
        var focusables = $$('a[href], button:not([disabled]), summary, input, select', elSheet).filter(function (n) { return n.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // 해시 변경 (뒤로가기 대응)
    window.addEventListener("hashchange", function () {
      var no = hashNo();
      if (no && ITEM_BY_NO[no]) openModal(no, { fromHash: true });
      else if (!no && modalOpen) closeModal({ keepHash: true });
    });
  }

  /* ───────── 시작 ───────── */
  function init() {
    renderChips();
    render();
    bindEvents();

    var no = hashNo();
    if (no && ITEM_BY_NO[no]) {
      setTimeout(function () { openModal(no, { fromHash: true }); }, 80);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // 디버그·확장용 (콘솔에서 window.SoljikhanTrip.items 등 확인 가능)
  window.SoljikhanTrip = {
    items: ITEMS,
    getClicks: function () { try { return JSON.parse(localStorage.getItem(TRACK_CONFIG.localStorageKey) || "{}"); } catch (e) { return {}; } },
    open: function (no) { openModal(no); },
    close: function () { closeModal(); }
  };
})();
