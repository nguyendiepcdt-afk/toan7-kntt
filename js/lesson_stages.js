/**
 * Dữ liệu 4 Chặng học tập chuyên sâu cho học sinh mất gốc (Toán 7 KNTT)
 * Chặng 1: Lý thuyết "Bình dân học vụ" & 3+ Ví dụ mẫu từng bước
 * Chặng 2: Luyện tập Khởi động (5-7 câu cơ bản, sai báo ngay + gợi ý làm lại)
 * Chặng 3: Chinh phục Bài tập SGK (Điền số / Trắc nghiệm + Xem gợi ý từng bước)
 * Chặng 4: Bảng Tổng Kết & Bác Sĩ Bắt Bệnh (Chẩn đoán lỗ hổng + Mẹo ghi nhớ)
 */
(function (global) {
  const STAGE_OVERRIDES = {
    b1: {
      points: [
        {
          title: '1. Số hữu tỉ là gì cho dễ hiểu?',
          body: 'Nói đơn giản: Bất kỳ số nào con <strong>viết được thành phân số $\\dfrac{a}{b}$</strong> (với $a, b$ là số nguyên và mẫu $b \\neq 0$) thì đều gọi là <strong>số hữu tỉ</strong>. Kí hiệu tập hợp là $\\mathbb{Q}$.',
          tip: 'Mẹo nhớ: Số nguyên ($-3 = \\frac{-3}{1}$), số thập phân ($0{,}5 = \\frac{1}{2}$), hỗn số ($1\\frac{1}{2} = \\frac{3}{2}$) đều biến hình được thành phân số nên đều là số hữu tỉ!',
        },
        {
          title: '2. Biểu diễn số hữu tỉ trên trục số (Nhìn hình là hiểu ngay!)',
          body: `
            <p class="mb-3">Muốn biểu diễn phân số $\\dfrac{a}{b}$ (với mẫu dương $b > 0$) trên trục số:</p>
            <ul class="list-disc pl-5 space-y-1 mb-3">
              <li><strong>Bước 1:</strong> Chia mỗi đoạn đơn vị (từ $0$ đến $1$, hoặc $0$ đến $-1$) thành <strong>$b$ phần bằng nhau</strong>.</li>
              <li><strong>Bước 2:</strong> Nếu tử $a > 0$ thì đếm sang <strong>PHẢI</strong> $a$ phần; nếu $a < 0$ thì đếm sang <strong>TRÁI</strong> $|a|$ phần tính từ $0$.</li>
            </ul>
            <div class="rounded-2xl bg-white border border-sky-200 p-3 shadow-sm overflow-x-auto">
              <div class="text-xs font-extrabold text-sky-800 mb-1 text-center">Minh họa: Biểu diễn $-\\dfrac{3}{2};\\; -\\dfrac{1}{2};\\; \\dfrac{1}{2};\\; \\dfrac{3}{2}$ (chia mỗi đơn vị thành $2$ phần bằng nhau)</div>
              <svg viewBox="0 0 640 120" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
                <!-- Trục chính -->
                <line x1="30" y1="62" x2="605" y2="62" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                <polygon points="605,56 618,62 605,68" fill="#334155"/>
                <!-- Các vạch đơn vị chính (-2, -1, 0, 1, 2) -->
                <line x1="80" y1="50" x2="80" y2="74" stroke="#0f172a" stroke-width="2.5"/>
                <text x="80" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">-2</text>

                <line x1="200" y1="50" x2="200" y2="74" stroke="#0f172a" stroke-width="2.5"/>
                <text x="200" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">-1</text>

                <line x1="320" y1="48" x2="320" y2="76" stroke="#4f46e5" stroke-width="3"/>
                <text x="320" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#4f46e5">0</text>

                <line x1="440" y1="50" x2="440" y2="74" stroke="#0f172a" stroke-width="2.5"/>
                <text x="440" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">1</text>

                <line x1="560" y1="50" x2="560" y2="74" stroke="#0f172a" stroke-width="2.5"/>
                <text x="560" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">2</text>

                <!-- Các điểm hữu tỉ (-3/2, -1/2, 1/2, 3/2) -->
                <line x1="140" y1="54" x2="140" y2="70" stroke="#e11d48" stroke-width="2"/>
                <circle cx="140" cy="62" r="5.5" fill="#e11d48"/>
                <text x="140" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">-3/2</text>

                <line x1="260" y1="54" x2="260" y2="70" stroke="#f59e0b" stroke-width="2"/>
                <circle cx="260" cy="62" r="5.5" fill="#f59e0b"/>
                <text x="260" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">-1/2</text>

                <line x1="380" y1="54" x2="380" y2="70" stroke="#10b981" stroke-width="2"/>
                <circle cx="380" cy="62" r="5.5" fill="#10b981"/>
                <text x="380" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">1/2</text>

                <line x1="500" y1="54" x2="500" y2="70" stroke="#2563eb" stroke-width="2"/>
                <circle cx="500" cy="62" r="5.5" fill="#2563eb"/>
                <text x="500" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">3/2</text>
              </svg>
            </div>
          `,
          tip: 'Trên trục số nằm ngang: Số đứng bên TRÁI luôn nhỏ hơn số đứng bên PHẢI (ví dụ $-\\dfrac{3}{2} < -\\dfrac{1}{2} < 0 < \\dfrac{1}{2}$).',
        },
        {
          title: '3. Bí kíp Quy đồng mẫu số chuẩn không cần chỉnh (Chống mất gốc!)',
          body: 'Muốn so sánh hay tính toán phân số, mẫu phải <strong>DƯƠNG</strong> và <strong>GIỐNG NHAU</strong>:<br>• <strong>Bước 1:</strong> Nếu thấy dấu âm nằm dưới mẫu (ví dụ $\\dfrac{2}{-5}$), hãy đá dấu $-$ lên tử thành $\\dfrac{-2}{5}$.<br>• <strong>Bước 2:</strong> Tìm Mẫu số chung (BCNN của các mẫu).<br>• <strong>Bước 3:</strong> Mẫu nhân thêm bao nhiêu thì <strong>tử cũng phải nhân bấy nhiêu</strong> (cấm quên nhân tử!).',
          tip: 'Cẩn thận bẫy dấu: $\\dfrac{-2}{-3} = \\dfrac{2}{3} > 0$ là số hữu tỉ DƯƠNG nhé, vì âm chia âm ra dương!',
        },
      ],
      examples: [
        {
          level: 'Siêu dễ',
          problem: 'Hãy giải thích vì sao các số $-4$; $0{,}25$; $1\\dfrac{2}{3}$ đều là số hữu tỉ?',
          thinkingHint: 'Muốn chứng minh một số là số hữu tỉ, con chỉ cần biến hình nó thành một phân số $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$.',
          steps: [
            { math: '$-4 = \\dfrac{-4}{1}$', why: 'Mọi số nguyên đều viết được dưới dạng phân số có mẫu là $1$.' },
            { math: '$0{,}25 = \\dfrac{25}{100} = \\dfrac{1}{4}$', why: 'Số thập phân có $2$ chữ số sau dấu phẩy nên chia cho $100$, rồi rút gọn cả tử và mẫu cho $25$.' },
            { math: '$1\\dfrac{2}{3} = \\dfrac{1 \\cdot 3 + 2}{3} = \\dfrac{5}{3}$', why: 'Đổi hỗn số: lấy phần nguyên ($1$) nhân mẫu ($3$) cộng tử ($2$), giữ nguyên mẫu.' },
          ],
        },
        {
          level: 'Dễ',
          problem: 'Tìm số đối của các số hữu tỉ sau: $\\dfrac{3}{5}$; $-\\dfrac{7}{9}$; $\\dfrac{-2}{-3}$; $0{,}8$.',
          thinkingHint: 'Số đối giống như "hình ảnh qua gương" đối xứng qua điểm $0$: đang dương đổi thành âm, đang âm đổi thành dương.',
          steps: [
            { math: 'Số đối của $\\dfrac{3}{5}$ là $-\\dfrac{3}{5}$', why: 'Đổi dấu $+$ thành $-$ vì $\\dfrac{3}{5} + \\left(-\\dfrac{3}{5}\\right) = 0$.' },
            { math: 'Số đối của $-\\dfrac{7}{9}$ là $\\dfrac{7}{9}$', why: 'Bỏ dấu $-$ đi để thành số dương.' },
            { math: '$\\dfrac{-2}{-3} = \\dfrac{2}{3} \\implies$ số đối là $-\\dfrac{2}{3}$', why: 'Rút gọn dấu trước (âm chia âm ra dương), rồi mới lấy số đối.' },
            { math: 'Số đối của $0{,}8$ là $-0{,}8$', why: 'Thêm dấu $-$ trước số thập phân dương.' },
          ],
        },
        {
          level: 'Trung bình',
          problem: 'So sánh hai số hữu tỉ: $-0{,}6$ và $\\dfrac{2}{-3}$.',
          thinkingHint: 'Một bên là số thập phân, một bên mẫu bị âm! Hãy đưa cả hai về phân số có mẫu dương, rồi quy đồng mẫu chung.',
          steps: [
            { math: '$-0{,}6 = -\\dfrac{6}{10} = -\\dfrac{3}{5}; \\quad \\dfrac{2}{-3} = \\dfrac{-2}{3}$', why: 'Đổi số thập phân về phân số tối giản và đẩy dấu $-$ từ mẫu lên tử.' },
            { math: '$\\dfrac{-3}{5} = \\dfrac{-3 \\cdot 3}{5 \\cdot 3} = \\dfrac{-9}{15}; \\quad \\dfrac{-2}{3} = \\dfrac{-2 \\cdot 5}{3 \\cdot 5} = \\dfrac{-10}{15}$', why: 'Quy đồng mẫu chung là $15$: nhân cả tử và mẫu đầy đủ.' },
            { math: 'Vì $-9 > -10$ nên $\\dfrac{-9}{15} > \\dfrac{-10}{15} \\implies -0{,}6 > \\dfrac{2}{-3}$', why: 'Cùng mẫu dương $15$, so sánh tử số: nợ $9$ ít nợ hơn nợ $10$.' },
          ],
        },
      ],
      warmup: [
        { type: 'mcq', prompt: 'Tập hợp các số hữu tỉ được kí hiệu là chữ cái nào?', options: ['$\\mathbb{N}$', '$\\mathbb{Z}$', '$\\mathbb{Q}$', '$\\mathbb{R}$'], correctIndex: 2, hint: 'Nhớ mẹo: Quotient (thương số) bắt đầu bằng chữ Q!' },
        { type: 'mcq', prompt: 'Số nào sau đây KHÔNG phải là số hữu tỉ?', options: ['$-5$', '$0{,}3$', '$\\dfrac{4}{0}$', '$1\\dfrac{1}{2}$'], correctIndex: 2, hint: 'Mẫu số trong phân số $\\dfrac{a}{b}$ tuyệt đối không được bằng $0$!' },
        { type: 'mcq', prompt: 'Số đối của $-\\dfrac{3}{8}$ là:', options: ['$\\dfrac{3}{8}$', '$\\dfrac{8}{3}$', '$-\\dfrac{8}{3}$', '$-\\dfrac{3}{8}$'], correctIndex: 0, hint: 'Tìm số đối chỉ cần đổi dấu, KHÔNG lật ngược tử và mẫu nhé!' },
        { type: 'mcq', prompt: 'Số $\\dfrac{-2}{-5}$ là:', options: ['Số hữu tỉ âm', 'Số hữu tỉ dương', 'Bằng $0$', 'Không xác định'], correctIndex: 1, hint: 'Tử âm, mẫu âm: âm chia âm ra kết quả DƯƠNG.' },
        { type: 'mcq', prompt: 'Khi đưa phân số $\\dfrac{3}{-7}$ về mẫu dương, ta được:', options: ['$\\dfrac{3}{7}$', '$\\dfrac{-3}{7}$', '$\\dfrac{-7}{3}$', '$\\dfrac{7}{3}$'], correctIndex: 1, hint: 'Đẩy dấu $-$ từ mẫu lên tử, giữ nguyên vị trí tử và mẫu: $\\dfrac{-3}{7}$.' },
        { type: 'input', prompt: 'Viết số nguyên $-7$ dưới dạng phân số có mẫu là $1$, tử số là bao nhiêu? (Chỉ nhập số)', accepted: ['-7'], displayAnswer: '-7', hint: 'Số nguyên $a$ viết thành $\\dfrac{a}{1}$, vậy tử số giữ nguyên là $-7$.' },
      ],
      sgkExercises: [
        {
          source: 'SGK Toán 7 KNTT - Bài 1.2',
          type: 'mcq',
          prompt: 'Tìm số đối của số hữu tỉ $-1\\dfrac{2}{5}$:',
          options: ['$\\dfrac{7}{5}$', '$-\\dfrac{7}{5}$', '$\\dfrac{5}{7}$', '$-\\dfrac{5}{7}$'],
          correctIndex: 0,
          hints: ['Bước 1: Đổi hỗn số $-1\\dfrac{2}{5} = -\\dfrac{1 \\cdot 5 + 2}{5} = -\\dfrac{7}{5}$.', 'Bước 2: Lấy số đối bằng cách đổi dấu $-$ thành $+$.'],
          solution: 'Ta có $-1\\dfrac{2}{5} = -\\dfrac{7}{5}$. Số đối của $-\\dfrac{7}{5}$ là $\\dfrac{7}{5}$.',
          diagnosis: { gap: 'Con nhầm giữa số đối và nghịch đảo.', remedy: 'Số đối chỉ đổi dấu, không lật ngược.' },
          optionDiagnoses: {
            1: { gap: 'Con mới đổi hỗn số thành phân số $-\\dfrac{7}{5}$ chứ chưa đổi dấu để lấy số đối!', remedy: 'Đọc kỹ đề: Đề hỏi SỐ ĐỐI nên phải đổi dấu $-$ thành $+$, ra $\\dfrac{7}{5}$.' },
            2: { gap: 'Con đã lật ngược phân số thành $\\dfrac{5}{7}$ (đây là số nghịch đảo, không phải số đối).', remedy: 'Phân biệt rõ: Số đối = ĐỔI DẤU; Nghịch đảo = LẬT NGƯỢC.' },
            3: { gap: 'Con vừa quên đổi dấu, vừa lật ngược phân số thành $-\\dfrac{5}{7}$.', remedy: 'Số đối của $-\\dfrac{7}{5}$ chỉ cần bỏ dấu $-$ thành $\\dfrac{7}{5}$ thôi nhé!' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.4',
          type: 'mcq',
          prompt: 'Trong các số hữu tỉ sau: $-\\dfrac{3}{4};\\; 0;\\; \\dfrac{-2}{-3};\\; -0{,}5;\\; \\dfrac{1}{-2}$, có bao nhiêu số hữu tỉ âm?',
          options: ['2 số', '3 số', '4 số', '5 số'],
          correctIndex: 1,
          hints: ['Kiểm tra từng số: $-\\dfrac{3}{4} < 0$; số $0$ không âm không dương.', 'Chú ý: $\\dfrac{-2}{-3} = \\dfrac{2}{3} > 0$ (dương); $-0{,}5 < 0$ (âm); $\\dfrac{1}{-2} = -\\dfrac{1}{2} < 0$ (âm).'],
          solution: 'Các số hữu tỉ âm là: $-\\dfrac{3}{4}$; $-0{,}5$; $\\dfrac{1}{-2}$. Vậy có $3$ số.',
          diagnosis: { gap: 'Con nhầm dấu của $\\dfrac{-2}{-3}$ hoặc $\\dfrac{1}{-2}$.', remedy: 'Cùng dấu $\\rightarrow$ dương, trái dấu $\\rightarrow$ âm.' },
          optionDiagnoses: {
            0: { gap: 'Con đã bỏ sót số $\\dfrac{1}{-2}$ (trái dấu nên là số âm) hoặc bỏ sót $-0{,}5$.', remedy: 'Nhớ rằng $\\dfrac{1}{-2} = -\\dfrac{1}{2} < 0$ vẫn là số hữu tỉ âm dù dấu $-$ nằm ở mẫu!' },
            2: { gap: 'Con đã tính nhầm số $0$ hoặc số $\\dfrac{-2}{-3}$ là số hữu tỉ âm.', remedy: 'Bẫy kép: Số $0$ KHÔNG âm không dương; còn $\\dfrac{-2}{-3} = \\dfrac{2}{3}$ (âm chia âm ra DƯƠNG).' },
            3: { gap: 'Con đếm tất cả các số có dấu trừ hoặc số 0 vào nhóm số âm.', remedy: 'Hãy rút gọn dấu từng số trước khi đếm nhé!' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.5',
          type: 'mcq',
          prompt: 'So sánh hai số hữu tỉ $x = -\\dfrac{5}{6}$ và $y = -0{,}75$:',
          options: ['$x > y$', '$x < y$', '$x = y$', 'Không so sánh được'],
          correctIndex: 1,
          hints: ['Bước 1: Đổi $y = -0{,}75 = -\\dfrac{75}{100} = -\\dfrac{3}{4}$.', 'Bước 2: Quy đồng mẫu chung $12$: $x = -\\dfrac{10}{12}$ và $y = -\\dfrac{9}{12}$.'],
          solution: 'Ta có $y = -\\dfrac{3}{4} = -\\dfrac{9}{12}$ và $x = -\\dfrac{5}{6} = -\\dfrac{10}{12}$. Vì $-10 < -9$ nên $x < y$.',
          diagnosis: { gap: 'Con bị nhầm khi so sánh hai số âm.', remedy: 'Số âm có trị tuyệt đối càng lớn thì càng nhỏ.' },
          optionDiagnoses: {
            0: { gap: 'Con bị nhầm khi so sánh hai số âm: thấy $10 > 9$ nên tưởng $-\\dfrac{10}{12} > -\\dfrac{9}{12}$.', remedy: 'Mẹo: Nợ $10$ nghìn nhiều nợ hơn nợ $9$ nghìn, nên $-10 < -9$. Vậy $x < y$.' },
            2: { gap: 'Con chưa quy đồng đúng về cùng mẫu $12$.', remedy: 'Quy đồng cẩn thận: $\\dfrac{-5}{6} = \\dfrac{-10}{12}$, còn $\\dfrac{-3}{4} = \\dfrac{-9}{12}$, hai tử khác nhau!' },
            3: { gap: 'Mọi cặp số hữu tỉ đều luôn so sánh được với nhau!', remedy: 'Cứ đưa về phân số cùng mẫu dương là so sánh được ngay.' },
          },
        },
        {
          source: 'SBT Toán 7 KNTT - Bài 1.6',
          type: 'mcq',
          prompt: 'Trên trục số nằm ngang, điểm biểu diễn số hữu tỉ nào nằm bên TRÁI điểm $-1$?',
          options: ['$-\\dfrac{1}{2}$', '$-\\dfrac{3}{2}$', '$0$', '$\\dfrac{1}{2}$'],
          correctIndex: 1,
          hints: ['Điểm nằm bên TRÁI điểm $-1$ phải là số NHỎ HƠN $-1$.', 'Đổi các phân số ra hỗn số hoặc số thập phân để dễ so với $-1$: $-\\dfrac{3}{2} = -1{,}5$.'],
          solution: 'Ta có $-\\dfrac{3}{2} = -1{,}5 < -1$, nên trên trục số nằm ngang, điểm $-\\dfrac{3}{2}$ nằm bên trái điểm $-1$.',
          diagnosis: { gap: 'Con nhầm giữa bên trái (nhỏ hơn) và bên phải (lớn hơn) trên trục số.', remedy: 'Bên trái = nhỏ hơn; bên phải = lớn hơn.' },
          optionDiagnoses: {
            0: { gap: 'Con nhầm rằng $-\\dfrac{1}{2} = -0{,}5$ nhỏ hơn $-1$!', remedy: 'Trên trục số, $-0{,}5$ nằm giữa $-1$ và $0$, tức là nằm bên PHẢI điểm $-1$.' },
            2: { gap: 'Số $0$ lớn hơn $-1$ nên nằm bên PHẢI điểm $-1$.', remedy: 'Bên TRÁI điểm $-1$ phải là số âm nhỏ hơn $-1$ (như $-1{,}5; -2...$).' },
            3: { gap: 'Số dương $\\dfrac{1}{2}$ luôn nằm bên PHẢI số âm $-1$.', remedy: 'Số dương luôn nằm bên phải số $0$ và số âm.' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Vận dụng',
          type: 'input',
          prompt: 'Điền số nguyên $x$ thích hợp để $\\dfrac{x}{6} = -0{,}5$ (chỉ nhập số nguyên):',
          accepted: ['-3'],
          displayAnswer: '-3',
          hints: ['Bước 1: Đổi $-0{,}5$ thành phân số tối giản là $-\\dfrac{1}{2}$.', 'Bước 2: Quy đồng mẫu thành $6$ bằng cách nhân cả tử và mẫu của $-\\dfrac{1}{2}$ với $3$.'],
          solution: 'Ta có $-0{,}5 = -\\dfrac{1}{2} = \\dfrac{-1 \\cdot 3}{2 \\cdot 3} = \\dfrac{-3}{6}$. Vậy $x = -3$.',
          diagnosis: {
            gap: 'Con quên dấu âm khi quy đồng hoặc chưa biết đổi $0{,}5 = \\dfrac{1}{2}$.',
            remedy: 'Nhớ cặp đôi vàng: $0{,}5 = \\dfrac{1}{2}$. Khi có dấu $-$ phía trước thì tử số phải mang dấu $-$, nên $x = -3$.',
          },
        },
      ],
    },

    b2: {
      points: [
        {
          title: '1. Cộng, trừ số hữu tỉ: Bí kíp Quy đồng mẫu số không sai một li',
          body: 'Muốn cộng hoặc trừ hai phân số khác mẫu, ta làm đúng 3 bước:<br>• <strong>Bước 1 (Đổi &amp; Đẩy dấu):</strong> Đổi hỗn số/số thập phân ra phân số; nếu mẫu có dấu $-$ thì đẩy lên tử.<br>• <strong>Bước 2 (Quy đồng):</strong> Tìm Mẫu số chung (BCNN của các mẫu). <em>Mẫu nhân thêm số nào thì tử phải nhân đúng số đó!</em><br>• <strong>Bước 3 (Cộng/Trừ tử):</strong> Cộng hoặc trừ các tử số, <strong>giữ nguyên mẫu chung</strong> (tuyệt đối không cộng hai mẫu với nhau!).',
          tip: 'Lỗi hay gặp nhất: Cộng cả tử với tử VÀ mẫu với mẫu (ví dụ $\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$ là SAI BÉT!). Phải quy đồng về mẫu $6$ nhé!',
        },
        {
          title: '2. Nhân, chia số hữu tỉ: KHÔNG cần quy đồng!',
          body: '• <strong>Nhân:</strong> Tử nhân tử, mẫu nhân mẫu ($\\dfrac{a}{b} \\cdot \\dfrac{c}{d} = \\dfrac{a \\cdot c}{b \\cdot d}$).<br>• <strong>Chia:</strong> Giữ nguyên phân số đầu, <strong>nhân nghịch đảo</strong> phân số sau ($\\dfrac{a}{b} : \\dfrac{c}{d} = \\dfrac{a}{b} \\cdot \\dfrac{d}{c}$).',
          tip: 'Mẹo dấu: Cùng dấu nhân/chia ra DƯƠNG ($+$); Trái dấu nhân/chia ra ÂM ($-$). Nên xét dấu kết quả trước rồi mới nhân số!',
        },
        {
          title: '3. Thứ tự phép tính &amp; Quy tắc chuyển vế đổi dấu',
          body: '• <strong>Thứ tự phép tính:</strong> Trong ngoặc $( ) \\rightarrow [ ]$ trước. Ngoài ngoặc thì <strong>Nhân, chia làm trước $\\rightarrow$ Cộng, trừ làm sau</strong>.<br>• <strong>Quy tắc phá ngoặc:</strong> Trước ngoặc là dấu $+$ thì giữ nguyên dấu bên trong; trước ngoặc là dấu $-$ thì <strong>đổi dấu TẤT CẢ</strong> số hạng bên trong.<br>• <strong>Quy tắc chuyển vế:</strong> Chuyển một số hạng qua dấu "$=$" thì <strong>BẮT BUỘC đổi dấu</strong> ($+ \\leftrightarrow -$).',
          tip: 'Hãy coi dấu "$=$" như cây cầu phép thuật: bước qua cầu là phải đổi dấu ngay!',
        },
      ],
      examples: [
        {
          level: 'Siêu dễ',
          problem: 'Tính: $\\dfrac{-3}{5} + \\dfrac{1}{2}$.',
          thinkingHint: 'Hai mẫu $5$ và $2$ khác nhau $\\rightarrow$ tìm Mẫu số chung là $5 \\cdot 2 = 10$. Nhớ nhân cả tử và mẫu!',
          steps: [
            { math: '$= \\dfrac{-3 \\cdot 2}{5 \\cdot 2} + \\dfrac{1 \\cdot 5}{2 \\cdot 5} = \\dfrac{-6}{10} + \\dfrac{5}{10}$', why: 'Quy đồng mẫu chung $10$: phân số đầu nhân $2$, phân số sau nhân $5$.' },
            { math: '$= \\dfrac{-6 + 5}{10} = -\\dfrac{1}{10}$', why: 'Cộng hai tử số ($-6 + 5 = -1$), giữ nguyên mẫu $10$.' },
          ],
        },
        {
          level: 'Dễ',
          problem: 'Tính: $\\left(-\\dfrac{4}{9}\\right) : \\dfrac{2}{3}$.',
          thinkingHint: 'Phép chia phân số = Giữ nguyên số đầu, nhân với phân số đảo ngược của số chia.',
          steps: [
            { math: '$= \\left(-\\dfrac{4}{9}\\right) \\cdot \\dfrac{3}{2}$', why: 'Đổi dấu chia thành nhân và lật ngược $\\dfrac{2}{3}$ thành $\\dfrac{3}{2}$.' },
            { math: '$= -\\dfrac{4 \\cdot 3}{9 \\cdot 2} = -\\dfrac{12}{18} = -\\dfrac{2}{3}$', why: 'Trái dấu nên kết quả âm; nhân tử với tử, mẫu với mẫu rồi rút gọn cho $6$.' },
          ],
        },
        {
          level: 'Trung bình',
          problem: 'Tính đúng thứ tự &amp; hợp lí: $\\dfrac{5}{7} \\cdot \\left(-\\dfrac{3}{8}\\right) + \\dfrac{5}{7} \\cdot \\left(-\\dfrac{5}{8}\\right)$.',
          thinkingHint: 'Thấy $\\dfrac{5}{7}$ xuất hiện ở cả hai cụm phép nhân $\\rightarrow$ đặt $\\dfrac{5}{7}$ ra ngoài ngoặc!',
          steps: [
            { math: '$= \\dfrac{5}{7} \\cdot \\left(-\\dfrac{3}{8} + \\left(-\\dfrac{5}{8}\\right)\\right)$', why: 'Áp dụng tính chất phân phối: $a \\cdot b + a \\cdot c = a \\cdot (b + c)$.' },
            { math: '$= \\dfrac{5}{7} \\cdot \\left(-\\dfrac{8}{8}\\right) = \\dfrac{5}{7} \\cdot (-1)$', why: 'Làm trong ngoặc trước: $-\\dfrac{3}{8} - \\dfrac{5}{8} = -\\dfrac{8}{8} = -1$.' },
            { math: '$= -\\dfrac{5}{7}$', why: 'Số nào nhân với $-1$ cũng bằng số đối của nó.' },
          ],
        },
        {
          level: 'Trung bình (Tìm x)',
          problem: 'Tìm $x$, biết: $x - \\left(-\\dfrac{1}{4}\\right) = \\dfrac{3}{4}$.',
          thinkingHint: 'Có hai dấu trừ cạnh nhau $-(-\\frac{1}{4})$ $\\rightarrow$ đổi thành dấu $+$ trước, rồi chuyển vế đổi dấu!',
          steps: [
            { math: '$x + \\dfrac{1}{4} = \\dfrac{3}{4}$', why: 'Phá ngoặc có dấu $-$ đằng trước: trừ của số âm thành cộng ($-(-)=+$).' },
            { math: '$x = \\dfrac{3}{4} - \\dfrac{1}{4}$', why: 'Chuyển $+\\dfrac{1}{4}$ qua cầu "$=$" sang vế phải và đổi thành $-\\dfrac{1}{4}$.' },
            { math: '$x = \\dfrac{2}{4} = \\dfrac{1}{2}$', why: 'Trừ tử giữ nguyên mẫu $4$, rồi rút gọn cho $2$.' },
          ],
        },
      ],
      warmup: [
        { type: 'mcq', prompt: 'Kết quả của $\\dfrac{2}{5} + \\left(-\\dfrac{4}{5}\\right)$ là:', options: ['$\\dfrac{2}{5}$', '$-\\dfrac{2}{5}$', '$\\dfrac{6}{5}$', '$-\\dfrac{2}{10}$'], correctIndex: 1, hint: 'Cùng mẫu $5$ rồi! Chỉ cần lấy $2 + (-4) = -2$ và giữ nguyên mẫu $5$ (không cộng mẫu!).' },
        { type: 'mcq', prompt: 'Tích của $\\left(-\\dfrac{1}{3}\\right) \\cdot \\left(-\\dfrac{3}{4}\\right)$ là:', options: ['$-\\dfrac{1}{4}$', '$\\dfrac{1}{4}$', '$-\\dfrac{4}{7}$', '$\\dfrac{3}{7}$'], correctIndex: 1, hint: 'Âm nhân âm ra DƯƠNG! Rút gọn $3$ ở tử và mẫu còn $\\dfrac{1}{4}$.' },
        { type: 'mcq', prompt: 'Muốn chia $\\dfrac{a}{b}$ cho $\\dfrac{c}{d}$ ($c \\neq 0$), ta làm thế nào?', options: ['Nhân $\\dfrac{a}{b}$ với $\\dfrac{c}{d}$', 'Nhân $\\dfrac{a}{b}$ với $\\dfrac{d}{c}$', 'Cộng $\\dfrac{a}{b}$ với $\\dfrac{d}{c}$', 'Quy đồng mẫu rồi chia tử'], correctIndex: 1, hint: 'Chia phân số là nhân với phân số nghịch đảo (lật ngược phân số thứ hai).' },
        { type: 'mcq', prompt: 'Trong phép tính $\\dfrac{1}{2} + \\dfrac{1}{2} \\cdot \\dfrac{2}{3}$, ta phải làm phép nào trước?', options: ['Phép cộng $\\dfrac{1}{2} + \\dfrac{1}{2}$', 'Phép nhân $\\dfrac{1}{2} \\cdot \\dfrac{2}{3}$', 'Làm từ trái sang phải', 'Phép nào cũng được'], correctIndex: 1, hint: 'Luôn nhớ quy tắc: Nhân chia TRƯỚC, cộng trừ SAU!' },
        { type: 'mcq', prompt: 'Khi chuyển $-\\dfrac{2}{3}$ từ vế trái sang vế phải của đẳng thức, ta viết thành:', options: ['$-\\dfrac{2}{3}$', '$+\\dfrac{2}{3}$', '$\\dfrac{3}{2}$', '$-\\dfrac{3}{2}$'], correctIndex: 1, hint: 'Chuyển vế qua dấu "$=$" là phải ĐỔI DẤU: $-$ thành $+$.' },
        { type: 'input', prompt: 'Tính nhanh: $\\dfrac{3}{4} \\cdot 100 - \\dfrac{3}{4} \\cdot 96$ bằng bao nhiêu?', accepted: ['3'], displayAnswer: '3', hint: 'Đặt $\\dfrac{3}{4}$ ra ngoài: $\\dfrac{3}{4} \\cdot (100 - 96) = \\dfrac{3}{4} \\cdot 4$.' },
      ],
      sgkExercises: [
        {
          source: 'SGK Toán 7 KNTT - Bài 1.7',
          type: 'mcq',
          prompt: 'Tính: $\\dfrac{-5}{12} + 0{,}75$',
          options: ['$\\dfrac{1}{3}$', '$-\\dfrac{1}{3}$', '$-\\dfrac{7}{6}$', '$\\dfrac{1}{4}$'],
          correctIndex: 0,
          hints: ['Bước 1: Đổi $0{,}75 = \\dfrac{75}{100} = \\dfrac{3}{4}$.', 'Bước 2: Quy đồng mẫu chung $12$: $\\dfrac{3}{4} = \\dfrac{9}{12}$, rồi lấy $\\dfrac{-5 + 9}{12}$.'],
          solution: 'Ta có $\\dfrac{-5}{12} + 0{,}75 = \\dfrac{-5}{12} + \\dfrac{3}{4} = \\dfrac{-5}{12} + \\dfrac{9}{12} = \\dfrac{4}{12} = \\dfrac{1}{3}$.',
          diagnosis: { gap: 'Con nhầm quy đồng hoặc nhầm dấu khi cộng $-5 + 9$.', remedy: 'Đổi $0{,}75 = \\frac{3}{4} = \\frac{9}{12}$ rồi cộng tử.' },
          optionDiagnoses: {
            1: { gap: 'Con bị nhầm dấu ở bước cộng tử: lấy $9 - 5 = 4$ nhưng lại giữ dấu trừ thành $-\\dfrac{4}{12}$.', remedy: 'Mẹo: $-5 + 9$ tức là nợ $5$ nhưng có $9$, trả xong vẫn DƯƠNG $+4$. Vậy kết quả là $+\\dfrac{1}{3}$.' },
            2: { gap: 'Con đã cộng nhầm $-5 - 9 = -14$ (lấy dấu trừ) nên ra $-\\dfrac{14}{12} = -\\dfrac{7}{6}$.', remedy: 'Hai số trái dấu ($-5$ và $+9$) khi cộng nhau thì lấy hiệu rồi theo dấu số lớn hơn ($+9$).' },
            3: { gap: 'Con quy đồng mẫu $12$ nhưng quên nhân tử $3$ với $3$ (chỉ lấy $\\frac{3}{12}$ hoặc tính nhầm rút gọn).', remedy: 'Nhớ nguyên tắc quy đồng: Mẫu $4$ nhân $3$ ra $12$ thì tử $3$ cũng PHẢI nhân $3$ ra $9$!' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.8',
          type: 'mcq',
          prompt: 'Tính: $\\left(-\\dfrac{2}{5}\\right) : \\left(-\\dfrac{4}{15}\\right)$',
          options: ['$-\\dfrac{3}{2}$', '$\\dfrac{3}{2}$', '$\\dfrac{8}{75}$', '$\\dfrac{2}{3}$'],
          correctIndex: 1,
          hints: ['Bước 1: Âm chia âm kết quả sẽ là số DƯƠNG.', 'Bước 2: Đổi chia thành nhân nghịch đảo: $\\dfrac{2}{5} \\cdot \\dfrac{15}{4} = \\dfrac{30}{20}$ rồi rút gọn.'],
          solution: '$\\left(-\\dfrac{2}{5}\\right) : \\left(-\\dfrac{4}{15}\\right) = \\dfrac{2}{5} \\cdot \\dfrac{15}{4} = \\dfrac{30}{20} = \\dfrac{3}{2}$.',
          diagnosis: { gap: 'Con quên quy tắc dấu hoặc quên lật ngược phân số thứ hai.', remedy: 'Âm chia âm ra dương, và Chia = Nhân nghịch đảo.' },
          optionDiagnoses: {
            0: { gap: 'Con tính đúng giá trị $\\dfrac{3}{2}$ nhưng quên quy tắc dấu: âm chia âm phải ra DƯƠNG!', remedy: 'Ghi nhớ: Cùng dấu nhân/chia ra DƯƠNG ($+$). Chỉ khi trái dấu mới ra âm.' },
            2: { gap: 'Con quên lật ngược phân số thứ hai mà lại nhân thẳng $\\dfrac{2}{5} \\cdot \\dfrac{4}{15}$!', remedy: 'Cẩn thận! Phép CHIA phân số phải nhân NGHỊCH ĐẢO phân số đứng sau ($\\frac{4}{15} \\rightarrow \\frac{15}{4}$).' },
            3: { gap: 'Con bị lật ngược nhầm kết quả cuối cùng từ $\\dfrac{3}{2}$ thành $\\dfrac{2}{3}$.', remedy: 'Kiểm tra lại tử và mẫu: $\\frac{2 \\cdot 15}{5 \\cdot 4} = \\frac{30}{20} = \\frac{3}{2}$ (tử lớn hơn mẫu).' },
          },
        },
        {
          source: 'SBT Toán 7 KNTT - Bài 1.11',
          type: 'mcq',
          prompt: 'Tính giá trị biểu thức đúng thứ tự: $\\dfrac{1}{3} + \\dfrac{2}{3} \\cdot \\left(-\\dfrac{3}{4}\\right)$',
          options: ['$-\\dfrac{3}{4}$', '$-\\dfrac{1}{6}$', '$\\dfrac{5}{6}$', '$-\\dfrac{1}{2}$'],
          correctIndex: 1,
          hints: ['Bước 1: TUYỆT ĐỐI không cộng $\\frac{1}{3} + \\frac{2}{3}$ trước! Phải làm phép NHÂN trước.', 'Bước 2: $\\dfrac{2}{3} \\cdot \\left(-\\dfrac{3}{4}\\right) = -\\dfrac{1}{2}$. Sau đó mới lấy $\\dfrac{1}{3} + \\left(-\\dfrac{1}{2}\\right)$.'],
          solution: '$\\dfrac{1}{3} + \\dfrac{2}{3} \\cdot \\left(-\\dfrac{3}{4}\\right) = \\dfrac{1}{3} - \\dfrac{1}{2} = \\dfrac{2}{6} - \\dfrac{3}{6} = -\\dfrac{1}{6}$.',
          diagnosis: { gap: 'Con làm sai thứ tự thực hiện phép tính (cộng trước nhân sau).', remedy: 'Nhân chia trước, cộng trừ sau.' },
          optionDiagnoses: {
            0: { gap: 'Con bị sập bẫy làm phép cộng $\\dfrac{1}{3} + \\dfrac{2}{3} = 1$ trước rồi mới nhân $-\\dfrac{3}{4}$!', remedy: 'Đây là bẫy kinh điển! Phải thực hiện phép NHÂN $\\frac{2}{3} \\cdot (-\\frac{3}{4})$ trước khi cộng.' },
            2: { gap: 'Con làm đúng thứ tự nhưng ở bước cuối lấy $\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{5}{6}$, quên mất dấu trừ của tích!', remedy: 'Tích của $+\\frac{2}{3}$ và $-\\frac{3}{4}$ mang dấu ÂM ($-\\frac{1}{2}$), nên phải là $\\frac{1}{3} - \\frac{1}{2} = -\\frac{1}{6}$.' },
            3: { gap: 'Con mới tính ra kết quả của phép nhân $-\\dfrac{1}{2}$ mà quên cộng thêm $\\dfrac{1}{3}$ ở đầu.', remedy: 'Đừng quên số hạng $\\frac{1}{3}$ đứng đầu biểu thức nhé!' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.12',
          type: 'mcq',
          prompt: 'Tìm $x$, biết: $x - \\dfrac{1}{2} = -\\dfrac{3}{4}$',
          options: ['$x = -\\dfrac{5}{4}$', '$x = -\\dfrac{1}{4}$', '$x = \\dfrac{1}{4}$', '$x = \\dfrac{5}{4}$'],
          correctIndex: 1,
          hints: ['Bước 1: Áp dụng quy tắc chuyển vế: chuyển $-\\dfrac{1}{2}$ sang vế phải và ĐỔI DẤU thành $+\\dfrac{1}{2}$.', 'Bước 2: Quy đồng mẫu chung $4$: $-\\dfrac{3}{4} + \\dfrac{2}{4}$.'],
          solution: '$x = -\\dfrac{3}{4} + \\dfrac{1}{2} = -\\dfrac{3}{4} + \\dfrac{2}{4} = -\\dfrac{1}{4}$.',
          diagnosis: { gap: 'Con sai quy tắc chuyển vế đổi dấu hoặc sai dấu khi quy đồng.', remedy: 'Chuyển vế phải đổi dấu ($- \\rightarrow +$).' },
          optionDiagnoses: {
            0: { gap: 'Con chuyển $-\\dfrac{1}{2}$ sang vế phải nhưng QUÊN ĐỔI DẤU (vẫn giữ là $-\\dfrac{3}{4} - \\dfrac{1}{2}$)!', remedy: 'Nhớ câu thần chú: "Chuyển vế - Đổi dấu"! $-\\frac{1}{2}$ qua dấu "$=$" phải thành $+\\frac{1}{2}$.' },
            2: { gap: 'Con tính đúng phần số $\\dfrac{1}{4}$ nhưng bị nhầm dấu ở bước $-\\dfrac{3}{4} + \\dfrac{2}{4}$.', remedy: 'Nợ $3$ phần, trả $2$ phần $\\rightarrow$ vẫn còn nợ $1$ phần, tức là $-\\frac{1}{4}$.' },
            3: { gap: 'Con vừa quên giữ dấu âm của $-\\dfrac{3}{4}$, vừa cộng thẳng thành $+\\dfrac{5}{4}$.', remedy: 'Giữ nguyên dấu của số không chuyển vế ($-\\frac{3}{4}$), chỉ đổi dấu số được chuyển ($-\\frac{1}{2} \\rightarrow +\\frac{1}{2}$).' },
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.10',
          type: 'input',
          prompt: 'Tính hợp lí giá trị của biểu thức: $A = \\dfrac{4}{9} \\cdot \\dfrac{13}{3} - \\dfrac{4}{9} \\cdot \\dfrac{4}{3}$ (nhập phân số tối giản dạng a/b):',
          accepted: ['4/3', '12/9'],
          displayAnswer: '4/3',
          hints: ['Bước 1: Đặt thừa số chung $\\dfrac{4}{9}$ ra ngoài: $\\dfrac{4}{9} \\cdot \\left(\\dfrac{13}{3} - \\dfrac{4}{3}\\right)$.', 'Bước 2: Trong ngoặc bằng $\\dfrac{9}{3} = 3$. Lấy $\\dfrac{4}{9} \\cdot 3$.'],
          solution: '$A = \\dfrac{4}{9} \\cdot \\left(\\dfrac{13}{3} - \\dfrac{4}{3}\\right) = \\dfrac{4}{9} \\cdot \\dfrac{9}{3} = \\dfrac{4}{9} \\cdot 3 = \\dfrac{4}{3}$.',
          diagnosis: {
            gap: 'Con nhân trực tiếp từng cụm dễ bị nhầm số to hoặc rút gọn sai ở bước cuối.',
            remedy: 'Luôn ưu tiên đặt thừa số chung! $\\dfrac{4}{9} \\cdot 3 = \\dfrac{4 \\cdot 3}{9} = \\dfrac{4}{3}$.',
          },
        },
      ],
    },

    b3: {
      points: [
        {
          title: '1. Lũy thừa là phép nhân lặp lại',
          body: '$x^n$ đọc là "$x$ mũ $n$": nghĩa là lấy $n$ con số $x$ nhân với nhau ($x^n = x \\cdot x \\cdots x$).<br><strong>Quy ước vàng:</strong> $x^1 = x$ và $x^0 = 1$ (với $x \\neq 0$).',
          tip: 'Cẩn thận! $2^3 = 2 \\cdot 2 \\cdot 2 = 8$, TUYỆT ĐỐI KHÔNG PHẢI $2 \\cdot 3 = 6$ nhé!',
        },
        {
          title: '2. Nhân và Chia cùng cơ số',
          body: '• <strong>Nhân cùng cơ số</strong> $\\rightarrow$ Cộng số mũ: $x^m \\cdot x^n = x^{m+n}$.<br>• <strong>Chia cùng cơ số</strong> $\\rightarrow$ Trừ số mũ: $x^m : x^n = x^{m-n}$ ($x \\neq 0$).',
          tip: 'Mẹo nhớ: "Nhân thì CỘNG mũ, Chia thì TRỪ mũ". Cơ số $x$ giữ nguyên không đổi!',
        },
        {
          title: '3. Lũy thừa của lũy thừa',
          body: 'Mũ chồng lên mũ thì <strong>NHÂN hai số mũ</strong>: $(x^m)^n = x^{m \\cdot n}$.',
          tip: 'Ví dụ: $(2^3)^2 = 2^{3 \\cdot 2} = 2^6$, đừng nhầm thành $2^{3+2} = 2^5$!',
        },
      ],
      examples: [
        {
          level: 'Siêu dễ',
          problem: 'Tính giá trị của $\\left(-\\dfrac{2}{3}\\right)^3$.',
          thinkingHint: 'Mũ $3$ nghĩa là nâng cả tử và mẫu lên mũ $3$. Số âm mũ lẻ vẫn ra âm.',
          steps: [
            { math: '$\\left(-\\dfrac{2}{3}\\right)^3 = \\dfrac{(-2)^3}{3^3}$', why: 'Phân phối số mũ $3$ cho cả tử số và mẫu số.' },
            { math: '$= \\dfrac{(-2)\\cdot(-2)\\cdot(-2)}{3\\cdot 3\\cdot 3} = -\\dfrac{8}{27}$', why: 'Tính $2^3 = 8$, $3^3 = 27$, vì mũ $3$ lẻ nên giữ dấu âm.' },
          ],
        },
        {
          level: 'Dễ',
          problem: 'Viết gọn thành một lũy thừa: $3^5 \\cdot 3^2 : 3^4$.',
          thinkingHint: 'Cơ số đều là $3$ giống nhau! Nhân thì cộng mũ, chia thì trừ mũ.',
          steps: [
            { math: '$3^5 \\cdot 3^2 = 3^{5+2} = 3^7$', why: 'Nhân hai lũy thừa cùng cơ số $3$: cộng hai số mũ.' },
            { math: '$3^7 : 3^4 = 3^{7-4} = 3^3 = 27$', why: 'Chia hai lũy thừa cùng cơ số $3$: trừ hai số mũ.' },
          ],
        },
        {
          level: 'Trung bình',
          problem: 'Tính: $\\left(\\dfrac{1}{2}\\right)^3 \\cdot 8 + (2026)^0$.',
          thinkingHint: 'Tính lũy thừa trước, nhớ quy ước số nào khác $0$ mũ $0$ cũng bằng $1$.',
          steps: [
            { math: '$\\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}; \\quad (2026)^0 = 1$', why: 'Áp dụng công thức lũy thừa phân số và quy ước $x^0 = 1$.' },
            { math: '$\\dfrac{1}{8} \\cdot 8 + 1 = 1 + 1 = 2$', why: 'Nhân trước cộng sau.' },
          ],
        },
      ],
      warmup: [
        { type: 'mcq', prompt: 'Giá trị của $3^2$ là:', options: ['$6$', '$9$', '$5$', '$8$'], correctIndex: 1, hint: '$3^2 = 3 \\cdot 3$, không phải $3 \\cdot 2$ nhé!' },
        { type: 'mcq', prompt: 'Kết quả của $2025^0$ là:', options: ['$0$', '$2025$', '$1$', '$-1$'], correctIndex: 2, hint: 'Mọi số khác $0$ khi nâng lên lũy thừa bậc $0$ đều bằng $1$!' },
        { type: 'mcq', prompt: 'Viết gọn $x^4 \\cdot x^3$ thành:', options: ['$x^{12}$', '$x^7$', '$2x^7$', '$x^1$'], correctIndex: 1, hint: 'Nhân cùng cơ số: giữ nguyên $x$ và CỘNG hai số mũ ($4 + 3$).' },
        { type: 'mcq', prompt: 'Viết gọn $7^8 : 7^2$ thành:', options: ['$7^4$', '$7^{10}$', '$7^6$', '$1^6$'], correctIndex: 2, hint: 'Chia cùng cơ số: giữ nguyên $7$ và TRỪ hai số mũ ($8 - 2$).' },
        { type: 'input', prompt: 'Giá trị của $(-2)^4$ là bao nhiêu?', accepted: ['16'], displayAnswer: '16', hint: 'Số âm mũ CHẴN (mũ 4) sẽ ra kết quả DƯƠNG: $2 \\cdot 2 \\cdot 2 \\cdot 2$.' },
      ],
      sgkExercises: [
        {
          source: 'SGK Toán 7 KNTT - Bài 1.18',
          type: 'mcq',
          prompt: 'Viết số $16$ dưới dạng lũy thừa của cơ số $2$:',
          options: ['$2^3$', '$2^4$', '$2^5$', '$2^8$'],
          correctIndex: 1,
          hints: ['Đếm số lần nhân số $2$: $2 \\cdot 2 = 4$; $4 \\cdot 2 = 8$; $8 \\cdot 2 = 16$.'],
          diagnosis: {
            gap: 'Con nhầm $16 = 2 \\cdot 8$ thành $2^8$ hoặc đếm nhầm số thừa số $2$.',
            remedy: 'Học thuộc bảng lũy thừa của 2: $2^1=2, 2^2=4, 2^3=8, 2^4=16, 2^5=32$.',
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.20',
          type: 'mcq',
          prompt: 'Kết quả của phép tính $\\left(-\\dfrac{1}{3}\\right)^2 \\cdot 9$ là:',
          options: ['$-1$', '$1$', '$3$', '$-3$'],
          correctIndex: 1,
          hints: ['Bước 1: $\\left(-\\dfrac{1}{3}\\right)^2 = \\dfrac{(-1)^2}{3^2} = \\dfrac{1}{9}$ (mũ chẵn ra dương).', 'Bước 2: Lấy $\\dfrac{1}{9} \\cdot 9$.'],
          diagnosis: {
            gap: 'Con quên rằng số âm nâng lên mũ CHẴN sẽ mất dấu trừ, hoặc tính $3^2 = 6$.',
            remedy: 'Mẹo vàng: Mũ CHẴN $\\rightarrow$ luôn DƯƠNG; Mũ LẺ $\\rightarrow$ giữ nguyên dấu âm.',
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.22',
          type: 'input',
          prompt: 'Tìm số tự nhiên $n$ biết $\\left(\\dfrac{1}{2}\\right)^n = \\dfrac{1}{32}$ (chỉ nhập số $n$):',
          accepted: ['5'],
          displayAnswer: '5',
          hints: ['Bước 1: Phân tích $32$ thành lũy thừa của $2$: $32 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^5$.', 'Bước 2: Vậy $\\dfrac{1}{32} = \\left(\\dfrac{1}{2}\\right)^5$, suy ra $n$.'],
          diagnosis: {
            gap: 'Con chưa quen cách đưa mẫu số về dạng lũy thừa cùng cơ số.',
            remedy: 'Khi tìm $n$ ở số mũ, hãy phân tích số bên phải ra tích các thừa số giống cơ số bên trái!',
          },
        },
      ],
    },

    b4: {
      points: [
        {
          title: '1. Thứ tự thực hiện phép tính (Không được làm bừa!)',
          body: '• Không có ngoặc: <strong>Lũy thừa $\\rightarrow$ Nhân, chia $\\rightarrow$ Cộng, trừ</strong>.<br>• Có ngoặc: Làm từ trong ra ngoài: <strong>$( ) \\rightarrow [ ] \\rightarrow \\{ \\}$</strong>.',
          tip: 'Sai lầm kinh điển nhất là thấy phép cộng dễ quá làm trước phép nhân! Luôn kiểm tra xem có nhân/chia hay lũy thừa không trước nhé.',
        },
        {
          title: '2. Quy tắc chuyển vế: Qua cầu phải đổi dấu!',
          body: 'Trong đẳng thức $A + B = C$, nếu chuyển một số hạng từ vế trái sang vế phải (hoặc ngược lại), ta <strong>BẮT BUỘC phải đổi dấu</strong> số hạng đó ($+$ thành $-$, $-$ thành $+$).',
          tip: 'Hãy tưởng tượng dấu "$=$" là một cây cầu phép thuật: ai bước qua cầu đều phải đổi dấu!',
        },
      ],
      examples: [
        {
          level: 'Siêu dễ',
          problem: 'Tính đúng thứ tự: $10 - 2 \\cdot 3^2$.',
          thinkingHint: 'Có trừ, nhân và lũy thừa. Ai mạnh nhất làm trước: Lũy thừa $\\rightarrow$ Nhân $\\rightarrow$ Trừ.',
          steps: [
            { math: '$= 10 - 2 \\cdot 9$', why: 'Tính lũy thừa $3^2 = 9$ trước tiên.' },
            { math: '$= 10 - 18 = -8$', why: 'Thực hiện phép nhân $2 \\cdot 9 = 18$, rồi mới trừ.' },
          ],
        },
        {
          level: 'Dễ',
          problem: 'Tìm $x$, biết: $x + \\dfrac{2}{5} = \\dfrac{4}{5}$.',
          thinkingHint: 'Muốn $x$ đứng một mình, hãy chuyển $+\\dfrac{2}{5}$ qua cầu "$=$" sang bên phải và đổi thành $-\\dfrac{2}{5}$.',
          steps: [
            { math: '$x = \\dfrac{4}{5} - \\dfrac{2}{5}$', why: 'Chuyển $+\\dfrac{2}{5}$ từ vế trái sang vế phải và đổi dấu thành $-\\dfrac{2}{5}$.' },
            { math: '$x = \\dfrac{2}{5}$', why: 'Trừ hai phân số cùng mẫu $5$.' },
          ],
        },
        {
          level: 'Trung bình',
          problem: 'Tìm $x$, biết: $2x - \\dfrac{1}{3} = \\dfrac{5}{3}$.',
          thinkingHint: 'Coi $2x$ là một cụm, chuyển $-\\dfrac{1}{3}$ sang phải trước, rồi mới chia cho $2$.',
          steps: [
            { math: '$2x = \\dfrac{5}{3} + \\dfrac{1}{3}$', why: 'Chuyển $-\\dfrac{1}{3}$ sang vế phải và đổi dấu thành $+\\dfrac{1}{3}$.' },
            { math: '$2x = \\dfrac{6}{3} = 2$', why: 'Cộng hai phân số cùng mẫu rồi rút gọn.' },
            { math: '$x = 2 : 2 = 1$', why: 'Chia cả hai vế cho $2$ để tìm $x$.' },
          ],
        },
      ],
      warmup: [
        { type: 'mcq', prompt: 'Trong biểu thức $5 + 4 \\cdot 3$, phép tính nào làm trước?', options: ['$5 + 4$', '$4 \\cdot 3$', 'Làm từ trái sang phải', 'Làm phép nào cũng được'], correctIndex: 1, hint: 'Nhân chia trước, cộng trừ sau!' },
        { type: 'mcq', prompt: 'Khi chuyển $-7$ từ vế trái sang vế phải của đẳng thức, ta viết thành:', options: ['$-7$', '$+7$', '$\\dfrac{1}{7}$', '$0$'], correctIndex: 1, hint: 'Qua dấu "=" phải đổi dấu: $-$ thành $+$.' },
        { type: 'mcq', prompt: 'Tìm $x$ biết $x - 3 = 5$:', options: ['$x = 2$', '$x = 8$', '$x = -2$', '$x = -8$'], correctIndex: 1, hint: 'Chuyển $-3$ sang phải thành $+3$: $x = 5 + 3$.' },
        { type: 'mcq', prompt: 'Thứ tự bỏ dấu ngoặc đúng là:', options: ['$\\{ \\} \\rightarrow [ ] \\rightarrow ( )$', '$( ) \\rightarrow [ ] \\rightarrow \\{ \\}$', '$[ ] \\rightarrow ( ) \\rightarrow \\{ \\}$', 'Tùy ý'], correctIndex: 1, hint: 'Luôn làm từ ngoặc nhỏ nhất (ngoặc tròn) ở trong cùng ra ngoài!' },
        { type: 'input', prompt: 'Giá trị của $1 + 2 \\cdot 3^2$ là bao nhiêu?', accepted: ['19'], displayAnswer: '19', hint: 'Tính $3^2 = 9$ trước, rồi $2 \\cdot 9 = 18$, cuối cùng $1 + 18$.' },
      ],
      sgkExercises: [
        {
          source: 'SGK Toán 7 KNTT - Bài 1.25',
          type: 'mcq',
          prompt: 'Tìm $x$, biết: $x + \\dfrac{1}{4} = -\\dfrac{3}{4}$',
          options: ['$x = -\\dfrac{1}{2}$', '$x = -1$', '$x = 1$', '$x = \\dfrac{1}{2}$'],
          correctIndex: 1,
          hints: ['Bước 1: Chuyển $+\\dfrac{1}{4}$ sang vế phải thành $-\\dfrac{1}{4}$.', 'Bước 2: Tính $-\\dfrac{3}{4} - \\dfrac{1}{4} = \\dfrac{-3 - 1}{4} = \\dfrac{-4}{4}$.'],
          diagnosis: {
            gap: 'Con bị nhầm quy tắc chuyển vế (quên đổi dấu $+\\dfrac{1}{4}$ thành $-\\dfrac{1}{4}$) hoặc cộng hai số âm sai.',
            remedy: 'Mẹo: Qua dấu "$=$" là ĐỔI DẤU! $-\\dfrac{3}{4} - \\dfrac{1}{4}$ là nợ $3$ phần thêm nợ $1$ phần $= -\\dfrac{4}{4} = -1$.',
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.27',
          type: 'input',
          prompt: 'Tìm $x$ biết $3x - 2 = 7$ (chỉ nhập số):',
          accepted: ['3'],
          displayAnswer: '3',
          hints: ['Bước 1: Chuyển $-2$ sang vế phải thành $+2$: $3x = 7 + 2 = 9$.', 'Bước 2: Chia cho $3$ để tìm $x$.'],
          diagnosis: {
            gap: 'Con chuyển $-2$ sang vế phải nhưng giữ nguyên dấu trừ ($7 - 2 = 5$).',
            remedy: 'Nhớ câu thần chú: "Chuyển vế - Đổi dấu". $-2$ nhảy qua dấu "$=$" biến thành $+2$.',
          },
        },
        {
          source: 'SGK Toán 7 KNTT - Bài 1.29',
          type: 'mcq',
          prompt: 'Tính giá trị biểu thức: $15 - [3 \\cdot (2 + 1)]$',
          options: ['$36$', '$6$', '$9$', '$12$'],
          correctIndex: 1,
          hints: ['Bước 1: Tính trong ngoặc tròn trước: $2 + 1 = 3$.', 'Bước 2: Tính trong ngoặc vuông: $3 \\cdot 3 = 9$.', 'Bước 3: Lấy $15 - 9$.'],
          diagnosis: {
            gap: 'Con làm phép trừ $15 - 3$ trước khi tính trong ngoặc vuông.',
            remedy: 'Luôn giải quyết hết bên trong ngoặc $( ) \\rightarrow [ ]$ rồi mới tính với số bên ngoài!',
          },
        },
      ],
    },
  };

  function buildFallbackStages(lesson) {
    const firstQuiz = lesson.quiz[0] || {
      question: 'Kiểm tra khái niệm trọng tâm bài học',
      options: ['Đúng', 'Sai'],
      correctIndex: 0,
      explanation: 'Xem lại phần lý thuyết trọng tâm.',
    };

    const points = [
      {
        title: '1. Kiến thức cốt lõi cần nhớ',
        body: lesson.theory,
        tip: 'Hãy đọc chậm từng dòng, gạch chân các công thức toán học và đọc to để nhớ lâu hơn nhé!',
      },
      {
        title: '2. Tóm tắt mục tiêu bài học',
        body: `<p>${lesson.summary}</p>`,
        tip: 'Nắm chắc bản chất công thức trước khi chuyển sang ví dụ và luyện tập.',
      },
    ];

    const examples = [
      {
        level: 'Siêu dễ',
        problem: `Ví dụ nhận biết: ${firstQuiz.question}`,
        thinkingHint: 'Đọc kỹ đề bài và đối chiếu trực tiếp với định nghĩa vừa học ở mục trên.',
        steps: [
          { math: `Đáp án đúng: ${firstQuiz.options[firstQuiz.correctIndex]}`, why: 'Áp dụng trực tiếp quy tắc trọng tâm của bài.' },
          { math: 'Kiểm tra lại kết quả', why: firstQuiz.explanation },
        ],
      },
      {
        level: 'Dễ',
        problem: lesson.quiz[1] ? `Ví dụ vận dụng nhanh: ${lesson.quiz[1].question}` : `Áp dụng công thức của ${lesson.title}`,
        thinkingHint: 'Xác định đúng dữ kiện đề bài cho và công thức cần dùng.',
        steps: [
          { math: lesson.quiz[1] ? `Chọn: ${lesson.quiz[1].options[lesson.quiz[1].correctIndex]}` : 'Thay số vào công thức', why: 'Thực hiện từng bước cẩn thận, chú ý dấu và đơn vị.' },
          { math: 'Giải thích', why: lesson.quiz[1] ? lesson.quiz[1].explanation : lesson.summary },
        ],
      },
      {
        level: 'Trung bình',
        problem: lesson.quiz[2] ? `Ví dụ tổng hợp: ${lesson.quiz[2].question}` : `Bài toán tổng hợp ${lesson.title}`,
        thinkingHint: 'Tách bài toán thành các bước nhỏ, làm từ đơn giản đến phức tạp.',
        steps: [
          { math: lesson.quiz[2] ? `Kết quả: ${lesson.quiz[2].options[lesson.quiz[2].correctIndex]}` : 'Biến đổi tương đương', why: 'Kiểm tra điều kiện và tính toán chính xác.' },
          { math: 'Kết luận', why: lesson.quiz[2] ? lesson.quiz[2].explanation : 'Đối chiếu lại yêu cầu đề bài.' },
        ],
      },
    ];

    // Tạo 5 câu khởi động bám sát bài học
    const warmup = lesson.quiz.map((item) => ({
      type: 'mcq',
      prompt: item.question,
      options: item.options,
      correctIndex: item.correctIndex,
      hint: `Gợi ý nhẹ: ${item.explanation}`,
    }));
    while (warmup.length < 5) {
      const base = lesson.quiz[warmup.length % lesson.quiz.length] || firstQuiz;
      warmup.push({
        type: 'mcq',
        prompt: `[Ôn lại] ${base.question}`,
        options: base.options,
        correctIndex: base.correctIndex,
        hint: `Nhớ lại kiến thức vừa đọc: ${base.explanation}`,
      });
    }

    const sgkExercises = lesson.quiz.map((item, idx) => ({
      source: `SGK Toán 7 KNTT - Bài tập ${idx + 1}`,
      type: 'mcq',
      prompt: item.question,
      options: item.options,
      correctIndex: item.correctIndex,
      hints: [
        `Gợi ý bước 1: Đọc kỹ yêu cầu của "${lesson.title}" và xác định công thức liên quan.`,
        `Gợi ý bước 2: ${item.explanation}`,
      ],
      diagnosis: {
        gap: `Con đang bị hổng hoặc nhầm lẫn ở phần kiến thức của "${lesson.title}".`,
        remedy: `Mẹo ghi nhớ: ${item.explanation}`,
      },
    }));

    return { points, examples, warmup, sgkExercises };
  }

  function convertSchemaLessonToStages(schemaLesson) {
    const th = schemaLesson.stage_1_theory || {};
    const points = (th.summary_cards || []).map((c) => {
      const bodyText = String(c.content || '').replace(/\\n|\n/g, '<br>');
      const svgBlock = c.svg_diagram
        ? `<div class="mt-3 rounded-2xl bg-white border border-sky-200 p-3 shadow-sm overflow-x-auto">${c.svg_diagram}</div>`
        : '';
      return {
        title: c.title || '',
        body: `${bodyText}${svgBlock}`,
        tip: c.tip || '',
      };
    });

    const examples = (th.worked_examples || []).map((ex) => ({
      level: ex.level || 'Cơ bản',
      problem: ex.problem || '',
      thinkingHint: ex.thinking_hint || '',
      steps: (ex.steps || []).map((s) => ({
        math: s.step || '',
        why: s.explanation || '',
      })),
    }));

    const warmup = (schemaLesson.stage_2_warmup || []).map((w) => ({
      type: w.type === 'input' ? 'input' : 'mcq',
      prompt: w.question || '',
      options: w.options || [],
      correctIndex: w.correct_index ?? 0,
      accepted: w.accepted || [],
      displayAnswer: w.displayAnswer || '',
      hint: w.hint || w.explanation || '',
    }));

    const sgkExercises = (schemaLesson.stage_3_textbook || []).map((tb) => {
      const optDiag = {};
      if (tb.mistake_diagnosis && typeof tb.mistake_diagnosis === 'object') {
        for (const [k, msg] of Object.entries(tb.mistake_diagnosis)) {
          optDiag[k] = {
            gap: msg,
            remedy: tb.explanation || 'Xem lại lời giải chi tiết ở dưới nhé!',
          };
        }
      }
      return {
        source: tb.source || 'SGK Toán 7 KNTT',
        type: tb.type === 'input' ? 'input' : 'mcq',
        prompt: tb.question || '',
        options: tb.options || [],
        correctIndex: tb.correct_index ?? 0,
        accepted: tb.accepted || [],
        displayAnswer: tb.displayAnswer || '',
        hints: tb.step_hints || [],
        solution: tb.explanation || '',
        diagnosis: {
          gap: 'Con cần xem kỹ lại phần phân tích lỗi sai và quy tắc của bài này.',
          remedy: tb.explanation || 'Đọc lại Chặng 1 và làm lại nhé!',
        },
        optionDiagnoses: optDiag,
      };
    });

    return { points, examples, warmup, sgkExercises };
  }

  global.convertSchemaLessonToStages = convertSchemaLessonToStages;

  global.getLessonStages = function (lesson, customStagesMap) {
    if (!lesson) return null;
    const base = lesson._schemaLesson
      ? convertSchemaLessonToStages(lesson._schemaLesson)
      : STAGE_OVERRIDES[lesson.id]
      ? STAGE_OVERRIDES[lesson.id]
      : buildFallbackStages(lesson);

    // Nếu bài học từ JSON chưa có svg_diagram, tự động bổ sung hình SVG tự vẽ từ curriculum.js
    if (lesson._schemaLesson && lesson.theory && lesson.theory.includes('<svg')) {
      const hasSvgAlready = (base.points || []).some((p) => String(p.body || '').includes('<svg'));
      if (!hasSvgAlready) {
        const svgMatch = lesson.theory.match(/<div class="rounded-2xl bg-white[\s\S]*?<\/svg>\s*<\/div>/i)
          || lesson.theory.match(/<svg[\s\S]*?<\/svg>/i);
        if (svgMatch) {
          base.points = [
            ...(base.points || []),
            {
              title: 'Hình minh họa trực quan',
              body: svgMatch[0],
              tip: 'Quan sát kỹ các kí hiệu và màu sắc trên hình vẽ để nhớ định lí nhanh hơn!',
            },
          ];
        }
      }
    }

    const custom = customStagesMap && customStagesMap[lesson.id];
    if (!custom) return base;

    const tag = (arr) =>
      Array.isArray(arr) ? arr.map((item, idx) => ({ ...item, _isCustom: true, _customIdx: idx })) : [];

    return {
      points: [...base.points, ...tag(custom.points)],
      examples: [...base.examples, ...tag(custom.examples)],
      warmup: [...base.warmup, ...tag(custom.warmup)],
      sgkExercises: [...base.sgkExercises, ...tag(custom.sgkExercises)],
    };
  };
})(window);

