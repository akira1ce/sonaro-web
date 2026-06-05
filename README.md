# Sonaro

基于 React 的网易云音乐第三方播放器，提供流畅的听歌体验与 Apple Music 风格歌词展示。

## ✨ 核心功能

- **扫码登录** — 使用网易云音乐 App 扫码登录，支持 Cookie 持久化
- **发现页** — 每日歌曲推荐与个性化推荐歌单
- **歌单浏览** — 查看歌单详情、歌曲列表，支持一键播放全部
- **我的歌单** — 浏览用户创建/收藏的歌单
- **全屏播放器** — 全屏沉浸式播放体验，大尺寸专辑封面展示
- **迷你播放器** — 底部悬浮迷你播放器，随时随地控制播放
- **Apple Music 风格歌词** — 逐行动态歌词展示，支持点击跳转、模糊与缩放特效
- **播放控制** — 播放/暂停、上一首/下一首、随机播放、单曲循环/列表循环
- **国际化** — 支持中英文切换
- **深色/浅色主题** — 自动适配系统主题
- **图片缓存** — 基于 Cache Storage API 的持久化图片缓存
- **Electron 友好** — Cookie 持久化支持 Electron 重启后恢复登录状态

## 🛠 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite 5 |
| 状态管理 | Zustand (Immer) |
| 样式 | Tailwind CSS 4 |
| 路由 | React Router 7 |
| 动画 | Motion (Framer Motion) |
| 歌词解析 | @applemusic-like-lyrics |
| HTTP | Axios |
| 国际化 | i18next |

## 🚀 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview
```

## 📁 项目结构

```
src/
├── components/       # 可复用组件
│   ├── ui/           # 基础 UI 组件
│   ├── full-player   # 全屏播放器
│   ├── mini-player   # 迷你播放器
│   ├── sidebar       # 侧边栏导航
│   └── song-card     # 歌曲卡片
├── pages/            # 页面组件
│   ├── discover/     # 发现页
│   ├── login/        # 扫码登录
│   ├── playlist/     # 歌单详情
│   ├── recommendations/ # 推荐
│   └── user-playlists/ # 我的歌单
├── services/         # API 服务层
├── stores/           # Zustand 状态管理
├── hooks/            # 自定义 Hooks
├── utils/            # 工具函数
├── locales/          # 国际化翻译
├── configs/          # 应用配置
└── types/            # TypeScript 类型定义
```

## ⚠️ 免责声明

本项目**仅用于学习和研究目的**，严禁用于商业用途或大规模传播。

- 本项目中**不包含**任何网易云音乐 API 的服务端地址或密钥
- 本项目**不提供**任何音乐文件的下载、存储与分发功能
- 所有音乐数据均来自用户通过合法途径获取的第三方服务接口
- 本项目的登录功能基于网易云音乐官方扫码登录流程，不获取或存储用户的明文密码
- 用户在使用本项目中获取的音乐内容时，应遵守相关版权法律法规
- 开发者不对用户使用本项目产生的任何版权纠纷或法律问题承担责任
- 若本项目侵犯了您的权益，请通过 GitHub Issues 联系，我们将及时处理

**请尊重版权，支持正版音乐。**
