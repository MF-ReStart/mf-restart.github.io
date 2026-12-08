# 荒原饮露的笔记

基于 **Astro + Tailwind CSS + TypeScript** 构建的个人博客与技术笔记站点，采用三栏科学阅读布局，通过 GitHub Actions 自动部署至 GitHub Pages（[https://missf.top](https://missf.top)）。

## 常用命令

```bash
# 安装依赖
npm install

# 本地开发预览（支持热更新）
npm run dev

# 类型与模板检查
npm run check

# 生产构建（生成静态页面 + Pagefind 全文搜索索引）
npm run build

# 预览生产构建产物（含本地全文搜索）
npm run preview
```

## 新增文章

在 `src/content/posts/` 目录下新建 `.md` 文件，填写 frontmatter 即可：

```yaml
---
title: "文章标题"
description: "一句话摘要"
pubDate: 2026-12-08
category: "云原生"
series: "kubernetes" # 可选：归属专题（对应 src/config/site.ts 中的 SERIES_META）
seriesOrder: 12      # 可选：专题内章节序号
tags: ["Kubernetes", "实践"]
---
```

## GitHub Pages 自动部署（方式 A）

仓库已内置 `.github/workflows/deploy.yml`：

1. 将本仓库推送到 `MF-ReStart/mf-restart.github.io` 的 `main` 分支；
2. 打开 GitHub 仓库的 **Settings → Pages → Build and deployment → Source**，将其切换为 **GitHub Actions**；
3. 此后每次 `git push origin main`，GitHub Actions 会自动执行 `npm ci && npm run build` 并部署到 `missf.top`（`public/CNAME` 已包含自定义域名配置）。
