/**
 * Góc Phụ Huynh / Admin — Quản lý Bài học, Ngân hàng Câu hỏi, Kho Sticker & Sao lưu JSON
 */
(function (global) {
  let adminTab = 'questions'; // 'theory' | 'questions' | 'heroes' | 'sync'
  let selectedChapterId = 'ch1';
  let selectedLessonId = 'b1';
  let questionStage = 3; // 2 | 3
  let lastFocusedInputId = 'adm-q-prompt';

  const MATH_SNIPPETS = [
    { label: 'Phân số', code: '$\\dfrac{a}{b}$' },
    { label: 'Số mũ', code: '$x^{2}$' },
    { label: 'Căn √', code: '$\\sqrt{a}$' },
    { label: 'Nhân ×', code: '$\\times$' },
    { label: 'Chia :', code: '$:$' },
    { label: 'Góc ∠', code: '$\\widehat{ABC}$' },
    { label: 'Tam giác △', code: '$\\triangle ABC$' },
    { label: 'Song song ∥', code: '$\\parallel$' },
    { label: 'Vuông góc ⊥', code: '$\\perp$' },
  ];

  function insertAtCursor(el, text) {
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, start) + text + el.value.slice(end);
    el.focus();
    const pos = start + text.length;
    el.setSelectionRange(pos, pos);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function renderMathToolbar() {
    return `
      <div class="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100/90 p-2 border border-slate-200/80">
        <span class="text-[11px] font-extrabold text-slate-500 px-1">Chèn nhanh Toán:</span>
        ${MATH_SNIPPETS.map(
          (s) => `<button type="button" data-math-insert="${s.code.replace(/"/g, '&quot;')}" class="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-indigo-700 hover:bg-indigo-50 transition-colors">${s.label}</button>`
        ).join('')}
      </div>
    `;
  }

  function renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin }) {
    const main = document.getElementById('main-view');
    const chapter = curriculum.find((c) => c.id === selectedChapterId) || curriculum[0];
    if (!chapter.lessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = chapter.lessons[0].id;
    }
    const lesson = chapter.lessons.find((l) => l.id === selectedLessonId) || chapter.lessons[0];
    const customLesson = (state.customStages && state.customStages[lesson.id]) || {};
    const stages = global.getLessonStages(lesson, state.customStages);

    const tabs = [
      { id: 'questions', icon: '❓', label: 'Ngân hàng Câu hỏi' },
      { id: 'theory', icon: '📖', label: 'Lý thuyết & Ví dụ' },
      { id: 'heroes', icon: '🛡️', label: 'Kho Sticker & Thưởng' },
      { id: 'sync', icon: '💾', label: 'Sao lưu & Nhập JSON' },
    ];

    main.innerHTML = `
      <section class="glass-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-2xl">🔐</span>
            <div>
              <h1 class="font-display text-xl sm:text-2xl font-black text-slate-900">Góc Phụ Huynh / Quản Trị Nội Dung</h1>
              <p class="text-xs text-slate-500">Thêm bài giảng, câu hỏi (hỗ trợ KaTeX), tạo Sticker mới và đồng bộ JSON.</p>
            </div>
          </div>
          <button type="button" id="admin-exit-btn" class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 shadow-sm hover:bg-slate-50">
            ← Thoát về Trang chủ
          </button>
        </div>

        <!-- Tabs -->
        <div class="flex flex-wrap gap-2">
          ${tabs
            .map(
              (t) => `
            <button type="button" data-admin-tab="${t.id}" class="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-all ${
                adminTab === t.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/70'
              }">
              <span>${t.icon}</span><span>${t.label}</span>
            </button>
          `
            )
            .join('')}
        </div>

        ${
          adminTab === 'questions' || adminTab === 'theory'
            ? `
          <div class="grid gap-3 sm:grid-cols-2 rounded-2xl bg-indigo-50/70 border border-indigo-200/70 p-4">
            <div>
              <label class="block text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 mb-1">1. Chọn Chương</label>
              <select id="adm-chapter-select" class="w-full rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs sm:text-sm font-bold text-slate-800">
                ${curriculum.map((c) => `<option value="${c.id}" ${c.id === chapter.id ? 'selected' : ''}>Tập ${c.volume} — ${c.title}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 mb-1">2. Chọn Bài học</label>
              <select id="adm-lesson-select" class="w-full rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs sm:text-sm font-bold text-slate-800">
                ${chapter.lessons.map((l) => `<option value="${l.id}" ${l.id === lesson.id ? 'selected' : ''}>${l.title}</option>`).join('')}
              </select>
            </div>
          </div>
        `
            : ''
        }

        <div id="admin-tab-body">
          ${
            adminTab === 'questions'
              ? renderQuestionsTab(lesson, stages, customLesson)
              : adminTab === 'theory'
              ? renderTheoryTab(lesson, stages, customLesson)
              : adminTab === 'heroes'
              ? renderHeroesTab(state, allHeroes)
              : renderSyncTab(state)
          }
        </div>
      </section>
    `;

    renderMath(main);
    bindAdminEvents({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin, lesson });
  }

  function renderQuestionsTab(lesson, stages, customLesson) {
    const list = questionStage === 2 ? stages.warmup : stages.sgkExercises;
    return `
      <div class="space-y-6">
        <div class="flex items-center gap-2">
          <button type="button" data-q-stage="2" class="rounded-xl px-3.5 py-2 text-xs font-extrabold ${questionStage === 2 ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'}">Chặng 2: Khởi động (${stages.warmup.length} câu)</button>
          <button type="button" data-q-stage="3" class="rounded-xl px-3.5 py-2 text-xs font-extrabold ${questionStage === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}">Chặng 3: Bài tập SGK (${stages.sgkExercises.length} câu)</button>
        </div>

        <!-- Form thêm câu hỏi mới -->
        <form id="adm-add-question-form" class="rounded-2xl border border-slate-200 bg-white/90 p-4 sm:p-5 space-y-4 shadow-sm">
          <h3 class="font-display text-base font-black text-slate-900">➕ Thêm câu hỏi mới vào Chặng ${questionStage} (${lesson.title})</h3>
          ${renderMathToolbar()}

          <div class="grid gap-4 lg:grid-cols-2">
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Đề bài (hỗ trợ LaTeX $...$):</label>
                <textarea id="adm-q-prompt" rows="3" required placeholder="Ví dụ: Tính $\\dfrac{1}{2} + \\dfrac{1}{3}$" class="adm-math-field w-full rounded-xl border border-slate-300 p-3 text-sm font-medium focus:border-indigo-500 focus:outline-none"></textarea>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <input id="adm-q-opt0" type="text" required placeholder="Đáp án A" class="adm-math-field rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium" />
                <input id="adm-q-opt1" type="text" required placeholder="Đáp án B" class="adm-math-field rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium" />
                <input id="adm-q-opt2" type="text" required placeholder="Đáp án C" class="adm-math-field rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium" />
                <input id="adm-q-opt3" type="text" required placeholder="Đáp án D" class="adm-math-field rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium" />
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Đáp án đúng:</label>
                  <select id="adm-q-correct" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-bold">
                    <option value="0">Đáp án A</option>
                    <option value="1">Đáp án B</option>
                    <option value="2">Đáp án C</option>
                    <option value="3">Đáp án D</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Nguồn / Gợi ý nhanh:</label>
                  <input id="adm-q-hint" type="text" placeholder="Gợi ý bước 1..." class="adm-math-field w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Lời giải chi tiết:</label>
                <textarea id="adm-q-solution" rows="2" placeholder="Giải thích từng bước..." class="adm-math-field w-full rounded-xl border border-slate-300 p-2.5 text-xs sm:text-sm"></textarea>
              </div>
              <div class="grid sm:grid-cols-2 gap-2.5">
                <input id="adm-q-gap" type="text" placeholder="Chẩn đoán lỗi sai (Bác sĩ bắt bệnh)..." class="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-3 py-2 text-xs" />
                <input id="adm-q-remedy" type="text" placeholder="Cách khắc phục / Mẹo nhớ..." class="w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-3 py-2 text-xs" />
              </div>
            </div>

            <!-- Live KaTeX Preview -->
            <div class="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 flex flex-col justify-between">
              <div class="space-y-3">
                <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-700">👁️ Xem trước công thức trực tiếp</div>
                <div id="adm-q-preview" class="rounded-xl bg-white p-3.5 text-sm text-slate-800 border border-indigo-100 min-h-[120px]">
                  <span class="text-slate-400 italic">Nhập đề bài bên trái để xem hiển thị KaTeX...</span>
                </div>
              </div>
              <button type="submit" class="mt-4 w-full rounded-2xl bg-indigo-600 py-3 text-sm font-extrabold text-white shadow-md hover:bg-indigo-700 transition-colors">
                💾 Lưu câu hỏi vào Chặng ${questionStage}
              </button>
            </div>
          </div>
        </form>

        <!-- Danh sách câu hỏi hiện có -->
        <div class="space-y-2.5">
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Danh sách câu hỏi hiện có (${list.length})</h4>
          ${list
            .map(
              (q, i) => `
            <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 p-3 text-xs sm:text-sm">
              <div class="min-w-0">
                <span class="mr-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-600">#${i + 1}</span>
                ${q._isCustom ? `<span class="mr-1.5 rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-extrabold text-indigo-700">Tùy chỉnh</span>` : ''}
                <span class="font-semibold text-slate-800">${q.prompt}</span>
              </div>
              ${
                q._isCustom
                  ? `<button type="button" data-del-q="${questionStage}:${q._customIdx}" class="shrink-0 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100">Xóa</button>`
                  : `<span class="shrink-0 text-[11px] font-bold text-slate-400">Mặc định</span>`
              }
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderTheoryTab(lesson, stages) {
    return `
      <div class="space-y-6">
        <form id="adm-add-theory-form" class="rounded-2xl border border-slate-200 bg-white/90 p-4 sm:p-5 space-y-3 shadow-sm">
          <h3 class="font-display text-base font-black text-slate-900">➕ Thêm mục Lý thuyết "Bình dân học vụ" cho ${lesson.title}</h3>
          ${renderMathToolbar()}
          <input id="adm-t-title" type="text" required placeholder="Tiêu đề mục (ví dụ: Mẹo nhớ nhanh quy tắc dấu)" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold" />
          <textarea id="adm-t-body" rows="3" required placeholder="Nội dung giải thích dễ hiểu (hỗ trợ LaTeX $...$)..." class="adm-math-field w-full rounded-xl border border-slate-300 p-3 text-sm"></textarea>
          <input id="adm-t-tip" type="text" placeholder="Mẹo nhớ nhanh (không bắt buộc)..." class="adm-math-field w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
          <button type="submit" class="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-indigo-700">💾 Thêm Lý thuyết</button>
        </form>

        <form id="adm-add-example-form" class="rounded-2xl border border-slate-200 bg-white/90 p-4 sm:p-5 space-y-3 shadow-sm">
          <h3 class="font-display text-base font-black text-slate-900">➕ Thêm Ví dụ mẫu từng bước</h3>
          <div class="grid sm:grid-cols-3 gap-2.5">
            <select id="adm-ex-level" class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-bold">
              <option value="Siêu dễ">Mức độ: Siêu dễ</option>
              <option value="Dễ">Mức độ: Dễ</option>
              <option value="Trung bình">Mức độ: Trung bình</option>
            </select>
            <input id="adm-ex-problem" type="text" required placeholder="Đề bài ví dụ (có thể dùng $...$)..." class="adm-math-field sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <input id="adm-ex-hint" type="text" required placeholder="Gợi ý tư duy..." class="adm-math-field w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input id="adm-ex-math" type="text" required placeholder="Bước giải toán học (VD: $= \\frac{2}{4} = \\frac{1}{2}$)" class="adm-math-field rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
            <input id="adm-ex-why" type="text" required placeholder="Giải thích tại sao làm vậy..." class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
          </div>
          <button type="submit" class="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-emerald-700">💾 Thêm Ví dụ mẫu</button>
        </form>

        <div class="space-y-2">
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Lý thuyết &amp; Ví dụ đang có (${stages.points.length} mục, ${stages.examples.length} ví dụ)</h4>
          ${stages.points
            .map(
              (p) => `
            <div class="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 p-3 text-xs sm:text-sm">
              <span class="font-bold text-slate-800">${p.title} ${p._isCustom ? '<span class="ml-1 rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] text-indigo-700">Tùy chỉnh</span>' : ''}</span>
              ${p._isCustom ? `<button type="button" data-del-point="${p._customIdx}" class="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600">Xóa</button>` : '<span class="text-[11px] text-slate-400">Mặc định</span>'}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderHeroesTab(state, allHeroes) {
    const s = state.settings || { passThresholdPct: 80, unlockMode: 'random', xpFirstPass: 60 };
    return `
      <div class="grid gap-6 lg:grid-cols-2">
        <!-- Cấu hình điều kiện thưởng -->
        <form id="adm-settings-form" class="rounded-2xl border border-slate-200 bg-white/90 p-5 space-y-4 shadow-sm">
          <h3 class="font-display text-base font-black text-slate-900">⚙️ Điều kiện nhận Sticker &amp; Bảo mật</h3>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Điểm tối thiểu Chặng 3 để mở khóa Sticker (%):</label>
            <select id="adm-set-threshold" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold">
              ${[60, 70, 80, 90, 100].map((v) => `<option value="${v}" ${s.passThresholdPct === v ? 'selected' : ''}>${v}%</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Thứ tự mở khóa Sticker:</label>
            <select id="adm-set-unlock" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold">
              <option value="random" ${s.unlockMode === 'random' ? 'selected' : ''}>Ngẫu nhiên (Hồi hộp)</option>
              <option value="sequential" ${s.unlockMode === 'sequential' ? 'selected' : ''}>Theo thứ tự từ h01 đến hết</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Mã PIN Góc Phụ Huynh:</label>
            <input id="adm-set-pin" type="text" value="${state.adminPin || '1234'}" maxlength="10" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold" />
          </div>
          <button type="submit" class="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-extrabold text-white hover:bg-indigo-700">💾 Lưu cấu hình</button>
        </form>

        <!-- Thêm Sticker Siêu Anh Hùng mới -->
        <form id="adm-add-hero-form" class="rounded-2xl border border-slate-200 bg-white/90 p-5 space-y-3 shadow-sm">
          <h3 class="font-display text-base font-black text-slate-900">🦸 Tạo thêm Sticker Siêu Anh Hùng mới (Hiện có: ${allHeroes.length})</h3>
          <div class="grid grid-cols-2 gap-2.5">
            <input id="adm-h-name" type="text" required placeholder="Tên Siêu anh hùng..." class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm font-bold" />
            <input id="adm-h-title" type="text" required placeholder="Danh hiệu..." class="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
          </div>
          <div class="grid grid-cols-3 gap-2">
            <select id="adm-h-rarity" class="rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold">
              <option value="Thường">Thường</option>
              <option value="Hiếm">Hiếm</option>
              <option value="Sử thi">Sử thi</option>
              <option value="Huyền thoại">Huyền thoại</option>
            </select>
            <select id="adm-h-shape" class="rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold">
              <option value="shield">Khiên</option>
              <option value="hexagon">Lục giác</option>
              <option value="starburst">Ngôi sao</option>
              <option value="circle">Tròn</option>
              <option value="diamond">Kim cương</option>
            </select>
            <select id="adm-h-emblem" class="rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold">
              <option value="star">Ngôi sao</option>
              <option value="bolt">Tia chớp</option>
              <option value="crown">Vương miện</option>
              <option value="rocket">Tên lửa</option>
              <option value="fraction">Phân số</option>
              <option value="sqrt">Căn bậc 2</option>
            </select>
          </div>
          <div class="flex items-center gap-3 text-xs font-bold text-slate-600">
            <label class="flex items-center gap-1.5">Màu 1 <input id="adm-h-c1" type="color" value="#6366f1" class="h-7 w-10 rounded" /></label>
            <label class="flex items-center gap-1.5">Màu 2 <input id="adm-h-c2" type="color" value="#ec4899" class="h-7 w-10 rounded" /></label>
          </div>
          <textarea id="adm-h-lore" rows="2" required placeholder="Câu chuyện sức mạnh của Siêu anh hùng..." class="w-full rounded-xl border border-slate-300 p-2.5 text-xs sm:text-sm"></textarea>
          <button type="submit" class="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-extrabold text-white hover:bg-emerald-700">✨ Thêm vào Kho Sticker</button>
        </form>
      </div>
    `;
  }

  function renderSyncTab() {
    return `
      <div class="space-y-5">
        <div class="grid gap-4 sm:grid-cols-3">
          <button type="button" id="adm-export-full" class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-indigo-600 p-5 text-white shadow-md hover:bg-indigo-700 transition-colors">
            <span class="text-2xl">📦</span>
            <span class="text-sm font-extrabold">Xuất dữ liệu (Full JSON)</span>
            <span class="text-[11px] opacity-85 text-center">Gồm cả tiến độ học tập của bé + nội dung tùy chỉnh</span>
          </button>

          <button type="button" id="adm-export-content" class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-emerald-600 p-5 text-white shadow-md hover:bg-emerald-700 transition-colors">
            <span class="text-2xl">📚</span>
            <span class="text-sm font-extrabold">Xuất gói Nội dung JSON</span>
            <span class="text-[11px] opacity-85 text-center">Chỉ xuất câu hỏi, bài giảng &amp; Sticker để chia sẻ</span>
          </button>

          <label class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/70 p-5 text-indigo-800 hover:bg-indigo-100/80 transition-colors">
            <span class="text-2xl">📥</span>
            <span class="text-sm font-extrabold">Nhập dữ liệu (Import JSON)</span>
            <span class="text-[11px] text-center">Nạp bản sao lưu hoặc gói câu hỏi AI sinh thêm</span>
            <input id="adm-import-json" type="file" accept=".json,application/json" class="hidden" />
          </label>
        </div>

        <div id="adm-sync-status" class="hidden rounded-xl px-4 py-3 text-xs font-bold"></div>

        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <div class="text-xs font-extrabold text-slate-700">💡 Schema JSON chuẩn (100% tương thích Import/Export):</div>
          <pre class="overflow-x-auto rounded-xl bg-slate-900 p-3 text-[11px] text-emerald-300">{
  "app_metadata": { "title": "Toán 7 Quest", "version": "1.0.0", "curriculum": "Toán 7 - Kết nối tri thức với cuộc sống", "last_updated": "2026-11-23" },
  "stickers": [{ "id": "hero_01", "name": "Captain Rational", "power": "...", "rarity": "Common", "unlock_condition": "...", "svg_color": "#2563EB" }],
  "chapters": [{ "chapter_id": "chap_1", "chapter_number": 1, "chapter_title": "Chương I: Số hữu tỉ", "lessons": [ ... ] }]
}</pre>
        </div>
      </div>
    `;
  }

  function bindAdminEvents({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin, lesson }) {
    document.getElementById('admin-exit-btn')?.addEventListener('click', onExitAdmin);

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminTab = btn.getAttribute('data-admin-tab');
        renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
      });
    });

    document.getElementById('adm-chapter-select')?.addEventListener('change', (e) => {
      selectedChapterId = e.target.value;
      const ch = curriculum.find((c) => c.id === selectedChapterId);
      if (ch && ch.lessons[0]) selectedLessonId = ch.lessons[0].id;
      renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
    });

    document.getElementById('adm-lesson-select')?.addEventListener('change', (e) => {
      selectedLessonId = e.target.value;
      renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
    });

    document.querySelectorAll('[data-q-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        questionStage = Number(btn.getAttribute('data-q-stage'));
        renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
      });
    });

    // Track focused field & live KaTeX preview
    document.querySelectorAll('.adm-math-field').forEach((el) => {
      el.addEventListener('focus', () => {
        lastFocusedInputId = el.id;
      });
      el.addEventListener('input', () => {
        const preview = document.getElementById('adm-q-preview');
        const promptEl = document.getElementById('adm-q-prompt');
        if (preview && promptEl) {
          const opts = ['adm-q-opt0', 'adm-q-opt1', 'adm-q-opt2', 'adm-q-opt3']
            .map((id, i) => {
              const v = document.getElementById(id)?.value || '';
              return v ? `<div><strong>${String.fromCharCode(65 + i)}.</strong> ${v}</div>` : '';
            })
            .join('');
          preview.innerHTML = `
            <div class="font-bold mb-2">${promptEl.value || '<span class="text-slate-400 italic">Chưa có đề bài...</span>'}</div>
            <div class="grid grid-cols-2 gap-1.5 text-xs">${opts}</div>
          `;
          renderMath(preview);
        }
      });
    });

    document.querySelectorAll('[data-math-insert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(lastFocusedInputId) || document.getElementById('adm-q-prompt') || document.getElementById('adm-t-body');
        insertAtCursor(target, btn.getAttribute('data-math-insert'));
      });
    });

    const ensureCustom = (lid) => {
      if (!state.customStages) state.customStages = {};
      if (!state.customStages[lid]) state.customStages[lid] = { points: [], examples: [], warmup: [], sgkExercises: [] };
      return state.customStages[lid];
    };

    document.getElementById('adm-add-question-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = ensureCustom(lesson.id);
      const prompt = document.getElementById('adm-q-prompt').value.trim();
      const options = [0, 1, 2, 3].map((i) => document.getElementById(`adm-q-opt${i}`).value.trim());
      const correctIndex = Number(document.getElementById('adm-q-correct').value);
      const hint = document.getElementById('adm-q-hint').value.trim() || 'Đọc kỹ lại lý thuyết Chặng 1 nhé!';
      const solution = document.getElementById('adm-q-solution').value.trim();
      const gap = document.getElementById('adm-q-gap').value.trim() || `Con cần ôn lại kiến thức phần "${lesson.title}".`;
      const remedy = document.getElementById('adm-q-remedy').value.trim() || 'Xem lại lời giải chi tiết và thử làm lại.';

      if (questionStage === 2) {
        c.warmup.push({ type: 'mcq', prompt, options, correctIndex, hint });
      } else {
        c.sgkExercises.push({
          source: 'Câu hỏi Phụ huynh / Admin',
          type: 'mcq',
          prompt,
          options,
          correctIndex,
          hints: [hint],
          solution,
          diagnosis: { gap, remedy },
        });
      }
      onSaveState(state);
      alert('Đã thêm câu hỏi thành công!');
      renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
    });

    document.querySelectorAll('[data-del-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [st, idx] = btn.getAttribute('data-del-q').split(':').map(Number);
        const c = ensureCustom(lesson.id);
        if (st === 2) c.warmup.splice(idx, 1);
        else c.sgkExercises.splice(idx, 1);
        onSaveState(state);
        renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
      });
    });

    document.getElementById('adm-add-theory-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = ensureCustom(lesson.id);
      c.points.push({
        title: document.getElementById('adm-t-title').value.trim(),
        body: document.getElementById('adm-t-body').value.trim(),
        tip: document.getElementById('adm-t-tip').value.trim(),
      });
      onSaveState(state);
      alert('Đã thêm mục Lý thuyết mới!');
      renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
    });

    document.getElementById('adm-add-example-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = ensureCustom(lesson.id);
      c.examples.push({
        level: document.getElementById('adm-ex-level').value,
        problem: document.getElementById('adm-ex-problem').value.trim(),
        thinkingHint: document.getElementById('adm-ex-hint').value.trim(),
        steps: [
          {
            math: document.getElementById('adm-ex-math').value.trim(),
            why: document.getElementById('adm-ex-why').value.trim(),
          },
        ],
      });
      onSaveState(state);
      alert('Đã thêm Ví dụ mẫu mới!');
      renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
    });

    document.querySelectorAll('[data-del-point]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-del-point'));
        ensureCustom(lesson.id).points.splice(idx, 1);
        onSaveState(state);
        renderAdminDashboard({ state, curriculum, allHeroes, renderMath, onSaveState, onExitAdmin });
      });
    });

    document.getElementById('adm-settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings = {
        ...state.settings,
        passThresholdPct: Number(document.getElementById('adm-set-threshold').value),
        unlockMode: document.getElementById('adm-set-unlock').value,
      };
      const newPin = document.getElementById('adm-set-pin').value.trim();
      if (newPin.length >= 4) state.adminPin = newPin;
      onSaveState(state);
      alert('Đã lưu cấu hình thưởng & mã PIN!');
    });

    document.getElementById('adm-add-hero-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!Array.isArray(state.customHeroes)) state.customHeroes = [];
      state.customHeroes.push({
        id: `hc_${Date.now()}`,
        name: document.getElementById('adm-h-name').value.trim(),
        title: document.getElementById('adm-h-title').value.trim(),
        rarity: document.getElementById('adm-h-rarity').value,
        shape: document.getElementById('adm-h-shape').value,
        emblem: document.getElementById('adm-h-emblem').value,
        c1: document.getElementById('adm-h-c1').value,
        c2: document.getElementById('adm-h-c2').value,
        accent: '#fde047',
        stats: { wisdom: 92, speed: 90, accuracy: 95 },
        lore: document.getElementById('adm-h-lore').value.trim(),
      });
      onSaveState(state);
      alert('Đã thêm Siêu Anh Hùng mới vào Kho Sticker!');
      renderAdminDashboard({ state, curriculum, allHeroes: global.getAllHeroes(state.customHeroes), renderMath, onSaveState, onExitAdmin });
    });

    document.getElementById('adm-export-full')?.addEventListener('click', () => global.APP_STORAGE.exportJson(state));
    document.getElementById('adm-export-content')?.addEventListener('click', () => global.APP_STORAGE.exportContentJson(state));
    document.getElementById('adm-import-json')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = await global.APP_STORAGE.importJsonFile(file, state);
      const statusEl = document.getElementById('adm-sync-status');
      if (statusEl) {
        statusEl.textContent = res.message;
        statusEl.className = `rounded-xl px-4 py-3 text-xs font-bold ${res.ok ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`;
      }
      if (res.ok) {
        Object.assign(state, res.state);
        onSaveState(state);
      }
      e.target.value = '';
    });
  }

  global.APP_ADMIN = { renderAdminDashboard };
})(window);

