/* 江苏代维管理看板 · 路由与渲染逻辑
 * 数据全部来自 assets/data.js 的 window.DB，页面上的 KPI、排行、矩阵、地图配色均由数据计算。
 */
(function () {
  "use strict";

  var DB = window.DB;
  var MAP = window.JS_MAP;
  var VIEW = document.getElementById("view");

  var TYPE_ORDER = ["integrated", "tower", "rectify", "dismantle"];
  var TYPE_NAME = {
    integrated: "综合代维",
    tower: "铁塔代维",
    rectify: "铁塔整治",
    dismantle: "拆塔"
  };
  var TYPE_COLOR = {
    integrated: "#1F5FAF",
    tower: "#1E9E6A",
    rectify: "#E08A1E",
    dismantle: "#7A5AC8"
  };

  var GROUP_TABS = {
    business: [
      { label: "综合代维", href: "#/project/integrated", exact: true },
      { label: "铁塔代维", href: "#/project/tower", exact: true },
      { label: "铁塔整治", href: "#/project/rectify", exact: true },
      { label: "拆塔", href: "#/project/dismantle", exact: true },
      { label: "站址", href: "#/sites", prefixes: ["#/sites", "#/site"] },
      { label: "巡检与隐患", href: "#/inspection", exact: true },
      { label: "退服管理", href: "#/outage", exact: true },
      { label: "检查管理", href: "#/inspection-check", exact: true },
      { label: "专项", href: "#/special", exact: true },
      { label: "应急", href: "#/emergency", exact: true },
      { label: "交维", href: "#/handover", exact: true }
    ],
    contracts: [
      { label: "合同标段", href: "#/contracts" },
      { label: "份额", href: "#/shares" },
      { label: "费用报账", href: "#/costs", exact: true }
    ],
    alerts: [
      { label: "通报", href: "#/notices", exact: true },
      { label: "工单质检", href: "#/quality", exact: true },
      { label: "12分记分", href: "#/score12", exact: true },
      { label: "证件与车辆", href: "#/alerts", exact: true },
      { label: "总部考核", href: "#/hq-assessment", exact: true }
    ],
    resources: [
      { label: "组织与队伍", href: "#/resources", exact: true },
      { label: "装备资源", href: "#/resources/equipment", exact: true },
      { label: "证件", href: "#/resources/certs", exact: true },
      { label: "通讯录", href: "#/resources/contacts", exact: true }
    ],
    knowledge: [
      { label: "知识库", href: "#/knowledge", exact: true },
      { label: "例会", href: "#/knowledge/meetings", exact: true }
    ]
  };
  var DATA_DATE = new Date(DB.meta.dataDate + "T00:00:00");
  var DAY = 86400000;
  var TIFERS = ["#DCE8F7", "#B4CDEB", "#7FA8D8"];

  /* ---------- 索引 ---------- */
  var cityByCode = {};
  DB.cities.forEach(function (c) { cityByCode[c.code] = c; });

  var unitById = {};
  DB.units.forEach(function (u) { unitById[u.id] = u; });

  var projectByKey = {};
  DB.projects.forEach(function (p) { projectByKey[p.key] = p; });

  var staffByUnit = {};
  var staffByUnitCity = {};
  var staffByCity = {};
  DB.staff.forEach(function (s) {
    (staffByUnit[s.unit] || (staffByUnit[s.unit] = [])).push(s);
    var key = s.unit + "|" + s.city;
    (staffByUnitCity[key] || (staffByUnitCity[key] = [])).push(s);
    (staffByCity[s.city] || (staffByCity[s.city] = [])).push(s);
  });

  var noticesByUnit = {};
  DB.notices.forEach(function (n) {
    (n.units || []).forEach(function (uid) {
      (noticesByUnit[uid] || (noticesByUnit[uid] = [])).push(n);
    });
  });

  var contractByUnit = {};
  var contractById = {};
  DB.contracts.forEach(function (c) {
    contractByUnit[c.unit] = c;
    contractById[c.id] = c;
  });

  var sectionByUnit = {};
  var sectionById = {};
  DB.sections.forEach(function (sec) {
    sectionByUnit[sec.unit] = sec;
    sectionById[sec.id] = sec;
  });

  var staffBySection = {};
  DB.staff.forEach(function (s) {
    (staffBySection[s.section] || (staffBySection[s.section] = [])).push(s);
  });

  var sharesByCity = {};
  var sharesByUnit = {};
  var totalShareValue = 0;
  DB.shares.forEach(function (s) {
    (sharesByCity[s.city] || (sharesByCity[s.city] = [])).push(s);
    (sharesByUnit[s.unit] || (sharesByUnit[s.unit] = [])).push(s);
    totalShareValue += s.value;
  });

  var state = {
    cityFilter: "all",
    cityUnit: null,
    unitQuery: "",
    unitSort: { key: "name", dir: 1 },
    sharesCity: null,
    shareMetric: "percent",
    noticeFilter: { period: "all", city: "all", unit: "all", status: "all" }
  };

  /* ---------- 工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pct(n) {
    if (n == null) return "—";
    return Math.round(n * 100) + "%";
  }

  function hexToRgba(hex, alpha) {
    var h = hex.replace("#", "");
    var r = parseInt(h.substring(0, 2), 16);
    var g = parseInt(h.substring(2, 4), 16);
    var b = parseInt(h.substring(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function daysFrom(dateStr) {
    if (!dateStr) return null;
    return Math.round((new Date(dateStr + "T00:00:00") - DATA_DATE) / DAY);
  }

  function certState(s) {
    if (!s.cert || s.cert === "无" || !s.certExp) return "none";
    var d = daysFrom(s.certExp);
    if (d < 0) return "expired";
    if (d <= 90) return "soon";
    return "valid";
  }

  function certRate(list) {
    if (!list.length) return null;
    var ok = list.filter(function (s) { return certState(s) === "valid" || certState(s) === "soon"; }).length;
    return ok / list.length;
  }

  function onJobRate(list) {
    if (!list.length) return null;
    return list.filter(function (s) { return s.onJob; }).length / list.length;
  }

  function unitCoversCity(u, code) {
    return Object.keys(u.cities).some(function (t) { return (u.cities[t] || []).indexOf(code) > -1; });
  }

  function unitCoversTypeCity(u, type, code) {
    return (u.cities[type] || []).indexOf(code) > -1;
  }

  function unitAllCities(u) {
    var out = [];
    Object.keys(u.cities).forEach(function (t) {
      (u.cities[t] || []).forEach(function (c) {
        if (out.indexOf(c) < 0) out.push(c);
      });
    });
    return DB.cities.map(function (c) { return c.code; }).filter(function (c) { return out.indexOf(c) > -1; });
  }

  function unitStaff(u, code) {
    return code ? (staffByUnitCity[u.id + "|" + code] || []) : (staffByUnit[u.id] || []);
  }

  function cityStats(code) {
    var units = DB.units.filter(function (u) { return unitCoversCity(u, code); });
    var staff = staffByCity[code] || [];
    var typeCounts = {};
    TYPE_ORDER.forEach(function (t) {
      typeCounts[t] = units.filter(function (u) { return unitCoversTypeCity(u, t, code); }).length;
    });
    return {
      units: units,
      staff: staff,
      unitCount: units.length,
      staffCount: staff.length,
      certRate: certRate(staff),
      onJobRate: onJobRate(staff),
      typeCounts: typeCounts
    };
  }

  function typeTag(type) {
    return '<span class="type-tag" style="color:' + TYPE_COLOR[type] + ';background:' + hexToRgba(TYPE_COLOR[type], 0.1) + '">' + TYPE_NAME[type] + "</span>";
  }

  function emptyState(text) {
    return '<div class="empty-state">' + esc(text) + "</div>";
  }

  function pendingText() {
    return '<span class="pending-text">待接入</span>';
  }

  function valueOrPending(v) {
    return v == null || v === "" ? pendingText() : esc(v);
  }

  function statusTag(status, tone) {
    if (!status) return pendingText();
    var cls = tone || (/已|完成|通过/.test(status) ? "ok" : (/中|计划/.test(status) ? "warn" : "danger"));
    return '<span class="status-tag ' + cls + '">' + esc(status) + "</span>";
  }

  function siteHref(id) {
    return "#/site/" + encodeURIComponent(id || "pending");
  }

  function siteLink(id, text) {
    return '<a href="' + siteHref(id) + '">' + esc(text || "待接入") + "</a>";
  }

  function rateBlock(v) {
    if (v == null) return '<div class="pending-bar"><span>待接入</span></div>';
    var n = Math.round(v * 100);
    return '<div class="rate-bar"><i style="width:' + n + '%"></i><span>' + n + "%</span></div>";
  }

  function groupKeyForHash(hash) {
    var h = (hash || "#/").split("?")[0].replace(/\/+$/, "") || "#/";
    if (h === "#/" || h.indexOf("#/city/") === 0) return "overview";
    if (h.indexOf("#/project/") === 0 ||
      ["#/inspection", "#/outage", "#/inspection-check", "#/special", "#/emergency", "#/handover"].indexOf(h) > -1 ||
      h.indexOf("#/sites") === 0 || h.indexOf("#/site/") === 0) return "business";
    if (h.indexOf("#/unit/") === 0 || h === "#/resources" || h.indexOf("#/resources/") === 0) return "resources";
    if (h.indexOf("#/contracts") === 0 || h === "#/shares" || h === "#/costs") return "contracts";
    if (["#/notices", "#/quality", "#/score12", "#/alerts", "#/hq-assessment"].indexOf(h) > -1) return "alerts";
    if (h.indexOf("#/knowledge") === 0) return "knowledge";
    return "overview";
  }

  function tabIsActive(tab, hash) {
    var h = (hash || "#/").split("?")[0].replace(/\/+$/, "") || "#/";
    if (tab.exact) return h === tab.href.replace(/\/+$/, "");
    return (tab.prefixes || [tab.href]).some(function (prefix) {
      var target = prefix.replace(/\/+$/, "");
      return h === target || h.indexOf(target + "/") === 0;
    });
  }

  function injectGroupTabs(hash) {
    var tabs = GROUP_TABS[groupKeyForHash(hash)];
    if (!tabs) return;
    var page = VIEW.querySelector(".page");
    var anchor = page && page.querySelector(".page-title-row");
    if (!anchor) return;
    var nav = document.createElement("nav");
    nav.className = "group-tabs no-print";
    nav.setAttribute("aria-label", "页面分组");
    nav.innerHTML = tabs.map(function (tab) {
      return '<a href="' + tab.href + '"' + (tabIsActive(tab, hash) ? ' class="active"' : "") + ">" + esc(tab.label) + "</a>";
    }).join("");
    anchor.insertAdjacentElement("afterend", nav);
  }

  function mount(tplId) {
    var tpl = document.getElementById(tplId);
    VIEW.innerHTML = "";
    VIEW.appendChild(tpl.content.cloneNode(true));
    injectGroupTabs(location.hash);
  }

  function cityName(code) {
    if (code === "000000") return "省本部";
    return cityByCode[code] ? cityByCode[code].name : code;
  }

  function shortCityName(code) {
    return cityName(code).replace("市", "");
  }

  function fmtMoney(n) {
    return Number(n || 0).toLocaleString("zh-CN");
  }

  function contractOfUnit(uid) { return contractByUnit[uid] || null; }
  function sectionOfUnit(uid) { return sectionByUnit[uid] || null; }

  function sharesOfCity(code) {
    return (sharesByCity[code] || []).slice().sort(function (a, b) { return b.value - a.value; });
  }

  function cityShareTotal(code) {
    return (sharesByCity[code] || []).reduce(function (sum, s) { return sum + s.value; }, 0);
  }

  function unitShareTotal(uid) {
    return (sharesByUnit[uid] || []).reduce(function (sum, s) { return sum + s.value; }, 0);
  }

  function unitSharePercent(uid) {
    return totalShareValue ? unitShareTotal(uid) / totalShareValue : 0;
  }

  function noticeStatusTag(status) {
    var cls = status === "已整改" ? "ok" : (status === "逾期" ? "danger" : "warn");
    return '<span class="status-tag ' + cls + '">' + esc(status) + "</span>";
  }

  /* ---------- 图标 ---------- */
  var ICON = {
    unit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M8 11h1M15 11h1"/></svg>',
    people: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    notice: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>'
  };

  /* ---------- 地图 ---------- */
  function buildMapSVG(options) {
    var opt = options || {};
    var covered = opt.covered || null;
    var color = opt.color || "#1F5FAF";
    var fills = opt.fills || null;
    var mini = opt.mode === "mini";

    var paths = MAP.cities.map(function (c) {
      var isCovered = !covered || covered.indexOf(c.code) > -1;
      var fill = fills ? fills[c.code] : (isCovered ? color : "#E8EEF6");
      var cls = "map-city" + (mini && !isCovered ? " is-muted" : "");
      return '<g class="' + cls + '" data-code="' + c.code + '" role="button" aria-label="' + esc(c.name) + '">' +
        '<path d="' + c.d + '" fill="' + fill + '">' + (mini ? "<title>" + esc(c.name) + (isCovered ? " · 已覆盖" : " · 未覆盖") + "</title>" : "") + "</path>" +
        (mini ? "" : '<text class="map-label" x="' + c.label[0] + '" y="' + c.label[1] + '">' + esc(c.name.replace("市", "")) + "</text>") +
        "</g>";
    }).join("");

    return '<svg viewBox="' + MAP.viewBox + '" role="img" aria-label="江苏 13 地市地图">' +
      '<path class="map-backdrop" d="' + MAP.backdrop + '"></path>' +
      paths +
      "</svg>";
  }

  function bindMapClicks(container) {
    container.addEventListener("click", function (e) {
      var g = e.target.closest(".map-city");
      if (g) location.hash = "#/city/" + g.dataset.code;
    });
  }

  /* ---------- 年度时序 ---------- */
  function renderSeasonStrip(el) {
    if (!el || !DB.timeline) return;
    var t = DB.timeline;
    var month = new Date().getMonth() + 1;
    var currentQuarter = "Q" + Math.ceil(month / 3);

    var quarterHtml = (t.quarters || []).map(function (q) {
      var current = q.key === currentQuarter;
      var tasks = q.tasks || [];
      return '<div class="season-q' + (current ? " is-current" : "") + '" title="' + esc(q.key + " " + q.months + "：" + tasks.join("、")) + '">' +
        '<div class="season-q-head"><b>' + esc(q.key) + '</b><span>' + esc(q.months) + '</span></div>' +
        '<div class="season-q-tasks">' + esc(tasks.join(" · ")) + '</div>' +
        '</div>';
    }).join("");

    var holidayHtml = (t.holidays || []).map(function (h) {
      var current = (h.months || []).indexOf(month) > -1;
      return '<span class="season-holiday' + (current ? " is-current" : "") + '" title="' + esc(h.detail || h.name) + '"><i></i>' + esc(h.name) + '</span>';
    }).join("");

    el.innerHTML =
      '<div class="season-caption"><b>' + esc(t.yearLabel || "") + '</b><span>年度时序</span></div>' +
      '<div class="season-quarters">' + quarterHtml + '</div>' +
      '<div class="season-holidays">' + holidayHtml +
        '<span class="season-status" title="' + esc(t.note || "具体执行数据待接入") + '">待接入</span>' +
      '</div>';
  }

  /* ---------- 首页 ---------- */
  function renderHome() {
    setNav("home");
    document.title = "江苏代维管理看板";
    mount("tpl-home");
    renderSeasonStrip($("#home-season"));

    var stats = DB.cities.map(function (c) {
      var st = cityStats(c.code);
      return { city: c, stat: st };
    });

    var counts = stats.map(function (x) { return x.stat.unitCount; });
    var min = Math.min.apply(null, counts);
    var max = Math.max.apply(null, counts);
    var t1 = min + (max - min) / 3;
    var t2 = min + (max - min) * 2 / 3;

    function tierOf(n) {
      if (max === min) return 1;
      if (n <= t1) return 0;
      if (n <= t2) return 1;
      return 2;
    }

    var fills = {};
    stats.forEach(function (x) {
      fills[x.city.code] = TIFERS[tierOf(x.stat.unitCount)];
    });

    var mapWrap = $("#home-map");
    mapWrap.innerHTML = '<div class="map-tooltip" id="map-tooltip" hidden></div>' + buildMapSVG({ fills: fills });
    var tooltip = $("#map-tooltip");

    mapWrap.addEventListener("mousemove", function (e) {
      var g = e.target.closest(".map-city");
      if (!g) { tooltip.hidden = true; return; }
      var st = cityStats(g.dataset.code);
      tooltip.innerHTML =
        '<div class="tt-name">' + esc(cityName(g.dataset.code)) + "</div>" +
        '<div class="tt-row"><span>代维单位</span><b>' + st.unitCount + " 家</b></div>" +
        '<div class="tt-row"><span>在册人数</span><b>' + st.staffCount + " 人</b></div>" +
        '<div class="tt-row"><span>持证率</span><b>' + pct(st.certRate) + "</b></div>" +
        '<div class="tt-row"><span>区域</span><b>' + esc(cityByCode[g.dataset.code].region) + "</b></div>";
      tooltip.hidden = false;
      var rect = mapWrap.getBoundingClientRect();
      var x = e.clientX - rect.left + 16;
      var y = e.clientY - rect.top + 14;
      if (x + 196 > rect.width) x = e.clientX - rect.left - 202;
      if (y + 132 > rect.height) y = Math.max(4, e.clientY - rect.top - 126);
      tooltip.style.left = Math.max(4, x) + "px";
      tooltip.style.top = y + "px";
    });
    mapWrap.addEventListener("mouseleave", function () { tooltip.hidden = true; });
    bindMapClicks(mapWrap);

    // 三档图例
    var groups = [[], [], []];
    stats.forEach(function (x) { groups[tierOf(x.stat.unitCount)].push(x.stat.unitCount); });
    var legendHtml = groups.map(function (g, i) {
      if (!g.length) return "";
      var lo = Math.min.apply(null, g);
      var hi = Math.max.apply(null, g);
      var text = lo === hi ? lo + " 家" : lo + "–" + hi + " 家";
      return '<span class="legend-item"><i class="legend-swatch" style="background:' + TIFERS[i] + '"></i>单位数 ' + text + "</span>";
    }).join("");
    $("#map-legend").innerHTML = legendHtml + '<span class="legend-note">颜色越深代表该地市代维单位越多</span>';

    // 右侧排行
    var rankList = $("#rank-list");
    var maxStaff = Math.max.apply(null, stats.map(function (x) { return x.stat.staffCount; }));
    rankList.innerHTML = stats.slice().sort(function (a, b) { return b.stat.staffCount - a.stat.staffCount; }).map(function (x) {
      var width = maxStaff ? (x.stat.staffCount / maxStaff * 100) : 0;
      return '<div class="rank-row" data-code="' + x.city.code + '">' +
        '<span class="rank-name">' + esc(x.city.name) + "</span>" +
        '<span class="rank-num">' + x.stat.unitCount + ' 家</span>' +
        '<span class="rank-num">' + x.stat.staffCount + ' 人</span>' +
        '<span class="rank-bar"><i style="width:' + width + '%"></i></span>' +
        "</div>";
    }).join("");

    function highlight(code, on) {
      var g = mapWrap.querySelector('.map-city[data-code="' + code + '"]');
      if (g) g.classList.toggle("is-hover", on);
    }
    rankList.addEventListener("mouseover", function (e) {
      var row = e.target.closest(".rank-row");
      if (row) highlight(row.dataset.code, true);
    });
    rankList.addEventListener("mouseout", function (e) {
      var row = e.target.closest(".rank-row");
      if (row) highlight(row.dataset.code, false);
    });
    rankList.addEventListener("click", function (e) {
      var row = e.target.closest(".rank-row");
      if (row) location.hash = "#/city/" + row.dataset.code;
    });

    // 四类代维横条
    var typeRows = TYPE_ORDER.map(function (t) {
      var unitCount = DB.units.filter(function (u) { return u.types.indexOf(t) > -1; }).length;
      var staffCount = DB.staff.filter(function (s) { return s.ptype === t; }).length;
      return { type: t, unitCount: unitCount, staffCount: staffCount };
    }).sort(function (a, b) { return b.staffCount - a.staffCount; });
    var maxTypeStaff = Math.max.apply(null, typeRows.map(function (r) { return r.staffCount; }));
    $("#type-strip").innerHTML = typeRows.map(function (r) {
      var width = maxTypeStaff ? (r.staffCount / maxTypeStaff * 100) : 0;
      return '<div class="type-row">' +
        '<div class="type-label"><i style="background:' + TYPE_COLOR[r.type] + '"></i>' + TYPE_NAME[r.type] + "</div>" +
        '<div class="type-bar"><span style="width:' + width + '%;background:' + TYPE_COLOR[r.type] + '"></span></div>' +
        '<div class="type-num"><b>' + r.unitCount + "</b> 家 · <b>" + r.staffCount + "</b> 人</div>" +
        "</div>";
    }).join("");

    // 三张小卡
    var issueTotal = DB.notices.reduce(function (sum, n) { return sum + n.issues; }, 0);
    var siteIdx = window.SITE_INDEX || {};
    $("#home-stats").innerHTML =
      '<div class="stat-card"><span class="stat-icon">' + ICON.unit + "</span><div><b>" + DB.units.length + "</b><span>代维单位</span><em>覆盖 13 个地市</em></div></div>" +
      '<div class="stat-card"><span class="stat-icon">' + ICON.people + "</span><div><b>" + DB.staff.length + "</b><span>在册人员</span><em>含四类代维岗位</em></div></div>" +
      '<div class="stat-card"><span class="stat-icon">' + ICON.notice + "</span><div><b>" + DB.notices.length + "</b><span>通报期次</span><em>累计问题 " + issueTotal + " 项</em></div></div>" +
      '<div class="stat-card"><span class="stat-icon">' + ICON.unit + "</span><div><b>" + (siteIdx.totalUnique == null ? pendingText() : Number(siteIdx.totalUnique).toLocaleString("zh-CN")) + "</b><span>站址总数</span><em>13 地市 + 省本部</em></div></div>";
  }

  /* ---------- 地市详情 ---------- */
  function renderCity(code) {
    var city = cityByCode[code];
    if (!city) { location.replace("#/"); return; }
    setNav("home");
    document.title = city.name + " · 江苏代维管理看板";
    state.cityFilter = "all";
    state.cityUnit = null;
    mount("tpl-city");
    renderSeasonStrip($("#city-season"));

    $("#city-crumb").textContent = city.name;
    $("#city-name").textContent = city.name;
    $("#city-sub").innerHTML = esc(city.region + " · 区域联系人 " + city.manager + " · 共 " + city.districts.length + " 个区县") + ' · <a href="#/sites/' + code + '">站址台账 →</a>';

    var st = cityStats(code);
    var siteIdx = (window.SITE_INDEX && window.SITE_INDEX.cities && window.SITE_INDEX.cities[code]) || null;
    $("#city-kpis").innerHTML = [
      ["本市单位数", st.unitCount + " 家"],
      ["在册人数", st.staffCount + " 人"],
      ["持证率", pct(st.certRate)],
      ["在岗率", pct(st.onJobRate)],
      ["站址数", siteIdx ? Number(siteIdx.count).toLocaleString("zh-CN") : pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    var tabs = [{ key: "all", name: "全部", count: st.unitCount }].concat(TYPE_ORDER.map(function (t) {
      return { key: t, name: TYPE_NAME[t], count: st.typeCounts[t] };
    }));
    $("#city-tabs").innerHTML = tabs.map(function (t) {
      return '<button type="button" class="tab' + (t.key === "all" ? " active" : "") + '" data-filter="' + t.key + '">' +
        esc(t.name) + '<span class="badge">' + t.count + "</span></button>";
    }).join("");

    $("#city-tabs").addEventListener("click", function (e) {
      var btn = e.target.closest(".tab");
      if (!btn) return;
      state.cityFilter = btn.dataset.filter;
      state.cityUnit = null;
      paintCity(code);
    });

    $("#city-unit-list").addEventListener("click", function (e) {
      var card = e.target.closest(".unit-card");
      if (!card) return;
      state.cityUnit = card.dataset.unit;
      $$(".unit-card", $("#city-unit-list")).forEach(function (el) {
        el.classList.toggle("is-selected", el.dataset.unit === state.cityUnit);
      });
      paintRoster(code);
    });

    paintCity(code);
    paintSummary(code);
  }

  function cityFilterUnits(code, filter) {
    return DB.units.filter(function (u) {
      if (filter === "all") return unitCoversCity(u, code);
      return unitCoversTypeCity(u, filter, code);
    }).sort(function (a, b) {
      if (a.status !== b.status) return a.status === "在服" ? -1 : 1;
      return unitStaff(b, code).length - unitStaff(a, code).length;
    });
  }

  function paintCity(code) {
    var city = cityByCode[code];
    var filter = state.cityFilter;
    var units = cityFilterUnits(code, filter);

    $$(".tab", $("#city-tabs")).forEach(function (el) {
      el.classList.toggle("active", el.dataset.filter === filter);
    });

    $("#city-unit-sub").textContent = (filter === "all" ? "全部类型" : TYPE_NAME[filter]) + " · 点击卡片查看人员名册";
    $("#city-unit-count").textContent = units.length + " 家";

    if (!units.length) {
      $("#city-unit-list").innerHTML = emptyState("该筛选下暂无代维单位");
      state.cityUnit = null;
      paintRoster(code);
      return;
    }

    var selected = units.some(function (u) { return u.id === state.cityUnit; }) ? state.cityUnit : units[0].id;
    state.cityUnit = selected;

    $("#city-unit-list").innerHTML = units.map(function (u) {
      var staff = unitStaff(u, code);
      var rate = certRate(staff);
      var ratePct = rate == null ? 0 : rate * 100;
      var barClass = ratePct < 70 ? " bad" : (ratePct < 85 ? " warn" : "");
      var tags = u.types.filter(function (t) { return unitCoversTypeCity(u, t, code); }).map(typeTag).join("");
      var areas = (u.areas[code] || []).slice(0, 4);
      var areaText = city.name + (areas.length ? " · " + areas.join("、") + ((u.areas[code] || []).length > 4 ? " 等 " + u.areas[code].length + " 个区县" : "") : " · 全市范围");
      var avatars = staff.slice(0, 5).map(function (s) {
        return '<span class="avatar" title="' + esc(s.name) + " · " + esc(s.post) + '">' + esc(s.name.slice(0, 1)) + "</span>";
      }).join("");
      if (staff.length > 5) avatars += '<span class="avatar more">+' + (staff.length - 5) + "</span>";

      return '<div class="unit-card' + (u.id === selected ? " is-selected" : "") + '" data-unit="' + u.id + '" style="border-left-color:' + TYPE_COLOR[u.types[0]] + '">' +
        '<div class="uc-top"><div class="uc-tags">' + tags + '</div><span class="status ' + (u.status === "在服" ? "on" : "pending") + '">' + u.status + "</span></div>" +
        "<h3>" + esc(u.name) + "</h3>" +
        '<div class="uc-meta">编号 <b>' + u.id + "</b> · 负责人 <b>" + esc(u.owner) + "</b> " + esc(u.phone) + "</div>" +
        '<div class="uc-meta">服务区域：' + esc(areaText) + "</div>" +
        '<div class="uc-meta">合同期：' + esc(u.period) + "</div>" +
        '<div class="uc-bottom">' +
          '<div class="avatars">' + avatars + "</div>" +
          '<div class="progress-wrap"><div class="progress-text"><span>持证率</span><b>' + pct(rate) + '</b></div><div class="progress"><i class="' + barClass + '" style="width:' + ratePct + '%"></i></div></div>' +
        "</div>" +
        "</div>";
    }).join("");

    paintRoster(code);
  }

  function paintRoster(code) {
    var unit = unitById[state.cityUnit];
    if (!unit) {
      $("#roster-title").textContent = "人员名册";
      $("#roster-sub").textContent = "选择左侧单位查看人员";
      $("#roster-count").textContent = "—";
      $("#city-roster").innerHTML = emptyState("暂无可显示的人员");
      return;
    }

    var staff = unitStaff(unit, code);
    if (state.cityFilter !== "all") {
      staff = staff.filter(function (s) { return s.ptype === state.cityFilter; });
    }
    staff = staff.slice().sort(function (a, b) {
      if (a.onJob !== b.onJob) return a.onJob ? -1 : 1;
      return a.name.localeCompare(b.name, "zh-Hans-CN");
    });

    var rosterSection = sectionOfUnit(unit.id);
    $("#roster-title").textContent = unit.shortName;
    $("#roster-sub").textContent = unit.name + (rosterSection ? " · 标段 " + rosterSection.id : "");
    $("#roster-count").textContent = staff.length + " 人";

    if (!staff.length) {
      $("#city-roster").innerHTML = emptyState("该单位在此筛选下暂无人员");
      return;
    }

    var rate = certRate(staff);
    var rows = staff.map(function (s) {
      var cs = certState(s);
      var dateCls = cs === "expired" ? "date-danger" : (cs === "soon" ? "date-warn" : "");
      var mark = cs === "expired" ? '<span class="cert-tag danger">已过期</span>' : (cs === "soon" ? '<span class="cert-tag warn">90天内</span>' : "");
      return "<tr>" +
        '<td class="name-cell">' + esc(s.name) + "</td>" +
        "<td>" + esc(s.post) + "</td>" +
        "<td>" + esc(s.cert || "无") + "</td>" +
        '<td><span class="' + dateCls + '">' + esc(s.certExp || "—") + "</span> " + mark + "</td>" +
        '<td><span class="cert-tag ' + (s.onJob ? "ok" : "none") + '">' + (s.onJob ? "在岗" : "离岗") + "</span></td>" +
        "</tr>";
    }).join("");

    $("#city-roster").innerHTML =
      '<div class="roster-heading"><strong>' + staff.length + " 人</strong><span>持证率 " + pct(rate) + " · 在岗率 " + pct(onJobRate(staff)) + "</span></div>" +
      '<table class="data-table"><thead><tr><th>姓名</th><th>岗位</th><th>持证</th><th>有效期</th><th>状态</th></tr></thead><tbody>' + rows + "</tbody></table>";
  }

  function paintSummary(code) {
    var city = cityByCode[code];
    var units = cityStats(code).units;
    var shares = sharesOfCity(code);
    var shareTotal = cityShareTotal(code);
    var top = shares.slice(0, 3);
    var topPct = shareTotal && shares[0] ? shares[0].value / shareTotal : 0;

    var cityContracts = DB.contracts.filter(function (c) {
      return units.some(function (u) { return u.id === c.unit; });
    });
    var citySections = DB.sections.filter(function (s) { return s.cities.indexOf(code) > -1; });
    var inService = cityContracts.filter(function (c) { return c.status === "履约中"; }).length;
    var pending = cityContracts.length - inService;

    var allCityNotices = DB.notices.filter(function (n) { return n.city === code; });
    var issues = 0;
    var rates = [];
    var overdue = 0;
    allCityNotices.forEach(function (n) {
      issues += n.issues;
      rates.push(parseFloat(n.rectifyRate));
      if (n.status === "逾期") overdue++;
    });
    var avgRate = rates.length ? Math.round(rates.reduce(function (a, b) { return a + b; }, 0) / rates.length) + "%" : "—";

    $("#city-summary").innerHTML =
      '<div class="card summary-card">' +
        '<h2>份额</h2><p class="sub">本市各单位份额（金额折算）</p>' +
        '<div class="summary-main"><b>' + pct(topPct) + '</b><span>头部单位份额</span></div>' +
        '<div class="mini-chips">' + top.map(function (s) {
          var u = unitById[s.unit];
          return '<span class="mini-chip">' + esc(u ? u.shortName : s.unit) + " <b>" + pct(shareTotal ? s.value / shareTotal : 0) + "</b></span>";
        }).join("") + "</div>" +
        '<div class="summary-lines">本市份额总额 <b>' + fmtMoney(shareTotal) + "</b> 万元 · 覆盖 <b>" + shares.length + "</b> 家单位</div>" +
        '<div class="summary-foot summary-links"><a href="#/shares">查看份额分布 →</a> · 可切换百分比 / 金额口径</div>' +
      "</div>" +
      '<div class="card summary-card">' +
        '<h2>合同与标段</h2><p class="sub">本市代维合同履约与标段划分</p>' +
        '<div class="summary-main"><b>' + citySections.length + '</b><span>个标段</span></div>' +
        '<div class="summary-lines">合同 <b>' + cityContracts.length + "</b> 份 · 在服 <b>" + inService + "</b> 家 · 待审 <b>" + pending + "</b> 家<br>覆盖 " + city.districts.length + " 个区县</div>" +
        '<div class="mini-chips">' + citySections.slice(0, 3).map(function (s) {
          return '<a class="mini-chip" href="#/contracts/' + s.id + '">' + s.id + "</a>";
        }).join("") + "</div>" +
        '<div class="summary-foot summary-links"><a href="#/contracts">查看合同档案与标段 →</a></div>' +
      "</div>" +
      '<div class="card summary-card">' +
        '<h2>通报</h2><p class="sub">本市通报期次与整改情况</p>' +
        '<div class="summary-main"><b>' + allCityNotices.length + '</b><span>期通报</span></div>' +
        '<div class="summary-lines">涉及问题 <b>' + issues + "</b> 项 · 平均整改率 <b>" + avgRate + "</b><br>逾期记录 <b>" + overdue + "</b> 条</div>" +
        '<div class="summary-foot summary-links"><a href="#/notices">查看全部通报 →</a>' + (allCityNotices[0] ? " · 最近 " + esc(allCityNotices[0].period) : "") + "</div>" +
      "</div>";
  }

  /* ---------- 项目视角 ---------- */
  function renderProject(key) {
    var project = projectByKey[key];
    if (!project) { location.replace("#/"); return; }
    setNav("project:" + key);
    document.title = project.name + " · 江苏代维管理看板";
    mount("tpl-project");

    $("#project-crumb").textContent = project.name;
    $("#project-name").textContent = project.name;
    $("#project-sub").textContent = project.desc + " · 单位 × 地市覆盖视图";

    var units = DB.units.filter(function (u) { return u.types.indexOf(key) > -1; })
      .sort(function (a, b) {
        return DB.staff.filter(function (s) { return s.unit === b.id && s.ptype === key; }).length -
          DB.staff.filter(function (s) { return s.unit === a.id && s.ptype === key; }).length;
      });
    var staff = DB.staff.filter(function (s) { return s.ptype === key; });
    var covered = [];
    units.forEach(function (u) {
      (u.cities[key] || []).forEach(function (c) { if (covered.indexOf(c) < 0) covered.push(c); });
    });
    var coveredSorted = DB.cities.map(function (c) { return c.code; }).filter(function (c) { return covered.indexOf(c) > -1; });

    $("#project-kpis").innerHTML = (key === "dismantle" ? [
      ["参与单位数", units.length + " 家"],
      ["覆盖地市数", coveredSorted.length + " 市"],
      ["总人数", pendingText()],
      ["平均持证率", pendingText()]
    ] : [
      ["参与单位数", units.length + " 家"],
      ["覆盖地市数", coveredSorted.length + " 市"],
      ["总人数", staff.length + " 人"],
      ["平均持证率", pct(certRate(staff))]
    ]).map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    $("#matrix-count").textContent = units.length + " 家单位 × " + coveredSorted.length + " 市";
    $("#project-matrix-sub").textContent = key === "dismantle"
      ? "● 为单位覆盖地市；空白为未覆盖；矩阵不下钻区县"
      : "格子内数字为单位在该市的人数，颜色越深人数越多；空白为未覆盖";
    $("#matrix-card").style.setProperty("--accent", project.color);

    function staffOfProjectCity(uid, type, code) {
      return (staffByUnitCity[uid + "|" + code] || []).filter(function (s) { return s.ptype === type; }).length;
    }

    var head = "<tr><th>单位</th>" + DB.cities.map(function (c) { return "<th>" + esc(shortCityName(c.code)) + "</th>"; }).join("") + "</tr>";
    var body = units.map(function (u) {
      if (key === "dismantle") {
        var coveredCities = DB.cities.filter(function (c) { return unitCoversTypeCity(u, key, c.code); });
        var coverCells = DB.cities.map(function (c) {
          if (!unitCoversTypeCity(u, key, c.code)) return '<td class="matrix-cell blank">·</td>';
          return '<td class="matrix-cell" style="background:' + hexToRgba(project.color, 0.16) + '" title="' + esc(u.name + " · " + c.name + " · 已覆盖") + '">●</td>';
        }).join("");
        return "<tr>" +
          '<td class="matrix-unit"><a href="#/unit/' + u.id + '">' + esc(u.name) + '</a><span>拆塔 · 覆盖 ' + coveredCities.length + " 市</span></td>" +
          coverCells + "</tr>";
      }
      var total = 0;
      var cells = DB.cities.map(function (c) {
        if (!unitCoversTypeCity(u, key, c.code)) return '<td class="matrix-cell blank">·</td>';
        var n = staffOfProjectCity(u.id, key, c.code);
        total += n;
        var alpha = n <= 2 ? 0.10 : (n <= 4 ? 0.20 : (n <= 6 ? 0.30 : 0.42));
        var bg = n ? hexToRgba(project.color, alpha) : "transparent";
        return '<td class="matrix-cell" style="background:' + bg + '" title="' + esc(u.name + " · " + c.name + " · " + n + " 人") + '">' + (n || "") + "</td>";
      }).join("");
      return "<tr>" +
        '<td class="matrix-unit"><a href="#/unit/' + u.id + '">' + esc(u.name) + "</a><span>" + u.types.filter(function (t) { return t === key; }).map(function (t) { return TYPE_NAME[t]; }).join("") + " · 合计 " + total + " 人</span></td>" +
        cells + "</tr>";
    }).join("");
    $("#project-matrix").innerHTML = '<table class="matrix-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>";

    var mapEl = $("#project-map");
    mapEl.innerHTML = buildMapSVG({ mode: "mini", covered: coveredSorted, color: project.color });
    bindMapClicks(mapEl);

    $("#project-unit-count").textContent = units.length + " 家";
    var dismantleContacts = {
      U004: { name: "黄亚君", phone: "13961508687" },
      U021: { name: "王正祥", phone: "15061091798" }
    };
    $("#project-units").innerHTML = units.map(function (u) {
      if (key === "dismantle") {
        var contact = dismantleContacts[u.id] || { name: u.owner, phone: u.phone };
        var coverCount = (u.cities.dismantle || []).length;
        return '<div class="project-unit-row" data-unit="' + u.id + '">' +
          '<div><div class="pur-name">' + esc(u.name) + '</div><div class="pur-meta">项目负责人 ' + esc(contact.name) + ' · <a href="#/resources/contacts">' + esc(contact.phone) + '</a> · 覆盖 ' + coverCount + " 市</div></div>" +
          '<div class="pur-stats">' + (u.status === "在服" ? '<span class="status-tag ok">在服</span>' : pendingText()) + "</div>" +
          "</div>";
      }
      var n = DB.staff.filter(function (s) { return s.unit === u.id && s.ptype === key; }).length;
      var cs = (u.cities[key] || []).length;
      return '<div class="project-unit-row" data-unit="' + u.id + '">' +
        '<div><div class="pur-name">' + esc(u.name) + '</div><div class="pur-meta">' + esc(u.owner) + " · 覆盖 " + cs + " 市 · 持证率 " + pct(certRate(DB.staff.filter(function (s) { return s.unit === u.id; }))) + "</div></div>" +
        '<div class="pur-stats"><b>' + n + "</b>人</div>" +
        "</div>";
    }).join("");

    $("#project-units").addEventListener("click", function (e) {
      var row = e.target.closest(".project-unit-row");
      if (row) location.hash = "#/unit/" + row.dataset.unit;
    });

    if (key === "dismantle" && DB.dismantleSafety) {
      var ds = DB.dismantleSafety;
      $("#project-safety").innerHTML = '<div class="card project-safety-card">' +
        '<div class="card-head"><div><h2>拆塔高危作业监管</h2><p class="sub">分级审批 · 视频连线 · 双打卡</p></div><span class="tag-muted">按月台账 · 2026 年 12 月底</span></div>' +
        '<div class="table-scroll"><table class="data-table"><thead><tr><th>监管要求</th><th>口径 / 目标</th></tr></thead><tbody>' +
        (ds.standards || []).map(function (x) {
          return "<tr><td>" + esc(x.name) + "</td><td>" + esc(x.value) + "</td></tr>";
        }).join("") +
        '</tbody></table></div></div>';
    } else {
      $("#project-safety").innerHTML = "";
    }
  }

  /* ---------- 巡检与隐患 ---------- */
  function renderInspection() {
    setNav("inspection");
    document.title = "巡检与隐患 · 江苏代维管理看板";
    mount("tpl-inspection");

    var d = DB.inspection || {};
    var s = d.summary || {};

    function fmtInt(v) {
      if (v == null || v === "") return "—";
      return Number(v).toLocaleString("en-US");
    }
    function rate2(v) {
      if (v == null) return "—";
      return (v * 100).toFixed(2) + "%";
    }
    $("#inspection-kpis").innerHTML = [
      ["巡检任务", s.planCount == null ? pendingText() : fmtInt(s.planCount) + " 单"],
      ["已完成", s.completed == null ? pendingText() : fmtInt(s.completed) + " 单"],
      ["完成率", s.completionRate == null ? pendingText() : rate2(s.completionRate)],
      ["覆盖站址", s.siteCount == null ? pendingText() : fmtInt(s.siteCount) + " 个"],
      ["巡检人员", s.inspectorCount == null ? pendingText() : fmtInt(s.inspectorCount) + " 人"],
      ["隐患排查覆盖率 · 目标 100%", pendingText()],
      ["隐患处理及时率 · 目标 95%", pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function planRate(v) {
      if (v == null) return '<div class="pending-bar"><span>待接入</span></div>';
      var n = v * 100;
      return '<div class="rate-bar"><i style="width:' + n.toFixed(2) + '%"></i><span>' + n.toFixed(2) + "%</span></div>";
    }
    var planRows = (d.plans || []).map(function (p) {
      return "<tr>" +
        '<td class="name-cell">' + esc(p.name) + "</td>" +
        '<td class="num">' + fmtInt(p.tasks) + "</td>" +
        '<td class="num">' + fmtInt(p.sites) + "</td>" +
        "<td>" + planRate(p.completion) + "</td>" +
        "</tr>";
    }).join("");
    var planTasks = 0;
    (d.plans || []).forEach(function (p) { planTasks += p.tasks || 0; });
    planRows += '<tr class="total-row"><td>合计</td><td class="num">' + fmtInt(planTasks) + '</td><td class="num">' +
      fmtInt(s.siteCount) + '（去重）</td><td>' + planRate(s.completionRate) + "</td></tr>";
    $("#inspection-plan-table").innerHTML =
      '<table class="data-table inspection-plan-table inspection-exec-table"><thead><tr><th>专业</th><th>任务数</th><th>覆盖站址</th><th>完成率</th></tr></thead><tbody>' +
      planRows + "</tbody></table>" +
      '<div class="table-note">' + esc(d.periodNote || "") + '；覆盖站址按专业统计，合计为去重站址数。</div>';
    $("#inspection-city-dist").innerHTML = (d.cityDist || []).length
      ? '<div class="city-dist-head"><span>地市任务分布</span><span class="tag-muted">2026 年 11 月</span></div>' +
        '<div class="city-dist-grid">' + d.cityDist.map(function (x) {
          return '<span class="city-dist-item"><i>' + esc(x[0]) + "</i><b>" + fmtInt(x[1]) + "</b></span>";
        }).join("") + "</div>"
      : "";

    var hz = d.hazards || {};
    var hazardStats = [
      ["发现", hz.found, ""],
      ["已闭环", hz.closed, ""],
      ["未闭环", hz.open, " is-open"]
    ].map(function (h) {
      return '<div class="hazard-stat' + h[2] + '"><b>' + valueOrPending(h[1]) + "</b><span>" + esc(h[0]) + "</span></div>";
    }).join("");
    var hazardRows = (hz.items || []).map(function (h) {
      var detail = [h.found, h.closed, h.open].every(function (v) { return v == null; })
        ? pendingText()
        : '<span class="hazard-nums">' + valueOrPending(h.found) + " / " + valueOrPending(h.closed) + " / " + valueOrPending(h.open) + "</span>";
      return '<div class="hazard-row"><span class="hazard-name">' + esc(h.category) + "</span>" + detail + "</div>";
    }).join("");
    $("#inspection-hazards").innerHTML =
      '<div class="hazard-stats">' + hazardStats + "</div>" +
      '<div class="hazard-list-head"><span>隐患类别</span><span>明细</span></div>' +
      '<div class="hazard-list">' + hazardRows + "</div>" +
      '<div class="hazard-open"><span class="status-tag warn">未闭环</span><b class="hazard-open-num">' + valueOrPending(hz.open) + "</b></div>";

    $("#inspection-hazard-rules").innerHTML =
      '<div class="hazard-rule"><span>超 90 天未闭环</span><b>' + pendingText() + " · 计入及时率</b></div>" +
      '<div class="hazard-rule"><span>重大隐患 45 天未整改</span><b>' + pendingText() + " · 要求清零</b></div>" +
      '<div class="hazard-rule-formula">隐患处理及时率 = 超 90 天闭环 × 60% + 重大隐患 45 天清零 × 40%</div>';

    var groupColor = {
      package: TYPE_COLOR.rectify,
      rust: TYPE_COLOR.tower,
      lower: TYPE_COLOR.dismantle,
      other: TYPE_COLOR.integrated,
      integrated: TYPE_COLOR.integrated,
      tower: TYPE_COLOR.tower,
      special: TYPE_COLOR.rectify
    };
    $("#inspection-items").innerHTML = (d.itemGroups || []).map(function (g) {
      return '<div class="inspection-item-group">' +
        '<div class="inspection-item-head"><i style="background:' + (groupColor[g.key] || TYPE_COLOR.integrated) + '"></i><b>' + esc(g.name) + "</b>" +
        '<span class="tag-muted">按整治项目</span></div>' +
        '<div class="item-chips">' + (g.items || []).map(function (it) {
          return '<span class="item-chip">' + esc(it) + "</span>";
        }).join("") + "</div>" +
        "</div>";
    }).join("");

    var ce = d.contractExecution || {};
    function money(v) {
      if (v == null || v === "") return "—";
      return Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    function rateCell(v, abnormal) {
      if (v == null) return "—";
      return (v * 100).toFixed(2) + "%" + (abnormal ? ' <span class="status-tag danger">超合同额</span>' : "");
    }
    function itemCells(x) {
      x = x || {};
      return '<td class="num">' + money(x.package) + "</td>" +
        '<td class="num">' + money(x.rust) + "</td>" +
        '<td class="num">' + money(x.lower) + "</td>" +
        '<td class="num">' + money(x.other) + "</td>";
    }
    var ceRows = "";
    (ce.units || []).forEach(function (u) {
      var span = (u.cities || []).length + 1;
      (u.cities || []).forEach(function (c, i) {
        ceRows += "<tr>";
        if (i === 0) {
          ceRows += '<td class="contract-merged" rowspan="' + span + '">' + esc(u.no) + "</td>" +
            '<td class="contract-merged" rowspan="' + span + '">' + esc(u.unit) + "</td>" +
            '<td class="num contract-merged" rowspan="' + span + '">' + money(u.amount) + "</td>";
        }
        ceRows += '<td class="name-cell">' + esc(c.name) + "</td>" +
          '<td class="num">' + money(c.executed) + "</td>" +
          itemCells(c) +
          '<td class="num">' + rateCell(c.rate, false) + "</td></tr>";
      });
      ceRows += '<tr class="contract-subtotal">' +
        '<td class="name-cell">合计</td>' +
        '<td class="num">' + money(u.executed) + "</td>" +
        itemCells(u.items) +
        '<td class="num">' + rateCell(u.rate, u.rate > 1) + "</td></tr>";
    });
    var cet = ce.total;
    if (cet) {
      ceRows += '<tr class="contract-total">' +
        '<td class="name-cell" colspan="3">总合计</td>' +
        '<td class="num">' + money(cet.amount) + "</td>" +
        '<td class="num">' + money(cet.executed) + "</td>" +
        itemCells(cet.items) +
        '<td class="num">' + rateCell(cet.rate, false) + "</td></tr>";
    }
    $("#inspection-contracts").innerHTML =
      '<div class="table-scroll contract-scroll"><table class="data-table contract-exec-table"><thead><tr>' +
      "<th>合同编号</th><th>对方主体</th><th>地市</th><th>合同金额（元）</th><th>执行金额（元）</th>" +
      "<th>包封拆除</th><th>全塔除锈防腐<br>（40%及以上）</th><th>铁塔降高</th>" +
      '<th class="col-other">其他项目<br><small>（更换或增补安全门、安全绳整体更换、拉线整体更换等）</small></th>' +
      "<th>执行比例</th>" +
      "</tr></thead><tbody>" + ceRows + "</tbody></table></div>" +
      '<div class="contract-note">' + (ce.notes || []).map(function (n) {
        return "<div>" + esc(n) + "</div>";
      }).join("") + (ce.dataNote ? '<div class="contract-note-sub">注：' + esc(ce.dataNote) + "</div>" : "") + "</div>";

    var dc = d.discharge || {};
    var steps = (dc.steps || []).map(function (st, i, arr) {
      return '<div class="discharge-step"><span class="step-index">' + (i + 1) + '</span><div><b>' + esc(st.name) + "</b>" + valueOrPending(st.status) + "</div></div>" +
        (i < arr.length - 1 ? '<span class="step-line"></span>' : "");
    }).join("");
    $("#inspection-discharge").innerHTML =
      '<div class="discharge-flow">' + steps + "</div>" +
      '<div class="evidence-grid">' + (dc.evidence || []).map(function (e) {
        return '<span class="evidence-chip">' + esc(e) + "</span>";
      }).join("") + "</div>" +
      '<div class="discharge-threshold"><div class="threshold-head"><span>' + esc(dc.threshold || "不足 2 小时") + '</span><span class="status-tag warn">转维改</span></div>' +
      '<div class="pending-bar"><span>' + (dc.rectifyProgress == null ? "维改进度待接入" : esc(dc.rectifyProgress)) + "</span></div></div>";

    $("#inspection-special-sites").innerHTML = (d.specialSites || []).map(function (item) {
      return '<div class="special-site-row"><span class="special-site-name">' + esc(item.name) + '</span><span class="tag-muted">' + esc(item.rule) + "</span>" + valueOrPending(item.status) + "</div>";
    }).join("");

    function focusBlock(title, list) {
      var body = list && list.length
        ? list.map(function (x) { return '<span class="mini-chip">' + esc(x) + "</span>"; }).join("")
        : pendingText();
      return '<div class="focus-block"><div class="focus-head"><span>' + esc(title) + '</span><span class="tag-muted">待接入</span></div><div class="focus-body">' + body + "</div></div>";
    }
    var focus = d.focus || {};
    $("#inspection-focus").innerHTML =
      focusBlock("本月巡检站", focus.monthSites) +
      focusBlock("隐患发现偏少区域", focus.lowHazardRegions);

    var flow = d.hazardFlow || [];
    var progress = d.progressNotes || [];
    $("#inspection-flow").innerHTML = flow.length
      ? flow.map(function (stage) {
        return '<div class="inspection-flow-stage"><div class="inspection-flow-title">' + esc(stage.stage) + '</div><div class="discharge-flow">' +
          (stage.steps || []).map(function (name, i, arr) {
            return '<div class="discharge-step"><span class="step-index">' + (i + 1) + '</span><div><b>' + esc(name) + "</b></div></div>" +
              (i < arr.length - 1 ? '<span class="step-line"></span>' : "");
          }).join("") + "</div>" +
          (stage.note ? '<div class="inspection-flow-note">' + esc(stage.note) + "</div>" : "") +
          "</div>";
      }).join("")
      : emptyState("隐患整治流程待接入");
    $("#inspection-progress").innerHTML = progress.length
      ? '<div class="inspection-progress-list">' + progress.map(function (x) {
        return '<div class="inspection-progress-note">' + esc(x) + "</div>";
      }).join("") + "</div>"
      : emptyState("整治进展待接入");
  }

  /* ---------- 退服管理 ---------- */
  function renderOutage() {
    setNav("outage");
    document.title = "退服管理 · 江苏代维管理看板";
    mount("tpl-outage");

    var d = DB.outage || {};
    var s = d.summary || {};
    var goal = d.goal || {};

    $("#outage-kpis").innerHTML = [
      ["退服次数", valueOrPending(s.count)],
      ["退服时长", valueOrPending(s.duration)],
      ["退服工单", valueOrPending(s.orders)],
      ["目标达成", goal.achieved == null ? pendingText() : pct(goal.achieved)]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function metricCells(row) {
      if (!row || (row.count == null && row.duration == null && row.orders == null)) {
        return '<td class="outage-pending-cell">' + pendingText() + "</td>";
      }
      return '<td class="outage-pending-cell"><span class="outage-metric-pair">' +
        valueOrPending(row.count) + " / " + valueOrPending(row.duration) + " / " + valueOrPending(row.orders) +
        "</span></td>";
    }

    function outageTable(title, items, map, keyFn, labelFn, nameLabel, countLabel) {
      var rows = items.map(function (item) {
        var row = (map || {})[keyFn(item)] || {};
        return '<tr><td class="name-cell">' + esc(labelFn(item)) + "</td>" + metricCells(row) + "</tr>";
      }).join("");
      return '<div class="outage-total-block">' +
        '<div class="outage-block-head"><span>' + esc(title) + '</span><span class="tag-muted">' + esc(countLabel) + "</span></div>" +
        '<div class="outage-table-wrap"><table class="data-table outage-table"><thead><tr><th>' + esc(nameLabel) + "</th><th>次数 / 时长 / 工单</th></tr></thead><tbody>" +
        rows + "</tbody></table></div>" +
        "</div>";
    }

    $("#outage-totals").innerHTML =
      '<div class="outage-total-columns">' +
      outageTable("按地市", DB.cities, d.byCity, function (c) { return c.code; }, function (c) { return c.name; }, "地市", DB.cities.length + " 市") +
      outageTable("按单位", DB.units, d.byUnit, function (u) { return u.id; }, function (u) { return u.shortName; }, "单位", DB.units.length + " 家") +
      "</div>";

    $("#outage-goal").innerHTML =
      '<div class="outage-goal">' +
      '<div class="goal-scope">' + (goal.scope || []).map(function (x) {
        return '<span class="goal-scope-item">' + esc(x) + "</span>";
      }).join("") + "</div>" +
      '<div class="goal-metrics">' +
      '<div class="goal-metric"><b>' + (goal.achieved == null ? pendingText() : pct(goal.achieved)) + "</b><span>目标达成</span></div>" +
      '<div class="goal-metric is-gap"><b>' + valueOrPending(goal.gap) + "</b><span>差距</span></div>" +
      "</div>" +
      "</div>";

    var causeColor = {
      support: TYPE_COLOR.integrated,
      property: TYPE_COLOR.dismantle,
      emergency: TYPE_COLOR.rectify
    };
    $("#outage-causes").innerHTML =
      '<div class="cause-root"><span>退服</span><b class="cause-root-value">' + valueOrPending(s.count) + "</b></div>" +
      '<div class="cause-branches">' + (d.causes || []).map(function (c) {
        var children = (c.children || []).map(function (ch) {
          return '<span class="cause-chip">' + esc(ch.name) + "</span>";
        }).join("");
        return '<div class="cause-group" style="border-top-color:' + (causeColor[c.key] || TYPE_COLOR.integrated) + '">' +
          '<div class="cause-head"><b>' + esc(c.name) + "</b>" + valueOrPending(c.count) + "</div>" +
          (children ? '<div class="cause-children">' + children + "</div>" : "") +
          "</div>";
      }).join("") + "</div>";

    var em = d.emergency || {};
    function emMetric(label, val, title) {
      return '<div class="emergency-metric"' + (title ? ' title="' + esc(title) + '"' : "") + "><b>" + valueOrPending(val) + "</b><span>" + esc(label) + "</span></div>";
    }
    function resourceItem(label, val) {
      return '<div class="resource-item"><span>' + esc(label) + "</span><b>" + valueOrPending(val) + "</b></div>";
    }
    $("#outage-emergency").innerHTML =
      '<div class="emergency-grid">' +
      emMetric("发电次数", em.generations) +
      emMetric("长时间发电", em.longGenerations, "长时间发电反映电力引入质量") +
      emMetric("上站时长", em.responseMinutes) +
      "</div>" +
      '<div class="emergency-resources">' +
      resourceItem("人员", em.people) +
      resourceItem("车辆", em.vehicles) +
      resourceItem("油机", em.generators) +
      "</div>";

    var hazards = (DB.inspection && DB.inspection.hazards && DB.inspection.hazards.items) || [];
    var records = d.records || [];
    var linkRows = hazards.map(function (h) {
      var linked = records.filter(function (r) { return r.hazardId === h.id; });
      var recordCell = linked.length
        ? linked.map(function (r) { return esc(r.id || "记录"); }).join("、")
        : pendingText();
      var status;
      if (h.open == null && h.closed == null) status = pendingText();
      else if ((h.open || 0) > 0) status = '<span class="status-tag warn">未闭环</span>';
      else status = '<span class="status-tag ok">已闭环</span>';
      return '<tr data-hazard="' + esc(h.id || "") + '"><td class="name-cell">' + esc(h.category) + "</td><td>" + recordCell + "</td><td>" + status + "</td></tr>";
    }).join("");
    $("#outage-hazard-link").innerHTML = hazards.length
      ? '<table class="data-table outage-link-table"><thead><tr><th>关联隐患</th><th>退服记录</th><th>闭环状态</th></tr></thead><tbody>' + linkRows + "</tbody></table>"
      : emptyState("隐患数据待接入");
  }

  /* ---------- 检查管理 ---------- */
  function renderCheck() {
    setNav("inspection-check");
    document.title = "检查管理 · 江苏代维管理看板";
    mount("tpl-check");

    var d = DB.check || {};
    var s = d.summary || {};
    var r = d.rectify || {};
    var types = d.types || [];
    var typeName = {};
    types.forEach(function (t) { typeName[t.key] = t.name; });

    $("#check-kpis").innerHTML = [
      ["检查记录", valueOrPending(s.records)],
      ["发现问题", valueOrPending(s.issues)],
      ["整改闭环", valueOrPending(r.closed)],
      ["超期项", valueOrPending(r.overdue)]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function statusTag(status) {
      if (!status) return pendingText();
      var cls = status === "已闭环" ? "ok" : (status === "整改中" ? "warn" : "danger");
      return '<span class="status-tag ' + cls + '">' + esc(status) + "</span>";
    }

    var activeType = "all";
    function typeButtons() {
      return [{ key: "all", name: "全部" }].concat(types).map(function (t) {
        return '<button type="button" class="check-chip' + (t.key === activeType ? " active" : "") + '" data-type="' + esc(t.key) + '">' + esc(t.name) + "</button>";
      }).join("");
    }

    function paintRecords() {
      var records = d.records || [];
      var rows;
      if (records.length) {
        rows = records.filter(function (rec) {
          return activeType === "all" || rec.type === activeType;
        }).map(function (rec) {
          return "<tr>" +
            "<td>" + esc(typeName[rec.type] || rec.type || "待接入") + "</td>" +
            "<td>" + valueOrPending(rec.date) + "</td>" +
            "<td>" + valueOrPending(rec.target) + "</td>" +
            '<td class="num-cell">' + valueOrPending(rec.issues) + "</td>" +
            "<td>" + statusTag(rec.status) + "</td>" +
            "</tr>";
        }).join("");
      } else {
        rows = types.filter(function (t) {
          return activeType === "all" || t.key === activeType;
        }).map(function (t) {
          return '<tr class="is-placeholder"><td class="name-cell">' + esc(t.name) + "</td><td>" + pendingText() + "</td><td>" + pendingText() + '</td><td class="num-cell">' + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
        }).join("");
      }
      $("#check-table").innerHTML =
        '<table class="data-table check-table"><thead><tr><th>检查类型</th><th>检查时间</th><th>检查对象<span class="th-sub">地市 / 单位 / 站址</span></th><th>发现问题数</th><th>整改状态</th></tr></thead><tbody>' +
        rows + "</tbody></table>";
    }

    $("#check-type-filter").innerHTML = typeButtons();
    $("#check-type-filter").addEventListener("click", function (e) {
      var btn = e.target.closest(".check-chip");
      if (!btn) return;
      activeType = btn.dataset.type;
      $("#check-type-filter").innerHTML = typeButtons();
      paintRecords();
    });
    paintRecords();

    var rectifyItems = r.items || [];
    $("#check-rectify").innerHTML =
      '<div class="check-rectify-stats">' +
      '<div class="check-stat"><b>' + valueOrPending(r.notStarted) + "</b><span>未整改</span></div>" +
      '<div class="check-stat"><b>' + valueOrPending(r.inProgress) + "</b><span>整改中</span></div>" +
      '<div class="check-stat"><b>' + valueOrPending(r.closed) + "</b><span>已闭环</span></div>" +
      "</div>" +
      '<div class="check-overdue"><span class="status-tag danger">超期</span><b>' + valueOrPending(r.overdue) + "</b></div>" +
      (rectifyItems.length
        ? '<div class="check-rectify-list">' + rectifyItems.map(function (item) {
          return '<div class="check-rectify-row"><span>' + esc(item.problem) + "</span><span>" + valueOrPending(item.deadline) + "</span>" + statusTag(item.status) + "</div>";
        }).join("") + "</div>"
        : emptyState("整改明细待接入"));

    var f = (DB.inspection && DB.inspection.focus) || {};
    function focusBlock(title, list, tagText) {
      var pending = !list || !list.length;
      var body = pending
        ? pendingText()
        : list.map(function (x) { return '<span class="item-chip">' + esc(x) + "</span>"; }).join("");
      return '<div class="check-focus-block">' +
        '<div class="check-focus-head"><span>' + esc(title) + '</span><span class="tag-muted">' + (pending ? "待接入" : (tagText || "重点")) + "</span></div>" +
        '<div class="check-focus-body">' + body + "</div>" +
        "</div>";
    }
    $("#check-focus").innerHTML =
      '<div class="check-focus-grid">' +
      focusBlock("隐患发现偏少区域", f.lowHazardRegions) +
      focusBlock("本月巡检站", f.monthSites) +
      focusBlock("回头看重点", f.reviewItems, "重点") +
      "</div>";

    var points = d.focusItems || [];
    $("#check-points").innerHTML = points.length
      ? '<div class="check-point-grid">' + points.map(function (p) {
        return '<div class="check-point-block"><h3>' + esc(p.name) + '</h3><div class="check-point-body">' +
          (p.items || []).map(function (x) { return '<span class="item-chip">' + esc(x) + "</span>"; }).join("") +
          "</div></div>";
      }).join("") + "</div>"
      : emptyState("检查要点待接入");

    var notes = d.progressNotes || [];
    $("#check-notes").innerHTML = notes.length
      ? '<div class="check-note-list"><h3>截至 11 月进展</h3>' + notes.map(function (x) {
        return '<div class="check-note">' + esc(x) + "</div>";
      }).join("") + "</div>"
      : "";
  }

  /* ---------- 站址台账 ---------- */
  var SITE_INDEX = window.SITE_INDEX || { totalUnique: 0, listTotal: 0, cities: {}, province: null, allChunks: [] };
  var siteChunkCache = {};
  var siteDetailCache = {};
  var siteRecordCache = {};
  var siteChunkPromise = {};
  var siteDetailPromise = {};
  var siteViewState = null;

  function siteCityInfo(code) {
    if (code === "000000") return SITE_INDEX.province || { code: "000000", name: "省本部", count: 0, listTotal: 0, chunks: [] };
    return (SITE_INDEX.cities || {})[code] || null;
  }

  function loadScriptAsset(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("无法加载 " + src)); };
      document.head.appendChild(script);
    });
  }

  function loadSiteListChunk(key) {
    if (siteChunkCache[key]) return Promise.resolve(siteChunkCache[key]);
    if (siteChunkPromise[key]) return siteChunkPromise[key];
    siteChunkPromise[key] = loadScriptAsset("assets/sites/list-" + key + ".js").then(function () {
      var list = (window.__SITE_LIST_CHUNKS || {})[key] || [];
      list.forEach(function (row) { siteRecordCache[row.id] = row; });
      siteChunkCache[key] = list;
      delete siteChunkPromise[key];
      return list;
    }, function (err) {
      delete siteChunkPromise[key];
      throw err;
    });
    return siteChunkPromise[key];
  }

  function loadSiteDetailChunk(key) {
    if (siteDetailCache[key]) return Promise.resolve(siteDetailCache[key]);
    if (siteDetailPromise[key]) return siteDetailPromise[key];
    siteDetailPromise[key] = loadScriptAsset("assets/sites/detail-" + key + ".js").then(function () {
      var map = (window.__SITE_DETAIL_CHUNKS || {})[key] || {};
      siteDetailCache[key] = map;
      delete siteDetailPromise[key];
      return map;
    }, function (err) {
      delete siteDetailPromise[key];
      throw err;
    });
    return siteDetailPromise[key];
  }

  function siteChunkKeyOf(id) {
    var parts = String(id || "").split("-");
    return parts.length >= 2 ? parts[0] + "-" + parts[1] : null;
  }

  function siteNumber(n) {
    return n == null ? pendingText() : Number(n).toLocaleString("zh-CN");
  }

  function ensureSiteRecords(view, count) {
    if (view.records.length >= count || view.nextChunk >= view.keys.length) return Promise.resolve();
    if (view.loadingPromise) return view.loadingPromise.then(function () { return ensureSiteRecords(view, count); });
    var key = view.keys[view.nextChunk++];
    view.loadingPromise = loadSiteListChunk(key).then(function (list) {
      view.loadingPromise = null;
      if (view !== siteViewState) return;
      view.records = view.records.concat(list);
      return ensureSiteRecords(view, count);
    }, function () {
      view.loadingPromise = null;
      if (view === siteViewState) $("#site-search-hint").textContent = "站址数据加载失败，请重试";
    });
    return view.loadingPromise;
  }

  function ensureAllSiteChunks(view) {
    if (view.nextChunk >= view.keys.length) return Promise.resolve();
    return ensureSiteRecords(view, view.records.length + 3000).then(function () {
      return ensureAllSiteChunks(view);
    });
  }

  function siteRowHtml(s) {
    var unit = unitById[s.unit];
    var project = projectByKey[s.project];
    var location = [s.city ? cityName(s.city) : "", s.district || ""].filter(Boolean).join(" / ");
    var unitCell = unit ? '<a href="#/unit/' + unit.id + '">' + esc(unit.shortName) + "</a>" : valueOrPending(s.unit);
    var projectCell = project ? '<a href="#/project/' + project.key + '">' + esc(project.name) + "</a>" : valueOrPending(s.project);
    return "<tr>" +
      "<td>" + valueOrPending(s.code) + "</td>" +
      '<td class="name-cell">' + valueOrPending(s.name) + "</td>" +
      "<td>" + valueOrPending(location) + "</td>" +
      "<td>" + unitCell + "</td>" +
      "<td>" + projectCell + "</td>" +
      '<td><a href="' + siteHref(s.id) + '">查看</a></td>' +
      "</tr>";
  }

  function paintSiteView(view) {
    if (view !== siteViewState) return;
    var total = view.query ? (view.filtered || []).length : view.totalList;
    var pages = Math.max(1, Math.ceil(total / view.pageSize));
    if (view.page > pages) view.page = pages;
    var offset = (view.page - 1) * view.pageSize;
    var list = view.query ? (view.filtered || []).slice(offset, offset + view.pageSize) : view.records.slice(offset, offset + view.pageSize);
    var rows = list.length
      ? list.map(siteRowHtml).join("")
      : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + '</td><td><a href="#/site/pending">查看</a></td></tr>';
    $("#site-table").innerHTML =
      '<table class="data-table site-table"><thead><tr><th>站址编码</th><th>站址名称</th><th>地市 / 区县</th><th>代维单位</th><th>所属项目</th><th>详情</th></tr></thead><tbody>' + rows + "</tbody></table>";
    $("#site-count").textContent = total.toLocaleString("zh-CN") + " 条" +
      (view.totalUnique !== total ? " · " + siteNumber(view.totalUnique) + " 个站址" : "");
    $("#site-pager").innerHTML = total > view.pageSize
      ? '<button type="button" class="site-page-btn" data-step="-1"' + (view.page <= 1 ? " disabled" : "") + ">上一页</button>" +
        '<span class="site-page-info">第 ' + view.page + " / " + pages + ' 页</span>' +
        '<button type="button" class="site-page-btn" data-step="1"' + (view.page >= pages ? " disabled" : "") + ">下一页</button>"
      : "";
    $("#site-pager").onclick = function (e) {
      var btn = e.target.closest(".site-page-btn");
      if (!btn || btn.disabled) return;
      var next = view.page + Number(btn.dataset.step);
      if (next < 1 || next > pages) return;
      view.page = next;
      ensureSiteRecords(view, next * view.pageSize).then(function () { paintSiteView(view); });
    };
  }

  function renderSites(code) {
    var isProv = code === "000000";
    var city = code && !isProv ? cityByCode[code] : null;
    if (code && !city && !isProv) { location.replace("#/sites"); return; }
    var meta = code ? siteCityInfo(code) : null;
    setNav();
    document.title = "站址台账 · 江苏代维管理看板";
    mount("tpl-sites");

    var view = {
      code: code || null,
      city: isProv ? { code: "000000", name: "省本部" } : city,
      page: 1,
      pageSize: 50,
      query: "",
      records: [],
      filtered: null,
      keys: code ? ((meta && meta.chunks) || []) : (SITE_INDEX.allChunks || []),
      nextChunk: 0,
      loadingPromise: null,
      totalUnique: code ? (meta ? meta.count : 0) : SITE_INDEX.totalUnique,
      totalList: code ? (meta ? meta.listTotal : 0) : SITE_INDEX.listTotal
    };
    siteViewState = view;

    $("#site-kpis").innerHTML = [
      ["站址总数", siteNumber(view.totalUnique)],
      ["列表记录", siteNumber(view.totalList)],
      ["覆盖范围", code ? (isProv ? "省本部" : city.name) : "13 市 + 省本部"],
      ["物业关系", pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    var chips = [{ code: "", name: "全部" }].concat(DB.cities).concat([{ code: "000000", name: "省本部" }]);
    $("#site-city-filter").innerHTML = chips.map(function (c) {
      return '<button type="button" class="site-filter-chip' + ((c.code || "") === (code || "") ? " active" : "") + '" data-city="' + c.code + '">' + esc(c.name) + "</button>";
    }).join("");
    $("#site-city-filter").onclick = function (e) {
      var btn = e.target.closest(".site-filter-chip");
      if (!btn) return;
      location.hash = btn.dataset.city ? "#/sites/" + btn.dataset.city : "#/sites";
    };

    var search = $("#site-search");
    var hint = $("#site-search-hint");
    if (!code) {
      search.disabled = true;
      search.placeholder = "请先选择地市后搜索";
      hint.textContent = "全部按地市顺序排列；选地市后可搜索";
    } else {
      search.disabled = false;
      search.placeholder = "搜索当前地市站址编码、名称、单位、项目";
      hint.textContent = "当前地市可搜索";
    }
    var timer = null;
    search.value = "";
    search.oninput = function () {
      if (!view.code) return;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = search.value.trim();
        if (!q) {
          view.query = "";
          view.filtered = null;
          view.page = 1;
          paintSiteView(view);
          hint.textContent = "当前地市可搜索";
          return;
        }
        hint.textContent = "搜索中…";
        ensureAllSiteChunks(view).then(function () {
          if (view !== siteViewState) return;
          var needle = q.toLowerCase();
          view.query = needle;
          view.filtered = view.records.filter(function (s) {
            return [s.code, s.name, s.district, s.unit, s.project].some(function (v) {
              return String(v || "").toLowerCase().indexOf(needle) > -1;
            });
          });
          view.page = 1;
          paintSiteView(view);
          hint.textContent = "找到 " + view.filtered.length.toLocaleString("zh-CN") + " 条";
        }, function () {
          if (view === siteViewState) hint.textContent = "站址数据加载失败，请重试";
        });
      }, 200);
    };

    ensureSiteRecords(view, view.pageSize).then(function () { paintSiteView(view); });
  }

  function siteMissing() {
    $("#site-name").textContent = "站址未找到";
    $("#site-sub").textContent = "该站址记录不存在或数据尚未加载";
    $("#site-status").textContent = "未找到";
    $("#site-status").className = "status-tag danger";
    $("#site-base").innerHTML = emptyState("站址数据待接入");
    $("#site-property").innerHTML = emptyState("物业信息待接入");
    $("#site-facilities").innerHTML = emptyState("配套信息待接入");
    $("#site-lastmile").innerHTML = emptyState("最后一公里信息待接入");
    $("#site-contacts").innerHTML = emptyState("联系人信息待接入");
    $("#site-links").innerHTML = emptyState("关联业务待接入");
  }

  function compactContact(value, suffix) {
    var text = value == null ? "" : String(value).trim();
    if (!text) return value;
    var parts = text.split(/[,，、;；/／]/).map(function (x) { return x.trim(); }).filter(Boolean);
    return parts.length > 1 ? parts[0] + " 等 " + parts.length + (suffix || "人") : text;
  }

  function paintSiteDetail(site, detail) {
    detail = detail || {};
    var unit = unitById[site.unit];
    var project = projectByKey[site.project];
    var property = detail.property || {};
    var facilities = detail.facilities || {};
    var lastMile = detail.lastMile || {};
    var contacts = detail.contacts || {};

    $("#site-name").textContent = site.name || "站址详情";
    $("#site-sub").textContent = [cityName(site.city), site.district, site.code].filter(Boolean).join(" · ");
    $("#site-status").textContent = "已接入";
    $("#site-status").className = "status-tag ok";

    function defRow(label, html) {
      return '<div class="site-def-row"><span>' + esc(label) + "</span><b>" + html + "</b></div>";
    }

    $("#site-base").innerHTML =
      defRow("站址编码", valueOrPending(site.code)) +
      defRow("站址名称", valueOrPending(site.name)) +
      defRow("地市", valueOrPending(site.city ? cityName(site.city) : null)) +
      defRow("区县", valueOrPending(site.district)) +
      defRow("站址地址", valueOrPending(detail.address)) +
      defRow("代维单位", unit ? '<a href="#/unit/' + unit.id + '">' + esc(unit.shortName) + "</a>" : valueOrPending(site.unit)) +
      defRow("所属项目", project ? '<a href="#/project/' + project.key + '">' + esc(project.name) + "</a>" : valueOrPending(site.project));

    $("#site-property").innerHTML =
      defRow("上站口径", valueOrPending(property.accessBasis)) +
      defRow("上站名义", valueOrPending(property.accessName)) +
      defRow("夜间上站", valueOrPending(property.nightAccess)) +
      defRow("钥匙管理", valueOrPending(property.keyManagement));

    $("#site-facilities").innerHTML =
      defRow("电力", valueOrPending(facilities.power)) +
      defRow("蓄电池", valueOrPending(facilities.battery)) +
      defRow("空调", valueOrPending(facilities.ac)) +
      defRow("开关电源", valueOrPending(facilities.switchPower)) +
      defRow("机房", valueOrPending(facilities.room)) +
      defRow("铁塔", valueOrPending(facilities.tower));

    $("#site-lastmile").innerHTML =
      defRow("上站方式", valueOrPending(lastMile.accessMethod)) +
      defRow("电表位置", valueOrPending(lastMile.meterLocation)) +
      defRow("电缆路由图", valueOrPending(lastMile.cableRoute));

    $("#site-contacts").innerHTML =
      defRow("区域经理", valueOrPending(compactContact(contacts.managerName, "人"))) +
      defRow("区域经理电话", valueOrPending(compactContact(contacts.managerPhone, "个"))) +
      defRow("机房维护人员", valueOrPending(compactContact(contacts.roomName, "人"))) +
      defRow("机房维护电话", valueOrPending(compactContact(contacts.roomPhone, "个"))) +
      defRow("铁塔维护人员", valueOrPending(compactContact(contacts.towerName, "人"))) +
      defRow("铁塔维护电话", valueOrPending(compactContact(contacts.towerPhone, "个"))) +
      defRow("物业联系人", valueOrPending(compactContact(contacts.propertyName, "人"))) +
      defRow("物业联系电话", valueOrPending(compactContact(contacts.propertyPhone, "个")));

    $("#site-links").innerHTML =
      '<a href="#/inspection"><b>巡检与隐患</b><span>查看巡检规则与隐患台账</span></a>' +
      '<a href="#/outage"><b>退服管理</b><span>查看退服与发电保障</span></a>' +
      '<a href="#/handover"><b>交维管理</b><span>查看交维验收与问题闭环</span></a>';
  }

  function renderSite(id) {
    setNav();
    document.title = "站址详情 · 江苏代维管理看板";
    mount("tpl-site");
    $("#site-name").textContent = "站址详情加载中";
    $("#site-sub").textContent = "正在加载站址数据…";
    $("#site-status").textContent = "加载中";
    $("#site-status").className = "status-tag warn";

    var cached = siteRecordCache[id];
    var chunkKey = siteChunkKeyOf(id);
    var recordPromise = cached
      ? Promise.resolve(cached)
      : (chunkKey ? loadSiteListChunk(chunkKey).then(function () { return siteRecordCache[id]; }) : Promise.reject(new Error("无效站址")));

    recordPromise.then(function (site) {
      if (!site) { siteMissing(); return; }
      siteRecordCache[id] = site;
      var detailKey = chunkKey || siteChunkKeyOf(site.id);
      return loadSiteDetailChunk(detailKey).then(function (map) {
        paintSiteDetail(site, map[site.code] || null);
      });
    }).catch(function () {
      siteMissing();
    });
  }

  /* ---------- 专项 ---------- */
  function renderSpecial() {
    setNav();
    document.title = "专项工作 · 江苏代维管理看板";
    mount("tpl-special");

    var d = DB.special || {};
    var items = d.items || [];
    var done = items.filter(function (x) { return x.completionRate != null; });
    var avg = done.length ? done.reduce(function (sum, x) { return sum + x.completionRate; }, 0) / done.length : null;
    var costs = items.filter(function (x) { return x.contractCost != null; });
    var totalCost = costs.reduce(function (sum, x) { return sum + x.contractCost; }, 0);

    $("#special-kpis").innerHTML = [
      ["专项", String(items.length)],
      ["完成率", avg == null ? pendingText() : Math.round(avg * 100) + "%"],
      ["合同费用", costs.length ? fmtMoney(totalCost) + " 万元" : pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");
    $("#special-count").textContent = items.length + " 项";

    function progressCell(v) {
      if (v == null) return pendingText();
      var n = Math.round(v * 100);
      return '<div class="special-progress"><div class="progress"><i style="width:' + n + '%"></i></div><span>' + n + "%</span></div>";
    }
    function costCell(item) {
      if (item.contractCost == null) return pendingText();
      var txt = fmtMoney(item.contractCost) + " 万元";
      return item.contractId ? '<a href="#/contracts/' + esc(item.contractId) + '">' + txt + "</a>" : txt;
    }

    $("#special-table").innerHTML = items.length
      ? '<table class="data-table special-table"><thead><tr><th>专项</th><th>计划</th><th>进度</th><th>完成率</th><th>责任单位</th><th>合同费用</th></tr></thead><tbody>' +
        items.map(function (item) {
          return "<tr>" +
            '<td class="name-cell">' + esc(item.name) + "</td>" +
            "<td>" + valueOrPending(item.plan) + "</td>" +
            "<td>" + progressCell(item.progress) + "</td>" +
            "<td>" + rateBlock(item.completionRate) + "</td>" +
            "<td>" + valueOrPending(item.owner) + "</td>" +
            "<td>" + costCell(item) + "</td>" +
            "</tr>";
        }).join("") + "</tbody></table>"
      : emptyState("专项数据待接入");
  }

  /* ---------- 应急 ---------- */
  function renderEmergency() {
    setNav();
    document.title = "应急调度 · 江苏代维管理看板";
    mount("tpl-emergency");

    var e = (DB.outage && DB.outage.emergency) || {};
    function metric(v, unit) {
      return v == null ? pendingText() : esc(v) + (unit ? " " + unit : "");
    }

    $("#emergency-kpis").innerHTML = [
      ["发电次数", metric(e.generations, "次")],
      ["长时间发电", metric(e.longGenerations, "次")],
      ["上站时长", metric(e.responseMinutes, "分钟")]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    $("#emergency-resources").innerHTML = [
      ["人员", e.people, "人"],
      ["车辆", e.vehicles, "辆"],
      ["油机", e.generators, "台"]
    ].map(function (k) {
      return '<div class="resource-stat"><b>' + metric(k[1], k[2]) + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    var d = DB.emergency || {};
    var drills = d.drills || [];
    var types = d.drillTypes || [];
    var rows;
    if (drills.length) {
      rows = drills.map(function (rec) {
        return "<tr>" +
          "<td>" + valueOrPending(rec.type) + "</td>" +
          "<td>" + valueOrPending(rec.date) + "</td>" +
          "<td>" + valueOrPending(rec.place) + "</td>" +
          "<td>" + valueOrPending(rec.units) + "</td>" +
          "<td>" + statusTag(rec.status) + "</td>" +
          "</tr>";
      }).join("");
    } else {
      rows = types.map(function (t) {
        return '<tr class="is-placeholder"><td class="name-cell">' + esc(t.name) + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
      }).join("");
    }
    $("#emergency-drills").innerHTML = rows
      ? '<table class="data-table emergency-table"><thead><tr><th>类型</th><th>时间</th><th>地点</th><th>参与单位</th><th>状态</th></tr></thead><tbody>' + rows + "</tbody></table>"
      : emptyState("演练记录待接入");
  }

  /* ---------- 交维 ---------- */
  function renderHandover() {
    setNav();
    document.title = "交维管理 · 江苏代维管理看板";
    mount("tpl-handover");

    var d = DB.handover || {};
    var s = d.summary || {};
    $("#handover-kpis").innerHTML = [
      ["交维站址", valueOrPending(s.sites)],
      ["待整改", valueOrPending(s.openIssues)],
      ["不能带病入网", valueOrPending(s.blocked)],
      ["例外记录", valueOrPending(s.exceptions)]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    var records = d.records || [];
    var rows = records.length
      ? records.map(function (rec) {
        return "<tr>" +
          "<td>" + siteLink(rec.siteId, rec.site) + "</td>" +
          "<td>" + valueOrPending(rec.city) + "</td>" +
          "<td>" + valueOrPending(rec.date) + "</td>" +
          "<td>" + valueOrPending(rec.issue) + "</td>" +
          "<td>" + valueOrPending(rec.deadline) + "</td>" +
          "<td>" + statusTag(rec.status) + "</td>" +
          "</tr>";
      }).join("")
      : '<tr class="is-placeholder"><td><a href="#/site/pending">待接入</a></td><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
    $("#handover-table").innerHTML =
      '<table class="data-table handover-table"><thead><tr><th>站址</th><th>地市</th><th>交维时间</th><th>现场问题</th><th>整改期限</th><th>状态</th></tr></thead><tbody>' + rows + "</tbody></table>";

    var exceptions = d.exceptions || [];
    $("#handover-exception-count").textContent = exceptions.length ? exceptions.length + " 条" : "待接入";
    $("#handover-exceptions").innerHTML = exceptions.length
      ? '<div class="handover-list">' + exceptions.map(function (x) {
        return '<div class="handover-row"><div><strong>' + valueOrPending(x.type) + "</strong><span>" + valueOrPending(x.site) + "</span></div>" + statusTag(x.status) + "</div>";
      }).join("") + "</div>"
      : emptyState("例外记录待接入");

    var feedback = d.feedback || [];
    $("#handover-feedback").innerHTML = feedback.length
      ? '<div class="handover-list">' + feedback.map(function (x) {
        return '<div class="handover-row"><div><strong>' + valueOrPending(x.unit) + "</strong><span>" + valueOrPending(x.problem) + "</span></div>" + statusTag(x.status) + "</div>";
      }).join("") + "</div>"
      : emptyState("被动验收反馈待接入");

    var progressNotes = d.progressNotes || [];
    $("#handover-progress").innerHTML = progressNotes.length
      ? '<div class="handover-progress-list">' + progressNotes.map(function (x) {
        return '<div class="handover-progress-note">' + esc(x) + "</div>";
      }).join("") + "</div>"
      : emptyState("交维进展待接入");
  }

  /* ---------- 资源能力 ---------- */
  function renderResources(tab) {
    setNav();
    document.title = "资源能力 · 江苏代维管理看板";
    mount("tpl-resources");

    var staff = DB.staff || [];
    var equipmentTotal = ((DB.resources && DB.resources.equipment) || []).reduce(function (sum, x) {
      return sum + ((x.key === "generator" || x.key === "vehicle") && x.count != null ? x.count : 0);
    }, 0);
    var certIssues = staff.filter(function (s) {
      var st = certState(s);
      return st === "expired" || st === "soon";
    }).length;
    $("#resource-kpis").innerHTML = [
      ["代维单位", String(DB.units.length)],
      ["在册人员", String(staff.length)],
      ["证件临期 / 过期", String(certIssues)],
      ["油机 / 车辆", equipmentTotal ? equipmentTotal.toLocaleString("zh-CN") + " 台/辆" : pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function unitCityCount(u) {
      var seen = {};
      Object.keys(u.cities || {}).forEach(function (t) {
        (u.cities[t] || []).forEach(function (c) { seen[c] = 1; });
      });
      return Object.keys(seen).length;
    }

    if (tab === "equipment") {
      var equipment = (DB.resources && DB.resources.equipment) || [];
      var equipmentCards = equipment.map(function (x) {
        var value = x.count == null ? pendingText() : esc(x.count) + (x.unit ? " " + x.unit : "");
        return '<div class="resource-card"><b>' + esc(x.name) + "</b><span>" + value + "</span>" +
          (x.basis ? "<small>" + esc(x.basis) + "</small>" : "") +
          (x.key === "warehouse" ? "<small>距离 " + valueOrPending(x.distance) + " · 到达 " + valueOrPending(x.arrival) + "</small>" : "") +
          "</div>";
      }).join("");
      var unitEquipment = DB.units.map(function (u) {
        var data = (window.UNIT_OA && window.UNIT_OA[u.id]) || { generators: [], vehicles: [] };
        return { unit: u, generators: data.generators.length, vehicles: data.vehicles.length };
      });
      var unitEquipmentRows = unitEquipment.map(function (item, index) {
        return "<tr>" +
          '<td class="num-cell">' + (index + 1) + "</td>" +
          '<td class="name-cell"><a href="#/unit/' + item.unit.id + '">' + esc(item.unit.name) + "</a></td>" +
          '<td class="num-cell">' + item.generators.toLocaleString("zh-CN") + "</td>" +
          '<td class="num-cell">' + item.vehicles.toLocaleString("zh-CN") + "</td>" +
          "</tr>";
      }).join("");
      var generatorTotal = unitEquipment.reduce(function (sum, item) { return sum + item.generators; }, 0);
      var vehicleTotal = unitEquipment.reduce(function (sum, item) { return sum + item.vehicles; }, 0);
      $("#resource-panel").innerHTML = '<div class="resource-stack">' +
        '<div class="resource-grid">' + equipmentCards + "</div>" +
        '<div class="card equipment-unit-card"><div class="card-head"><div><h2>各单位油机与车辆数量</h2><p class="sub">按单位排列 · 点击公司名称查看逐台、逐辆明细</p></div><span class="tag-muted">' + DB.units.length + ' 家</span></div>' +
        '<div class="table-scroll equipment-unit-scroll"><table class="data-table equipment-unit-table"><thead><tr><th class="num-cell">序号</th><th>代维公司</th><th class="num-cell">油机（台）</th><th class="num-cell">车辆（辆）</th></tr></thead><tbody>' +
        unitEquipmentRows + '</tbody><tfoot><tr class="total-row"><td colspan="2">全省合计</td><td class="num-cell">' + generatorTotal.toLocaleString("zh-CN") + '</td><td class="num-cell">' + vehicleTotal.toLocaleString("zh-CN") + "</td></tr></tfoot></table></div></div>" +
        "</div>";
      return;
    }

    if (tab === "certs") {
      var certRows = DB.units.map(function (u) {
        var list = staffByUnit[u.id] || [];
        var valid = 0, soon = 0, expired = 0, none = 0;
        list.forEach(function (s) {
          var st = certState(s);
          if (st === "valid") valid++;
          else if (st === "soon") soon++;
          else if (st === "expired") expired++;
          else none++;
        });
        return "<tr>" +
          '<td class="name-cell"><a href="#/unit/' + u.id + '">' + esc(u.shortName) + "</a></td>" +
          '<td class="num-cell">' + list.length + "</td>" +
          '<td class="num-cell">' + valid + "</td>" +
          '<td class="num-cell">' + soon + "</td>" +
          '<td class="num-cell">' + expired + "</td>" +
          '<td class="num-cell">' + none + "</td>" +
          "</tr>";
      }).join("");

      var certTypes = {};
      staff.forEach(function (s) {
        var name = s.cert && s.cert !== "无" ? s.cert : "无证";
        var row = certTypes[name] || (certTypes[name] = { total: 0, valid: 0, soon: 0, expired: 0, none: 0 });
        row.total++;
        var st = certState(s);
        if (st === "valid") row.valid++;
        else if (st === "soon") row.soon++;
        else if (st === "expired") row.expired++;
        else row.none++;
      });
      var typeRows = Object.keys(certTypes).map(function (name) {
        var x = certTypes[name];
        return "<tr>" +
          '<td class="name-cell">' + esc(name) + "</td>" +
          '<td class="num-cell">' + x.total + "</td>" +
          '<td class="num-cell">' + x.valid + "</td>" +
          '<td class="num-cell">' + x.soon + "</td>" +
          '<td class="num-cell">' + x.expired + "</td>" +
          '<td class="num-cell">' + x.none + "</td>" +
          "</tr>";
      }).join("");

      $("#resource-panel").innerHTML = '<div class="resource-stack">' +
        '<div class="card"><div class="card-head"><div><h2>按单位证件台账</h2><p class="sub">人员 · 有效 · 临期 · 过期 · 无证</p></div><span class="tag-muted">' + DB.units.length + ' 家</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>单位</th><th>人员</th><th>有效</th><th>临期</th><th>过期</th><th>无证</th></tr></thead><tbody>' + certRows + "</tbody></table></div></div>" +
        '<div class="card"><div class="card-head"><div><h2>按证件类型</h2><p class="sub">数量 · 到期分布</p></div><span class="tag-muted">' + Object.keys(certTypes).length + ' 类</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>证件类型</th><th>人数</th><th>有效</th><th>临期</th><th>过期</th><th>无证</th></tr></thead><tbody>' + typeRows + "</tbody></table></div></div>" +
        "</div>";
      return;
    }

    if (tab === "contacts") {
      var rc = (DB.resources && DB.resources.contacts) || {};
      var province = rc.province || [];
      var cityContacts = rc.city && rc.city.length ? rc.city : DB.cities.map(function (c) {
        return { org: c.name + "公司", name: null, phone: null };
      });
      var govRows = province.concat(cityContacts).map(function (x) {
        return "<tr>" +
          '<td class="name-cell">' + esc(x.org) + "</td>" +
          "<td>" + valueOrPending(x.name) + "</td>" +
          "<td>" + valueOrPending(x.phone) + "</td>" +
          "</tr>";
      }).join("");

      var contactRows = DB.units.map(function (u) {
        return "<tr>" +
          '<td class="name-cell"><a href="#/unit/' + u.id + '">' + esc(u.shortName) + "</a></td>" +
          "<td>" + valueOrPending(u.owner) + "</td>" +
          "<td>" + valueOrPending(u.phone) + "</td>" +
          "<td>" + valueOrPending(u.email) + "</td>" +
          "</tr>";
      }).join("");
      $("#resource-panel").innerHTML = '<div class="resource-stack">' +
        '<div class="card"><div class="card-head"><div><h2>省 / 地市公司联系人</h2><p class="sub">机构 · 联系人 · 电话</p></div><span class="tag-muted">' + (province.length + cityContacts.length) + ' 条</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>机构</th><th>联系人</th><th>电话</th></tr></thead><tbody>' + govRows + "</tbody></table></div></div>" +
        '<div class="card"><div class="card-head"><div><h2>代维单位通讯录</h2><p class="sub">单位负责人 · 电话 · 邮箱</p></div><span class="tag-muted">' + DB.units.length + ' 家</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>单位</th><th>负责人</th><th>电话</th><th>邮箱</th></tr></thead><tbody>' + contactRows + "</tbody></table></div></div>" +
        "</div>";
      return;
    }

    var org = (DB.resources && DB.resources.org) || {};
    var towerRows = (org.towerSide || []).map(function (x) {
      return "<tr>" +
        '<td class="name-cell">' + esc(x.role) + "</td>" +
        "<td>" + valueOrPending(x.scope) + "</td>" +
        "<td>" + valueOrPending(x.owner) + "</td>" +
        "</tr>";
    }).join("");
    var partnerRows = (org.partnerSide || []).map(function (x) {
      return "<tr>" +
        '<td class="name-cell">' + esc(x.role) + "</td>" +
        "<td>" + valueOrPending(x.scope) + "</td>" +
        '<td class="num-cell">' + valueOrPending(x.headcount) + "</td>" +
        "<td>" + valueOrPending(x.outsourced) + "</td>" +
        "</tr>";
    }).join("");

    var orgRows = DB.units.map(function (u) {
      var list = staffByUnit[u.id] || [];
      var tags = (u.types || []).map(function (t) { return typeTag(t); }).join(" ");
      return "<tr>" +
        '<td class="name-cell"><a href="#/unit/' + u.id + '">' + esc(u.shortName) + "</a></td>" +
        "<td>" + tags + "</td>" +
        '<td class="num-cell">' + unitCityCount(u) + "</td>" +
        "<td>" + valueOrPending(u.owner) + "</td>" +
        '<td class="num-cell">' + list.length + "</td>" +
        "<td>" + rateBlock(onJobRate(list)) + "</td>" +
        "</tr>";
    }).join("");

    var certReq = (DB.resources && DB.resources.certRequirements) || [];
    var certProgress = (DB.resources && DB.resources.certProgress) || [];
    var regions = (DB.resources && DB.resources.regionAssignments) || [];

    function regionCell(unit, pm, phone) {
      if (!unit) return pendingText();
      return '<span class="region-unit">' + esc(unit) + "</span><small>" + valueOrPending(pm) + (phone ? " · " + esc(phone) : "") + "</small>";
    }
    function regionSub(x) {
      if (!x.subcontract) return pendingText();
      var tag = x.subcontract === "是" ? '<span class="status-tag warn">是</span>' : '<span class="status-tag ok">否</span>';
      return tag + (x.subPm ? "<small>" + esc(x.subPm) + (x.subPhone ? " · " + esc(x.subPhone) : "") + "</small>" : "");
    }
    var regionRows = regions.map(function (x) {
      var towerExtra = x.towerSubcontract
        ? "<small>分包：" + esc(x.towerSubcontract) + (x.towerSubPm ? " · " + esc(x.towerSubPm) : "") + "</small>"
        : "";
      return "<tr>" +
        '<td class="name-cell">' + esc(x.city) + " / " + esc(x.district) + "</td>" +
        "<td>" + regionCell(x.integrated, x.integratedPm, x.integratedPhone) + "</td>" +
        "<td>" + regionSub(x) + "</td>" +
        "<td>" + regionCell(x.tower, x.towerPm, x.towerPhone) + towerExtra + "</td>" +
        "</tr>";
    }).join("");

    var certCard = '<div class="card"><div class="card-head"><div><h2>持证要求</h2><p class="sub">技能认证 · 特种作业 · 安全管理人员</p></div><span class="tag-muted">来源：评价细则 / 工作进展</span></div>' +
      (certReq.length
        ? '<div class="cert-req-grid">' + certReq.map(function (x) {
          return '<div class="cert-req"><span>' + esc(x.name) + "</span><b>" + esc(x.target) + "</b></div>";
        }).join("") + "</div>"
        : emptyState("持证要求待接入")) +
      (certProgress.length
        ? '<div class="cert-progress"><h3>截至 11 月进展</h3>' + certProgress.map(function (x) {
          return '<div class="cert-progress-item"><span>' + esc(x.name) + "</span><b>" + esc(x.value) + "</b></div>";
        }).join("") + "</div>"
        : "") +
      "</div>";

    var regionCard = '<div class="card"><div class="card-head"><div><h2>区县代维与分包配置</h2><p class="sub">综合代维 · 项目经理 · 是否分包 · 铁塔代维</p></div><span class="tag-muted">' + regions.length + " 个区县 · 分区域</span></div>" +
      (regions.length
        ? '<div class="table-scroll"><table class="data-table region-table"><thead><tr><th>地市 / 区县</th><th>综合代维 / 项目经理</th><th>综合分包</th><th>铁塔代维 / 项目经理</th></tr></thead><tbody>' + regionRows + "</tbody></table></div>"
        : emptyState("区县配置待接入")) +
      "</div>";

    $("#resource-panel").innerHTML = '<div class="resource-stack">' +
      '<div class="card"><div class="card-head"><div><h2>铁塔侧管理</h2><p class="sub">省公司 · 地市管理员 · 区域建维经理</p></div><span class="tag-muted">待接入</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>角色</th><th>范围</th><th>负责人</th></tr></thead><tbody>' + towerRows + "</tbody></table></div></div>" +
      '<div class="card"><div class="card-head"><div><h2>代维侧组织</h2><p class="sub">省办 · 地市项目经理 · 维护队伍</p></div><span class="tag-muted">待接入</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>角色</th><th>范围</th><th>人数</th><th>是否分包</th></tr></thead><tbody>' + partnerRows + "</tbody></table></div></div>" +
      '<div class="card"><div class="card-head"><div><h2>代维单位一览</h2><p class="sub">单位 · 覆盖地市 · 负责人 · 人员 · 在岗率</p></div><span class="tag-muted">' + DB.units.length + " 家</span></div><div class=\"table-scroll\"><table class=\"data-table resource-table\"><thead><tr><th>单位</th><th>类型</th><th>覆盖地市</th><th>负责人</th><th>人员</th><th>在岗率</th></tr></thead><tbody>" + orgRows + "</tbody></table></div></div>" +
      certCard +
      regionCard +
      "</div>";
  }

  /* ---------- 工单质检 ---------- */
  function renderQuality() {
    setNav();
    document.title = "工单质检 · 江苏代维管理看板";
    mount("tpl-quality");

    var d = DB.quality || {};
    var metrics = d.metrics || [];
    $("#quality-metrics").innerHTML = metrics.map(function (m) {
      return '<div class="quality-card"><div class="quality-head"><b>' + esc(m.name) + '</b><span class="tag-muted">待接入</span></div>' +
        '<div class="quality-value">当前值 ' + pendingText() + "</div>" +
        '<div class="quality-meta">来源：' + esc(m.source) + "</div></div>";
    }).join("");

    var records = d.records || [];
    var rows = records.length ? records.map(function (r) {
      return "<tr><td>" + valueOrPending(r.type) + "</td><td>" + valueOrPending(r.total) + "</td><td>" + valueOrPending(r.passed) + "</td><td>" + valueOrPending(r.rate) + "</td><td>" + valueOrPending(r.source) + "</td></tr>";
    }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
    $("#quality-table").innerHTML = '<table class="data-table"><thead><tr><th>类型</th><th>工单数</th><th>合格</th><th>及时率</th><th>数据来源</th></tr></thead><tbody>' + rows + "</tbody></table>";
  }

  /* ---------- 12分记分 ---------- */
  function renderScore12() {
    setNav();
    document.title = "12分记分 · 江苏代维管理看板";
    mount("tpl-score12");

    var d = DB.score12 || {};
    var s = d.summary || {};
    $("#score-kpis").innerHTML = [
      ["记分单位", valueOrPending(s.units)],
      ["累计记分", s.deducted == null ? pendingText() : esc(s.deducted) + " 分"],
      ["累计扣罚", s.amount == null ? pendingText() : "¥" + Number(s.amount).toLocaleString("zh-CN")],
      ["预警单位", valueOrPending(s.warnings)]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");
    $("#score-status").textContent = s.period || "待接入";

    var records = d.records || [];
    var rows = records.length ? records.map(function (r) {
      return "<tr><td>" + valueOrPending(r.unit) + "</td><td>" + valueOrPending(r.item) + "</td><td>" + valueOrPending(r.score) + "</td><td>" + valueOrPending(r.date) + "</td><td>" + statusTag(r.status) + "</td></tr>";
    }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
    $("#score-table").innerHTML = '<table class="data-table"><thead><tr><th>单位</th><th>记分事项</th><th>分值</th><th>时间</th><th>状态</th></tr></thead><tbody>' + rows + "</tbody></table>";
    $("#score-note").innerHTML = s.period
      ? '<span class="tag-muted">来源：JYC待办.xlsx · 工作进展（11月）</span> 累计记分与扣罚为截至 2026 年 11 月的真实进展，明细台账待接入。'
      : "";
  }

  /* ---------- 证件与车辆预警 ---------- */
  function renderAlerts() {
    setNav();
    document.title = "证件与车辆预警 · 江苏代维管理看板";
    mount("tpl-alerts");

    var d = DB.alerts || {};
    var c = d.credentials || {};
    var v = d.vehicles || {};
    $("#alert-kpis").innerHTML = [
      ["证件临期", valueOrPending(c.expiring)],
      ["证件过期", valueOrPending(c.expired)],
      ["车辆年检", valueOrPending(v.inspection)],
      ["车辆保险", valueOrPending(v.insurance)]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function alertList(records, emptyText) {
      if (!records || !records.length) return emptyState(emptyText);
      return '<div class="alert-list">' + records.map(function (x) {
        return '<div class="alert-row"><div><strong>' + valueOrPending(x.object || x.plate) + "</strong><span>" + valueOrPending(x.type) + (x.due ? " · " + esc(x.due) : "") + "</span></div>" + statusTag(x.status, x.status === "临期" ? "warn" : null) + "</div>";
      }).join("") + "</div>";
    }
    $("#credential-alerts").innerHTML = alertList(c.records, "证件预警待接入");
    $("#vehicle-alerts").innerHTML = alertList(v.records, "车辆预警待接入");
  }

  /* ---------- 费用与报账 ---------- */
  function renderCosts() {
    setNav();
    document.title = "费用与报账 · 江苏代维管理看板";
    mount("tpl-costs");

    var d = DB.costs || {};
    var usageBy = {}, renewalBy = {};
    (d.shareUsage || []).forEach(function (x) { usageBy[x.contractId] = x; });
    (d.renewals || []).forEach(function (x) { renewalBy[x.contractId] = x; });
    var totalAmount = DB.contracts.reduce(function (sum, c) { return sum + (c.amount || 0); }, 0);
    $("#cost-kpis").innerHTML = [
      ["合同总额", fmtMoney(totalAmount) + " 万元"],
      ["已用", pendingText()],
      ["报账进度", pendingText()],
      ["月度均分", pendingText()]
    ].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function pctCell(v) {
      if (v == null) return pendingText();
      var n = Math.round(v * 100);
      return '<div class="special-progress"><div class="progress"><i style="width:' + n + '%"></i></div><span>' + n + "%</span></div>";
    }

    var rows = DB.contracts.map(function (c) {
      var usage = usageBy[c.id] || {};
      var renewal = renewalBy[c.id] || {};
      var unit = unitById[c.unit];
      return "<tr>" +
        '<td class="name-cell"><a href="#/contracts/' + esc(c.section) + '">' + esc(c.no) + "</a></td>" +
        "<td>" + (unit ? '<a href="#/unit/' + unit.id + '">' + esc(unit.shortName) + "</a>" : pendingText()) + "</td>" +
        '<td class="num-cell">' + valueOrPending(c.amount) + " 万元</td>" +
        '<td class="num-cell">' + valueOrPending(usage.used) + "</td>" +
        "<td>" + pctCell(usage.usage) + "</td>" +
        "<td>" + valueOrPending(c.end) + "</td>" +
        "<td>" + valueOrPending(renewal.status) + "</td>" +
        "</tr>";
    }).join("");
    $("#cost-contract-count").textContent = DB.contracts.length + " 份";
    $("#cost-contracts").innerHTML = '<table class="data-table cost-table"><thead><tr><th>合同</th><th>单位</th><th>合同额</th><th>已用</th><th>使用率</th><th>到期</th><th>续签</th></tr></thead><tbody>' + rows + "</tbody></table>";

    var cats = d.categories || [];
    $("#cost-categories").innerHTML = '<div class="cost-categories">' + cats.map(function (x) {
      return '<div class="cost-category"><b>' + esc(x.name) + "</b><span>" + (x.amount == null ? pendingText() : fmtMoney(x.amount) + " 万元") + "</span>" +
        (x.note ? "<small>" + esc(x.note) + "</small>" : "") + "</div>";
    }).join("") + "</div>";

    var mods = d.modifications || [];
    var modRows = mods.length ? mods.map(function (x) {
      return "<tr><td>" + valueOrPending(x.name) + "</td><td>" + valueOrPending(x.arrival) + "</td><td>" + valueOrPending(x.quality) + "</td><td>" + statusTag(x.status) + "</td></tr>";
    }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
    $("#cost-modifications").innerHTML = '<table class="data-table"><thead><tr><th>项目</th><th>到货时间</th><th>工程质量</th><th>状态</th></tr></thead><tbody>' + modRows + "</tbody></table>";

    var reimb = d.reimbursements || [];
    var reimbRows = reimb.length ? reimb.map(function (x) {
      return "<tr><td>" + valueOrPending(x.unit) + "</td><td>" + pctCell(x.progress) + "</td><td>" + valueOrPending(x.score) + "</td><td>" + statusTag(x.status) + "</td></tr>";
    }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
    $("#cost-reimbursements").innerHTML = '<table class="data-table"><thead><tr><th>单位</th><th>报账进度</th><th>月度得分</th><th>状态</th></tr></thead><tbody>' + reimbRows + "</tbody></table>";
  }

  /* ---------- 总部考核 ---------- */
  function renderHq() {
    setNav();
    document.title = "总部考核 · 江苏代维管理看板";
    mount("tpl-hq");

    var d = DB.hqAssessment || {};
    $("#hq-total").innerHTML = (d.total || []).map(function (t) {
      return '<div class="hq-total-item' + (t.adjust ? " adjust" : "") + '"><b>' + (t.adjust ? "±" + t.score : t.score) + "</b><span>" + esc(t.name) + "</span></div>";
    }).join("");

    $("#hq-indicators").innerHTML = (d.indicators || []).map(function (x) {
      var link = x.link ? '<a class="hq-link" href="' + x.link.href + '">' + esc(x.link.label) + " →</a>" : "";
      var gap = x.gap ? '<span class="hq-gap">缺口：' + esc(x.gap) + "</span>" : "";
      return '<div class="hq-card">' +
        '<div class="hq-card-head"><span class="hq-no">' + ("0" + x.no).slice(-2) + "</span><b>" + esc(x.name) + '</b><span class="hq-max">' + x.maxScore + " 分</span></div>" +
        '<div class="hq-metrics">' +
        '<div><span>当前值</span><b>' + pendingText() + "</b></div>" +
        '<div><span>目标值</span><b>' + esc(x.target) + "</b></div>" +
        '<div><span>得分</span><b>' + pendingText() + " / " + x.maxScore + "</b></div>" +
        "</div>" +
        '<div class="hq-meta"><span>来源：' + esc(x.source) + "</span><span>周期：" + esc(x.cycle) + "</span></div>" +
        '<div class="hq-foot">' + link + gap + "</div>" +
        '<details class="hq-def"><summary>定义 / 扣分口径</summary><p>' + esc(x.definition) + '</p><p class="hq-rule">' + esc(x.rule) + "</p></details>" +
        "</div>";
    }).join("");

    var adj = d.adjustments || [];
    $("#hq-adjustments").innerHTML = adj.length
      ? '<table class="data-table hq-adjust-table"><thead><tr><th>序号</th><th>类别</th><th>规则</th></tr></thead><tbody>' +
        adj.map(function (x) {
          return "<tr><td>" + x.no + '</td><td class="name-cell">' + esc(x.title) + "</td><td>" + esc(x.text) + "</td></tr>";
        }).join("") + "</tbody></table>"
      : emptyState("加扣分台账待接入");
  }

  /* ---------- 知识库与例会 ---------- */
  function renderKnowledge(tab) {
    setNav();
    document.title = "知识库与例会 · 江苏代维管理看板";
    mount("tpl-knowledge");

    if (tab === "meetings") {
      var m = DB.meetings || {};
      var monthly = m.monthly || [];
      var partner = m.partner || {};
      var exchangeUnits = partner.exchangeUnits || [];
      var monthlyRows = DB.cities.map(function (c) {
        var rec = monthly.filter(function (x) { return x.city === c.code; })[0] || {};
        return "<tr>" +
          '<td class="name-cell">' + esc(c.name) + "</td>" +
          "<td>" + valueOrPending(rec.month) + "</td>" +
          "<td>" + valueOrPending(rec.ai) + "</td>" +
          "<td>" + valueOrPending(rec.focus) + "</td>" +
          "<td>" + statusTag(rec.status) + "</td>" +
          "</tr>";
      }).join("");

      var safety = m.safety || {};
      var activities = safety.activities || [];
      var activityRows = activities.map(function (x) {
        return "<tr><td>" + valueOrPending(x.date) + "</td><td>" + valueOrPending(x.title) + "</td><td>" + valueOrPending(x.focus) + "</td><td>" + statusTag(x.status) + "</td></tr>";
      }).join("");
      var safetyHtml = safety.count == null && !activities.length ? "" :
        '<div class="card meeting-safety-card"><div class="card-head"><div><h2>安全生产例会</h2><p class="sub">省公司 · 地市 · 代维单位</p></div><span class="tag-muted">' + esc(safety.period || "待接入") + "</span></div>" +
        '<div class="meeting-safety-stats">' +
        '<div class="meeting-safety-stat"><b>' + valueOrPending(safety.count) + "</b><span>月度安全例会</span></div>" +
        '<div class="meeting-safety-stat"><b>' + valueOrPending(safety.attendees) + "</b><span>参会约人次</span></div>" +
        '<div class="meeting-safety-stat"><b>' + activities.length + "</b><span>已列专项活动</span></div>" +
        "</div>" +
        (safety.format ? '<div class="meeting-safety-format">' + esc(safety.format) + "</div>" : "") +
        '<div class="meeting-safety-grid">' +
        '<div><h3>月度例会主要内容</h3><div class="meeting-safety-chips">' + (safety.contents || []).map(function (x) {
          return '<span class="item-chip">' + esc(x) + "</span>";
        }).join("") + "</div></div>" +
        '<div><h3>安全活动</h3>' + (activityRows
          ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>时间</th><th>活动</th><th>重点</th><th>状态</th></tr></thead><tbody>' + activityRows + "</tbody></table></div>"
          : pendingText()) + "</div>" +
        "</div></div>";

      function exchangeLabel(i) {
        return exchangeUnits[i] ? esc(exchangeUnits[i]) : "交流单位 " + (i + 1) + " · 待接入";
      }
      function recordRows() {
        var list = partner.records || [];
        return list.length ? list.map(function (x) {
          return "<tr><td>" + valueOrPending(x.title) + "</td><td>" + valueOrPending(x.date) + "</td><td>" + valueOrPending(x.focus) + "</td><td>" + statusTag(x.status) + "</td></tr>";
        }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
      }
      function todoRows() {
        var list = partner.todos || [];
        return list.length ? list.map(function (x) {
          return "<tr><td>" + valueOrPending(x.item) + "</td><td>" + valueOrPending(x.owner) + "</td><td>" + valueOrPending(x.deadline) + "</td><td>" + statusTag(x.status) + "</td></tr>";
        }).join("") : '<tr class="is-placeholder"><td>' + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td><td>" + pendingText() + "</td></tr>";
      }

      $("#knowledge-panel").innerHTML = '<div class="meeting-grid">' +
        '<div class="card"><div class="card-head"><div><h2>地市月度重点工作调度</h2><p class="sub">13 地市 · 月度</p></div><span class="tag-muted">' + (monthly.length ? "11月" : "待接入") + '</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>地市</th><th>月份</th><th>AI调度会</th><th>重点工作</th><th>状态</th></tr></thead><tbody>' + monthlyRows + "</tbody></table></div></div>" +
        '<div class="card"><div class="card-head"><div><h2>代维例会</h2><p class="sub">先通报 · 再选 2 家交流</p></div><span class="tag-muted">每月</span></div><div class="meeting-flow"><span class="meeting-step">通报</span><span class="meeting-arrow">→</span><span class="meeting-step">' + exchangeLabel(0) + '</span><span class="meeting-step">' + exchangeLabel(1) + "</span></div>" +
        '<div class="meeting-record"><h3>会议 / 活动记录</h3><table class="data-table"><thead><tr><th>会议 / 活动</th><th>时间</th><th>重点</th><th>状态</th></tr></thead><tbody>' + recordRows() + "</tbody></table></div></div>" +
        "</div>" +
        safetyHtml +
        '<div class="card meeting-todo-card"><div class="card-head"><div><h2>会议待办</h2><p class="sub">事项 · 责任人 · 期限</p></div><span class="tag-muted">' + ((partner.todos || []).length ? (partner.todos || []).length + " 项" : "待接入") + '</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>事项</th><th>责任人</th><th>期限</th><th>状态</th></tr></thead><tbody>' + todoRows() + "</tbody></table></div></div>";
      return;
    }

    var k = DB.knowledge || {};
    var cats = k.categories || [];
    var docs = k.documents || [];
    var activeCat = "all";
    var catName = {};
    cats.forEach(function (c) { catName[c.key] = c.name; });

    $("#knowledge-panel").innerHTML = '<div class="knowledge-toolbar">' +
      '<input id="knowledge-search" class="search-input" type="search" placeholder="搜索制度、手册、案例" />' +
      '<div class="knowledge-cats" id="knowledge-cats">' +
      '<button type="button" class="knowledge-cat active" data-cat="all">全部</button>' +
      cats.map(function (c) { return '<button type="button" class="knowledge-cat" data-cat="' + c.key + '">' + esc(c.name) + "</button>"; }).join("") +
      "</div></div><div id=\"knowledge-docs\"></div>";

    function paintDocs() {
      var q = (document.getElementById("knowledge-search").value || "").trim().toLowerCase();
      var list = docs.filter(function (doc) {
        var catOk = activeCat === "all" || doc.category === activeCat;
        var text = (doc.title || "") + " " + (catName[doc.category] || "") + " " + (doc.source || "");
        return catOk && (!q || text.toLowerCase().indexOf(q) > -1);
      });
      $("#knowledge-docs").innerHTML = list.length
        ? '<div class="knowledge-list">' + list.map(function (doc) {
          var meta = (catName[doc.category] || doc.category) + (doc.source ? " · " + doc.source : "");
          var action = doc.href
            ? '<a href="' + esc(doc.href) + '" target="_blank" rel="noopener">打开原文</a>'
            : '<span class="tag-muted">原文待接入</span>';
          return '<div class="knowledge-doc"><div class="knowledge-doc-main"><b>' + esc(doc.title) + "</b><span>" + esc(meta) + "</span></div>" + action + "</div>";
        }).join("") + "</div>"
        : emptyState("知识库文档待接入");
    }
    document.getElementById("knowledge-search").addEventListener("input", paintDocs);
    document.getElementById("knowledge-cats").addEventListener("click", function (e) {
      var btn = e.target.closest(".knowledge-cat");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      $$(".knowledge-cat").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === activeCat); });
      paintDocs();
    });
    paintDocs();
  }

  /* ---------- 单位详情 ---------- */
  function renderUnit(id) {
    var unit = unitById[id];
    if (!unit) { location.replace("#/"); return; }
    state.unitQuery = "";
    state.unitSort = { key: "name", dir: 1 };

    var cities = unitAllCities(unit);
    var primaryCity = cities[0];
    var staff = unitStaff(unit);
    var contract = contractOfUnit(unit.id);
    var section = sectionOfUnit(unit.id);

    setNav("home");
    document.title = unit.name + " · 江苏代维管理看板";
    mount("tpl-unit");

    if (primaryCity) {
      $("#unit-city-link").textContent = cityName(primaryCity);
      $("#unit-city-link").href = "#/city/" + primaryCity;
    }
    $("#unit-crumb").textContent = unit.shortName;

    $("#unit-badges").innerHTML = unit.types.map(typeTag).join("") +
      '<span class="status ' + (unit.status === "在服" ? "on" : "pending") + '">' + unit.status + "</span>" +
      '<span class="tag-muted">能力 ' + esc(unit.rating) + "</span>" +
      (section ? '<a class="tag-muted" href="#/contracts/' + section.id + '">标段 ' + section.id + "</a>" : "");

    $("#unit-name").textContent = unit.name;
    $("#unit-sub").textContent = "编号 " + unit.id + " · 负责人 " + unit.owner + " · " + unit.phone + " · " + unit.email;

    $("#unit-hero-side").innerHTML =
      '<div class="hero-stat"><b>' + staff.length + '</b><span>在册人员</span></div>' +
      '<div class="hero-stat"><b>' + pct(certRate(staff)) + '</b><span>持证率</span></div>' +
      '<div class="hero-stat"><b>' + cities.length + '</b><span>覆盖地市</span></div>';

    var districtCount = 0;
    cities.forEach(function (c) { districtCount += (unit.areas[c] || []).length; });
    var archive = [
      ["单位编号", unit.id],
      ["标段编号", section ? section.id : "—"],
      ["合同编号", contract ? contract.no : "—"],
      ["合同期", contract ? contract.start + " 至 " + contract.end : unit.period],
      ["服务区域", cities.length + " 市 / " + districtCount + " 个区县"],
      ["合同金额", contract ? contract.amountText : "—"],
      ["份额", pct(unitSharePercent(unit.id)) + "（" + fmtMoney(unitShareTotal(unit.id)) + " 万元）"],
      ["持证率", pct(certRate(staff))]
    ];
    $("#unit-archive").innerHTML = archive.map(function (a) {
      return '<div class="archive-item"><span>' + esc(a[0]) + "</span><b>" + esc(a[1]) + "</b></div>";
    }).join("");

    $("#unit-map").innerHTML = buildMapSVG({ mode: "mini", covered: cities, color: TYPE_COLOR[unit.types[0]] });

    $("#unit-city-tags").innerHTML = cities.length ? cities.map(function (c) {
      var n = (unit.areas[c] || []).length;
      return '<span class="city-tag"><i></i>' + esc(cityName(c)) + " <small>" + n + " 个区县</small></span>";
    }).join("") : '<span class="empty-state">暂无覆盖地市</span>';

    var search = $("#staff-search");
    search.value = "";
    search.addEventListener("input", function () {
      state.unitQuery = this.value.trim();
      paintUnitStaff(unit);
    });

    $("#unit-staff-table").addEventListener("click", function (e) {
      var th = e.target.closest("th[data-sort]");
      if (!th) return;
      var key = th.dataset.sort;
      if (state.unitSort.key === key) state.unitSort.dir *= -1;
      else state.unitSort = { key: key, dir: 1 };
      paintUnitStaff(unit);
    });

    paintUnitFleet(unit);
    paintUnitStaff(unit);

    // 合同
    $("#unit-contract").innerHTML =
      '<div class="contract-row"><span>合同编号</span><b>' + esc(contract ? contract.no : "—") + "</b></div>" +
      '<div class="contract-row"><span>签约单位</span><b>' + esc(unit.name) + "</b></div>" +
      '<div class="contract-row"><span>合同金额</span><b>' + esc(contract ? contract.amountText : "—") + "</b></div>" +
      '<div class="contract-row"><span>合同期</span><b>' + esc(contract ? contract.start + " 至 " + contract.end : unit.period) + "</b></div>" +
      '<div class="contract-row"><span>标段</span><b>' + (section ? '<a href="#/contracts/' + section.id + '">' + section.id + " · " + esc(section.name) + "</a>" : "—") + "</b></div>" +
      '<div class="contract-row"><span>合同状态</span><b>' + esc(contract ? contract.status : unit.status) + "</b></div>" +
      '<div class="contract-row"><span>附件</span><b class="file-link" title="离线原型未附带真实合同文件">' + esc(contract ? contract.file : "—") + "（示例）</b></div>";

    // 通报
    var notices = (noticesByUnit[unit.id] || []).slice().sort(function (a, b) {
      return (b.period + b.date).localeCompare(a.period + a.date);
    });
    $("#unit-notice-count").textContent = notices.length + " 条";
    $("#unit-notices").innerHTML = notices.length ? notices.map(function (n) {
      return '<div class="notice-item">' +
        '<div class="notice-top"><b>' + esc(n.period) + '</b><span class="dot">·</span><span>' + esc(n.date) + '</span><span class="dot">·</span><a href="#/city/' + n.city + '">' + esc(cityName(n.city)) + "</a></div>" +
        '<div class="notice-meta">问题 <b>' + n.issues + "</b> 项 · " + esc(n.problem) + "</div>" +
        "</div>";
    }).join("") : emptyState("该单位暂无通报记录");
  }

  function paintUnitFleet(unit) {
    var data = (window.UNIT_OA && window.UNIT_OA[unit.id]) || { generators: [], vehicles: [] };
    var generators = data.generators || [];
    var vehicles = data.vehicles || [];
    var activeGenerators = generators.filter(function (g) { return g.status === "在用"; }).length;
    var scrappedGenerators = generators.filter(function (g) { return g.status === "报废"; }).length;
    var expiringVehicles = vehicles.filter(function (v) {
      var days = daysFrom(v.insuranceExp);
      return days != null && days >= 0 && days <= 90;
    }).length;

    $("#unit-fleet-summary").innerHTML = [
      ["油机总数", generators.length, "台", ""],
      ["在用油机", activeGenerators, "台", ""],
      ["报废油机", scrappedGenerators, "台", scrappedGenerators ? "danger" : ""],
      ["车辆总数", vehicles.length, "辆", ""],
      ["保险临期", expiringVehicles, "辆", expiringVehicles ? "warn" : ""]
    ].map(function (item) {
      return '<div class="unit-fleet-stat ' + item[3] + '"><b>' + item[1] + '</b><span>' + item[0] + " · " + item[2] + "</span></div>";
    }).join("");

    $("#unit-generator-count").textContent = generators.length + " 台";
    $("#unit-generators").innerHTML = generators.length ?
      '<table class="data-table unit-generator-table"><thead><tr><th>油机编码</th><th>地市</th><th>区域</th><th>型号</th><th>额定功率</th><th>产权归属</th><th>使用状态</th></tr></thead><tbody>' +
      generators.map(function (g) {
        return "<tr>" +
          '<td class="name-cell">' + esc(g.code) + "</td>" +
          "<td>" + esc(cityName(g.city)) + "</td>" +
          "<td>" + esc(g.area || "—") + "</td>" +
          "<td>" + esc(g.model || "—") + "</td>" +
          "<td>" + esc(g.power ? g.power + " kW" : "—") + "</td>" +
          "<td>" + esc(g.ownership || "—") + "</td>" +
          "<td>" + statusTag(g.status || "未登记", g.status === "在用" ? "ok" : "danger") + "</td>" +
          "</tr>";
      }).join("") + "</tbody></table>" : emptyState("暂无油机记录");

    $("#unit-vehicle-count").textContent = vehicles.length + " 辆";
    $("#unit-vehicles").innerHTML = vehicles.length ?
      '<table class="data-table unit-vehicle-table"><thead><tr><th>车牌号</th><th>地市</th><th>区域</th><th>车辆类型</th><th>车辆用途</th><th>产权属性</th><th>保险到期日</th><th>保险状态</th><th>车辆状态</th></tr></thead><tbody>' +
      vehicles.map(function (v) {
        var days = daysFrom(v.insuranceExp);
        var dateCls = days == null ? "" : (days < 0 ? "date-danger" : (days <= 90 ? "date-warn" : ""));
        var insuranceTag = days == null ? statusTag("未登记", "warn") :
          (days < 0 ? statusTag("已过期", "danger") :
            (days <= 90 ? statusTag("临期 · " + days + " 天", "warn") : statusTag("有效", "ok")));
        return "<tr>" +
          '<td class="name-cell">' + esc(v.plate) + "</td>" +
          "<td>" + esc(cityName(v.city)) + "</td>" +
          "<td>" + esc(v.area || "—") + "</td>" +
          "<td>" + esc(v.category || "—") + "</td>" +
          "<td>" + esc(v.usage || "—") + "</td>" +
          "<td>" + esc(v.ownership || "—") + "</td>" +
          '<td><span class="' + dateCls + '">' + esc(v.insuranceExp || "—") + "</span></td>" +
          "<td>" + insuranceTag + "</td>" +
          "<td>" + statusTag(v.status || "未登记", v.status === "在用" ? "ok" : "danger") + "</td>" +
          "</tr>";
      }).join("") + "</tbody></table>" : emptyState("暂无车辆记录");
  }

  function sortValue(s, key) {
    if (key === "city") return cityName(s.city);
    if (key === "certState") return certState(s);
    if (key === "onJob") return s.onJob ? 1 : 0;
    return s[key] == null ? "" : s[key];
  }

  function paintUnitStaff(unit) {
    var list = unitStaff(unit).slice();
    var q = state.unitQuery.toLowerCase();
    if (q) {
      list = list.filter(function (s) {
        return [s.name, s.post, s.cert, cityName(s.city), s.section, s.contract].some(function (v) {
          return String(v || "").toLowerCase().indexOf(q) > -1;
        });
      });
    }
    var key = state.unitSort.key;
    var dir = state.unitSort.dir;
    list.sort(function (a, b) {
      var va = sortValue(a, key);
      var vb = sortValue(b, key);
      if (typeof va === "string") return va.localeCompare(vb, "zh-Hans-CN") * dir;
      return (va - vb) * dir;
    });

    var head = [["name", "姓名"], ["post", "岗位"], ["city", "所属地市"], ["section", "标段 / 合同"], ["cert", "持证"], ["certExp", "有效期"], ["certState", "证书状态"], ["onJob", "在岗状态"]]
      .map(function (h) {
        var active = state.unitSort.key === h[0];
        var arrow = active ? (state.unitSort.dir > 0 ? "▲" : "▼") : "↕";
        return '<th class="th-sort' + (active ? " active" : "") + '" data-sort="' + h[0] + '">' + h[1] + '<span class="arrow">' + arrow + "</span></th>";
      }).join("");

    if (!list.length) {
      $("#unit-staff-table").innerHTML = emptyState("没有匹配的人员，请调整搜索条件");
      return;
    }

    var rows = list.map(function (s) {
      var cs = certState(s);
      var tag = cs === "valid" ? '<span class="cert-tag ok">有效</span>' :
        cs === "soon" ? '<span class="cert-tag warn">90天内到期</span>' :
        cs === "expired" ? '<span class="cert-tag danger">已过期</span>' :
        '<span class="cert-tag none">无证</span>';
      var dateCls = cs === "expired" ? "date-danger" : (cs === "soon" ? "date-warn" : "");
      return "<tr>" +
        '<td class="name-cell">' + esc(s.name) + "</td>" +
        "<td>" + esc(s.post) + "</td>" +
        "<td>" + esc(cityName(s.city)) + "</td>" +
        "<td>" + (s.section ? '<a href="#/contracts/' + s.section + '">' + s.section + "</a>" : "—") + ' <span class="minor">/ ' + esc(s.contract || "—") + "</span></td>" +
        "<td>" + esc(s.cert || "无") + "</td>" +
        '<td><span class="' + dateCls + '">' + esc(s.certExp || "—") + "</span></td>" +
        "<td>" + tag + "</td>" +
        '<td><span class="cert-tag ' + (s.onJob ? "ok" : "none") + '">' + (s.onJob ? "在岗" : "离岗") + "</span></td>" +
        "</tr>";
    }).join("");

    $("#unit-staff-table").innerHTML =
      '<div class="roster-heading"><strong>共 ' + list.length + " 人</strong><span>整体持证率 " + pct(certRate(unitStaff(unit))) + " · 在岗率 " + pct(onJobRate(unitStaff(unit))) + "</span></div>" +
      '<table class="data-table"><thead><tr>' + head + "</tr></thead><tbody>" + rows + "</tbody></table>";
  }

  /* ---------- 合同与标段 ---------- */
  function renderContracts(sectionId) {
    setNav("contracts");
    document.title = "合同档案与标段划分 · 江苏代维管理看板";
    mount("tpl-contracts");

    var sections = DB.sections.slice().sort(function (a, b) { return a.id.localeCompare(b.id); });
    var selected = sectionById[sectionId] ? sectionId : sections[0].id;

    var totalAmount = DB.contracts.reduce(function (sum, c) { return sum + c.amount; }, 0);
    var districtSet = {};
    DB.sections.forEach(function (sec) {
      sec.cities.forEach(function (code) {
        (sec.districts[code] || []).forEach(function (d) { districtSet[code + "|" + d] = 1; });
      });
    });

    $("#contract-kpis").innerHTML = [
      ["合同数", DB.contracts.length + " 份"],
      ["标段数", DB.sections.length + " 个"],
      ["合同总额", fmtMoney(totalAmount) + " 万元"],
      ["覆盖区县", Object.keys(districtSet).length + " 个"]
    ].map(function (k) {
      return '<div class="kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");
    $("#contract-count").textContent = DB.contracts.length + " 份";
    $("#section-count").textContent = DB.sections.length + " 个";

    var contractRows = DB.contracts.map(function (c) {
      var u = unitById[c.unit];
      var sec = sectionById[c.section];
      return '<tr class="clickable-row" data-section="' + c.section + '">' +
        "<td>" + esc(c.no) + "</td>" +
        '<td><a href="#/unit/' + c.unit + '">' + esc(u ? u.shortName : c.unit) + "</a></td>" +
        "<td>" + esc(c.section) + "</td>" +
        "<td>" + esc(sec ? sec.types.map(function (t) { return TYPE_NAME[t]; }).join(" / ") : "—") + "</td>" +
        "<td>" + esc(c.start) + " 至 " + esc(c.end) + "</td>" +
        "<td>" + esc(c.amountText) + "</td>" +
        '<td><span class="status-tag ' + (c.status === "履约中" ? "ok" : "warn") + '">' + esc(c.status) + "</span></td>" +
        "</tr>";
    }).join("");
    $("#contract-table").innerHTML =
      '<table class="data-table"><thead><tr><th>合同号</th><th>签约单位</th><th>标段</th><th>项目</th><th>起止</th><th>金额</th><th>状态</th></tr></thead><tbody>' +
      contractRows + "</tbody></table>";

    $("#section-list").innerHTML = sections.map(function (sec) {
      var u = unitById[sec.unit];
      var c = contractById[sec.contract];
      var active = sec.id === selected;
      return '<div class="section-item' + (active ? " active" : "") + '" data-section="' + sec.id + '">' +
        '<div class="section-item-top"><span class="section-code">' + sec.id + '</span><span class="status ' + (sec.status === "在服" ? "on" : "pending") + '">' + esc(sec.status) + "</span></div>" +
        '<strong class="section-item-name">' + esc(sec.name) + "</strong>" +
        '<div class="section-item-meta">' + esc(u ? u.shortName : sec.unit) + " · " + sec.cities.length + " 市 · " + esc(c ? c.amountText : "—") + "</div>" +
        '<div class="section-item-types">' + sec.types.map(typeTag).join("") + "</div>" +
        "</div>";
    }).join("");

    $("#contract-table").addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (link) return;
      var row = e.target.closest("tr[data-section]");
      if (row) selectSection(row.dataset.section);
    });
    $("#section-list").addEventListener("click", function (e) {
      var item = e.target.closest(".section-item");
      if (item) selectSection(item.dataset.section);
    });

    function selectSection(id) {
      $$(".section-item", $("#section-list")).forEach(function (el) {
        el.classList.toggle("active", el.dataset.section === id);
      });
      paintSectionDetail(id);
    }

    selectSection(selected);
  }

  function paintSectionDetail(id) {
    var sec = sectionById[id];
    if (!sec) { $("#section-detail").innerHTML = emptyState("暂无标段数据"); return; }
    var unit = unitById[sec.unit];
    var c = contractById[sec.contract];
    var staff = (staffBySection[id] || []).slice().sort(function (a, b) {
      if (a.city !== b.city) return a.city.localeCompare(b.city);
      return a.name.localeCompare(b.name, "zh-Hans-CN");
    });
    var districtCount = 0;
    sec.cities.forEach(function (code) { districtCount += (sec.districts[code] || []).length; });

    var cityBlocks = sec.cities.map(function (code) {
      var districts = sec.districts[code] || [];
      return '<div class="section-city-block">' +
        '<div class="section-city-name"><a href="#/city/' + code + '">' + esc(cityName(code)) + '</a><span>' + districts.length + ' 个区县</span></div>' +
        '<div class="district-tags">' + (districts.length ? districts.map(function (d) {
          return '<span class="district-chip">' + esc(d) + "</span>";
        }).join("") : '<span class="minor">区县待补充</span>') + "</div>" +
        "</div>";
    }).join("");

    var staffRows = staff.map(function (s) {
      return "<tr>" +
        '<td class="name-cell">' + esc(s.name) + "</td>" +
        "<td>" + esc(s.post) + "</td>" +
        "<td>" + esc(cityName(s.city)) + "</td>" +
        "<td>" + esc(s.cert || "无") + "</td>" +
        "<td>" + esc(s.contract || "—") + "</td>" +
        "<td>" + esc(s.section || "—") + "</td>" +
        "</tr>";
    }).join("");

    $("#section-detail").innerHTML =
      '<div class="section-detail-head">' +
        '<div><span class="section-code">' + sec.id + '</span><h2>' + esc(sec.name) + "</h2>" +
        '<p class="sub">承担单位：<a href="#/unit/' + sec.unit + '">' + esc(unit ? unit.name : sec.unit) + "</a></p></div>" +
        '<span class="status ' + (sec.status === "在服" ? "on" : "pending") + '">' + esc(sec.status) + "</span>" +
      "</div>" +
      '<div class="section-facts">' +
        '<div><span>合同编号</span><b>' + esc(c ? c.no : "—") + "</b></div>" +
        '<div><span>合同金额</span><b>' + esc(c ? c.amountText : "—") + "</b></div>" +
        '<div><span>合同期</span><b>' + esc(c ? c.start + " 至 " + c.end : "—") + "</b></div>" +
        '<div><span>覆盖范围</span><b>' + sec.cities.length + " 市 / " + districtCount + " 个区县</b></div>" +
      "</div>" +
      '<div class="section-types">' + sec.types.map(typeTag).join("") + "</div>" +
      '<h3 class="sub-title">覆盖地市与区县</h3>' +
      '<div class="section-cities">' + cityBlocks + "</div>" +
      '<h3 class="sub-title">人员与合同 / 标段对应 <span>' + staff.length + " 人</span></h3>" +
      (staff.length ? '<div class="section-staff-scroll"><table class="data-table"><thead><tr><th>姓名</th><th>岗位</th><th>地市</th><th>证书</th><th>合同</th><th>标段</th></tr></thead><tbody>' + staffRows + "</tbody></table></div>" : emptyState("该标段暂无人员"));
  }

  /* ---------- 份额 ---------- */
  function renderShares() {
    setNav("shares");
    document.title = "代维份额分布 · 江苏代维管理看板";
    mount("tpl-shares");

    var cityTotals = DB.cities.map(function (c) {
      return { city: c, total: cityShareTotal(c.code), rows: sharesOfCity(c.code) };
    }).sort(function (a, b) { return b.total - a.total; });

    state.sharesCity = state.sharesCity && cityByCode[state.sharesCity] ? state.sharesCity : cityTotals[0].city.code;

    var unitTotals = DB.units.map(function (u) {
      return { unit: u, total: unitShareTotal(u.id), percent: unitSharePercent(u.id) };
    }).sort(function (a, b) { return b.total - a.total; });
    var topUnit = unitTotals[0];

    $("#share-kpis").innerHTML = [
      ["全省份额总额", fmtMoney(totalShareValue) + " 万元"],
      ["参与单位", unitTotals.filter(function (x) { return x.total > 0; }).length + " 家"],
      ["覆盖地市", DB.cities.length + " 市"],
      ["头部单位", topUnit ? topUnit.unit.shortName + " " + pct(topUnit.percent) : "—"]
    ].map(function (k) {
      return '<div class="kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    var maxCityTotal = Math.max.apply(null, cityTotals.map(function (x) { return x.total; }));
    $("#share-city-list").innerHTML = cityTotals.map(function (x) {
      var top = x.rows[0];
      var topPct = x.total ? top.value / x.total : 0;
      var active = x.city.code === state.sharesCity;
      return '<div class="share-city-row' + (active ? " active" : "") + '" data-city="' + x.city.code + '">' +
        '<div class="share-city-line"><b>' + esc(x.city.name) + '</b><span>' + fmtMoney(x.total) + ' 万元</span></div>' +
        '<div class="share-city-sub">' + esc(x.city.region) + " · " + x.rows.length + " 家单位 · 头部 " + esc(top ? (unitById[top.unit] || {}).shortName || "" : "—") + " " + pct(topPct) + "</div>" +
        '<div class="share-bar"><i style="width:' + (maxCityTotal ? x.total / maxCityTotal * 100 : 0) + '%"></i></div>' +
        "</div>";
    }).join("");

    $("#share-unit-count").textContent = unitTotals.filter(function (x) { return x.total > 0; }).length + " 家";
    $("#share-province-table").innerHTML =
      '<table class="data-table"><thead><tr><th>单位</th><th>合同金额</th><th>份额金额</th><th>全省占比</th><th>覆盖地市</th><th>标段 / 合同</th></tr></thead><tbody>' +
      unitTotals.map(function (x) {
        var sec = sectionOfUnit(x.unit.id);
        var c = contractOfUnit(x.unit.id);
        return "<tr>" +
          '<td class="name-cell"><a href="#/unit/' + x.unit.id + '">' + esc(x.unit.shortName) + "</a></td>" +
          "<td>" + (c ? esc(c.amountText) : "—") + "</td>" +
          "<td>" + fmtMoney(x.total) + " 万元</td>" +
          "<td><b>" + pct(x.percent) + "</b></td>" +
          "<td>" + (sharesByUnit[x.unit.id] || []).length + " 市</td>" +
          "<td>" + (sec ? '<a href="#/contracts/' + sec.id + '">' + sec.id + "</a>" : "—") + " / " + (c ? esc(c.no) : "—") + "</td>" +
          "</tr>";
      }).join("") + "</tbody></table>";

    $("#share-toggle").addEventListener("click", function (e) {
      var btn = e.target.closest(".metric-btn");
      if (!btn) return;
      state.shareMetric = btn.dataset.metric;
      $$(".metric-btn", $("#share-toggle")).forEach(function (el) {
        el.classList.toggle("active", el.dataset.metric === state.shareMetric);
      });
      paintShareDetail();
    });

    $("#share-city-list").addEventListener("click", function (e) {
      var row = e.target.closest(".share-city-row");
      if (!row) return;
      state.sharesCity = row.dataset.city;
      $$(".share-city-row", $("#share-city-list")).forEach(function (el) {
        el.classList.toggle("active", el.dataset.city === state.sharesCity);
      });
      paintShareDetail();
    });

    paintShareDetail();
  }

  function paintShareDetail() {
    var code = state.sharesCity;
    var city = cityByCode[code];
    if (!city) { $("#share-detail").innerHTML = emptyState("请选择地市"); return; }
    var rows = sharesOfCity(code);
    var total = cityShareTotal(code);
    var metric = state.shareMetric;
    var maxValue = rows.length ? rows[0].value : 0;

    var list = rows.map(function (s) {
      var u = unitById[s.unit];
      var percent = total ? s.value / total : 0;
      var width = metric === "percent" ? percent * 100 : (maxValue ? s.value / maxValue * 100 : 0);
      var topText = metric === "percent" ? pct(percent) : fmtMoney(s.value) + " 万元";
      var meta = metric === "percent"
        ? "金额 " + fmtMoney(s.value) + " 万元 · 占本市 " + pct(percent)
        : "占本市 " + pct(percent) + " · 金额 " + fmtMoney(s.value) + " 万元";
      var sec = sectionOfUnit(s.unit);
      return '<div class="share-row">' +
        '<div class="share-row-top"><a href="#/unit/' + s.unit + '">' + esc(u ? u.name : s.unit) + "</a><b>" + topText + "</b></div>" +
        '<div class="share-bar"><i style="width:' + width + '%"></i></div>' +
        '<div class="share-row-meta">' + meta + (sec ? ' · <a href="#/contracts/' + sec.id + '">标段 ' + sec.id + "</a>" : "") + "</div>" +
        "</div>";
    }).join("");

    $("#share-detail").innerHTML =
      '<div class="share-detail-head">' +
        '<div><h2>' + esc(city.name) + '</h2><p class="sub">' + esc(city.region) + " · " + rows.length + " 家单位 · 份额总额 " + fmtMoney(total) + ' 万元</p></div>' +
        '<span class="tag-muted">合计 100%</span>' +
      "</div>" +
      '<div class="share-list">' + (rows.length ? list : emptyState("暂无份额数据")) + "</div>";
  }

  /* ---------- 通报 ---------- */
  function renderNotices() {
    setNav("notices");
    document.title = "通报记录 · 江苏代维管理看板";
    mount("tpl-notices");
    state.noticeFilter = { period: "all", city: "all", unit: "all", status: "all" };

    var periods = [];
    DB.notices.forEach(function (n) { if (periods.indexOf(n.period) < 0) periods.push(n.period); });
    periods.sort().reverse();

    var issues = DB.notices.reduce(function (sum, n) { return sum + n.issues; }, 0);
    var rates = DB.notices.map(function (n) { return parseFloat(n.rectifyRate); });
    var avgRate = rates.length ? Math.round(rates.reduce(function (a, b) { return a + b; }, 0) / rates.length) + "%" : "—";
    var overdue = DB.notices.filter(function (n) { return n.status === "逾期"; }).length;

    $("#notice-kpis").innerHTML = [
      ["通报期次", periods.length + " 期"],
      ["问题总数", issues + " 项"],
      ["平均整改率", avgRate],
      ["逾期记录", overdue + " 条"]
    ].map(function (k) {
      return '<div class="kpi"><b>' + esc(k[1]) + "</b><span>" + esc(k[0]) + "</span></div>";
    }).join("");

    function optionsHtml(list, valueKey, labelFn, allLabel) {
      return '<option value="all">' + allLabel + "</option>" + list.map(function (item) {
        var value = valueKey ? item[valueKey] : item;
        return '<option value="' + esc(value) + '">' + esc(labelFn ? labelFn(item) : item) + "</option>";
      }).join("");
    }

    $("#notice-filters").innerHTML =
      '<select class="filter-select" id="notice-period">' + optionsHtml(periods, null, null, "全部期次") + "</select>" +
      '<select class="filter-select" id="notice-city">' + optionsHtml(DB.cities, "code", function (c) { return c.name; }, "全部地市") + "</select>" +
      '<select class="filter-select" id="notice-unit">' + optionsHtml(DB.units, "id", function (u) { return u.shortName; }, "全部单位") + "</select>" +
      '<select class="filter-select" id="notice-status">' + optionsHtml(["已整改", "整改中", "逾期"], null, null, "全部状态") + "</select>" +
      '<button type="button" class="btn-ghost" id="notice-reset">重置</button>';

    ["period", "city", "unit", "status"].forEach(function (key) {
      $("#notice-" + key).addEventListener("change", function () {
        state.noticeFilter[key] = this.value;
        paintNotices();
      });
    });
    $("#notice-reset").addEventListener("click", function () {
      state.noticeFilter = { period: "all", city: "all", unit: "all", status: "all" };
      $("#notice-period").value = "all";
      $("#notice-city").value = "all";
      $("#notice-unit").value = "all";
      $("#notice-status").value = "all";
      paintNotices();
    });

    paintNotices();
  }

  function paintNotices() {
    var f = state.noticeFilter;
    var list = DB.notices.filter(function (n) {
      if (f.period !== "all" && n.period !== f.period) return false;
      if (f.city !== "all" && n.city !== f.city) return false;
      if (f.unit !== "all" && (n.units || []).indexOf(f.unit) < 0) return false;
      if (f.status !== "all" && n.status !== f.status) return false;
      return true;
    }).sort(function (a, b) {
      return (b.period + b.date).localeCompare(a.period + a.date);
    });

    var parts = [];
    if (f.period !== "all") parts.push(f.period);
    if (f.city !== "all") parts.push(cityName(f.city));
    if (f.unit !== "all") parts.push((unitById[f.unit] || {}).shortName || f.unit);
    if (f.status !== "all") parts.push(f.status);
    $("#notice-filter-sub").textContent = (parts.length ? parts.join(" · ") + " · " : "全部记录 · ") + "共 " + list.length + " 条";

    var rows = list.map(function (n) {
      var unitLinks = (n.units || []).map(function (uid) {
        var u = unitById[uid];
        return '<a href="#/unit/' + uid + '">' + esc(u ? u.shortName : uid) + "</a>";
      }).join("、");
      return "<tr>" +
        "<td>" + esc(n.period) + "</td>" +
        "<td>" + esc(n.date) + "</td>" +
        '<td><a href="#/city/' + n.city + '">' + esc(cityName(n.city)) + "</a></td>" +
        "<td>" + unitLinks + "</td>" +
        '<td class="num-cell">' + n.issues + "</td>" +
        "<td>" + esc(n.problem) + "</td>" +
        "<td>" + noticeStatusTag(n.status) + "</td>" +
        '<td class="num-cell">' + esc(n.rectifyRate) + "</td>" +
        "</tr>";
    }).join("");

    $("#notice-table").innerHTML = list.length
      ? '<div class="roster-heading"><strong>共 ' + list.length + " 条通报</strong><span>点击地市 / 单位可跳转</span></div>" +
        '<table class="data-table notice-table"><thead><tr><th>期次</th><th>日期</th><th>地市</th><th>涉及单位</th><th>问题数</th><th>问题描述</th><th>整改状态</th><th>整改率</th></tr></thead><tbody>' + rows + "</tbody></table>"
      : emptyState("当前筛选条件下暂无通报记录");
  }

  /* ---------- 导航 ---------- */
  function setNav() {
    var group = groupKeyForHash(location.hash);
    $$(".main-nav a").forEach(function (a) {
      a.classList.toggle("active", a.dataset.group === group);
    });
  }

  function route() {
    var hash = location.hash || "#/";
    window.scrollTo(0, 0);
    var m;
    if ((m = hash.match(/^#\/city\/(\d{6})$/))) {
      renderCity(m[1]);
    } else if ((m = hash.match(/^#\/unit\/(U\d{3})$/))) {
      renderUnit(m[1]);
    } else if ((m = hash.match(/^#\/project\/([a-z]+)$/))) {
      renderProject(m[1]);
    } else if (hash === "#/inspection" || hash === "#/inspection/") {
      renderInspection();
    } else if (hash === "#/outage" || hash === "#/outage/") {
      renderOutage();
    } else if (hash === "#/inspection-check" || hash === "#/inspection-check/") {
      renderCheck();
    } else if (hash === "#/sites" || hash === "#/sites/") {
      renderSites(null);
    } else if ((m = hash.match(/^#\/sites\/(\d{6})\/?$/))) {
      renderSites(m[1]);
    } else if ((m = hash.match(/^#\/site\/([^/]+)\/?$/))) {
      renderSite(decodeURIComponent(m[1]));
    } else if (hash === "#/special" || hash === "#/special/") {
      renderSpecial();
    } else if (hash === "#/emergency" || hash === "#/emergency/") {
      renderEmergency();
    } else if (hash === "#/handover" || hash === "#/handover/") {
      renderHandover();
    } else if (hash === "#/resources" || hash === "#/resources/") {
      renderResources("org");
    } else if (hash === "#/resources/equipment" || hash === "#/resources/equipment/") {
      renderResources("equipment");
    } else if (hash === "#/resources/certs" || hash === "#/resources/certs/") {
      renderResources("certs");
    } else if (hash === "#/resources/contacts" || hash === "#/resources/contacts/") {
      renderResources("contacts");
    } else if (hash === "#/knowledge" || hash === "#/knowledge/") {
      renderKnowledge("library");
    } else if (hash === "#/knowledge/meetings" || hash === "#/knowledge/meetings/") {
      renderKnowledge("meetings");
    } else if (hash === "#/costs" || hash === "#/costs/") {
      renderCosts();
    } else if (hash === "#/quality" || hash === "#/quality/") {
      renderQuality();
    } else if (hash === "#/score12" || hash === "#/score12/") {
      renderScore12();
    } else if (hash === "#/alerts" || hash === "#/alerts/") {
      renderAlerts();
    } else if (hash === "#/hq-assessment" || hash === "#/hq-assessment/") {
      renderHq();
    } else if ((m = hash.match(/^#\/contracts(?:\/(B\d{3}))?$/))) {
      renderContracts(m[1]);
    } else if (hash === "#/shares" || hash === "#/shares/") {
      renderShares();
    } else if (hash === "#/notices" || hash === "#/notices/") {
      renderNotices();
    } else {
      renderHome();
    }
  }

  /* ---------- 全局操作 ---------- */
  VIEW.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.dataset.action;
    if (action === "print") {
      window.print();
    } else if (action === "map-overview") {
      var map = $("#home-map");
      if (!map) return;
      $$(".map-city", map).forEach(function (g) {
        g.classList.remove("is-hover");
        g.classList.add("is-flash");
        setTimeout(function () { g.classList.remove("is-flash"); }, 700);
      });
    }
  });

  /* ---------- 初始化 ---------- */
  function init() {
    $("#meta-date").textContent = DB.meta.dataDate;
    $("#meta-date-foot").textContent = DB.meta.dataDate;
    $("#meta-version").textContent = DB.meta.version;
    window.addEventListener("hashchange", route);
    route();
  }

  init();
})();
