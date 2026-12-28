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
  "myhoney-remedy-shampoo": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIUFO+BE2HLE+3POS+62ENL" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=260112597911&wid=001&eno=01&mid=s00000017326001&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIUFO+BE2HLE+3POS+62ENL" alt="">`,
  "87saku-hair-dryer": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIS30+47GZM+5LDG+1UKPU1" rel="nofollow"><img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261216974626&wid=001&eno=01&mid=s00000027666001&mc=1"></a><img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIS30+47GZM+5LDG+1UKPU1" alt="">`,
  "hahonico-microfiber-oil": `<a href="https://px.a8.net/svt/ejp?a8mat=4BIS30+IGGJ6+2ZJE+1UDBEA" rel="nofollow"><img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261216974623&wid=001&eno=01&mid=s00000013937001&mc=1"></a><img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIS30+IGGJ6+2ZJE+1UDBEA" alt="">`,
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

function productCard(product) {
  const specs = product.specs.map((spec) => `<li>${safeText(spec)}</li>`).join("");
  const cautions = product.cautions.length ? `<p class="caution"><b>確認事項</b>${product.cautions.map(safeText).join("・")}</p>` : "";
  const kind = product.category === "hair-oil" ? "HAIR OIL" : product.category === "shampoo" ? "SHAMPOO" : product.category === "haircare-set" ? "HAIR CARE SET" : product.category === "iron" ? "HAIR IRON" : "HAIR DRYER";
  const hasAffiliateLink = product.affiliate_url && product.affiliate_url !== "TODO_A8_LINK" && product.affiliate_url.startsWith("https://");
  const banner = banners[product.id];
  const art = banner
    ? `<div class="product-banner" role="group" aria-label="${safeText(product.name)}の広告">${banner}</div>`
    : `<div class="product-art" aria-hidden="true"><div class="product-shape shape-${safeText(product.accent)}"></div><span class="art-product-kind">${kind}</span><span class="art-product-caption">${hasAffiliateLink ? "イメージ" : "提携審査中"}</span></div>`;
  return `<article class="product-card tone-${safeText(product.accent)}" data-category="${safeText(product.category)}" data-concerns="${safeText(product.concerns.join(" "))}" data-product-id="${safeText(product.id)}">
    ${art}
    <div class="product-content"><div class="product-kicker"><span>${safeText(product.brand)} · ${safeText(categoryNames[product.category])}</span><span class="pr-badge">${hasAffiliateLink ? "PR" : product.id === "kinujo-hair-dryer" ? "審査中" : "リンク準備中"}</span></div><h3>${safeText(product.name)}</h3><div class="price">¥${yen.format(product.price_jpy)}<small>税込・掲載価格</small></div><p class="checked">価格確認日：${priceDate(product.price_checked_at)}</p><p class="product-price-note">${safeText(product.price_note)}</p><ul class="spec-list">${specs}</ul><p class="for-whom"><b>選ぶ目安</b>${safeText(product.target)}</p>${cautions}${purchaseAction(product)}</div>
  </article>`;
}

function comparisonRow(product) {
  const name = `${safeText(product.name)}<small>${safeText(categoryNames[product.category])} · ${safeText(product.brand)}</small>`;
  const specText = product.specs.map(safeText).join("<br>");
  return `<tr><th scope="row">${name}</th><td>¥${yen.format(product.price_jpy)}<small>${priceDate(product.price_checked_at)}確認</small><small>${safeText(product.price_note)}</small></td><td>${specText}</td><td>${safeText(product.target)}</td></tr>`;
}

