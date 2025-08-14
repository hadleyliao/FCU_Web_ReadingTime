function renderReadingTime(article) {
    // 如果沒有提供 article，則不需要渲染閱讀時間。
    if (!article) {
        return;
    }

    // 取得文章的所有文字內容
    const text = article.textContent;
    // 使用正則表達式匹配所有非空白字元組成的單詞
    const wordMatchRegExp = /[^\s]+/g; // Regular expression
    // 取得所有單詞的 iterator
    const words = text.matchAll(wordMatchRegExp);
    // 將 iterator 轉為陣列，計算單詞數量
    const wordCount = [...words].length;
    // 以每分鐘 200 字為基準，計算閱讀時間（分鐘，四捨五入）
    const readingTime = Math.round(wordCount / 200);
    // 建立一個 <p> 標籤作為閱讀時間徽章
    const badge = document.createElement("p");
    // 套用 Medium 文章標頭資訊的樣式
    badge.classList.add("color-secondary-text", "type--caption");
    // 設定徽章的文字內容，顯示閱讀時間
    badge.textContent = `⏱️ ${readingTime} min read`;

    // 支援 API 參考文件，尋找 h1 標題
    const heading = article.querySelector("h1");
    // 支援帶有日期的文章，尋找 time 標籤的父節點
    const date = article.querySelector("time")?.parentNode;

    // 將閱讀時間徽章插入在日期或標題之後
    (date ?? heading).insertAdjacentElement("afterend", badge);
}

// 執行函式，將閱讀時間渲染到第一個 <article> 元素
renderReadingTime(document.querySelector("article"));