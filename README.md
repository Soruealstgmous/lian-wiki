# 璃岸 Wiki

璃岸（Minecraft 26.3）服务器生活玩法指南站点，基于 [VitePress](https://vitepress.dev/) 构建，托管于 GitHub Pages。

站点地址：<https://lian.lizicloud.top/>

## 内容结构

- **首页**：五大玩法入口与数据概览
- **农田指南**：四步种田、四季轮作、农具设施、种子来源、作物图鉴
- **垂钓指南**：垂钓流程、小游戏、鱼竿鱼饵、鱼市、水域分布、鱼种图鉴
- **厨房指南**：做法流程、厨具一览、食材来源、厨师进阶、菜品图鉴
- **酿酒指南**：四步酿酒、木桶陈酿、品质与醉酒、酒谱图鉴
- **工坊指南**：四种木系、金属与守护装备、家具配方

图鉴数据位于 `docs/.vitepress/data/*.json`，由服务器当前配置整理而来。

## 本地开发

```bash
pnpm install
pnpm docs:dev      # http://127.0.0.1:5173/
pnpm docs:build    # 产物输出到 docs/.vitepress/dist
pnpm docs:preview  # 本地预览构建产物
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages（见 `.github/workflows/deploy.yml`）。
VitePress 的 `base` 设为 `/`，通过 `docs/public/CNAME` 绑定自定义域名 `lian.lizicloud.top`。
