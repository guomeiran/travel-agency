# 旅行社套餐服务网站部署指南

## 项目概述
这是一个基于Next.js 15的旅行社套餐服务销售网站，包含用户注册、登录和套餐购买功能。

## 本地开发

### 环境要求
- Node.js 18.17.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖
```bash
npm install
```

### 环境配置
创建 `.env.local` 文件，配置以下环境变量：
```
NEXT_PUBLIC_SUPABASE_URL=你的Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的Supabase匿名密钥
JWT_SECRET=你的JWT密钥
```

### 启动开发服务器
```bash
npm run dev
```

### 构建项目
```bash
npm run build
```

### 启动生产服务器
```bash
npm start
```

## 数据库设置

### Supabase配置
1. 创建Supabase项目
2. 执行数据库迁移脚本（位于 `supabase/migrations/` 目录）
3. 配置环境变量

### 数据库表结构
- **users表**: 存储用户信息
- **orders表**: 存储订单信息

## 部署到EdgeOne Pages

### 前提条件
1. 拥有EdgeOne账户
2. 获取EdgeOne API Token
3. 安装EdgeOne CLI工具

### 部署步骤

#### 方法1: 使用EdgeOne MCP（推荐）
```bash
# 使用Claude Code的EdgeOne MCP工具
mcp__edgeone-pages-mcp-server__deploy_folder
```

#### 方法2: 手动部署
1. 构建静态版本：
   ```bash
   npm run build
   ```

2. 将 `out` 目录上传到EdgeOne Pages

3. 配置环境变量：
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - JWT_SECRET

4. 配置自定义域名（可选）

### 部署配置

#### 构建命令
```bash
npm run build
```

#### 输出目录
```
out/
```

#### 环境变量
需要在EdgeOne控制台配置以下环境变量：
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase项目URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase匿名密钥
- `JWT_SECRET`: JWT签名密钥

## 功能特性

### 已实现功能
- ✅ 用户注册系统
- ✅ 用户登录系统
- ✅ 旅游套餐展示
- ✅ 订单创建和管理
- ✅ 支付宝/微信支付集成（模拟）
- ✅ 响应式设计
- ✅ 数据库集成

### 页面结构
- `/`: 首页
- `/register`: 用户注册页面
- `/login`: 用户登录页面
- `/packages`: 套餐购买页面

## 技术栈
- **前端框架**: Next.js 15 (App Router)
- **样式框架**: Tailwind CSS
- **数据库**: Supabase (PostgreSQL)
- **认证**: JWT + bcrypt
- **部署**: EdgeOne Pages

## 安全考虑
- 密码使用bcrypt加密
- JWT令牌认证
- HTTPS传输
- CORS配置
- SQL注入防护

## 性能优化
- 静态页面生成
- 图片优化
- 代码分割
- 缓存策略

## 监控和维护

### 日志监控
- 用户注册/登录日志
- 订单创建日志
- 错误日志

### 数据库维护
- 定期备份
- 性能监控
- 索引优化

## 故障排除

### 常见问题
1. **构建失败**: 检查环境变量配置
2. **数据库连接失败**: 验证Supabase URL和密钥
3. **支付功能异常**: 检查支付商户配置

### 调试模式
```bash
npm run dev
```

## 版本控制
- 使用Git进行版本管理
- 遵循语义化版本规范
- 定期提交和推送代码

## 联系和支持
如有问题，请参考项目文档或联系开发团队。
