import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteBase = "https://jiggyj744-ctrl.github.io";
const errors = [];

const regionalPattern = /(?:^|\/)(?:seoul|gyeonggi|incheon|busan|daegu|daejeon|gwangju|ulsan|suwon|yongin|seongnam|goyang|bucheon|hwaseong|gimpo|namyangju|cheonan|cheongju|jeju)-[a-z0-9-]+/i;
const crossSiteTerms = ["sharejibun.github.io", "open.kakao.com", "blogsms.net"];

// 1. Check blog JSONs & directories for zero regional slugs and <15% paragraph duplication
const jsonDir = path.join(root, "content", "blog-posts");
const jsonFiles = fs.readdirSync(jsonDir).filter((f) => f.endsWith(".json")).sort();
if (jsonFiles.length !== 16) {
  errors.push(`Expected 16 pillar blog JSON files, found ${jsonFiles.length}`);
}

const blogParas = [];
const validTypes = new Set([
  "공유물 지분 매도",
  "지분경매 사건 검토",
  "상속 지분 정리",
  "토지 지분",
  "상가·건물 지분",
  "공유자 갈등",
]);

const blogSlugs = [];
for (const file of jsonFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(jsonDir, file), "utf8"));
  blogSlugs.push(data.slug);
  if (regionalPattern.test(data.slug)) {
    errors.push(`Regional blog slug still present in JSON: ${data.slug}`);
  }
  if (!validTypes.has(data.defaultType)) {
    errors.push(`Invalid defaultType "${data.defaultType}" in ${file}`);
  }
  for (const sec of data.sections || []) {
    for (const p of sec.paragraphs || []) {
      blogParas.push(p.trim());
    }
  }
  const htmlPath = path.join(root, data.slug, "index.html");
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing rendered blog HTML: ${data.slug}/index.html`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const req of ['class="bluf-box"', 'class="geo-table"', '"BreadcrumbList"', '"BlogPosting"', '"FAQPage"', '"dateModified"', '/?type=', 'id="mobile-nav"']) {
    if (!html.includes(req)) {
      errors.push(`Blog HTML ${data.slug} missing ${req}`);
    }
  }
}

const uniqueBlogParas = new Set(blogParas);
const blogDupRatio = blogParas.length ? (blogParas.length - uniqueBlogParas.size) / blogParas.length : 0;
if (blogDupRatio >= 0.15) {
  errors.push(`Blog paragraph duplication ratio too high: ${(blogDupRatio * 100).toFixed(1)}%`);
}

for (const entry of fs.readdirSync(path.join(root, "blog"), { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === "category" || entry.name === "assets") continue;
  if (regionalPattern.test(entry.name)) {
    errors.push(`Regional blog directory still exists: blog/${entry.name}`);
  }
}

// 2. Check all 6 service pages
const serviceSlugs = [
  "share-purchase",
  "share-auction",
  "inherited-share",
  "land-share",
  "co-ownership-dispute",
  "commercial-share",
];
const serviceDetails = [];
for (const slug of serviceSlugs) {
  const htmlPath = path.join(root, "services", slug, "index.html");
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing service HTML: services/${slug}/index.html`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const req of ['class="bluf-box"', 'class="geo-table"', '"BreadcrumbList"', '"Service"', '"FAQPage"', 'id="consult"', 'data-default-type="', 'id="mobile-nav"']) {
    if (!html.includes(req)) {
      errors.push(`Service HTML services/${slug} missing ${req}`);
    }
  }
  for (const m of html.matchAll(/<div class="metric-grid">[\s\S]*?<p>([\s\S]*?)<\/p>/g)) {
    serviceDetails.push(m[1].trim());
  }
}
if (serviceDetails.length !== new Set(serviceDetails).size) {
  errors.push(`Duplicate service detail paragraphs detected (${serviceDetails.length} total vs ${new Set(serviceDetails).size} unique)`);
}

// 3. Check sitemap.xml, robots.txt, llms.txt, llms-full.txt, feed.xml, rss.xml
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
for (const loc of [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) => m[1])) {
  const rel = loc.replace(siteBase, "");
  if (rel.startsWith("/blog/") && regionalPattern.test(rel)) {
    errors.push(`Regional blog URL in sitemap.xml: ${loc}`);
  }
  if (rel.startsWith("/blog/category/")) {
    errors.push(`Blog category URL should not be in sitemap.xml: ${loc}`);
  }
}

const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
for (const bot of ["Yeti", "Googlebot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "GPTBot"]) {
  if (!robots.includes(`User-agent: ${bot}`)) {
    errors.push(`robots.txt missing User-agent: ${bot}`);
  }
}

for (const llmsFile of ["llms.txt", "llms-full.txt"]) {
  const content = fs.readFileSync(path.join(root, llmsFile), "utf8");
  for (const slug of serviceSlugs) {
    if (!content.includes(`${siteBase}/services/${slug}/`)) {
      errors.push(`${llmsFile} missing service URL: /services/${slug}/`);
    }
  }
  for (const slug of blogSlugs) {
    if (!content.includes(`${siteBase}/${slug}/`)) {
      errors.push(`${llmsFile} missing blog URL: /${slug}/`);
    }
  }
}

for (const feedFile of ["feed.xml", "rss.xml"]) {
  const content = fs.readFileSync(path.join(root, feedFile), "utf8");
  if (!content.includes("<content:encoded>")) {
    errors.push(`${feedFile} missing <content:encoded>`);
  }
  for (const slug of blogSlugs) {
    if (!content.includes(`${siteBase}/${slug}/`)) {
      errors.push(`${feedFile} missing blog URL: /${slug}/`);
    }
  }
}

// 4. Cross-site contamination scan across public files
const walkPublic = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "tools", "scripts", "ops", "workers", "wordpress", ".github"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkPublic(full);
    } else if (/\.(html|xml|txt|js|css|json)$/i.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      for (const term of crossSiteTerms) {
        if (content.includes(term)) {
          errors.push(`Cross-site term "${term}" found in ${path.relative(root, full)}`);
        }
      }
    }
  }
};
walkPublic(root);

if (errors.length) {
  console.error("SEO_GEO_VERIFY_FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(`SEO_GEO_VERIFY_OK: ${blogSlugs.length} pillar blogs (${blogParas.length} paras, ${(blogDupRatio * 100).toFixed(1)}% dup), ${serviceSlugs.length} unique services, 0 regional/cross-site leaks.`);
