/**
 * Ứng dụng Học Toán 7 - Kết nối tri thức với cuộc sống
 * Luồng học tập 4 Chặng tuần tự dành cho học sinh mất gốc.
 */
(function (global) {
  const CURRICULUM = global.APP_CURRICULUM || [];
  const STORAGE = global.APP_STORAGE;

  let state = STORAGE.loadState();
  function getHeroesList() {
    const schemaStickers = state.schemaData && Array.isArray(state.schemaData.stickers) ? state.schemaData.stickers : [];
    return typeof global.getAllHeroes === 'function' ? global.getAllHeroes(state.customHeroes, schemaStickers) : (global.APP_HEROES || []);
  }
  let currentView = 'home'; // 'home' | 'lesson'
  let activeLessonId = null;
  let activeStage = 1; // 1 | 2 | 3 | 4
  let volumeFilter = 'all';
  let searchQuery = '';
  let heroFilter = 'all';
  let expandedChapters = new Set(CURRICULUM.map((c) => c.id));

  // Ephemeral UI state per lesson session
  let warmupFeedback = {}; // { [qIdx]: { status: 'wrong'|'right', msg: string } }
  let stage3Answers = {};  // { [qIdx]: string | number }
  let stage3HintsShown = {}; // { [qIdx]: number }
  let stage3StartMs = null;
  let stage3TimerInterval = null;

  function extractLessonNum(title) {
    const m = String(title || '').match(/Bài\s+(\d+)/i);
    return m ? Number(m[1]) : null;
  }

  let allLessons = [];
  function getMergedCurriculum() {
    const schemaChapters = state.schemaData && Array.isArray(state.schemaData.chapters) ? state.schemaData.chapters : [];
    if (schemaChapters.length === 0) return CURRICULUM;

    const merged = CURRICULUM.map((ch) => ({ ...ch, lessons: [...ch.lessons] }));
    schemaChapters.forEach((sc) => {
      const targetIdx = merged.findIndex(
        (c, idx) => c.id === sc.chapter_id || idx + 1 === sc.chapter_number
      );
      const mappedLessons = (sc.lessons || []).map((sl) => ({
        id: sl.lesson_id,
        title: sl.lesson_title,
        summary: sl.stage_1_theory?.summary_cards?.[0]?.title || sl.lesson_title,
        reward_sticker_id: sl.reward_sticker_id,
        _schemaLesson: sl,
        quiz: [],
      }));

      if (targetIdx !== -1) {
        const ch = merged[targetIdx];
        mappedLessons.forEach((ml, mIdx) => {
          const normTitle = String(ml.title || '').trim().toLowerCase();
          const mlNum = extractLessonNum(ml.title) || (sc.lessons[mIdx] && sc.lessons[mIdx].lesson_number);
          const lIdx = ch.lessons.findIndex((l, i) => {
            const lNum = extractLessonNum(l.title);
            return (
              l.id === ml.id ||
              (sc.lessons[mIdx] && i + 1 === sc.lessons[mIdx].lesson_number) ||
              (mlNum && lNum && mlNum === lNum) ||
              (normTitle && String(l.title || '').trim().toLowerCase() === normTitle)
            );
          });
          if (lIdx !== -1) {
            ch.lessons[lIdx] = {
              ...ch.lessons[lIdx],
              ...ml,
              id: ch.lessons[lIdx].id,
              theory: ch.lessons[lIdx].theory || '',
            };
          } else {
            ch.lessons.push({ ...ml, theory: '' });
          }
        });

        // Khử trùng lặp theo số bài học (tránh lặp Bài 13, 14...)
        const seenNums = new Set();
        ch.lessons = ch.lessons.filter((l) => {
          const num = extractLessonNum(l.title);
          if (!num) return true;
          if (seenNums.has(num)) return false;
          seenNums.add(num);
          return true;
        });
      } else {
        merged.push({
          id: sc.chapter_id,
          volume: sc.chapter_number <= 5 ? 1 : 2,
          title: sc.chapter_title,
          icon: '📘',
          color: 'from-blue-500 to-indigo-600',
          lessons: mappedLessons,
        });
      }
    });
    return merged;
  }

  function rebuildLessonIndex() {
    allLessons = [];
    getMergedCurriculum().forEach((ch) => {
      ch.lessons.forEach((l) => {
        allLessons.push({ ...l, chapterId: ch.id, chapterTitle: ch.title, volume: ch.volume, chapterColor: ch.color });
      });
    });
  }
  rebuildLessonIndex();

  function renderMath(el) {
    if (!el || typeof global.renderMathInElement !== 'function') return;
    global.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')} phút ${String(rem).padStart(2, '0')} giây`;
  }

  function stopStage3Timer() {
    if (stage3TimerInterval) {
      clearInterval(stage3TimerInterval);
      stage3TimerInterval = null;
    }
  }

  function startStage3Timer() {
    stopStage3Timer();
    if (!stage3StartMs) stage3StartMs = Date.now();
    stage3TimerInterval = setInterval(() => {
      const badge = document.getElementById('stage3-timer-text');
      if (!badge) return;
      const elapsed = Math.floor((Date.now() - stage3StartMs) / 1000);
      const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      badge.textContent = `${m}:${s}`;
    }, 1000);
  }

  function getRank(xp) {
    if (xp >= 1500) return { name: 'Huyền Thoại Toán 7', badge: '👑', color: 'text-amber-700 bg-amber-100 border-amber-300' };
    if (xp >= 800) return { name: 'Siêu Anh Hùng Hình & Số', badge: '🦸', color: 'text-purple-700 bg-purple-100 border-purple-300' };
    if (xp >= 350) return { name: 'Hiệp Sĩ Tri Thức', badge: '⚔️', color: 'text-indigo-700 bg-indigo-100 border-indigo-300' };
    if (xp >= 100) return { name: 'Chiến Binh Tập Sự', badge: '🛡️', color: 'text-emerald-700 bg-emerald-100 border-emerald-300' };
    return { name: 'Tân Binh Học Viện', badge: '🌱', color: 'text-sky-700 bg-sky-100 border-sky-300' };
  }

  function getRarityStyle(rarity) {
    switch (rarity) {
      case 'Huyền thoại': return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
      case 'Sử thi': return 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white';
      case 'Hiếm': return 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white';
      default: return 'bg-slate-200 text-slate-700';
    }
  }

  function updateHeaderStats() {
    const completedCount = Object.keys(state.completedLessons).length;
    const totalCount = allLessons.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    document.getElementById('header-progress-text').textContent = `${completedCount} / ${totalCount} bài (${pct}%)`;
    document.getElementById('header-progress-bar').style.width = `${pct}%`;
    const mobText = document.getElementById('mobile-progress-text');
    const mobBar = document.getElementById('mobile-progress-bar');
    if (mobText) mobText.textContent = `${completedCount} / ${totalCount} bài (${pct}%)`;
    if (mobBar) mobBar.style.width = `${pct}%`;
    document.getElementById('header-xp').textContent = `${state.xp} XP`;
    document.getElementById('header-heroes-count').textContent = `${state.unlockedHeroes.length}/${getHeroesList().length}`;
  }

  function renderSidebar() {
    const container = document.getElementById('curriculum-tree');
    const q = searchQuery.trim().toLowerCase();

    const filteredChapters = getMergedCurriculum().filter((ch) => {
      if (volumeFilter !== 'all' && String(ch.volume) !== volumeFilter) return false;
      if (!q) return true;
      return ch.title.toLowerCase().includes(q) || ch.lessons.some((l) => l.title.toLowerCase().includes(q));
    });

    if (filteredChapters.length === 0) {
      container.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">Không tìm thấy bài học phù hợp.</div>`;
      return;
    }

    let html = '';
    let lastVol = null;

    filteredChapters.forEach((ch) => {
      if (ch.volume !== lastVol) {
        lastVol = ch.volume;
        html += `
          <div class="pt-2 pb-1 px-1 flex items-center gap-2">
            <span class="rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">Tập ${ch.volume}</span>
            <div class="h-px flex-1 bg-slate-200/80"></div>
          </div>
        `;
      }

      const isExpanded = q ? true : expandedChapters.has(ch.id);
      const doneInCh = ch.lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
      const visibleLessons = q
        ? ch.lessons.filter((l) => l.title.toLowerCase().includes(q) || ch.title.toLowerCase().includes(q))
        : ch.lessons;

      html += `
        <div class="rounded-2xl border border-slate-200/70 bg-white/70 overflow-hidden">
          <button type="button" data-toggle-chapter="${ch.id}" class="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-50/90 transition-colors">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-base shrink-0">${ch.icon}</span>
              <span class="text-xs font-extrabold text-slate-800 truncate">${ch.title}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold ${doneInCh === ch.lessons.length ? 'bg-emerald-100 text-emerald-700' : 'text-slate-500'}">${doneInCh}/${ch.lessons.length}</span>
              <svg class="h-3.5 w-3.5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          <div class="${isExpanded ? 'block' : 'hidden'} border-t border-slate-100 bg-slate-50/40 p-1.5 space-y-1">
            ${visibleLessons
              .map((l) => {
                const isDone = Boolean(state.completedLessons[l.id]);
                const isActive = currentView === 'lesson' && activeLessonId === l.id;
                return `
                  <button type="button" data-open-lesson="${l.id}" class="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all ${
                  isActive ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white hover:shadow-sm'
                }">
                    <span class="shrink-0 flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                      isDone
                        ? isActive ? 'bg-emerald-400 text-slate-900 font-bold' : 'bg-emerald-100 text-emerald-600 font-bold'
                        : isActive ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-400'
                    }">${isDone ? '✓' : '•'}</span>
                    <span class="line-clamp-2 leading-snug">${l.title}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  function getNextLesson() {
    if (state.lastLessonId) {
      const found = allLessons.find((l) => l.id === state.lastLessonId);
      if (found && !state.completedLessons[found.id]) return found;
    }
    return allLessons.find((l) => !state.completedLessons[l.id]) || allLessons[0];
  }

  function renderMobileCurriculumSection() {
    const chapters = getMergedCurriculum().filter(
      (ch) => volumeFilter === 'all' || String(ch.volume) === volumeFilter
    );
    return `
      <section id="mobile-curriculum-section" class="glass-card rounded-3xl p-5 space-y-4 lg:hidden">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xl">📚</span>
              <h2 class="font-display text-lg font-black text-slate-900">Mục lục SGK Toán 7</h2>
            </div>
            <p class="mt-0.5 text-xs text-slate-500">Chọn chương và bài học để bắt đầu lộ trình 4 chặng.</p>
          </div>
          <div class="grid grid-cols-3 gap-1 rounded-xl bg-slate-100/90 p-1 text-xs font-bold self-start">
            <button type="button" data-vol-filter="all" class="vol-tab ${volumeFilter === 'all' ? 'active' : ''} rounded-lg px-3 py-1.5 transition-all">Tất cả</button>
            <button type="button" data-vol-filter="1" class="vol-tab ${volumeFilter === '1' ? 'active' : ''} rounded-lg px-3 py-1.5 transition-all">Tập 1</button>
            <button type="button" data-vol-filter="2" class="vol-tab ${volumeFilter === '2' ? 'active' : ''} rounded-lg px-3 py-1.5 transition-all">Tập 2</button>
          </div>
        </div>

        <div class="space-y-2.5">
          ${chapters
            .map((ch) => {
              const isExpanded = expandedChapters.has(ch.id);
              const doneInCh = ch.lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
              return `
                <div class="rounded-2xl border border-slate-200/80 bg-white/85 overflow-hidden shadow-sm">
                  <button type="button" data-toggle-chapter="${ch.id}" class="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left hover:bg-slate-50 transition-colors">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <span class="text-lg shrink-0">${ch.icon}</span>
                      <div class="min-w-0">
                        <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">Tập ${ch.volume}</div>
                        <div class="text-xs sm:text-sm font-extrabold text-slate-800 truncate">${ch.title}</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <span class="rounded-full px-2 py-0.5 text-[11px] font-bold ${doneInCh === ch.lessons.length ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${doneInCh}/${ch.lessons.length}</span>
                      <svg class="h-4 w-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>
                  <div class="${isExpanded ? 'block' : 'hidden'} border-t border-slate-100 bg-slate-50/50 p-2 space-y-1.5">
                    ${ch.lessons
                      .map((l) => {
                        const isDone = Boolean(state.completedLessons[l.id]);
                        return `
                          <button type="button" data-open-lesson="${l.id}" class="flex w-full items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-left text-xs sm:text-sm font-semibold text-slate-700 shadow-sm border border-slate-100 active:scale-[0.99] transition-all">
                            <span class="shrink-0 flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                              isDone ? 'bg-emerald-100 text-emerald-600 font-bold' : 'bg-indigo-50 text-indigo-600 font-bold'
                            }">${isDone ? '✓' : '▶'}</span>
                            <span class="flex-1 leading-snug">${l.title}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>
    `;
  }

  function renderHome() {
    stopStage3Timer();
    currentView = 'home';
    const main = document.getElementById('main-view');
    const completedCount = Object.keys(state.completedLessons).length;
    const totalCount = allLessons.length;
    const pct = Math.round((completedCount / totalCount) * 100);
    const rank = getRank(state.xp);
    const nextLesson = getNextLesson();

    const allHeroes = getHeroesList();
    const filteredHeroes = allHeroes.filter((h) => {
      const isUnlocked = state.unlockedHeroes.includes(h.id);
      if (heroFilter === 'unlocked') return isUnlocked;
      if (heroFilter === 'locked') return !isUnlocked;
      return true;
    });

    main.innerHTML = `
      <section class="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div class="space-y-3 max-w-xl">
            <div class="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold ${rank.color}">
              <span>${rank.badge}</span>
              <span>Cấp bậc: ${rank.name}</span>
            </div>
            <h1 class="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Chào mừng đến với Học Viện Toán 7!
            </h1>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              Lộ trình <strong>4 Chặng Tuần Tự</strong> giúp con lấy lại gốc vững chắc: từ <em>Lý thuyết Bình dân học vụ</em>, <em>Khởi động sửa sai ngay</em>, <em>Chinh phục SGK</em> đến <em>Bác Sĩ Bắt Bệnh</em>. Đạt từ <strong>80%</strong> để mở khóa Sticker Siêu Anh Hùng!
            </p>
            <div class="pt-1 flex flex-wrap items-center gap-3">
              <button type="button" data-open-lesson="${nextLesson.id}" class="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 hover:brightness-105 transition-all">
                <span>🚀</span>
                <span>${completedCount > 0 ? 'Tiếp tục:' : 'Bắt đầu:'} ${nextLesson.title}</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-3 md:grid-cols-1 gap-2 sm:gap-3 md:w-56 shrink-0">
            <div class="rounded-2xl bg-white/80 border border-slate-100 p-2.5 sm:p-3.5 shadow-sm">
              <div class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Bài đã xong</div>
              <div class="mt-0.5 font-display text-base sm:text-xl font-black text-indigo-600">${completedCount}/${totalCount} <span class="hidden sm:inline text-xs font-bold text-slate-400">(${pct}%)</span></div>
            </div>
            <div class="rounded-2xl bg-white/80 border border-slate-100 p-2.5 sm:p-3.5 shadow-sm">
              <div class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Siêu anh hùng</div>
              <div class="mt-0.5 font-display text-base sm:text-xl font-black text-emerald-600">${state.unlockedHeroes.length}/${allHeroes.length}</div>
            </div>
            <div class="rounded-2xl bg-white/80 border border-slate-100 p-2.5 sm:p-3.5 shadow-sm">
              <div class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Điểm XP</div>
              <div class="mt-0.5 font-display text-base sm:text-xl font-black text-amber-600">${state.xp}</div>
            </div>
          </div>
        </div>
      </section>

      ${renderMobileCurriculumSection()}

      <section id="hall-of-fame" class="glass-card rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-2xl">🏆</span>
              <h2 class="font-display text-xl sm:text-2xl font-black text-slate-900">Phòng Truyền Thống Siêu Anh Hùng</h2>
            </div>
            <p class="mt-1 text-sm text-slate-500">Hoàn thành Chặng 3 đạt từ <strong>80%</strong> trở lên để mở khóa 1 Sticker mới!</p>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-100/90 p-1 text-xs font-bold self-start">
            <button type="button" data-hero-filter="all" class="rounded-xl px-3 py-1.5 transition-all ${heroFilter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">Tất cả (${allHeroes.length})</button>
            <button type="button" data-hero-filter="unlocked" class="rounded-xl px-3 py-1.5 transition-all ${heroFilter === 'unlocked' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">Đã mở (${state.unlockedHeroes.length})</button>
            <button type="button" data-hero-filter="locked" class="rounded-xl px-3 py-1.5 transition-all ${heroFilter === 'locked' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">Chưa mở (${allHeroes.length - state.unlockedHeroes.length})</button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          ${filteredHeroes
            .map((hero) => {
              const isUnlocked = state.unlockedHeroes.includes(hero.id);
              return `
                <button type="button" data-hero-card="${hero.id}" class="group relative flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all duration-200 ${
                isUnlocked
                  ? 'hero-card-unlocked border-white bg-white/90 shadow-md hover:shadow-xl hover:border-indigo-200 cursor-pointer'
                  : 'border-slate-200/70 bg-slate-100/70 cursor-not-allowed'
              }">
                  <span class="mb-1.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    isUnlocked ? getRarityStyle(hero.rarity) : 'bg-slate-200 text-slate-500'
                  }">${isUnlocked ? hero.rarity : '🔒 Đang khóa'}</span>
                  <div class="relative my-1 h-20 w-20 sm:h-24 sm:w-24 flex items-center justify-center ${isUnlocked ? 'group-hover:scale-105 transition-transform' : 'hero-locked-art'}">
                    ${hero.svg}
                  </div>
                  <div class="mt-2 w-full">
                    <div class="text-xs font-extrabold truncate ${isUnlocked ? 'text-slate-900' : 'text-slate-400'}">${isUnlocked ? hero.name : '??? Bí ẩn ???'}</div>
                    <div class="mt-0.5 text-[10px] font-semibold truncate ${isUnlocked ? 'text-indigo-600' : 'text-slate-400'}">${isUnlocked ? hero.title : 'Đạt >= 80% bài học'}</div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    renderSidebar();
  }

  function openLesson(lessonId) {
    const lesson = allLessons.find((l) => l.id === lessonId);
    if (!lesson) return renderHome();

    currentView = 'lesson';
    activeLessonId = lessonId;
    state.lastLessonId = lessonId;
    STORAGE.saveState(state);

    const prog = STORAGE.getLessonProgress(state, lessonId);
    activeStage = Math.min(prog.unlockedStage || 1, 4);
    if (activeStage === 4 && !prog.stage3Result) activeStage = 3;

    warmupFeedback = {};
    stage3Answers = {};
    stage3HintsShown = {};
    stage3StartMs = activeStage === 3 ? Date.now() : null;

    renderLessonView();
  }

  function renderLessonView() {
    const idx = allLessons.findIndex((l) => l.id === activeLessonId);
    if (idx === -1) return renderHome();

    const lesson = allLessons[idx];
    const stagesData = global.getLessonStages(lesson, state.customStages);
    const prog = STORAGE.getLessonProgress(state, lesson.id);
    const unlockedStage = prog.unlockedStage || 1;
    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
    const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const record = state.completedLessons[lesson.id];

    if (activeStage === 3) {
      startStage3Timer();
    } else {
      stopStage3Timer();
    }

    const stageMeta = [
      { num: 1, icon: '📖', title: 'Chặng 1: Lý thuyết & Ví dụ' },
      { num: 2, icon: '⚡', title: 'Chặng 2: Khởi động' },
      { num: 3, icon: '🏔️', title: 'Chặng 3: Chinh phục SGK' },
      { num: 4, icon: '🩺', title: 'Chặng 4: Bác Sĩ Bắt Bệnh' },
    ];

    let stageContentHtml = '';
    if (activeStage === 1) stageContentHtml = renderStage1(stagesData);
    else if (activeStage === 2) stageContentHtml = renderStage2(stagesData, prog);
    else if (activeStage === 3) stageContentHtml = renderStage3(stagesData);
    else stageContentHtml = renderStage4(stagesData, prog, nextLesson);

    const main = document.getElementById('main-view');
    main.innerHTML = `
      <section class="glass-card rounded-3xl p-5 sm:p-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
            <button type="button" id="lesson-back-home" class="hover:text-indigo-600 transition-colors">Trang chủ</button>
            <span>/</span>
            <span class="rounded-md bg-indigo-50 px-2 py-0.5 text-indigo-700">Tập ${lesson.volume}</span>
            <span>/</span>
            <span class="text-slate-700">${lesson.chapterTitle}</span>
          </div>
          ${
            record
              ? `<span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">✓ Đã làm chủ (${record.pct || Math.round((record.score / record.total) * 100)}%)</span>`
              : `<span class="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-700">Đang ở Chặng ${activeStage}/4</span>`
          }
        </div>

        <div>
          <h1 class="font-display text-xl sm:text-2xl font-black text-slate-900">${lesson.title}</h1>
          <p class="mt-1 text-sm text-slate-600">${lesson.summary}</p>
        </div>

        <!-- 4-Stage Sequential Stepper -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100">
          ${stageMeta
            .map((st) => {
              const isLocked = st.num > unlockedStage;
              const isCurrent = st.num === activeStage;
              const isDone = st.num < unlockedStage || (st.num === 4 && Boolean(record));
              return `
                <button type="button" data-select-stage="${st.num}" ${isLocked ? 'disabled' : ''} class="flex items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                  : isLocked
                  ? 'border-slate-200/70 bg-slate-100/80 text-slate-400 cursor-not-allowed'
                  : isDone
                  ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100/70'
                  : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white'
              }">
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
                    isCurrent ? 'bg-white/20 text-white' : isLocked ? 'bg-slate-200 text-slate-400' : isDone ? 'bg-emerald-500 text-white' : 'bg-indigo-100 text-indigo-700'
                  }">${isLocked ? '🔒' : isDone && !isCurrent ? '✓' : st.icon}</span>
                  <span class="text-xs font-extrabold leading-tight">${st.title}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>

      <section id="stage-body" class="glass-card rounded-3xl p-5 sm:p-7">
        ${stageContentHtml}
      </section>

      <div class="flex items-center justify-between gap-3">
        ${prevLesson ? `<button type="button" data-open-lesson="${prevLesson.id}" class="glass-panel inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-white transition-all">← ${prevLesson.title}</button>` : '<div></div>'}
        ${nextLesson ? `<button type="button" data-open-lesson="${nextLesson.id}" class="glass-panel inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold text-indigo-700 hover:bg-white transition-all">${nextLesson.title} →</button>` : '<div></div>'}
      </div>
    `;

    renderMath(main);
    renderSidebar();
  }

  // CHẶNG 1: Lý thuyết "Bình dân học vụ" & 3+ Ví dụ mẫu từng bước
  function renderStage1(stagesData) {
    return `
      <div class="space-y-6">
        <div class="flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-lg">📖</span>
          <div>
            <h2 class="font-display text-lg sm:text-xl font-black text-slate-900">Chặng 1: Lý thuyết "Bình dân học vụ" &amp; Ví dụ mẫu</h2>
            <p class="text-xs text-slate-500">Đọc kỹ từng ý nhỏ và xem cách giải từng bước để hiểu tận gốc nhé!</p>
          </div>
        </div>

        <div class="space-y-4">
          ${stagesData.points
            .map(
              (pt) => `
            <div class="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-4 sm:p-5 space-y-2.5">
              <h3 class="font-display text-base font-extrabold text-sky-950">${pt.title}</h3>
              <div class="text-sm sm:text-base text-slate-700 leading-relaxed">${pt.body}</div>
              ${
                pt.tip
                  ? `<div class="rounded-xl bg-amber-50 border border-amber-200/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-amber-900">💡 <strong>Mẹo nhớ nhanh:</strong> ${pt.tip}</div>`
                  : ''
              }
            </div>
          `
            )
            .join('')}
        </div>

        <div class="pt-2 space-y-4">
          <h3 class="font-display text-lg font-black text-slate-900 flex items-center gap-2">
            <span>🧩</span> Ví dụ mẫu từng bước (Từ Siêu dễ đến Trung bình)
          </h3>

          ${stagesData.examples
            .map((ex, idx) => {
              const badgeColor =
                ex.level === 'Siêu dễ'
                  ? 'bg-emerald-100 text-emerald-800'
                  : ex.level === 'Dễ'
                  ? 'bg-sky-100 text-sky-800'
                  : 'bg-purple-100 text-purple-800';
              return `
                <div class="rounded-2xl border border-slate-200/90 bg-white/90 p-4 sm:p-5 shadow-sm space-y-3">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${badgeColor}">Ví dụ ${idx + 1}: ${ex.level}</span>
                  </div>
                  <div class="font-bold text-slate-900 text-sm sm:text-base">${ex.problem}</div>

                  <div class="rounded-xl bg-indigo-50/80 border border-indigo-200/70 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-900">
                    <strong>🧠 Gợi ý tư duy:</strong> ${ex.thinkingHint}
                  </div>

                  <div class="space-y-2 pt-1">
                    <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Lời giải từng bước</div>
                    ${ex.steps
                      .map(
                        (s, sIdx) => `
                      <div class="grid gap-2 sm:grid-cols-12 items-center rounded-xl bg-slate-50/90 border border-slate-100 p-3">
                        <div class="sm:col-span-6 font-semibold text-slate-900 text-sm">
                          <span class="mr-1.5 inline-block rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-600">B${sIdx + 1}</span>
                          ${s.math}
                        </div>
                        <div class="sm:col-span-6 text-xs text-slate-600 sm:border-l sm:border-slate-200 sm:pl-3">
                          👉 ${s.why}
                        </div>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="flex justify-end border-t border-slate-100 pt-5">
          <button type="button" id="complete-stage1-btn" class="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 hover:brightness-105 transition-all">
            <span>✅ Tôi đã hiểu bài! Mở khóa Chặng 2</span>
            <span>→</span>
          </button>
        </div>
      </div>
    `;
  }

  // CHẶNG 2: Luyện tập Khởi động (sai báo ngay + gợi ý làm lại)
  function renderStage2(stagesData, prog) {
    const solvedSet = new Set(prog.warmupSolved || []);
    const total = stagesData.warmup.length;
    const allSolved = solvedSet.size >= total;

    return `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg">⚡</span>
            <div>
              <h2 class="font-display text-lg sm:text-xl font-black text-slate-900">Chặng 2: Luyện tập Khởi động</h2>
              <p class="text-xs text-slate-500">Làm đúng từng câu cơ bản để lấy lại sự tự tin. Chọn sai sẽ có gợi ý ngay!</p>
            </div>
          </div>
          <div class="rounded-full bg-indigo-50 border border-indigo-200 px-3.5 py-1.5 text-xs font-extrabold text-indigo-700 self-start">
            Đã vượt qua: ${solvedSet.size} / ${total} câu
          </div>
        </div>

        <div class="space-y-4">
          ${stagesData.warmup
            .map((item, qIdx) => {
              const isSolved = solvedSet.has(qIdx);
              const fb = warmupFeedback[qIdx];

              return `
                <div class="rounded-2xl border p-4 sm:p-5 space-y-3 transition-all ${
                  isSolved ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white/90'
                }">
                  <div class="flex items-start justify-between gap-2">
                    <div class="font-bold text-slate-900 text-sm sm:text-base">
                      <span class="mr-1.5 inline-block rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-extrabold text-amber-800">Câu ${qIdx + 1}</span>
                      <span>${item.prompt}</span>
                    </div>
                    ${isSolved ? `<span class="shrink-0 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white">✓ Đúng rồi</span>` : ''}
                  </div>

                  ${
                    item.type === 'mcq'
                      ? `<div class="grid gap-2.5 sm:grid-cols-2">
                          ${item.options
                            .map(
                              (opt, oIdx) => `
                            <button type="button" data-warmup-opt="${qIdx}:${oIdx}" ${isSolved ? 'disabled' : ''} class="flex items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition-all ${
                                isSolved && oIdx === item.correctIndex
                                  ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                                  : isSolved
                                  ? 'border-slate-200 bg-slate-50 text-slate-400 opacity-60'
                                  : 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800'
                              }">
                              <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-slate-100 text-xs font-extrabold text-slate-600">${String.fromCharCode(65 + oIdx)}</span>
                              <span>${opt}</span>
                            </button>
                          `
                            )
                            .join('')}
                        </div>`
                      : `<div class="flex flex-wrap items-center gap-2">
                          <input id="warmup-input-${qIdx}" type="text" value="${isSolved ? item.displayAnswer : ''}" ${isSolved ? 'disabled' : ''} placeholder="Nhập đáp án số..." class="w-44 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                          ${
                            !isSolved
                              ? `<button type="button" data-warmup-check="${qIdx}" class="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-700 transition-colors">Kiểm tra</button>`
                              : ''
                          }
                        </div>`
                  }

                  ${
                    fb && fb.status === 'wrong' && !isSolved
                      ? `<div class="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs sm:text-sm text-rose-900 animate-pop-in">
                          <strong>Chưa chính xác, thử lại ngay nhé!</strong> 💡 <em>Gợi ý:</em> ${item.hint}
                        </div>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="flex justify-end border-t border-slate-100 pt-5">
          ${
            allSolved
              ? `<button type="button" id="go-stage3-btn" class="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 hover:brightness-105 transition-all">
                  <span>🏔️ Khởi động hoàn hảo! Mở khóa Chặng 3</span>
                  <span>→</span>
                </button>`
              : `<div class="text-xs font-bold text-slate-400">Hoàn thành đúng tất cả ${total} câu khởi động để mở khóa Chặng 3!</div>`
          }
        </div>
      </div>
    `;
  }

  // CHẶNG 3: Chinh phục Bài tập Sách Giáo Khoa
  function renderStage3(stagesData) {
    return `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-lg">🏔️</span>
            <div>
              <h2 class="font-display text-lg sm:text-xl font-black text-slate-900">Chặng 3: Chinh phục Bài tập Sách Giáo Khoa</h2>
              <p class="text-xs text-slate-500">Đạt từ <strong>80%</strong> trở lên để nhận Sticker Siêu Anh Hùng! Bí quá có thể bấm "Xem gợi ý từng bước".</p>
            </div>
          </div>
          <div class="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3.5 py-1.5 text-xs font-extrabold text-slate-700 self-start">
            <span>⏱️</span>
            <span id="stage3-timer-text">00:00</span>
          </div>
        </div>

        <div class="space-y-5">
          ${stagesData.sgkExercises
            .map((ex, qIdx) => {
              const shownCount = stage3HintsShown[qIdx] || 0;
              const hints = ex.hints || [];
              const ans = stage3Answers[qIdx];

              return `
                <div class="rounded-2xl border border-slate-200/90 bg-white/90 p-4 sm:p-5 space-y-3 shadow-sm">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700">${ex.source}</span>
                    ${
                      hints.length > 0 && shownCount < hints.length
                        ? `<button type="button" data-reveal-hint="${qIdx}" class="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-800 hover:bg-amber-100 transition-colors">
                            💡 Xem gợi ý từng bước (${shownCount}/${hints.length})
                          </button>`
                        : ''
                    }
                  </div>

                  <div class="font-bold text-slate-900 text-sm sm:text-base">${ex.prompt}</div>

                  ${
                    shownCount > 0
                      ? `<div class="space-y-1.5 rounded-xl bg-amber-50/90 border border-amber-200/80 p-3 text-xs sm:text-sm text-amber-950">
                          ${hints
                            .slice(0, shownCount)
                            .map((h) => `<div>👉 ${h}</div>`)
                            .join('')}
                        </div>`
                      : ''
                  }

                  ${
                    ex.type === 'mcq'
                      ? `<div class="grid gap-2.5 sm:grid-cols-2">
                          ${ex.options
                            .map((opt, oIdx) => {
                              const isSelected = ans === oIdx;
                              return `
                                <button type="button" data-s3-opt="${qIdx}:${oIdx}" class="flex items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition-all ${
                                isSelected
                                  ? 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-200'
                                  : 'border-slate-200 bg-white hover:border-indigo-300 text-slate-700'
                              }">
                                  <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold ${
                                    isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-slate-100 text-slate-600'
                                  }">${String.fromCharCode(65 + oIdx)}</span>
                                  <span>${opt}</span>
                                </button>
                              `;
                            })
                            .join('')}
                        </div>`
                      : `<div>
                          <input data-s3-input="${qIdx}" type="text" value="${typeof ans === 'string' ? ans : ''}" placeholder="Nhập đáp án của con..." class="w-full sm:w-64 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                        </div>`
                  }
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="flex justify-end border-t border-slate-100 pt-5">
          <button type="button" id="submit-stage3-btn" class="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 hover:brightness-105 transition-all">
            <span>🩺 Nộp bài &amp; Gặp Bác Sĩ Bắt Bệnh</span>
          </button>
        </div>
      </div>
    `;
  }

  // CHẶNG 4: Bảng Tổng Kết & Bác Sĩ Bắt Bệnh
  function renderStage4(stagesData, prog, nextLesson) {
    const res = prog.stage3Result;
    if (!res) {
      return `<div class="text-sm text-slate-500">Chưa có kết quả Chặng 3. Hãy hoàn thành Chặng 3 trước nhé!</div>`;
    }

    const passThreshold = (state.settings && state.settings.passThresholdPct) || 80;
    const passed = res.pct >= passThreshold;
    const wrongItems = [];
    stagesData.sgkExercises.forEach((ex, i) => {
      const itemRes = res.details[i];
      if (!itemRes.isCorrect) {
        wrongItems.push({ ex, itemRes, index: i });
      }
    });

    return `
      <div class="space-y-6">
        <div class="rounded-3xl border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          passed
            ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-emerald-950'
            : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 text-amber-950'
        }">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
              passed ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
            }">
              ${passed ? '🏆 ĐẠT CHUẨN SIÊU ANH HÙNG (≥ 80%)' : '💪 CHƯA ĐẠT 80% — CẦN ÔN LẠI CHỖ HỔNG'}
            </div>
            <h2 class="font-display text-2xl font-black pt-1">
              Điểm số: ${res.score}/${res.total} câu đúng (${res.pct}%)
            </h2>
            <p class="text-sm font-semibold opacity-80">⏱️ Thời gian làm bài: ${formatDuration(res.durationSec)}</p>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <button type="button" id="retry-stage3-btn" class="rounded-2xl bg-white px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-800 shadow-sm hover:bg-slate-50">
              🔄 Làm lại Chặng 3
            </button>
            ${
              passed && nextLesson
                ? `<button type="button" data-open-lesson="${nextLesson.id}" class="rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-indigo-700">
                    Bài tiếp theo →
                  </button>`
                : ''
            }
          </div>
        </div>

        <!-- Bác Sĩ Bắt Bệnh -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5">
            <span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-xl">🩺</span>
            <div>
              <h3 class="font-display text-lg sm:text-xl font-black text-slate-900">Bác Sĩ Bắt Bệnh — Phân tích lỗi sai thông minh</h3>
              <p class="text-xs text-slate-500">Tìm chính xác lỗ hổng kiến thức và kê "đơn thuốc" mẹo ghi nhớ cho con.</p>
            </div>
          </div>

          ${
            wrongItems.length === 0
              ? `<div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center space-y-2">
                  <div class="text-3xl">🌟</div>
                  <div class="font-display text-lg font-black text-emerald-900">Sức khỏe Toán học: Hoàn hảo 100%!</div>
                  <p class="text-sm text-emerald-800">Con không mắc bất kỳ lỗi sai nào ở Chặng 3. Rất xứng đáng với danh hiệu Chiến Binh Tri Thức!</p>
                </div>`
              : wrongItems
                  .map(
                    ({ ex, itemRes, index }) => {
                      const diag =
                        ex.optionDiagnoses && itemRes.chosenIndex !== undefined && ex.optionDiagnoses[itemRes.chosenIndex]
                          ? ex.optionDiagnoses[itemRes.chosenIndex]
                          : ex.diagnosis;
                      return `
                  <div class="rounded-2xl border border-rose-200 bg-white/95 p-4 sm:p-5 shadow-sm space-y-3">
                    <div class="flex items-center gap-2">
                      <span class="rounded-lg bg-rose-100 px-2.5 py-0.5 text-xs font-extrabold text-rose-700">Câu ${index + 1} (${ex.source})</span>
                    </div>
                    <div class="font-bold text-slate-900 text-sm sm:text-base">${ex.prompt}</div>

                    <div class="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                      <div class="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-rose-900">
                        <div class="font-extrabold text-[11px] uppercase tracking-wider text-rose-500">Đáp án của con</div>
                        <div class="mt-0.5 font-bold">${itemRes.userDisplay}</div>
                      </div>
                      <div class="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-emerald-900">
                        <div class="font-extrabold text-[11px] uppercase tracking-wider text-emerald-600">Đáp án đúng</div>
                        <div class="mt-0.5 font-bold">${itemRes.correctDisplay}</div>
                      </div>
                    </div>

                    <div class="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 space-y-1.5 text-xs sm:text-sm text-slate-800">
                      <div><strong class="text-rose-700">🔍 Con đang hổng ở đâu?</strong> ${diag.gap}</div>
                      <div><strong class="text-emerald-700">💊 Cách khắc phục &amp; Mẹo nhớ:</strong> ${diag.remedy}</div>
                    </div>

                    ${
                      ex.solution
                        ? `<div class="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs sm:text-sm text-sky-950">
                            <strong class="text-sky-800">📝 Lời giải chi tiết:</strong>
                            <div class="mt-1 space-y-1">${ex.solution}</div>
                          </div>`
                        : ''
                    }
                  </div>
                `;
                    }
                  )
                  .join('')
          }
        </div>
      </div>
    `;
  }

  function handleWarmupAnswer(qIdx, val) {
    const lesson = allLessons.find((l) => l.id === activeLessonId);
    const stagesData = global.getLessonStages(lesson, state.customStages);
    const item = stagesData.warmup[qIdx];
    const prog = STORAGE.getLessonProgress(state, lesson.id);

    let isCorrect = false;
    if (item.type === 'mcq') {
      isCorrect = val === item.correctIndex;
    } else {
      const normalized = String(val || '').trim().toLowerCase().replace(/\s+/g, '');
      isCorrect = item.accepted.some((a) => a.toLowerCase() === normalized);
    }

    if (isCorrect) {
      if (!prog.warmupSolved.includes(qIdx)) prog.warmupSolved.push(qIdx);
      warmupFeedback[qIdx] = { status: 'right' };
      STORAGE.saveState(state);
    } else {
      warmupFeedback[qIdx] = { status: 'wrong' };
    }

    renderLessonView();
  }

  function handleSubmitStage3() {
    const lesson = allLessons.find((l) => l.id === activeLessonId);
    const stagesData = global.getLessonStages(lesson, state.customStages);
    const total = stagesData.sgkExercises.length;

    for (let i = 0; i < total; i++) {
      const ans = stage3Answers[i];
      if (ans === undefined || ans === null || String(ans).trim() === '') {
        alert(`Con hãy hoàn thành câu ${i + 1} trước khi nộp bài nhé!`);
        return;
      }
    }

    const durationSec = stage3StartMs ? Math.max(1, Math.round((Date.now() - stage3StartMs) / 1000)) : 30;
    stopStage3Timer();

    let score = 0;
    const details = stagesData.sgkExercises.map((ex, i) => {
      const ans = stage3Answers[i];
      if (ex.type === 'mcq') {
        const isCorrect = ans === ex.correctIndex;
        if (isCorrect) score++;
        return {
          isCorrect,
          chosenIndex: ans,
          userDisplay: ex.options[ans] ?? 'Chưa chọn',
          correctDisplay: ex.options[ex.correctIndex],
        };
      } else {
        const normalized = String(ans).trim().toLowerCase().replace(/\s+/g, '');
        const isCorrect = ex.accepted.some((a) => a.toLowerCase() === normalized);
        if (isCorrect) score++;
        return {
          isCorrect,
          userDisplay: String(ans).trim(),
          correctDisplay: ex.displayAnswer,
        };
      }
    });

    const pct = Math.round((score / total) * 100);
    const prog = STORAGE.getLessonProgress(state, lesson.id);
    prog.unlockedStage = 4;
    prog.stage3Result = { score, total, pct, durationSec, details };

    const passThreshold = (state.settings && state.settings.passThresholdPct) || 80;
    let newlyUnlockedHero = null;
    if (pct >= passThreshold) {
      const wasCompleted = Boolean(state.completedLessons[lesson.id]);
      state.completedLessons[lesson.id] = {
        score,
        total,
        pct,
        durationSec,
        completedAt: new Date().toISOString(),
      };
      state.xp += wasCompleted ? 15 : 60;

      if (!wasCompleted) {
        const allHeroes = getHeroesList();
        const lockedHeroes = allHeroes.filter((h) => !state.unlockedHeroes.includes(h.id));
        if (lockedHeroes.length > 0) {
          const preferred = lesson.reward_sticker_id
            ? lockedHeroes.find((h) => h.id === lesson.reward_sticker_id)
            : null;
          if (preferred) {
            newlyUnlockedHero = preferred;
          } else {
            const isSeq = state.settings && state.settings.unlockMode === 'sequential';
            newlyUnlockedHero = isSeq ? lockedHeroes[0] : lockedHeroes[Math.floor(Math.random() * lockedHeroes.length)];
          }
          state.unlockedHeroes.push(newlyUnlockedHero.id);
        }
      }
    }

    STORAGE.saveState(state);
    updateHeaderStats();
    activeStage = 4;
    renderLessonView();

    if (pct >= passThreshold && typeof global.launchFireworks === 'function') {
      global.launchFireworks();
      if (newlyUnlockedHero) {
        showUnlockModal(newlyUnlockedHero);
      }
    }
  }

  function showHeroModal(heroId) {
    const hero = getHeroesList().find((h) => h.id === heroId);
    if (!hero || !state.unlockedHeroes.includes(heroId)) return;

    const modal = document.getElementById('hero-modal');
    const content = document.getElementById('hero-modal-content');
    content.innerHTML = `
      <div class="text-center">
        <span class="inline-block rounded-full px-3 py-1 text-xs font-extrabold ${getRarityStyle(hero.rarity)}">${hero.rarity}</span>
        <div class="mx-auto my-4 h-32 w-32 animate-float-slow">${hero.svg}</div>
        <h3 class="font-display text-2xl font-black text-slate-900">${hero.name}</h3>
        <p class="text-xs font-bold text-indigo-600">${hero.title}</p>
        <p class="mt-3 text-sm text-slate-600 leading-relaxed">${hero.lore}</p>
      </div>
      <div class="mt-5 space-y-2.5 rounded-2xl bg-slate-50 p-4 border border-slate-100">
        ${renderStatBar('Trí tuệ', hero.stats.wisdom, 'bg-indigo-500')}
        ${renderStatBar('Tốc độ', hero.stats.speed, 'bg-cyan-500')}
        ${renderStatBar('Chính xác', hero.stats.accuracy, 'bg-emerald-500')}
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function renderStatBar(label, val, barClass) {
    return `
      <div>
        <div class="flex justify-between text-xs font-bold text-slate-600 mb-1">
          <span>${label}</span><span>${val}/100</span>
        </div>
        <div class="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div class="h-full rounded-full ${barClass}" style="width: ${val}%"></div>
        </div>
      </div>
    `;
  }

  function showUnlockModal(hero) {
    const modal = document.getElementById('unlock-modal');
    const content = document.getElementById('unlock-modal-content');
    content.innerHTML = `
      <div class="mx-auto my-3 h-32 w-32 animate-float-slow">${hero.svg}</div>
      <span class="inline-block rounded-full px-3 py-0.5 text-xs font-extrabold ${getRarityStyle(hero.rarity)}">${hero.rarity}</span>
      <h3 class="mt-2 font-display text-2xl font-black text-slate-900">${hero.name}</h3>
      <p class="text-xs font-bold text-indigo-600">${hero.title}</p>
      <p class="mt-2 text-sm text-slate-600">${hero.lore}</p>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function toggleMobileSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (open) {
      sidebar.classList.remove('-translate-x-full');
      backdrop.classList.remove('hidden');
    } else {
      sidebar.classList.add('-translate-x-full');
      backdrop.classList.add('hidden');
    }
  }

  function bindEvents() {
    document.getElementById('mobile-menu-btn').addEventListener('click', () => toggleMobileSidebar(true));
    document.getElementById('close-sidebar-btn').addEventListener('click', () => toggleMobileSidebar(false));
    document.getElementById('sidebar-backdrop').addEventListener('click', () => toggleMobileSidebar(false));

    const goHome = () => {
      toggleMobileSidebar(false);
      renderHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.getElementById('logo-home-btn').addEventListener('click', goHome);
    document.getElementById('nav-home-btn').addEventListener('click', goHome);
    document.getElementById('header-heroes-btn').addEventListener('click', () => {
      renderHome();
      setTimeout(() => document.getElementById('hall-of-fame')?.scrollIntoView({ behavior: 'smooth' }), 50);
    });

    // Mobile Bottom Navigation
    document.getElementById('mob-nav-home')?.addEventListener('click', goHome);
    document.getElementById('mob-nav-chapters')?.addEventListener('click', () => {
      if (currentView === 'home') {
        document.getElementById('mobile-curriculum-section')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        toggleMobileSidebar(true);
      }
    });
    document.getElementById('mob-nav-heroes')?.addEventListener('click', () => {
      toggleMobileSidebar(false);
      renderHome();
      setTimeout(() => document.getElementById('hall-of-fame')?.scrollIntoView({ behavior: 'smooth' }), 50);
    });
    document.getElementById('mob-nav-admin')?.addEventListener('click', () => {
      toggleMobileSidebar(false);
      document.getElementById('open-admin-btn')?.click();
    });

    document.getElementById('lesson-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderSidebar();
    });

    document.addEventListener('input', (e) => {
      const s3Input = e.target.closest('[data-s3-input]');
      if (s3Input) {
        const qIdx = Number(s3Input.getAttribute('data-s3-input'));
        stage3Answers[qIdx] = s3Input.value;
      }
    });

    document.addEventListener('click', (e) => {
      const volBtn = e.target.closest('[data-vol-filter]');
      if (volBtn) {
        volumeFilter = volBtn.getAttribute('data-vol-filter');
        document.querySelectorAll('[data-vol-filter]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-vol-filter') === volumeFilter);
        });
        renderSidebar();
        if (currentView === 'home') renderHome();
        return;
      }

      const chBtn = e.target.closest('[data-toggle-chapter]');
      if (chBtn) {
        const id = chBtn.getAttribute('data-toggle-chapter');
        if (expandedChapters.has(id)) expandedChapters.delete(id);
        else expandedChapters.add(id);
        renderSidebar();
        if (currentView === 'home') renderHome();
        return;
      }

      const lessonBtn = e.target.closest('[data-open-lesson]');
      if (lessonBtn) {
        toggleMobileSidebar(false);
        openLesson(lessonBtn.getAttribute('data-open-lesson'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (e.target.closest('#lesson-back-home')) {
        goHome();
        return;
      }

      const stageBtn = e.target.closest('[data-select-stage]');
      if (stageBtn && !stageBtn.disabled) {
        const st = Number(stageBtn.getAttribute('data-select-stage'));
        activeStage = st;
        if (st === 3 && !stage3StartMs) stage3StartMs = Date.now();
        renderLessonView();
        return;
      }

      if (e.target.closest('#complete-stage1-btn')) {
        const prog = STORAGE.getLessonProgress(state, activeLessonId);
        if (prog.unlockedStage < 2) prog.unlockedStage = 2;
        STORAGE.saveState(state);
        activeStage = 2;
        renderLessonView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const warmupOpt = e.target.closest('[data-warmup-opt]');
      if (warmupOpt) {
        const [qIdx, oIdx] = warmupOpt.getAttribute('data-warmup-opt').split(':').map(Number);
        handleWarmupAnswer(qIdx, oIdx);
        return;
      }

      const warmupCheck = e.target.closest('[data-warmup-check]');
      if (warmupCheck) {
        const qIdx = Number(warmupCheck.getAttribute('data-warmup-check'));
        const inp = document.getElementById(`warmup-input-${qIdx}`);
        handleWarmupAnswer(qIdx, inp ? inp.value : '');
        return;
      }

      if (e.target.closest('#go-stage3-btn')) {
        const prog = STORAGE.getLessonProgress(state, activeLessonId);
        if (prog.unlockedStage < 3) prog.unlockedStage = 3;
        STORAGE.saveState(state);
        activeStage = 3;
        stage3StartMs = Date.now();
        renderLessonView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const hintBtn = e.target.closest('[data-reveal-hint]');
      if (hintBtn) {
        const qIdx = Number(hintBtn.getAttribute('data-reveal-hint'));
        stage3HintsShown[qIdx] = (stage3HintsShown[qIdx] || 0) + 1;
        renderLessonView();
        return;
      }

      const s3Opt = e.target.closest('[data-s3-opt]');
      if (s3Opt) {
        const [qIdx, oIdx] = s3Opt.getAttribute('data-s3-opt').split(':').map(Number);
        stage3Answers[qIdx] = oIdx;
        renderLessonView();
        return;
      }

      if (e.target.closest('#submit-stage3-btn')) {
        handleSubmitStage3();
        return;
      }

      if (e.target.closest('#retry-stage3-btn')) {
        stage3Answers = {};
        stage3HintsShown = {};
        stage3StartMs = Date.now();
        activeStage = 3;
        renderLessonView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const heroFilterBtn = e.target.closest('[data-hero-filter]');
      if (heroFilterBtn) {
        heroFilter = heroFilterBtn.getAttribute('data-hero-filter');
        renderHome();
        return;
      }

      const heroCard = e.target.closest('[data-hero-card]');
      if (heroCard) {
        showHeroModal(heroCard.getAttribute('data-hero-card'));
      }
    });

    const closeHero = () => {
      const m = document.getElementById('hero-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    };
    document.getElementById('close-hero-modal').addEventListener('click', closeHero);
    document.getElementById('hero-modal').addEventListener('click', (e) => {
      if (e.target.id === 'hero-modal') closeHero();
    });

    document.getElementById('close-unlock-modal').addEventListener('click', () => {
      const m = document.getElementById('unlock-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    });

    const backupModal = document.getElementById('backup-modal');
    const backupStatus = document.getElementById('backup-status');
    const showStatus = (ok, msg) => {
      backupStatus.textContent = msg;
      backupStatus.className = `rounded-xl px-3.5 py-2.5 text-xs font-bold ${
        ok ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
      }`;
    };

    document.getElementById('open-backup-btn').addEventListener('click', () => {
      backupStatus.classList.add('hidden');
      backupModal.classList.remove('hidden');
      backupModal.classList.add('flex');
    });
    document.getElementById('close-backup-modal').addEventListener('click', () => {
      backupModal.classList.add('hidden');
      backupModal.classList.remove('flex');
    });

    document.getElementById('export-json-btn').addEventListener('click', () => {
      STORAGE.exportJson(state);
      showStatus(true, 'Đã tải xuống file sao lưu JSON!');
    });

    document.getElementById('import-json-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = await STORAGE.importJsonFile(file, state);
      showStatus(res.ok, res.message);
      if (res.ok) {
        state = res.state;
        rebuildLessonIndex();
        updateHeaderStats();
        if (currentView === 'home') renderHome();
        else if (currentView === 'lesson') renderLessonView();
      }
      e.target.value = '';
    });

    // Góc Phụ Huynh / Admin + PIN Modal
    const pinModal = document.getElementById('pin-modal');
    const pinInput = document.getElementById('pin-input');
    const pinError = document.getElementById('pin-error');
    const openAdminView = () => {
      stopStage3Timer();
      currentView = 'admin';
      if (global.APP_ADMIN) {
        global.APP_ADMIN.renderAdminDashboard({
          state,
          curriculum: CURRICULUM,
          allHeroes: getHeroesList(),
          renderMath,
          onSaveState: (next) => {
            state = next;
            STORAGE.saveState(state);
            updateHeaderStats();
          },
          onExitAdmin: () => {
            renderHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          },
        });
      }
    };

    document.getElementById('open-admin-btn')?.addEventListener('click', () => {
      pinError.classList.add('hidden');
      pinInput.value = '';
      pinModal.classList.remove('hidden');
      pinModal.classList.add('flex');
      setTimeout(() => pinInput.focus(), 50);
    });
    document.getElementById('close-pin-modal')?.addEventListener('click', () => {
      pinModal.classList.add('hidden');
      pinModal.classList.remove('flex');
    });
    document.getElementById('pin-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const expected = state.adminPin || '1234';
      if (pinInput.value.trim() === expected) {
        pinModal.classList.add('hidden');
        pinModal.classList.remove('flex');
        openAdminView();
      } else {
        pinError.classList.remove('hidden');
        pinInput.select();
      }
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      if (!confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ học tập và bộ sưu tập Siêu anh hùng?')) return;
      state = STORAGE.getDefaultState();
      STORAGE.saveState(state);
      updateHeaderStats();
      renderHome();
      showStatus(true, 'Đã đặt lại toàn bộ dữ liệu về mặc định.');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateHeaderStats();
    renderHome();
    bindEvents();
  });
})(window);
