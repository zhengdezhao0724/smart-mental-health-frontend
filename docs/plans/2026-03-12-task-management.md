# 任务管理功能实施计划

## 概述
基于设计文档实现任务管理功能，包括后端 API 和前端页面。

## 阶段1：使用 Superdesign 生成页面设计

### 任务1：使用 Superdesign 生成页面设计
**目标**：使用 Superdesign MCP 生成任务管理页面的设计稿

**步骤**：
1. 准备设计需求描述
2. 调用 Superdesign MCP 生成设计
3. 保存设计稿截图

**验收标准**：
- 获得任务管理页面的设计稿
- 设计风格与量表列表页面一致

---

## 阶段2：后端数据库和实体

### 任务2：创建任务表 SQL
**文件**：`D:\work\demo\smart-mental-health-backend\src\main\resources\db\migration\create_task_table.sql`

**代码**：
```sql
CREATE TABLE task (
    id BIGSERIAL PRIMARY KEY,
    inventory_id BIGINT NOT NULL,
    task_name VARCHAR(200) NOT NULL,
    task_status VARCHAR(20) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    target_students TEXT,
    school_year VARCHAR(20) NOT NULL,
    semester VARCHAR(20) NOT NULL,
    task_level VARCHAR(20) NOT NULL,
    description TEXT,
    creator_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (inventory_id) REFERENCES inventory(id)
);

CREATE INDEX idx_task_inventory_id ON task(inventory_id);
CREATE INDEX idx_task_level ON task(task_level);
CREATE INDEX idx_task_school_year ON task(school_year);
CREATE INDEX idx_task_semester ON task(semester);
CREATE INDEX idx_task_status ON task(task_status);
```

**测试**：
```bash
# 连接数据库执行 SQL
psql -h <host> -U <user> -d <database> -f create_task_table.sql
```

**验收标准**：
- 任务表创建成功
- 所有索引创建成功

### 任务3：创建 Task 实体类
**文件**：`D:\work\demo\smart-mental-health-backend\src\main\java\com\mental\entity\Task.java`

**代码**：
```java
package com.mental.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("task")
public class Task {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long inventoryId;
    private String taskName;
    private String taskStatus;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String targetStudents;
    private String schoolYear;
    private String semester;
    private String taskLevel;
    private String description;
    private Long creatorId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

**验收标准**：
- 实体类编译通过
- 字段与数据库表一致

### 任务4：创建 TaskMapper 接口
**文件**：`D:\work\demo\smart-mental-health-backend\src\main\java\com\mental\mapper\TaskMapper.java`

**代码**：
```java
package com.mental.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.mental.entity.Task;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TaskMapper extends BaseMapper<Task> {
}
```

**验收标准**：
- Mapper 接口编译通过

---

## 阶段3：后端 API 实现

### 任务5：实现分页查询接口
**文件**：`D:\work\demo\smart-mental-health-backend\src\main\java\com\mental\controller\TaskController.java`

**代码**：
```java
package com.mental.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.mental.common.Result;
import com.mental.entity.Task;
import com.mental.mapper.TaskMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/task")
public class TaskController {

    @Autowired
    private TaskMapper taskMapper;

    @GetMapping("/list")
    public Result<IPage<Task>> getList(
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(required = false) String taskLevel,
            @RequestParam(required = false) String schoolYear,
            @RequestParam(required = false) String semester,
            @RequestParam(required = false) String taskType,
            @RequestParam(required = false) String name) {
        Page<Task> pageParam = new Page<>(page, size);
        QueryWrapper<Task> wrapper = new QueryWrapper<>();

        if (taskLevel != null && !taskLevel.isEmpty()) {
            wrapper.eq("task_level", taskLevel);
        }
        if (schoolYear != null && !schoolYear.isEmpty()) {
            wrapper.eq("school_year", schoolYear);
        }
        if (semester != null && !semester.isEmpty()) {
            wrapper.eq("semester", semester);
        }
        if (name != null && !name.isEmpty()) {
            wrapper.like("task_name", name);
        }
        // taskType 需要通过关联查询实现，暂时跳过

        wrapper.orderByDesc("created_at");
        IPage<Task> result = taskMapper.selectPage(pageParam, wrapper);
        return Result.success(result);
    }
}
```

**测试**：
```bash
curl "http://localhost:8080/api/task/list?page=1&size=10"
```

**验收标准**：
- 接口返回分页数据
- 筛选参数生效

### 任务6-9：实现其他 CRUD 接口
（创建、更新、删除、获取详情接口的实现代码）

---

## 阶段4：前端页面实现

### 任务10：创建任务管理页面组件
**文件**：`D:\work\demo\smart-mental-health-frontend\src\pages\TaskManagement\TaskManagement.tsx`

**代码框架**：
```typescript
import { useState, useEffect } from 'react';

export default function TaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    taskLevel: '',
    schoolYear: '',
    semester: '',
    taskType: '',
    name: ''
  });

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-10">
      {/* 页面内容 */}
    </div>
  );
}
```

### 任务11-16：实现前端功能
（筛选、列表、分页、表单、删除、路由配置的实现）

---

## 阶段5：测试和优化

### 任务17：集成测试
**测试项**：
1. 创建任务
2. 查询任务列表
3. 筛选任务
4. 编辑任务
5. 删除任务
6. 分页功能

### 任务18：优化和调整
- 优化 UI 细节
- 优化性能
- 修复 bug

---

## 提交策略
- 每完成一个任务提交一次
- 提交信息格式：`feat: [task-management] <任务描述>`
