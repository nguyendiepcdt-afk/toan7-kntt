/**
 * Chương trình Toán lớp 7 - Bộ sách Kết nối tri thức với cuộc sống (Tập 1 & Tập 2)
 * Gồm 10 Chương, 37 Bài học với Lý thuyết chuẩn SGK (KaTeX) và Bài tập trắc nghiệm.
 */
(function (global) {
  function q(question, options, correctIndex, explanation) {
    return { question, options, correctIndex, explanation };
  }

  const CURRICULUM = [
    // ================= TẬP 1 =================
    {
      id: 'ch1',
      volume: 1,
      title: 'Chương I: Số hữu tỉ',
      icon: '🔢',
      color: 'from-blue-500 to-indigo-600',
      lessons: [
        {
          id: 'b1',
          title: 'Bài 1: Tập hợp các số hữu tỉ',
          summary: 'Khái niệm số hữu tỉ, cách biểu diễn trên trục số và so sánh hai số hữu tỉ.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Khái niệm số hữu tỉ</h4>
                <p><strong>Số hữu tỉ</strong> là số viết được dưới dạng phân số $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z}$ và $b \\neq 0$.</p>
                <p class="mt-1">Tập hợp các số hữu tỉ được kí hiệu là $\\mathbb{Q}$.</p>
              </div>
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">2. Thứ tự trong tập hợp số hữu tỉ</h4>
                <p>Với hai số hữu tỉ bất kì $x, y$, ta luôn có hoặc $x = y$, hoặc $x < y$, hoặc $x > y$.</p>
                <p class="mt-1">Số hữu tỉ lớn hơn $0$ gọi là <em>số hữu tỉ dương</em>; nhỏ hơn $0$ gọi là <em>số hữu tỉ âm</em>. Số $0$ không là số hữu tỉ dương cũng không là số hữu tỉ âm.</p>
              </div>
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">Ví dụ minh họa</h4>
                <p>Các số $-2;\\; 0{,}5;\\; 1\\dfrac{2}{3}$ đều là số hữu tỉ vì: $-2 = \\dfrac{-2}{1}$, $0{,}5 = \\dfrac{1}{2}$, $1\\dfrac{2}{3} = \\dfrac{5}{3}$.</p>
                <p class="mt-1">Số đối của $\\dfrac{3}{4}$ là $-\\dfrac{3}{4}$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Kí hiệu tập hợp các số hữu tỉ là gì?', ['$\\mathbb{N}$', '$\\mathbb{Z}$', '$\\mathbb{Q}$', '$\\mathbb{R}$'], 2, 'Tập hợp số hữu tỉ kí hiệu là $\\mathbb{Q}$.'),
            q('Số đối của số hữu tỉ $-\\dfrac{5}{7}$ là:', ['$\\dfrac{5}{7}$', '$-\\dfrac{7}{5}$', '$\\dfrac{7}{5}$', '$-\\dfrac{5}{7}$'], 0, 'Số đối của $-\\dfrac{5}{7}$ là $\\dfrac{5}{7}$ vì $\\left(-\\dfrac{5}{7}\\right) + \\dfrac{5}{7} = 0$.'),
            q('Trong các số sau, số nào lớn hơn $-\\dfrac{1}{2}$?', ['$-\\dfrac{3}{4}$', '$-1$', '$-\\dfrac{1}{3}$', '$-\\dfrac{5}{6}$'], 2, 'Ta có $-\\dfrac{1}{2} = -\\dfrac{3}{6}$ và $-\\dfrac{1}{3} = -\\dfrac{2}{6}$. Vì $-2 > -3$ nên $-\\dfrac{1}{3} > -\\dfrac{1}{2}$.'),
          ],
        },
        {
          id: 'b2',
          title: 'Bài 2: Cộng, trừ, nhân, chia số hữu tỉ',
          summary: 'Quy tắc cộng, trừ, nhân, chia số hữu tỉ và các tính chất giao hoán, kết hợp, phân phối.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Cộng và trừ hai số hữu tỉ</h4>
                <p>Viết hai số hữu tỉ dưới dạng hai phân số có cùng mẫu dương: $x = \\dfrac{a}{m},\\; y = \\dfrac{b}{m}$ ($m > 0$).</p>
                $$x + y = \\dfrac{a + b}{m}, \\qquad x - y = \\dfrac{a - b}{m}$$
              </div>
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">2. Nhân và chia hai số hữu tỉ</h4>
                <p>Với $x = \\dfrac{a}{b}$ và $y = \\dfrac{c}{d}$ ($b, d \\neq 0$):</p>
                $$x \\cdot y = \\dfrac{a \\cdot c}{b \\cdot d}, \\qquad x : y = \\dfrac{a}{b} \\cdot \\dfrac{d}{c} = \\dfrac{a \\cdot d}{b \\cdot c} \\quad (y \\neq 0)$$
              </div>
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">Ví dụ tính nhanh</h4>
                <p>$\\dfrac{3}{7} \\cdot \\left(-\\dfrac{5}{9}\\right) + \\dfrac{3}{7} \\cdot \\left(-\\dfrac{4}{9}\\right) = \\dfrac{3}{7} \\cdot \\left(-\\dfrac{5}{9} - \\dfrac{4}{9}\\right) = \\dfrac{3}{7} \\cdot (-1) = -\\dfrac{3}{7}$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Kết quả của phép tính $\\dfrac{-1}{4} + \\dfrac{3}{4}$ là:', ['$\\dfrac{1}{2}$', '$1$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{4}$'], 0, '$\\dfrac{-1}{4} + \\dfrac{3}{4} = \\dfrac{-1+3}{4} = \\dfrac{2}{4} = \\dfrac{1}{2}$.'),
            q('Kết quả của phép tính $\\left(-\\dfrac{2}{3}\\right) \\cdot \\dfrac{9}{4}$ là:', ['$\\dfrac{3}{2}$', '$-\\dfrac{3}{2}$', '$-\\dfrac{2}{3}$', '$\\dfrac{6}{7}$'], 1, '$\\dfrac{-2 \\cdot 9}{3 \\cdot 4} = \\dfrac{-18}{12} = -\\dfrac{3}{2}$.'),
            q('Thương của phép chia $\\dfrac{3}{5} : \\left(-\\dfrac{6}{5}\\right)$ là:', ['$2$', '$-2$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$'], 2, '$\\dfrac{3}{5} \\cdot \\left(-\\dfrac{5}{6}\\right) = -\\dfrac{3}{6} = -\\dfrac{1}{2}$.'),
          ],
        },
        {
          id: 'b3',
          title: 'Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ',
          summary: 'Định nghĩa lũy thừa, tích và thương hai lũy thừa cùng cơ số, lũy thừa của lũy thừa.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">1. Định nghĩa</h4>
                <p>Với $x \\in \\mathbb{Q}, n \\in \\mathbb{N}, n > 1$: $x^n = \\underbrace{x \\cdot x \\cdots x}_{n \\text{ thừa số}}$.</p>
                <p class="mt-1">Quy ước: $x^1 = x$; $x^0 = 1$ (với $x \\neq 0$).</p>
              </div>
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">2. Các công thức cần nhớ</h4>
                <ul class="list-disc pl-5 space-y-1">
                  <li>Nhân cùng cơ số: $x^m \\cdot x^n = x^{m+n}$</li>
                  <li>Chia cùng cơ số: $x^m : x^n = x^{m-n}$ ($x \\neq 0, m \\ge n$)</li>
                  <li>Lũy thừa của lũy thừa: $(x^m)^n = x^{m \\cdot n}$</li>
                </ul>
              </div>
            </div>
          `,
          quiz: [
            q('Giá trị của $\\left(-\\dfrac{1}{2}\\right)^3$ là:', ['$\\dfrac{1}{8}$', '$-\\dfrac{1}{8}$', '$-\\dfrac{1}{6}$', '$\\dfrac{3}{2}$'], 1, '$\\left(-\\dfrac{1}{2}\\right)^3 = \\dfrac{(-1)^3}{2^3} = -\\dfrac{1}{8}$.'),
            q('Viết gọn tích $5^4 \\cdot 5^3$ dưới dạng một lũy thừa:', ['$5^{12}$', '$25^7$', '$5^7$', '$5^1$'], 2, 'Áp dụng $x^m \\cdot x^n = x^{m+n}$, ta có $5^4 \\cdot 5^3 = 5^{4+3} = 5^7$.'),
            q('Giá trị của $(2^3)^2$ là:', ['$2^5 = 32$', '$2^6 = 64$', '$2^9 = 512$', '$6^2 = 36$'], 1, '$(2^3)^2 = 2^{3 \\cdot 2} = 2^6 = 64$.'),
          ],
        },
        {
          id: 'b4',
          title: 'Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế',
          summary: 'Thứ tự ưu tiên phép tính có dấu ngoặc và quy tắc chuyển vế đổi dấu.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Thứ tự thực hiện phép tính</h4>
                <p>Không ngoặc: <strong>Lũy thừa $\\rightarrow$ Nhân, chia $\\rightarrow$ Cộng, trừ</strong>.</p>
                <p class="mt-1">Có ngoặc: <strong>Ngoặc tròn $( ) \\rightarrow$ Ngoặc vuông $[ ] \\rightarrow$ Ngoặc nhọn $\\{ \\}$</strong>.</p>
              </div>
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">2. Quy tắc chuyển vế</h4>
                <p>Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải <strong>đổi dấu</strong> số hạng đó ($+$ thành $-$, $-$ thành $+$):</p>
                $$x + y = z \\implies x = z - y$$
              </div>
            </div>
          `,
          quiz: [
            q('Tìm $x$ biết $x + \\dfrac{1}{3} = \\dfrac{2}{3}$:', ['$x = 1$', '$x = \\dfrac{1}{3}$', '$x = -\\dfrac{1}{3}$', '$x = \\dfrac{2}{9}$'], 1, 'Chuyển $\\dfrac{1}{3}$ sang vế phải và đổi dấu: $x = \\dfrac{2}{3} - \\dfrac{1}{3} = \\dfrac{1}{3}$.'),
            q('Giá trị của biểu thức $2 + 3 \\cdot 2^2$ là:', ['$20$', '$14$', '$36$', '$10$'], 1, 'Thực hiện lũy thừa trước: $2^2 = 4$, sau đó nhân: $3 \\cdot 4 = 12$, cuối cùng cộng: $2 + 12 = 14$.'),
            q('Tìm $x$ biết $x - \\dfrac{3}{4} = -\\dfrac{1}{4}$:', ['$x = \\dfrac{1}{2}$', '$x = -1$', '$x = -\\dfrac{1}{2}$', '$x = 1$'], 0, '$x = -\\dfrac{1}{4} + \\dfrac{3}{4} = \\dfrac{2}{4} = \\dfrac{1}{2}$.'),
          ],
        },
      ],
    },
    {
      id: 'ch2',
      volume: 1,
      title: 'Chương II: Số thực',
      icon: '📐',
      color: 'from-emerald-500 to-teal-600',
      lessons: [
        {
          id: 'b5',
          title: 'Bài 5: Làm quen với số thập phân vô hạn tuần hoàn',
          summary: 'Phân biệt số thập phân hữu hạn và số thập phân vô hạn tuần hoàn, làm tròn số.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">1. Số thập phân vô hạn tuần hoàn</h4>
                <p>Mỗi số hữu tỉ đều biểu diễn được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.</p>
                <p class="mt-1">Ví dụ: $\\dfrac{1}{3} = 0{,}333... = 0{,}(3)$ có chu kì là $3$; $\\dfrac{5}{11} = 0{,}(45)$ có chu kì là $45$.</p>
              </div>
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">2. Làm tròn số thập phân</h4>
                <p>Nếu chữ số đầu tiên bỏ đi nhỏ hơn $5$ thì giữ nguyên; nếu lớn hơn hoặc bằng $5$ thì cộng thêm $1$ vào chữ số hàng làm tròn.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Viết gọn số thập phân vô hạn tuần hoàn $0{,}151515...$:', ['$0{,}(1)$', '$0{,}(15)$', '$0{,}1(5)$', '$0{,}15$'], 1, 'Chữ số lặp lại mãi là cụm $15$, nên viết gọn là $0{,}(15)$.'),
            q('Phân số nào viết được dưới dạng số thập phân hữu hạn?', ['$\\dfrac{1}{3}$', '$\\dfrac{2}{7}$', '$\\dfrac{3}{4}$', '$\\dfrac{5}{6}$'], 2, '$\\dfrac{3}{4} = 0{,}75$ là số thập phân hữu hạn.'),
            q('Làm tròn số $3{,}146$ đến hàng phần trăm ta được:', ['$3{,}14$', '$3{,}15$', '$3{,}1$', '$3{,}2$'], 1, 'Chữ số hàng phần nghìn là $6 \\ge 5$ nên tăng hàng phần trăm từ $4$ lên $5$, được $3{,}15$.'),
          ],
        },
        {
          id: 'b6',
          title: 'Bài 6: Số vô tỉ. Căn bậc hai số học',
          summary: 'Khái niệm số vô tỉ và căn bậc hai số học của một số không âm.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">1. Số vô tỉ</h4>
                <p><strong>Số vô tỉ</strong> là số viết được dưới dạng số thập phân vô hạn không tuần hoàn. Tập hợp số vô tỉ kí hiệu là $\\mathbb{I}$.</p>
                <p class="mt-1">Ví dụ: $\\pi \\approx 3{,}1415926...$, $\\sqrt{2} \\approx 1{,}4142135...$</p>
              </div>
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">2. Căn bậc hai số học</h4>
                <p>Căn bậc hai số học của một số $a$ không âm ($a \\ge 0$), kí hiệu là $\\sqrt{a}$, là số $x$ không âm sao cho $x^2 = a$.</p>
                $$\\sqrt{9} = 3 \\text{ vì } 3 \\ge 0 \\text{ và } 3^2 = 9$$
              </div>
            </div>
          `,
          quiz: [
            q('Căn bậc hai số học của $49$ là:', ['$-7$', '$7$', '$\\pm 7$', '$24{,}5$'], 1, 'Căn bậc hai số học luôn không âm: $\\sqrt{49} = 7$ vì $7 \\ge 0$ và $7^2 = 49$.'),
            q('Giá trị của $\\sqrt{0{,}25}$ là:', ['$0{,}5$', '$0{,}05$', '$5$', '$0{,}125$'], 0, 'Vì $0{,}5^2 = 0{,}25$ và $0{,}5 \\ge 0$ nên $\\sqrt{0{,}25} = 0{,}5$.'),
            q('Số nào sau đây là số vô tỉ?', ['$\\dfrac{2}{5}$', '$\\sqrt{16}$', '$\\sqrt{5}$', '$0{,}(3)$'], 2, '$\\sqrt{16} = 4$ là số hữu tỉ, còn $\\sqrt{5}$ là số thập phân vô hạn không tuần hoàn nên là số vô tỉ.'),
          ],
        },
        {
          id: 'b7',
          title: 'Bài 7: Tập hợp các số thực',
          summary: 'Tập hợp số thực ℝ, trục số thực và giá trị tuyệt đối của một số thực.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">1. Tập hợp số thực $\\mathbb{R}$</h4>
                <p>Số hữu tỉ và số vô tỉ được gọi chung là <strong>số thực</strong>. Tập hợp số thực kí hiệu là $\\mathbb{R}$.</p>
                <p class="mt-1">Mỗi số thực đều được biểu diễn bởi một điểm trên trục số và ngược lại.</p>
              </div>
              <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
                <h4 class="font-bold text-rose-900 mb-1.5">2. Giá trị tuyệt đối của một số thực</h4>
                <p>Khoảng cách từ điểm $x$ trên trục số đến gốc $O$ là giá trị tuyệt đối của $x$, kí hiệu $|x|$:</p>
                $$|x| = \\begin{cases} x & \\text{nếu } x \\ge 0 \\\\ -x & \\text{nếu } x < 0 \\end{cases}$$
              </div>
            </div>
          `,
          quiz: [
            q('Giá trị của $|-3{,}5|$ là:', ['$-3{,}5$', '$3{,}5$', '$0$', '$3$'], 1, 'Giá trị tuyệt đối của một số âm là số đối của nó: $|-3{,}5| = 3{,}5$.'),
            q('Tìm $x$ biết $|x| = 4$:', ['$x = 4$', '$x = -4$', '$x = 4$ hoặc $x = -4$', '$x = 2$'], 2, 'Cả $4$ và $-4$ đều cách gốc $O$ một khoảng bằng $4$.'),
            q('Phát biểu nào đúng?', ['$\\mathbb{Q} \\subset \\mathbb{R}$', '$\\mathbb{R} \\subset \\mathbb{Q}$', '$\\sqrt{2} \\in \\mathbb{Q}$', '$|-5| = -5$'], 0, 'Mọi số hữu tỉ đều là số thực nên $\\mathbb{Q} \\subset \\mathbb{R}$.'),
          ],
        },
      ],
    },
    {
      id: 'ch3',
      volume: 1,
      title: 'Chương III: Góc và đường thẳng song song',
      icon: '📏',
      color: 'from-cyan-500 to-blue-600',
      lessons: [
        {
          id: 'b8',
          title: 'Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc',
          summary: 'Hai góc kề bù, hai góc đối đỉnh và tính chất tia phân giác.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-cyan-50/80 border border-cyan-200/80 p-4">
                <h4 class="font-bold text-cyan-900 mb-1.5">1. Hai góc kề bù &amp; Hai góc đối đỉnh</h4>
                <p><strong>Hai góc kề bù</strong> là hai góc vừa kề nhau, vừa bù nhau. Tổng số đo của hai góc kề bù bằng $180^\\circ$.</p>
                <p class="mt-1"><strong>Hai góc đối đỉnh</strong> thì bằng nhau.</p>
              </div>
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">2. Tia phân giác của một góc</h4>
                <p>Tia $Oz$ nằm giữa hai cạnh của $\\widehat{xOy}$ và tạo với hai cạnh ấy hai góc bằng nhau gọi là tia phân giác của $\\widehat{xOy}$:</p>
                $$\\widehat{xOz} = \\widehat{zOy} = \\dfrac{\\widehat{xOy}}{2}$$
              </div>
            </div>
          `,
          quiz: [
            q('Hai góc kề bù có tổng số đo bằng bao nhiêu?', ['$90^\\circ$', '$180^\\circ$', '$360^\\circ$', '$120^\\circ$'], 1, 'Tổng số đo của hai góc kề bù luôn bằng $180^\\circ$.'),
            q('Cho $\\widehat{xOy} = 80^\\circ$ và $Oz$ là tia phân giác của $\\widehat{xOy}$. Số đo $\\widehat{xOz}$ là:', ['$160^\\circ$', '$40^\\circ$', '$80^\\circ$', '$20^\\circ$'], 1, '$\\widehat{xOz} = \\dfrac{80^\\circ}{2} = 40^\\circ$.'),
            q('Góc đối đỉnh với một góc có số đo $65^\\circ$ thì có số đo bằng:', ['$25^\\circ$', '$115^\\circ$', '$65^\\circ$', '$130^\\circ$'], 2, 'Hai góc đối đỉnh luôn bằng nhau nên góc đó cũng bằng $65^\\circ$.'),
          ],
        },
        {
          id: 'b9',
          title: 'Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết',
          summary: 'Góc so le trong, góc đồng vị và dấu hiệu nhận biết hai đường thẳng song song.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">Dấu hiệu nhận biết hai đường thẳng song song</h4>
                <p>Nếu đường thẳng $c$ cắt hai đường thẳng $a, b$ và trong các góc tạo thành có:</p>
                <ul class="list-disc pl-5 mt-1 space-y-1">
                  <li>Một cặp <strong>góc so le trong bằng nhau</strong>, hoặc</li>
                  <li>Một cặp <strong>góc đồng vị bằng nhau</strong></li>
                </ul>
                <p class="mt-1">thì $a$ và $b$ song song với nhau (kí hiệu $a \\parallel b$).</p>
              </div>
            </div>
          `,
          quiz: [
            q('Đường thẳng $c$ cắt $a$ và $b$ tạo thành một cặp góc so le trong đều bằng $50^\\circ$. Kết luận nào đúng?', ['$a \\perp b$', '$a \\parallel b$', '$a$ trùng $b$', 'Không kết luận được'], 1, 'Có một cặp góc so le trong bằng nhau nên $a \\parallel b$.'),
            q('Kí hiệu hai đường thẳng $a$ và $b$ song song là:', ['$a \\perp b$', '$a \\parallel b$', '$a \\equiv b$', '$a \\cap b$'], 1, 'Kí hiệu song song là $\\parallel$.'),
            q('Nếu hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng:', ['Cắt nhau', 'Vuông góc với nhau', 'Song song với nhau', 'Trùng nhau'], 2, 'Hai góc đồng vị đều bằng $90^\\circ$ nên hai đường thẳng đó song song với nhau.'),
          ],
        },
        {
          id: 'b10',
          title: 'Bài 10: Tiên đề Euclid. Tính chất của hai đường thẳng song song',
          summary: 'Nội dung tiên đề Euclid và tính chất khi một đường thẳng cắt hai đường thẳng song song.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">1. Tiên đề Euclid</h4>
                <p>Qua một điểm ở ngoài một đường thẳng, <strong>chỉ có một</strong> đường thẳng song song với đường thẳng đó.</p>
              </div>
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">2. Tính chất hai đường thẳng song song</h4>
                <p>Nếu một đường thẳng cắt hai đường thẳng song song thì:</p>
                <ul class="list-disc pl-5 mt-1 space-y-1">
                  <li>Hai góc so le trong bằng nhau;</li>
                  <li>Hai góc đồng vị bằng nhau.</li>
                </ul>
              </div>
            </div>
          `,
          quiz: [
            q('Qua một điểm nằm ngoài đường thẳng $d$, có bao nhiêu đường thẳng song song với $d$?', ['Vô số', '2', '1', '0'], 2, 'Theo tiên đề Euclid, chỉ có duy nhất $1$ đường thẳng.'),
            q('Cho $a \\parallel b$, đường thẳng $c$ cắt $a, b$ tạo thành $\\widehat{A_1} = 110^\\circ$. Góc đồng vị $\\widehat{B_1}$ với $\\widehat{A_1}$ bằng:', ['$70^\\circ$', '$110^\\circ$', '$90^\\circ$', '$55^\\circ$'], 1, 'Vì $a \\parallel b$ nên hai góc đồng vị bằng nhau: $\\widehat{B_1} = \\widehat{A_1} = 110^\\circ$.'),
            q('Nếu $c \\perp a$ và $a \\parallel b$ thì:', ['$c \\parallel b$', '$c \\perp b$', '$c$ trùng $b$', '$c$ không cắt $b$'], 1, 'Một đường thẳng vuông góc với một trong hai đường thẳng song song thì cũng vuông góc với đường thẳng kia.'),
          ],
        },
        {
          id: 'b11',
          title: 'Bài 11: Định lí và chứng minh định lí',
          summary: 'Cấu trúc giả thiết, kết luận của định lí và cách chứng minh định lí.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">Giả thiết (GT) và Kết luận (KL)</h4>
                <p>Định lí thường được phát biểu dưới dạng "Nếu ... thì ...":</p>
                <ul class="list-disc pl-5 mt-1 space-y-1">
                  <li>Phần nằm giữa "Nếu" và "thì" là <strong>Giả thiết (GT)</strong>.</li>
                  <li>Phần nằm sau từ "thì" là <strong>Kết luận (KL)</strong>.</li>
                </ul>
                <p class="mt-2"><em>Chứng minh định lí</em> là dùng lập luận để từ giả thiết và các khẳng định đúng suy ra kết luận.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Trong định lí "Nếu hai góc đối đỉnh thì chúng bằng nhau", phần Giả thiết là:', ['Hai góc bằng nhau', 'Hai góc đối đỉnh', 'Hai góc kề bù', 'Hai góc nhọn'], 1, 'Phần sau "Nếu" trước "thì" là giả thiết: "Hai góc đối đỉnh".'),
            q('Trong định lí "Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì chúng song song với nhau", Kết luận là:', ['Hai đường thẳng phân biệt', 'Cùng song song với đường thẳng thứ ba', 'Chúng song song với nhau', 'Chúng vuông góc'], 2, 'Phần sau từ "thì" là kết luận: "Chúng song song với nhau".'),
            q('Định lí là một khẳng định được suy ra từ:', ['Đo đạc bằng thước', 'Phỏng đoán cảm tính', 'Những khẳng định đúng đã biết bằng suy luận', 'Vẽ hình minh họa'], 2, 'Định lí phải được chứng minh bằng suy luận logic từ giả thiết và các khẳng định đúng đã biết.'),
          ],
        },
      ],
    },
    {
      id: 'ch4',
      volume: 1,
      title: 'Chương IV: Tam giác bằng nhau',
      icon: '🔺',
      color: 'from-orange-500 to-rose-500',
      lessons: [
        {
          id: 'b12',
          title: 'Bài 12: Tổng các góc trong một tam giác',
          summary: 'Định lí tổng ba góc trong một tam giác bằng 180° và góc ngoài tam giác.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-orange-50/80 border border-orange-200/80 p-4">
                <h4 class="font-bold text-orange-900 mb-1.5">1. Tổng ba góc của một tam giác</h4>
                <p>Tổng ba góc của một tam giác bằng $180^\\circ$:</p>
                $$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$$
              </div>
              <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
                <h4 class="font-bold text-rose-900 mb-1.5">2. Tam giác vuông &amp; Góc ngoài</h4>
                <p>Trong tam giác vuông, hai góc nhọn phụ nhau (tổng bằng $90^\\circ$).</p>
                <p class="mt-1">Mỗi góc ngoài của một tam giác bằng tổng hai góc trong không kề với nó.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $\\triangle ABC$ có $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 60^\\circ$. Số đo $\\widehat{C}$ là:', ['$60^\\circ$', '$70^\\circ$', '$80^\\circ$', '$90^\\circ$'], 1, '$\\widehat{C} = 180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$.'),
            q('Tam giác vuông có một góc nhọn bằng $35^\\circ$ thì góc nhọn còn lại bằng:', ['$45^\\circ$', '$55^\\circ$', '$65^\\circ$', '$145^\\circ$'], 1, 'Hai góc nhọn trong tam giác vuông có tổng $90^\\circ$: $90^\\circ - 35^\\circ = 55^\\circ$.'),
            q('Một tam giác có thể có nhiều nhất bao nhiêu góc tù?', ['0', '1', '2', '3'], 1, 'Vì góc tù lớn hơn $90^\\circ$ nên tổng 2 góc tù đã lớn hơn $180^\\circ$, do đó chỉ có tối đa $1$ góc tù.'),
          ],
        },
        {
          id: 'b13',
          title: 'Bài 13: Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất (c.c.c)',
          summary: 'Định nghĩa hai tam giác bằng nhau và trường hợp cạnh - cạnh - cạnh.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Hai tam giác bằng nhau</h4>
                <p>$\\triangle ABC = \\triangle A'B'C'$ nếu các cạnh tương ứng bằng nhau ($AB = A'B', BC = B'C', CA = C'A'$) và các góc tương ứng bằng nhau ($\\widehat{A} = \\widehat{A'}, \\widehat{B} = \\widehat{B'}, \\widehat{C} = \\widehat{C'}$).</p>
              </div>
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">2. Trường hợp cạnh - cạnh - cạnh (c.c.c)</h4>
                <p>Nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $\\triangle ABC = \\triangle DEF$. Biết $AB = 5\\text{ cm}$, $\\widehat{E} = 70^\\circ$. Khẳng định nào đúng?', ['$DE = 5\\text{ cm}$', '$DF = 5\\text{ cm}$', '$\\widehat{A} = 70^\\circ$', '$\\widehat{C} = 70^\\circ$'], 0, 'Đỉnh $A$ tương ứng $D$, $B$ tương ứng $E$ nên $DE = AB = 5\\text{ cm}$ và $\\widehat{B} = \\widehat{E} = 70^\\circ$.'),
            q('Để chứng minh $\\triangle MNP = \\triangle HIK$ theo trường hợp c.c.c, biết $MN = HI$ và $NP = IK$, cần thêm điều kiện:', ['$\\widehat{N} = \\widehat{I}$', '$MP = HK$', '$\\widehat{M} = \\widehat{H}$', '$MP = HI$'], 1, 'Cặp cạnh tương ứng thứ ba là $MP = HK$.'),
            q('Cho $\\triangle ABC = \\triangle PQR$. Chu vi $\\triangle ABC$ bằng $24\\text{ cm}$ thì chu vi $\\triangle PQR$ bằng:', ['$12\\text{ cm}$', '$24\\text{ cm}$', '$48\\text{ cm}$', '$8\\text{ cm}$'], 1, 'Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau nên chu vi bằng nhau ($24\\text{ cm}$).'),
          ],
        },
        {
          id: 'b14',
          title: 'Bài 14: Trường hợp bằng nhau thứ hai và thứ ba (c.g.c, g.c.g)',
          summary: 'Trường hợp cạnh - góc - cạnh (c.g.c) và góc - cạnh - góc (g.c.g).',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">1. Trường hợp c.g.c</h4>
                <p>Nếu hai cạnh và <strong>góc xen giữa</strong> của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau.</p>
              </div>
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">2. Trường hợp g.c.g</h4>
                <p>Nếu một cạnh và <strong>hai góc kề</strong> của tam giác này bằng một cạnh và hai góc kề của tam giác kia thì hai tam giác đó bằng nhau.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Trong trường hợp bằng nhau c.g.c, góc được xét phải ở vị trí nào?', ['Góc đối diện cạnh lớn nhất', 'Góc xen giữa hai cạnh đó', 'Góc bất kì', 'Góc tù'], 1, 'Góc phải nằm xen giữa hai cặp cạnh bằng nhau.'),
            q('Cho $\\triangle ABC$ và $\\triangle DEF$ có $BC = EF$, $\\widehat{B} = \\widehat{E}$. Cần thêm điều kiện nào để bằng nhau theo g.c.g?', ['$\\widehat{A} = \\widehat{D}$', '$\\widehat{C} = \\widehat{F}$', '$AB = DE$', '$AC = DF$'], 1, 'Hai góc kề cạnh $BC$ là $\\widehat{B}$ và $\\widehat{C}$, tương ứng với $\\widehat{E}$ và $\\widehat{F}$.'),
            q('Cho $\\triangle ABC$ và $\\triangle MNP$ có $AB = MN$, $AC = MP$. Để bằng nhau theo c.g.c cần thêm:', ['$\\widehat{B} = \\widehat{N}$', '$\\widehat{A} = \\widehat{M}$', '$\\widehat{C} = \\widehat{P}$', '$BC = MN$'], 1, 'Góc xen giữa $AB$ và $AC$ là $\\widehat{A}$, tương ứng $\\widehat{M}$.'),
          ],
        },
        {
          id: 'b15',
          title: 'Bài 15: Các trường hợp bằng nhau của tam giác vuông',
          summary: 'Các trường hợp bằng nhau đặc biệt: cạnh huyền - góc nhọn và cạnh huyền - cạnh góc vuông.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
                <h4 class="font-bold text-rose-900 mb-1.5">Hai trường hợp đặc biệt của tam giác vuông</h4>
                <ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Cạnh huyền - góc nhọn:</strong> Nếu cạnh huyền và một góc nhọn của tam giác vuông này bằng cạnh huyền và một góc nhọn của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.</li>
                  <li><strong>Cạnh huyền - cạnh góc vuông:</strong> Nếu cạnh huyền và một cạnh góc vuông của tam giác vuông này bằng cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.</li>
                </ul>
              </div>
            </div>
          `,
          quiz: [
            q('Hai tam giác vuông có cạnh huyền bằng nhau và một góc nhọn bằng nhau thì bằng nhau theo trường hợp:', ['c.c.c', 'Cạnh huyền - góc nhọn', 'Cạnh huyền - cạnh góc vuông', 'c.g.c'], 1, 'Đó là trường hợp Cạnh huyền - góc nhọn.'),
            q('Cho $\\triangle ABC$ vuông tại $A$ và $\\triangle DEF$ vuông tại $D$ có $BC = EF$, $AB = DE$. Hai tam giác bằng nhau theo:', ['Cạnh huyền - cạnh góc vuông', 'Hai cạnh góc vuông', 'Góc - cạnh - góc', 'Cạnh huyền - góc nhọn'], 0, '$BC, EF$ là hai cạnh huyền; $AB, DE$ là hai cạnh góc vuông.'),
            q('Hai tam giác vuông có hai cạnh góc vuông tương ứng bằng nhau thì bằng nhau theo:', ['c.g.c (hai cạnh góc vuông)', 'c.c.c', 'g.c.g', 'Cạnh huyền - góc nhọn'], 0, 'Góc vuông xen giữa hai cạnh góc vuông nên bằng nhau theo c.g.c.'),
          ],
        },
        {
          id: 'b16',
          title: 'Bài 16: Tam giác cân. Đường trung trực của đoạn thẳng',
          summary: 'Tính chất tam giác cân, tam giác đều và đường trung trực của đoạn thẳng.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">1. Tam giác cân</h4>
                <p>Tam giác cân là tam giác có hai cạnh bằng nhau. Trong một tam giác cân, <strong>hai góc ở đáy bằng nhau</strong>.</p>
                <p class="mt-1">Tam giác đều có ba cạnh bằng nhau và ba góc đều bằng $60^\\circ$.</p>
              </div>
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">2. Đường trung trực của đoạn thẳng</h4>
                <p>Đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó gọi là <strong>đường trung trực</strong>. Mọi điểm nằm trên đường trung trực đều cách đều hai đầu mút của đoạn thẳng đó.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $\\triangle ABC$ cân tại $A$, biết $\\widehat{A} = 40^\\circ$. Số đo góc đáy $\\widehat{B}$ là:', ['$40^\\circ$', '$70^\\circ$', '$140^\\circ$', '$50^\\circ$'], 1, '$\\widehat{B} = \\widehat{C} = \\dfrac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.'),
            q('Mỗi góc của một tam giác đều có số đo bằng:', ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$30^\\circ$'], 1, 'Tam giác đều có 3 góc bằng nhau nên mỗi góc bằng $180^\\circ : 3 = 60^\\circ$.'),
            q('Điểm $M$ nằm trên đường trung trực của đoạn thẳng $AB$. Biết $MA = 6\\text{ cm}$, độ dài $MB$ là:', ['$3\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$', '$9\\text{ cm}$'], 1, 'Điểm thuộc đường trung trực cách đều hai đầu mút nên $MB = MA = 6\\text{ cm}$.'),
          ],
        },
      ],
    },
    {
      id: 'ch5',
      volume: 1,
      title: 'Chương V: Thu thập và biểu diễn dữ liệu',
      icon: '📊',
      color: 'from-emerald-500 to-green-600',
      lessons: [
        {
          id: 'b17',
          title: 'Bài 17: Thu thập và phân loại dữ liệu',
          summary: 'Phân biệt dữ liệu là số (số liệu) và dữ liệu không phải là số, tính đại diện.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">Phân loại dữ liệu</h4>
                <ul class="list-disc pl-5 space-y-1">
                  <li><strong>Dữ liệu là số (số liệu):</strong> Chiều cao, cân nặng, điểm kiểm tra, số học sinh...</li>
                  <li><strong>Dữ liệu không phải là số:</strong> Tên môn học yêu thích, xếp loại học lực (Tốt, Khá, Đạt), quê quán...</li>
                </ul>
                <p class="mt-2">Khi thu thập dữ liệu cần đảm bảo tính hợp lí và tính đại diện.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Dữ liệu nào sau đây là số liệu?', ['Màu sắc yêu thích', 'Số sách đọc trong tháng', 'Tên các bạn trong tổ', 'Môn thể thao ưa thích'], 1, 'Số sách đọc trong tháng biểu diễn bằng các con số nên là số liệu.'),
            q('Muốn khảo sát món ăn ưa thích của học sinh toàn trường, cách nào đảm bảo tính đại diện nhất?', ['Chỉ hỏi học sinh lớp 7A', 'Chỉ hỏi đội bóng rổ', 'Chọn ngẫu nhiên học sinh ở tất cả các khối lớp', 'Chỉ hỏi các bạn ngồi bàn đầu'], 2, 'Chọn ngẫu nhiên ở tất cả các khối lớp giúp mẫu mang tính đại diện cao.'),
            q('Xếp loại học lực (Tốt, Khá, Đạt, Chưa đạt) thuộc loại dữ liệu nào?', ['Số liệu liên tục', 'Dữ liệu không phải là số', 'Số nguyên âm', 'Phân số'], 1, 'Đây là dữ liệu dạng chữ/phân loại, không phải số liệu.'),
          ],
        },
        {
          id: 'b18',
          title: 'Bài 18: Biểu đồ hình quạt tròn',
          summary: 'Đọc và phân tích tỉ lệ phần trăm trên biểu đồ hình quạt tròn.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-green-50/80 border border-green-200/80 p-4">
                <h4 class="font-bold text-green-900 mb-1.5">Đặc điểm biểu đồ hình quạt tròn</h4>
                <p>Biểu đồ hình quạt tròn dùng để biểu diễn tỉ lệ phần trăm của từng thành phần so với toàn thể (tổng bằng $100\\%$).</p>
                <p class="mt-1">Cả hình tròn tương ứng $360^\\circ$ ($100\\%$), vậy $1\\%$ tương ứng góc ở tâm $3{,}6^\\circ$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Tổng các tỉ lệ phần trăm của các hình quạt trong một biểu đồ hình quạt tròn luôn bằng:', ['$50\\%$', '$100\\%$', '$180\\%$', '$360\\%$'], 1, 'Tổng các thành phần tạo thành toàn thể nên luôn bằng $100\\%$.'),
            q('Một lớp có $40$ học sinh, tỉ lệ thích môn Toán là $45\\%$. Số học sinh thích môn Toán là:', ['$18$', '$20$', '$15$', '$22$'], 0, '$40 \\cdot 45\\% = 40 \\cdot 0{,}45 = 18$ học sinh.'),
            q('Một hình quạt chiếm $25\\%$ biểu đồ thì góc ở tâm của hình quạt đó bằng:', ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'], 2, '$25\\% \\cdot 360^\\circ = 90^\\circ$.'),
          ],
        },
        {
          id: 'b19',
          title: 'Bài 19: Biểu đồ đoạn thẳng',
          summary: 'Đọc và nhận xét xu hướng thay đổi của dữ liệu qua biểu đồ đoạn thẳng.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-teal-50/80 border border-teal-200/80 p-4">
                <h4 class="font-bold text-teal-900 mb-1.5">Ý nghĩa biểu đồ đoạn thẳng</h4>
                <p>Biểu đồ đoạn thẳng dùng để biểu diễn sự thay đổi của một đại lượng theo thời gian (ngày, tháng, năm...).</p>
                <p class="mt-1">Trục ngang biểu diễn các mốc thời gian; trục đứng biểu diễn giá trị của đại lượng.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn:', ['Tỉ lệ phần trăm các loại rác thải', 'Sự thay đổi nhiệt độ các ngày trong tuần', 'Tên các hành tinh', 'Sở thích của 5 bạn'], 1, 'Biểu đồ đoạn thẳng rất phù hợp để thấy xu hướng tăng/giảm theo thời gian.'),
            q('Trên biểu đồ đoạn thẳng, nếu đoạn thẳng nối từ tháng 3 đến tháng 4 đi xuống thì:', ['Giá trị tháng 4 tăng so với tháng 3', 'Giá trị tháng 4 giảm so với tháng 3', 'Giá trị không đổi', 'Không so sánh được'], 1, 'Đoạn thẳng đi xuống thể hiện sự sụt giảm giá trị.'),
            q('Trục nằm ngang của biểu đồ đoạn thẳng thường biểu diễn yếu tố nào?', ['Thời gian', 'Tỉ lệ phần trăm', 'Màu sắc', 'Tên tác giả'], 0, 'Trục hoành (nằm ngang) thường biểu diễn các mốc thời gian.'),
          ],
        },
      ],
    },

    // ================= TẬP 2 =================
    {
      id: 'ch6',
      volume: 2,
      title: 'Chương VI: Tỉ lệ thức và đại lượng tỉ lệ',
      icon: '⚖️',
      color: 'from-violet-500 to-purple-600',
      lessons: [
        {
          id: 'b20',
          title: 'Bài 20: Tỉ lệ thức',
          summary: 'Định nghĩa tỉ lệ thức và tính chất nhân chéo.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-violet-50/80 border border-violet-200/80 p-4">
                <h4 class="font-bold text-violet-900 mb-1.5">1. Định nghĩa</h4>
                <p><strong>Tỉ lệ thức</strong> là đẳng thức của hai tỉ số: $\\dfrac{a}{b} = \\dfrac{c}{d}$.</p>
              </div>
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">2. Tính chất cơ bản</h4>
                <p>Nếu $\\dfrac{a}{b} = \\dfrac{c}{d}$ thì $a \\cdot d = b \\cdot c$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Tìm $x$ trong tỉ lệ thức $\\dfrac{x}{6} = \\dfrac{4}{3}$:', ['$x = 2$', '$x = 8$', '$x = 12$', '$x = 4$'], 1, 'Nhân chéo: $3x = 6 \\cdot 4 = 24 \\implies x = 8$.'),
            q('Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?', ['$\\dfrac{1}{2}$ và $\\dfrac{3}{4}$', '$\\dfrac{2}{5}$ và $\\dfrac{4}{10}$', '$\\dfrac{3}{7}$ và $\\dfrac{6}{21}$', '$\\dfrac{5}{2}$ và $\\dfrac{2}{5}$'], 1, 'Vì $\\dfrac{4}{10} = \\dfrac{2}{5}$ nên $\\dfrac{2}{5} = \\dfrac{4}{10}$.'),
            q('Từ đẳng thức $2 \\cdot 9 = 3 \\cdot 6$, ta suy ra được tỉ lệ thức nào?', ['$\\dfrac{2}{3} = \\dfrac{6}{9}$', '$\\dfrac{2}{9} = \\dfrac{3}{6}$', '$\\dfrac{2}{6} = \\dfrac{9}{3}$', '$\\dfrac{3}{9} = \\dfrac{6}{2}$'], 0, 'Kiểm tra nhân chéo: $2 \\cdot 9 = 3 \\cdot 6 = 18$, đúng với $\\dfrac{2}{3} = \\dfrac{6}{9}$.'),
          ],
        },
        {
          id: 'b21',
          title: 'Bài 21: Tính chất của dãy tỉ số bằng nhau',
          summary: 'Áp dụng tính chất dãy tỉ số bằng nhau để giải toán tìm x, y, z.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">Tính chất dãy tỉ số bằng nhau</h4>
                <p>Từ tỉ lệ thức $\\dfrac{a}{b} = \\dfrac{c}{d}$ suy ra:</p>
                $$\\dfrac{a}{b} = \\dfrac{c}{d} = \\dfrac{a + c}{b + d} = \\dfrac{a - c}{b - d}$$
                <p class="text-xs text-slate-600 mt-1">(Giả thiết các tỉ số đều có nghĩa)</p>
              </div>
            </div>
          `,
          quiz: [
            q('Tìm $x, y$ biết $\\dfrac{x}{2} = \\dfrac{y}{3}$ và $x + y = 15$:', ['$x = 6, y = 9$', '$x = 5, y = 10$', '$x = 3, y = 12$', '$x = 9, y = 6$'], 0, '$\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{x+y}{2+3} = \\dfrac{15}{5} = 3 \\implies x = 6, y = 9$.'),
            q('Tìm $x, y$ biết $\\dfrac{x}{5} = \\dfrac{y}{2}$ và $x - y = 12$:', ['$x = 20, y = 8$', '$x = 15, y = 3$', '$x = 10, y = 4$', '$x = 25, y = 13$'], 0, '$\\dfrac{x}{5} = \\dfrac{y}{2} = \\dfrac{x-y}{5-2} = \\dfrac{12}{3} = 4 \\implies x = 20, y = 8$.'),
            q('Ba cạnh tam giác tỉ lệ với $3; 4; 5$ và chu vi là $24\\text{ cm}$. Cạnh lớn nhất dài:', ['$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$'], 2, 'Tổng số phần: $3+4+5 = 12$. Mỗi phần $24 : 12 = 2\\text{ cm}$. Cạnh lớn nhất: $5 \\cdot 2 = 10\\text{ cm}$.'),
          ],
        },
        {
          id: 'b22',
          title: 'Bài 22: Đại lượng tỉ lệ thuận',
          summary: 'Công thức y = kx và tính chất của hai đại lượng tỉ lệ thuận.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">Đại lượng tỉ lệ thuận</h4>
                <p>Nếu $y = k \\cdot x$ ($k \\neq 0$) thì $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k$.</p>
                <p class="mt-1">Tính chất: $\\dfrac{y_1}{x_1} = \\dfrac{y_2}{x_2} = k$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Biết $y$ tỉ lệ thuận với $x$ theo hệ số $k = 3$. Khi $x = 4$ thì $y$ bằng:', ['$12$', '$\\dfrac{4}{3}$', '$7$', '$\\dfrac{3}{4}$'], 0, '$y = 3 \\cdot 4 = 12$.'),
            q('Mua $5$ quyển vở hết $35\\,000$ đồng. Mua $8$ quyển vở cùng loại hết:', ['$48\\,000$ đồng', '$56\\,000$ đồng', '$64\\,000$ đồng', '$40\\,000$ đồng'], 1, 'Giá $1$ quyển là $7\\,000$ đồng. Vậy $8$ quyển hết $8 \\cdot 7\\,000 = 56\\,000$ đồng.'),
            q('Nếu $y = -2x$ thì $x$ tỉ lệ thuận với $y$ theo hệ số nào?', ['$-2$', '$2$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$'], 2, 'Từ $y = -2x \\implies x = -\\dfrac{1}{2}y$, vậy hệ số là $-\\dfrac{1}{2}$.'),
          ],
        },
        {
          id: 'b23',
          title: 'Bài 23: Đại lượng tỉ lệ nghịch',
          summary: 'Công thức xy = a và tính chất của hai đại lượng tỉ lệ nghịch.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-pink-50/80 border border-pink-200/80 p-4">
                <h4 class="font-bold text-pink-900 mb-1.5">Đại lượng tỉ lệ nghịch</h4>
                <p>Nếu $y = \\dfrac{a}{x}$ hay $x \\cdot y = a$ ($a \\neq 0$) thì $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a$.</p>
                <p class="mt-1">Tính chất: $x_1 y_1 = x_2 y_2 = a$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $x$ và $y$ tỉ lệ nghịch với nhau. Khi $x = 3$ thì $y = 8$. Hệ số tỉ lệ $a$ là:', ['$11$', '$5$', '$24$', '$\\dfrac{8}{3}$'], 2, '$a = x \\cdot y = 3 \\cdot 8 = 24$.'),
            q('$4$ người làm xong một công việc trong $6$ giờ. Nếu có $8$ người (cùng năng suất) thì làm xong trong:', ['$12$ giờ', '$3$ giờ', '$4$ giờ', '$2$ giờ'], 1, 'Số người và thời gian là tỉ lệ nghịch: $8 \\cdot t = 4 \\cdot 6 = 24 \\implies t = 3$ giờ.'),
            q('Công thức nào biểu diễn $y$ tỉ lệ nghịch với $x$?', ['$y = 5x$', '$y = \\dfrac{10}{x}$', '$y = x + 5$', '$y = x^2$'], 1, 'Dạng $y = \\dfrac{a}{x}$ biểu diễn đại lượng tỉ lệ nghịch.'),
          ],
        },
      ],
    },
    {
      id: 'ch7',
      volume: 2,
      title: 'Chương VII: Biểu thức đại số và đa thức một biến',
      icon: '🧮',
      color: 'from-sky-500 to-indigo-600',
      lessons: [
        {
          id: 'b24',
          title: 'Bài 24: Biểu thức đại số',
          summary: 'Khái niệm biểu thức đại số và cách tính giá trị của biểu thức.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-sky-50/80 border border-sky-200/80 p-4">
                <h4 class="font-bold text-sky-900 mb-1.5">Biểu thức đại số</h4>
                <p>Biểu thức gồm các số, các chữ (biến số) và các phép toán cộng, trừ, nhân, chia, nâng lên lũy thừa gọi là <strong>biểu thức đại số</strong>.</p>
                <p class="mt-1">Ví dụ: Chu vi hình chữ nhật có chiều dài $a$, chiều rộng $b$ là $2(a + b)$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Giá trị của biểu thức $3x - 2$ tại $x = 4$ là:', ['$10$', '$14$', '$5$', '$12$'], 0, 'Thay $x = 4$: $3 \\cdot 4 - 2 = 12 - 2 = 10$.'),
            q('Biểu thức biểu thị diện tích hình vuông cạnh $a$ là:', ['$4a$', '$a^2$', '$2a$', '$a + 4$'], 1, 'Diện tích hình vuông cạnh $a$ là $a \\cdot a = a^2$.'),
            q('Giá trị của $x^2 + 2y$ tại $x = -2, y = 3$ là:', ['$2$', '$10$', '$-2$', '$8$'], 1, '$(-2)^2 + 2 \\cdot 3 = 4 + 6 = 10$.'),
          ],
        },
        {
          id: 'b25',
          title: 'Bài 25: Đa thức một biến',
          summary: 'Đơn thức, đa thức một biến, bậc, hệ số cao nhất và nghiệm của đa thức.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Bậc và hệ số của đa thức một biến</h4>
                <p>Bậc của đa thức một biến (khác đa thức không, đã thu gọn) là số mũ lớn nhất của biến trong đa thức đó.</p>
                <p class="mt-1">Ví dụ: $P(x) = 3x^4 - 5x^2 + 7$ có bậc là $4$, hệ số cao nhất là $3$, hệ số tự do là $7$.</p>
              </div>
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">2. Nghiệm của đa thức</h4>
                <p>Nếu tại $x = a$, đa thức $P(x)$ có giá trị bằng $0$ ($P(a) = 0$) thì $a$ là một <strong>nghiệm</strong> của $P(x)$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Bậc của đa thức $P(x) = 2x^3 - 5x^5 + x - 1$ là:', ['$3$', '$5$', '$2$', '$-5$'], 1, 'Số mũ lớn nhất của biến $x$ là $5$, nên bậc của $P(x)$ là $5$.'),
            q('Hệ số tự do của đa thức $Q(x) = 4x^2 - 3x + 9$ là:', ['$4$', '$-3$', '$9$', '$2$'], 2, 'Hạng tử không chứa biến là $9$.'),
            q('Số nào là nghiệm của đa thức $f(x) = 2x - 6$?', ['$x = 2$', '$x = -3$', '$x = 3$', '$x = 6$'], 2, '$f(3) = 2 \\cdot 3 - 6 = 0$, nên $x = 3$ là nghiệm.'),
          ],
        },
        {
          id: 'b26',
          title: 'Bài 26: Phép cộng và phép trừ đa thức một biến',
          summary: 'Cộng, trừ hai đa thức một biến bằng cách nhóm các hạng tử cùng bậc.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-indigo-50/80 border border-indigo-200/80 p-4">
                <h4 class="font-bold text-indigo-900 mb-1.5">Quy tắc cộng, trừ</h4>
                <p>Để cộng (hoặc trừ) hai đa thức một biến, ta sắp xếp chúng theo lũy thừa giảm dần của biến rồi cộng (hoặc trừ) các hạng tử cùng bậc.</p>
                <p class="mt-1">Ví dụ: $(2x^2 + 3x) + (x^2 - x) = 3x^2 + 2x$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Tổng của $P(x) = 3x^2 + 2x - 1$ và $Q(x) = x^2 - 2x + 5$ là:', ['$4x^2 + 4$', '$4x^2 + 4x + 4$', '$3x^2 + 4$', '$4x^2 - 4$'], 0, '$(3+1)x^2 + (2-2)x + (-1+5) = 4x^2 + 4$.'),
            q('Hiệu của $(5x - 3) - (2x + 1)$ là:', ['$3x - 2$', '$3x - 4$', '$7x - 4$', '$3x + 4$'], 1, '$5x - 3 - 2x - 1 = 3x - 4$.'),
            q('Thu gọn đa thức $A(x) = 4x^3 - 2x^3 + 5x$: ', ['$2x^3 + 5x$', '$6x^3 + 5x$', '$2x^6 + 5x$', '$7x^4$'], 0, '$(4 - 2)x^3 + 5x = 2x^3 + 5x$.'),
          ],
        },
        {
          id: 'b27',
          title: 'Bài 27: Phép nhân đa thức một biến',
          summary: 'Nhân đơn thức với đa thức và nhân đa thức với đa thức.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">Quy tắc nhân</h4>
                <p>Nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại:</p>
                $$(A + B)(C + D) = AC + AD + BC + BD$$
              </div>
            </div>
          `,
          quiz: [
            q('Kết quả của phép nhân $2x(x - 3)$ là:', ['$2x^2 - 3$', '$2x^2 - 6x$', '$2x - 6$', '$2x^2 + 6x$'], 1, '$2x \\cdot x - 2x \\cdot 3 = 2x^2 - 6x$.'),
            q('Tích $(x + 2)(x - 2)$ bằng:', ['$x^2 + 4$', '$x^2 - 4$', '$x^2 - 4x + 4$', '$2x$'], 1, '$x^2 - 2x + 2x - 4 = x^2 - 4$.'),
            q('Bậc của tích $(3x^2)(2x^3)$ là:', ['$5$', '$6$', '$1$', '$3$'], 0, '$6x^{2+3} = 6x^5$, có bậc là $5$.'),
          ],
        },
        {
          id: 'b28',
          title: 'Bài 28: Phép chia đa thức một biến',
          summary: 'Chia hết và chia có dư đa thức một biến.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
                <h4 class="font-bold text-rose-900 mb-1.5">Phép chia đa thức</h4>
                <p>Cho hai đa thức $A$ và $B$ ($B \\neq 0$). Luôn tồn tại duy nhất cặp đa thức $Q$ (thương) và $R$ (dư) sao cho:</p>
                $$A = B \\cdot Q + R$$
                <p class="mt-1">Với $R = 0$ (chia hết) hoặc bậc của $R$ nhỏ hơn bậc của $B$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Kết quả của phép chia $(6x^3 - 4x^2) : (2x^2)$ là:', ['$3x - 2$', '$3x^2 - 2$', '$3x - 4$', '$4x - 2$'], 0, '$6x^3 : (2x^2) - 4x^2 : (2x^2) = 3x - 2$.'),
            q('Thương của phép chia $(x^2 - 9) : (x + 3)$ là:', ['$x + 3$', '$x - 3$', '$x - 9$', '$x + 9$'], 1, 'Vì $(x + 3)(x - 3) = x^2 - 9$ nên thương là $x - 3$.'),
            q('Khi chia đa thức $A$ cho đa thức $B$ bậc $2$, đa thức dư $R$ (nếu khác $0$) có bậc tối đa là:', ['$2$', '$1$', '$3$', '$0$'], 1, 'Bậc của đa thức dư luôn nhỏ hơn bậc của đa thức chia ($< 2$), nên tối đa là bậc $1$.'),
          ],
        },
      ],
    },
    {
      id: 'ch8',
      volume: 2,
      title: 'Chương VIII: Làm quen với biến cố và xác suất',
      icon: '🎲',
      color: 'from-fuchsia-500 to-purple-600',
      lessons: [
        {
          id: 'b29',
          title: 'Bài 29: Làm quen với biến cố',
          summary: 'Phân loại biến cố chắc chắn, biến cố không thể và biến cố ngẫu nhiên.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-fuchsia-50/80 border border-fuchsia-200/80 p-4">
                <h4 class="font-bold text-fuchsia-900 mb-1.5">Ba loại biến cố</h4>
                <ul class="list-disc pl-5 space-y-1">
                  <li><strong>Biến cố chắc chắn:</strong> Luôn xảy ra (ví dụ: Mặt Trời mọc ở hướng Đông).</li>
                  <li><strong>Biến cố không thể:</strong> Không bao giờ xảy ra (ví dụ: Gieo xúc xắc $6$ mặt ra số $7$).</li>
                  <li><strong>Biến cố ngẫu nhiên:</strong> Có thể xảy ra hoặc không xảy ra.</li>
                </ul>
              </div>
            </div>
          `,
          quiz: [
            q('Gieo một con xúc xắc cân đối $6$ mặt. Biến cố "Số chấm xuất hiện nhỏ hơn $7$" là:', ['Biến cố ngẫu nhiên', 'Biến cố chắc chắn', 'Biến cố không thể', 'Không xác định'], 1, 'Các mặt từ $1$ đến $6$ đều nhỏ hơn $7$ nên biến cố này luôn xảy ra.'),
            q('Gieo một con xúc xắc $6$ mặt. Biến cố "Xuất hiện mặt $8$ chấm" là:', ['Biến cố chắc chắn', 'Biến cố ngẫu nhiên', 'Biến cố không thể', 'Biến cố đồng khả năng'], 2, 'Xúc xắc chỉ có mặt từ $1$ đến $6$ nên không thể ra $8$ chấm.'),
            q('Biến cố "Ngày mai trời sẽ mưa" là:', ['Biến cố chắc chắn', 'Biến cố không thể', 'Biến cố ngẫu nhiên', 'Biến cố cố định'], 2, 'Ngày mai có thể mưa hoặc không mưa nên là biến cố ngẫu nhiên.'),
          ],
        },
        {
          id: 'b30',
          title: 'Bài 30: Làm quen với xác suất của biến cố',
          summary: 'Tính xác suất của biến cố trong trường hợp các kết quả đồng khả năng.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">Xác suất của biến cố</h4>
                <p>Biến cố chắc chắn có xác suất bằng $1$. Biến cố không thể có xác suất bằng $0$.</p>
                <p class="mt-1">Nếu một phép thử có $n$ kết quả đồng khả năng và $k$ kết quả thuận lợi cho biến cố $A$, thì xác suất của $A$ là:</p>
                $$P(A) = \\dfrac{k}{n}$$
              </div>
            </div>
          `,
          quiz: [
            q('Gieo một đồng xu cân đối. Xác suất xuất hiện mặt sấp là:', ['$0$', '$1$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{4}$'], 2, 'Có $2$ kết quả đồng khả năng (Sấp, Ngửa) và $1$ kết quả thuận lợi nên $P = \\dfrac{1}{2}$.'),
            q('Gieo một con xúc xắc $6$ mặt. Xác suất xuất hiện mặt có số chấm chẵn là:', ['$\\dfrac{1}{6}$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$'], 1, 'Có $3$ mặt chẵn ($2, 4, 6$) trên $6$ mặt nên $P = \\dfrac{3}{6} = \\dfrac{1}{2}$.'),
            q('Một hộp có $3$ bi đỏ và $7$ bi xanh. Lấy ngẫu nhiên $1$ viên, xác suất lấy được bi đỏ là:', ['$\\dfrac{3}{7}$', '$\\dfrac{7}{10}$', '$\\dfrac{3}{10}$', '$\\dfrac{1}{3}$'], 2, 'Tổng số bi là $3 + 7 = 10$, có $3$ bi đỏ nên $P = \\dfrac{3}{10}$.'),
          ],
        },
      ],
    },
    {
      id: 'ch9',
      volume: 2,
      title: 'Chương IX: Quan hệ giữa các yếu tố trong một tam giác',
      icon: '📐',
      color: 'from-amber-500 to-orange-600',
      lessons: [
        {
          id: 'b31',
          title: 'Bài 31: Quan hệ giữa góc và cạnh đối diện trong một tam giác',
          summary: 'Góc đối diện với cạnh lớn hơn thì lớn hơn và ngược lại.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4">
                <h4 class="font-bold text-amber-900 mb-1.5">Định lí quan hệ góc và cạnh</h4>
                <p>Trong một tam giác:</p>
                <ul class="list-disc pl-5 mt-1 space-y-1">
                  <li>Góc đối diện với cạnh lớn hơn là góc lớn hơn.</li>
                  <li>Cạnh đối diện với góc lớn hơn là cạnh lớn hơn.</li>
                </ul>
                <p class="mt-1">Hệ quả: Trong tam giác vuông, cạnh huyền là cạnh lớn nhất.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $\\triangle ABC$ có $AB = 5\\text{ cm}, BC = 7\\text{ cm}, AC = 6\\text{ cm}$. Góc lớn nhất của tam giác là:', ['$\\widehat{A}$', '$\\widehat{B}$', '$\\widehat{C}$', 'Ba góc bằng nhau'], 0, 'Cạnh lớn nhất là $BC = 7\\text{ cm}$, góc đối diện với $BC$ là $\\widehat{A}$ nên $\\widehat{A}$ lớn nhất.'),
            q('Cho $\\triangle MNP$ có $\\widehat{M} = 80^\\circ, \\widehat{N} = 40^\\circ$. Cạnh nhỏ nhất là:', ['$MN$', '$NP$', '$MP$', 'Không xác định'], 2, '$\\widehat{P} = 180^\\circ - 80^\\circ - 40^\\circ = 60^\\circ$. Góc nhỏ nhất là $\\widehat{N} = 40^\\circ$ nên cạnh đối diện $MP$ nhỏ nhất.'),
            q('Trong một tam giác tù, cạnh đối diện với góc tù là:', ['Cạnh nhỏ nhất', 'Cạnh lớn nhất', 'Cạnh trung bình', 'Bằng cạnh khác'], 1, 'Góc tù là góc lớn nhất trong tam giác nên cạnh đối diện nó là cạnh lớn nhất.'),
          ],
        },
        {
          id: 'b32',
          title: 'Bài 32: Quan hệ giữa đường vuông góc và đường xiên',
          summary: 'Đường vuông góc là đường ngắn nhất kẻ từ một điểm đến một đường thẳng.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-orange-50/80 border border-orange-200/80 p-4">
                <h4 class="font-bold text-orange-900 mb-1.5">Định lí đường vuông góc - đường xiên</h4>
                <p>Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó, <strong>đường vuông góc là đường ngắn nhất</strong>.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Từ điểm $A$ ngoài đường thẳng $d$, kẻ đường vuông góc $AH$ và đường xiên $AB$. Khẳng định nào đúng?', ['$AH > AB$', '$AH < AB$', '$AH = AB$', '$AH \\ge AB$'], 1, 'Đường vuông góc luôn ngắn hơn mọi đường xiên: $AH < AB$.'),
            q('Khoảng cách từ điểm $M$ đến đường thẳng $d$ là độ dài đoạn thẳng nào?', ['Đoạn $MN$ bất kì với $N \\in d$', 'Đoạn vuông góc $MH$ kẻ từ $M$ đến $d$', 'Đoạn dài nhất từ $M$ đến $d$', 'Đoạn trung tuyến'], 1, 'Khoảng cách từ một điểm đến đường thẳng là độ dài đường vuông góc kẻ từ điểm đó đến đường thẳng.'),
            q('Cho $AH \\perp d$ tại $H$, $B \\in d$ ($B \\neq H$). Nếu $AH = 4\\text{ cm}$ thì $AB$ có thể bằng:', ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$2\\text{ cm}$'], 2, 'Vì $AB > AH = 4\\text{ cm}$ nên chỉ có $5\\text{ cm}$ thỏa mãn.'),
          ],
        },
        {
          id: 'b33',
          title: 'Bài 33: Quan hệ giữa ba cạnh của một tam giác',
          summary: 'Bất đẳng thức tam giác: tổng hai cạnh bất kì lớn hơn cạnh còn lại.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-yellow-50/80 border border-yellow-200/80 p-4">
                <h4 class="font-bold text-yellow-900 mb-1.5">Bất đẳng thức tam giác</h4>
                <p>Trong một tam giác, tổng độ dài hai cạnh bất kì luôn <strong>lớn hơn</strong> độ dài cạnh còn lại:</p>
                $$|b - c| < a < b + c$$
              </div>
            </div>
          `,
          quiz: [
            q('Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác?', ['$2\\text{ cm}, 3\\text{ cm}, 6\\text{ cm}$', '$3\\text{ cm}, 4\\text{ cm}, 5\\text{ cm}$', '$1\\text{ cm}, 2\\text{ cm}, 3\\text{ cm}$', '$4\\text{ cm}, 4\\text{ cm}, 9\\text{ cm}$'], 1, 'Chỉ có $3 + 4 = 7 > 5$ thỏa mãn bất đẳng thức tam giác.'),
            q('Tam giác có hai cạnh là $3\\text{ cm}$ và $7\\text{ cm}$. Độ dài cạnh thứ ba có thể là:', ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$'], 2, 'Cạnh thứ ba $c$ phải thỏa $7 - 3 < c < 7 + 3 \\iff 4 < c < 10$, nên $5\\text{ cm}$ thỏa mãn.'),
            q('Bộ ba $5\\text{ cm}, 5\\text{ cm}, 10\\text{ cm}$ có lập thành tam giác được không?', ['Có', 'Không, vì $5 + 5 = 10$', 'Có, là tam giác cân', 'Có, là tam giác đều'], 1, 'Tổng hai cạnh $5 + 5 = 10$ không lớn hơn cạnh thứ ba nên không tạo thành tam giác.'),
          ],
        },
        {
          id: 'b34',
          title: 'Bài 34: Sự đồng quy của ba đường trung tuyến, ba đường phân giác',
          summary: 'Tính chất trọng tâm tam giác và giao điểm ba đường phân giác.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">1. Ba đường trung tuyến &amp; Trọng tâm</h4>
                <p>Ba đường trung tuyến của một tam giác cùng đi qua một điểm gọi là <strong>trọng tâm</strong> $G$. Trọng tâm cách mỗi đỉnh một khoảng bằng $\\dfrac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy.</p>
              </div>
              <div class="rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                <h4 class="font-bold text-emerald-900 mb-1.5">2. Ba đường phân giác</h4>
                <p>Ba đường phân giác của một tam giác đồng quy tại một điểm. Điểm này <strong>cách đều ba cạnh</strong> của tam giác.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Cho $G$ là trọng tâm $\\triangle ABC$, đường trung tuyến $AM = 9\\text{ cm}$. Độ dài $AG$ là:', ['$3\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$'], 2, '$AG = \\dfrac{2}{3} AM = \\dfrac{2}{3} \\cdot 9 = 6\\text{ cm}$.'),
            q('Giao điểm ba đường phân giác trong tam giác có tính chất:', ['Cách đều ba đỉnh', 'Cách đều ba cạnh', 'Nằm trên cạnh huyền', 'Chia trung tuyến tỉ lệ 2:1'], 1, 'Giao điểm ba đường phân giác cách đều ba cạnh của tam giác.'),
            q('Trọng tâm của một tam giác là giao điểm của:', ['Ba đường cao', 'Ba đường trung trực', 'Ba đường trung tuyến', 'Ba đường phân giác'], 2, 'Trọng tâm là giao điểm ba đường trung tuyến.'),
          ],
        },
        {
          id: 'b35',
          title: 'Bài 35: Sự đồng quy của ba đường trung trực, ba đường cao',
          summary: 'Tâm đường tròn ngoại tiếp và trực tâm của tam giác.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-purple-50/80 border border-purple-200/80 p-4">
                <h4 class="font-bold text-purple-900 mb-1.5">1. Ba đường trung trực</h4>
                <p>Ba đường trung trực của một tam giác đồng quy tại một điểm. Điểm này <strong>cách đều ba đỉnh</strong> của tam giác (tâm đường tròn ngoại tiếp).</p>
              </div>
              <div class="rounded-2xl bg-rose-50/80 border border-rose-200/80 p-4">
                <h4 class="font-bold text-rose-900 mb-1.5">2. Ba đường cao &amp; Trực tâm</h4>
                <p>Ba đường cao của một tam giác cùng đi qua một điểm gọi là <strong>trực tâm</strong>.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Điểm cách đều ba đỉnh của một tam giác là giao điểm của:', ['Ba đường cao', 'Ba đường trung tuyến', 'Ba đường trung trực', 'Ba đường phân giác'], 2, 'Giao điểm ba đường trung trực cách đều ba đỉnh của tam giác.'),
            q('Giao điểm ba đường cao của một tam giác được gọi là:', ['Trọng tâm', 'Trực tâm', 'Tâm nội tiếp', 'Trung điểm'], 1, 'Giao điểm ba đường cao gọi là trực tâm.'),
            q('Trong tam giác đều, trọng tâm, trực tâm, giao điểm ba đường phân giác và ba đường trung trực:', ['Khác nhau hoàn toàn', 'Trùng nhau tại một điểm', 'Nằm trên ba cạnh', 'Nằm ngoài tam giác'], 1, 'Trong tam giác đều, cả 4 điểm đặc biệt này trùng nhau.'),
          ],
        },
      ],
    },
    {
      id: 'ch10',
      volume: 2,
      title: 'Chương X: Một số hình khối trong thực tiễn',
      icon: '📦',
      color: 'from-cyan-500 to-teal-600',
      lessons: [
        {
          id: 'b36',
          title: 'Bài 36: Hình hộp chữ nhật và hình lập phương',
          summary: 'Số mặt, đỉnh, cạnh, diện tích xung quanh và thể tích hình hộp chữ nhật, lập phương.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-cyan-50/80 border border-cyan-200/80 p-4">
                <h4 class="font-bold text-cyan-900 mb-1.5">1. Hình hộp chữ nhật (kích thước $a, b, h$)</h4>
                <p>Có $6$ mặt, $8$ đỉnh, $12$ cạnh.</p>
                <p class="mt-1">$S_{\\text{xq}} = 2(a + b)h$, $\\qquad V = a \\cdot b \\cdot h$.</p>
              </div>
              <div class="rounded-2xl bg-teal-50/80 border border-teal-200/80 p-4">
                <h4 class="font-bold text-teal-900 mb-1.5">2. Hình lập phương (cạnh $a$)</h4>
                <p>$S_{\\text{xq}} = 4a^2$, $\\qquad V = a^3$.</p>
              </div>
            </div>
          `,
          quiz: [
            q('Hình hộp chữ nhật có bao nhiêu đỉnh và bao nhiêu cạnh?', ['$6$ đỉnh, $12$ cạnh', '$8$ đỉnh, $12$ cạnh', '$8$ đỉnh, $6$ cạnh', '$12$ đỉnh, $8$ cạnh'], 1, 'Hình hộp chữ nhật có $6$ mặt, $8$ đỉnh và $12$ cạnh.'),
            q('Thể tích của hình lập phương cạnh $4\\text{ cm}$ là:', ['$16\\text{ cm}^3$', '$64\\text{ cm}^3$', '$24\\text{ cm}^3$', '$96\\text{ cm}^3$'], 1, '$V = 4^3 = 64\\text{ cm}^3$.'),
            q('Diện tích xung quanh hình hộp chữ nhật có đáy $5\\text{ cm} \\times 3\\text{ cm}$ và chiều cao $4\\text{ cm}$ là:', ['$64\\text{ cm}^2$', '$60\\text{ cm}^2$', '$32\\text{ cm}^2$', '$94\\text{ cm}^2$'], 0, '$S_{\\text{xq}} = 2(5 + 3) \\cdot 4 = 64\\text{ cm}^2$.'),
          ],
        },
        {
          id: 'b37',
          title: 'Bài 37: Hình lăng trụ đứng tam giác và lăng trụ đứng tứ giác',
          summary: 'Đặc điểm hình lăng trụ đứng, diện tích xung quanh và thể tích.',
          theory: `
            <div class="space-y-4">
              <div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
                <h4 class="font-bold text-blue-900 mb-1.5">Công thức chung cho hình lăng trụ đứng</h4>
                <p>Các mặt bên của hình lăng trụ đứng là các <strong>hình chữ nhật</strong> vuông góc với mặt đáy.</p>
                <p class="mt-1">$S_{\\text{xq}} = C_{\\text{đáy}} \\cdot h$ (Chu vi đáy nhân chiều cao)</p>
                <p class="mt-1">$V = S_{\\text{đáy}} \\cdot h$ (Diện tích đáy nhân chiều cao)</p>
              </div>
            </div>
          `,
          quiz: [
            q('Các mặt bên của hình lăng trụ đứng tam giác là hình gì?', ['Hình tam giác', 'Hình chữ nhật', 'Hình thang', 'Hình bình hành'], 1, 'Các mặt bên của hình lăng trụ đứng luôn là các hình chữ nhật.'),
            q('Hình lăng trụ đứng tam giác có chu vi đáy $15\\text{ cm}$, chiều cao $6\\text{ cm}$. Diện tích xung quanh là:', ['$90\\text{ cm}^2$', '$45\\text{ cm}^2$', '$21\\text{ cm}^2$', '$180\\text{ cm}^2$'], 0, '$S_{\\text{xq}} = 15 \\cdot 6 = 90\\text{ cm}^2$.'),
            q('Một hình lăng trụ đứng tứ giác có diện tích đáy $20\\text{ cm}^2$ và chiều cao $5\\text{ cm}$. Thể tích là:', ['$100\\text{ cm}^3$', '$50\\text{ cm}^3$', '$25\\text{ cm}^3$', '$200\\text{ cm}^3$'], 0, '$V = S_{\\text{đáy}} \\cdot h = 20 \\cdot 5 = 100\\text{ cm}^3$.'),
          ],
        },
      ],
    },
  ];

  global.APP_CURRICULUM = CURRICULUM;
})(window);

