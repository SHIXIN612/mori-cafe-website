# MORI CAFE 森咖啡官网

MORI CAFE 森咖啡是一个面向餐饮、咖啡店和轻食门店的品牌官网示例。网站以日式温暖风格为主，包含品牌介绍、招牌菜单、店铺环境、联系方式和行动按钮，适合作为门店线上展示页、接单作品集样板或客户交付基础版本。

## 技术栈

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- ESLint
- Unsplash 远程图片资源

## 本地运行

首次运行前安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

构建生产版本：

```bash
npm run build
```

本地预览生产版本：

```bash
npm run start
```

代码检查：

```bash
npm run lint
```

## 部署方法

推荐使用 Vercel 部署：

1. 将项目推送到 GitHub。
2. 在 Vercel 新建项目并导入该 GitHub 仓库。
3. Framework Preset 选择 Next.js。
4. Build Command 使用 `npm run build`。
5. Install Command 使用 `npm install`。
6. Output Directory 保持默认。
7. 部署完成后绑定客户正式域名。

如果使用 Vercel CLI：

```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

## 后续修改方法

- 品牌名称、标题和 SEO 信息：修改 `src/app/layout.tsx`。
- 首页结构：修改 `src/app/page.tsx`。
- 导航栏：修改 `src/components/Navbar.tsx`。
- 页脚：修改 `src/components/Footer.tsx`。
- 首页首屏：修改 `src/sections/Hero.tsx`。
- 门店介绍：修改 `src/sections/About.tsx`。
- 菜单内容：修改 `src/sections/Menu.tsx`。
- 环境图片：修改 `src/sections/Gallery.tsx`。
- 地址、电话、营业时间：修改 `src/sections/Contact.tsx`。
- 全局颜色和动画：修改 `src/app/globals.css`。

修改后建议依次运行：

```bash
npm run lint
npm run build
```

## 客户交付说明

交付内容包括：

- 可上线的 Next.js 官网源码。
- 品牌首页、菜单展示、门店环境、联系方式等完整页面区块。
- 响应式布局，支持手机、平板和桌面访问。
- 基础 SEO metadata，便于搜索引擎和社交平台展示。
- Vercel 部署说明和后续内容修改指引。

客户正式上线前需要确认：

- 门店名称、地址、电话、营业时间是否准确。
- 菜单名称、价格和图片是否为最终版本。
- 社交平台链接、地图链接、预约方式是否已替换为真实地址。
- 域名、备案和品牌素材是否已准备好。

## Vercel 部署失败备用排查

常见失败原因：

- Node.js 版本与项目依赖不兼容。
- `package-lock.json` 与 `package.json` 不一致。
- 构建命令配置错误。
- 远程图片域名未在 `next.config.js` 中允许。
- TypeScript 或 ESLint 在云端检查失败。
- 环境变量缺失，或变量名填写错误。

本地排查命令：

```bash
npm install
npm run lint
npm run build
```

查看依赖安全审计：

```bash
npm audit
```

重新部署方式：

- 在 Vercel 项目页面点击 Redeploy。
- 或使用命令行重新部署：

```bash
vercel --prod
```

查看构建日志：

- 打开 Vercel 项目。
- 进入 Deployments。
- 点击失败的部署记录。
- 展开 Build Logs，优先查看第一条红色报错。

