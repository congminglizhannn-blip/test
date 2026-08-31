/**
 * api.js —— 数据获取层
 * import：config.js / data.js / utils.js
 * export：fetchPhotos(page)、getFallbackPhotos()
 *
 * 统一输出格式（无论来自 Pexels 还是备用图库）：
 * { id, thumb, full, title, desc, author, date, url }
 */
import { CONFIG } from './config.js';
import { FALLBACK_PHOTOS } from './data.js';
import { shuffle, todayCN } from './utils.js';

/** 把 Pexels 原始数据归一化 */
function normalizeApiPhoto(p) {
    const alt = (p.alt || '').trim();
    return {
        id: p.id,
        thumb: p.src?.medium ?? '',
        full: p.src?.large2 ?? p.src?.large ?? p.src?.medium ?? '',
        title: alt || '无题 · 林间一瞬',
        desc: alt || '来自 Pexels 的森林影像，夏日正盛。',
        author: p.photographer || 'Pexels 摄影师',
        date: todayCN(),
        url: p.url || null,
    };
}

/** 备用图库：随机抽 PER_PAGE 张并转为统一格式 */
export function getFallbackPhotos() {
    return shuffle(FALLBACK_PHOTOS).slice(0, CONFIG.PER_PAGE).map((item) => ({
        id: item.id,
        thumb: `https://picsum.photos/id/${item.id}/640/420`,
        full: `https://picsum.photos/id/${item.id}/1280/840`,
        title: item.title,
        desc: item.description,
        author: '森林档案室',
        date: item.date,
        url: null,
    }));
}

/**
 * 获取一页照片；任何失败都会安全回退到备用图库。
 * @returns {Promise<{ photos: Array, source: 'pexels' | 'fallback' }>}
 */
export async function fetchPhotos(page = 1) {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(CONFIG.SEARCH_QUERY)}&color=${CONFIG.COLOR}&orientation=${CONFIG.ORIENTATION}&locale=${CONFIG.LOCALE}&page=${page}&per_page=${CONFIG.PER_PAGE}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT);

    try {
        const res = await fetch(url, {
            headers: { Authorization: CONFIG.API_KEY },
            signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);

        const data = await res.json();
        if (!data.photos?.length) throw new Error('未找到匹配的照片');

        return { photos: data.photos.map(normalizeApiPhoto), source: 'pexels' };
    } catch (err) {
        console.warn('[gallery] Pexels 请求失败，已切换本地备用图库：', err.message);
        return { photos: getFallbackPhotos(), source: 'fallback' };
    } finally {
        clearTimeout(timer);
    }
}
