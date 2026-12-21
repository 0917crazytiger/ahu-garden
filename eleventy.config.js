import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import { posix as path } from "node:path";

const site = new URL(process.env.SITE_URL || "http://localhost:4173/");
site.pathname = site.pathname.replace(/\/*$/, "/");

// Keep editorial dates stable when the same repo is built on different machines.
const calendar = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
});
function day(value) {
  if (!(value instanceof Date) && !/^\d{4}-\d{2}-\d{2}(?:T\d\d:\d\d(?::\d\d)?(?:Z|[+-]\d\d:\d\d))?$/.test(value)) {
    throw new Error("日期请填 YYYY-MM-DD，带时间请写明时区");
  }
  return calendar.format(new Date(value));
}

function checkEntry({data, inputPath}) {
  const fail = msg => { throw new Error(inputPath + " — " + msg); };
  if (!data.title || !data.date) fail("请填写标题 title 和首发日期 date");
  if (inputPath.includes("/links/") && !data.link) fail("请填写收藏网址 link");
  if (data.draft) fail("请把草稿移到 drafts/，公开前再放入 content/");
  const published = day(data.date);
  if (data.created && day(data.created) > published) fail("创建日期不能晚于首发日期");
  if (data.updated && day(data.updated) < published) fail("更新日期不能早于首发日期");
  for (const field of ["bilibili", "wechat", "demo", "repo", "link"]) {
    if (data[field] && !/^https?:\/\//i.test(data[field])) fail(field + " 应填写完整网址");
  }
  for (const channel of ["bilibili", "wechat"]) {
    const sent = data[channel + "Date"];
    if (sent && !data[channel]) fail("请补上 " + channel + " 的发布链接");
    if (sent) day(sent);
  }
}

// GitHub and Obsidian resolve links from the source .md file. Eleventy
// moves single-file articles into subfolders, then applies the Pages prefix.
function gardenLinks(md) {
  md.core.ruler.after("inline", "garden-links", state => {
    const source = state.env?.page?.inputPath?.replaceAll("\\", "/");
    if (!source) return;
    const folder = path.dirname(source.replace(/^(?:\.\/)?content\//, ""));
    for (const block of state.tokens) {
      for (const token of block.children ?? []) {
        const attr = token.type === "link_open" ? "href" : token.type === "image" ? "src" : null;
        if (!attr) continue;
        const ref = token.attrGet(attr);
        if (!ref || /^(?:[a-z][\w+.-]*:|[/?#])/i.test(ref)) continue;
        const [, file, tail] = ref.match(/^([^?#]*)(.*)$/);
        const target = path.join("/", folder, file)
          .replace(/\/index\.md$/i, "/").replace(/\.md$/i, "/");
        token.attrSet(attr, target + tail);
      }
    }
  });
}

export default function(config) {
  config.amendLibrary("md", gardenLinks);
  config.addPlugin(EleventyHtmlBasePlugin, { baseHref: site.pathname });
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy("content/works/**/*.{png,jpg,jpeg,webp,svg,avif,gif}");
  config.addPassthroughCopy("content/notes/**/*.{png,jpg,jpeg,webp,svg,avif,gif}");
  config.addFilter("ymd", day);
  config.addFilter("forWork", (items, slug) => items.filter(item => item.data.work === slug));
  config.addFilter("workBySlug", (items, slug) => items.find(item => item.fileSlug === slug));
  config.addFilter("firstN", (xs, n) => xs.slice(0,n));
  config.addFilter("selected", xs => {
    const featured = xs.filter(x => x.data.featured);
    return featured.length ? featured : xs;
  });
  config.addFilter("pad", value => String(value).padStart(2, "0"));
  for (const section of ["works", "notes", "links", "questions"]) {
    config.addCollection(section, api => {
      const items = api.getFilteredByGlob("content/" + section + "/**/*.md");
      items.forEach(checkEntry);
      if (section === "notes" || section === "questions") {
        const projects = api.getFilteredByGlob("content/works/**/*.md");
        const slugs = new Set(projects.map(item => item.fileSlug));
        if (slugs.size !== projects.length) throw new Error("作品目录名须唯一");
        for (const item of items) {
          if (section === "questions" && !item.data.work) {
            throw new Error(item.inputPath + " 请填写关联作品 work");
          }
          if (item.data.work && !slugs.has(item.data.work)) {
            throw new Error(item.inputPath + " 找不到对应作品 " + item.data.work);
          }
        }
      }
      if (section === "questions") {
        return items.sort((a, b) => a.fileSlug.localeCompare(b.fileSlug, "en", { numeric: true }));
      }
      return items.sort((a,b) => b.date - a.date);
    });
  }
  config.addCollection("updates", api => api.getFilteredByGlob(["content/works/**/*.md", "content/notes/**/*.md", "content/questions/**/*.md"]).sort((a,b) => b.date - a.date));
  for (const folder of [".obsidian", ".trash", "drafts", "private"]) {
    config.ignores.add(`content/**/${folder}/**`);
  }
  return {
    dir: { input: "content", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk"]
  };
}
