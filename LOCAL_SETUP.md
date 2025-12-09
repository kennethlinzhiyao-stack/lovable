# 本地运行指南

如果无法访问 Lovable 平台，可以在本地运行项目。

## 前置要求

- Node.js 18+ （推荐使用 nvm 安装）
- npm 或 yarn 包管理器

## 快速开始

### 1. 安装依赖

```bash
# 进入项目目录
cd publish-ai-stream-main

# 安装依赖
npm install
```

### 2. 配置环境变量

在项目根目录创建 `.env` 文件：

```env
VITE_DIFY_API_KEY=你的Dify_API_Key
VITE_DIFY_API_ENDPOINT=https://api.dify.ai/v1/chat-messages
```

**注意**：如果没有 Dify API Key，工具会使用模拟数据进行演示。

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问应用

浏览器打开：http://localhost:8080

访问"黄金3秒开头"工具：http://localhost:8080/golden-3-seconds

## 项目路由

- `http://localhost:8080/` - 首页
- `http://localhost:8080/workspace` - 工作空间
- `http://localhost:8080/golden-3-seconds` - 黄金3秒开头工具 ⭐

## 构建生产版本

```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

构建后的文件在 `dist` 目录中。

## 常见问题

### Q: 端口 8080 被占用怎么办？
A: 修改 `vite.config.ts` 中的端口号，或者使用 `npm run dev -- --port 3000`

### Q: 如何获取 Dify API Key？
A: 
1. 访问 https://dify.ai
2. 注册/登录账户
3. 创建工作空间和应用
4. 在应用设置中找到 API Key

### Q: 没有 API Key 能运行吗？
A: 可以！如果没有配置 API Key，工具会使用模拟数据进行演示，你可以看到完整的界面和功能。

