/**
 * Quản lý lưu trữ cục bộ (localStorage) và Import/Export JSON
 * Khớp 100% schema: { app_metadata, stickers, chapters }
 */
(function (global) {
  const PROGRESS_KEY = 'toan7_kntt_state_v1';
  const SCHEMA_KEY = 'toan7_kntt_schema_v1';

  function getDefaultSchema() {
    return {
      app_metadata: {
        title: 'Toán 7 Quest - Kết nối tri thức với cuộc sống',
        version: '1.0.0',
        curriculum: 'Toán 7 - Kết nối tri thức với cuộc sống',
        last_updated: new Date().toISOString().slice(0, 10),
      },
      stickers: [],
      chapters: [],
    };
  }

  function getDefaultState() {
    return {
      version: 3,
      xp: 0,
      completedLessons: {},
      stageProgress: {},
      unlockedHeroes: [],
      lastLessonId: null,
      adminPin: '1234',
      settings: {
        passThresholdPct: 80,
        unlockMode: 'random',
        xpFirstPass: 60,
      },
      customStages: {},
      customHeroes: [],
      schemaData: getDefaultSchema(),
    };
  }

  const FIXED_B8_SVG = "<svg viewBox='0 0 560 165' xmlns='http://www.w3.org/2000/svg'><line x1='25' y1='90' x2='225' y2='90' stroke='#0f172a' stroke-width='2.2'/><line x1='65' y1='30' x2='185' y2='150' stroke='#2563eb' stroke-width='2.2'/><circle cx='125' cy='90' r='3.5' fill='#0f172a'/><path d='M93,90 A32,32 0 0,1 102.4,67.4' fill='none' stroke='#e11d48' stroke-width='2.5'/><path d='M157,90 A32,32 0 0,1 147.6,112.6' fill='none' stroke='#e11d48' stroke-width='2.5'/><path d='M106.6,71.6 A26,26 0 0,1 151,90' fill='none' stroke='#10b981' stroke-width='2.5'/><text x='77' y='76' font-size='11' font-weight='800' fill='#e11d48'>O₁</text><text x='158' y='114' font-size='11' font-weight='800' fill='#e11d48'>O₃</text><text x='134' y='60' font-size='11' font-weight='800' fill='#059669'>O₂</text><text x='125' y='159' text-anchor='middle' font-size='10.5' font-weight='700' fill='#475569'>O₁ = O₃ (đối đỉnh); O₁ + O₂ = 180°</text><line x1='310' y1='120' x2='500' y2='120' stroke='#0f172a' stroke-width='2.2'/><line x1='310' y1='120' x2='370' y2='16' stroke='#0f172a' stroke-width='2.2'/><line x1='310' y1='120' x2='453' y2='37.5' stroke='#dc2626' stroke-width='2.5' stroke-dasharray='5,3'/><circle cx='310' cy='120' r='3' fill='#0f172a'/><path d='M352,120 A42,42 0 0,0 346.4,99' fill='none' stroke='#f59e0b' stroke-width='2.5'/><path d='M351.6,96 A48,48 0 0,0 334,78.4' fill='none' stroke='#f59e0b' stroke-width='2.5'/><text x='296' y='126' font-size='12' font-weight='800' fill='#0f172a'>O</text><text x='505' y='124' font-size='12' font-weight='800' fill='#0f172a'>x</text><text x='374' y='18' font-size='12' font-weight='800' fill='#0f172a'>y</text><text x='458' y='39' font-size='11.5' font-weight='800' fill='#dc2626'>z (phân giác)</text></svg>";

  function repairSchemaData(schema) {
    if (!schema || !Array.isArray(schema.chapters)) return schema;
    schema.chapters.forEach((ch) => {
      (ch.lessons || []).forEach((l) => {
        (l.stage_1_theory?.summary_cards || []).forEach((c) => {
          if (typeof c.svg_diagram === 'string' && c.svg_diagram.includes('Hai góc kề bù: Tổng = 180°') && c.svg_diagram.includes('Tia phân giác')) {
            c.svg_diagram = FIXED_B8_SVG;
          }
        });
      });
    });
    return schema;
  }

  function loadSchemaData() {
    try {
      const raw = localStorage.getItem(SCHEMA_KEY);
      if (!raw) return getDefaultSchema();
      const parsed = JSON.parse(raw);
      return repairSchemaData({
        app_metadata: { ...getDefaultSchema().app_metadata, ...(parsed.app_metadata || {}) },
        stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
        chapters: Array.isArray(parsed.chapters) ? parsed.chapters : [],
      });
    } catch {
      return getDefaultSchema();
    }
  }

  function saveSchemaData(schemaData) {
    try {
      localStorage.setItem(SCHEMA_KEY, JSON.stringify(schemaData));
    } catch (e) {
      console.error('Không thể lưu schemaData vào localStorage:', e);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      const def = getDefaultState();
      const schemaData = loadSchemaData();
      if (!raw) return { ...def, schemaData };
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        completedLessons: parsed.completedLessons && typeof parsed.completedLessons === 'object' ? parsed.completedLessons : {},
        stageProgress: parsed.stageProgress && typeof parsed.stageProgress === 'object' ? parsed.stageProgress : {},
        unlockedHeroes: Array.isArray(parsed.unlockedHeroes) ? parsed.unlockedHeroes : [],
        settings: { ...def.settings, ...(parsed.settings || {}) },
        customStages: parsed.customStages && typeof parsed.customStages === 'object' ? parsed.customStages : {},
        customHeroes: Array.isArray(parsed.customHeroes) ? parsed.customHeroes : [],
        schemaData: repairSchemaData(parsed.schemaData && Array.isArray(parsed.schemaData.chapters) ? parsed.schemaData : schemaData),
      };
    } catch {
      return getDefaultState();
    }
  }

  function saveState(state) {
    try {
      if (state.schemaData) {
        saveSchemaData(state.schemaData);
      }
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Không thể lưu vào localStorage:', e);
    }
  }

  function getLessonProgress(state, lessonId) {
    if (!state.stageProgress) state.stageProgress = {};
    if (!state.stageProgress[lessonId]) {
      state.stageProgress[lessonId] = {
        unlockedStage: 1,
        warmupSolved: [],
        stage3Result: null,
      };
    }
    return state.stageProgress[lessonId];
  }

  function downloadJson(payload, filename) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Build JSON khớp 100% schema chuẩn: { app_metadata, stickers, chapters }
   */
  function buildStandardSchemaPayload(state) {
    const schema = (state && state.schemaData) || getDefaultSchema();
    const allStickers =
      typeof global.getAllHeroes === 'function'
        ? global.getAllHeroes(state ? state.customHeroes : [], schema.stickers).map((h) => ({
            id: h.id,
            name: h.name,
            power: h.lore || h.power || '',
            rarity: h.rarity,
            unlock_condition: h.unlock_condition || h.title || '',
            svg_color: h.svg_color || h.c1 || '#2563EB',
          }))
        : schema.stickers;

    let chapters = Array.isArray(schema.chapters) && schema.chapters.length > 0 ? schema.chapters : [];
    if (chapters.length === 0 && Array.isArray(global.APP_CURRICULUM) && typeof global.getLessonStages === 'function') {
      chapters = global.APP_CURRICULUM.map((ch, cIdx) => ({
        chapter_id: ch.id,
        chapter_number: cIdx + 1,
        chapter_title: ch.title,
        lessons: ch.lessons.map((l, lIdx) => {
          const st = global.getLessonStages(l, state ? state.customStages : {});
          return {
            lesson_id: l.id,
            lesson_number: lIdx + 1,
            lesson_title: l.title,
            reward_sticker_id: allStickers[lIdx % Math.max(1, allStickers.length)]?.id || 'h01',
            stage_1_theory: {
              summary_cards: (st.points || []).map((p) => ({
                title: p.title,
                content: p.body,
                tip: p.tip || '',
              })),
              worked_examples: (st.examples || []).map((ex, eIdx) => ({
                example_id: `ex_${l.id}_${eIdx + 1}`,
                level: ex.level,
                problem: ex.problem,
                thinking_hint: ex.thinkingHint,
                steps: (ex.steps || []).map((s) => ({ step: s.math, explanation: s.why })),
              })),
            },
            stage_2_warmup: (st.warmup || []).map((w, wIdx) => ({
              q_id: `w_${l.id}_${wIdx + 1}`,
              type: w.type === 'input' ? 'input' : 'multiple_choice',
              question: w.prompt,
              options: w.options || [],
              correct_index: w.correctIndex ?? 0,
              hint: w.hint || '',
              explanation: w.hint || '',
              mistake_diagnosis: w.mistake_diagnosis || {},
            })),
            stage_3_textbook: (st.sgkExercises || []).map((tb, tIdx) => ({
              q_id: `tb_${l.id}_${tIdx + 1}`,
              source: tb.source || 'SGK Toán 7 KNTT',
              type: tb.type === 'input' ? 'input' : 'multiple_choice',
              question: tb.prompt,
              options: tb.options || [],
              correct_index: tb.correctIndex ?? 0,
              step_hints: tb.hints || [],
              explanation: tb.solution || '',
              mistake_diagnosis: tb.optionDiagnoses || {},
            })),
          };
        }),
      }));
    }

    return {
      app_metadata: {
        ...getDefaultSchema().app_metadata,
        ...(schema.app_metadata || {}),
        last_updated: new Date().toISOString().slice(0, 10),
      },
      stickers: allStickers,
      chapters,
    };
  }

  function exportJson(state) {
    const dateStr = new Date().toISOString().slice(0, 10);
    const payload = buildStandardSchemaPayload(state);
    downloadJson(payload, `toan7-quest-schema-${dateStr}.json`);
  }

  function exportContentJson(state) {
    exportJson(state);
  }

  function importJsonString(jsonText, currentState) {
    try {
      const parsed = JSON.parse(String(jsonText || ''));
      const base = currentState ? { ...currentState } : loadState();

      // 1. Khớp 100% schema chuẩn: { app_metadata, stickers, chapters }
      if (parsed.app_metadata && Array.isArray(parsed.chapters)) {
        const prevSchema = base.schemaData || getDefaultSchema();
        const stickerMap = new Map();
        (prevSchema.stickers || []).forEach((s) => stickerMap.set(s.id, s));
        (parsed.stickers || []).forEach((s) => {
          if (s && s.id) stickerMap.set(s.id, s);
        });

        const chapterMap = new Map();
        (prevSchema.chapters || []).forEach((c) => {
          if (c && c.chapter_id) {
            chapterMap.set(c.chapter_id, {
              ...c,
              lessons: Array.isArray(c.lessons) ? [...c.lessons] : [],
            });
          }
        });

        let totalImportedLessons = 0;
        parsed.chapters.forEach((incomingCh) => {
          if (!incomingCh || !incomingCh.chapter_id) return;
          const existingCh = chapterMap.get(incomingCh.chapter_id);
          const incomingLessons = Array.isArray(incomingCh.lessons) ? incomingCh.lessons : [];
          totalImportedLessons += incomingLessons.length;

          if (!existingCh) {
            chapterMap.set(incomingCh.chapter_id, {
              ...incomingCh,
              lessons: [...incomingLessons],
            });
            return;
          }

          // Gộp (merge) lessons theo lesson_id để không xóa mất Bài 1, Bài 2...
          const lessonMap = new Map();
          (existingCh.lessons || []).forEach((l) => {
            if (l && l.lesson_id) lessonMap.set(l.lesson_id, l);
          });
          incomingLessons.forEach((l) => {
            if (l && l.lesson_id) lessonMap.set(l.lesson_id, l);
          });

          const mergedLessons = Array.from(lessonMap.values()).sort(
            (a, b) => (a.lesson_number || 0) - (b.lesson_number || 0)
          );

          chapterMap.set(incomingCh.chapter_id, {
            ...existingCh,
            ...incomingCh,
            lessons: mergedLessons,
          });
        });

        const mergedChapters = Array.from(chapterMap.values()).sort(
          (a, b) => (a.chapter_number || 0) - (b.chapter_number || 0)
        );

        base.schemaData = {
          app_metadata: { ...getDefaultSchema().app_metadata, ...parsed.app_metadata },
          stickers: Array.from(stickerMap.values()),
          chapters: mergedChapters,
        };

        saveState(base);
        return {
          ok: true,
          state: base,
          message: `Đã gộp thành công ${totalImportedLessons} bài học và ${(parsed.stickers || []).length} sticker vào kho dữ liệu (giữ nguyên các bài đã có)!`,
        };
      }

      // 2. Fallback: hỗ trợ bản sao lưu cũ
      const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (typeof data.xp !== 'number' || typeof data.completedLessons !== 'object' || !Array.isArray(data.unlockedHeroes)) {
        return { ok: false, message: 'File JSON không đúng schema { app_metadata, stickers, chapters }.' };
      }
      const def = getDefaultState();
      const nextState = {
        ...def,
        ...data,
        schemaData: data.schemaData || base.schemaData || getDefaultSchema(),
      };
      saveState(nextState);
      return { ok: true, state: nextState, message: 'Khôi phục dữ liệu thành công!' };
    } catch {
      return { ok: false, message: 'Không thể đọc file JSON. Vui lòng kiểm tra lại cú pháp.' };
    }
  }

  function importJsonFile(file, currentState) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(importJsonString(reader.result, currentState));
      reader.onerror = () => resolve({ ok: false, message: 'Lỗi khi đọc file.' });
      reader.readAsText(file);
    });
  }

  global.APP_STORAGE = {
    PROGRESS_KEY,
    SCHEMA_KEY,
    loadState,
    saveState,
    getDefaultState,
    getDefaultSchema,
    getLessonProgress,
    buildStandardSchemaPayload,
    exportJson,
    exportContentJson,
    importJsonString,
    importJsonFile,
  };
})(window);
