// Mirrors components/Calendar.tsx: one or two day/month panels (single or range selection, hover preview band while
// the end is open, reversed picks swap), clickable month/year labels that open an arrow bubble (fixed-position, appended
// to document.body like the real component's shared Popover), optional presets column, optional time row and a
// Cancel/Apply footer. The time row reuses the docs mirrors of TimePicker and Select: this page puts
// `data-timepicker-demo` / `data-select-demo` placeholders in the time row, and time-picker.js / select.js (loaded after
// this file) turn them into the real-looking fields. Dates are zone-less ISO strings, exactly like the component.
// Every Tailwind class string below is copied verbatim from Calendar.tsx / Button.tsx — docs/ is excluded from the
// Tailwind scan (`@source not "../docs"`), so a class that isn't spelled out in components/ has no CSS.
(function () {
  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  var ICON_PREV =
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.9096 10.5904C6.58352 10.2643 6.58352 9.73561 6.9096 9.40953L11.9096 4.40953C12.2357 4.08344 12.7644 4.08344 13.0905 4.40953C13.4166 4.73561 13.4166 5.26431 13.0905 5.59039L8.68091 9.99996L13.0905 14.4095C13.4166 14.7356 13.4166 15.2643 13.0905 15.5904C12.7644 15.9165 12.2357 15.9165 11.9096 15.5904L6.9096 10.5904Z"/></svg>';
  var ICON_NEXT =
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.0904 9.40961C13.4165 9.73569 13.4165 10.2644 13.0904 10.5905L8.09039 15.5905C7.76431 15.9166 7.23561 15.9166 6.90953 15.5905C6.58344 15.2644 6.58344 14.7357 6.90953 14.4096L11.3191 10L6.90953 5.59047C6.58344 5.26439 6.58344 4.73569 6.90953 4.4096C7.23561 4.08352 7.76431 4.08352 8.09039 4.4096L13.0904 9.40961Z"/></svg>';
  var ICON_ARROW =
    '<svg width="17" height="9" viewBox="0 0 17 9.04092" fill="none" xmlns="http://www.w3.org/2000/svg" class="relative z-[1] mb-[-1px] text-[color:var(--component-calendar-popover-border,#D6D6DD)]"><path d="M0.500001 8.54092L7.7718 0.814635C8.16664 0.395122 8.83336 0.395122 9.2282 0.814635L16.5 8.54092" stroke="currentColor" stroke-linecap="round"/><path d="M0.500001 9.04092L7.7718 1.31464C8.16664 0.895122 8.83336 0.895122 9.2282 1.31464L16.5 9.04092H0.500001Z" fill="var(--component-calendar-popover-background, #FFFFFF)"/></svg>';

  var FOCUS_RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--alias-interaction-border-focus,#0174BC)]";
  var BTN_BASE = "relative box-border inline-flex shrink-0 items-center justify-center gap-[var(--global-spacing-s4,4px)] whitespace-nowrap text-center transition-colors h-[34px] px-[var(--global-spacing-s12,12px)] py-[var(--global-spacing-s8,8px)] type-label-semibold-s ";
  var BTN_PRIMARY =
    "cursor-pointer border border-solid bg-[var(--component-button-primary-default-background,#0174BC)] border-[var(--component-button-primary-default-border,#0174BC)] text-[color:var(--component-button-primary-default-text,#FFFFFF)] hover:bg-[var(--component-button-primary-hover-background,#009CDE)] hover:border-[var(--component-button-primary-hover-border,#009CDE)] hover:text-[color:var(--component-button-primary-hover-text,#FFFFFF)] active:bg-[var(--component-button-primary-active-background,#0174BC)] active:border-[var(--component-button-primary-active-border,#0174BC)] active:text-[color:var(--component-button-primary-active-text,#FFFFFF)]";
  var BTN_PRIMARY_DISABLED =
    "cursor-not-allowed border border-solid bg-[var(--component-button-primary-disabled-background,#E5E5EA)] border-[var(--component-button-primary-disabled-border,#E5E5EA)] text-[color:var(--component-button-primary-disabled-text,#A3A3AB)]";
  var BTN_SECONDARY =
    "cursor-pointer border border-solid bg-[var(--component-button-secondary-default-background,#FFFFFF)] border-[var(--component-button-secondary-default-border,#0174BC)] text-[color:var(--component-button-secondary-default-text,#0174BC)] hover:bg-[var(--component-button-secondary-hover-background,#EDF8FF)] hover:border-[var(--component-button-secondary-hover-border,#009CDE)] hover:text-[color:var(--component-button-secondary-hover-text,#0174BC)] active:bg-[var(--component-button-secondary-active-background,#FFFFFF)] active:border-[var(--component-button-secondary-active-border,#0174BC)] active:text-[color:var(--component-button-secondary-active-text,#0174BC)]";

  // ---- date helpers (same rules as components/internal/calendar-date.ts) ----
  var ISO = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/;
  function pad(n, w) { return String(n).padStart(w || 2, "0"); }
  function dim(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function weekday(y, m, d) { return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }
  function parse(v) {
    if (!v) return null;
    var x = ISO.exec(String(v).trim());
    if (!x) return null;
    var y = +x[1], m = +x[2], d = x[3] === undefined ? null : +x[3];
    if (m < 1 || m > 12 || (d !== null && (d < 1 || d > dim(y, m)))) return null;
    return { y: y, m: m, d: d };
  }
  function isoDay(y, m, d) { return pad(y, 4) + "-" + pad(m) + "-" + pad(d); }
  function isoMonth(y, m) { return pad(y, 4) + "-" + pad(m); }
  function addMonths(ym, n) {
    var i = ym.y * 12 + (ym.m - 1) + n;
    return { y: Math.floor(i / 12), m: (((i % 12) + 12) % 12) + 1 };
  }
  function dayKey(y, m, d) { return y * 10000 + m * 100 + d; }
  function monthKey(y, m) { return y * 100 + m; }
  function addDays(iso, n) {
    var p = parse(iso);
    var t = new Date(Date.UTC(p.y, p.m - 1, p.d + n));
    return isoDay(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  }
  function monthRows(y, m) {
    var cells = [], off = weekday(y, m, 1), total = dim(y, m), i;
    for (i = 0; i < off; i++) cells.push(null);
    for (i = 1; i <= total; i++) cells.push(i);
    while (cells.length % 7 !== 0) cells.push(null);
    var rows = [];
    for (i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  function createCalendar(root, cfg) {
    var selection = cfg.selection || "single";
    var view = cfg.view || "day";
    var panelCount = cfg.months || (selection === "range" ? 2 : 1);
    var minP = parse(cfg.min), maxP = parse(cfg.max);
    var minDay = minP ? dayKey(minP.y, minP.m, minP.d || 1) : null;
    var maxDay = maxP ? dayKey(maxP.y, maxP.m, maxP.d || dim(maxP.y, maxP.m)) : null;
    var minMon = minP ? monthKey(minP.y, minP.m) : null;
    var maxMon = maxP ? monthKey(maxP.y, maxP.m) : null;
    var presets = cfg.presets || [];
    var hasPresets = presets.length > 0;
    var showTime = !!cfg.showTime;
    var padded = hasPresets || showTime;

    var value = cfg.value;
    var sel = selection === "range"
      ? { start: value && value.start || null, end: value && value.end || null }
      : { start: typeof value === "string" ? value : null, end: null };
    var seed = parse(cfg.month) || parse(sel.start) || { y: 2022, m: 12 };
    var base = { y: seed.y, m: seed.m };
    var state = { hoverKey: null, picker: null, presetId: null };
    var bubble = null, bubbleCleanup = null;

    // Docs stand-in for the `isDisabled` callback: JSON config can't carry a function.
    function ruleDisabled(iso) {
      if (!cfg.disableWeekends) return false;
      var p = parse(iso);
      if (!p || p.d === null) return false;
      var wd = weekday(p.y, p.m, p.d);
      return wd === 0 || wd === 6;
    }
    function dayDisabled(y, m, d) {
      var k = dayKey(y, m, d);
      if (minDay !== null && k < minDay) return true;
      if (maxDay !== null && k > maxDay) return true;
      return ruleDisabled(isoDay(y, m, d));
    }
    function monthDisabled(y, m) {
      var k = monthKey(y, m);
      if (minMon !== null && k < minMon) return true;
      if (maxMon !== null && k > maxMon) return true;
      return false;
    }
    function keyOf(p) { return view === "day" ? dayKey(p.y, p.m, p.d || 1) : monthKey(p.y, p.m); }
    function isoOf(p) { return view === "day" ? isoDay(p.y, p.m, p.d || 1) : isoMonth(p.y, p.m); }
    function panelMonth(i) { return view === "day" ? addMonths(base, i) : { y: base.y + i, m: base.m }; }

    // ---- shell: built once; the body (panels) is re-rendered, the time row is not ----
    var presetsHtml = "";
    if (hasPresets) {
      presetsHtml =
        '<div class="flex w-[134px] shrink-0 flex-col items-start self-stretch border-0 border-r border-solid border-[color:var(--component-calendar-border,#D6D6DD)] bg-[var(--component-calendar-presetarea-background,#F7F7FA)] pt-[8px]">' +
        '<div class="flex h-[48px] w-full items-start px-[16px] pt-[16px] text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-s">' + esc(cfg.presetsTitle || "Presets") + "</div>" +
        '<div data-cal-presets class="flex w-full flex-col"></div></div>';
    }
    var timeHtml = "";
    if (showTime) {
      var tz = cfg.timeZones || [];
      var fmt = cfg.timeFormat || "12h";
      var slot = function (label, v) {
        return '<div class="flex w-[140px] shrink-0 cal-time-slot"><div data-timepicker-demo data-timepicker-config=\'' +
          JSON.stringify({ label: label, format: fmt, value: v || null }).replace(/'/g, "&#39;") + "'></div></div>";
      };
      timeHtml = '<div class="mt-[16px] flex w-0 min-w-full flex-wrap items-start gap-[8px]">' +
        slot(selection === "range" ? "Start time" : "Time", cfg.startTime) +
        (selection === "range" ? slot("End time", cfg.endTime) : "") +
        (tz.length
          ? '<div class="flex min-w-[140px] flex-1"><div class="w-full" data-select-demo data-select-config=\'' +
            JSON.stringify({ label: "Time zone", clearable: false, value: cfg.timeZone || null, options: tz.map(function (z) { return { value: z, label: z }; }) }).replace(/'/g, "&#39;") +
            "'></div></div>"
          : "") +
        "</div>";
    }
    var footerHtml = cfg.showActions
      ? '<div class="box-border flex h-[66px] items-center justify-end gap-[12px] border-0 border-t border-solid border-[color:var(--component-calendar-border,#D6D6DD)] bg-[var(--component-calendar-background,#FFFFFF)] px-[16px]">' +
        '<button type="button" data-cal-cancel class="' + BTN_BASE + BTN_SECONDARY + '"><span>Cancel</span></button>' +
        '<button type="button" data-cal-apply class="' + BTN_BASE + '"><span>Apply</span></button></div>'
      : "";

    root.innerHTML =
      '<div role="group" aria-label="' + esc(cfg.ariaLabel || "Calendar") + '" class="box-border inline-flex w-fit flex-col items-stretch overflow-clip bg-[var(--component-calendar-background,#FFFFFF)] shadow-[var(--component-calendar-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))]">' +
      '<div class="flex items-stretch">' + presetsHtml +
      (padded ? '<div class="min-w-0 px-[16px] pb-[16px] pt-[8px]">' : "") +
      '<div data-cal-body class="flex items-start bg-[var(--component-calendar-background,#FFFFFF)] p-[8px]"></div>' + timeHtml +
      (padded ? "</div>" : "") + "</div>" + footerHtml + "</div>";

    var bodyEl = root.querySelector("[data-cal-body]");
    var presetsEl = root.querySelector("[data-cal-presets]");
    var applyEl = root.querySelector("[data-cal-apply]");
    var cancelEl = root.querySelector("[data-cal-cancel]");

    // ---- rendering ----
    function cellHtml(kind, label, aria, selected, fill, rl, rr, disabled, attrs) {
      var size = kind === "day" ? "w-[32px] shrink-0" : "min-w-0 flex-1";
      var shape = fill ? (rl ? "rounded-l-[24px]" : "") + " " + (rr ? "rounded-r-[24px]" : "") : "rounded-[24px]";
      var bg = fill
        ? "bg-[var(--component-calendar-daterange-background-default,#EDF8FF)]"
        : selected || disabled ? "" : "hover:bg-[var(--component-calendar-hoveritem-background,#EDF8FF)]";
      var cursor = disabled ? "cursor-not-allowed" : "cursor-pointer";
      var inner = selected
        ? "bg-[var(--component-calendar-selecteditem-background-default,#0174BC)] text-[color:var(--component-calendar-selecteditem-text,#FFFFFF)] type-label-bold-s"
        : disabled
          ? "text-[color:var(--component-calendar-text-disabled,#A3A3AB)] type-label-regular-s"
          : fill
            ? "text-[color:var(--component-calendar-hoveritem-text,#343438)] type-label-regular-s"
            : "text-[color:var(--component-calendar-text-default,#343438)] type-label-regular-s";
      return '<button type="button"' + (disabled ? " disabled" : "") + ' aria-label="' + esc(aria) + '" aria-pressed="' + selected + '" ' + attrs +
        ' class="relative flex h-[32px] items-center justify-center border-0 p-0 ' + size + " " + shape + " " + bg + " " + cursor + " " + FOCUS_RING + '">' +
        '<span class="flex h-full min-w-0 flex-1 items-center justify-center rounded-[16px] ' + inner + '">' + label + "</span></button>";
    }

    function headerLabel(text, panel, kind) {
      var open = state.picker && state.picker.panel === panel && state.picker.kind === kind;
      return '<button type="button" aria-haspopup="dialog" aria-expanded="' + !!open + '" data-picker="' + kind + '" data-panel="' + panel +
        '" class="flex cursor-pointer flex-col items-center gap-[2px] border-0 bg-transparent p-0 text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-s ' + FOCUS_RING + '">' +
        '<span class="whitespace-nowrap">' + text + '</span><span aria-hidden="true" class="fmb-calendar-underline"></span></button>';
    }
    function chevron(dir, hidden, disabled) {
      return '<button type="button" aria-label="' + (dir === "prev" ? "Previous" : "Next") + '"' + (hidden ? ' aria-hidden="true" tabindex="-1"' : "") +
        (disabled || hidden ? " disabled" : "") + ' data-nav="' + dir + '" class="flex size-[20px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[color:var(--component-calendar-icon,#3D3D42)] disabled:cursor-not-allowed disabled:text-[color:var(--component-calendar-text-disabled,#A3A3AB)] ' +
        (hidden ? "invisible " : "") + FOCUS_RING + '">' + (dir === "prev" ? ICON_PREV : ICON_NEXT) + "</button>";
    }

    function nav() {
      var prevBase = view === "day" ? addMonths(base, -1) : { y: base.y - 1, m: base.m };
      var nextLast = view === "day" ? addMonths(base, panelCount) : { y: base.y + panelCount, m: base.m };
      return {
        prevBase: prevBase,
        canPrev: view === "day" ? minMon === null || monthKey(prevBase.y, prevBase.m) >= minMon : minP === null || prevBase.y >= minP.y,
        canNext: view === "day" ? maxMon === null || monthKey(nextLast.y, nextLast.m) <= maxMon : maxP === null || nextLast.y <= maxP.y,
      };
    }

    function header(i, nv) {
      var ym = panelMonth(i);
      return '<div class="flex h-[40px] w-full items-center justify-center gap-[8px] border-0 border-b border-solid border-[color:var(--component-calendar-border,#D6D6DD)] px-[22px] pb-[8px]">' +
        chevron("prev", i !== 0, !nv.canPrev) +
        '<div class="flex min-w-0 flex-1 items-center justify-center gap-[8px]">' +
        (view === "day" ? headerLabel(MONTHS_LONG[ym.m - 1], i, "month") : "") + headerLabel(String(ym.y), i, "year") + "</div>" +
        chevron("next", i !== panelCount - 1, !nv.canNext) + "</div>";
    }

    function paint() {
      var nv = nav();
      var startKey = sel.start ? keyOf(parse(sel.start)) : null;
      var endKey = sel.end ? keyOf(parse(sel.end)) : null;
      var rangeFrom = startKey !== null && endKey !== null ? Math.min(startKey, endKey) : startKey;
      var rangeTo = startKey !== null && endKey !== null ? Math.max(startKey, endKey) : null;
      var bandFrom = null, bandTo = null;
      if (selection === "range" && rangeFrom !== null) {
        if (rangeTo !== null) { bandFrom = rangeFrom; bandTo = rangeTo; }
        else if (state.hoverKey !== null) { bandFrom = Math.min(rangeFrom, state.hoverKey); bandTo = Math.max(rangeFrom, state.hoverKey); }
      }
      var hasBand = bandFrom !== null && bandTo !== null && bandFrom !== bandTo;
      function flags(key, col, lastCol, edgeL, edgeR) {
        var selected = key === startKey || (selection === "range" && key === endKey);
        var inBand = hasBand && key >= bandFrom && key <= bandTo;
        return { selected: selected, fill: inBand, rl: inBand && (key === bandFrom || col === 0 || edgeL), rr: inBand && (key === bandTo || col === lastCol || edgeR) };
      }
      var html = "";
      for (var i = 0; i < panelCount; i++) {
        var ym = panelMonth(i), y = ym.y, m = ym.m;
        if (view === "day") {
          var rows = monthRows(y, m), total = dim(y, m);
          html += '<div class="flex w-[248px] shrink-0 flex-col items-start" data-panel-root>' + header(i, nv) +
            '<div class="flex h-[36px] w-full items-center justify-center px-[8px]">' +
            WEEKDAYS.map(function (n) { return '<span class="flex size-[32px] shrink-0 items-center justify-center rounded-[24px] text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-xs">' + n + "</span>"; }).join("") + "</div>" +
            rows.map(function (row) {
              return '<div class="flex h-[36px] w-full items-center justify-center">' + row.map(function (d, col) {
                if (d === null) return '<span aria-hidden="true" class="size-[32px] shrink-0"></span>';
                var key = dayKey(y, m, d), f = flags(key, col, 6, d === 1, d === total);
                return cellHtml("day", d, MONTHS_LONG[m - 1] + " " + d + ", " + y, f.selected, f.fill, f.rl, f.rr, dayDisabled(y, m, d),
                  'data-pick="' + isoDay(y, m, d) + '" data-key="' + key + '"');
              }).join("") + "</div>";
            }).join("") + "</div>";
        } else {
          html += '<div class="flex w-[220px] shrink-0 flex-col items-start gap-[4px]" data-panel-root>' + header(i, nv);
          for (var r = 0; r < 4; r++) {
            html += '<div class="flex h-[36px] w-full items-center justify-center px-[16px]">';
            for (var c = 0; c < 3; c++) {
              var mm = r * 3 + c + 1, mk = monthKey(y, mm), g = flags(mk, c, 2, false, false);
              html += cellHtml("month", MONTHS_SHORT[mm - 1], MONTHS_LONG[mm - 1] + " " + y, g.selected, g.fill, g.rl, g.rr, monthDisabled(y, mm),
                'data-pick="' + isoMonth(y, mm) + '" data-key="' + mk + '"');
            }
            html += "</div>";
          }
          html += "</div>";
        }
      }
      bodyEl.innerHTML = html;

      if (presetsEl) {
        presetsEl.innerHTML = presets.map(function (p) {
          var active = p.id === state.presetId;
          return '<button type="button" aria-pressed="' + active + '" data-preset="' + esc(p.id) + '" class="flex w-full cursor-pointer items-start border-0 bg-transparent px-[4px] py-0 text-left type-label-regular-s ' + FOCUS_RING + '">' +
            '<span class="min-w-0 flex-1 truncate py-[8px] pl-[12px] pr-[4px] ' +
            (active
              ? "bg-[var(--component-calendar-presetarea-activeperiod-background,#CEEDFE)] text-[color:var(--component-calendar-presetarea-activeperiod-text,#343438)]"
              : "text-[color:var(--component-calendar-text-default,#343438)] hover:bg-[var(--component-calendar-presetarea-hoverperiod-background,#EDF8FF)]") +
            '">' + esc(p.label) + "</span></button>";
        }).join("");
      }
      if (applyEl) {
        var complete = selection === "range" ? sel.start !== null && sel.end !== null : sel.start !== null;
        applyEl.disabled = !complete;
        applyEl.className = BTN_BASE + (complete ? BTN_PRIMARY : BTN_PRIMARY_DISABLED);
      }
    }

    // ---- actions ----
    function emit() {
      if (cfg.readout) {
        var el = document.getElementById(cfg.readout);
        if (el) el.textContent = selection === "range" ? JSON.stringify({ start: sel.start, end: sel.end }) : JSON.stringify(sel.start);
      }
    }
    function pick(iso) {
      closeBubble();
      state.hoverKey = null; state.presetId = null;
      var p = parse(iso);
      if (selection === "single") sel = { start: iso, end: null };
      else if (sel.start && !sel.end) {
        var k = keyOf(p), sk = keyOf(parse(sel.start));
        sel = k >= sk ? { start: sel.start, end: iso } : { start: iso, end: sel.start };
      } else sel = { start: iso, end: null };
      paint(); emit();
    }
    function setBase(b) { base = b; closeBubble(); paint(); }

    function closeBubble() {
      if (bubbleCleanup) bubbleCleanup();
      bubbleCleanup = null;
      if (bubble) bubble.remove();
      bubble = null;
      if (state.picker) { state.picker = null; if (bodyEl) paintHeadersOnly(); }
    }
    function paintHeadersOnly() {
      Array.prototype.forEach.call(bodyEl.querySelectorAll("[data-picker]"), function (b) { b.setAttribute("aria-expanded", "false"); });
    }

    function bubbleHtml(inner, cls) {
      return '<div class="mt-[3px] flex flex-col items-center">' + ICON_ARROW +
        '<div class="box-border border border-solid border-[color:var(--component-calendar-popover-border,#D6D6DD)] bg-[var(--component-calendar-popover-background,#FFFFFF)] shadow-[var(--component-calendar-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))] ' + cls + '">' + inner + "</div></div>";
    }
    function openBubble(anchor, panel, kind) {
      var same = state.picker && state.picker.panel === panel && state.picker.kind === kind;
      closeBubble();
      if (same) return;
      state.picker = { panel: panel, kind: kind };
      anchor.setAttribute("aria-expanded", "true");
      var ym = panelMonth(panel);
      var inner, cls;
      if (kind === "month") {
        cls = "flex w-[234px] flex-col gap-[4px] p-[16px]";
        inner = [0, 1, 2, 3].map(function (r) {
          return '<div class="flex h-[36px] items-center justify-center">' + [0, 1, 2].map(function (c) {
            var mm = r * 3 + c + 1;
            return cellHtml("month", MONTHS_SHORT[mm - 1], MONTHS_LONG[mm - 1], mm === ym.m, false, false, false, monthDisabled(ym.y, mm), 'data-bubble-month="' + mm + '"');
          }).join("") + "</div>";
        }).join("");
      } else {
        cls = "w-[82px]";
        var thisYear = new Date().getFullYear();
        var top = maxP ? maxP.y : thisYear + 2, bottom = minP ? minP.y : thisYear - 100;
        top = Math.max(top, base.y + panelCount); bottom = Math.min(bottom, base.y);
        var list = "";
        for (var y = top; y >= bottom; y--) {
          var s = y === ym.y;
          list += '<button type="button" aria-pressed="' + s + '" data-bubble-year="' + y + '" ' + (s ? "data-selected " : "") +
            'class="mx-[8px] flex h-[28px] w-[calc(100%-16px)] cursor-pointer items-center rounded-[14px] border-0 px-[8px] text-left ' +
            (s
              ? "bg-[var(--component-calendar-selecteditem-background-default,#0174BC)] text-[color:var(--component-calendar-selecteditem-text,#FFFFFF)] type-label-bold-s"
              : "bg-transparent text-[color:var(--component-calendar-text-default,#343438)] type-label-regular-s hover:bg-[var(--component-calendar-hoveritem-background,#EDF8FF)]") +
            " " + FOCUS_RING + '">' + y + "</button>";
        }
        inner = '<div data-year-list class="fmb-calendar-year-scroll h-[267px] overflow-y-auto py-[10px]">' + list + "</div>";
      }
      bubble = document.createElement("div");
      bubble.setAttribute("role", "dialog");
      bubble.setAttribute("aria-label", kind === "month" ? "Choose month" : "Choose year");
      bubble.style.cssText = "position:fixed;z-index:1000;transform:translateX(-50%);";
      bubble.innerHTML = bubbleHtml(inner, cls);
      document.body.appendChild(bubble);
      function place() {
        var r = anchor.getBoundingClientRect();
        bubble.style.top = r.bottom + "px";
        bubble.style.left = r.left + r.width / 2 + "px";
      }
      place();
      var listEl = bubble.querySelector("[data-year-list]");
      if (listEl) {
        var row = listEl.querySelector("[data-selected]");
        if (row) listEl.scrollTop = row.offsetTop - listEl.clientHeight / 2 + row.clientHeight / 2;
      }
      var onOutside = function (e) { if (!bubble.contains(e.target) && !anchor.contains(e.target)) closeBubble(); };
      var onKey = function (e) { if (e.key === "Escape") { closeBubble(); anchor.focus(); } };
      var onScroll = function (e) { if (!bubble.contains(e.target)) place(); };
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("keydown", onKey);
      window.addEventListener("scroll", onScroll, true);
      window.addEventListener("resize", place);
      bubbleCleanup = function () {
        document.removeEventListener("mousedown", onOutside);
        document.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", onScroll, true);
        window.removeEventListener("resize", place);
      };
      bubble.addEventListener("click", function (e) {
        var mb = e.target.closest("[data-bubble-month]"), yb = e.target.closest("[data-bubble-year]");
        if (mb && !mb.disabled) setBase(addMonths({ y: ym.y, m: +mb.dataset.bubbleMonth }, -panel));
        else if (yb) setBase(view === "day" ? addMonths({ y: +yb.dataset.bubbleYear, m: ym.m }, -panel) : { y: +yb.dataset.bubbleYear - panel, m: base.m });
      });
    }

    root.addEventListener("click", function (e) {
      var t = e.target;
      var pk = t.closest("[data-pick]");
      if (pk && !pk.disabled) return pick(pk.dataset.pick);
      var pr = t.closest("[data-preset]");
      if (pr) {
        var p = presets.filter(function (x) { return x.id === pr.dataset.preset; })[0];
        state.presetId = p.id;
        if (p.days && cfg.presetEnd) {
          var endIso = cfg.presetEnd, startIso = addDays(endIso, -(p.days - 1));
          sel = selection === "range" ? { start: startIso, end: endIso } : { start: endIso, end: null };
          var sp = parse(sel.start); base = { y: sp.y, m: sp.m };
          emit();
        }
        closeBubble(); paint();
        return;
      }
      var nv = t.closest("[data-nav]");
      if (nv && !nv.disabled) {
        if (nv.dataset.nav === "prev") setBase(nav().prevBase);
        else setBase(view === "day" ? addMonths(base, 1) : { y: base.y + 1, m: base.m });
        return;
      }
      var lb = t.closest("[data-picker]");
      if (lb) return openBubble(lb, +lb.dataset.panel, lb.dataset.picker);
      if (t.closest("[data-cal-cancel]") && cfg.readout) {
        var el = document.getElementById(cfg.readout + "-action");
        if (el) el.textContent = "Cancel clicked";
      }
      if (t.closest("[data-cal-apply]") && !applyEl.disabled && cfg.readout) {
        var ap = document.getElementById(cfg.readout + "-action");
        if (ap) ap.textContent = "Apply clicked with " + (selection === "range" ? sel.start + " → " + sel.end : sel.start);
      }
    });
    bodyEl.addEventListener("mouseover", function (e) {
      if (selection !== "range") return;
      var c = e.target.closest("[data-key]");
      var k = c ? +c.dataset.key : null;
      if (k !== state.hoverKey && sel.start && !sel.end) { state.hoverKey = k; paint(); }
    });
    bodyEl.addEventListener("mouseleave", function () {
      if (state.hoverKey !== null) { state.hoverKey = null; paint(); }
    });

    paint();
  }

  // Lets date-picker.js mount a fresh calendar each time its panel opens.
  window.FMBDocs = window.FMBDocs || {};
  window.FMBDocs.createCalendar = createCalendar;

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("[data-calendar-demo]"), function (el) {
      createCalendar(el, JSON.parse(el.dataset.calendarConfig || "{}"));
    });
  });
})();
