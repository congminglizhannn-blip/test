/**
 * navbar.js —— 两个页面共享的导航逻辑
 * export：initNavbar()
 * 功能：移动端汉堡菜单 / 滚动后切换实底 / 顶部阅读进度条 / 滚动监听高亮
 * 约定：<body data-page="home|about"> 用来区分当前页
 */
export function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const toggle = document.getElementById('navToggle');
    const linksBox = document.getElementById('navLinks');
    const progress = document.getElementById('scrollProgress');
    const links = [...document.querySelectorAll('.nav-link')];
    const page = document.body.dataset.page || 'home';

    const setActive = (key) =>
        links.forEach((l) => l.classList.toggle('active', l.dataset.nav === key));

    /* 移动端菜单 */
    if (toggle && linksBox) {
        toggle.addEventListener('click', () => {
            const open = document.body.classList.toggle('nav-open');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
        });
        linksBox.addEventListener('click', (e) => {
            if (e.target.closest('.nav-link')) {
                document.body.classList.remove('nav-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* 滚动监听：只跟踪当前页真实存在的锚点区块 */
    const spyEls = ['cover', 'gallery']
        .map((id) => document.getElementById(id))
        .filter(Boolean);
    const NAV_H = 84;

    const onScroll = () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 30);

        if (progress) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = max > 0 ? `${(y / max) * 100}%` : '0%';
        }

        if (page !== 'home' || spyEls.length === 0) return;
        let current = 'cover';
        spyEls.forEach((el) => {
            if (el.getBoundingClientRect().top <= NAV_H + 90) current = el.id;
        });
        setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    if (page === 'about') setActive('about');
    onScroll();
}
