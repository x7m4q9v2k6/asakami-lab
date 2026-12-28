const categoryNames = { dryer: "ドライヤー", iron: "ヘアアイロン", "haircare-set": "ヘアケアセット", "hair-oil": "ヘアオイル", shampoo: "シャンプー" };

function render() {
  const products = Array.from(document.querySelectorAll("#productGrid article"), card => ({card, category: card.dataset.category, concerns: card.dataset.concerns.split(" ")}));
  document.querySelectorAll("#productFilters [data-filter]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("#productFilters [data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    products.forEach((product) => {
      const card = product.card;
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
    document.querySelector("#resultCards").replaceChildren(...selected.map(({card}) => {
      const copy = card.cloneNode(true);
      copy.hidden = false;
      copy.classList.add("compact-product");
      return copy;
    }));
    const result = document.querySelector("#result"); result.hidden = false; result.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a.product-link[href], .product-banner a[href]");
  if (!link) return;
  const card = link.closest("[data-product-id]");
  if (!card) return;
  window.asagamiAnalytics?.track("affiliate_click", {
    product_id: card.dataset.productId,
    placement: card.closest("#resultCards") ? "diagnosis" : "catalog",
    link_type: link.closest(".product-banner") ? "banner" : "text",
  });
});

document.querySelector("#resetQuiz").addEventListener("click", () => {
  document.querySelector("#quiz").reset();
  document.querySelector("#result").hidden = true;
  document.querySelector("#diagnosis").scrollIntoView({ behavior: "smooth", block: "start" });
});

render();
