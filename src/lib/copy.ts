import { siteConfig } from "../../site.config";
const en = {
  products: "Products", projects: "Projects", browse: "Browse products", lineup: "Product lineup",
  all: "All categories", uncategorized: "Other products", details: "View details", contact: "Contact",
  inquiry: "Discuss your requirements", models: "Models", specs: "Specifications", series: "Series specifications",
  seeSpecs: "See specifications", back: "All products", viewProjects: "View projects", related: "Related products",
  viewProject: "View project", skip: "Skip to content", category: "Category", result: "products",
  solutions: "Applications", footerNavigation: "Explore",
  noProjects: "Project information will be added when available.", noSpecs: "Contact us to confirm the configuration.",
  requestQuote: "Request a Quote",
};
const zh: typeof en = {
  products: "产品服务", projects: "工程案例", browse: "浏览产品服务", lineup: "主推产品",
  all: "全部分类", uncategorized: "其他产品", details: "查看详情", contact: "项目询盘",
  inquiry: "咨询项目选型", models: "型号", specs: "产品规格", series: "系列规格",
  seeSpecs: "查看规格", back: "全部产品", viewProjects: "查看工程案例", related: "相关产品",
  viewProject: "查看案例", skip: "跳至正文", category: "产品分类", result: "个产品",
  solutions: "应用方案", footerNavigation: "栏目导航",
  noProjects: "工程资料将于确认后补充。", noSpecs: "具体配置请联系确认。",
  requestQuote: "获取报价",
};
export const copy = siteConfig.language.startsWith("zh") ? zh : en;
