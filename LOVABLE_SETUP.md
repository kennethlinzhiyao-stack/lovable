# Lovable 项目运行指南

## 快速开始

### 方式一：在 Lovable 平台上运行（推荐）

1. **访问项目**
   - 打开浏览器访问：https://lovable.dev/projects/5e2de462-f1b0-4821-abc7-d5d292208878
   - Lovable 会自动构建和运行项目

2. **配置环境变量**
   - 在 Lovable 项目中，点击左侧菜单的 **Settings** 或 **Project Settings**
   - 找到 **Environment Variables** 或 **环境变量** 部分
   - 添加以下环境变量：
     ```
     VITE_DIFY_API_KEY=你的Dify_API_Key
     VITE_DIFY_API_ENDPOINT=https://api.dify.ai/v1/chat-messages
     ```
   - 保存后，Lovable 会自动重新构建项目

3. **访问"黄金3秒开头"工具**
   - 在 Lovable 预览窗口中，访问路由：`/golden-3-seconds`
   - 或者直接使用完整 URL：`https://你的项目域名/golden-3-seconds`

### 方式二：本地开发运行

如果你想在本地运行项目：

```bash
# 1. 进入项目目录
cd publish-ai-stream-main

# 2. 安装依赖
npm install

# 3. 创建环境变量文件
# 在项目根目录创建 .env 文件，内容如下：
# VITE_DIFY_API_KEY=你的Dify_API_Key
# VITE_DIFY_API_ENDPOINT=https://api.dify.ai/v1/chat-messages

# 4. 启动开发服务器
npm run dev

# 5. 访问应用
# 浏览器打开 http://localhost:8080/golden-3-seconds
```

## 获取 Dify API Key

1. 登录 Dify 平台：https://dify.ai
2. 进入你的工作空间
3. 创建一个新的应用或使用现有应用
4. 在应用设置中找到 **API Key**
5. 复制 API Key（格式类似：`app-xxxxxxxxxxxxx`）

## 项目路由

- `/` - 首页（Landing Page）
- `/workspace` - 工作空间页面
- `/golden-3-seconds` - 黄金3秒开头工具 ⭐ **新功能**

## 部署到生产环境

在 Lovable 平台上部署：

1. 打开项目：https://lovable.dev/projects/5e2de462-f1b0-4821-abc7-d5d292208878
2. 点击右上角的 **Share** 按钮
3. 选择 **Publish** 选项
4. 按照提示完成部署
5. 部署完成后，你会获得一个公开的 URL

## 常见问题

### Q: 如何知道环境变量是否配置成功？
A: 在 Lovable 的项目设置中，环境变量会显示在列表中。确保变量名以 `VITE_` 开头，这样 Vite 才能识别。

### Q: API 调用失败怎么办？
A: 
1. 检查环境变量是否正确配置
2. 确认 Dify API Key 是否有效
3. 检查网络连接是否正常
4. 如果 API 调用失败，系统会使用模拟数据进行演示

### Q: 如何在 Lovable 中查看代码？
A: 在 Lovable 项目中，左侧有文件浏览器，可以直接查看和编辑代码文件。

### Q: 代码修改后如何生效？
A: Lovable 会自动检测代码变化并重新构建。修改保存后，预览窗口会自动刷新。

## 技术支持

如有问题，可以：
1. 查看 Lovable 文档：https://docs.lovable.dev
2. 查看项目 README.md
3. 在 Lovable 项目中直接提问

