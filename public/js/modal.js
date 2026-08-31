/**
 * modal.js —— 灯箱模态框（首页专用组件，但写成可复用模块）
 * import：utils.js
 * export：createModal() -> { open(photos, index), close() }
 * 支持：左右切换（按钮 + 方向键）、Esc 关闭、点击遮罩关闭、大图预载淡入
 */
import { pad2 } from './utils.js';

export function createModal() {
    const root = document.getElementById('modal');
    if (!root) return null;

    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
    const img = document.getElementById('modalImage');
    const title = document.getElementById('modalTitle');
    const desc = document.getElementById('modalDesc');
    const date = document.getElementById('modalDate');
    const author = document.getElementById('modalAuthor');
    const index = document.getElementById('modalIndex');
    const link = document.getElementById('modalLink');

    let list = [];
    let idx = 0;

    function paint() {
        const p = list[idx];
        if (!p) return;

        /* 大图预载后再淡入，避免闪白 */
        img.classList.add('switching');
        const preload = new Image();
        const done = (src) => {
            img.src = src;
            img.classList.remove('switching');
        };
        preload.onload = () => done(p.full);
        preload.onerror = () => done(p.thumb);
        preload.src = p.full;

        img.alt = p.title;
        title.textContent = p.title;
        desc.textContent = p.desc;
        date.textContent = p.date;
        author.textContent = `© ${p.author}`;
        index.textContent = `${pad2(idx + 1)} / ${pad2(list.length)}`;

        if (p.url) {
            link.href = p.url;
            link.classList.remove('hidden');
        } else {
            link.classList.add('hidden');
        }
    }

    function open(photos, i = 0) {
        list = photos;
        idx = i;
        paint();
        root.classList.add('active');
        document.body.style.overflow = 'hidden';
        closeBtn?.focus();
    }

    function close() {
        root.classList.remove('active');
        document.body.style.overflow = '';
    }

    const step = (d) => {
        if (!list.length) return;
        idx = (idx + d + list.length) % list.length;
        paint();
    };

    closeBtn?.addEventListener('click', close);
    overlay?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));

    document.addEventListener('keydown', (e) => {
        if (!root.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    });

    return { open, close };
}
