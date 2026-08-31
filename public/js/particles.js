/**
 * particles.js —— 萤火虫光斑（漂浮的环境粒子，两个页面共享）
 * export：initFireflies(container, count)
 * 每个光斑的轨迹、大小、节奏都由 CSS 变量随机化，动画本身在 CSS 中完成。
 */
import { prefersReducedMotion } from './utils.js';

export function initFireflies(container, count = 16) {
    if (!container || prefersReducedMotion()) return;

    const rand = (a, b) => a + Math.random() * (b - a);

    for (let i = 0; i < count; i++) {
        const s = document.createElement('span');
        s.className = 'firefly';
        const size = rand(3, 6.5);
        s.style.cssText =
            `left:${rand(2, 96)}%; top:${rand(8, 92)}%; ` +
            `width:${size}px; height:${size}px; ` +
            `--dx:${rand(-70, 70).toFixed(0)}px; --dy:${rand(-140, -40).toFixed(0)}px; ` +
            `--t:${rand(9, 18).toFixed(1)}s; --d:${rand(0, 9).toFixed(1)}s; ` +
            `--o:${rand(0.35, 0.9).toFixed(2)};`;
        container.appendChild(s);
    }
}
