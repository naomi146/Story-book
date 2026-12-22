/*
 * 晝涼網站內容資料庫
 * 新增內容時請依照下方格式加入陣列；級別請使用 N1、N2、N3、N4、N5。
 * 故事：{ title, date, level, summary, content, image, daySummary }\n * 每日插畫：同一天的故事共用 image 路徑，例如 assets/images/2026-12-22.png；daySummary 為當日統整。
 * 文法：{ level, title, category, explanation, example, translation }
 * 單字：{ level, word, reading, meaning, example }
 */
window.STORYBOOK_CONTENT = {
  stories: [],
  grammar: [],
  vocabulary: []
};
