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
    '<svg class="st-svg-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="16" rx="3"/>' +
      '<path d="M3 9h18"/>' +
      '<circle cx="7" cy="6.5" r=".7" fill="currentColor" stroke="none"/>' +
      '<circle cx="10" cy="6.5" r=".7" fill="currentColor" stroke="none"/>' +
      '<path d="M7 14h4M7 17h10"/>' +
    "</svg>";

  const CHECK_CIRCLE_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><path d="m8.5 12.2 2.4 2.4 4.8-4.9"/>' +
    "</svg>";

  const ALERT_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>' +
      '<path d="M12 9v4M12 17h.01"/>' +
    "</svg>";

  const WRENCH_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' +
    "</svg>";

  const CLOCK_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' +
    "</svg>";

  const BACK_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m15 18-6-6 6-6"/>' +
    "</svg>";

  const CHEV_RIGHT_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m9 18 6-6-6-6"/>' +
    "</svg>";

  const GROUP_CHEV_SVG =
    '<svg class="st-group-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m6 9 6 6 6-6"/>' +
    "</svg>";

  const DD_CHEV_UP_SVG =
    '<svg class="st-dropdown-chev-open" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m18 15-6-6-6 6"/>' +
    "</svg>";

  const LEGEND_KEYS = [
    "operational",
    "degraded",
    "partial_outage",
    "outage",
    "maintenance",
    "scheduled",
    "no_data"
  ];

  const COPY = {
    en: {
      status: {
        operational: "Operational",
        degraded: "Degraded performance",
        partial_outage: "Partial outage",
        outage: "Major outage",
        maintenance: "Maintenance",
        scheduled: "Scheduled maintenance",
        no_data: "No data"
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
        platform: "Web Platform"
      },
      services: {
        monitor: { name: "Sivrek", role: "Monitor" },
        economy: { name: "Avruni", role: "Economy" },
        events: { name: "Iskivu", role: "Events" },
        partners: { name: "Lynvok", role: "Partners" },
        dashboard: { name: "Web Dashboard & API", role: "Platform" }
      },
      desc: {
        monitor: "Analytics, moderation, role hygiene, and audit logs",
        partners: "Partnership tracking, scoring, and tier cards",
        economy: "Server currency, progression, shop, and profiles",
        events: "Event scheduling, RSVP, and seasonal workflows",
        dashboard: "Browser control panel, Discord OAuth, and invite links"
      },
      titles: {
        service_down: "Service temporarily unavailable",
        tunnel_down: "Dashboard tunnel connection interrupted",
        heartbeat_stale: "Service response delayed",
        gateway: "Discord gateway connection interruption",
        infra_load: "Elevated infrastructure load",
        disruption: "Service disruption",
        elevated_errors: "Elevated error rate detected",
        maint_planned: "Planned maintenance",
        maint_emergency: "Emergency maintenance",
        maint_scheduled: "Scheduled maintenance"
      },
      stages: {
        resolved: "Resolved",
        monitoring: "Monitoring",
        identified: "Identified",
        investigating: "Investigating",
        update: "Update",
        completed: "Completed",
        in_progress: "In progress",
        scheduled: "Scheduled"
      },
      messages: {
        investigating_service_down: "We are investigating a temporary service outage and working to bring it back online.",
        investigating_tunnel_down: "The web dashboard tunnel connection dropped. We are investigating and restoring access.",
        investigating_heartbeat_stale: "Monitoring detected delayed responses from the service. Checking connectivity and process health.",
        investigating_gateway: "The bot experienced a Discord gateway connection interruption. Monitoring automatic reconnection.",
        investigating_infra_load: "Elevated server resource usage was detected. Monitoring system stability.",
        investigating_disruption: "We are investigating a service disruption affecting normal operation.",
        investigating_elevated_errors: "Elevated error rates were detected. Investigating the root cause.",
        monitoring_default: "A mitigation is active and we continue monitoring service stability.",
        resolved_default: "All affected services are operating normally again. Thank you for your patience.",
        maint_completed: "Maintenance is complete and the service is operating normally again.",
        maint_started: "Service maintenance window has started for updates and restarts.",
        maint_scheduled: "Planned maintenance has been scheduled for this service."
      },
      impactLabels: {
        minor: "Minor impact",
        major: "Major outage",
        maintenance: "Planned maintenance",
        emergency: "Emergency maintenance"
      },
      updated: function (t) { return "Updated " + t; },
      stale: function (m) { return "Status feed has not updated for " + m + " minutes. Monitoring data may be delayed."; },
      uptimeWord: "uptime",
      daysAgo: function (n) { return n + " days ago"; },
      today: "Today",
      noData: "No data",
      allServices: "All services",
      noHistory: "No incidents or maintenance windows match the selected filter.",
      affectedComponents: "Affected components",
      updatesTitle: "Updates",
      viewAllUpdates: "View all updates",
      backToHistory: "Back to history",
      backToStatus: "Back to status",
      duration: "Duration",
      minShort: "min",
      hourShort: "h",
      earlier: function (d) { return d + " earlier"; },
      ago: function (n, u) { return n + u + " ago"; },
      inTime: function (n, u) { return "in " + n + u; },
      remaining: function (d) { return d + " remaining"; },
      notFoundTitle: "Event not found",
      notFoundBody: "This incident or maintenance window is outside the 90-day archive or no longer exists.",
      errorTitle: "Status unavailable",
      errorSub: "Unable to reach the live status feed. Retrying shortly.",
      unknown: "unknown",
      infra: "Infrastructure",
      ongoing: "Ongoing",
      clickDetails: "View details",
      noIssuesDay: "No incidents reported",
      monitoringStarted: function (d) { return "Monitoring started on " + d; },
      noTelemetryDay: "No telemetry recorded for this day",
      singleComponent: "1 component",
      plannedTag: "Planned",
      emergencyTag: "Emergency"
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
        platform: "Веб-платформа"
      },
      services: {
        monitor: { name: "Sivrek", role: "Мониторинг" },
        economy: { name: "Avruni", role: "Экономика" },
        events: { name: "Iskivu", role: "События" },
        partners: { name: "Lynvok", role: "Партнёрства" },
        dashboard: { name: "Веб-панель и API", role: "Платформа" }
      },
      desc: {
        monitor: "Аналитика, модерация, гигиена ролей и журнал аудита",
        partners: "Учёт партнёрств, скоринг активности и уровни",
        economy: "Валюта сервера, прогресс, магазин и профили",
        events: "Расписание событий, запись и сезонные механики",
        dashboard: "Браузерная панель управления, вход через Discord и приглашения"
      },
      titles: {
        service_down: "Сервис временно недоступен",
        tunnel_down: "Прервано соединение туннеля веб-панели",
        heartbeat_stale: "Задержка отклика сервиса",
        gateway: "Прерывание соединения с Discord Gateway",
        infra_load: "Повышенная нагрузка на инфраструктуру",
        disruption: "Сбой в работе сервиса",
        elevated_errors: "Повышенный уровень ошибок",
        maint_planned: "Плановые технические работы",
        maint_emergency: "Экстренные технические работы",
        maint_scheduled: "Запланированные технические работы"
      },
      stages: {
        resolved: "Решён",
        monitoring: "Мониторинг",
        identified: "Причина найдена",
        investigating: "Расследование",
        update: "Обновление",
        completed: "Работы завершены",
        in_progress: "В процессе",
        scheduled: "Запланировано"
      },
      messages: {
        investigating_service_down: "Зафиксирована временная недоступность сервиса. Восстанавливаем работу.",
        investigating_tunnel_down: "Потеряно соединение туннеля веб-панели. Проверяем канал и восстанавливаем доступ.",
        investigating_heartbeat_stale: "Мониторинг зафиксировал задержку отклика сервиса. Проверяем процесс и соединение.",
        investigating_gateway: "Зафиксировано прерывание соединения с Discord Gateway. Отслеживаем автоматическое переподключение.",
        investigating_infra_load: "Отмечена повышенная нагрузка на ресурсы сервера. Следим за стабильностью.",
        investigating_disruption: "Разбираемся со сбоем, затронувшим штатную работу сервиса.",
        investigating_elevated_errors: "Зафиксирован повышенный уровень ошибок. Ищем причину.",
        monitoring_default: "Исправление применено, продолжаем наблюдать за стабильностью сервиса.",
        resolved_default: "Все затронутые сервисы снова работают штатно. Спасибо за ожидание.",
        maint_completed: "Технические работы завершены, сервис снова работает в обычном режиме.",
        maint_started: "Началось окно технических работ для обновления и перезапуска сервиса.",
        maint_scheduled: "Запланировано окно технических работ для этого сервиса."
      },
      impactLabels: {
        minor: "Ограниченная работа",
        major: "Серьёзный сбой",
        maintenance: "Плановые работы",
        emergency: "Экстренные работы"
      },
      updated: function (t) { return "Обновлено " + t; },
      stale: function (m) { return "Лента статуса не обновлялась " + m + " мин. Данные мониторинга могут запаздывать."; },
      uptimeWord: "доступность",
      daysAgo: function (n) { return n + " дн. назад"; },
      today: "Сегодня",
      noData: "Нет данных",
      allServices: "Все сервисы",
      noHistory: "По выбранному фильтру инцидентов и техработ не найдено.",
      affectedComponents: "Затронутые сервисы",
      updatesTitle: "Обновления",
      viewAllUpdates: "Ко всем обновлениям",
      backToHistory: "К истории событий",
      backToStatus: "К статусу",
      duration: "Продолжительность",
      minShort: "мин",
      hourShort: "ч",
      earlier: function (d) { return d + " ранее"; },
      ago: function (n, u) {
        const map = { s: " сек", m: " мин", h: " ч", d: " дн" };
        return n + (map[u] || u) + " назад";
      },
      inTime: function (n, u) {
        const map = { s: " сек", m: " мин", h: " ч", d: " дн" };
        return "через " + n + (map[u] || u);
      },
      remaining: function (d) { return "осталось " + d; },
      notFoundTitle: "Событие не найдено",
      notFoundBody: "Этот инцидент или техработы вышли за пределы 90-дневного архива или не существуют.",
      errorTitle: "Статус недоступен",
      errorSub: "Не удалось получить свежие данные. Скоро попробуем снова.",
      unknown: "неизвестно",
      infra: "Инфраструктура",
      ongoing: "Идёт сейчас",
      clickDetails: "Подробнее",
      noIssuesDay: "Сбоев не зафиксировано",
      monitoringStarted: function (d) { return "Мониторинг запущен " + d; },
      noTelemetryDay: "За этот день данные мониторинга отсутствуют",
      singleComponent: "1 сервис",
      plannedTag: "Плановые",
      emergencyTag: "Экстренные"
    }
  };

  let lastData = null;
  let lastError = false;
  let isLoading = false;
  let historyKind = "all";
  let historyService = "all";
  const collapsedGroups = { bots: false, platform: false };
  let lastListView = "status";
  let pinnedBar = null;
  let hidePopoverTimer = null;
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

  function timezoneName(date) {
    try {
      const parts = new Intl.DateTimeFormat(locale(), { timeZoneName: "long" }).formatToParts(date || new Date());
      const tz = parts.find(function (p) { return p.type === "timeZoneName"; });
      if (tz && tz.value) return tz.value;
    } catch (e) {}
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";
    } catch (e) {
      return "Local time";
    }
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

  function formatDelta(fromIso, toIso) {
    const c = t();
    const diffMin = Math.max(1, Math.round(Math.abs(Date.parse(toIso) - Date.parse(fromIso)) / 60000));
    return c.earlier(formatDuration(diffMin));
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
    return d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function formatDateMedium(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    return d.toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function toLocalDateKey(dateOrIso) {
    const d = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);
    if (!isFinite(d.getTime())) return "";
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function localDaysOverlapping(startIso, endIso, minKey, maxKey) {
    if (!startIso) return [];
    const sDate = new Date(startIso);
    if (!isFinite(sDate.getTime())) return [];
    const eDate = endIso ? new Date(endIso) : new Date();
    const endMs = isFinite(eDate.getTime()) ? Math.max(sDate.getTime(), eDate.getTime()) : sDate.getTime();
    const cur = new Date(sDate.getFullYear(), sDate.getMonth(), sDate.getDate());
    const endObj = new Date(endMs);
    const last = new Date(endObj.getFullYear(), endObj.getMonth(), endObj.getDate());
    const out = [];
    while (cur <= last) {
      const key = toLocalDateKey(cur);
      if ((!minKey || key >= minKey) && (!maxKey || key <= maxKey)) {
        out.push(key);
      }
      cur.setDate(cur.getDate() + 1);
    }
    return out;
  }

  function formatPeriodRange(daysCount) {
    const end = new Date();
    const start = new Date(end.getTime() - daysCount * 86400000);
    const fmt = function (d) {
      const raw = d.toLocaleDateString(locale(), { month: "short", year: "numeric" }).replace(".", "");
      return raw.charAt(0).toUpperCase() + raw.slice(1);
    };
    return fmt(start) + " - " + fmt(end);
  }

  function formatLocalDateTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleString(locale(), {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function formatLocalTimeOnly(iso) {
    if (!iso) return "";
    return new Date(iso).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
  }

  function formatLocalRangeShort(startIso, endIso) {
    if (!startIso) return "";
    const s = new Date(startIso);
    const sDate = s.toLocaleDateString(locale(), { month: "short", day: "numeric" });
    const sTime = s.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
    if (!endIso) return sDate + ", " + sTime;
    const e = new Date(endIso);
    const eDate = e.toLocaleDateString(locale(), { month: "short", day: "numeric" });
    const eTime = e.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
    if (sDate === eDate) return sDate + ", " + sTime + " - " + eTime;
    return sDate + ", " + sTime + " - " + eDate + ", " + eTime;
  }

  function formatTzTimestamp(iso, extraSuffix) {
    if (!iso) return "";
    const d = new Date(iso);
    const tz = timezoneName(d);
    const text = formatLocalDateTime(iso);
    const suffix = extraSuffix ? ' <span class="st-tz-rel">(' + escapeHtml(extraSuffix) + ")</span>" : "";
    return (
      '<span class="st-tz-time" tabindex="0" data-tz="' + escapeHtml(tz) + '" aria-label="' + escapeHtml(text + " (" + tz + ")") + '">' +
        escapeHtml(text) +
      "</span>" + suffix
    );
  }

  function formatMonthHeading(iso) {
    const d = new Date(iso);
    const raw = d.toLocaleDateString(locale(), { month: "long", year: "numeric" });
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }

  function serviceInfo(id) {
    const c = t();
    if (c.services[id]) return c.services[id];
    if (id === "infrastructure") return { name: c.infra, role: "" };
    return { name: id ? id.charAt(0).toUpperCase() + id.slice(1) : c.infra, role: "" };
  }

  function servicePlainLabel(id) {
    const info = serviceInfo(id);
    return info.role && id !== "dashboard" ? info.name + " · " + info.role : info.name;
  }

  function serviceGlyph(id) {
    if (ICONS[id]) {
      return '<img src="' + ICONS[id] + '" alt="" width="28" height="28" />';
    }
    if (id === "dashboard") return DASHBOARD_SVG;
    return '<img src="assets/symbol.svg" alt="" width="28" height="28" />';
  }

  function eventTitle(ev) {
    const c = t();
    if (ev.kind === "maintenance") {
      if (ev.status === "scheduled") return c.titles.maint_scheduled;
      return ev.mode === "emergency" ? c.titles.maint_emergency : c.titles.maint_planned;
    }
    if (ev.title_key && c.titles[ev.title_key]) {
      return c.titles[ev.title_key];
    }
    return ev.title || c.titles.disruption;
  }

  function updateMessageText(u) {
    const c = t();
    if (u.message_key && c.messages[u.message_key]) {
      return c.messages[u.message_key];
    }
    return u.message || "";
  }

  function eventHash(ev) {
    const kind = ev.kind === "maintenance" ? "maintenance" : "incident";
    const id = ev.id || ev.code || "";
    return id ? "#" + kind + "/" + encodeURIComponent(id) : "#history";
  }

  function eventColorClass(ev) {
    if (ev.kind === "maintenance") {
      if (ev.status === "scheduled") return "scheduled";
      return "maintenance";
    }
    if (ev.status === "resolved") return "operational";
    if (ev.impact === "major" || ev.severity === "CRITICAL") return "outage";
    return "degraded";
  }

  function eventImpactClass(ev) {
    if (ev.kind === "maintenance") {
      if (ev.status === "scheduled") return "scheduled";
      return "maintenance";
    }
    if (ev.impact === "major") return "outage";
    return "degraded";
  }

  function eventSummaryLine(ev) {
    const c = t();
    const updates = Array.isArray(ev.updates) ? ev.updates : [];
    if (ev.kind === "maintenance" && ev.reason) return ev.reason;
    if (updates.length) return updateMessageText(updates[0]);
    if (ev.status === "resolved") return c.messages.resolved_default;
    return c.messages.investigating_disruption;
  }

  function buildCombinedEvents(data) {
    const out = [];
    const seen = {};
    function push(item) {
      const key = item.kind + ":" + (item.id || item.started_at);
      if (seen[key]) return;
      seen[key] = true;
      out.push(item);
    }
    for (const inc of data.active_incidents || []) {
      const id = inc.id || inc.code || "";
      push({
        id: id,
        kind: "incident",
        service: inc.service || "infrastructure",
        affected_components: Array.isArray(inc.affected_components) && inc.affected_components.length ? inc.affected_components : [inc.service || "infrastructure"],
        status: inc.status || "identified",
        severity: inc.severity || "ERROR",
        impact: inc.impact || (inc.severity === "CRITICAL" ? "minor" : "minor"),
        code: inc.code || id,
        title: inc.title || "",
        title_key: inc.title_key || null,
        reason: "",
        started_at: inc.started_at,
        ended_at: null,
        duration_min: inc.duration_min || null,
        updates: Array.isArray(inc.updates) ? inc.updates : [],
        active: true
      });
    }
    for (const m of data.active_maintenance || []) {
      const id = m.code || (m.id ? "MAINT-" + m.id : "MAINT-" + Date.parse(m.started_at || 0));
      push({
        id: id,
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        affected_components: Array.isArray(m.affected_components) && m.affected_components.length ? m.affected_components : [m.service || "infrastructure"],
        status: "active",
        impact: "maintenance",
        code: id,
        title: "",
        title_key: m.mode === "emergency" ? "maint_emergency" : "maint_planned",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.ends_at,
        duration_min: m.duration_min || null,
        updates: Array.isArray(m.updates) ? m.updates : [],
        active: true
      });
    }
    for (const m of data.scheduled_maintenance || []) {
      const id = m.code || (m.id ? "MAINT-" + m.id : "MAINT-" + Date.parse(m.started_at || 0));
      push({
        id: id,
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        affected_components: Array.isArray(m.affected_components) && m.affected_components.length ? m.affected_components : [m.service || "infrastructure"],
        status: "scheduled",
        impact: "maintenance",
        code: id,
        title: "",
        title_key: "maint_scheduled",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.ends_at,
        duration_min: m.duration_min || null,
        updates: Array.isArray(m.updates) ? m.updates : [],
        active: false,
        scheduled: true
      });
    }
    for (const inc of data.recent_incidents || []) {
      const id = inc.id || inc.code || "";
      push({
        id: id,
        kind: "incident",
        service: inc.service || "infrastructure",
        affected_components: Array.isArray(inc.affected_components) && inc.affected_components.length ? inc.affected_components : [inc.service || "infrastructure"],
        status: "resolved",
        severity: inc.severity || "ERROR",
        impact: inc.impact || "minor",
        code: inc.code || id,
        title: inc.title || "",
        title_key: inc.title_key || null,
        reason: "",
        started_at: inc.started_at,
        ended_at: inc.resolved_at || null,
        duration_min: inc.duration_min || null,
        updates: Array.isArray(inc.updates) ? inc.updates : [],
        active: false
      });
    }
    for (const m of data.maintenance_history || []) {
      if (m.status === "active") continue;
      const id = m.code || (m.id ? "MAINT-" + m.id : "MAINT-" + Date.parse(m.started_at || 0));
      push({
        id: id,
        kind: "maintenance",
        mode: m.mode || "planned",
        service: m.service || "infrastructure",
        affected_components: Array.isArray(m.affected_components) && m.affected_components.length ? m.affected_components : [m.service || "infrastructure"],
        status: m.status || "completed",
        impact: "maintenance",
        code: id,
        title: "",
        title_key: m.mode === "emergency" ? "maint_emergency" : "maint_planned",
        reason: m.reason || "",
        started_at: m.started_at,
        ended_at: m.completed_at || m.ends_at || null,
        duration_min: m.duration_min || null,
        updates: Array.isArray(m.updates) ? m.updates : [],
        active: false
      });
    }
    out.sort(function (a, b) {
      return Date.parse(b.started_at || 0) - Date.parse(a.started_at || 0);
    });
    return out;
  }

  function findEvent(data, kind, id) {
    const target = decodeURIComponent(id || "").toUpperCase();
    const list = buildCombinedEvents(data);
    return list.find(function (ev) {
      return ev.kind === kind && (String(ev.id).toUpperCase() === target || String(ev.code).toUpperCase() === target);
    }) || null;
  }

  function parseRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw || raw === "status") return { view: "status" };
    if (raw === "history") return { view: "history" };
    const incMatch = raw.match(/^incident\/(.+)$/);
    if (incMatch) return { view: "detail", kind: "incident", id: incMatch[1] };
    const maintMatch = raw.match(/^maintenance\/(.+)$/);
    if (maintMatch) return { view: "detail", kind: "maintenance", id: maintMatch[1] };
    return { view: "status" };
  }

  function applyRoute() {
    const route = parseRoute();
    hidePopover(true);
    const vStatus = document.getElementById("view-status");
    const vHistory = document.getElementById("view-history");
    const vDetail = document.getElementById("view-detail");

    vStatus.hidden = route.view !== "status";
    vHistory.hidden = route.view !== "history";
    vDetail.hidden = route.view !== "detail";

    if (route.view === "status") {
      lastListView = "status";
    } else if (route.view === "history") {
      lastListView = "history";
      if (lastData) renderHistory(lastData);
    } else if (route.view === "detail") {
      if (lastData) {
        renderDetail(lastData, route.kind, route.id);
      } else {
        document.getElementById("detail-content").innerHTML = '<div class="st-empty">' + escapeHtml(t().unknown) + "</div>";
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function normalizeDays(svc) {
    if (Array.isArray(svc.days) && svc.days.length > 0) return svc.days;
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

  function renderLegend() {
    const c = t();
    const el = document.getElementById("status-legend");
    if (!el) return;
    el.innerHTML = LEGEND_KEYS.map(function (key) {
      return (
        '<span class="st-legend-item">' +
          '<span class="st-dot ' + key + '" aria-hidden="true"></span>' +
          escapeHtml(c.status[key]) +
        "</span>"
      );
    }).join("");
  }

  const DAY_RANK = {
    no_data: -1,
    operational: 0,
    scheduled: 1,
    maintenance: 2,
    degraded: 3,
    partial_outage: 4,
    outage: 5
  };

  function buildLocalDays(svc, data) {
    const rawDays = normalizeDays(svc);
    const todayLocal = new Date();
    const todayMidnight = new Date(todayLocal.getFullYear(), todayLocal.getMonth(), todayLocal.getDate());
    const slots = [];
    const byKey = {};
    for (let i = 89; i >= 0; i--) {
      const d = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate() - i);
      const key = toLocalDateKey(d);
      const slot = {
        date: key,
        status: "no_data",
        uptime_pct: null,
        events: [],
        _backendEventsCount: 0,
        _shiftedTargets: {}
      };
      slots.push(slot);
      byKey[key] = slot;
    }
    const minKey = slots[0].date;
    const maxKey = slots[slots.length - 1].date;

    const eventMap = {};
    function registerEvent(ev, originDate) {
      if (!ev || ev.scheduled || ev.status === "scheduled") return;
      const evId = (ev.kind || "incident") + ":" + (ev.id || ev.code || ev.started_at || "");
      if (!eventMap[evId]) {
        eventMap[evId] = { ev: ev, origins: {} };
      }
      if (originDate) {
        eventMap[evId].origins[originDate] = true;
      }
    }

    for (let i = 0; i < rawDays.length; i++) {
      const raw = rawDays[i];
      if (!raw || !raw.date) continue;
      const slot = byKey[raw.date];
      const evs = Array.isArray(raw.events) ? raw.events : [];
      if (slot) {
        slot.status = raw.status || "no_data";
        slot.uptime_pct = typeof raw.uptime_pct === "number" ? raw.uptime_pct : null;
        slot._backendEventsCount = evs.length;
      }
      for (let j = 0; j < evs.length; j++) {
        registerEvent(evs[j], raw.date);
      }
    }

    if (byKey[maxKey] && byKey[maxKey].status === "no_data" && svc.status) {
      byKey[maxKey].status = svc.status;
      byKey[maxKey].uptime_pct = (svc.status === "operational" || svc.status === "maintenance") ? 100 : null;
    }

    if (data) {
      const combined = buildCombinedEvents(data);
      for (let i = 0; i < combined.length; i++) {
        const ev = combined[i];
        if (ev.service === svc.id) {
          registerEvent(ev, null);
        }
      }
    }

    const evEntries = Object.keys(eventMap);
    for (let i = 0; i < evEntries.length; i++) {
      const entry = eventMap[evEntries[i]];
      const ev = entry.ev;
      const targetKeys = localDaysOverlapping(ev.started_at, ev.ended_at, minKey, maxKey);
      for (let j = 0; j < targetKeys.length; j++) {
        const tk = targetKeys[j];
        if (byKey[tk]) {
          byKey[tk].events.push(ev);
        }
      }
      const originKeys = Object.keys(entry.origins);
      for (let j = 0; j < originKeys.length; j++) {
        const ok = originKeys[j];
        if (byKey[ok] && targetKeys.indexOf(ok) === -1) {
          for (let k = 0; k < targetKeys.length; k++) {
            byKey[ok]._shiftedTargets[targetKeys[k]] = true;
          }
        }
      }
    }

    // Reconcile days whose backend events all shifted to a different local calendar day.
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (slot._backendEventsCount > 0 && slot.events.length === 0) {
        const shiftedKeys = Object.keys(slot._shiftedTargets);
        if (shiftedKeys.length && typeof slot.uptime_pct === "number" && slot.uptime_pct < 100) {
          for (let j = 0; j < shiftedKeys.length; j++) {
            const targetSlot = byKey[shiftedKeys[j]];
            if (!targetSlot) continue;
            if (typeof targetSlot.uptime_pct !== "number" || slot.uptime_pct < targetSlot.uptime_pct) {
              targetSlot.uptime_pct = slot.uptime_pct;
            }
          }
        }
        slot.status = "operational";
        slot.uptime_pct = 100;
      }
    }

    // Ensure every day with local events reflects at least the worst severity of its events.
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (!slot.events.length) continue;
      let worst = slot.status || "no_data";
      for (let j = 0; j < slot.events.length; j++) {
        const ev = slot.events[j];
        const evSt = ev.kind === "maintenance"
          ? "maintenance"
          : (ev.impact === "major" || ev.severity === "CRITICAL" ? "outage" : "degraded");
        if ((DAY_RANK[evSt] || 0) > (DAY_RANK[worst] || -1)) {
          worst = evSt;
        }
      }
      slot.status = worst;
      if (worst === "maintenance" && typeof slot.uptime_pct !== "number") {
        slot.uptime_pct = 100;
      }
    }

    let monitoringStart = null;
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].status !== "no_data") {
        monitoringStart = slots[i].date;
        break;
      }
    }

    const days = slots.map(function (s) {
      return {
        date: s.date,
        status: s.status,
        uptime_pct: s.uptime_pct,
        events: s.events
      };
    });
    return { days: days, monitoringStart: monitoringStart };
  }

  function renderRowHtml(svc, maxDays, data) {
    const c = t();
    const st = c.status[svc.status] ? svc.status : "degraded";
    const info = serviceInfo(svc.id);
    const latency = typeof svc.latency_ms === "number" && svc.status === "operational" ? svc.latency_ms + " ms" : "";
    const uptimeVal =
      typeof svc.uptime_90d_pct === "number"
        ? svc.uptime_90d_pct
        : (typeof svc.uptime_pct === "number" ? svc.uptime_pct : null);
    const uptimeStr = uptimeVal !== null ? uptimeVal.toFixed(2) + "%" : "n/a";

    const localModel = buildLocalDays(svc, data);
    const allDays = localModel.days;
    const monitoringStart = localModel.monitoringStart;
    const shown = allDays.slice(-maxDays);
    const pad = Math.max(0, maxDays - shown.length);

    let barsHtml = "";
    for (let i = 0; i < pad; i++) {
      const padPayload = escapeHtml(JSON.stringify({
        service: svc.id,
        day: { date: "", status: "no_data", uptime_pct: null, events: [] },
        monitoringStart: monitoringStart
      }));
      barsHtml +=
        '<button type="button" class="st-bar no_data" data-bar="' + padPayload + '" ' +
        'aria-label="' + escapeHtml(c.status.no_data) + '"></button>';
    }
    for (let j = 0; j < shown.length; j++) {
      const day = shown[j];
      const dSt = c.status[day.status] ? day.status : "no_data";
      const payload = escapeHtml(JSON.stringify({
        service: svc.id,
        day: day,
        monitoringStart: monitoringStart
      }));
      barsHtml +=
        '<button type="button" class="st-bar ' + dSt + '" data-bar="' + payload + '" ' +
        'aria-label="' + escapeHtml((day.date ? formatDateLong(day.date) + ": " : "") + c.status[dSt]) + '"></button>';
    }

    const schedTag = svc.scheduled_maintenance
      ? '<a class="st-sched-link" href="#maintenance/' + encodeURIComponent(svc.scheduled_maintenance.code || "") + '">' +
          CLOCK_SVG + " " + escapeHtml(c.titles.maint_scheduled + " · " + relativeTime(svc.scheduled_maintenance.started_at)) +
        "</a>"
      : "";

    return (
      '<div class="st-row st-svc-' + escapeHtml(svc.id) + '">' +
        '<div class="st-row-head">' +
          '<div class="st-row-id">' +
            '<span class="st-row-icon">' + serviceGlyph(svc.id) + "</span>" +
            '<div class="st-row-title">' +
              '<span class="st-bot-name">' + escapeHtml(info.name) + "</span>" +
              (info.role ? '<span class="st-bot-role">' + escapeHtml(info.role) + "</span>" : "") +
              schedTag +
            "</div>" +
          "</div>" +
          '<div class="st-row-meta">' +
            (latency ? '<span class="st-latency">' + escapeHtml(latency) + "</span>" : "") +
            '<span class="st-state ' + st + '"><span class="st-dot ' + st + '" aria-hidden="true"></span>' + escapeHtml(c.status[st]) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="st-bars" style="grid-template-columns: repeat(' + maxDays + ', minmax(0, 1fr));">' +
          barsHtml +
        "</div>" +
        '<div class="st-axis">' +
          "<span>" + escapeHtml(c.daysAgo(maxDays)) + "</span>" +
          '<span class="st-axis-pct">' + escapeHtml(uptimeStr + " " + c.uptimeWord) + "</span>" +
          "<span>" + escapeHtml(c.today) + "</span>" +
        "</div>" +
      "</div>"
    );
  }

  function renderNotices(data) {
    const c = t();
    const wrap = document.getElementById("active-notices");
    const items = buildCombinedEvents(data).filter(function (ev) { return ev.active || ev.scheduled; });
    if (!items.length) {
      wrap.hidden = true;
      wrap.innerHTML = "";
      return;
    }
    wrap.hidden = false;
    wrap.innerHTML = items.map(function (ev) {
      const cls = eventImpactClass(ev);
      const icon = ev.kind === "maintenance" ? (ev.scheduled ? CLOCK_SVG : WRENCH_SVG) : ALERT_SVG;
      const metaParts = [servicePlainLabel(ev.service)];
      if (ev.scheduled) {
        metaParts.push(formatLocalRangeShort(ev.started_at, ev.ended_at));
        metaParts.push(relativeTime(ev.started_at));
      } else if (ev.kind === "maintenance" && ev.ended_at) {
        const remMin = Math.max(1, Math.round((Date.parse(ev.ended_at) - Date.now()) / 60000));
        metaParts.push(c.remaining(formatDuration(remMin)));
      } else {
        metaParts.push(c.ongoing);
      }
      return (
        '<a href="' + escapeHtml(eventHash(ev)) + '" class="st-notice-row ' + cls + '">' +
          '<span class="st-notice-accent ' + cls + '" aria-hidden="true"></span>' +
          '<span class="st-notice-ico ' + cls + '">' + icon + "</span>" +
          '<span class="st-notice-body">' +
            "<strong>" + escapeHtml(eventTitle(ev)) + "</strong>" +
            '<span class="st-notice-meta">' + escapeHtml(metaParts.join(" · ")) + "</span>" +
          "</span>" +
          '<span class="st-notice-go">' + CHEV_RIGHT_SVG + "</span>" +
        "</a>"
      );
    }).join("");
  }

  function renderServices(data) {
    const c = t();
    const maxDays = visibleDaysCount();
    const periodText = formatPeriodRange(maxDays);
    const pr = document.getElementById("period-range");
    const hpr = document.getElementById("history-period-range");
    if (pr) pr.textContent = periodText;
    if (hpr) hpr.textContent = periodText;

    const list = Array.isArray(data.services) ? data.services : [];
    const bots = list.filter(function (s) { return (s.group || "bots") !== "platform"; });
    const platform = list.filter(function (s) { return s.group === "platform"; });

    function renderGroup(key, title, rows) {
      if (!rows.length) return "";
      const isCollapsed = Boolean(collapsedGroups[key]);
      return (
        '<div class="st-group" data-group="' + key + '">' +
          '<button type="button" class="st-group-toggle" data-group-toggle="' + key + '" aria-expanded="' + (isCollapsed ? "false" : "true") + '">' +
            '<span class="st-group-title">' + escapeHtml(title) + "</span>" +
            GROUP_CHEV_SVG +
          "</button>" +
          '<div class="st-group-rows" data-group-body="' + key + '"' + (isCollapsed ? " hidden" : "") + ">" +
            rows.map(function (s) { return renderRowHtml(s, maxDays, data); }).join("") +
          "</div>" +
        "</div>"
      );
    }

    const html =
      renderGroup("bots", c.groups.bots, bots) +
      renderGroup("platform", c.groups.platform, platform);
    document.getElementById("services-ledger").innerHTML = html || '<div class="st-empty">' + escapeHtml(c.noData) + "</div>";
  }

  function renderServiceDropdownContent(id) {
    if (id === "all") {
      return '<span class="st-dd-name">' + escapeHtml(t().allServices) + "</span>";
    }
    const info = serviceInfo(id);
    return (
      '<span class="st-dd-item st-svc-' + escapeHtml(id) + '">' +
        '<span class="st-dd-icon">' + serviceGlyph(id) + "</span>" +
        '<span class="st-dd-name">' + escapeHtml(info.name) + "</span>" +
        (info.role ? '<span class="st-dd-role">' + escapeHtml(info.role) + "</span>" : "") +
      "</span>"
    );
  }

  function closeServiceDropdown() {
    const btn = document.getElementById("history-service-btn");
    const menu = document.getElementById("history-service-menu");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
  }

  function syncServiceFilterOptions(data) {
    const labelEl = document.getElementById("history-service-label");
    const menuEl = document.getElementById("history-service-menu");
    if (!labelEl || !menuEl) return;
    const services = Array.isArray(data.services) ? data.services : [];
    if (historyService !== "all" && !services.some(function (s) { return s.id === historyService; })) {
      historyService = "all";
    }
    labelEl.innerHTML = renderServiceDropdownContent(historyService);

    const others = [];
    if (historyService !== "all") others.push("all");
    for (const svc of services) {
      if (svc.id !== historyService) others.push(svc.id);
    }

    let optsHtml =
      '<button type="button" role="option" class="st-dropdown-opt is-selected is-first"' +
      ' data-svc="' + escapeHtml(historyService) + '" aria-selected="true">' +
        renderServiceDropdownContent(historyService) +
        DD_CHEV_UP_SVG +
      "</button>";
    if (others.length) {
      optsHtml += '<div class="st-dropdown-divider" role="separator"></div>';
      for (const id of others) {
        optsHtml +=
          '<button type="button" role="option" class="st-dropdown-opt"' +
          ' data-svc="' + escapeHtml(id) + '" aria-selected="false">' +
            renderServiceDropdownContent(id) +
          "</button>";
      }
    }
    menuEl.innerHTML = optsHtml;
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
      el.innerHTML = '<div class="st-empty">' + escapeHtml(c.noHistory) + "</div>";
      return;
    }

    const months = [];
    const byMonth = {};
    for (const ev of events) {
      const mKey = ev.started_at ? ev.started_at.slice(0, 7) : "other";
      if (!byMonth[mKey]) {
        byMonth[mKey] = {
          label: ev.started_at ? formatMonthHeading(ev.started_at) : c.unknown,
          days: [],
          dayMap: {}
        };
        months.push(byMonth[mKey]);
      }
      const dObj = ev.started_at ? new Date(ev.started_at) : new Date();
      const dKey = dObj.getFullYear() + "-" + (dObj.getMonth() + 1) + "-" + dObj.getDate();
      if (!byMonth[mKey].dayMap[dKey]) {
        const dayGroup = {
          num: dObj.getDate(),
          weekday: dObj.toLocaleDateString(locale(), { weekday: "short" }).replace(".", ""),
          items: []
        };
        byMonth[mKey].dayMap[dKey] = dayGroup;
        byMonth[mKey].days.push(dayGroup);
      }
      byMonth[mKey].dayMap[dKey].items.push(ev);
    }

    el.innerHTML = months.map(function (m) {
      const daysHtml = m.days.map(function (day) {
        const rowsHtml = day.items.map(function (ev) {
          const barCls = eventColorClass(ev);
          const timeStr = ev.ended_at ? formatLocalTimeOnly(ev.ended_at) : formatLocalTimeOnly(ev.started_at);
          return (
            '<a class="st-hist-item" href="' + escapeHtml(eventHash(ev)) + '">' +
              '<span class="st-hist-accent ' + barCls + '" aria-hidden="true"></span>' +
              '<div class="st-hist-body">' +
                '<div class="st-hist-top">' +
                  '<span class="st-hist-title">' + escapeHtml(eventTitle(ev)) + "</span>" +
                  '<span class="st-hist-time">' + escapeHtml(timeStr) + "</span>" +
                "</div>" +
                '<p class="st-hist-summary">' + escapeHtml(eventSummaryLine(ev)) + "</p>" +
                '<div class="st-hist-meta">' +
                  "<span>" + escapeHtml(servicePlainLabel(ev.service)) + "</span>" +
                  (ev.duration_min ? "<span>" + escapeHtml(formatDuration(ev.duration_min)) + "</span>" : "") +
                "</div>" +
              "</div>" +
            "</a>"
          );
        }).join("");
        return (
          '<div class="st-hist-day">' +
            '<div class="st-hist-date"><strong>' + escapeHtml(String(day.num)) + "</strong><span>" + escapeHtml(day.weekday) + "</span></div>" +
            '<div class="st-hist-list">' + rowsHtml + "</div>" +
          "</div>"
        );
      }).join("");
      return (
        '<section class="st-hist-month">' +
          '<h2 class="st-hist-month-title">' + escapeHtml(m.label) + "</h2>" +
          daysHtml +
        "</section>"
      );
    }).join("");
  }

  function renderDetail(data, kind, id) {
    const c = t();
    const wrap = document.getElementById("detail-content");
    const ev = findEvent(data, kind, id);
    const backHref = lastListView === "history" ? "#history" : "#status";
    const backLabel = lastListView === "history" ? c.backToHistory : c.backToStatus;

    if (!ev) {
      wrap.innerHTML =
        '<a href="' + backHref + '" class="st-back-link">' + BACK_SVG + "<span>" + escapeHtml(backLabel) + "</span></a>" +
        '<div class="st-empty"><strong>' + escapeHtml(c.notFoundTitle) + "</strong><p>" + escapeHtml(c.notFoundBody) + "</p></div>";
      return;
    }

    const headCls = eventColorClass(ev);
    const impactCls = eventImpactClass(ev);
    let stageLabel = c.stages[ev.status] || ev.status;
    let impactLabel = "";
    if (ev.kind === "maintenance") {
      stageLabel = ev.status === "completed" ? c.stages.completed : (ev.scheduled ? c.stages.scheduled : c.stages.in_progress);
      impactLabel = ev.mode === "emergency" ? c.impactLabels.emergency : c.impactLabels.maintenance;
    } else {
      impactLabel = ev.impact === "major" ? c.impactLabels.major : c.impactLabels.minor;
    }

    const refIso = ev.ended_at || ev.started_at;
    const summaryText = eventSummaryLine(ev);

    const startTs = Date.parse(ev.started_at);
    const endTs = ev.ended_at ? Date.parse(ev.ended_at) : Date.now();
    const comps = ev.affected_components || [ev.service];

    const scrubberData = escapeHtml(JSON.stringify({
      start: startTs,
      end: endTs,
      label: ev.kind === "maintenance"
        ? (ev.mode === "emergency" ? c.impactLabels.emergency : c.impactLabels.maintenance)
        : c.status[ev.impact === "major" ? "outage" : "degraded"],
      cls: impactCls,
      ongoing: !ev.ended_at
    }));

    const compRowsHtml = comps.map(function (svcId) {
      const info = serviceInfo(svcId);
      return (
        '<div class="st-comp-row st-svc-' + escapeHtml(svcId) + '">' +
          '<span class="st-row-icon">' + serviceGlyph(svcId) + "</span>" +
          '<span class="st-bot-name">' + escapeHtml(info.name) + "</span>" +
          (info.role ? '<span class="st-bot-role">' + escapeHtml(info.role) + "</span>" : "") +
          '<span class="st-comp-count">' + escapeHtml(c.singleComponent) + "</span>" +
        "</div>"
      );
    }).join("");

    const updates = Array.isArray(ev.updates) && ev.updates.length
      ? ev.updates
      : [
          {
            stage: ev.status === "resolved" ? "resolved" : (ev.kind === "maintenance" ? "completed" : "investigating"),
            message: summaryText,
            message_key: null,
            created_at: refIso
          }
        ];

    const updatesHtml = updates.map(function (u, idx) {
      const nextOlder = updates[idx + 1];
      const deltaStr = nextOlder ? formatDelta(nextOlder.created_at, u.created_at) : "";
      const uStage = String(u.stage || "update").toLowerCase();
      const dotCls =
        uStage === "resolved" ? "operational" :
        uStage === "completed" || uStage === "in_progress" ? "maintenance" :
        uStage === "scheduled" ? "scheduled" :
        impactCls;
      return (
        '<div class="st-update-item ' + dotCls + '">' +
          '<div class="st-update-track" aria-hidden="true">' +
            '<span class="st-update-dot ' + dotCls + '"></span>' +
            (idx < updates.length - 1 ? '<span class="st-update-line ' + dotCls + '"></span>' : "") +
          "</div>" +
          '<div class="st-update-content">' +
            '<div class="st-update-stage">' + escapeHtml(c.stages[uStage] || uStage) + "</div>" +
            '<p class="st-update-msg">' + escapeHtml(updateMessageText(u)) + "</p>" +
            '<div class="st-update-time">' + formatTzTimestamp(u.created_at, deltaStr) + "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    wrap.innerHTML =
      '<div class="st-detail-head ' + headCls + '">' +
        '<a href="' + backHref + '" class="st-detail-title-link">' +
          BACK_SVG +
          "<h1>" + escapeHtml(eventTitle(ev)) + "</h1>" +
        "</a>" +
        '<div class="st-detail-subline">' +
          "<span>" + escapeHtml(stageLabel) + "</span>" +
          '<span aria-hidden="true">·</span>' +
          "<span>" + escapeHtml(impactLabel) + "</span>" +
          (ev.duration_min ? '<span aria-hidden="true">·</span><span>' + escapeHtml(formatDuration(ev.duration_min)) + "</span>" : "") +
        "</div>" +
        '<p class="st-detail-summary">' + escapeHtml(summaryText) + "</p>" +
        '<div class="st-detail-ts">' +
          formatTzTimestamp(refIso, relativeTime(refIso)) +
          ' <span aria-hidden="true">·</span> ' +
          '<button type="button" class="st-link-btn" id="jump-updates-btn">' + escapeHtml(c.viewAllUpdates) + "</button>" +
        "</div>" +
      "</div>" +
      '<section class="st-detail-section">' +
        "<h2>" + escapeHtml(c.affectedComponents) + "</h2>" +
        '<div class="st-scrubber-meta" id="st-scrubber-meta">' +
          '<span class="st-scrubber-edge" id="st-scrubber-start">' + escapeHtml(formatLocalDateTime(ev.started_at)) + "</span>" +
          '<span class="st-scrubber-live" id="st-scrubber-live" hidden></span>' +
          '<span class="st-scrubber-edge" id="st-scrubber-end">' + escapeHtml(ev.ended_at ? formatLocalTimeOnly(ev.ended_at) : c.ongoing) + "</span>" +
        "</div>" +
        compRowsHtml +
        '<div class="st-scrubber" id="st-scrubber" data-scrubber="' + scrubberData + '">' +
          '<div class="st-scrubber-seg ok" style="width: 10%"></div>' +
          '<div class="st-scrubber-seg ' + impactCls + (ev.ended_at ? "" : " is-ongoing") + '" style="width: ' + (ev.ended_at ? "80%" : "90%") + '"></div>' +
          (ev.ended_at ? '<div class="st-scrubber-seg ok" style="width: 10%"></div>' : "") +
          '<div class="st-scrubber-cursor" id="st-scrubber-cursor" hidden></div>' +
          '<div class="st-scrubber-tip" id="st-scrubber-tip" hidden></div>' +
        "</div>" +
      "</section>" +
      '<section class="st-detail-section" id="detail-updates">' +
        "<h2>" + escapeHtml(c.updatesTitle) + "</h2>" +
        '<div class="st-updates-list">' + updatesHtml + "</div>" +
      "</section>";

    const jumpBtn = document.getElementById("jump-updates-btn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", function () {
        const target = document.getElementById("detail-updates");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }
    bindScrubber();
  }

  function bindScrubber() {
    const bar = document.getElementById("st-scrubber");
    const cursor = document.getElementById("st-scrubber-cursor");
    const tip = document.getElementById("st-scrubber-tip");
    const live = document.getElementById("st-scrubber-live");
    const startEdge = document.getElementById("st-scrubber-start");
    const endEdge = document.getElementById("st-scrubber-end");
    if (!bar || !cursor || !tip) return;
    let info;
    try { info = JSON.parse(bar.getAttribute("data-scrubber")); } catch (e) { return; }

    function onMove(clientX) {
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      const inImpact = info.ongoing ? ratio >= 0.1 : (ratio >= 0.1 && ratio <= 0.9);
      const tRatio = info.ongoing
        ? Math.max(0, Math.min(1, (ratio - 0.1) / 0.9))
        : Math.max(0, Math.min(1, (ratio - 0.1) / 0.8));
      const ts = info.start + tRatio * Math.max(1000, info.end - info.start);
      const d = new Date(ts);
      const timeStr = d.toLocaleString(locale(), { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
      const stLabel = inImpact ? info.label : t().status.operational;
      const stCls = inImpact ? info.cls : "operational";
      cursor.hidden = false;
      cursor.className = "st-scrubber-cursor " + stCls;
      cursor.style.left = (ratio * 100) + "%";
      if (live) {
        live.hidden = false;
        live.textContent = timeStr;
        const half = Math.max(78, Math.ceil(live.offsetWidth / 2));
        const liveLeft = Math.max(half, Math.min(rect.width - half, ratio * rect.width));
        live.style.left = Math.round(liveLeft) + "px";
      }
      if (startEdge) startEdge.classList.toggle("is-dimmed", ratio < 0.34);
      if (endEdge) endEdge.classList.toggle("is-dimmed", ratio > 0.72);

      tip.hidden = false;
      const tipLeft = Math.max(115, Math.min(rect.width - 115, ratio * rect.width));
      tip.style.left = tipLeft + "px";
      const rangeStr = formatLocalRangeShort(new Date(info.start).toISOString(), info.ongoing ? null : new Date(info.end).toISOString());
      tip.innerHTML =
        '<div class="st-scrubber-tip-time">' + escapeHtml(inImpact ? rangeStr : timeStr) + "</div>" +
        '<div class="st-scrubber-tip-state ' + stCls + '"><span class="st-dot ' + stCls + '" aria-hidden="true"></span>' + escapeHtml(stLabel) + "</div>";
    }

    function onLeave() {
      cursor.hidden = true;
      tip.hidden = true;
      if (live) {
        live.hidden = true;
        live.textContent = "";
      }
      if (startEdge) startEdge.classList.remove("is-dimmed");
      if (endEdge) endEdge.classList.remove("is-dimmed");
    }

    bar.addEventListener("pointermove", function (ev) { onMove(ev.clientX); });
    bar.addEventListener("pointerleave", onLeave);
    bar.addEventListener("pointerdown", function (ev) { onMove(ev.clientX); });
  }

  function renderStatus(data) {
    const c = t();
    const services = Array.isArray(data.services) ? data.services : [];
    const okCount = services.filter(function (s) { return s.status === "operational"; }).length;
    const schedCount = (data.scheduled_maintenance || []).length;

    const uptimes = services
      .map(function (s) { return typeof s.uptime_90d_pct === "number" ? s.uptime_90d_pct : s.uptime_pct; })
      .filter(function (v) { return typeof v === "number" && isFinite(v); });
    const avgUptime = uptimes.length ? uptimes.reduce(function (a, b) { return a + b; }, 0) / uptimes.length : null;

    let overall = c.overall[data.overall] ? data.overall : "degraded";
    if (overall === "operational" && schedCount > 0) overall = "scheduled";

    document.getElementById("overall-banner").className = "st-banner " + overall;
    const iconEl = document.getElementById("overall-icon");
    iconEl.className = "st-banner-icon " + overall;
    iconEl.innerHTML =
      overall === "operational" ? CHECK_CIRCLE_SVG :
      overall === "maintenance" ? WRENCH_SVG :
      overall === "scheduled" ? CLOCK_SVG :
      ALERT_SVG;
    document.getElementById("overall-text").textContent = c.overall[overall];
    document.getElementById("overall-summary").textContent = c.summary(okCount, services.length, avgUptime, schedCount);
    document.getElementById("updated-at").textContent = c.updated(relativeTime(data.generated_at));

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
    syncServiceFilterOptions(data);
    renderHistory(data);

    const route = parseRoute();
    if (route.view === "detail") {
      renderDetail(data, route.kind, route.id);
    }
  }

  function renderError() {
    const c = t();
    if (lastData) {
      const staleEl = document.getElementById("stale-warning");
      if (staleEl) {
        const ageMin = lastData.generated_at ? Math.max(1, Math.round((Date.now() - Date.parse(lastData.generated_at)) / 60000)) : 0;
        staleEl.hidden = false;
        staleEl.textContent = c.errorSub + (ageMin ? " (" + c.updated(relativeTime(lastData.generated_at)) + ")" : "");
      }
      return;
    }
    document.getElementById("overall-banner").className = "st-banner degraded";
    const iconEl = document.getElementById("overall-icon");
    iconEl.className = "st-banner-icon degraded";
    iconEl.innerHTML = ALERT_SVG;
    document.getElementById("overall-text").textContent = c.errorTitle;
    document.getElementById("overall-summary").textContent = c.errorSub;
    document.getElementById("updated-at").textContent = c.unknown;
  }

  function showPopover(target) {
    clearTimeout(hidePopoverTimer);
    const raw = target.getAttribute("data-bar");
    if (!raw) return;
    let info;
    try { info = JSON.parse(raw); } catch (e) { return; }
    const day = info.day || {};
    const c = t();
    const st = c.status[day.status] ? day.status : "no_data";
    const pop = document.getElementById("st-popover");

    let eventsHtml = "";
    const evs = Array.isArray(day.events) ? day.events : [];
    if (evs.length) {
      eventsHtml = '<div class="st-pop-events">' + evs.map(function (ev) {
        const cls = eventImpactClass(ev);
        const icon = ev.kind === "maintenance" ? WRENCH_SVG : ALERT_SVG;
        const href = eventHash(ev);
        const range = formatLocalRangeShort(ev.started_at, ev.ended_at);
        const dur = ev.duration_min ? formatDuration(ev.duration_min) : "";
        return (
          '<a class="st-pop-event" href="' + escapeHtml(href) + '">' +
            '<span class="st-pop-ev-ico ' + cls + '">' + icon + "</span>" +
            '<span class="st-pop-ev-copy">' +
              "<strong>" + escapeHtml(eventTitle(ev)) + "</strong>" +
              '<span class="st-pop-ev-meta">' + escapeHtml([range, dur].filter(Boolean).join(" · ")) + "</span>" +
            "</span>" +
          "</a>"
        );
      }).join("") + "</div>";
    } else if (day.status === "operational") {
      eventsHtml = '<p class="st-pop-empty">' + escapeHtml(c.noIssuesDay) + "</p>";
    } else if (day.status === "no_data") {
      const mStart = info.monitoringStart;
      const noDataText = (mStart && (!day.date || day.date < mStart))
        ? c.monitoringStarted(formatDateMedium(mStart))
        : c.noTelemetryDay;
      eventsHtml = '<p class="st-pop-empty">' + escapeHtml(noDataText) + "</p>";
    }

    const pctStr = typeof day.uptime_pct === "number" ? day.uptime_pct.toFixed(2) + "%" : "";
    pop.innerHTML =
      '<div class="st-pop-date">' + escapeHtml(formatDateLong(day.date)) + "</div>" +
      '<div class="st-pop-head">' +
        '<span class="st-dot ' + st + '" aria-hidden="true"></span>' +
        "<strong>" + escapeHtml(c.status[st]) + "</strong>" +
        (pctStr ? '<span class="st-pop-pct">' + escapeHtml(pctStr) + "</span>" : "") +
      "</div>" +
      eventsHtml;

    pop.hidden = false;
    const rect = target.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - popRect.width - margin, left));
    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 8);
    }
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }

  function scheduleHidePopover() {
    clearTimeout(hidePopoverTimer);
    hidePopoverTimer = setTimeout(function () {
      if (!pinnedBar) hidePopover(true);
    }, 180);
  }

  function hidePopover(force) {
    if (!force && pinnedBar) return;
    clearTimeout(hidePopoverTimer);
    pinnedBar = null;
    const pop = document.getElementById("st-popover");
    if (pop) pop.hidden = true;
  }

  async function fetchJson(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  async function loadStatus() {
    if (isLoading) return;
    isLoading = true;
    const btn = document.getElementById("refresh-btn");
    if (btn) btn.classList.add("is-spinning");

    try {
      let data;
      try {
        data = await fetchJson(RAW_URL + "?t=" + Date.now());
      } catch (e) {
        const envelope = await fetchJson(API_URL);
        data = JSON.parse(atob(envelope.content.replace(/\n/g, "")));
      }
      lastData = data;
      lastError = false;
      renderStatus(data);
    } catch (err) {
      lastError = true;
      renderError();
    } finally {
      isLoading = false;
      if (btn) btn.classList.remove("is-spinning");
    }
  }

  document.getElementById("refresh-btn").addEventListener("click", loadStatus);
  document.getElementById("open-history-btn").addEventListener("click", function () {
    window.location.hash = "#history";
  });

  const filterButtons = document.querySelectorAll(".st-filter-btn[data-kind]");
  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      historyKind = this.getAttribute("data-kind") || "all";
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.toggle("active", filterButtons[j] === this);
      }
      if (lastData) renderHistory(lastData);
    });
  }

  const ddWrap = document.getElementById("history-service-dropdown");
  const ddBtn = document.getElementById("history-service-btn");
  const ddMenu = document.getElementById("history-service-menu");
  if (ddBtn && ddMenu) {
    ddBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      const willOpen = ddMenu.hidden;
      ddMenu.hidden = !willOpen;
      ddBtn.setAttribute("aria-expanded", String(willOpen));
    });
    ddMenu.addEventListener("click", function (ev) {
      const opt = ev.target.closest(".st-dropdown-opt[data-svc]");
      if (!opt) return;
      historyService = opt.getAttribute("data-svc") || "all";
      closeServiceDropdown();
      if (lastData) {
        syncServiceFilterOptions(lastData);
        renderHistory(lastData);
      }
    });
    document.addEventListener("click", function (ev) {
      if (ddWrap && !ddWrap.contains(ev.target)) closeServiceDropdown();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeServiceDropdown();
    });
  }

  const ledgerEl = document.getElementById("services-ledger");
  const popEl = document.getElementById("st-popover");

  ledgerEl.addEventListener("pointerover", function (ev) {
    if (ev.pointerType === "touch") return;
    const bar = ev.target.closest(".st-bar[data-bar]");
    if (bar && !pinnedBar) showPopover(bar);
  });
  ledgerEl.addEventListener("pointerout", function (ev) {
    if (ev.pointerType === "touch") return;
    const bar = ev.target.closest(".st-bar[data-bar]");
    if (bar && !pinnedBar) scheduleHidePopover();
  });
  popEl.addEventListener("pointerenter", function () {
    clearTimeout(hidePopoverTimer);
  });
  popEl.addEventListener("pointerleave", function () {
    if (!pinnedBar) scheduleHidePopover();
  });
  popEl.addEventListener("click", function (ev) {
    if (ev.target.closest("a")) {
      hidePopover(true);
    }
  });
  ledgerEl.addEventListener("click", function (ev) {
    const groupBtn = ev.target.closest(".st-group-toggle[data-group-toggle]");
    if (groupBtn) {
      const key = groupBtn.getAttribute("data-group-toggle");
      if (key === "bots" || key === "platform") {
        collapsedGroups[key] = !collapsedGroups[key];
        groupBtn.setAttribute("aria-expanded", collapsedGroups[key] ? "false" : "true");
        const body = groupBtn.nextElementSibling;
        if (body && body.classList.contains("st-group-rows")) {
          body.hidden = collapsedGroups[key];
        }
        hidePopover(true);
      }
      return;
    }
    const bar = ev.target.closest(".st-bar[data-bar]");
    if (!bar) return;
    if (pinnedBar === bar) {
      hidePopover(true);
      return;
    }
    pinnedBar = bar;
    showPopover(bar);
  });

  document.addEventListener("click", function (ev) {
    if (!pinnedBar) return;
    if (ev.target.closest("#st-popover") || ev.target.closest(".st-bar[data-bar]")) return;
    hidePopover(true);
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") hidePopover(true);
  });

  window.addEventListener("hashchange", applyRoute);
  window.addEventListener("scroll", function () {
    if (!pinnedBar) hidePopover(true);
  }, { passive: true });
  window.addEventListener("resize", function () {
    const nextSize = visibleDaysCount();
    if (nextSize !== lastWindowSize) {
      lastWindowSize = nextSize;
      if (lastData) renderServices(lastData);
    }
    hidePopover(true);
  });
  window.addEventListener("tv:langchange", function () {
    hidePopover(true);
    if (lastData) {
      renderStatus(lastData);
    } else if (lastError) {
      renderError();
    } else {
      renderLegend();
    }
  });

  applyRoute();
  renderLegend();
  loadStatus();
  setInterval(loadStatus, 60000);
})();
