/**
 * pages/home.js —— 首页入口模块（index.html 通过 <script type="module"> 引入）
 * 组装各模块：配置 / 数据获取 / 导航 / 灯箱 / 画廊 / 粒子
 */
import { CONFIG } from '../config.js';
import { fetchPhotos } from '../api.js';
import { toast } from '../utils.js';
import { initNavbar } from '../navbar.js';
import { createModal } from '../modal.js';
import { createGallery } from '../gallery.js';
import { initFireflies } from '../particles.js';
import { initReveal } from '../reveal.js';
import { IconShuffle, IconRows, IconGrid, IconSpinner } from '../icons.js';

/* ---------- 初始化共享组件 ---------- */
initNavbar();
initFireflies(document.getElementById('fireflies'), 18);
initReveal();

/* ---------- DOM 引用 ---------- */
const grid = document.getElementById('galleryGrid');
const countEl = document.getElementById('photoCount');
const shuffleBtn = document.getElementById('shuffleBtn');
const viewToggle = document.getElementById('viewToggle');
const exploreBtn = document.getElementById('exploreBtn');

const modal = createModal();
const gallery = createGallery(grid, modal);

let loaded = false;

/* ---------- 加载一页照片 ---------- */
async function load(page = 1) {
    if (!loaded) gallery.setLoading(true);

    const { photos, source } = await fetchPhotos(page);
    gallery.render(photos, { animate: loaded });
    loaded = true;

    if (countEl) {
        countEl.textContent = `${photos.length} 帧`;
        countEl.classList.remove('bump');
        void countEl.offsetWidth; /* 重触发计数徽章动画 */
        countEl.classList.add('bump');
    }

    if (source === 'fallback') {
        toast('Pexels 接口暂不可用，已为你打开本地备用图库');
    }
}

/* ---------- 随机探索（随机翻页） ---------- */
shuffleBtn?.addEventListener('click', async () => {
    if (shuffleBtn.disabled) return;

    shuffleBtn.disabled = true;
    shuffleBtn.innerHTML = `${IconSpinner}<span>正在换片…</span>`;
    shuffleBtn.querySelector('svg')?.classList.add('spin');

    const page = Math.floor(Math.random() * CONFIG.MAX_PAGE) + 1;
    await load(page);

    shuffleBtn.disabled = false;
    shuffleBtn.innerHTML = `${IconShuffle}<span>随机探索</span>`;
});

/* ---------- 网格 / 列表视图切换 ---------- */
viewToggle?.addEventListener('click', () => {
    const toList = !gallery.isList;
    gallery.setListView(toList);
    viewToggle.classList.toggle('is-active', toList);
    viewToggle.setAttribute('aria-pressed', String(toList));
    viewToggle.innerHTML =
        `${toList ? IconGrid : IconRows}<span>${toList ? '网格视图' : '列表视图'}</span>`;
});

/* ---------- 封面按钮：平滑滚动到画廊 ---------- */
exploreBtn?.addEventListener('click', () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* 从关于页带 #gallery 锚点跳转回来时，直接定位到画廊 */
if (location.hash === '#gallery') {
    setTimeout(() => {
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
}

/* ---------- 启动：加载第一页 ---------- */
load(1);
