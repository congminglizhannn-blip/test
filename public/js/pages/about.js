/**
 * pages/about.js —— 关于页入口模块（about.html 通过 <script type="module"> 引入）
 * 关于页是纯静态内容，只需共享组件：导航 / 滚动显现 / 数字滚动 / 萤火虫
 */
import { initNavbar } from '../navbar.js';
import { initReveal, initCounters } from '../reveal.js';
import { initFireflies } from '../particles.js';

initNavbar();
initFireflies(document.getElementById('fireflies'), 12);
initReveal();
initCounters();
