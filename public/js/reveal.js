/**
 * reveal.js —— 滚动显现 & 数字滚动（两个页面共享）
 * export：initReveal()    —— 观察所有 [data-reveal] 元素，进入视口时淡入上移
 * export：initCounters()  —— 观察所有 [data-count] 元素，进入视口时从 0 滚动到目标值
 */
import { prefersReducedMotion } from './utils.js';

export function initReveal(selector = '[data-reveal]') {
    const els = document.querySelectorAll(selector);
    if (!els.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('revealed'));
        return;
    }

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('revealed');
                    io.unobserve(en.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => io.observe(el));
}

export function initCounters(selector = '[data-count]') {
    const els = document.querySelectorAll(selector);
    if (!els.length) return;

    const format = (n) => Math.round(n).toLocaleString('zh-CN');

    const run = (el) => {
        const target = parseFloat(el.dataset.count) || 0;
        const dur = 1400;
        const t0 = performance.now();
        const tick = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
            el.textContent = format(target * eased);
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        els.forEach((el) => {
            el.textContent = format(parseFloat(el.dataset.count) || 0);
        });
        return;
    }

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    run(en.target);
                    io.unobserve(en.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    els.forEach((el) => io.observe(el));
}
