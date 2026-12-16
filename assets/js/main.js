/* TameTV Web v2: Progressive Enhancement & Live 1.6.3 Interactive Stage
   1. Sticky header fallback + daylight adaptation over Grandparent Mode band
   2. Responsive navbar popover & language picker sync + anchor-positioning fallback
   3. Live 1.6.3 Remote + 4K OLED TV interactive stage (Remote, Touchpad, Apps, Cast, Keyboard)
   4. Accessible Everyday Speed showcase tabs with ambient mood sync */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------ 1. Sticky Header & Light Band */
  const header = document.querySelector("[data-header]");
  const sentinel = document.querySelector("[data-header-sentinel]");
  if (header && sentinel) {
    const useStuckFallback = !CSS.supports("container-type", "scroll-state");
    const syncScrolled = (scrolled) => {
      header.classList.toggle("is-scrolled", scrolled);
      if (useStuckFallback) header.classList.toggle("is-stuck", scrolled);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        syncScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    syncScrolled(window.scrollY > 4);
  }

  const lightBand = document.querySelector("[data-light-band]");
  if (header && lightBand) {
    let ticking = false;
    const updateHeaderTheme = () => {
      ticking = false;
      const rect = lightBand.getBoundingClientRect();
      const headerHeight = header.offsetHeight || 64;
      const overLight = rect.top <= headerHeight + 2 && rect.bottom >= headerHeight * 0.5;
      header.classList.toggle("is-over-light", overLight);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeaderTheme);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateHeaderTheme();
  }

  /* ------------------------------------------------------------------ 2. Responsive Navbar & Language Picker */
  const navMenu = document.querySelector("[data-nav-menu]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const langTrigger = document.querySelector("[data-lang-trigger]");
  const langMenu = document.querySelector("[data-lang-menu]");
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  const supportsAnchorArea = CSS.supports("position-area", "block-end");
  const wideQuery = window.matchMedia("(min-width: 768px)");

  function positionLangFallback() {
    if (!langTrigger || !langMenu || supportsAnchorArea || !wideQuery.matches) return;
    const rect = langTrigger.getBoundingClientRect();
    const menuRect = langMenu.getBoundingClientRect();
    const gap = 8;
    let top = rect.bottom + gap;
    if (top + menuRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - menuRect.height - gap);
    }
    const left = Math.max(
      12,
      Math.min(rect.right - menuRect.width, window.innerWidth - menuRect.width - 12)
    );
    langMenu.style.top = `${top}px`;
    langMenu.style.left = `${left}px`;
  }

  function syncNavLayout() {
    const isWide = wideQuery.matches;

    if (navMenu) {
      if (isWide) {
        if (navMenu.matches?.(":popover-open")) navMenu.hidePopover?.();
        navMenu.removeAttribute("popover");
        navToggle?.setAttribute("aria-expanded", "false");
      } else if (supportsPopover) {
        navMenu.setAttribute("popover", "auto");
      }
    }

    if (langMenu && langTrigger) {
      langMenu.style.top = "";
      langMenu.style.left = "";
      if (isWide && supportsPopover) {
        langMenu.setAttribute("popover", "auto");
        langMenu.hidden = false;
      } else {
        if (langMenu.matches?.(":popover-open")) langMenu.hidePopover?.();
        langMenu.removeAttribute("popover");
        langMenu.hidden = true;
      }
      langTrigger.setAttribute("aria-expanded", "false");
    }
  }

  if (navMenu && navToggle) {
    navMenu.addEventListener("toggle", (event) => {
      navToggle.setAttribute("aria-expanded", String(event.newState === "open"));
    });

    navMenu.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link && !wideQuery.matches && navMenu.matches?.(":popover-open")) {
        navMenu.hidePopover?.();
      }
    });

    if (!supportsPopover) {
      navToggle.addEventListener("click", () => {
        const open = navToggle.getAttribute("aria-expanded") === "true";
        navMenu.classList.toggle(":popover-open", !open);
        navToggle.setAttribute("aria-expanded", String(!open));
      });
    }
  }

  if (langTrigger && langMenu) {
    langMenu.addEventListener("toggle", (event) => {
      const open = event.newState === "open";
      langTrigger.setAttribute("aria-expanded", String(open));
      if (open) positionLangFallback();
    });

    langTrigger.addEventListener("click", () => {
      if (!wideQuery.matches || !supportsPopover) {
        const nextHidden = !langMenu.hidden;
        langMenu.hidden = nextHidden;
        langTrigger.setAttribute("aria-expanded", String(!nextHidden));
      }
    });
  }

  syncNavLayout();
  wideQuery.addEventListener("change", syncNavLayout);
  window.addEventListener("resize", () => {
    if (langMenu?.matches?.(":popover-open")) positionLangFallback();
  });

  /* ------------------------------------------------------------------ 3. Live 1.6.3 Interactive Stage */
  const stage = document.querySelector("[data-live-stage]");
  if (stage) {
    const tvName = stage.dataset.tvName || "OLED TV";
    const stageTabs = Array.from(stage.querySelectorAll("[data-stage-tab]"));
    const stagePanels = Array.from(stage.querySelectorAll("[data-stage-panel]"));
    const phoneTabs = Array.from(stage.querySelectorAll("[data-phone-tab]"));
    const signalPulse = stage.querySelector("[data-signal-pulse]");

    // TV elements
    const tvEl = stage.querySelector("[data-oled-tv]");
    const tvArts = Array.from(stage.querySelectorAll("[data-tv-art]"));
    const tvOsdTop = stage.querySelector("[data-tv-osd-top]");
    const tvVol = stage.querySelector("[data-tv-vol]");
    const tvVolFill = stage.querySelector("[data-tv-vol-fill]");
    const tvVolNum = stage.querySelector("[data-tv-vol-num]");
    const tvBannerTile = stage.querySelector("[data-tv-banner-tile]");
    const tvBannerName = stage.querySelector("[data-tv-banner-name]");
    const tvSearchText = stage.querySelector("[data-tv-search-text]");
    const tvCastLabel = stage.querySelector("[data-tv-cast-label]");
    const tvScrubber = stage.querySelector("[data-tv-scrubber]");
    const tvProgress = stage.querySelector("[data-tv-progress]");
    const tvTime = stage.querySelector("[data-tv-time]");
    const tvCards = Array.from(stage.querySelectorAll("[data-tv-card]"));

    // Remote view elements
    const receiptEl = stage.querySelector("[data-receipt]");
    const appsReceiptEl = stage.querySelector("[data-apps-receipt]");
    const statusPill = stage.querySelector("[data-status-pill]");
    const statusText = stage.querySelector("[data-status-text]");
    const connectedLabel = statusText ? statusText.textContent : "Connected";
    const powerBtn = stage.querySelector('[data-act="power"]');
    const inputBtn = stage.querySelector("[data-input-label]");
    const sleepBtn = stage.querySelector("[data-sleep-label]");
    const chToggleBtn = stage.querySelector('[data-act="toggle-ch"]');
    const muteBtn = stage.querySelector('[data-act="mute"]');
    const mediaPill = stage.querySelector("[data-media-pill]");
    const chPill = stage.querySelector("[data-ch-pill]");
    const micBtn = stage.querySelector('[data-act="mic"]');
    const centerEl = stage.querySelector("[data-center-mode]");
    const dpadEl = stage.querySelector("[data-dpad]");
    const touchpadEl = stage.querySelector("[data-touchpad]");
    const touchpadCursor = stage.querySelector("[data-touchpad-cursor]");
    const touchpadTrail = stage.querySelector("[data-touchpad-trail]");
    const padToggleBtn = stage.querySelector('[data-act="toggle-pad"]');

    // Cast & Keyboard elements
    const castPreviewImg = stage.querySelector("[data-cast-preview-img]");
    const castCountEl = stage.querySelector("[data-cast-count]");
    const castThumbs = Array.from(stage.querySelectorAll("[data-cast-idx]"));
    const castToggleBtn = stage.querySelector("[data-cast-toggle]");
    const kbInput = stage.querySelector("[data-kb-input]");
    const kbModes = Array.from(stage.querySelectorAll("[data-kb-type]"));

    const stageI18nEl = stage.querySelector("[data-stage-i18n]");
    let rawStageI18n = {};
    if (stageI18nEl) {
      try {
        rawStageI18n = JSON.parse(stageI18nEl.textContent || "{}") || {};
      } catch (_) {
        rawStageI18n = {};
      }
    }
    const ui = {
      sleep_chip: "Sleep",
      standby: "Standby",
      awake_fmt: "{tv} awake",
      standby_fmt: "{tv} standby",
      sleep_off: "Sleep timer off",
      sleep_set_fmt: "Sleep timer {time}",
      sleep_osd_off: "Sleep off",
      sleep_osd_fmt: "Sleep {time}",
      channel_fmt: "Channel {ch}",
      ch_osd_fmt: "CH {ch}",
      ch_rocker: "Channel rocker",
      media_controls: "Media controls",
      muted: "Muted",
      volume_fmt: "Volume {vol}",
      opened_fmt: "Opened {app}",
      back: "Back",
      home: "Home",
      playing: "Playing",
      paused: "Paused",
      rewind: "Rewind 10s",
      forward: "Forward 10s",
      voice_sample: "Voice: Sci-Fi movies",
      touchpad: "Swipe touchpad",
      dpad: "D-pad",
      slideshow_paused: "Slideshow paused",
      slideshow_playing: "Slideshow playing",
      ...rawStageI18n,
    };
    const fmt = (tpl, val) => String(tpl).replace(/%?\{[^}]+\}|%[sd]/g, String(val));

    const APPS = [
      { name: "Streamly", cls: "r-app__tile--streamly" },
      { name: "Tubeview", cls: "r-app__tile--tubeview" },
      { name: "Cinemo", cls: "r-app__tile--cinemo" },
      { name: "Kidzone", cls: "r-app__tile--kidzone" },
      { name: "Newsnow", cls: "r-app__tile--newsnow" },
      { name: "Soundwave", cls: "r-app__tile--soundwave" },
      { name: "Fitloop", cls: "r-app__tile--fitloop" },
      { name: "Gamebox", cls: "r-app__tile--gamebox" },
    ];
    const INPUTS = ["HDMI 2", "Apple TV", "HDMI 1"];
    const SLEEPS = [ui.sleep_chip || "Sleep", "30 min", "60 min"];
    const CAST_ARTS = ["road", "alpine", "cosmos"];

    const state = {
      mode: "remote",
      power: true,
      volume: 48,
      muted: false,
      channel: 12,
      inputIdx: 0,
      sleepIdx: 0,
      chMode: false,
      touchpad: false,
      focusedCard: 2,
      activeApp: 2,
      playing: true,
      progress: 0.36,
      castIdx: 1,
      castTimer: null,
      kbPassword: false,
    };

    const appButtons = Array.from(stage.querySelectorAll("[data-launch-app]"));

    let osdTimer = null;
    let volTimer = null;
    let scrubTimer = null;
    let receiptTimer = null;
    let micTimer = null;

    function firePulse() {
      if (!signalPulse || reducedMotion.matches) return;
      signalPulse.classList.remove("is-pulsing");
      void signalPulse.offsetWidth;
      signalPulse.classList.add("is-pulsing");
    }

    function setReceipt(text) {
      if (!receiptEl) return;
      receiptEl.textContent = `✓ ${text}`;
      receiptEl.classList.add("is-fresh");
      clearTimeout(receiptTimer);
      receiptTimer = setTimeout(() => receiptEl.classList.remove("is-fresh"), 900);
    }

    function showTopOsd(text) {
      if (!tvOsdTop) return;
      tvOsdTop.textContent = text;
      tvOsdTop.classList.add("is-visible");
      clearTimeout(osdTimer);
      osdTimer = setTimeout(() => tvOsdTop.classList.remove("is-visible"), 2000);
    }

    function showVolHud() {
      if (!tvVol || !tvVolFill || !tvVolNum) return;
      const ratio = state.muted ? 0 : state.volume / 100;
      tvVolFill.style.transform = `scaleX(${ratio})`;
      tvVolNum.textContent = state.muted ? "0" : String(state.volume);
      tvVol.classList.add("is-visible");
      clearTimeout(volTimer);
      volTimer = setTimeout(() => tvVol.classList.remove("is-visible"), 2200);
    }

    function showScrubber() {
      if (!tvScrubber || !tvProgress || !tvTime) return;
      tvProgress.style.transform = `scaleX(${state.progress.toFixed(2)})`;
      const totalSec = Math.round(state.progress * 2400);
      const mins = Math.floor(totalSec / 60);
      const secs = String(totalSec % 60).padStart(2, "0");
      tvTime.textContent = `${mins}:${secs}`;
      tvScrubber.classList.add("is-visible");
      clearTimeout(scrubTimer);
      scrubTimer = setTimeout(() => tvScrubber.classList.remove("is-visible"), 2400);
    }

    function setTvArt(artName) {
      tvArts.forEach((img) => {
        img.classList.toggle("is-visible", img.dataset.tvArt === artName);
      });
    }

    function wakeIfStandby() {
      if (state.power) return;
      state.power = true;
      stage.dataset.power = "on";
      tvEl?.setAttribute("data-power", "on");
      powerBtn?.setAttribute("aria-pressed", "false");
      statusPill?.classList.remove("is-standby");
      if (statusText) statusText.textContent = connectedLabel;
    }

    function setTvBanner(appIdx) {
      const app = APPS[appIdx] || APPS[0];
      if (tvBannerName) tvBannerName.textContent = app.name;
      if (tvBannerTile) {
        tvBannerTile.className = `tv-banner__tile ${app.cls}`;
        const sourceIcon = appButtons[appIdx]?.querySelector(".r-app__tile svg");
        if (sourceIcon) {
          tvBannerTile.replaceChildren(sourceIcon.cloneNode(true));
        }
      }
    }

    function syncAppGrid(appIdx) {
      const app = APPS[appIdx] || APPS[0];
      appButtons.forEach((btn) => {
        const active = Number(btn.dataset.launchApp) === appIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (appsReceiptEl) appsReceiptEl.textContent = `✓ ${app.name}`;
    }

    function updateFocusedCard(idx) {
      state.focusedCard = (idx + tvCards.length) % tvCards.length;
      state.activeApp = state.focusedCard;
      tvCards.forEach((card, i) => {
        card.classList.toggle("is-focused", i === state.focusedCard);
      });
      setTvBanner(state.focusedCard);
      syncAppGrid(state.focusedCard);
    }

    function openActiveApp() {
      const appIdx = state.activeApp;
      const app = APPS[appIdx] || APPS[0];
      tvCards.forEach((card, i) => {
        card.classList.toggle("is-focused", appIdx < tvCards.length && i === appIdx);
      });
      setTvBanner(appIdx);
      syncAppGrid(appIdx);
      setReceipt(fmt(ui.opened_fmt, app.name));
      showTopOsd(app.name);
      showScrubber();
    }

    function updateCast(idx) {
      state.castIdx = (idx + castThumbs.length) % castThumbs.length;
      const thumb = castThumbs[state.castIdx];
      const src = thumb?.dataset.castSrc;
      if (castPreviewImg && src) castPreviewImg.src = src;
      if (castCountEl) castCountEl.textContent = `${state.castIdx + 1} / ${castThumbs.length}`;
      if (tvCastLabel) tvCastLabel.textContent = `${tvName} · ${state.castIdx + 1} / ${castThumbs.length}`;
      castThumbs.forEach((btn, i) => {
        const active = i === state.castIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (state.mode === "cast") {
        setTvArt(CAST_ARTS[state.castIdx]);
      }
    }

    function stopSlideshow() {
      if (state.castTimer) {
        clearInterval(state.castTimer);
        state.castTimer = null;
      }
      castToggleBtn?.setAttribute("aria-pressed", "false");
    }

    function syncKeyboardToTv() {
      if (!kbInput || !tvSearchText) return;
      const raw = kbInput.value;
      if (!raw) {
        tvSearchText.textContent = "...";
      } else {
        tvSearchText.textContent = state.kbPassword ? "•".repeat(raw.length) : raw;
      }
    }

    function setMode(mode, { focusTab = false, focusInput = false } = {}) {
      if (!["remote", "apps", "cast", "keyboard"].includes(mode)) return;
      state.mode = mode;
      stage.dataset.mode = mode;

      if (mode !== "cast") stopSlideshow();
      tvVol?.classList.remove("is-visible");
      tvOsdTop?.classList.remove("is-visible");

      stageTabs.forEach((tab) => {
        const active = tab.dataset.stageTab === mode;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.toggleAttribute("focusgroupstart", active);
        if (active && focusTab) tab.focus();
      });

      stagePanels.forEach((panel) => {
        const active = panel.dataset.stagePanel === mode;
        if (active) {
          panel.hidden = false;
          panel.tabIndex = 0;
        } else {
          panel.hidden = "until-found";
          panel.removeAttribute("tabindex");
        }
      });

      phoneTabs.forEach((btn) => {
        const active = btn.dataset.phoneTab === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      wakeIfStandby();
      if (mode === "remote") setTvArt("road");
      else if (mode === "apps") setTvArt("cosmos");
      else if (mode === "cast") setTvArt(CAST_ARTS[state.castIdx]);
      else if (mode === "keyboard") {
        setTvArt("cosmos");
        syncKeyboardToTv();
        if (focusInput && kbInput) kbInput.focus({ preventScroll: true });
      }
      firePulse();
    }

    // Top Segmented Tabs
    stageTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => setMode(tab.dataset.stageTab));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = (index + 1) % stageTabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + stageTabs.length) % stageTabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = stageTabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          setMode(stageTabs[next].dataset.stageTab, { focusTab: true });
        }
      });
    });

    stagePanels.forEach((panel) => {
      panel.addEventListener("beforematch", () => setMode(panel.dataset.stagePanel));
    });

    // Phone 5-tab Liquid Glass Bar
    phoneTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.phoneTab;
        if (target === "settings") {
          setMode("remote");
          setReceipt(`${tvName} · ${INPUTS[state.inputIdx]} · Wi-Fi`);
          showTopOsd(`${tvName} · Wi-Fi`);
          return;
        }
        setMode(target);
      });
    });

    // Remote Key Actions
    stage.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;

      if (act === "power") {
        state.power = !state.power;
        stage.dataset.power = state.power ? "on" : "off";
        tvEl?.setAttribute("data-power", state.power ? "on" : "off");
        powerBtn?.setAttribute("aria-pressed", String(!state.power));
        statusPill?.classList.toggle("is-standby", !state.power);
        if (statusText) statusText.textContent = state.power ? connectedLabel : ui.standby;
        setReceipt(fmt(state.power ? ui.awake_fmt : ui.standby_fmt, tvName));
        firePulse();
        return;
      }

      wakeIfStandby();
      firePulse();

      switch (act) {
        case "input": {
          state.inputIdx = (state.inputIdx + 1) % INPUTS.length;
          const label = INPUTS[state.inputIdx];
          const span = inputBtn?.querySelector("span");
          if (span) span.textContent = label;
          setReceipt(label);
          showTopOsd(label);
          break;
        }
        case "sleep": {
          state.sleepIdx = (state.sleepIdx + 1) % SLEEPS.length;
          const label = SLEEPS[state.sleepIdx];
          const span = sleepBtn?.querySelector("span");
          if (span) span.textContent = label;
          setReceipt(state.sleepIdx === 0 ? ui.sleep_off : fmt(ui.sleep_set_fmt, label));
          showTopOsd(state.sleepIdx === 0 ? ui.sleep_osd_off : fmt(ui.sleep_osd_fmt, label));
          break;
        }
        case "numpad": {
          state.channel = (state.channel % 40) + 1;
          setReceipt(fmt(ui.channel_fmt, state.channel));
          showTopOsd(fmt(ui.ch_osd_fmt, state.channel));
          break;
        }
        case "toggle-ch": {
          state.chMode = !state.chMode;
          chToggleBtn?.setAttribute("aria-pressed", String(state.chMode));
          if (mediaPill) mediaPill.hidden = state.chMode;
          if (chPill) chPill.hidden = !state.chMode;
          setReceipt(state.chMode ? ui.ch_rocker : ui.media_controls);
          break;
        }
        case "open-keyboard": {
          setMode("keyboard", { focusInput: true });
          break;
        }
        case "mute": {
          state.muted = !state.muted;
          muteBtn?.setAttribute("aria-pressed", String(state.muted));
          setReceipt(state.muted ? ui.muted : fmt(ui.volume_fmt, state.volume));
          showVolHud();
          break;
        }
        case "vol-up": {
          state.muted = false;
          muteBtn?.setAttribute("aria-pressed", "false");
          state.volume = Math.min(100, state.volume + 4);
          setReceipt(fmt(ui.volume_fmt, state.volume));
          showVolHud();
          break;
        }
        case "vol-down": {
          state.muted = false;
          muteBtn?.setAttribute("aria-pressed", "false");
          state.volume = Math.max(0, state.volume - 4);
          setReceipt(fmt(ui.volume_fmt, state.volume));
          showVolHud();
          break;
        }
        case "left":
        case "up": {
          updateFocusedCard(state.focusedCard - 1);
          setReceipt(APPS[state.focusedCard].name);
          break;
        }
        case "right":
        case "down": {
          updateFocusedCard(state.focusedCard + 1);
          setReceipt(APPS[state.focusedCard].name);
          break;
        }
        case "ok": {
          openActiveApp();
          break;
        }
        case "back": {
          setReceipt(ui.back);
          showTopOsd(ui.back);
          break;
        }
        case "home": {
          updateFocusedCard(2);
          setTvArt("road");
          setReceipt(ui.home);
          showTopOsd(ui.home);
          break;
        }
        case "playpause": {
          state.playing = !state.playing;
          setReceipt(state.playing ? ui.playing : ui.paused);
          showTopOsd(state.playing ? ui.playing : ui.paused);
          showScrubber();
          break;
        }
        case "rewind": {
          state.progress = Math.max(0.05, state.progress - 0.1);
          setReceipt(ui.rewind);
          showScrubber();
          break;
        }
        case "forward": {
          state.progress = Math.min(0.95, state.progress + 0.1);
          setReceipt(ui.forward);
          showScrubber();
          break;
        }
        case "ch-up": {
          state.channel = Math.min(99, state.channel + 1);
          setReceipt(fmt(ui.channel_fmt, state.channel));
          showTopOsd(fmt(ui.ch_osd_fmt, state.channel));
          break;
        }
        case "ch-down": {
          state.channel = Math.max(1, state.channel - 1);
          setReceipt(fmt(ui.channel_fmt, state.channel));
          showTopOsd(fmt(ui.ch_osd_fmt, state.channel));
          break;
        }
        case "mic": {
          micBtn?.classList.add("is-listening");
          setReceipt(ui.voice_sample);
          showTopOsd(ui.voice_sample);
          clearTimeout(micTimer);
          micTimer = setTimeout(() => micBtn?.classList.remove("is-listening"), 1100);
          break;
        }
        case "toggle-pad": {
          state.touchpad = !state.touchpad;
          if (centerEl) centerEl.dataset.centerMode = state.touchpad ? "touchpad" : "dpad";
          if (dpadEl) dpadEl.hidden = state.touchpad;
          if (touchpadEl) touchpadEl.hidden = !state.touchpad;
          padToggleBtn?.setAttribute("aria-pressed", String(state.touchpad));
          const toPad = padToggleBtn?.querySelector(".r-pad-toggle__to-pad");
          const toDpad = padToggleBtn?.querySelector(".r-pad-toggle__to-dpad");
          if (toPad) toPad.hidden = state.touchpad;
          if (toDpad) toDpad.hidden = !state.touchpad;
          setReceipt(state.touchpad ? ui.touchpad : ui.dpad);
          break;
        }
        default:
          break;
      }
    });

    // Interactive Touchpad Drag & Tap
    if (touchpadEl && touchpadCursor) {
      let dragging = false;
      let startX = 0;
      let lastStepX = 0;
      let moved = false;

      const moveCursor = (clientX, clientY) => {
        const rect = touchpadEl.getBoundingClientRect();
        const x = Math.max(16, Math.min(rect.width - 16, clientX - rect.left));
        const y = Math.max(16, Math.min(rect.height - 28, clientY - rect.top));
        touchpadCursor.style.left = `${x}px`;
        touchpadCursor.style.top = `${y}px`;
        if (touchpadTrail) {
          touchpadTrail.style.opacity = "0.85";
          touchpadTrail.style.left = `${Math.max(8, x - 90)}px`;
          touchpadTrail.style.top = `${y - 9}px`;
        }
      };

      touchpadEl.addEventListener("pointerdown", (event) => {
        dragging = true;
        moved = false;
        startX = event.clientX;
        lastStepX = event.clientX;
        touchpadEl.setPointerCapture?.(event.pointerId);
        moveCursor(event.clientX, event.clientY);
      });

      touchpadEl.addEventListener("pointermove", (event) => {
        if (!dragging) return;
        moveCursor(event.clientX, event.clientY);
        if (Math.abs(event.clientX - startX) > 10) moved = true;
        const delta = event.clientX - lastStepX;
        if (Math.abs(delta) >= 44) {
          lastStepX = event.clientX;
          wakeIfStandby();
          updateFocusedCard(state.focusedCard + (delta > 0 ? 1 : -1));
          setReceipt(APPS[state.focusedCard].name);
          firePulse();
        }
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        if (!moved) {
          wakeIfStandby();
          openActiveApp();
          firePulse();
        }
      };
      touchpadEl.addEventListener("pointerup", endDrag);
      touchpadEl.addEventListener("pointercancel", () => { dragging = false; });
    }

    // Apps Grid Launch
    appButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.launchApp);
        const app = APPS[idx] || APPS[0];
        state.activeApp = idx;
        wakeIfStandby();
        if (idx < tvCards.length) {
          state.focusedCard = idx;
          tvCards.forEach((card, i) => {
            card.classList.toggle("is-focused", i === idx);
          });
        } else {
          tvCards.forEach((card) => card.classList.remove("is-focused"));
        }
        setTvBanner(idx);
        syncAppGrid(idx);
        setReceipt(fmt(ui.opened_fmt, app.name));
        showTopOsd(app.name);
        firePulse();
      });
    });

    // Cast Thumbs & Slideshow
    castThumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSlideshow();
        updateCast(Number(btn.dataset.castIdx));
        firePulse();
      });
    });

    stage.querySelectorAll("[data-cast-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSlideshow();
        updateCast(state.castIdx + Number(btn.dataset.castStep));
        firePulse();
      });
    });

    castToggleBtn?.addEventListener("click", () => {
      if (state.castTimer) {
        stopSlideshow();
        showTopOsd(ui.slideshow_paused);
      } else {
        castToggleBtn.setAttribute("aria-pressed", "true");
        showTopOsd(ui.slideshow_playing);
        state.castTimer = setInterval(() => {
          updateCast(state.castIdx + 1);
        }, reducedMotion.matches ? 5000 : 3000);
      }
    });

    // Live Keyboard Typing & Quick Chips
    if (kbInput) {
      kbInput.addEventListener("input", () => {
        wakeIfStandby();
        syncKeyboardToTv();
      });
    }

    kbModes.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.kbType;
        if (type === "clear") {
          if (kbInput) {
            kbInput.value = "";
            kbInput.focus({ preventScroll: true });
          }
          syncKeyboardToTv();
          firePulse();
          return;
        }
        state.kbPassword = type === "password";
        if (kbInput) kbInput.type = state.kbPassword ? "password" : "text";
        kbModes.forEach((other) => {
          if (other.dataset.kbType === "clear") return;
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        syncKeyboardToTv();
        firePulse();
      });
    });

    stage.querySelectorAll("[data-kb-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (!kbInput) return;
        kbInput.value = chip.dataset.kbChip || "";
        wakeIfStandby();
        syncKeyboardToTv();
        firePulse();
      });
    });

    stage.querySelectorAll(".r-kb-row span").forEach((keyEl) => {
      keyEl.addEventListener("click", () => {
        if (!kbInput) return;
        const ch = keyEl.textContent || "";
        if (kbInput.value.length < 28) {
          kbInput.value += kbInput.value.length === 0 ? ch : ch.toLowerCase();
          syncKeyboardToTv();
        }
      });
    });
  }

  /* ------------------------------------------------------------------ 4. Everyday Speed Showcase Tabs */
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tablist = root.querySelector('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    if (!tablist || tabs.length === 0 || tabs.length !== panels.length) return;
    const moodHost = root.closest("[data-everyday-mood]");

    function selectTab(index, { focus = false } = {}) {
      const targetIndex = (index + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => {
        const selected = i === targetIndex;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        tab.toggleAttribute("focusgroupstart", selected);

        const panel = panels[i];
        if (selected) {
          panel.hidden = false;
          panel.tabIndex = 0;
        } else {
          panel.hidden = "until-found";
          panel.removeAttribute("tabindex");
        }
      });

      const activeTab = tabs[targetIndex];
      if (moodHost && activeTab.dataset.mood) {
        moodHost.dataset.everydayMood = activeTab.dataset.mood;
      }
      activeTab.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      if (focus) activeTab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectTab(index));

      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          selectTab(index + 1, { focus: true });
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectTab(index - 1, { focus: true });
        } else if (event.key === "Home") {
          event.preventDefault();
          selectTab(0, { focus: true });
        } else if (event.key === "End") {
          event.preventDefault();
          selectTab(tabs.length - 1, { focus: true });
        }
      });
    });

    panels.forEach((panel, index) => {
      panel.addEventListener("beforematch", () => {
        selectTab(index);
      });
    });
  });
})();
