/**
 * gallery.js —— 画廊渲染引擎
 * import：icons.js / utils.js
 * export：createGallery(gridEl, modal)
 *   -> { render(photos, {animate}), setLoading(true), setListView(bool), isList, count }
 * 功能：卡片渲染 / 3D 倾斜 / 网格·列表双视图 / 淡入淡出切换 / 骨架屏
 */
import { IconCalendar } from './icons.js';
import { pad2, escapeHtml, prefersReducedMotion } from './utils.js';

const SKELETON = `
    <div class="skel-card" aria-hidden="true">
        <div class="skel-img"></div>
        <div class="skel-body">
            <div class="skel-line w60"></div>
            <div class="skel-line w90"></div>
            <div class="skel-line w40"></div>
        </div>
    </div>`;

export function createGallery(grid, modal) {
    if (!grid) return null;

    let photos = [];
    let isList = false;
    let animating = false;

    function cardTemplate(p, i) {
        const seed = `forest-${p.id ?? i}`;
        return `
            <div class="card-image-wrap">
                <img src="${p.thumb}" alt="${escapeHtml(p.title)}" loading="lazy"
                     onerror="this.onerror=null;this.src='https://picsum.photos/seed/${seed}/640/420'" />
                <span class="card-index">No.${pad2(i + 1)}</span>
            </div>
            <div class="card-body">
                <h3>${escapeHtml(p.title)}</h3>
                <p>${escapeHtml(p.desc)}</p>
                <div class="card-foot">
                    <span class="card-date">${IconCalendar}${escapeHtml(p.date)}</span>
                    <span class="card-author">© ${escapeHtml(p.author)}</span>
                </div>
            </div>`;
    }

    /** 桌面端指针 3D 倾斜；触屏或减少动效时自动跳过 */
    function bindTilt(card) {
        if (prefersReducedMotion()) return;
        if (!window.matchMedia('(pointer: fine)').matches) return;

        card.addEventListener('pointermove', (e) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform =
                `perspective(850px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-8px)`;
        });
        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });
    }

    function build() {
        grid.innerHTML = photos
            .map(
                (p, i) => `
                <article class="photo-card" data-index="${i}" style="--i:${i}"
                         tabindex="0" role="button" aria-label="查看《${escapeHtml(p.title)}》大图">
                    ${cardTemplate(p, i)}
                </article>`
            )
            .join('');

        grid.querySelectorAll('.photo-card').forEach((card) => {
            const i = Number(card.dataset.index);
            const openIt = () => modal?.open(photos, i);
            card.addEventListener('click', openIt);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openIt();
                }
            });
            bindTilt(card);
        });

        grid.classList.toggle('is-list', isList);
    }

    function render(next, { animate = true } = {}) {
        photos = next;
        const canAnimate = animate && grid.children.length > 0 && !animating;
        if (!canAnimate) {
            build();
            return;
        }
        animating = true;
        grid.classList.add('fading');
        setTimeout(() => {
            build();
            grid.classList.remove('fading');
            setTimeout(() => {
                animating = false;
            }, 340);
        }, 330);
    }

    function setLoading(on) {
        if (!on) return;
        grid.classList.remove('fading', 'is-list');
        grid.innerHTML = Array.from({ length: 8 }, () => SKELETON).join('');
    }

    function setListView(on) {
        isList = on;
        grid.classList.toggle('is-list', on);
    }

    return {
        render,
        setLoading,
        setListView,
        get isList() {
            return isList;
        },
        get count() {
            return photos.length;
        },
    };
}
