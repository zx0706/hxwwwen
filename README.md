# 何熙文 - 空间设计师作品集网站

## 部署指南（GitHub Pages）

### 方法一：ZIP上传 + GitHub Actions自动部署（推荐）

1. 创建一个新的 GitHub 仓库（如 `portfolio`）
2. 上传 `dist.zip` 到仓库根目录
3. 进入 **Settings → Pages**
4. Source 选择 **GitHub Actions**
5. 等待自动部署完成，访问 `https://你的用户名.github.io/仓库名/`

### 方法二：Git命令行推送（无文件限制）

```bash
# 1. 克隆仓库
git clone https://github.com/你的用户名/你的仓库名.git
cd 你的仓库名

# 2. 解压 dist.zip，将 dist 文件夹内所有文件复制到仓库根目录
unzip dist.zip
cp -r dist/* .

# 3. 提交并推送
git add .
git commit -m "Initial commit"
git push origin main

# 4. 在 GitHub Settings → Pages 中启用 GitHub Pages
```

### 方法三：Vercel部署

1. 前往 [vercel.com](https://vercel.com)
2. 点击 **Add New Project**
3. 导入 GitHub 仓库
4. Framework Preset 选择 **Other**
5. Build Command 留空，Output Directory 填写 `dist`
6. 点击 Deploy

---

## 网站结构

```
dist/
├── index.html          # 入口文件
├── assets/             # CSS & JS
├── projects/           # 14个项目共74张设计图
├── images/             # 头像 & 二维码
├── videos/             # Hero背景视频
└── audio/              # 背景音乐
```

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS
- Framer Motion
