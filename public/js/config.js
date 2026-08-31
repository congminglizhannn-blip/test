/**
 * config.js —— 全站配置（export 给 api.js 等模块使用）
 * ⚠️ 请将 API_KEY 替换为你自己的真实 Pexels API Key（https://www.pexels.com/api/）
 */
export const CONFIG = {
    API_KEY: 'D0N5vGFjPdZBfoGWz3jKfZzkW7YG8TxPTKQwEM1B1xlpvpZOkOdL10FK',
    SEARCH_QUERY: '森林',      // 搜索关键词
    COLOR: 'green',            // 筛选绿色
    ORIENTATION: 'landscape',  // 横屏
    LOCALE: 'zh-CN',           // 中文结果
    PER_PAGE: 12,              // 每页数量
    MAX_PAGE: 5,               // 「随机探索」可随机的最大页码
    REQUEST_TIMEOUT: 6000,     // 请求超时（毫秒），超时自动回退备用图库
};
