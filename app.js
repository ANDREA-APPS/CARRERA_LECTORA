/* ============================================================
   app.js - Lógica principal de Carrera Lectora
   PWA offline-first con localStorage (mismo formato que El Far de la Calma)
   ============================================================ */

(function () {
  const STORAGE_KEY = 'carrera_lectora_state_v1';
  const DATA = window.RACE_DATA;
  const Audio = window.RaceAudio;

  // ---------------- HELPERS ----------------
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatDateShort(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(state.lang === 'ca' ? 'ca-ES' : 'es-ES', {
      day: '2-digit',
      month: '2-digit'
    });
  }

  function formatTimer(ms) {
    const totalTenths = Math.max(0, Math.floor(ms / 100));
    const tenths = totalTenths % 10;
    const totalSec = Math.floor(totalTenths / 10);
    const secs = totalSec % 60;
    const mins = Math.floor(totalSec / 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
  }

  function formatShortSec(ms) {
    if (ms == null) return '—';
    const secs = ms / 1000;
    if (secs >= 60) {
      const m = Math.floor(secs / 60);
      const s = Math.round(secs % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    }
    return `${secs.toFixed(1).replace('.', ',')}s`;
  }

  function formatDiffSec(ms) {
    const s = Math.abs(ms) / 1000;
    if (s >= 60) {
      const m = Math.floor(s / 60);
      const rem = (s % 60).toFixed(0);
      return `${m}m ${rem}s`;
    }
    return `${s.toFixed(1).replace('.', ',')}s`;
  }

  function calcWpm(wordsCount, timeMs) {
    if (!wordsCount || !timeMs || timeMs < 800) return 0;
    return Math.round((wordsCount / (timeMs / 1000)) * 60);
  }

  function countWords(text) {
    if (!text) return 0;
    return text
      .trim()
      .split(/\s+/)
      .filter((tok) => tok.replace(/[.,;:!?¡¿«»"()—–-]/g, '').length > 0).length;
  }

  function toSentenceCase(text) {
    if (!text) return '';
    const lower = text.toLocaleLowerCase(state.lang === 'ca' ? 'ca-ES' : 'es-ES');
    let capNext = true;
    let out = '';
    for (let i = 0; i < lower.length; i++) {
      const ch = lower[i];
      if (capNext && /[a-zà-öø-ÿçñ]/i.test(ch)) {
        out += ch.toLocaleUpperCase(state.lang === 'ca' ? 'ca-ES' : 'es-ES');
        capNext = false;
      } else {
        out += ch;
        if (ch === '.' || ch === '!' || ch === '?' || ch === '\n') {
          capNext = true;
        }
      }
    }
    return out;
  }

  function formatStoryDisplay(text) {
    return state.letterCase === 'upper'
      ? text.toLocaleUpperCase(state.lang === 'ca' ? 'ca-ES' : 'es-ES')
      : toSentenceCase(text);
  }

  function formatWordDisplay(word) {
    return state.letterCase === 'upper'
      ? word.toLocaleUpperCase(state.lang === 'ca' ? 'ca-ES' : 'es-ES')
      : word.toLocaleLowerCase(state.lang === 'ca' ? 'ca-ES' : 'es-ES');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function t(key, vars = {}) {
    let str = (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.ca[key] || key;
    Object.keys(vars).forEach((k) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    });
    return str;
  }

  function getLevelObj(levelId) {
    return DATA.levels.find((l) => l.id === levelId) || DATA.levels[0];
  }

  function pick20Words(levelId, lang, avoidWords = []) {
    const level = getLevelObj(levelId);
    const pool = level.words[lang] || level.words.ca;
    const uniquePool = [...new Set(pool.map((w) => w.trim()).filter(Boolean))];
    const avoidSet = new Set(avoidWords.map((w) => w.toUpperCase()));
    const fresh = shuffle(uniquePool.filter((w) => !avoidSet.has(w.toUpperCase())));
    const rest = shuffle(uniquePool.filter((w) => avoidSet.has(w.toUpperCase())));
    const picked = [...fresh, ...rest].slice(0, 20);
    return picked;
  }

  function createCycle(levelId, lang, avoidWords = [], customWords = null) {
    const words = customWords && customWords.length >= 5
      ? customWords.slice(0, 20)
      : pick20Words(levelId, lang, avoidWords);
    return {
      id: uid(),
      level: levelId,
      lang,
      words,
      custom: Boolean(customWords),
      startedAt: new Date().toISOString(),
      completedDays: [], // [{ day: 1..5, timeMs, dateISO, dateDay, wpm }]
      archived: false
    };
  }

  // ---------------- STATE ----------------
  function defaultState() {
    return {
      lang: 'ca',
      letterCase: 'upper',
      soundEnabled: true,
      activeTab: 'tab-race',
      wordView: 'grid', // 'grid' | 'row' | 'focus'
      activeCycles: {
        ca: createCycle(1, 'ca'),
        es: createCycle(1, 'es')
      },
      cycleHistory: [], // archived completed 5-day cycles
      soloRecords: [],  // [{ id, timeMs, tag, note, wordsCount, wpm, dateISO, lang }]
      storyRecords: [], // [{ id, weekId, dayIndex, title, lang, timeMs, wordsCount, wpm, dateISO }]
      selectedWeekId: 'w1',
      selectedDayIndex: 0,
      showLineCounts: true,
      selectedSoloTagIdx: 0,
      historyFilter: 'all'
    };
  }

  let state = loadState();
  let focusIndex = 0;
  let activeRow = 0;
  let pendingRaceTimeMs = null;
  let toastTimeout = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      const merged = { ...def, ...parsed };
      merged.activeCycles = {
        ca: (parsed.activeCycles && parsed.activeCycles.ca) || createCycle(1, 'ca'),
        es: (parsed.activeCycles && parsed.activeCycles.es) || createCycle(1, 'es')
      };
      if (!Array.isArray(merged.cycleHistory)) merged.cycleHistory = [];
      if (!Array.isArray(merged.soloRecords)) merged.soloRecords = [];
      if (!Array.isArray(merged.storyRecords)) merged.storyRecords = [];
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignorar si cuota llena
    }
  }

  function getActiveCycle() {
    if (!state.activeCycles[state.lang]) {
      state.activeCycles[state.lang] = createCycle(1, state.lang);
      saveState();
    }
    return state.activeCycles[state.lang];
  }

  // ---------------- STOPWATCH FACTORY ----------------
  function createStopwatch({ displayEl, statusEl, startPauseBtn, startPauseLabel, finishBtn, resetBtn, onFinish }) {
    let running = false;
    let elapsedMs = 0;
    let startedAt = 0;
    let rafId = null;

    function render() {
      displayEl.textContent = formatTimer(elapsedMs);
      statusEl.classList.remove('running', 'paused');

      if (running) {
        statusEl.textContent = t('timerRunning');
        statusEl.classList.add('running');
        startPauseLabel.textContent = t('btnPause');
        startPauseBtn.querySelector('span').textContent = '⏸️';
        startPauseBtn.classList.add('is-paused-look');
        if (finishBtn) finishBtn.disabled = false;
      } else if (elapsedMs > 0) {
        statusEl.textContent = t('timerPaused');
        statusEl.classList.add('paused');
        startPauseLabel.textContent = t('btnResume');
        startPauseBtn.querySelector('span').textContent = '▶️';
        startPauseBtn.classList.remove('is-paused-look');
        if (finishBtn) finishBtn.disabled = false;
      } else {
        statusEl.textContent = t('timerReady');
        startPauseLabel.textContent = t('btnStart');
        startPauseBtn.querySelector('span').textContent = '▶️';
        startPauseBtn.classList.remove('is-paused-look');
        if (finishBtn) finishBtn.disabled = true;
      }
    }

    function tick() {
      if (!running) return;
      elapsedMs = performance.now() - startedAt;
      displayEl.textContent = formatTimer(elapsedMs);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (running) return;
      running = true;
      startedAt = performance.now() - elapsedMs;
      Audio.playStart();
      render();
      rafId = requestAnimationFrame(tick);
    }

    function pause() {
      if (!running) return;
      running = false;
      elapsedMs = performance.now() - startedAt;
      cancelAnimationFrame(rafId);
      Audio.playPause();
      render();
    }

    function toggle() {
      if (running) pause();
      else start();
    }

    function reset(silent = false) {
      running = false;
      elapsedMs = 0;
      cancelAnimationFrame(rafId);
      if (!silent) Audio.playReset();
      render();
    }

    function finish() {
      if (running) {
        running = false;
        elapsedMs = performance.now() - startedAt;
        cancelAnimationFrame(rafId);
      }
      if (elapsedMs < 300) return;
      const finalMs = Math.round(elapsedMs);
      render();
      if (onFinish) onFinish(finalMs);
    }

    startPauseBtn.addEventListener('click', toggle);
    if (finishBtn) finishBtn.addEventListener('click', finish);
    resetBtn.addEventListener('click', () => reset(false));

    return {
      toggle,
      pause,
      reset,
      render,
      isRunning: () => running,
      getElapsed: () => elapsedMs
    };
  }

  // ---------------- DOM REFS ----------------
  const els = {
    langToggleBtn: document.getElementById('langToggleBtn'),
    langToggleLabel: document.getElementById('langToggleLabel'),
    caseToggleBtn: document.getElementById('caseToggleBtn'),
    caseToggleLabel: document.getElementById('caseToggleLabel'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundToggleIcon: document.getElementById('soundToggleIcon'),
    navTabs: document.querySelectorAll('.nav-tab'),
    tabPanels: document.querySelectorAll('.tab-panel'),

    // Race
    raceDayBadge: document.getElementById('raceDayBadge'),
    raceCountdownBadge: document.getElementById('raceCountdownBadge'),
    raceTrackFill: document.getElementById('raceTrackFill'),
    raceTrackSteps: document.getElementById('raceTrackSteps'),
    levelStrip: document.getElementById('levelStrip'),
    raceMetaInfo: document.getElementById('raceMetaInfo'),
    raceChoiceBanner: document.getElementById('raceChoiceBanner'),
    raceImproveDayBtn: document.getElementById('raceImproveDayBtn'),
    raceAdvanceDayBtn: document.getElementById('raceAdvanceDayBtn'),
    raceCancelChoiceBtn: document.getElementById('raceCancelChoiceBtn'),
    wordsCard: document.getElementById('wordsCard'),
    activeLevelBadge: document.getElementById('activeLevelBadge'),
    pseudoBadge: document.getElementById('pseudoBadge'),
    customBadge: document.getElementById('customBadge'),
    viewBtns: document.querySelectorAll('.view-btn'),
    wordsGridView: document.getElementById('wordsGridView'),
    rowGuideHint: document.getElementById('rowGuideHint'),
    wordsGrid: document.getElementById('wordsGrid'),
    wordsFocusView: document.getElementById('wordsFocusView'),
    focusProgress: document.getElementById('focusProgress'),
    focusTile: document.getElementById('focusTile'),
    focusPrevBtn: document.getElementById('focusPrevBtn'),
    focusNextBtn: document.getElementById('focusNextBtn'),
    raceTipText: document.getElementById('raceTipText'),
    openCustomBtn: document.getElementById('openCustomBtn'),
    newCycleBtn: document.getElementById('newCycleBtn'),
    nextCycleBtn: document.getElementById('nextCycleBtn'),
    cycleChartSummary: document.getElementById('cycleChartSummary'),
    cycleChartContainer: document.getElementById('cycleChartContainer'),

    // Solo
    soloTagPills: document.getElementById('soloTagPills'),
    soloNoteInput: document.getElementById('soloNoteInput'),
    soloWordsInput: document.getElementById('soloWordsInput'),
    soloHistoryList: document.getElementById('soloHistoryList'),

    // Week
    weekSelector: document.getElementById('weekSelector'),
    weekDaysStrip: document.getElementById('weekDaysStrip'),
    storyDayLabel: document.getElementById('storyDayLabel'),
    storyWordCountBadge: document.getElementById('storyWordCountBadge'),
    toggleCountsBtn: document.getElementById('toggleCountsBtn'),
    storyBanner: document.getElementById('storyBanner'),
    storyTitle: document.getElementById('storyTitle'),
    storyTextBox: document.getElementById('storyTextBox'),
    storyQuestionText: document.getElementById('storyQuestionText'),
    storyAttemptsList: document.getElementById('storyAttemptsList'),
    storyBestBadge: document.getElementById('storyBestBadge'),

    // Progress
    statRacesVal: document.getElementById('statRacesVal'),
    statCyclesVal: document.getElementById('statCyclesVal'),
    statBestWpmVal: document.getElementById('statBestWpmVal'),
    statBookTimeVal: document.getElementById('statBookTimeVal'),
    medalsGrid: document.getElementById('medalsGrid'),
    cyclesHistoryList: document.getElementById('cyclesHistoryList'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    allHistoryList: document.getElementById('allHistoryList'),
    exportBtn: document.getElementById('exportBtn'),
    importInput: document.getElementById('importInput'),
    resetAllBtn: document.getElementById('resetAllBtn'),

    // Modals & UI
    toast: document.getElementById('toast'),
    confettiLayer: document.getElementById('confettiLayer'),
    celebModal: document.getElementById('celebModal'),
    celebEmoji: document.getElementById('celebEmoji'),
    celebTitle: document.getElementById('celebTitle'),
    celebTime: document.getElementById('celebTime'),
    celebWpm: document.getElementById('celebWpm'),
    celebMsg: document.getElementById('celebMsg'),
    celebOkBtn: document.getElementById('celebOkBtn'),
    celebNewCycleBtn: document.getElementById('celebNewCycleBtn'),

    customModal: document.getElementById('customModal'),
    customModalBackdrop: document.getElementById('customModalBackdrop'),
    closeCustomModalBtn: document.getElementById('closeCustomModalBtn'),
    cancelCustomBtn: document.getElementById('cancelCustomBtn'),
    saveCustomBtn: document.getElementById('saveCustomBtn'),
    customWordsTextarea: document.getElementById('customWordsTextarea'),
    customWordsError: document.getElementById('customWordsError')
  };

  // ---------------- STOPWATCHES ----------------
  const raceTimer = createStopwatch({
    displayEl: document.getElementById('raceTimerDisplay'),
    statusEl: document.getElementById('raceTimerStatus'),
    startPauseBtn: document.getElementById('raceStartPauseBtn'),
    startPauseLabel: document.getElementById('raceStartPauseLabel'),
    finishBtn: document.getElementById('raceFinishBtn'),
    resetBtn: document.getElementById('raceResetBtn'),
    onFinish: handleRaceFinish
  });

  const soloTimer = createStopwatch({
    displayEl: document.getElementById('soloTimerDisplay'),
    statusEl: document.getElementById('soloTimerStatus'),
    startPauseBtn: document.getElementById('soloStartPauseBtn'),
    startPauseLabel: document.getElementById('soloStartPauseLabel'),
    finishBtn: document.getElementById('soloSaveBtn'),
    resetBtn: document.getElementById('soloResetBtn'),
    onFinish: handleSoloSave
  });

  const storyTimer = createStopwatch({
    displayEl: document.getElementById('storyTimerDisplay'),
    statusEl: document.getElementById('storyTimerStatus'),
    startPauseBtn: document.getElementById('storyStartPauseBtn'),
    startPauseLabel: document.getElementById('storyStartPauseLabel'),
    finishBtn: document.getElementById('storyFinishBtn'),
    resetBtn: document.getElementById('storyResetBtn'),
    onFinish: handleStoryFinish
  });

  // ---------------- TOAST & CONFETTI ----------------
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.add('hidden'), 2600);
  }

  function launchConfetti(count = 40) {
    const colors = ['#ff7a59', '#ffb703', '#2ec4b6', '#4ea8de', '#ff99c8', '#a06cd5'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = `${Math.random() * 100}%`;
      p.style.backgroundColor = colors[i % colors.length];
      p.style.width = `${8 + Math.random() * 8}px`;
      p.style.height = `${8 + Math.random() * 8}px`;
      p.style.animationDuration = `${1.8 + Math.random() * 1.4}s`;
      p.style.animationDelay = `${Math.random() * 0.35}s`;
      els.confettiLayer.appendChild(p);
      setTimeout(() => p.remove(), 3600);
    }
  }

  // ---------------- TRANSLATIONS ----------------
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.body.classList.toggle('case-upper', state.letterCase === 'upper');
    document.body.classList.toggle('case-print', state.letterCase === 'print');

    els.langToggleLabel.textContent = t('langBtnLabel');
    els.caseToggleLabel.textContent = state.letterCase === 'upper' ? t('caseUpper') : t('casePrint');
    els.caseToggleBtn.title = state.letterCase === 'upper' ? t('caseUpperTitle') : t('casePrintTitle');
    els.soundToggleIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    els.soundToggleBtn.title = state.soundEnabled ? t('soundOn') : t('soundOff');
    Audio.enabled = state.soundEnabled;

    const map = {
      uiAppTitle: 'appTitle',
      uiAppSubtitle: 'appSubtitle',
      uiTabRace: 'tabRace',
      uiTabRaceDesc: 'tabRaceDesc',
      uiTabSolo: 'tabSolo',
      uiTabSoloDesc: 'tabSoloDesc',
      uiTabWeek: 'tabWeek',
      uiTabWeekDesc: 'tabWeekDesc',
      uiTabProgress: 'tabProgress',
      uiTabProgressDesc: 'tabProgressDesc',
      uiRaceTitle: 'raceTitle',
      uiRaceHint: 'raceHint',
      uiLevelLabel: 'levelLabel',
      uiRaceFinishLabel: 'btnFinish',
      uiAlreadyTodayMsg: 'alreadyTodayMsg',
      viewGridBtn: 'viewGrid',
      viewRowBtn: 'viewRow',
      viewFocusBtn: 'viewFocus',
      rowGuideHint: 'rowGuideHint',
      uiPrevWord: 'prevWord',
      uiNextWord: 'nextWord',
      uiTipLabel: 'tipLabel',
      uiBtnCustomWords: 'btnCustomWords',
      uiBtnNewCycle: 'btnNewCycle',
      uiBtnNextCycle: 'btnNextCycle',
      uiCycleChartTitle: 'cycleChartTitle',
      uiSoloTitle: 'soloTitle',
      uiSoloHint: 'soloHint',
      uiSoloSaveLabel: 'btnSave',
      uiSoloTagLabel: 'soloTagLabel',
      uiSoloSavedTitle: 'soloSavedTitle',
      uiWeekTitle: 'weekTitle',
      uiWeekHint: 'weekHint',
      uiStoryFinishLabel: 'btnFinish',
      uiStoryToggleCounts: 'storyToggleCounts',
      uiStoryQuestionLabel: 'storyQuestionLabel',
      uiStoryAttemptsTitle: 'storyAttemptsTitle',
      uiProgTitle: 'progTitle',
      uiStatRaces: 'statRaces',
      uiStatCycles: 'statCycles',
      uiStatBestWpm: 'statBestWpm',
      uiStatBookTime: 'statBookTime',
      uiMedalsTitle: 'medalsTitle',
      uiCyclesHistoryTitle: 'cyclesHistoryTitle',
      uiAllHistoryTitle: 'allHistoryTitle',
      filterAllBtn: 'filterAll',
      filterRaceBtn: 'filterRace',
      filterSoloBtn: 'filterSolo',
      filterWeekBtn: 'filterWeek',
      uiParentToolsTitle: 'parentToolsTitle',
      uiExportData: 'exportData',
      uiImportData: 'importData',
      uiResetAll: 'resetAll',
      uiCustomModalTitle: 'customModalTitle',
      uiCustomModalDesc: 'customModalDesc',
      saveCustomBtn: 'customModalSave',
      cancelCustomBtn: 'cancel',
      celebOkBtn: 'celebBtnOk',
      celebNewCycleBtn: 'celebBtnNewCycle'
    };

    Object.entries(map).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    });

    els.soloNoteInput.placeholder = t('soloNotePlaceholder');
    els.soloWordsInput.placeholder = t('soloWordsPlaceholder');
    els.customWordsTextarea.placeholder = t('customModalPlaceholder');

    // Update week selector options
    DATA.weeks.forEach((w, idx) => {
      if (els.weekSelector.options[idx]) {
        els.weekSelector.options[idx].textContent = w.name[state.lang];
      }
    });

    raceTimer.render();
    soloTimer.render();
    storyTimer.render();
  }

  // ---------------- TAB 1: RACE RENDERING ----------------
  function renderRace() {
    const cycle = getActiveCycle();
    const level = getLevelObj(cycle.level);
    const doneCount = cycle.completedDays.length;
    const isComplete = doneCount >= 5;
    const currentDay = Math.min(doneCount + 1, 5);

    // Badges
    els.raceDayBadge.textContent = isComplete
      ? t('cycleDoneBadge')
      : t('dayOfFive', { n: currentDay });

    if (isComplete) {
      els.raceCountdownBadge.textContent = t('btnNextCycle');
    } else if (doneCount === 4) {
      els.raceCountdownBadge.textContent = t('newWordsLastDay');
    } else {
      els.raceCountdownBadge.textContent = t('newWordsIn', { n: 5 - doneCount });
    }

    els.raceMetaInfo.textContent = `${cycle.words.length} ${t('wordsCountUnit')}`;

    // Track steps
    const fillPct = doneCount === 0 ? 0 : Math.min(100, ((doneCount - 0.15) / 4) * 100);
    els.raceTrackFill.style.width = `${isComplete ? 100 : fillPct}%`;

    els.raceTrackSteps.innerHTML = '';
    for (let d = 1; d <= 5; d++) {
      const entry = cycle.completedDays.find((c) => c.day === d);
      const isCurrent = !isComplete && d === currentDay;
      const step = document.createElement('div');
      step.className = 'track-step' + (entry ? ' done' : '') + (isCurrent ? ' current' : '');

      const circleContent = entry ? '✓' : (isCurrent ? '🏃' : (d === 5 ? '🏁' : d));
      step.innerHTML = `
        <div class="step-circle">${circleContent}</div>
        <div class="step-label">${t('dayShort')} ${d}</div>
        <div class="step-time">${entry ? formatShortSec(entry.timeMs) : ''}</div>
      `;
      els.raceTrackSteps.appendChild(step);
    }

    // Level strip
    els.levelStrip.innerHTML = '';
    DATA.levels.forEach((lvl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-pill' + (!cycle.custom && cycle.level === lvl.id ? ' active' : '');
      btn.dataset.theme = lvl.theme;
      btn.textContent = lvl.shortName[state.lang];
      btn.title = lvl.name[state.lang];
      btn.addEventListener('click', () => {
        if (!cycle.custom && cycle.level === lvl.id) return;
        if (cycle.completedDays.length > 0 && cycle.completedDays.length < 5) {
          if (!confirm(t('newCycleConfirm'))) return;
        }
        Audio.playClick();
        archiveCycleIfCompleted(cycle);
        state.activeCycles[state.lang] = createCycle(lvl.id, state.lang, cycle.words);
        focusIndex = 0;
        activeRow = 0;
        raceTimer.reset(true);
        hideRaceChoice();
        saveState();
        renderAll();
      });
      els.levelStrip.appendChild(btn);
    });

    // Words card theme & badges
    els.wordsCard.dataset.theme = level.theme;
    els.activeLevelBadge.textContent = cycle.custom
      ? t('customBadge')
      : level.name[state.lang];
    els.pseudoBadge.classList.toggle('hidden', cycle.custom || !level.isPseudo);
    els.customBadge.classList.toggle('hidden', !cycle.custom);
    els.raceTipText.textContent = level.tip[state.lang];

    // Show next cycle button prominently when 5 days done
    els.nextCycleBtn.classList.toggle('hidden', !isComplete);

    // View switcher
    els.viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === state.wordView));
    const isFocus = state.wordView === 'focus';
    const isRow = state.wordView === 'row';
    els.wordsGridView.classList.toggle('hidden', isFocus);
    els.wordsFocusView.classList.toggle('hidden', !isFocus);
    els.rowGuideHint.classList.toggle('hidden', !isRow);

    // Render grid words
    els.wordsGrid.innerHTML = '';
    cycle.words.forEach((word, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'word-tile';
      tile.dataset.idx = idx;
      tile.innerHTML = `<span class="word-index">${idx + 1}</span>${escapeHtml(formatWordDisplay(word))}`;
      tile.addEventListener('click', () => {
        Audio.playClick();
        if (state.wordView === 'row') {
          const cols = getGridCols();
          activeRow = Math.floor(idx / cols);
          applyRowHighlight();
        } else {
          tile.classList.add('row-active');
          setTimeout(() => tile.classList.remove('row-active'), 260);
        }
      });
      els.wordsGrid.appendChild(tile);
    });

    if (isRow) {
      requestAnimationFrame(applyRowHighlight);
    }

    // Focus tile
    if (focusIndex >= cycle.words.length) focusIndex = 0;
    els.focusTile.dataset.theme = level.theme;
    els.focusTile.textContent = formatWordDisplay(cycle.words[focusIndex] || '');
    els.focusProgress.textContent = `${focusIndex + 1} / ${cycle.words.length}`;

    renderCycleChart(cycle);
  }

  function getGridCols() {
    const template = getComputedStyle(els.wordsGrid).gridTemplateColumns;
    if (!template) return 4;
    const parts = template.trim().split(/\s+/);
    return Math.max(1, parts.length);
  }

  function applyRowHighlight() {
    if (state.wordView !== 'row') return;
    const cols = getGridCols();
    const tiles = els.wordsGrid.querySelectorAll('.word-tile');
    tiles.forEach((tile, idx) => {
      const row = Math.floor(idx / cols);
      tile.classList.toggle('row-active', row === activeRow);
      tile.classList.toggle('dimmed', row !== activeRow);
    });
  }

  function renderCycleChart(cycle) {
    els.cycleChartContainer.innerHTML = '';
    els.cycleChartSummary.innerHTML = '';

    if (cycle.completedDays.length === 0) {
      els.cycleChartContainer.innerHTML = `<div class="bar-chart-empty">${t('cycleChartEmpty')}</div>`;
      return;
    }

    const times = cycle.completedDays.map((d) => d.timeMs);
    const maxTime = Math.max(...times);
    const minTime = Math.min(...times);
    const first = cycle.completedDays[0].timeMs;
    const diff = first - minTime;

    const badges = [
      `<span class="badge badge-soft">${t('firstTime')}: ${formatShortSec(first)}</span>`,
      `<span class="badge badge-gold">⭐ ${t('bestTime')}: ${formatShortSec(minTime)}</span>`
    ];
    if (cycle.completedDays.length >= 2 && diff > 0) {
      badges.push(`<span class="badge badge-pseudo">-${formatDiffSec(diff)}!</span>`);
    }
    els.cycleChartSummary.innerHTML = badges.join('');

    for (let d = 1; d <= 5; d++) {
      const entry = cycle.completedDays.find((c) => c.day === d);
      const prev = cycle.completedDays.find((c) => c.day === d - 1);
      const col = document.createElement('div');
      col.className = 'bar-col';

      let heightPct = 10;
      let cls = 'bar-fill';
      if (entry) {
        heightPct = maxTime > 0 ? Math.max(24, Math.round((entry.timeMs / maxTime) * 100)) : 60;
        if (entry.timeMs === minTime && cycle.completedDays.length > 1) {
          cls += ' is-best';
        } else if (prev && entry.timeMs < prev.timeMs) {
          cls += ' is-faster';
        } else {
          cls += ' has-data';
        }
      }

      col.innerHTML = `
        <div class="bar-val">${entry ? formatShortSec(entry.timeMs) : '—'}</div>
        <div class="bar-track">
          <div class="${cls}" style="height: ${heightPct}%"></div>
        </div>
        <div class="bar-lbl">${t('dayShort')} ${d}</div>
      `;
      els.cycleChartContainer.appendChild(col);
    }
  }

  function hideRaceChoice() {
    pendingRaceTimeMs = null;
    els.raceChoiceBanner.classList.add('hidden');
  }

  function handleRaceFinish(finalMs) {
    const cycle = getActiveCycle();

    // Si ya terminó los 5 días, iniciar automáticamente un nuevo ciclo al guardar?
    // Mejor: si ya completó los 5 días, abrir nuevo reto y guardar como Día 1
    if (cycle.completedDays.length >= 5) {
      archiveCycleIfCompleted(cycle);
      const next = createCycle(cycle.level, state.lang, cycle.words);
      state.activeCycles[state.lang] = next;
      commitRaceTime(next, finalMs, false);
      return;
    }

    const lastEntry = cycle.completedDays[cycle.completedDays.length - 1];
    const alreadyToday = lastEntry && lastEntry.dateDay === todayISO();

    if (alreadyToday) {
      pendingRaceTimeMs = finalMs;
      els.raceImproveDayBtn.textContent = t('btnImproveDay', { n: lastEntry.day });
      els.raceAdvanceDayBtn.textContent = t('btnAdvanceDay', { n: cycle.completedDays.length + 1 });
      els.raceCancelChoiceBtn.textContent = t('cancel');
      els.raceChoiceBanner.classList.remove('hidden');
    } else {
      commitRaceTime(cycle, finalMs, false);
    }
  }

  function commitRaceTime(cycle, timeMs, replaceLastDay) {
    const wpm = calcWpm(cycle.words.length, timeMs);
    const prevBest = cycle.completedDays.length
      ? Math.min(...cycle.completedDays.map((d) => d.timeMs))
      : null;
    const prevTime = cycle.completedDays.length
      ? cycle.completedDays[cycle.completedDays.length - 1].timeMs
      : null;

    let savedDay;
    if (replaceLastDay && cycle.completedDays.length > 0) {
      const idx = cycle.completedDays.length - 1;
      savedDay = cycle.completedDays[idx].day;
      // Mantener si es mejor o actualizar siempre con el nuevo intento del día
      cycle.completedDays[idx] = {
        day: savedDay,
        timeMs,
        dateISO: new Date().toISOString(),
        dateDay: todayISO(),
        wpm
      };
    } else {
      savedDay = cycle.completedDays.length + 1;
      cycle.completedDays.push({
        day: savedDay,
        timeMs,
        dateISO: new Date().toISOString(),
        dateDay: todayISO(),
        wpm
      });
    }

    const isCycleComplete = cycle.completedDays.length >= 5;
    const isNewRecord = prevBest !== null && timeMs < prevBest;

    if (isCycleComplete) {
      archiveCycleIfCompleted(cycle);
    }

    hideRaceChoice();
    raceTimer.reset(true);
    saveState();
    renderAll();

    // Celebración
    let emoji = '🎉';
    let title = t('celebTitle');
    let msg = '';

    if (isCycleComplete) {
      emoji = '🏆';
      title = t('celebCycleTitle');
      const t1 = cycle.completedDays[0].timeMs;
      const t5 = cycle.completedDays[4].timeMs;
      const diff = t1 - t5;
      const diffText = diff > 0
        ? t('celebCycleFasterWord', { s: formatDiffSec(diff) })
        : t('celebCycleKeep');
      msg = t('celebCycleSummary', { t1: formatShortSec(t1), t5: formatShortSec(t5), diff: diffText });
      Audio.playCycleComplete();
      launchConfetti(65);
    } else if (isNewRecord) {
      emoji = '🚀';
      title = t('celebRecordTitle');
      msg = t('celebDiffFaster', { s: formatDiffSec(prevBest - timeMs) });
      Audio.playRecord();
      launchConfetti(48);
    } else if (prevTime === null) {
      emoji = '⭐';
      msg = t('celebDiffFirst');
      Audio.playFinish();
      launchConfetti(28);
    } else if (timeMs < prevTime) {
      emoji = '⚡';
      msg = t('celebDiffFaster', { s: formatDiffSec(prevTime - timeMs) });
      Audio.playFinish();
      launchConfetti(32);
    } else if (timeMs === prevTime) {
      emoji = '👏';
      msg = t('celebDiffSame');
      Audio.playFinish();
    } else {
      emoji = '💪';
      msg = t('celebDiffSlower');
      Audio.playFinish();
    }

    openCelebModal({
      emoji,
      title,
      timeMs,
      wpm,
      msg,
      showNewCycle: isCycleComplete
    });
  }

  function archiveCycleIfCompleted(cycle) {
    if (!cycle || cycle.completedDays.length < 5 || cycle.archived) return;
    cycle.archived = true;
    state.cycleHistory.unshift({
      id: cycle.id,
      level: cycle.level,
      lang: cycle.lang,
      custom: cycle.custom,
      words: cycle.words.slice(),
      completedDays: cycle.completedDays.slice(),
      finishedAt: new Date().toISOString()
    });
  }

  function startNewCycle(customWords = null, levelId = null) {
    const current = getActiveCycle();
    archiveCycleIfCompleted(current);
    const targetLevel = levelId || current.level;
    state.activeCycles[state.lang] = createCycle(targetLevel, state.lang, current.words, customWords);
    focusIndex = 0;
    activeRow = 0;
    raceTimer.reset(true);
    hideRaceChoice();
    saveState();
    renderAll();
  }

  // ---------------- TAB 2: SOLO BOOK TIMER ----------------
  function renderSolo() {
    const tags = DATA.i18n[state.lang].soloTags;
    els.soloTagPills.innerHTML = '';
    tags.forEach((tag, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-pill' + (state.selectedSoloTagIdx === idx ? ' active' : '');
      btn.textContent = tag;
      btn.addEventListener('click', () => {
        Audio.playClick();
        state.selectedSoloTagIdx = idx;
        renderSolo();
      });
      els.soloTagPills.appendChild(btn);
    });

    els.soloHistoryList.innerHTML = '';
    if (state.soloRecords.length === 0) {
      els.soloHistoryList.innerHTML = `<div class="empty-msg">${t('soloEmpty')}</div>`;
      return;
    }

    state.soloRecords.slice(0, 15).forEach((rec) => {
      els.soloHistoryList.appendChild(buildHistoryItem({
        icon: '📚',
        title: rec.note ? `${rec.tag} · ${rec.note}` : rec.tag,
        meta: `${formatDateShort(rec.dateISO)}${rec.wordsCount ? ` · ${rec.wordsCount} ${t('wordsCountUnit')}` : ''}`,
        timeMs: rec.timeMs,
        wpm: rec.wpm,
        onDelete: () => {
          if (!confirm(t('deleteConfirm'))) return;
          state.soloRecords = state.soloRecords.filter((r) => r.id !== rec.id);
          saveState();
          renderAll();
        }
      }));
    });
  }

  function handleSoloSave(finalMs) {
    const tags = DATA.i18n[state.lang].soloTags;
    const tag = tags[state.selectedSoloTagIdx] || tags[0];
    const note = els.soloNoteInput.value.trim();
    const rawWords = parseInt(els.soloWordsInput.value, 10);
    const wordsCount = !isNaN(rawWords) && rawWords > 0 ? rawWords : null;
    const wpm = wordsCount ? calcWpm(wordsCount, finalMs) : 0;

    state.soloRecords.unshift({
      id: uid(),
      timeMs: finalMs,
      tag,
      note,
      wordsCount,
      wpm,
      dateISO: new Date().toISOString(),
      lang: state.lang
    });

    els.soloNoteInput.value = '';
    els.soloWordsInput.value = '';
    soloTimer.reset(true);
    Audio.playFinish();
    launchConfetti(22);
    saveState();
    renderAll();
    showToast(t('soloSavedToast'));
  }

  // ---------------- TAB 3: MONDAY-SUNDAY READINGS ----------------
  function getCurrentWeek() {
    return DATA.weeks.find((w) => w.id === state.selectedWeekId) || DATA.weeks[0];
  }

  function getCurrentStory() {
    const week = getCurrentWeek();
    return week.stories[state.selectedDayIndex] || week.stories[0];
  }

  function getCharsPerStoryLine() {
    const w = window.innerWidth;
    if (w < 460) return 30;
    if (w < 640) return 40;
    if (w < 820) return 48;
    return 54;
  }

  function wrapParagraphToLines(paragraph, maxChars) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';

    words.forEach((word) => {
      if (!current) {
        current = word;
      } else if ((current.length + 1 + word.length) <= maxChars) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function renderWeek() {
    const week = getCurrentWeek();
    els.weekSelector.value = week.id;

    // 7 day pills
    els.weekDaysStrip.innerHTML = '';
    week.stories.forEach((st, idx) => {
      const wc = countWords(st.text[state.lang]);
      const done = state.storyRecords.some(
        (r) => r.weekId === week.id && r.dayIndex === idx && r.lang === state.lang
      );
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'day-pill' + (done ? ' done' : '') + (idx === state.selectedDayIndex ? ' active' : '');
      pill.innerHTML = `
        <span class="day-pill-name">${done ? '✓ ' : ''}${DATA.i18n[state.lang].daysShort[idx]}</span>
        <span class="day-pill-words">${wc} p.</span>
      `;
      pill.addEventListener('click', () => {
        Audio.playClick();
        state.selectedDayIndex = idx;
        storyTimer.reset(true);
        saveState();
        renderWeek();
      });
      els.weekDaysStrip.appendChild(pill);
    });

    const story = getCurrentStory();
    const rawText = story.text[state.lang];
    const totalWords = countWords(rawText);

    els.storyDayLabel.textContent = DATA.i18n[state.lang].daysFull[story.dayIndex];
    els.storyWordCountBadge.textContent = t('storyWordsBadge', { n: totalWords });
    els.toggleCountsBtn.classList.toggle('active', state.showLineCounts);
    els.storyTextBox.classList.toggle('hide-counts', !state.showLineCounts);

    els.storyBanner.dataset.theme = story.color || 'yellow';
    els.storyTitle.textContent = formatStoryDisplay(story.title[state.lang]);
    els.storyQuestionText.textContent = story.question[state.lang];

    // Render lines with cumulative word counter on the right margin (exact style from the book!)
    const displayText = formatStoryDisplay(rawText);
    const paragraphs = displayText.split(/\n+/);
    const maxChars = getCharsPerStoryLine();
    let runningCount = 0;

    els.storyTextBox.innerHTML = '';
    paragraphs.forEach((para) => {
      const pEl = document.createElement('div');
      pEl.className = 'story-paragraph';
      const lines = wrapParagraphToLines(para, maxChars);
      lines.forEach((lineStr) => {
        runningCount += countWords(lineStr);
        const lineEl = document.createElement('div');
        lineEl.className = 'story-line';
        lineEl.innerHTML = `
          <span class="story-line-text">${escapeHtml(lineStr)}</span>
          <span class="story-line-count">${runningCount}</span>
        `;
        pEl.appendChild(lineEl);
      });
      els.storyTextBox.appendChild(pEl);
    });

    // Attempts for this story
    const attempts = state.storyRecords.filter(
      (r) => r.weekId === week.id && r.dayIndex === story.dayIndex && r.lang === state.lang
    );

    if (attempts.length > 0) {
      const bestMs = Math.min(...attempts.map((a) => a.timeMs));
      els.storyBestBadge.textContent = `⭐ ${t('storyBest')}: ${formatShortSec(bestMs)}`;
      els.storyBestBadge.classList.remove('hidden');
    } else {
      els.storyBestBadge.classList.add('hidden');
    }

    els.storyAttemptsList.innerHTML = '';
    if (attempts.length === 0) {
      els.storyAttemptsList.innerHTML = `<div class="empty-msg">${t('historyEmpty')}</div>`;
    } else {
      attempts.forEach((rec) => {
        els.storyAttemptsList.appendChild(buildHistoryItem({
          icon: '📖',
          title: `${DATA.i18n[state.lang].daysFull[rec.dayIndex]} · ${formatStoryDisplay(story.title[state.lang])}`,
          meta: `${formatDateShort(rec.dateISO)} · ${rec.wordsCount} ${t('wordsCountUnit')}`,
          timeMs: rec.timeMs,
          wpm: rec.wpm,
          onDelete: () => {
            if (!confirm(t('deleteConfirm'))) return;
            state.storyRecords = state.storyRecords.filter((r) => r.id !== rec.id);
            saveState();
            renderAll();
          }
        }));
      });
    }
  }

  function handleStoryFinish(finalMs) {
    const week = getCurrentWeek();
    const story = getCurrentStory();
    const wc = countWords(story.text[state.lang]);
    const wpm = calcWpm(wc, finalMs);

    const prevAttempts = state.storyRecords.filter(
      (r) => r.weekId === week.id && r.dayIndex === story.dayIndex && r.lang === state.lang
    );
    const prevBest = prevAttempts.length ? Math.min(...prevAttempts.map((a) => a.timeMs)) : null;

    state.storyRecords.unshift({
      id: uid(),
      weekId: week.id,
      dayIndex: story.dayIndex,
      title: story.title[state.lang],
      lang: state.lang,
      timeMs: finalMs,
      wordsCount: wc,
      wpm,
      dateISO: new Date().toISOString()
    });

    storyTimer.reset(true);
    saveState();
    renderAll();

    const isRecord = prevBest !== null && finalMs < prevBest;
    if (isRecord) {
      Audio.playRecord();
      launchConfetti(42);
    } else {
      Audio.playFinish();
      launchConfetti(24);
    }

    openCelebModal({
      emoji: isRecord ? '🚀' : '📖',
      title: isRecord ? t('celebRecordTitle') : t('celebTitle'),
      timeMs: finalMs,
      wpm,
      msg: isRecord
        ? t('celebDiffFaster', { s: formatDiffSec(prevBest - finalMs) })
        : t('storySavedToast', { ppm: wpm }),
      showNewCycle: false
    });
  }

  // ---------------- TAB 4: PROGRESS & MEDALS ----------------
  function gatherAllRaceAttempts() {
    const all = [];
    Object.values(state.activeCycles).forEach((c) => {
      if (!c.archived) {
        c.completedDays.forEach((d) => {
          all.push({
            cycleId: c.id,
            level: c.level,
            lang: c.lang,
            custom: c.custom,
            day: d.day,
            timeMs: d.timeMs,
            wpm: d.wpm,
            dateISO: d.dateISO,
            wordsCount: c.words.length
          });
        });
      }
    });
    state.cycleHistory.forEach((c) => {
      c.completedDays.forEach((d) => {
        all.push({
          cycleId: c.id,
          level: c.level,
          lang: c.lang,
          custom: c.custom,
          day: d.day,
          timeMs: d.timeMs,
          wpm: d.wpm,
          dateISO: d.dateISO,
          wordsCount: c.words.length
        });
      });
    });
    return all.sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));
  }

  function renderProgress() {
    const raceAttempts = gatherAllRaceAttempts();
    const totalRaces = raceAttempts.length;
    const completedCycles = state.cycleHistory.length;

    const allWpms = [
      ...raceAttempts.map((r) => r.wpm || 0),
      ...state.storyRecords.map((r) => r.wpm || 0),
      ...state.soloRecords.map((r) => r.wpm || 0)
    ];
    const bestWpm = allWpms.length ? Math.max(...allWpms) : 0;

    const totalBookMs = state.soloRecords.reduce((acc, r) => acc + r.timeMs, 0) +
      state.storyRecords.reduce((acc, r) => acc + r.timeMs, 0);
    const totalBookMins = Math.floor(totalBookMs / 60000);

    els.statRacesVal.textContent = totalRaces;
    els.statCyclesVal.textContent = completedCycles;
    els.statBestWpmVal.textContent = bestWpm > 0 ? bestWpm : '—';
    els.statBookTimeVal.textContent = totalBookMins >= 60
      ? `${Math.floor(totalBookMins / 60)}h ${totalBookMins % 60}m`
      : `${totalBookMins}m`;

    // Medals
    const hasFaster = state.cycleHistory.some((c) => {
      const d1 = c.completedDays[0]?.timeMs;
      const best = Math.min(...c.completedDays.map((x) => x.timeMs));
      return d1 && best < d1;
    }) || Object.values(state.activeCycles).some((c) => {
      if (c.completedDays.length < 2) return false;
      const d1 = c.completedDays[0].timeMs;
      return c.completedDays.some((x) => x.timeMs < d1);
    });

    const hasFullWeek = DATA.weeks.some((w) => {
      const daysRead = new Set(state.storyRecords.filter((r) => r.weekId === w.id).map((r) => r.dayIndex));
      return daysRead.size >= 7;
    });

    const medals = [
      { icon: '🌟', name: t('medalFirst'), desc: t('medalFirstDesc'), unlocked: totalRaces >= 1 },
      { icon: '⚡', name: t('medalFaster'), desc: t('medalFasterDesc'), unlocked: hasFaster },
      { icon: '🏆', name: t('medalCycle'), desc: t('medalCycleDesc'), unlocked: completedCycles >= 1 },
      { icon: '📚', name: t('medalBook'), desc: t('medalBookDesc'), unlocked: state.soloRecords.length >= 3 },
      { icon: '📖', name: t('medalWeek'), desc: t('medalWeekDesc'), unlocked: hasFullWeek },
      { icon: '🚀', name: t('medalTen'), desc: t('medalTenDesc'), unlocked: totalRaces >= 10 }
    ];

    els.medalsGrid.innerHTML = medals.map((m) => `
      <div class="medal-card ${m.unlocked ? 'unlocked' : ''}">
        <div class="medal-icon">${m.icon}</div>
        <div>
          <div class="medal-name">${m.name}</div>
          <div class="medal-desc">${m.desc}</div>
        </div>
      </div>
    `).join('');

    // Completed 5-day cycles
    els.cyclesHistoryList.innerHTML = '';
    if (state.cycleHistory.length === 0) {
      els.cyclesHistoryList.innerHTML = `<div class="empty-msg">${t('cyclesHistoryEmpty')}</div>`;
    } else {
      state.cycleHistory.forEach((c) => {
        const lvl = getLevelObj(c.level);
        const t1 = c.completedDays[0]?.timeMs || 0;
        const t5 = c.completedDays[c.completedDays.length - 1]?.timeMs || 0;
        const diff = t1 - t5;
        const card = document.createElement('div');
        card.className = 'cycle-summary-card';
        card.innerHTML = `
          <div class="cycle-summary-top">
            <span class="cycle-summary-title">${c.custom ? t('customBadge') : lvl.name[state.lang]} · ${c.lang.toUpperCase()}</span>
            <span class="badge ${diff > 0 ? 'badge-pseudo' : 'badge-soft'}">
              ${diff > 0 ? `-${formatDiffSec(diff)}!` : formatDateShort(c.finishedAt)}
            </span>
          </div>
          <div class="cycle-mini-days">
            ${c.completedDays.map((d) => `<span class="cycle-mini-chip">D${d.day}: ${formatShortSec(d.timeMs)}</span>`).join('')}
          </div>
        `;
        els.cyclesHistoryList.appendChild(card);
      });
    }

    // Unified filterable history
    els.filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === state.historyFilter));

    const unified = [];
    if (state.historyFilter === 'all' || state.historyFilter === 'race') {
      raceAttempts.forEach((r) => {
        const lvl = getLevelObj(r.level);
        unified.push({
          type: 'race',
          dateISO: r.dateISO,
          icon: '🏁',
          title: `${t('dayShort')} ${r.day} · ${r.custom ? t('customBadge') : lvl.shortName[state.lang]}`,
          meta: `${formatDateShort(r.dateISO)} · ${r.lang.toUpperCase()} · ${r.wordsCount} ${t('wordsCountUnit')}`,
          timeMs: r.timeMs,
          wpm: r.wpm,
          onDelete: null
        });
      });
    }
    if (state.historyFilter === 'all' || state.historyFilter === 'solo') {
      state.soloRecords.forEach((r) => {
        unified.push({
          type: 'solo',
          dateISO: r.dateISO,
          icon: '📚',
          title: r.note ? `${r.tag} · ${r.note}` : r.tag,
          meta: `${formatDateShort(r.dateISO)}${r.wordsCount ? ` · ${r.wordsCount} ${t('wordsCountUnit')}` : ''}`,
          timeMs: r.timeMs,
          wpm: r.wpm,
          onDelete: () => {
            if (!confirm(t('deleteConfirm'))) return;
            state.soloRecords = state.soloRecords.filter((x) => x.id !== r.id);
            saveState();
            renderAll();
          }
        });
      });
    }
    if (state.historyFilter === 'all' || state.historyFilter === 'week') {
      state.storyRecords.forEach((r) => {
        unified.push({
          type: 'week',
          dateISO: r.dateISO,
          icon: '📖',
          title: `${DATA.i18n[state.lang].daysFull[r.dayIndex]} · ${formatStoryDisplay(r.title)}`,
          meta: `${formatDateShort(r.dateISO)} · ${r.lang.toUpperCase()} · ${r.wordsCount} ${t('wordsCountUnit')}`,
          timeMs: r.timeMs,
          wpm: r.wpm,
          onDelete: () => {
            if (!confirm(t('deleteConfirm'))) return;
            state.storyRecords = state.storyRecords.filter((x) => x.id !== r.id);
            saveState();
            renderAll();
          }
        });
      });
    }

    unified.sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));
    els.allHistoryList.innerHTML = '';
    if (unified.length === 0) {
      els.allHistoryList.innerHTML = `<div class="empty-msg">${t('historyEmpty')}</div>`;
    } else {
      unified.slice(0, 40).forEach((item) => els.allHistoryList.appendChild(buildHistoryItem(item)));
    }
  }

  function buildHistoryItem({ icon, title, meta, timeMs, wpm, onDelete }) {
    const row = document.createElement('div');
    row.className = 'history-item';
    row.innerHTML = `
      <div class="history-left">
        <div class="history-icon">${icon}</div>
        <div style="min-width:0">
          <div class="history-title">${escapeHtml(title)}</div>
          <div class="history-meta">${escapeHtml(meta)}</div>
        </div>
      </div>
      <div class="history-right">
        ${wpm > 0 ? `<span class="history-wpm">${wpm} ${t('wpmUnit')}</span>` : ''}
        <span class="history-time">${formatShortSec(timeMs)}</span>
        ${onDelete ? `<button class="delete-btn" type="button" title="Eliminar">✕</button>` : ''}
      </div>
    `;
    if (onDelete) {
      row.querySelector('.delete-btn').addEventListener('click', onDelete);
    }
    return row;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------------- MODALS ----------------
  function openCelebModal({ emoji, title, timeMs, wpm, msg, showNewCycle }) {
    els.celebEmoji.textContent = emoji;
    els.celebTitle.textContent = title;
    els.celebTime.textContent = formatTimer(timeMs);
    els.celebWpm.textContent = `${wpm} ${t('wpmUnit')}`;
    els.celebWpm.classList.toggle('hidden', !wpm || wpm <= 0);
    els.celebMsg.textContent = msg;
    els.celebNewCycleBtn.classList.toggle('hidden', !showNewCycle);
    els.celebModal.classList.remove('hidden');
  }

  function closeCelebModal() {
    els.celebModal.classList.add('hidden');
  }

  function openCustomModal() {
    els.customWordsError.classList.add('hidden');
    els.customModal.classList.remove('hidden');
    els.customWordsTextarea.focus();
  }

  function closeCustomModal() {
    els.customModal.classList.add('hidden');
  }

  // ---------------- TABS & EVENTS ----------------
  function switchTab(tabId) {
    state.activeTab = tabId;
    els.navTabs.forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    els.tabPanels.forEach((p) => p.classList.toggle('active', p.id === tabId));
    saveState();
    if (tabId === 'tab-week') renderWeek();
    if (tabId === 'tab-progress') renderProgress();
    if (tabId === 'tab-race') renderRace();
  }

  function renderAll() {
    applyI18n();
    renderRace();
    renderSolo();
    renderWeek();
    renderProgress();
  }

  // Header controls
  els.langToggleBtn.addEventListener('click', () => {
    Audio.playClick();
    state.lang = state.lang === 'ca' ? 'es' : 'ca';
    raceTimer.reset(true);
    storyTimer.reset(true);
    hideRaceChoice();
    saveState();
    renderAll();
  });

  els.caseToggleBtn.addEventListener('click', () => {
    Audio.playClick();
    state.letterCase = state.letterCase === 'upper' ? 'print' : 'upper';
    saveState();
    renderAll();
  });

  els.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    Audio.enabled = state.soundEnabled;
    if (state.soundEnabled) Audio.playClick();
    saveState();
    applyI18n();
  });

  // Nav tabs
  els.navTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      switchTab(btn.dataset.tab);
    });
  });

  // Race view switcher
  els.viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      state.wordView = btn.dataset.view;
      saveState();
      renderRace();
    });
  });

  // Focus mode nav
  function moveFocus(delta) {
    const cycle = getActiveCycle();
    focusIndex = (focusIndex + delta + cycle.words.length) % cycle.words.length;
    Audio.playClick();
    els.focusTile.textContent = formatWordDisplay(cycle.words[focusIndex]);
    els.focusProgress.textContent = `${focusIndex + 1} / ${cycle.words.length}`;
  }

  els.focusPrevBtn.addEventListener('click', () => moveFocus(-1));
  els.focusNextBtn.addEventListener('click', () => moveFocus(1));
  els.focusTile.addEventListener('click', () => moveFocus(1));

  // Race already-today choice
  els.raceImproveDayBtn.addEventListener('click', () => {
    if (pendingRaceTimeMs == null) return;
    commitRaceTime(getActiveCycle(), pendingRaceTimeMs, true);
  });

  els.raceAdvanceDayBtn.addEventListener('click', () => {
    if (pendingRaceTimeMs == null) return;
    commitRaceTime(getActiveCycle(), pendingRaceTimeMs, false);
  });

  els.raceCancelChoiceBtn.addEventListener('click', () => {
    hideRaceChoice();
  });

  // Cycle buttons
  els.newCycleBtn.addEventListener('click', () => {
    const cycle = getActiveCycle();
    if (cycle.completedDays.length > 0 && cycle.completedDays.length < 5) {
      if (!confirm(t('newCycleConfirm'))) return;
    }
    Audio.playClick();
    startNewCycle();
  });

  els.nextCycleBtn.addEventListener('click', () => {
    Audio.playClick();
    startNewCycle();
  });

  els.openCustomBtn.addEventListener('click', () => {
    Audio.playClick();
    openCustomModal();
  });

  els.closeCustomModalBtn.addEventListener('click', closeCustomModal);
  els.cancelCustomBtn.addEventListener('click', closeCustomModal);
  els.customModalBackdrop.addEventListener('click', closeCustomModal);

  els.saveCustomBtn.addEventListener('click', () => {
    const raw = els.customWordsTextarea.value;
    const words = raw
      .split(/[\s,;.\n]+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0);
    if (words.length < 5) {
      els.customWordsError.textContent = t('customModalError');
      els.customWordsError.classList.remove('hidden');
      return;
    }
    startNewCycle(words.slice(0, 20));
    els.customWordsTextarea.value = '';
    closeCustomModal();
    showToast(t('customBadge'));
  });

  // Celebration modal
  els.celebOkBtn.addEventListener('click', closeCelebModal);
  els.celebNewCycleBtn.addEventListener('click', () => {
    closeCelebModal();
    startNewCycle();
  });

  // Week controls
  els.weekSelector.addEventListener('change', (e) => {
    state.selectedWeekId = e.target.value;
    state.selectedDayIndex = 0;
    storyTimer.reset(true);
    saveState();
    renderWeek();
  });

  els.toggleCountsBtn.addEventListener('click', () => {
    Audio.playClick();
    state.showLineCounts = !state.showLineCounts;
    saveState();
    renderWeek();
  });

  // Progress filter
  els.filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      state.historyFilter = btn.dataset.filter;
      saveState();
      renderProgress();
    });
  });

  // Backup Export / Import / Reset
  els.exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `carrera-lectora-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  els.importInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || !imported.activeCycles) throw new Error('invalid');
        state = { ...defaultState(), ...imported };
        saveState();
        renderAll();
        showToast(t('importSuccess'));
      } catch (err) {
        alert(t('importError'));
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  els.resetAllBtn.addEventListener('click', () => {
    if (!confirm(t('resetAllConfirm'))) return;
    state = defaultState();
    saveState();
    raceTimer.reset(true);
    soloTimer.reset(true);
    storyTimer.reset(true);
    renderAll();
  });

  // Keyboard shortcuts (Space = Start/Pause, Left/Right in Focus mode)
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!els.celebModal.classList.contains('hidden') || !els.customModal.classList.contains('hidden')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      if (state.activeTab === 'tab-race') raceTimer.toggle();
      else if (state.activeTab === 'tab-solo') soloTimer.toggle();
      else if (state.activeTab === 'tab-week') storyTimer.toggle();
    } else if (state.activeTab === 'tab-race' && state.wordView === 'focus') {
      if (e.code === 'ArrowRight') moveFocus(1);
      else if (e.code === 'ArrowLeft') moveFocus(-1);
    }
  });

  // Responsive story re-wrap & row highlight
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.activeTab === 'tab-week') renderWeek();
      if (state.activeTab === 'tab-race' && state.wordView === 'row') applyRowHighlight();
    }, 150);
  });

  // ---------------- INIT ----------------
  renderAll();
  switchTab(state.activeTab || 'tab-race');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
