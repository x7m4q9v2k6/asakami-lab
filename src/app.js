const DATA_URL = "./src/data/products.json?v=20261215-4";
const yen = new Intl.NumberFormat("ja-JP");
const categoryNames = { dryer: "ドライヤー", iron: "ヘアアイロン", "haircare-set": "ヘアケアセット", "hair-oil": "ヘアオイル", shampoo: "シャンプー" };
const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const priceDate = (value) => value ? `${value.slice(0, 4)}年${Number(value.slice(5, 7))}月${Number(value.slice(8, 10))}日` : "確認日未設定";

function purchaseAction(product) {
  const url = product.affiliate_url;
  if (url && url !== "TODO_A8_LINK" && url.startsWith("https://")) return `<a class="product-link" href="${safeText(url)}" target="_blank" rel="sponsored noopener noreferrer">販売ページを確認 <span aria-hidden="true">↗</span><small>広告・PR</small></a>`;
  const pendingLabel = product.id === "kinujo-hair-dryer" ? "提携審査中" : "リンク設定予定";
  return `<span class="product-link is-pending" aria-disabled="true">${pendingLabel} <span aria-hidden="true">↗</span></span>`;
}

// A8.net 発行コード（計測画像を含めて原文のまま掲載）
const banners = {
  "rede-hairdry": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIRAH+CPUDQY+4KJC+HXKQP" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www24.a8.net/svt/bgt?aid=261215657769&wid=002&eno=01&mid=s00000021324003012000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIRAH+CPUDQY+4KJC+HXKQP" alt="">`,
  "rede-hair-straight": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIRAH+CPUDQY+4KJC+HVNAP" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261215657769&wid=002&eno=01&mid=s00000021324003003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIRAH+CPUDQY+4KJC+HVNAP" alt="">`,
  "emma-cocarne-hair-oil": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIRAH+CPUDQY+4KJC+HI18I" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261215657767&wid=002&eno=01&mid=s00000021324002010000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIRAH+CPUDQY+4KJC+HI18I" alt="">`,
  "sakyu-trial-set": `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ3A7+CPUDQY+63K4+5YJRM" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261215657771&wid=002&eno=01&mid=s00000027838001003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BJ3A7+CPUDQY+63K4+5YJRM" alt="">`,
  "ankhcross-shampoo": `<a href="https://px.a8.net/svt/ejp?a8mat=4B1BLW+CPUDQY+3J4M+6LP04" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261215657768&wid=002&eno=01&mid=s00000017313001011000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4B1BLW+CPUDQY+3J4M+6LP04" alt="">`,
  "lasana-premior-starter": `<a href="https://px.a8.net/svt/ejp?a8mat=4B1BLS+CPUDQY+10L0+6LP03" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www21.a8.net/svt/bgt?aid=261215657772&wid=002&eno=01&mid=s00000001148021011000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4B1BLS+CPUDQY+10L0+6LP03" alt="">`,
};

function productCard(product, compact = false) {
  const specs = product.specs.map((spec) => `<li>${safeText(spec)}</li>`).join("");
  const cautions = product.cautions.length ? `<p class="caution"><b>確認事項</b>${product.cautions.map(safeText).join("・")}</p>` : "";
  const kind = product.category === "hair-oil" ? "HAIR OIL" : product.category === "shampoo" ? "SHAMPOO" : product.category === "haircare-set" ? "HAIR CARE SET" : product.category === "iron" ? "HAIR IRON" : "HAIR DRYER";
  const banner = banners[product.id];
  const art = banner
    ? `<div class="product-banner">${banner}</div>`
    : `<div class="product-art" aria-hidden="true"><div class="product-shape shape-${safeText(product.accent)}"></div><span class="art-product-kind">${kind}</span><span class="art-product-caption">商品画像は許諾確認後に掲載</span></div>`;
  const hasAffiliateLink = product.affiliate_url && product.affiliate_url !== "TODO_A8_LINK" && product.affiliate_url.startsWith("https://");
  return `<article class="product-card tone-${safeText(product.accent)}${compact ? " compact-product" : ""}" data-product-id="${safeText(product.id)}">
    ${art}
    <div class="product-content"><div class="product-kicker"><span>${safeText(product.brand)} · ${safeText(categoryNames[product.category])}</span><span class="pr-badge">${hasAffiliateLink ? "PR" : product.id === "kinujo-hair-dryer" ? "審査中" : "リンク準備中"}</span></div><h3>${safeText(product.name)}</h3><div class="price">¥${yen.format(product.price_jpy)}<small>税込・掲載価格</small></div><p class="checked">価格確認日：${priceDate(product.price_checked_at)}</p><p class="product-price-note">${safeText(product.price_note)}</p><ul class="spec-list">${specs}</ul><p class="for-whom"><b>選ぶ目安</b>${safeText(product.target)}</p>${cautions}${purchaseAction(product)}</div>
  </article>`;
}