// Run node build.cjs after editing products or FAQ.
const fs = require("node:fs");
const {products} = require("./src/data/products.json");
let html = fs.readFileSync("index.html", "utf8");
function insert(key, content) {
  const start = "<!-- " + key + " -->";
  const end = "<!-- /" + key + " -->";
  const pos = html.indexOf(start);
  const stop = html.indexOf(end);
  if (pos < 0 || stop < pos) throw Error(key);
  html = html.slice(0, pos + start.length) + "\n" + content + "\n" + html.slice(stop);
}
insert("productGrid", products.map(productCard).join("\n"));
const counts = { all: products.length };
for (const type of ["Dryers", "Iron", "Care"]) {
  const rows = products.filter(p => (p.category === "dryer" ? "Dryers" : p.category === "iron" ? "Iron" : "Care") === type);
  counts[type === "Dryers" ? "dryer" : type.toLowerCase()] = rows.length;
  insert("compare" + type, rows.map(comparisonRow).join("\n"));
}
html = html
  .replace(/家電とヘアケア用品の\d+点/, `家電とヘアケア用品の${products.length}点`)
  .replace(/(data-filter="(all|dryer|iron|care)">[^<]+（)\d+）/g,
    (_, label, key) => `${label}${counts[key]}）`)
  .replace(/ほか\d+商品にアフィリエイトリンク/, `ほか${products.filter(p => p.affiliate_url?.startsWith("https://")).length}商品にアフィリエイトリンク`)
  .replace(/\d+商品の画像はA8/g, `${products.filter(p => banners[p.id]).length}商品の画像はA8`);
const url = "https://x7m4q9v2k6.github.io/asakami-lab/";
const title = "朝髪ラボ｜ヘアアイロン・ドライヤー・ヘアオイルの選び方と仕様比較";
const description = `朝の髪のうねりや広がり、毛先のパサつきが気になる方へ。ドライヤー、ヘアアイロン、ヘアオイルなど${products.length}商品の税込価格と仕様を比較。重さや風量、設定温度など、悩みに合わせた選び方を紹介します。価格確認日を掲載。広告・PRを含みます。`;
const faq = html.split('class="faq-list">')[1].split("</section>")[0];
const questions = Array.from(faq.matchAll(/<summary>([^<]+)<span>＋<\/span><\/summary><p>([^<]+)<\/p>/g),
  ([,name,text]) => ({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}));
if (!questions.length || questions.length !== faq.split("<details>").length - 1) throw Error("Check FAQ markup");
const publisher = {"@id":url+"#organization"};
const schema = {"@context":"https://schema.org","@graph":[
  {"@type":"WebSite",name:"朝髪ラボ",url,publisher},
  {"@type":"Organization",...publisher,name:"朝髪ラボ",url,email:"asakami.lab.info@gmail.com"},
  {"@type":"ItemList",numberOfItems:products.length,
    itemListElement:products.map((product, index) => ({
      "@type":"ListItem", position:index + 1, name:product.name
    }))},
  {"@type":"FAQPage",mainEntity:questions}
]};
const social = {title,description,image:url+"og.png","image:alt":"朝髪ラボ｜ヘア家電とヘアケア用品の選び方"};
function tags(attribute, prefix, fields) {
  return Object.entries(fields).map(([k,v]) => '  <meta '+attribute+'="'+prefix+':'+k+'" content="'+safeText(v)+'">').join("\n");
}
insert("seo", [
  '  <meta name="google-site-verification" content="AcBTZFGqrAnVmt1t53BOQZk2kjlAWJAsrwlpvW9jexs" />',
  '  <title>'+title+'</title>',
  '  <meta name="description" content="'+description+'">',
  '  <link rel="canonical" href="'+url+'">',
  tags("property","og",{...social,type:"website",url,locale:"ja_JP",site_name:"朝髪ラボ"}),
  tags("name","twitter",{...social,card:"summary_large_image"}),
  '  <script type="application/ld+json">'+JSON.stringify(schema,null,2)+'</script>'
].join("\n"));
fs.writeFileSync("index.html",html);

const guidePath = "guides/dryer-spec-check/";
if (!fs.readFileSync(guidePath + "index.html", "utf8").includes('rel="canonical" href="' + url + guidePath + '"')) throw Error("Check dryer guide canonical");
const lastmod = ["2026-12-28", ...products.map(p => p.price_checked_at)].sort().at(-1);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
  <url>
    <loc>${url}${guidePath}</loc>
  </url>
</urlset>
`);
