# 智慧心育系统

心理健康评测管理平台，支持量表管理、任务管理等功能。

## 代码仓库

- **前端**: https://github.com/zhengdezhao0724/smart-mental-health-frontend.git
- **后端**: https://github.com/zhengdezhao0724/smart-mental-health-backend.git

## 技术栈

### 前端
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Zustand (状态管理)
- Axios

### 后端
- Spring Boot 2.7.18
- MyBatis-Plus 3.5.5
- PostgreSQL (Neon Cloud)
- Spring Security + JWT
- Lombok

## AI 辅助工具

### Superpowers 技能
- **brainstorming** - 需求分析和设计
- **writing-plans** - 实施计划编写
- **systematic-debugging** - 系统化调试
- **test-driven-development** - 测试驱动开发
- **verification-before-completion** - 完成前验证

### MCP 工具
- **Neon MCP** - PostgreSQL 数据库管理
- **Superdesign MCP** - AI UI 设计生成
- **Episodic Memory MCP** - 对话历史搜索

## 核心功能

### 量表管理
- 量表列表展示（卡片式）
- 推荐量表
- 筛选和搜索
- 立即发布任务

### 任务管理
- 任务列表展示（卡片式）
- 创建/编辑/删除任务
- 任务筛选（层级、学年、学期）
- 从量表快速创建任务

## 快速开始

### 前端
```bash
npm install
npm run dev
```

### 后端
```bash
mvn spring-boot:run
```

## 数据库

使用 Neon PostgreSQL 云数据库
- 项目ID: `blue-cell-29056687`
- 数据库: `neondb`

## 开发文档

详细设计文档位于 `docs/plans/` 目录：
- `2026-03-12-task-management-design.md` - 任务管理设计
- `2026-03-12-task-management.md` - 实施计划

## 更新日志

### 2026-03-12
- ✅ 量表管理模块
- ✅ 任务管理模块
- ✅ 量表到任务快速创建
- ✅ UI 优化和用户体验改进
