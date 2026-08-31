/**
 * utils.js —— 通用小工具（被多个模块 import）
 */

/** 打乱数组（Fisher–Yates，不改动原数组） */
export function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** 补零：7 -> "07" */
export const pad2 = (n) => String(n).padStart(2, '0');

/** 今天的日期，格式 2026-08-30 */
export function todayCN() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** HTML 转义，防止接口数据注入到模板 */
export function escapeHtml(str = '') {
    return String(str).replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[m]));
}

/** 用户是否偏好"减少动效" */
export function prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/** 轻提示（替代 alert；页面需有 #toast 节点，没有则静默忽略） */
let toastTimer = null;
export function toast(msg, ms = 2800) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
