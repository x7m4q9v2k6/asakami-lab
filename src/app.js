const categoryNames = { dryer: "ドライヤー", iron: "ヘアアイロン", "haircare-set": "ヘアケアセット", "hair-oil": "ヘアオイル", shampoo: "シャンプー" };

let comparison = null;

function render() {
  const products = Array.from(document.querySelectorAll("#productGrid article"), card => ({card, category: card.dataset.category, concerns: card.dataset.concerns.split(" ")}));
  const selection = document.querySelector("#reelSelection");
  const reels = {
    "#reel-oil": ["ヘアオイル", "emma-cocarne-hair-oil", "hahonico-microfiber-oil"],
    "#reel-dryer": ["ドライヤー", "rede-hairdry", "87saku-hair-dryer"],
  };
  let buttonHash = null;
  function showReel() {
    const entry = buttonHash === location.hash ? "button" : "hash";
    buttonHash = null;
    const reel = reels[location.hash];
    if (!Array.isArray(reel)) {
      if (!selection.hidden) document.querySelector('[data-filter="all"]').click();
      return;
    }
    comparison = { topic: location.hash.slice(6), compare_entry: entry };
    const [title, ...ids] = reel;
    products.forEach(({card}) => { card.hidden = !ids.includes(card.dataset.productId); });
    document.querySelectorAll("#productFilters .active").forEach(el => el.classList.remove("active"));
    selection.textContent = "Instagramで紹介した" + title + "２点｜全商品に戻るには「すべて」を選択";
    selection.hidden = false;
    document.querySelector("#products").scrollIntoView();
  }
  window.addEventListener("hashchange", showReel);
  document.querySelectorAll(".reel-links a").forEach(a => a.addEventListener("click", (event) => {
    if (!event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      buttonHash = a.hash;
      if (location.hash === a.hash) showReel();
    }
    window.asagamiAnalytics?.track("reel_compare_click", { topic: a.hash.slice(6) });
  }));
  showReel();
  document.querySelectorAll("#productFilters [data-filter]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("#productFilters [data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    comparison = null;
    selection.hidden = true;
    if (Array.isArray(reels[location.hash])) history.replaceState(null, "", "#products");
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
    const linked = ({card}) => Number(Boolean(card.querySelector("a.product-link[href], .product-banner a[href]")));
    const selected = products.filter(product => product.concerns.includes(concern))
      .sort((a, b) => linked(b) - linked(a));
    document.querySelector("#resultReason").textContent = `${categoryNames[selected[0]?.category] ?? "該当カテゴリ"}から、販売リンクのある候補を先に表示しています。価格・内容・注意事項を比べてご検討ください。`;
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
  const context = card.closest("#productGrid") && comparison;
  window.asagamiAnalytics?.track("affiliate_click", {
    product_id: card.dataset.productId,
    placement: context ? "reel_compare" : card.closest("#resultCards") ? "diagnosis" : "catalog",
    ...context,
    link_type: link.closest(".product-banner") ? "banner" : "text",
  });
});

document.querySelector("#resetQuiz").addEventListener("click", () => {
  document.querySelector("#quiz").reset();
  document.querySelector("#result").hidden = true;
  document.querySelector("#diagnosis").scrollIntoView({ behavior: "smooth", block: "start" });
});

render();
