# 游戏推荐 · galgame 角色图鉴

一个手写的 galgame 作品与角色图鉴：首页有轮播和本周推荐，作品库能搜索、按会社筛选、按年份排序，点开任何一部作品能看到角色和台词，喜欢的角色可以收藏，收藏会记在浏览器里。

纯 HTML + CSS + 原生 JavaScript，用 Vite 打包。

## 怎么跑

```bash
npm install       # 第一次
npm run dev       # 本地开发（http://localhost:5173）
npm run build     # 打包到 dist/
npm run preview   # 预览打包结果（http://localhost:4173）
```

打包出来的 `dist/` 就是可以上传的成品（`index.html`、`works.html`、`assets/`、`images/`）。
因为脚本用的是 ES 模块，`dist` 要放在服务器（或 `npm run preview`）上打开，直接双击 `file://` 会被浏览器拦住。

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：顶部角色轮播、本周推荐（按作品切换）、随机推荐、我的收藏 |
| `works.html` | 作品库：搜索、按会社筛选、按年份/名称排序，点开是作品详情弹窗 |

## 目录

```
yule/
├─ index.html
├─ works.html
├─ vite.config.js
├─ js/
│  ├─ data.js   # 作品与角色数据，加作品只改这里
│  ├─ site.js   # 收藏、详情弹窗、公共逻辑
│  ├─ home.js   # 首页的轮播和本周推荐
│  └─ works.js  # 作品库的搜索、筛选、排序
├─ less/
│  ├─ site.css  # 页面样式
│  ├─ yule.css  # 旧版 yule.html 的样式
│  └─ yule.less
└─ images/      # 角色图
```

## 加一部作品

打开 `js/data.js`，在 `WORKS` 里照着现有的一段加：

```js
{
  id: 'xxx',
  title: '作品名',
  en: 'English / 日文名',
  company: '会社',
  year: 2020,
  tags: ['类型', '标签'],
  cover: './images/封面.jpg',
  desc: '一句话简介。',
  chars: [
    { name: '角色名', text: '台词', pic: './images/角色.jpg' }
  ]
}
```

首页的轮播会自动取每部作品的第一位角色。

## 其他说明

- 收藏存在浏览器的 `localStorage`，键名 `yule-favorites`，换浏览器不会同步。
- 角色立绘、作品截图的版权都归原公司和画师所有，这里只做个人整理与展示。
- 部分台词还是占位用的同一句，之后会逐条换成原文。

## 更新记录

- 2026-12-14：拆成三个页面；数据抽到 `data.js`；作品库加入搜索、会社筛选和年份排序；作品详情弹窗加角色列表；图片全部懒加载；修好导航切页，补上搜索框和「随机推荐」。
