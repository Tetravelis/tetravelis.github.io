(function () {
  "use strict";

  const RAW_URL = "https://raw.githubusercontent.com/Tetravelis/tetravelis.github.io/status-data/status.json";
  const API_URL = "https://api.github.com/repos/Tetravelis/tetravelis.github.io/contents/status.json?ref=status-data";

  const ICONS = {
    monitor: "assets/Monitor-Glyph.svg",
    partners: "assets/Partners-Glyph.svg",
    economy: "assets/Economy-Glyph.svg",
    events: "assets/Events-Glyph.svg"
  };

  const DASHBOARD_SVG =
    '<svg class="stv2-svg-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="16" rx="3"/>' +
      '<path d="M3 9h18"/>' +
      '<circle cx="7" cy="6.5" r=".7" fill="currentColor" stroke="none"/>' +
      '<circle cx="10" cy="6.5" r=".7" fill="currentColor" stroke="none"/>' +
      '<path d="M7 14h4M7 17h10"/>' +
    "</svg>";

  const WRENCH_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' +
    "</svg>";

  const ALERT_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>' +
      '<path d="M12 9v4M12 17h.01"/>' +
    "</svg>";

  const CLOCK_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' +
    "</svg>";

  const CHECK_SVG =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20 6 9 17l-5-5"/>' +
    "</svg>";

  const SERVICE_META = {
    monitor: { name: "Sivrek", role: "Monitor" },
    economy: { name: "Avruni", role: "Economy" },
    events: { name: "Iskivu", role: "Events" },
    partners: { name: "Lynvok", role: "Partners" },
    dashboard: { name: "Web Dashboard & API", role: "Platform" }
  };

  const LEGEND_KEYS = [
    "operational",
    "degraded",
    "partial_outage",
    "outage",
    "maintenance",
    "scheduled"
  ];

  const COPY = {
    en: {
      status: {
        operational: "Operational",
        degraded: "Degraded Performance",
        partial_outage: "Partial Outage",
        outage: "Major Outage",
        maintenance: "Under Maintenance",
        scheduled: "Scheduled Maintenance",
        no_data: "No data recorded"
      },
      overall: {
        operational: "All systems operational",
        degraded: "Degraded performance detected",
        partial_outage: "Partial service outage",
        outage: "Major service outage",
        maintenance: "Maintenance in progress",
        scheduled: "Scheduled maintenance upcoming"
      },
      summary: function (ok, total, avgUptime, schedCount) {
        let base = ok + " of " + total + " services operational";
        if (avgUptime !== null) base += " · " + avgUptime.toFixed(2) + "% uptime (90d)";
        if (schedCount > 0) base += " · " + schedCount + " scheduled";
        return base;
      },
      groups: {
        bots: "SAIL Fleet · Discord",
        platform: "Web Platform & API"
      },
      serviceNames: {
        dashboard: { name: "Web Dashboard & API", role: "Panel" }
      },
      desc: {
        monitor: "Analytics, moderation, role hygiene, and channel tools",
        partners: "Partnership tracking, scoring, and tier cards",
        economy: "Server currency, progression, shop, and profiles",
        events: "Event scheduling, RSVP, and seasonal workflows",
        dashboard: "Browser control panel, Discord OAuth, and partner invite links"
      },
      refresh: "Refresh",
      loading: "Loading...",
      updated: function (t) { return "Updated " + t; },
      checking: "Checking live service status...",
      checkingSub: "Collecting live health metrics from the Tetravelis fleet.",
      feedLoad: "Loading feed...",
      stale: function (m) { return "Status feed has not updated for " + m + " minutes. Monitoring data may be delayed."; },
      uptime90: "uptime",
      daysAgo: function (n) { return n + " days ago"; },
      today: "Today",
      noData: "No data recorded",
      allServices: "All services",
      noRecent: "No recent incidents or maintenance windows recorded.",
      noHistory: "No incidents or maintenance windows match the selected filter.",
      activeIncident: "Active incident",
      activeMaintPlanned: "Planned maintenance",
      activeMaintEmergency: "Emergency maintenance",
      scheduledMaint: "Scheduled maintenance",
      completedMaint: "Maintenance completed",
      resolved: "Resolved",
      investigating: "Investigating",
      identified: "Identified",
      inProgress: "In progress",
      scheduledState: "Scheduled",
      infra: "Infrastructure",
      duration: "Duration",
      minShort: "min",
      hourShort: "h",
      windowLabel: "Window",
      dayUptime: "Availability",
      maintTitlePlanned: "Planned maintenance",
      maintTitleEmergency: "Emergency maintenance",
      errorTitle: "Unable to load live status feed",
      errorSub: "Retrying shortly. Check again in a moment.",
      unknown: "unknown",
      ago: function (n, u) { return n + u + " ago"; },
      inTime: function (n, u) { return "in " + n + u; },
      remaining: function (d) { return d + " remaining"; },
      noticesHeading: "Active & Scheduled"
    },
    ru: {
      status: {
        operational: "В строю",
        degraded: "Ограниченная работа",
        partial_outage: "Частичный сбой",
        outage: "Недоступен",
        maintenance: "Технические работы",
        scheduled: "Запланированные работы",
        no_data: "Нет данных"
      },
      overall: {
        operational: "Все системы в строю",
        degraded: "Ограниченная работа сервисов",
        partial_outage: "Частичный сбой сервисов",
        outage: "Серьёзный сбой сервисов",
        maintenance: "Идут технические работы",
        scheduled: "Запланированы техработы"
      },
      summary: function (ok, total, avgUptime, schedCount) {
        let base = ok + " из " + total + " сервисов в строю";
        if (avgUptime !== null) base += " · " + avgUptime.toFixed(2) + "% за 90 дн.";
        if (schedCount > 0) base += " · запланировано: " + schedCount;
        return base;
      },
      groups: {
        bots: "Флот SAIL · Discord",
        platform: "Веб-платформа и API"
      },
      serviceNames: {
        dashboard: { name: "Веб-панель и API", role: "Панель" }
      },
      desc: {
        monitor: "Аналитика, модерация, гигиена ролей и управление каналами",
        partners: "Учёт партнёрств, скоринг активности и уровни",
        economy: "Валюта сервера, прогресс, магазин и профили",
        events: "Расписание событий, запись и сезонные механики",
        dashboard: "Браузерная панель управления, вход через Discord и приглашения"
      },
      refresh: "Обновить",
      loading: "Загрузка...",
      updated: function (t) { return "Обновлено " + t; },
      checking: "Проверяем состояние сервисов...",
      checkingSub: "Собираем свежие показатели доступности флота Tetravelis.",
      feedLoad: "Загрузка ленты...",
      stale: function (m) { return "Лента статуса не обновлялась " + m + " мин. Данные мониторинга могут запаздывать."; },
      uptime90: "доступность",
      daysAgo: function (n) { return n + " дн. назад"; },
      today: "Сегодня",
      noData: "Нет данных",
      allServices: "Все сервисы",
      noRecent: "За зафиксированный период инцидентов и техработ не было.",
      noHistory: "По выбранному фильтру инцидентов и техработ не найдено.",
      activeIncident: "Активный инцидент",
      activeMaintPlanned: "Плановые работы",
      activeMaintEmergency: "Экстренные работы",
      scheduledMaint: "Запланировано",
      completedMaint: "Работы завершены",
      resolved: "Решён",
      investigating: "Расследование",
      identified: "Причина найдена",
      inProgress: "В процессе",
      scheduledState: "Запланировано",
      infra: "Инфраструктура",
      duration: "Продолжительность",
      minShort: "мин",
      hourShort: "ч",
      windowLabel: "Окно",
      dayUptime: "Доступность",
      maintTitlePlanned: "Плановые технические работы",
      maintTitleEmergency: "Экстренные технические работы",
      errorTitle: "Не удалось загрузить ленту статуса",
      errorSub: "Скоро попробуем снова.",
      unknown: "неизвестно",
      ago: function (n, u) {
        const map = { s: " сек", m: " мин", h: " ч", d: " дн" };
        return n + (map[u] || u) + " назад";
      },
      inTime: function (n, u) {
        const map = { s: " сек", m: " мин", h: " ч", d: " дн" };
        return "через " + n + (map[u] || u);
      },
      remaining: function (d) { return "осталось " + d; },
      noticesHeading: "Текущие и запланированные события"
    }
  };

  let lastData = null;
  let lastError = false;
  let isLoading = false;
  let activeTab = "status";
  let historyKind = "all";
  let historyService = "all";
  let pinnedBar = null;
  let lastWindowSize = visibleDaysCount();

  function lang() {
    return (window.TetravelisLang && window.TetravelisLang.get()) || "en";
  }

  function locale() {
    return lang() === "ru" ? "ru-RU" : "en-US";
  }

  function t() {
    return COPY[lang()] || COPY.en;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function visibleDaysCount() {
    const w = window.innerWidth || 1280;
    if (w <= 560) return 30;
    if (w <= 860) return 45;
    return 90;
  }

  function formatDuration(minutes) {
    const c = t();
    if (typeof minutes !== "number" || !isFinite(minutes) || minutes <= 0) return "";
    const rounded = Math.max(1, Math.round(minutes));
    if (rounded < 60) return rounded + " " + c.minShort;
    const h = Math.floor(rounded / 60);
    const m = rounded % 60;
    return m > 0 ? h + " " + c.hourShort + " " + m + " " + c.minShort : h + " " + c.hourShort;
  }

  function relativeTime(iso) {
    const c = t();
    if (!iso) return c.unknown;
    const diffSec = Math.round((Date.now() - Date.parse(iso)) / 1000);
    if (diffSec < 0) {
      const ahead = Math.abs(diffSec);
      if (ahead < 60) return c.inTime(ahead, "s");
      const m = Math.round(ahead / 60);
      if (m < 60) return c.inTime(m, "m");
      const h = Math.round(m / 60);
      if (h < 48) return c.inTime(h, "h");
      return c.inTime(Math.round(h / 24), "d");
    }
    if (diffSec < 60) return c.ago(diffSec, "s");
    const min = Math.round(diffSec / 60);
    if (min < 60) return c.ago(min, "m");
    const hrs = Math.round(min / 60);
    if (hrs < 48) return c.ago(hrs, "h");
    return c.ago(Math.round(hrs / 24), "d");
  }

  function formatDateLong(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    return d.toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function formatDateTimeRange(startIso, endIso) {
    if (!startIso) return "";
    const s = new Date(startIso);
    const optsDate = { day: "numeric", month: "long", year: "numeric" };
    const optsTime = { hour: "2-digit", minute: "2-digit" };
    const sDate = s.toLocaleDateString(locale(), optsDate);
    const sTime = s.toLocaleTimeString(locale(), optsTime);
    if (!endIso) return sDate + " · " + sTime;
    const e = new Date(endIso);
    const eDate = e.toLocaleDateString(locale(), optsDate);
    const eTime = e.toLocaleTimeString(locale(), optsTime);
    if (sDate === eDate) return sDate + " · " + sTime + " - " + eTime;
    return sDate + " " + sTime + " - " + eDate + " " + eTime;
  }

  function formatMonthHeading(iso) {
    const d = new Date(iso);
    const raw = d.toLocaleDateString(locale(), { month: "long", year: "numeric" });
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }

  function serviceLabel(id) {
    const c = t();
    if (c.serviceNames[id]) return c.serviceNames[id].name;
    if (SERVICE_META[id]) return SERVICE_META[id].name + " · " + SERVICE_META[id].role;
    if (id === "infrastructure") return c.infra;
    return id ? id.charAt(0).toUpperCase() + id.slice(1) : c.infra;
  }

  function serviceGlyph(id) {
    if (ICONS[id]) {
      return '<img src="' + ICONS[id] + '" alt="" width="28" height="28" />';
    }
    if (id === "dashboard") return DASHBOARD_SVG;
    return '<img src="assets/symbol.svg" alt="" width="28" height="28" />';
  }

  function buildCombinedEvents(data) {
    const out = [];
    for (const inc of data.active_incidents || []) {
      out.push({
        kind: "incident",
        service: inc.service || "infrastructure",
        status: inc.status || "identified",
        severity: inc.severity || "ERROR",
        code: inc.code || "",
        title: inc.title || "",
        reason: "",
        started_at: inc.started_at,
        ended_at: null,
        duration_min: inc.duration_min || null,
        active: true
      });
    }
    for (const m of data.active_maintenance || []) {
      out.push({
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        status: "active",
        code: "",
        title: m.mode === "emergency" ? "emergency" : "planned",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.ends_at,
        duration_min: m.duration_min || null,
        active: true
      });
    }
    for (const m of data.scheduled_maintenance || []) {
      out.push({
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        status: "scheduled",
        code: "",
        title: "scheduled",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.ends_at,
        duration_min: m.duration_min || null,
        active: false,
        scheduled: true
      });
    }
    for (const inc of data.recent_incidents || []) {
      out.push({
        kind: "incident",
        service: inc.service || "infrastructure",
        status: "resolved",
        severity: inc.severity || "ERROR",
        code: inc.code || "",
        title: inc.title || "",
        reason: "",
        started_at: inc.started_at,
        ended_at: inc.resolved_at || null,
        duration_min: inc.duration_min || null,
        active: false
      });
    }
    for (const m of data.maintenance_history || []) {
      if (m.status === "active") continue;
      out.push({
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        status: m.status || "completed",
        code: "",
        title: m.mode === "emergency" ? "emergency" : "planned",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.completed_at || m.ends_at || null,
        duration_min: m.duration_min || null,
        active: false
      });
    }
    out.sort(function (a, b) {
      return Date.parse(b.started_at || 0) - Date.parse(a.started_at || 0);
    });
    return out;
  }

  function eventDisplayTitle(ev) {
    const c = t();
    if (ev.kind === "maintenance") {
      if (ev.status === "scheduled") return c.scheduledMaint;
      return ev.mode === "emergency" ? c.maintTitleEmergency : c.maintTitlePlanned;
    }
    return ev.code ? ev.code + " · " + ev.title : ev.title;
  }

  function eventBadgeInfo(ev) {
    const c = t();
    if (ev.kind === "maintenance") {
      if (ev.status === "scheduled") return { cls: "scheduled", label: c.scheduledState };
      if (ev.status === "active") {
        return {
          cls: "maintenance",
          label: ev.mode === "emergency" ? c.activeMaintEmergency : c.activeMaintPlanned
        };
      }
      return { cls: "maintenance", label: c.completedMaint };
    }
    if (ev.status === "resolved") return { cls: "operational", label: c.resolved };
    const sevCls = ev.severity === "CRITICAL" ? "outage" : "degraded";
    return { cls: sevCls, label: ev.status === "investigating" ? c.investigating : c.identified };
  }

  function renderLegend() {
    const c = t();
    const el = document.getElementById("status-legend");
    if (!el) return;
    el.innerHTML = LEGEND_KEYS.map(function (key) {
      return (
        '<span class="stv2-legend-item">' +
          '<span class="stv2-dot ' + key + '" aria-hidden="true"></span>' +
          escapeHtml(c.status[key]) +
        "</span>"
      );
    }).join("");
  }

  function normalizeDays(svc) {
    if (Array.isArray(svc.days) && svc.days.length > 0) {
      return svc.days;
    }
    // Graceful fallback if feed is still v1.
    const bars = Array.isArray(svc.bars) ? svc.bars : [];
    return bars.map(function (b) {
      const dateStr = b.ts ? new Date(b.ts * 1000).toISOString().slice(0, 10) : "";
      return {
        date: dateStr,
        status: b.status || "operational",
        uptime_pct: b.status === "operational" ? 100 : (b.status === "maintenance" ? 100 : null),
        events: []
      };
    });
  }

  function renderRowHtml(svc, maxDays) {
    const c = t();
    const st = c.status[svc.status] ? svc.status : "degraded";
    const localName = c.serviceNames[svc.id] || SERVICE_META[svc.id] || { name: svc.name || svc.id, role: "" };
    const desc = c.desc[svc.id] || svc.description || "";
    const latency = typeof svc.latency_ms === "number" && svc.status === "operational" ? svc.latency_ms + " ms" : "";
    const uptimeVal =
      typeof svc.uptime_90d_pct === "number"
        ? svc.uptime_90d_pct
        : (typeof svc.uptime_pct === "number" ? svc.uptime_pct : null);
    const uptimeStr = uptimeVal !== null ? uptimeVal.toFixed(2) + "%" : "n/a";

    const allDays = normalizeDays(svc);
    const shown = allDays.slice(-maxDays);
    const pad = Math.max(0, maxDays - shown.length);

    let barsHtml = "";
    for (let i = 0; i < pad; i++) {
      barsHtml +=
        '<span class="stv2-bar no_data" data-empty="1" aria-label="' + escapeHtml(c.noData) + '"></span>';
    }
    for (let j = 0; j < shown.length; j++) {
      const day = shown[j];
      const dSt = c.status[day.status] ? day.status : "no_data";
      const payload = escapeHtml(JSON.stringify({ service: svc.id, day: day }));
      barsHtml +=
        '<button type="button" class="stv2-bar ' + dSt + '" data-bar="' + payload + '" ' +
        'aria-label="' + escapeHtml((day.date ? formatDateLong(day.date) + ": " : "") + c.status[dSt]) + '"></button>';
    }

    const schedChip = svc.scheduled_maintenance
      ? '<span class="stv2-sched-note">' + CLOCK_SVG + " " + escapeHtml(c.scheduledMaint + " · " + relativeTime(svc.scheduled_maintenance.started_at)) + "</span>"
      : "";

    return (
      '<div class="stv2-row stv2-svc-' + escapeHtml(svc.id) + '">' +
        '<div class="stv2-row-head">' +
          '<div class="stv2-row-id">' +
            '<span class="stv2-row-icon">' + serviceGlyph(svc.id) + "</span>" +
            '<div class="stv2-row-titles">' +
              '<div class="stv2-row-name">' +
                "<strong>" + escapeHtml(localName.name) + "</strong>" +
                (localName.role ? '<span class="stv2-row-role">' + escapeHtml(localName.role) + "</span>" : "") +
                schedChip +
              "</div>" +
              '<p class="stv2-row-desc">' + escapeHtml(desc) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="stv2-row-right">' +
            (latency ? '<span class="stv2-latency">' + escapeHtml(latency) + "</span>" : "") +
            '<span class="stv2-pill ' + st + '"><span class="stv2-dot ' + st + '" aria-hidden="true"></span>' + escapeHtml(c.status[st]) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="stv2-bars" style="grid-template-columns: repeat(' + maxDays + ', minmax(0, 1fr));">' +
          barsHtml +
        "</div>" +
        '<div class="stv2-axis">' +
          "<span>" + escapeHtml(c.daysAgo(maxDays)) + "</span>" +
          '<span class="stv2-axis-line" aria-hidden="true"></span>' +
          '<strong class="stv2-axis-pct">' + escapeHtml(uptimeStr) + " " + escapeHtml(c.uptime90) + "</strong>" +
          '<span class="stv2-axis-line" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(c.today) + "</span>" +
        "</div>" +
      "</div>"
    );
  }

  function renderNotices(data) {
    const c = t();
    const wrap = document.getElementById("active-notices");
    const items = [];

    for (const inc of data.active_incidents || []) {
      const sevCls = inc.severity === "CRITICAL" ? "outage" : "degraded";
      items.push(
        '<article class="stv2-notice ' + sevCls + '">' +
          '<div class="stv2-notice-head">' +
            '<span class="stv2-notice-icon ' + sevCls + '">' + ALERT_SVG + "</span>" +
            '<div class="stv2-notice-title">' +
              "<strong>" + escapeHtml(inc.code + " · " + inc.title) + "</strong>" +
              '<span class="stv2-notice-meta">' + escapeHtml(serviceLabel(inc.service) + " · " + formatDateTimeRange(inc.started_at, null)) + "</span>" +
            "</div>" +
            '<span class="stv2-pill ' + sevCls + '">' + escapeHtml(inc.status === "investigating" ? c.investigating : c.identified) + "</span>" +
          "</div>" +
        "</article>"
      );
    }

    for (const m of data.active_maintenance || []) {
      const isEm = m.mode === "emergency";
      const remMin = Math.max(1, Math.round((Date.parse(m.ends_at) - Date.now()) / 60000));
      items.push(
        '<article class="stv2-notice maintenance">' +
          '<div class="stv2-notice-head">' +
            '<span class="stv2-notice-icon maintenance">' + WRENCH_SVG + "</span>" +
            '<div class="stv2-notice-title">' +
              "<strong>" + escapeHtml(isEm ? c.maintTitleEmergency : c.maintTitlePlanned) + "</strong>" +
              '<span class="stv2-notice-meta">' +
                escapeHtml(serviceLabel(m.service) + " · " + formatDateTimeRange(m.started_at, m.ends_at) + " · " + c.remaining(formatDuration(remMin))) +
              "</span>" +
            "</div>" +
            '<span class="stv2-pill maintenance">' + escapeHtml(isEm ? c.activeMaintEmergency : c.activeMaintPlanned) + "</span>" +
          "</div>" +
          (m.reason ? '<p class="stv2-notice-body">' + escapeHtml(m.reason) + "</p>" : "") +
        "</article>"
      );
    }

    for (const m of data.scheduled_maintenance || []) {
      items.push(
        '<article class="stv2-notice scheduled">' +
          '<div class="stv2-notice-head">' +
            '<span class="stv2-notice-icon scheduled">' + CLOCK_SVG + "</span>" +
            '<div class="stv2-notice-title">' +
              "<strong>" + escapeHtml(c.scheduledMaint) + "</strong>" +
              '<span class="stv2-notice-meta">' +
                escapeHtml(serviceLabel(m.service) + " · " + formatDateTimeRange(m.started_at, m.ends_at) + " (" + formatDuration(m.duration_min) + ")") +
              "</span>" +
            "</div>" +
            '<span class="stv2-pill scheduled">' + escapeHtml(relativeTime(m.started_at)) + "</span>" +
          "</div>" +
          (m.reason ? '<p class="stv2-notice-body">' + escapeHtml(m.reason) + "</p>" : "") +
        "</article>"
      );
    }

    if (!items.length) {
      wrap.hidden = true;
      wrap.innerHTML = "";
    } else {
      wrap.hidden = false;
      wrap.innerHTML = items.join("");
    }
  }

  function renderServices(data) {
    const c = t();
    const maxDays = visibleDaysCount();
    const chip = document.getElementById("window-chip");
    if (chip) {
      chip.textContent = lang() === "ru" ? "История за " + maxDays + " дн." : maxDays + "-day uptime";
    }
    const list = Array.isArray(data.services) ? data.services : [];
    const bots = list.filter(function (s) { return (s.group || "bots") !== "platform"; });
    const platform = list.filter(function (s) { return s.group === "platform"; });

    let html = "";
    if (bots.length) {
      html +=
        '<div class="stv2-group">' +
          '<div class="stv2-group-head">' + escapeHtml(c.groups.bots) + "</div>" +
          '<div class="stv2-ledger">' + bots.map(function (s) { return renderRowHtml(s, maxDays); }).join("") + "</div>" +
        "</div>";
    }
    if (platform.length) {
      html +=
        '<div class="stv2-group">' +
          '<div class="stv2-group-head">' + escapeHtml(c.groups.platform) + "</div>" +
          '<div class="stv2-ledger">' + platform.map(function (s) { return renderRowHtml(s, maxDays); }).join("") + "</div>" +
        "</div>";
    }
    document.getElementById("services-ledger").innerHTML = html || '<div class="empty-state">' + escapeHtml(c.noData) + "</div>";
  }

  function renderEventCardHtml(ev) {
    const c = t();
    const badge = eventBadgeInfo(ev);
    const icon = ev.kind === "maintenance" ? (ev.status === "scheduled" ? CLOCK_SVG : WRENCH_SVG) : ALERT_SVG;
    const range = formatDateTimeRange(ev.started_at, ev.ended_at);
    const dur = ev.duration_min ? formatDuration(ev.duration_min) : "";
    return (
      '<article class="stv2-event-card">' +
        '<div class="stv2-event-top">' +
          '<div class="stv2-event-head">' +
            '<span class="stv2-event-icon ' + badge.cls + '">' + icon + "</span>" +
            "<h3>" + escapeHtml(eventDisplayTitle(ev)) + "</h3>" +
          "</div>" +
          '<span class="stv2-pill ' + badge.cls + '">' + escapeHtml(badge.label) + "</span>" +
        "</div>" +
        '<div class="stv2-event-meta">' +
          '<span class="stv2-svc-tag">' + escapeHtml(serviceLabel(ev.service)) + "</span>" +
          (range ? "<span>" + escapeHtml(range) + "</span>" : "") +
          (dur ? "<span>" + escapeHtml(c.duration + " · " + dur) + "</span>" : "") +
        "</div>" +
        (ev.reason ? '<p class="stv2-event-desc">' + escapeHtml(ev.reason) + "</p>" : "") +
      "</article>"
    );
  }

  function renderRecentUpdates(data) {
    const c = t();
    const el = document.getElementById("recent-updates");
    const recent = buildCombinedEvents(data).filter(function (ev) { return !ev.active && !ev.scheduled; }).slice(0, 5);
    if (!recent.length) {
      el.innerHTML = '<div class="empty-state">' + escapeHtml(c.noRecent) + "</div>";
      return;
    }
    el.innerHTML = recent.map(renderEventCardHtml).join("");
  }

  function syncServiceFilterOptions(data) {
    const c = t();
    const sel = document.getElementById("history-service-filter");
    if (!sel) return;
    const prev = historyService;
    const services = Array.isArray(data.services) ? data.services : [];
    let opts = '<option value="all">' + escapeHtml(c.allServices) + "</option>";
    for (const svc of services) {
      opts += '<option value="' + escapeHtml(svc.id) + '">' + escapeHtml(serviceLabel(svc.id)) + "</option>";
    }
    sel.innerHTML = opts;
    if (prev !== "all" && services.some(function (s) { return s.id === prev; })) {
      sel.value = prev;
    } else {
      historyService = "all";
      sel.value = "all";
    }
  }

  function renderHistory(data) {
    const c = t();
    const el = document.getElementById("history-timeline");
    const events = buildCombinedEvents(data).filter(function (ev) {
      if (historyKind !== "all" && ev.kind !== historyKind) return false;
      if (historyService !== "all" && ev.service !== historyService) return false;
      return true;
    });
    if (!events.length) {
      el.innerHTML = '<div class="empty-state">' + escapeHtml(c.noHistory) + "</div>";
      return;
    }
    const groups = [];
    const byMonth = {};
    for (const ev of events) {
      const mKey = ev.started_at ? ev.started_at.slice(0, 7) : "other";
      if (!byMonth[mKey]) {
        byMonth[mKey] = {
          label: ev.started_at ? formatMonthHeading(ev.started_at) : c.unknown,
          items: []
        };
        groups.push(byMonth[mKey]);
      }
      byMonth[mKey].items.push(ev);
    }
    el.innerHTML = groups.map(function (g) {
      return (
        '<div class="stv2-month">' +
          '<h3 class="stv2-month-title">' + escapeHtml(g.label) + "</h3>" +
          '<div class="stv2-month-list">' + g.items.map(renderEventCardHtml).join("") + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderStatus(data) {
    const c = t();
    const services = Array.isArray(data.services) ? data.services : [];
    const okCount = services.filter(function (s) { return s.status === "operational"; }).length;
    const schedCount = (data.scheduled_maintenance || []).length;
    const activeCount = (data.active_incidents || []).length + (data.active_maintenance || []).length;

    const uptimes = services
      .map(function (s) { return typeof s.uptime_90d_pct === "number" ? s.uptime_90d_pct : s.uptime_pct; })
      .filter(function (v) { return typeof v === "number" && isFinite(v); });
    const avgUptime = uptimes.length ? uptimes.reduce(function (a, b) { return a + b; }, 0) / uptimes.length : null;

    let overall = c.overall[data.overall] ? data.overall : "degraded";
    if (overall === "operational" && schedCount > 0) overall = "scheduled";

    document.getElementById("overall-banner").className = "stv2-hero " + overall;
    document.getElementById("overall-dot").className = "stv2-hero-dot " + overall;
    document.getElementById("overall-text").textContent = c.overall[overall];
    document.getElementById("overall-summary").textContent = c.summary(okCount, services.length, avgUptime, schedCount);
    document.getElementById("updated-at").textContent = c.updated(relativeTime(data.generated_at));

    const badge = document.getElementById("tab-active-badge");
    if (activeCount > 0) {
      badge.hidden = false;
      badge.textContent = String(activeCount);
    } else {
      badge.hidden = true;
    }

    const ageMin = data.generated_at ? (Date.now() - Date.parse(data.generated_at)) / 60000 : 999;
    const staleEl = document.getElementById("stale-warning");
    if (ageMin > 12) {
      staleEl.hidden = false;
      staleEl.textContent = c.stale(Math.round(ageMin));
    } else {
      staleEl.hidden = true;
    }

    renderNotices(data);
    renderServices(data);
    renderLegend();
    renderRecentUpdates(data);
    syncServiceFilterOptions(data);
    renderHistory(data);
  }

  function renderError() {
    const c = t();
    document.getElementById("overall-banner").className = "stv2-hero degraded";
    document.getElementById("overall-dot").className = "stv2-hero-dot degraded";
    document.getElementById("overall-text").textContent = c.errorTitle;
    document.getElementById("overall-summary").textContent = c.errorSub;
    document.getElementById("updated-at").textContent = c.errorSub;
  }

  function showPopover(target) {
    const raw = target.getAttribute("data-bar");
    if (!raw) return;
    let info;
    try { info = JSON.parse(raw); } catch (e) { return; }
    const day = info.day || {};
    const c = t();
    const st = c.status[day.status] ? day.status : "no_data";
    const pop = document.getElementById("stv2-popover");

    let eventsHtml = "";
    const evs = Array.isArray(day.events) ? day.events : [];
    if (evs.length) {
      eventsHtml = '<div class="stv2-pop-events">' + evs.map(function (ev) {
        const isMaint = ev.kind === "maintenance";
        const isEm = isMaint && ev.mode === "emergency";
        const title = isMaint
          ? (isEm ? c.maintTitleEmergency : c.maintTitlePlanned)
          : (ev.code ? ev.code + " · " + ev.title : ev.title);
        const range = formatDateTimeRange(ev.started_at, ev.ended_at);
        const dur = ev.duration_min ? formatDuration(ev.duration_min) : "";
        const done = ev.status === "completed" || ev.status === "resolved";
        const doneText = isMaint ? (done ? c.completedMaint : c.inProgress) : (done ? c.resolved : c.inProgress);
        return (
          '<div class="stv2-pop-ev">' +
            '<div class="stv2-pop-ev-title">' + (isMaint ? WRENCH_SVG : ALERT_SVG) + "<span>" + escapeHtml(title) + "</span></div>" +
            (range ? '<div class="stv2-pop-ev-meta">' + escapeHtml(range) + "</div>" : "") +
            (dur ? '<div class="stv2-pop-ev-meta">' + escapeHtml(c.duration + " · " + dur) + "</div>" : "") +
            (ev.reason ? '<div class="stv2-pop-ev-reason">' + escapeHtml(ev.reason) + "</div>" : "") +
            '<div class="stv2-pop-ev-state ' + (done ? "done" : "open") + '">' + (done ? CHECK_SVG + " " : "") + escapeHtml(doneText) + "</div>" +
          "</div>"
        );
      }).join("") + "</div>";
    }

    const uptimeLine =
      typeof day.uptime_pct === "number"
        ? '<span class="stv2-pop-pct">' + escapeHtml(day.uptime_pct.toFixed(2) + "%") + "</span>"
        : "";

    pop.innerHTML =
      '<div class="stv2-pop-date">' + escapeHtml(day.date ? formatDateLong(day.date) : c.unknown) + "</div>" +
      '<div class="stv2-pop-status">' +
        '<span class="stv2-dot ' + st + '" aria-hidden="true"></span>' +
        "<strong>" + escapeHtml(c.status[st]) + "</strong>" +
        uptimeLine +
      "</div>" +
      eventsHtml;

    pop.hidden = false;
    const rect = target.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const pad = 12;
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(pad, Math.min(window.innerWidth - popRect.width - pad, left));
    let top = rect.top - popRect.height - 10;
    if (top < pad) {
      top = rect.bottom + 10;
    }
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }

  function hidePopover() {
    const pop = document.getElementById("stv2-popover");
    if (pop) pop.hidden = true;
    pinnedBar = null;
  }

  function switchTab(name, updateHash) {
    activeTab = name === "history" ? "history" : "status";
    const tabStatus = document.getElementById("tab-status");
    const tabHistory = document.getElementById("tab-history");
    const viewStatus = document.getElementById("view-status");
    const viewHistory = document.getElementById("view-history");

    const isHist = activeTab === "history";
    tabStatus.classList.toggle("active", !isHist);
    tabStatus.setAttribute("aria-selected", String(!isHist));
    tabHistory.classList.toggle("active", isHist);
    tabHistory.setAttribute("aria-selected", String(isHist));
    viewStatus.hidden = isHist;
    viewHistory.hidden = !isHist;
    hidePopover();

    if (updateHash && window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + "#" + activeTab);
      } catch (e) {}
    }
  }

  function syncButton() {
    const c = t();
    const btn = document.getElementById("refresh-btn");
    btn.disabled = isLoading;
    btn.textContent = isLoading ? c.loading : c.refresh;
  }

  async function fetchJson(url, headers) {
    const resp = await fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), {
      cache: "no-store",
      headers: headers || {}
    });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    return await resp.json();
  }

  async function loadStatus() {
    isLoading = true;
    syncButton();
    try {
      let best = null;
      const results = await Promise.allSettled([
        fetchJson(RAW_URL),
        fetchJson(API_URL, { Accept: "application/vnd.github.raw+json" })
      ]);
      for (const r of results) {
        if (r.status === "fulfilled" && r.value && r.value.services) {
          if (!best || Date.parse(r.value.generated_at || 0) > Date.parse(best.generated_at || 0)) {
            best = r.value;
          }
        }
      }
      if (!best) throw new Error("Status feed unavailable");
      lastData = best;
      lastError = false;
      renderStatus(best);
    } catch (err) {
      lastError = true;
      renderError();
    } finally {
      isLoading = false;
      syncButton();
    }
  }

  // Event bindings
  document.getElementById("tab-status").addEventListener("click", function () { switchTab("status", true); });
  document.getElementById("tab-history").addEventListener("click", function () { switchTab("history", true); });
  document.getElementById("open-history-btn").addEventListener("click", function () {
    switchTab("history", true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("refresh-btn").addEventListener("click", loadStatus);

  document.querySelectorAll(".stv2-filter-btn[data-kind]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      historyKind = btn.getAttribute("data-kind") || "all";
      document.querySelectorAll(".stv2-filter-btn[data-kind]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      if (lastData) renderHistory(lastData);
    });
  });

  document.getElementById("history-service-filter").addEventListener("change", function (ev) {
    historyService = ev.target.value || "all";
    if (lastData) renderHistory(lastData);
  });

  const ledger = document.getElementById("services-ledger");
  ledger.addEventListener("pointerover", function (ev) {
    const bar = ev.target.closest && ev.target.closest(".stv2-bar[data-bar]");
    if (bar && ev.pointerType !== "touch") showPopover(bar);
  });
  ledger.addEventListener("pointerout", function (ev) {
    const bar = ev.target.closest && ev.target.closest(".stv2-bar[data-bar]");
    if (bar && !pinnedBar && ev.pointerType !== "touch") {
      const next = ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest(".stv2-bar[data-bar]");
      if (!next) hidePopover();
    }
  });
  ledger.addEventListener("focusin", function (ev) {
    const bar = ev.target.closest && ev.target.closest(".stv2-bar[data-bar]");
    if (bar) showPopover(bar);
  });
  ledger.addEventListener("focusout", function (ev) {
    const bar = ev.target.closest && ev.target.closest(".stv2-bar[data-bar]");
    if (bar && !pinnedBar) hidePopover();
  });
  ledger.addEventListener("click", function (ev) {
    const bar = ev.target.closest && ev.target.closest(".stv2-bar[data-bar]");
    if (!bar) return;
    if (pinnedBar === bar) {
      hidePopover();
    } else {
      pinnedBar = bar;
      showPopover(bar);
    }
  });
  document.addEventListener("click", function (ev) {
    if (pinnedBar && !ev.target.closest(".stv2-bar[data-bar]") && !ev.target.closest("#stv2-popover")) {
      hidePopover();
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") hidePopover();
  });
  window.addEventListener("scroll", function () {
    if (!document.getElementById("stv2-popover").hidden) hidePopover();
  }, { passive: true });
  window.addEventListener("resize", function () {
    hidePopover();
    const next = visibleDaysCount();
    if (next !== lastWindowSize && lastData) {
      lastWindowSize = next;
      renderServices(lastData);
    }
  });

  window.addEventListener("tv:langchange", function () {
    syncButton();
    renderLegend();
    if (lastData) {
      renderStatus(lastData);
    } else if (lastError) {
      renderError();
    } else {
      document.getElementById("overall-text").textContent = t().checking;
      document.getElementById("overall-summary").textContent = t().checkingSub;
      document.getElementById("updated-at").textContent = t().feedLoad;
    }
  });

  if (window.location.hash === "#history") {
    switchTab("history", false);
  }
  renderLegend();
  syncButton();
  loadStatus();
  setInterval(loadStatus, 60000);
})();