function comparisonRow(product) {
  const name = `${safeText(product.name)}<small>${safeText(categoryNames[product.category])} · ${safeText(product.brand)}</small>`;
  const specText = product.specs.map(safeText).join("<br>");
  return `<tr><th scope="row">${name}</th><td>¥${yen.format(product.price_jpy)}<small>${priceDate(product.price_checked_at)}確認</small><small>${safeText(product.price_note)}</small></td><td>${specText}</td><td>${safeText(product.target)}</td></tr>`;
}

function render(data) {
  const products = data.products;
  const grid = document.querySelector("#productGrid");
  grid.innerHTML = products.map((product) => productCard(product)).join("");

  const dryerProducts = products.filter((product) => product.category === "dryer");
  const ironProducts = products.filter((product) => product.category === "iron");
  const careProducts = products.filter((product) => ["haircare-set", "hair-oil", "shampoo"].includes(product.category));
  document.querySelector("#compareDryers").innerHTML = dryerProducts.map((product) => comparisonRow(product)).join("");
  document.querySelector("#compareIron").innerHTML = ironProducts.map((product) => comparisonRow(product)).join("");
  document.querySelector("#compareCare").innerHTML = careProducts.map(comparisonRow).join("");

  document.querySelectorAll("#productFilters [data-filter]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("#productFilters [data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    products.forEach((product) => {
      const card = grid.querySelector(`[data-product-id="${CSS.escape(product.id)}"]`);
      const visible = filter === "all" || (filter === "dryer" && product.category === "dryer") || (filter === "iron" && product.category === "iron") || (filter === "care" && ["haircare-set", "hair-oil", "shampoo"].includes(product.category));
      if (card) card.hidden = !visible;
    });
  }));

  document.querySelector("#quiz").addEventListener("submit", (event) => {
    event.preventDefault();
    const concern = new FormData(event.currentTarget).get("concern");
    window.asagamiAnalytics?.track("diagnosis_submit", { concern });
    const selected = products.filter((product) => product.concerns.includes(concern));
    document.querySelector("#resultReason").textContent = `${categoryNames[selected[0]?.category] ?? "該当カテゴリ"}から、掲載順に候補を表示しています。価格・内容・注意事項を比べてご検討ください。`;
    document.querySelector("#resultCards").innerHTML = selected.length ? selected.map((product) => productCard(product, true)).join("") : '<p class="load-error">この条件の商品は現在掲載されていません。</p>';
    const result = document.querySelector("#result"); result.hidden = false; result.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest(".product-link[href]");
  if (!link) return;
  const card = link.closest("[data-product-id]");
  if (!card) return;
  window.asagamiAnalytics?.track("affiliate_click", { product_id: card.dataset.productId });
});

document.querySelector("#resetQuiz").addEventListener("click", () => {
  document.querySelector("#quiz").reset();
  document.querySelector("#result").hidden = true;
  document.querySelector("#diagnosis").scrollIntoView({ behavior: "smooth", block: "start" });
});

fetch(DATA_URL).then((response) => { if (!response.ok) throw new Error("商品データを読み込めませんでした"); return response.json(); }).then(render).catch(() => {
  document.querySelector("#productGrid").innerHTML = '<p class="load-error">商品情報を読み込めませんでした。サイトをローカルサーバー経由で開き、src/data/products.json が配置されていることをご確認ください。</p>';
  for (const id of ["compareDryers", "compareIron", "compareCare"]) document.querySelector(`#${id}`).innerHTML = '<tr><td colspan="4">商品情報を読み込めませんでした。</td></tr>';
});
