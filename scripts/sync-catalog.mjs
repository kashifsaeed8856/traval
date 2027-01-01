import { writeFile } from "node:fs/promises";

const endpoint = "https://salmansports.com/wp-json/wc/store/v1/products";
const outputPath = new URL("../src/lib/imported-catalog.json", import.meta.url);
const categoriesOutputPath = new URL("../src/lib/imported-categories.json", import.meta.url);
const relatedOutputPath = new URL("../src/lib/imported-related-products.json", import.meta.url);
const knownProductSlugs = new Set();
const products = [];

function normalizeProduct(raw) {
  const categories = Array.isArray(raw.categories) ? raw.categories : [];
  const categorySlugs = categories.map((category) => category.slug).filter((slug) => typeof slug === "string");
  const primaryCategory = categories.find((category) => !String(category.slug).startsWith("hot-products-")) ?? categories[0];
  const attributes = (Array.isArray(raw.attributes) ? raw.attributes : []).map((attribute) => ({
    name: String(attribute.name ?? "Option"),
    options: (Array.isArray(attribute.terms) ? attribute.terms : []).map((term) => String(term.name)).filter(Boolean),
  })).filter((attribute) => attribute.options.length > 0);
  const sourceVariations = (Array.isArray(raw.variations) ? raw.variations : []).map((variation) => ({
    id: Number(variation.id),
    attributes: Object.fromEntries((Array.isArray(variation.attributes) ? variation.attributes : []).map((attribute) => {
      const name = String(attribute.name ?? "Option");
      const term = attributes.find((item) => item.name === name)?.options.find((option) => option.toLowerCase().replaceAll(" ", "-") === String(attribute.value).toLowerCase());
      return [name, term ?? String(attribute.value ?? "")];
    })),
    available: true,
  }));
  const optionsByAttribute = Object.fromEntries(attributes.map((attribute) => [
    attribute.name,
    [...new Set(sourceVariations.map((variation) => variation.attributes[attribute.name]).filter(Boolean))],
  ]));
  const priceUnits = Number(raw.prices?.price);
  const regularUnits = Number(raw.prices?.regular_price);
  const saleUnits = Number(raw.prices?.sale_price);
  const price = Number.isFinite(priceUnits) && priceUnits > 0 ? priceUnits / 100 : null;
  const regularPrice = Number.isFinite(regularUnits) && regularUnits > 0 ? regularUnits / 100 : null;
  const salePrice = raw.on_sale && Number.isFinite(saleUnits) && saleUnits > 0 ? saleUnits / 100 : null;
  const images = (Array.isArray(raw.images) ? raw.images : []).map((image) => image.src).filter((src) => typeof src === "string");
  const sizes = attributes.length === 1 ? optionsByAttribute[attributes[0].name] ?? [] : [];

  return {
    sourceProductId: Number(raw.id),
    slug: raw.slug,
    name: String(raw.name ?? ""),
    category: String(primaryCategory?.name ?? "Uncategorized"),
    categoryHref: primaryCategory?.slug ? `/product-category/${primaryCategory.slug}` : "/product-category/uncategorized",
    categorySlugs,
    image: images[0] ?? "",
    imageAlt: String(raw.images?.[0]?.alt || raw.name || "Product image"),
    gallery: images,
    price,
    regularPrice,
    salePrice,
    sku: typeof raw.sku === "string" && raw.sku ? raw.sku : undefined,
    sourceVerified: price !== null,
    sizes,
    requiresSelection: Boolean(raw.has_options || raw.type === "variable"),
    attributes,
    variations: sourceVariations,
    stockStatus: raw.is_in_stock ? "in stock" : "out of stock",
    isPurchasable: Boolean(raw.is_purchasable && raw.is_in_stock),
    description: String(raw.description ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
    shortDescription: String(raw.short_description ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
  };
}

for (let page = 1; ; page += 1) {
  const response = await fetch(`${endpoint}?per_page=100&page=${page}`, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`Catalog request failed on page ${page}: HTTP ${response.status}`);
  const records = await response.json();
  if (!Array.isArray(records) || records.length === 0) break;

  for (const raw of records) {
    if (!raw || typeof raw.slug !== "string" || !raw.slug || knownProductSlugs.has(raw.slug)) continue;
    knownProductSlugs.add(raw.slug);
    products.push(normalizeProduct(raw));
  }

  const totalPages = Number(response.headers.get("x-wp-totalpages"));
  if (Number.isFinite(totalPages) && totalPages > 0 && page >= totalPages) break;
}

const categories = [];
for (let page = 1; ; page += 1) {
  const response = await fetch(`https://salmansports.com/wp-json/wc/store/v1/products/categories?per_page=100&page=${page}`, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`Category request failed on page ${page}: HTTP ${response.status}`);
  const records = await response.json();
  if (!Array.isArray(records) || records.length === 0) break;
  categories.push(...records.map((record) => ({ id: record.id, label: String(record.name ?? ""), slug: String(record.slug ?? ""), description: String(record.description ?? ""), parentId: Number(record.parent ?? 0), productCount: Number(record.count ?? 0) })).filter((category) => category.slug));
  if (records.length < 100) break;
}

const orderedSlugsByCategory = new Map();
for (const category of categories) {
  const orderedSlugs = [];
  for (let page = 1; ; page += 1) {
    const query = new URLSearchParams({ category: String(category.id), orderby: "menu_order", order: "asc", per_page: "100", page: String(page) });
    const response = await fetch(`${endpoint}?${query}`, { headers: { accept: "application/json" } });
    if (!response.ok) throw new Error(`Category product order request failed for ${category.slug} page ${page}: HTTP ${response.status}`);
    const records = await response.json();
    if (!Array.isArray(records) || records.length === 0) break;
    for (const raw of records) {
      if (!raw || typeof raw.slug !== "string" || !raw.slug || knownProductSlugs.has(raw.slug)) continue;
      knownProductSlugs.add(raw.slug);
      products.push(normalizeProduct(raw));
    }
    orderedSlugs.push(...records.map((record) => record.slug).filter((slug) => typeof slug === "string"));
    const totalPages = Number(response.headers.get("x-wp-totalpages"));
    if ((Number.isFinite(totalPages) && page >= totalPages) || records.length < 100) break;
  }
  orderedSlugsByCategory.set(category.slug, new Map(orderedSlugs.map((slug, index) => [slug, index])));
}

const deduplicated = products;

for (const product of deduplicated) {
  product.categoryPositions = Object.fromEntries(product.categorySlugs.map((slug) => {
    const position = orderedSlugsByCategory.get(slug)?.get(product.slug);
    return [slug, position ?? Number.MAX_SAFE_INTEGER];
  }));
}

const categoryById = new Map(categories.map((category) => [category.id, category]));
function getCategoryPath(category) {
  const parent = categoryById.get(category.parentId);
  return parent ? `${getCategoryPath(parent)}/${category.slug}` : category.slug;
}

for (const product of deduplicated) {
  const orderedMemberships = categories.filter((category) => orderedSlugsByCategory.get(category.slug)?.has(product.slug));
  product.categorySlugs = [...new Set([...product.categorySlugs, ...orderedMemberships.map((category) => category.slug)])];
  product.categoryPositions = Object.fromEntries(orderedMemberships.map((category) => [
    category.slug,
    orderedSlugsByCategory.get(category.slug).get(product.slug),
  ]));

  if (orderedMemberships.length && (product.category === "Uncategorized" || product.categorySlugs.length === orderedMemberships.length)) {
    const primaryCategory = orderedMemberships.find((category) => !category.slug.startsWith("hot-products-")) ?? orderedMemberships[0];
    product.category = primaryCategory.label;
    product.categoryHref = `/product-category/${getCategoryPath(primaryCategory).split("/").map(encodeURIComponent).join("/")}`;
  }
}

const relatedProductsByCategory = {};
const decodeHtml = (value) => value.replaceAll("&amp;", "&").replaceAll("&ndash;", "–").replaceAll("&mdash;", "—").replaceAll("&quot;", "\"").replaceAll("&#8211;", "–").replaceAll("&#8212;", "—").replaceAll("&#039;", "'");
for (const category of categories) {
  const categoryPath = getCategoryPath(category).split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://salmansports.com/product-category/${categoryPath}/`, { headers: { accept: "text/html" } });
  if (!response.ok) throw new Error(`Related products request failed for ${category.slug}: HTTP ${response.status}`);
  const html = await response.text();
  const relatedIndex = html.toLowerCase().indexOf("related products");
  const sectionStart = relatedIndex >= 0 ? html.lastIndexOf("<section", relatedIndex) : -1;
  const sectionEnd = relatedIndex >= 0 ? html.indexOf("</section>", relatedIndex) : -1;
  const section = sectionStart >= 0 && sectionEnd >= 0 ? html.slice(sectionStart, sectionEnd + "</section>".length) : "";
  const relatedItems = [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(([, item]) => {
    const slug = item.match(/href=["'](?:https?:\/\/[^/"']+)?\/product\/([^/"'?]+)\/?(?:["'?])/i)?.[1];
    const rawName = item.match(/woocommerce-loop-product__title[^>]*>([\s\S]*?)<\/h[1-6]>/i)?.[1]?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const image = item.match(/data-src=["']([^"']+)["']/i)?.[1] ?? item.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
    const imageAlt = item.match(/<img[^>]+alt=["']([^"']*)["']/i)?.[1];
    return slug ? { slug, name: rawName ? decodeHtml(rawName) : undefined, image, imageAlt: imageAlt ? decodeHtml(imageAlt) : undefined } : null;
  }).filter((item) => item !== null);
  relatedProductsByCategory[category.slug] = [...new Map(relatedItems.map((item) => [item.slug, item])).values()];
}

const productsBySlug = new Map(products.map((product) => [product.slug, product]));
for (const [categorySlug, references] of Object.entries(relatedProductsByCategory)) {
  relatedProductsByCategory[categorySlug] = references.flatMap((reference) => {
    const product = productsBySlug.get(reference.slug);
    if (!product) return [];
    return [{
      slug: product.slug,
      name: reference.name ?? product.name,
      category: product.category,
      categoryHref: product.categoryHref,
      image: reference.image ?? product.image,
      imageAlt: reference.imageAlt ?? product.imageAlt,
      price: product.price,
      regularPrice: product.regularPrice,
      salePrice: product.salePrice,
      sourceVerified: product.sourceVerified,
    }];
  });
}

await writeFile(outputPath, `${JSON.stringify(deduplicated, null, 2)}\n`, "utf8");
await writeFile(categoriesOutputPath, `${JSON.stringify(categories, null, 2)}\n`, "utf8");
await writeFile(relatedOutputPath, `${JSON.stringify(relatedProductsByCategory, null, 2)}\n`, "utf8");
const verifiedPrices = deduplicated.filter((product) => product.sourceVerified).length;
const relatedCount = Object.values(relatedProductsByCategory).reduce((total, slugs) => total + slugs.length, 0);
console.log(`Saved ${deduplicated.length} unique products, ${categories.length} categories, and ${relatedCount} category-related products. ${verifiedPrices} prices are verified; ${deduplicated.length - verifiedPrices} products need price review.`);
