---
title: '关于这个博客的发布流程'
sticky: 0
categories: '杂记'
abbrlink: publishing-this-blog
description: '使用 Astro + Astrofly 主题，部署到 GitHub Pages 的笔记。'
date: 2026-05-13
updated: 2026-05-13
---

这是给未来的我看的笔记。这个博客用 [Astro](https://astro.build/) 和 [Astrofly](https://github.com/mocusez/astro-astrofly) 主题搭建，托管在 GitHub Pages。

完整的发布流程请见 [English version](/en/posts/publishing-this-blog/)。

## 简要指令

```bash
cd ~/blog
pnpm newpage          # 新建一篇博客
pnpm dev              # 本地预览
git add . && git commit -m "post" && git push   # 发布
```

GitHub Actions 会在每次推送到 `main` 之后自动构建并部署到 [sodaukiyoe.github.io](https://sodaukiyoe.github.io/)。
