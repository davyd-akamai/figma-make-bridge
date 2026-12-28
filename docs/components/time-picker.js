// Mirrors components/TimePicker.tsx: a text input + clock button inside one bordered box, typed input
// parsed against the display format (12h/24h, optional seconds), invalid / out-of-range text turns the
// field red and is kept until corrected, a fixed-position dropdown appended to document.body (same
// technique as the real component's shared Popover) listing times stepped by hourStep/minuteStep and
// filtered by min/max, and keyboard nav (ArrowDown/Up, Home/End, Enter, Escape).
// Every Tailwind class string below is copied verbatim from TimePicker.tsx — docs/ is excluded from the
// Tailwind scan (`@source not "../docs"`), so a class that isn't spelled out in components/ has no CSS.
(function () {
  var ICON_CLOCK =
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 1.66668C5.39767 1.66668 1.66671 5.39764 1.66671 10C1.66671 14.6024 5.39767 18.3333 10 18.3333C14.6024 18.3333 18.3334 14.6024 18.3334 10C18.3334 5.39764 14.6024 1.66668 10 1.66668ZM10 3.33334C13.6819 3.33334 16.6667 6.31811 16.6667 10C16.6667 13.6819 13.6819 16.6667 10 16.6667C6.31814 16.6667 3.33337 13.6819 3.33337 10C3.33337 6.31811 6.31814 3.33334 10 3.33334ZM10.4183 7.08332C10.4183 6.62216 10.0444 6.24832 9.58329 6.24832C9.12213 6.24832 8.74829 6.62216 8.74829 7.08332V11.7228L11.237 13.216C11.6325 13.4533 12.1454 13.325 12.3826 12.9296C12.6199 12.5342 12.4917 12.0212 12.0962 11.784L10.4183 10.7772V7.08332Z"/></svg>';
  var ICON_INFO =
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 3.33333C6.3181 3.33333 3.33333 6.3181 3.33333 10C3.33333 13.6819 6.3181 16.6667 10 16.6667C13.6819 16.6667 16.6667 13.6819 16.6667 10C16.6667 6.3181 13.6819 3.33333 10 3.33333ZM1.66667 10C1.66667 5.39763 5.39763 1.66667 10 1.66667C14.6024 1.66667 18.3333 5.39763 18.3333 10C18.3333 14.6024 14.6024 18.3333 10 18.3333C5.39763 18.3333 1.66667 14.6024 1.66667 10ZM9.16667 5.83333C9.16667 5.3731 9.53976 5 10 5H10.0083C10.4686 5 10.8417 5.3731 10.8417 5.83333C10.8417 6.29357 10.4686 6.66667 10.0083 6.66667H10C9.53976 6.66667 9.16667 6.29357 9.16667 5.83333ZM10 7.91667C10.4602 7.91667 10.8333 8.28976 10.8333 8.75V14.1667C10.8333 14.6269 10.4602 15 10 15C9.53976 15 9.16667 14.6269 9.16667 14.1667V8.75C9.16667 8.28976 9.53976 7.91667 10 7.91667Z"/></svg>';

  var FIELD_PADDING =
    "gap-[var(--global-spacing-s16,16px)] pl-[var(--global-spacing-s12,12px)] pr-[var(--global-spacing-s8,8px)] py-[var(--global-spacing-s6,6px)]";
  var BOX_INTERACTIVE =
    "border-[var(--component-timepicker-default-border,#83838C)] [&:hover:not(:focus-within)]:border-[var(--component-timepicker-hover-border,#3D3D42)] focus-within:border-[var(--component-timepicker-focus-border,#0174BC)]";
  var BOX_ERROR = "border-[var(--component-timepicker-error-border,#D63C42)]";
  var BOX_DISABLED =
    "cursor-not-allowed border-[var(--component-timepicker-disabled-border,#C2C2CA)] bg-[var(--component-timepicker-disabled-background,#EDEDF2)]";

  // ---- time helpers (same rules as components/internal/time.ts) ----
  var VALUE_RE = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;
  var T12 = /^(0?[1-9]|1[0-2]):([0-5]\d) ?([aApP][mM])$/;
  var T12S = /^(0?[1-9]|1[0-2]):([0-5]\d):([0-5]\d) ?([aApP][mM])$/;
  var T24 = /^([01]?\d|2[0-3]):([0-5]\d)$/;
  var T24S = /^([01]?\d|2[0-3]):([0-5]\d):([0-5]\d)$/;
  function pad(n) { return String(n).padStart(2, "0"); }
  function parseValue(v) {
    if (!v) return null;
    var m = VALUE_RE.exec(v.trim());
    return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] || 0) : null;
  }
  function toValue(t, sec) {
    var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    return sec ? pad(h) + ":" + pad(m) + ":" + pad(s) : pad(h) + ":" + pad(m);
  }
  function formatTime(t, fmt, sec) {
    var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    var mmss = sec ? pad(m) + ":" + pad(s) : pad(m);
    if (fmt === "24h") return pad(h) + ":" + mmss;
    return pad(h % 12 || 12) + ":" + mmss + " " + (h >= 12 ? "PM" : "AM");
  }
  function parseTime(text, fmt, sec) {
    var t = text.trim(), m;
    if (fmt === "24h") {
      m = (sec ? T24S : T24).exec(t);
      return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + (sec ? Number(m[3]) : 0) : null;
    }
    m = (sec ? T12S : T12).exec(t);
    if (!m) return null;
    var h = Number(m[1]);
    var mer = (sec ? m[4] : m[3]).toUpperCase();
    if (mer === "AM") h = h === 12 ? 0 : h; else h = h === 12 ? 12 : h + 12;
    return h * 3600 + Number(m[2]) * 60 + (sec ? Number(m[3]) : 0);
  }
  function defaultPlaceholder(fmt, sec) {
    if (fmt === "24h") return sec ? "HH:mm:ss" : "HH:mm";
    return sec ? "hh:mm:ss" : "hh:mm";
  }
  function buildList(hs, ms, lo, hi) {
    var out = [];
    hs = Math.max(1, Math.floor(hs)); ms = Math.max(1, Math.floor(ms));
    lo = lo == null ? 0 : lo; hi = hi == null ? 86399 : hi;
    for (var h = 0; h < 24; h += hs) for (var m = 0; m < 60; m += ms) {
      var t = h * 3600 + m * 60;
      if (t >= lo && t <= hi) out.push(t);
    }
    return out;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  function createTimePicker(root, cfg) {
    var format = cfg.format || "12h";
    var seconds = !!cfg.seconds;
    var labelPosition = cfg.labelPosition || "top";
    var disabled = !!cfg.disabled, readOnly = !!cfg.readOnly;
    var minS = parseValue(cfg.min), maxS = parseValue(cfg.max);
    var items = buildList(cfg.hourStep || 1, cfg.minuteStep == null ? 15 : cfg.minuteStep, minS, maxS);
    var hint = cfg.placeholder || defaultPlaceholder(format, seconds);
    var state = { value: parseValue(cfg.value), open: false, highlighted: -1, editing: null, invalid: false };
    var columnClass = "w-[160px] min-w-[140px] max-w-[200px]";
    var labelClass = "type-label-bold-s shrink-0 text-[color:var(--component-timepicker-label,#343438)] " +
      (labelPosition === "left" ? "flex h-[34px] items-center" : "block pb-[var(--global-spacing-s8,8px)]");
    var rowClass = "inline-flex max-w-full items-start " + (labelPosition === "left" ? "gap-[var(--global-spacing-s12,12px)]" : "flex-col");
    var info = cfg.infoIcon
      ? '<span class="shrink-0"><button type="button" data-fmb-tooltip="' + esc(cfg.infoText || "More information") + '" aria-label="' + esc(cfg.infoText || "More information") +
        '" class="flex h-[34px] shrink-0 cursor-pointer items-center justify-center px-[var(--global-spacing-s8,8px)] text-[color:var(--component-timepicker-default-infoicon,#696970)]">' + ICON_INFO + "</button></span>"
      : "";

    if (readOnly) {
      root.innerHTML =
        '<div class="' + rowClass + '">' + (cfg.label ? '<span class="' + labelClass + '">' + esc(cfg.label) + "</span>" : "") +
        '<div class="flex items-start"><div class="flex h-[34px] items-center pl-[var(--global-spacing-s12,12px)] pr-[var(--global-spacing-s8,8px)] ' + columnClass + '">' +
        '<span class="type-label-regular-s min-w-0 flex-1 truncate text-[color:var(--component-timepicker-readonly-text,#343438)]">' +
        (state.value == null ? "" : esc(formatTime(state.value, format, seconds))) + "</span></div>" + info + "</div></div>";
      return;
    }

    root.innerHTML =
      '<div class="' + rowClass + '">' +
      (cfg.label ? '<label class="' + labelClass + '">' + esc(cfg.label) + "</label>" : "") +
      '<div class="flex items-start"><div class="' + columnClass + '">' +
      '<div data-tp-field class="box-border flex h-[34px] w-full min-w-0 items-center border border-solid bg-[var(--component-timepicker-default-background,#FFFFFF)] ' + FIELD_PADDING + '">' +
      '<input data-tp-input type="text" role="combobox" autocomplete="off" aria-haspopup="listbox" aria-expanded="false" aria-label="' + esc(cfg.label || hint) + '" placeholder="' + esc(hint) + '" />' +
      '<button data-tp-toggle type="button" tabindex="-1" aria-label="Open time list"></button></div>' +
      '<p data-tp-msg class="type-label-semibold-xs w-full pt-[var(--global-spacing-s4,4px)] pr-[var(--global-spacing-s24,24px)]" hidden></p>' +
      "</div>" + info + "</div></div>";

    var fieldEl = root.querySelector("[data-tp-field]");
    var inputEl = root.querySelector("[data-tp-input]");
    var toggleEl = root.querySelector("[data-tp-toggle]");
    var msgEl = root.querySelector("[data-tp-msg]");
    var listWrap = null, listEl = null, rafId = null;

    toggleEl.innerHTML = ICON_CLOCK;
    inputEl.disabled = disabled;
    toggleEl.disabled = disabled;

    function hasError() { return !!cfg.errorText || state.invalid; }
    function indexOfTime(t) {
      if (t == null) return -1;
      for (var i = 0; i < items.length; i++) if (Math.floor(items[i] / 60) === Math.floor(t / 60)) return i;
      return -1;
    }
    function forbidden(t) { return (minS != null && t < minS) || (maxS != null && t > maxS); }

    function sync() {
      var base = "box-border flex h-[34px] w-full min-w-0 items-center border border-solid bg-[var(--component-timepicker-default-background,#FFFFFF)] " + FIELD_PADDING + " ";
      fieldEl.className = base + (disabled ? BOX_DISABLED : hasError() ? BOX_ERROR : BOX_INTERACTIVE);
      var text = disabled
        ? "text-[color:var(--component-timepicker-disabled-text,#A3A3AB)] placeholder:text-[color:var(--component-timepicker-disabled-text,#A3A3AB)]"
        : "text-[color:var(--component-timepicker-filled-text,#343438)] placeholder:text-[color:var(--component-timepicker-default-text,#696970)]";
      inputEl.className = "type-label-regular-s h-[16px] w-full min-w-0 flex-1 border-none bg-transparent p-0 outline-none placeholder:italic disabled:cursor-not-allowed " + text + (disabled ? "" : " cursor-text");
      toggleEl.className = "inline-flex shrink-0 items-center justify-center " +
        (disabled ? "text-[color:var(--component-timepicker-disabled-icon,#A3A3AB)] cursor-not-allowed" : "text-[color:var(--component-timepicker-default-icon,#3D3D42)] cursor-pointer");
      inputEl.setAttribute("aria-expanded", state.open ? "true" : "false");
      if (hasError()) inputEl.setAttribute("aria-invalid", "true"); else inputEl.removeAttribute("aria-invalid");
      var shown = state.editing != null ? state.editing : state.value == null ? "" : formatTime(state.value, format, seconds);
      if (inputEl.value !== shown) inputEl.value = shown;
      if (cfg.errorText) {
        msgEl.hidden = false; msgEl.textContent = cfg.errorText;
        msgEl.style.color = "var(--component-timepicker-error-hinttext,#B82329)";
      } else if (cfg.helperText) {
        msgEl.hidden = false; msgEl.textContent = cfg.helperText;
        msgEl.style.color = "var(--component-timepicker-default-hinttext,#696970)";
      } else msgEl.hidden = true;
    }

    function positionList() {
      if (!listWrap) return;
      var r = fieldEl.getBoundingClientRect();
      listWrap.style.top = r.bottom + "px"; listWrap.style.left = r.left + "px"; listWrap.style.width = r.width + "px";
    }
    function removeList() {
      if (!listWrap) return;
      listWrap.remove(); listWrap = null; listEl = null;
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousedown", onOutside);
    }
    function onOutside(e) {
      if (fieldEl.contains(e.target) || (listWrap && listWrap.contains(e.target))) return;
      closeDropdown();
    }
    function highlight() {
      if (!listEl) return;
      Array.prototype.forEach.call(listEl.children, function (li, i) {
        li.classList.toggle("bg-[var(--component-dropdown-background-hover,#EDF8FF)]", i === state.highlighted);
        if (i === state.highlighted) li.scrollIntoView({ block: "nearest" });
      });
    }
    function renderList() {
      removeList();
      if (!state.open) return;
      listWrap = document.createElement("div");
      listWrap.style.position = "fixed"; listWrap.style.zIndex = "1000";
      positionList();
      var loop = function () { positionList(); rafId = requestAnimationFrame(loop); };
      rafId = requestAnimationFrame(loop);
      listEl = document.createElement("ul");
      listEl.setAttribute("role", "listbox");
      listEl.className =
        "mt-[var(--global-spacing-s4,4px)] max-h-[200px] overflow-y-auto bg-[var(--component-dropdown-background-default,#FFFFFF)] py-[var(--global-spacing-s4,4px)] shadow-[var(--component-dropdown-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))]";
      items.forEach(function (t, i) {
        var li = document.createElement("li");
        li.setAttribute("role", "option");
        li.className = "type-label-regular-s cursor-pointer px-[var(--global-spacing-s12,12px)] py-[var(--global-spacing-s8,8px)] text-[color:var(--component-dropdown-text-default,#343438)]";
        li.textContent = formatTime(t, format, false);
        li.addEventListener("mouseenter", function () { state.highlighted = i; highlight(); });
        li.addEventListener("mousedown", function (e) { e.preventDefault(); });
        li.addEventListener("click", function () { selectItem(t); });
        listEl.appendChild(li);
      });
      listWrap.appendChild(listEl);
      document.body.appendChild(listWrap);
      document.addEventListener("mousedown", onOutside);
      highlight();
    }
    function openDropdown() {
      if (disabled || !items.length) return;
      state.highlighted = indexOfTime(state.value); state.open = true; sync(); renderList();
    }
    function closeDropdown() { state.open = false; state.highlighted = -1; removeList(); sync(); }
    function selectItem(t) {
      state.invalid = false; state.editing = null; state.value = t;
      closeDropdown(); inputEl.focus();
    }

    inputEl.addEventListener("input", function () {
      var text = inputEl.value;
      state.editing = text;
      if (text.trim() === "") { state.invalid = false; state.editing = null; state.value = null; sync(); return; }
      var p = parseTime(text, format, seconds);
      if (p == null || forbidden(p)) { state.invalid = true; sync(); return; }
      state.invalid = false; state.editing = null; state.value = p;
      if (state.open) { state.highlighted = indexOfTime(p); highlight(); }
      sync();
    });
    inputEl.addEventListener("click", function () { if (!state.open) openDropdown(); });
    inputEl.addEventListener("blur", function () { if (!state.invalid) state.editing = null; closeDropdown(); });
    inputEl.addEventListener("keydown", function (e) {
      if (disabled) return;
      if (!state.open) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter") { e.preventDefault(); openDropdown(); }
        return;
      }
      if (e.key === "ArrowDown") { e.preventDefault(); state.highlighted = state.highlighted < 0 ? 0 : Math.min(state.highlighted + 1, items.length - 1); highlight(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); state.highlighted = state.highlighted < 0 ? items.length - 1 : Math.max(state.highlighted - 1, 0); highlight(); }
      else if (e.key === "Home") { e.preventDefault(); state.highlighted = 0; highlight(); }
      else if (e.key === "End") { e.preventDefault(); state.highlighted = items.length - 1; highlight(); }
      else if (e.key === "Enter") { e.preventDefault(); if (state.highlighted >= 0) selectItem(items[state.highlighted]); else closeDropdown(); }
      else if (e.key === "Escape") { e.preventDefault(); closeDropdown(); }
      else if (e.key === "Tab") closeDropdown();
    });
    toggleEl.addEventListener("mousedown", function (e) { e.preventDefault(); });
    toggleEl.addEventListener("click", function () { if (state.open) closeDropdown(); else openDropdown(); inputEl.focus(); });

    sync();
  }

  window.FMBDocs = window.FMBDocs || {};
  window.FMBDocs.createTimePicker = createTimePicker;

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("[data-timepicker-demo]"), function (el) {
      createTimePicker(el, JSON.parse(el.dataset.timepickerConfig || "{}"));
    });
  });
})();
