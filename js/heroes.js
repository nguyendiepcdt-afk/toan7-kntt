/**
 * Biệt đội Siêu Anh Hùng Toán Học (24 Sticker Vector SVG độc đáo)
 * Mỗi nhân vật gắn liền với một chủ đề Toán 7 Kết nối tri thức.
 */
(function (global) {
  function renderFrameShape(shape, gradId, accent) {
    switch (shape) {
      case 'hexagon':
        return `<polygon points="60,8 106,34 106,86 60,112 14,86 14,34" fill="url(#${gradId})" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>`;
      case 'shield':
        return `<path d="M60 8 L104 24 V58 C104 86 60 112 60 112 C60 112 16 86 16 58 V24 Z" fill="url(#${gradId})" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>`;
      case 'diamond':
        return `<polygon points="60,6 112,60 60,114 8,60" fill="url(#${gradId})" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>`;
      case 'starburst':
        return `<polygon points="60,6 74,24 98,18 96,42 114,60 96,78 98,102 74,96 60,114 46,96 22,102 24,78 6,60 24,42 22,18 46,24" fill="url(#${gradId})" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/>`;
      default: // circle
        return `<circle cx="60" cy="60" r="50" fill="url(#${gradId})" stroke="${accent}" stroke-width="3.5"/>`;
    }
  }

  function renderEmblem(emblem, accent) {
    const stroke = '#ffffff';
    switch (emblem) {
      case 'fraction':
        return `
          <text x="60" y="51" text-anchor="middle" fill="${stroke}" font-family="Nunito,sans-serif" font-weight="900" font-size="22">a</text>
          <line x1="38" y1="60" x2="82" y2="60" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
          <text x="60" y="83" text-anchor="middle" fill="${stroke}" font-family="Nunito,sans-serif" font-weight="900" font-size="22">b</text>`;
      case 'bolt':
        return `<polygon points="66,26 40,64 58,64 52,94 82,54 62,54" fill="${accent}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'power':
        return `
          <text x="53" y="74" text-anchor="middle" fill="${stroke}" font-family="Nunito,sans-serif" font-weight="900" font-size="32">x</text>
          <text x="73" y="50" text-anchor="middle" fill="${accent}" font-family="Nunito,sans-serif" font-weight="900" font-size="20">n</text>`;
      case 'scale':
        return `
          <line x1="60" y1="30" x2="60" y2="86" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
          <line x1="34" y1="42" x2="86" y2="42" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
          <path d="M34 42 L26 64 H42 Z M86 42 L78 64 H94 Z" fill="${stroke}" opacity="0.9"/>
          <rect x="44" y="84" width="32" height="6" rx="3" fill="${accent}"/>`;
      case 'infinity':
        return `<path d="M38 60 C38 48 52 48 60 60 C68 72 82 72 82 60 C82 48 68 48 60 60 C52 72 38 72 38 60 Z" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
      case 'sqrt':
        return `
          <path d="M28 62 L38 62 L48 84 L62 36 L90 36" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="74" y="74" text-anchor="middle" fill="${accent}" font-family="Nunito,sans-serif" font-weight="900" font-size="24">2</text>`;
      case 'pi':
        return `
          <line x1="34" y1="42" x2="86" y2="42" stroke="${accent}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M48 42 V82 M72 42 V74 C72 81 78 83 83 79" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
      case 'angle':
        return `
          <path d="M84 80 H36 L74 36" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M54 80 A18 18 0 0 0 48 66" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`;
      case 'parallel':
        return `
          <line x1="44" y1="30" x2="44" y2="90" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="76" y1="30" x2="76" y2="90" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="28" y1="74" x2="92" y2="46" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`;
      case 'crown':
        return `<path d="M28 78 L34 42 L50 58 L60 34 L70 58 L86 42 L92 78 Z" fill="${accent}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
      case 'triangle':
        return `
          <polygon points="60,28 92,84 28,84" fill="none" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
          <circle cx="60" cy="64" r="6" fill="${accent}"/>`;
      case 'compass':
        return `
          <circle cx="60" cy="36" r="6" fill="${accent}" stroke="${stroke}" stroke-width="2.5"/>
          <path d="M57 41 L38 88 M63 41 L82 88" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M44 68 Q60 76 76 68" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`;
      case 'piechart':
        return `
          <circle cx="60" cy="60" r="26" fill="none" stroke="${stroke}" stroke-width="4.5"/>
          <path d="M60 60 L60 34 A26 26 0 0 1 84 70 Z" fill="${accent}"/>`;
      case 'linechart':
        return `
          <polyline points="30,78 48,54 66,64 88,36" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="48" cy="54" r="4.5" fill="${accent}"/>
          <circle cx="66" cy="64" r="4.5" fill="${accent}"/>
          <circle cx="88" cy="36" r="5" fill="${accent}"/>`;
      case 'ratio':
        return `
          <circle cx="42" cy="60" r="10" fill="none" stroke="${stroke}" stroke-width="4"/>
          <circle cx="78" cy="60" r="10" fill="none" stroke="${stroke}" stroke-width="4"/>
          <circle cx="60" cy="51" r="3.5" fill="${accent}"/>
          <circle cx="60" cy="69" r="3.5" fill="${accent}"/>`;
      case 'rocket':
        return `
          <path d="M60 24 C74 38 74 64 60 82 C46 64 46 38 60 24 Z" fill="${stroke}"/>
          <circle cx="60" cy="50" r="6" fill="${accent}"/>
          <path d="M48 68 L36 80 L48 76 M72 68 L84 80 L72 76" fill="${accent}"/>`;
      case 'poly':
        return `<text x="60" y="69" text-anchor="middle" fill="${stroke}" font-family="Nunito,sans-serif" font-weight="900" font-size="24">P(x)</text>`;
      case 'gear':
        return `
          <circle cx="60" cy="60" r="16" fill="none" stroke="${stroke}" stroke-width="6"/>
          <circle cx="60" cy="60" r="6" fill="${accent}"/>
          <path d="M60 30 V38 M60 82 V90 M30 60 H38 M82 60 H90 M39 39 L45 45 M75 75 L81 81 M81 39 L75 45 M45 75 L39 81" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>`;
      case 'dice':
        return `
          <rect x="35" y="35" width="50" height="50" rx="10" fill="none" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="48" cy="48" r="4" fill="${accent}"/>
          <circle cx="72" cy="48" r="4" fill="${accent}"/>
          <circle cx="60" cy="60" r="4.5" fill="${stroke}"/>
          <circle cx="48" cy="72" r="4" fill="${accent}"/>
          <circle cx="72" cy="72" r="4" fill="${accent}"/>`;
      case 'target':
        return `
          <circle cx="60" cy="60" r="25" fill="none" stroke="${stroke}" stroke-width="4"/>
          <circle cx="60" cy="60" r="14" fill="none" stroke="${accent}" stroke-width="4"/>
          <circle cx="60" cy="60" r="5" fill="${stroke}"/>`;
      case 'cube':
        return `
          <polygon points="60,28 88,44 88,76 60,92 32,76 32,44" fill="none" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M32 44 L60 60 L88 44 M60 60 V92" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>`;
      case 'prism':
        return `
          <polygon points="60,26 88,78 32,78" fill="none" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="60,26 76,88 44,88" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round" opacity="0.85"/>`;
      case 'star':
        return `<polygon points="60,26 69,48 92,50 74,66 80,89 60,76 40,89 46,66 28,50 51,48" fill="${accent}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
      default:
        return `<circle cx="60" cy="60" r="20" fill="${accent}"/>`;
    }
  }

  function buildHeroSvg(hero) {
    const gradId = `hg-${hero.id}`;
    return `
      <svg viewBox="0 0 120 120" class="w-full h-full drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${hero.c1}"/>
            <stop offset="100%" stop-color="${hero.c2}"/>
          </linearGradient>
        </defs>
        <!-- Hero Aura -->
        <circle cx="60" cy="60" r="56" fill="${hero.c1}" opacity="0.12"/>
        <!-- Hero Cape Hint -->
        <path d="M26 76 Q60 108 94 76 L102 100 Q60 118 18 100 Z" fill="${hero.c2}" opacity="0.35"/>
        <!-- Main Badge Frame -->
        ${renderFrameShape(hero.shape, gradId, hero.accent)}
        <!-- Inner Shine -->
        <path d="M32 26 Q60 16 88 26" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
        <!-- Central Emblem -->
        ${renderEmblem(hero.emblem, hero.accent)}
        <!-- Sparkles -->
        <circle cx="24" cy="24" r="2.5" fill="#ffffff" opacity="0.8"/>
        <circle cx="96" cy="28" r="2" fill="${hero.accent}" opacity="0.9"/>
      </svg>
    `;
  }

  const RAW_HEROES = [
    { id: 'h01', name: 'Hiệp Sĩ Phân Số', title: 'Người Giữ Cổng Số Hữu Tỉ', rarity: 'Thường', shape: 'shield', emblem: 'fraction', c1: '#3b82f6', c2: '#1d4ed8', accent: '#fde047', stats: { wisdom: 85, speed: 78, accuracy: 90 }, lore: 'Biến mọi số thập phân và hỗn số về dạng phân số tối giản chỉ trong chớp mắt.' },
    { id: 'h02', name: 'Tia Chớp Cộng Trừ', title: 'Bậc Thầy Quy Đồng', rarity: 'Thường', shape: 'circle', emblem: 'bolt', c1: '#06b6d4', c2: '#0284c7', accent: '#fef08a', stats: { wisdom: 80, speed: 95, accuracy: 84 }, lore: 'Tốc độ tính nhẩm nhanh như ánh sáng, không bao giờ nhầm dấu âm dương.' },
    { id: 'h03', name: 'Chiến Binh Lũy Thừa', title: 'Kẻ Nhân Bội Sức Mạnh', rarity: 'Hiếm', shape: 'hexagon', emblem: 'power', c1: '#8b5cf6', c2: '#6d28d9', accent: '#67e8f9', stats: { wisdom: 88, speed: 86, accuracy: 89 }, lore: 'Nắm giữ bí thuật nhân và chia các lũy thừa cùng cơ số siêu đẳng.' },
    { id: 'h04', name: 'Thẩm Phán Chuyển Vế', title: 'Người Cân Bằng Phương Trình', rarity: 'Thường', shape: 'shield', emblem: 'scale', c1: '#10b981', c2: '#047857', accent: '#fde68a', stats: { wisdom: 84, speed: 75, accuracy: 96 }, lore: 'Luôn nhớ đổi dấu mỗi khi chuyển vế, giữ cho đẳng thức cân bằng tuyệt đối.' },
    { id: 'h05', name: 'Phù Thủy Vô Hạn', title: 'Chúa Tể Chu Kỳ Tuần Hoàn', rarity: 'Hiếm', shape: 'diamond', emblem: 'infinity', c1: '#ec4899', c2: '#be185d', accent: '#fbcfe8', stats: { wisdom: 92, speed: 80, accuracy: 87 }, lore: 'Nhìn thấu quy luật ẩn giấu sau những dãy số thập phân vô hạn tuần hoàn.' },
    { id: 'h06', name: 'Nữ Hoàng Căn Bậc Hai', title: 'Ánh Sáng Số Vô Tỉ', rarity: 'Sử thi', shape: 'starburst', emblem: 'sqrt', c1: '#f59e0b', c2: '#d97706', accent: '#ffffff', stats: { wisdom: 94, speed: 85, accuracy: 93 }, lore: 'Khai căn chính xác mọi số không âm và thuần hóa những số vô tỉ bí ẩn.' },
    { id: 'h07', name: 'Hiền Triết Số Thực', title: 'Thủ Lĩnh Trục Số ℝ', rarity: 'Sử thi', shape: 'hexagon', emblem: 'pi', c1: '#6366f1', c2: '#4338ca', accent: '#fcd34d', stats: { wisdom: 96, speed: 82, accuracy: 95 }, lore: 'Hợp nhất cả số hữu tỉ và số vô tỉ trên một trục số bất tận.' },
    { id: 'h08', name: 'Xạ Thủ Phân Giác', title: 'Bậc Thầy Chia Đôi Góc', rarity: 'Thường', shape: 'circle', emblem: 'angle', c1: '#14b8a6', c2: '#0f766e', accent: '#fef08a', stats: { wisdom: 82, speed: 89, accuracy: 92 }, lore: 'Bắn mũi tên tia phân giác chia đôi mọi góc kề bù, đối đỉnh chuẩn xác.' },
    { id: 'h09', name: 'Vệ Binh Song Song', title: 'Kẻ Gác Đường Thẳng', rarity: 'Hiếm', shape: 'shield', emblem: 'parallel', c1: '#0ea5e9', c2: '#0369a1', accent: '#a7f3d0', stats: { wisdom: 87, speed: 84, accuracy: 91 }, lore: 'Phát hiện ngay cặp góc so le trong và đồng vị bằng nhau từ khoảng cách xa.' },
    { id: 'h10', name: 'Hoàng Đế Euclid', title: 'Chủ Nhân Tiên Đề Duy Nhất', rarity: 'Huyền thoại', shape: 'starburst', emblem: 'crown', c1: '#eab308', c2: '#b45309', accent: '#fef9c3', stats: { wisdom: 99, speed: 88, accuracy: 98 }, lore: 'Qua một điểm ngoài đường thẳng, chỉ có một đường thẳng song song duy nhất.' },
    { id: 'h11', name: 'Kiến Trúc Sư Tam Giác', title: 'Bậc Thầy Tổng Ba Góc 180°', rarity: 'Thường', shape: 'diamond', emblem: 'triangle', c1: '#f97316', c2: '#c2410c', accent: '#fef08a', stats: { wisdom: 85, speed: 83, accuracy: 90 }, lore: 'Dựng nên những tam giác vững chắc với tổng ba góc luôn tròn 180°.' },
    { id: 'h12', name: 'Thợ Rèn C.C.C', title: 'Chuyên Gia Ba Cạnh Bằng Nhau', rarity: 'Hiếm', shape: 'hexagon', emblem: 'compass', c1: '#64748b', c2: '#334155', accent: '#38bdf8', stats: { wisdom: 86, speed: 81, accuracy: 94 }, lore: 'Chỉ cần compa và thước thẳng, kiểm chứng hai tam giác bằng nhau tức thì.' },
    { id: 'h13', name: 'Chiến Tướng C.G.C', title: 'Bậc Thầy Góc Xen Giữa', rarity: 'Hiếm', shape: 'shield', emblem: 'triangle', c1: '#ef4444', c2: '#b91c1c', accent: '#fde047', stats: { wisdom: 89, speed: 87, accuracy: 91 }, lore: 'Kết hợp hài hòa giữa cạnh và góc xen giữa để mở khóa mọi bài chứng minh.' },
    { id: 'h14', name: 'Hộ Vệ Tam Giác Cân', title: 'Người Giữ Đường Trung Trực', rarity: 'Sử thi', shape: 'circle', emblem: 'compass', c1: '#a855f7', c2: '#7e22ce', accent: '#fde68a', stats: { wisdom: 93, speed: 86, accuracy: 94 }, lore: 'Bảo vệ sự đối xứng hoàn mỹ của hai cạnh bên và hai góc ở đáy.' },
    { id: 'h15', name: 'Thám Tử Dữ Liệu', title: 'Nhà Phân Tích Biểu Đồ Quạt', rarity: 'Thường', shape: 'circle', emblem: 'piechart', c1: '#22c55e', c2: '#15803d', accent: '#fef08a', stats: { wisdom: 84, speed: 88, accuracy: 89 }, lore: 'Đọc vị mọi bảng số liệu và tỉ lệ phần trăm trên biểu đồ hình quạt tròn.' },
    { id: 'h16', name: 'Hoa Tiêu Đoạn Thẳng', title: 'Người Vẽ Xu Hướng Tương Lai', rarity: 'Thường', shape: 'hexagon', emblem: 'linechart', c1: '#06b6d4', c2: '#0e7490', accent: '#fde047', stats: { wisdom: 83, speed: 90, accuracy: 88 }, lore: 'Theo dõi biến động dữ liệu qua từng mốc thời gian trên biểu đồ đoạn thẳng.' },
    { id: 'h17', name: 'Sứ Giả Tỉ Lệ Thức', title: 'Bậc Thầy Nhân Chéo', rarity: 'Hiếm', shape: 'diamond', emblem: 'ratio', c1: '#3b82f6', c2: '#4f46e5', accent: '#a5f3fc', stats: { wisdom: 90, speed: 91, accuracy: 92 }, lore: 'Nắm giữ bí mật của dãy tỉ số bằng nhau để giải quyết bài toán chia phần.' },
    { id: 'h18', name: 'Phi Hành Gia Tỉ Lệ', title: 'Chinh Phục Tỉ Lệ Thuận & Nghịch', rarity: 'Sử thi', shape: 'circle', emblem: 'rocket', c1: '#6366f1', c2: '#312e81', accent: '#fde047', stats: { wisdom: 94, speed: 93, accuracy: 91 }, lore: 'Phân biệt sắc bén đại lượng tỉ lệ thuận và tỉ lệ nghịch trong thực tiễn.' },
    { id: 'h19', name: 'Lập Trình Viên Đa Thức', title: 'Kiến Tạo Biểu Thức P(x)', rarity: 'Hiếm', shape: 'hexagon', emblem: 'poly', c1: '#10b981', c2: '#065f46', accent: '#6ee7b7', stats: { wisdom: 91, speed: 85, accuracy: 93 }, lore: 'Thu gọn, sắp xếp bậc và tìm nghiệm của đa thức một biến siêu gọn.' },
    { id: 'h20', name: 'Kỹ Sư Nhân Chia Đa Thức', title: 'Cỗ Máy Khai Triển Hạng Tử', rarity: 'Sử thi', shape: 'shield', emblem: 'gear', c1: '#f43f5e', c2: '#be123c', accent: '#fde68a', stats: { wisdom: 93, speed: 87, accuracy: 95 }, lore: 'Thực hiện phép nhân và phép chia có dư đa thức một biến không một vết xước.' },
    { id: 'h21', name: 'Thủ Lĩnh Xác Suất', title: 'Bậc Thầy Gieo Xúc Xắc', rarity: 'Hiếm', shape: 'diamond', emblem: 'dice', c1: '#8b5cf6', c2: '#5b21b6', accent: '#fde047', stats: { wisdom: 90, speed: 92, accuracy: 89 }, lore: 'Phân loại biến cố chắc chắn, không thể, ngẫu nhiên và tính xác suất cực chuẩn.' },
    { id: 'h22', name: 'Bậc Thầy Đồng Quy', title: 'Chủ Nhân Trọng Tâm & Trực Tâm', rarity: 'Huyền thoại', shape: 'starburst', emblem: 'target', c1: '#ec4899', c2: '#9d174d', accent: '#fef08a', stats: { wisdom: 98, speed: 90, accuracy: 97 }, lore: 'Hội tụ 4 đường đặc biệt trong tam giác: trung tuyến, phân giác, trung trực, đường cao.' },
    { id: 'h23', name: 'Người Khổng Lồ Không Gian', title: 'Chúa Tể Hình Hộp & Lập Phương', rarity: 'Hiếm', shape: 'hexagon', emblem: 'cube', c1: '#0ea5e9', c2: '#1e40af', accent: '#bae6fd', stats: { wisdom: 88, speed: 84, accuracy: 92 }, lore: 'Tính diện tích xung quanh và thể tích hình hộp chữ nhật trong nháy mắt.' },
    { id: 'h24', name: 'Thần Lăng Trụ Đứng', title: 'Siêu Anh Hùng Tối Thượng Toán 7', rarity: 'Huyền thoại', shape: 'starburst', emblem: 'star', c1: '#f59e0b', c2: '#b91c1c', accent: '#fef9c3', stats: { wisdom: 100, speed: 96, accuracy: 99 }, lore: 'Biểu tượng vinh quang dành cho những chiến binh chinh phục trọn vẹn Toán 7!' },
  ];

  function normalizeHero(h) {
    const c1 = h.c1 || h.svg_color || '#3b82f6';
    const c2 = h.c2 || h.svg_color || '#1d4ed8';
    const rarityMap = { Common: 'Thường', Rare: 'Hiếm', Epic: 'Sử thi', Legendary: 'Huyền thoại' };
    const normalized = {
      id: h.id,
      name: h.name,
      title: h.title || h.unlock_condition || 'Siêu Anh Hùng Toán Học',
      rarity: rarityMap[h.rarity] || h.rarity || 'Thường',
      shape: h.shape || 'shield',
      emblem: h.emblem || 'star',
      c1,
      c2,
      accent: h.accent || '#fde047',
      stats: h.stats || { wisdom: 90, speed: 88, accuracy: 92 },
      lore: h.lore || h.power || '',
      unlock_condition: h.unlock_condition || '',
      svg_color: h.svg_color || c1,
      isCustom: Boolean(h.isCustom),
    };
    return {
      ...normalized,
      svg: buildHeroSvg(normalized),
    };
  }

  const HEROES = RAW_HEROES.map((h) => normalizeHero(h));

  global.buildHeroSvg = buildHeroSvg;
  global.getAllHeroes = function (customHeroes, schemaStickers) {
    const map = new Map();
    HEROES.forEach((h) => map.set(h.id, h));
    if (Array.isArray(customHeroes)) {
      customHeroes.forEach((h) => {
        if (h && h.id) map.set(h.id, normalizeHero({ ...h, isCustom: true }));
      });
    }
    if (Array.isArray(schemaStickers)) {
      schemaStickers.forEach((s) => {
        if (s && s.id) map.set(s.id, normalizeHero({ ...s, isCustom: true }));
      });
    }
    return Array.from(map.values());
  };
  global.APP_HEROES = HEROES;
})(window);

