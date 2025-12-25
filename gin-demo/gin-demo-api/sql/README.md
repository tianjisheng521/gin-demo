# 数据库初始化脚本

## 菜单初始化

### 文件说明
- `init_menu.sql` - 菜单表初始化数据（使用文本图标，推荐）
- `init_menu_with_emoji.sql` - 菜单表初始化数据（使用emoji图标，需要utf8mb4字符集）

### 使用方法

1. **直接执行SQL文件**（推荐）
   ```bash
   mysql -u root -p gin-devops < sql/init_menu.sql
   ```

2. **或者在MySQL客户端中执行**
   ```sql
   source sql/init_menu.sql;
   ```

3. **或者复制SQL内容到数据库管理工具中执行**

### 初始化数据说明

脚本会创建以下菜单：

1. **仪表盘** (ID: 1)
   - 类型：目录
   - 路径：/dashboard
   - 图标：home（文本）或 🏠（emoji版本）
   - 排序：1

2. **系统管理** (ID: 2)
   - 类型：目录
   - 路径：（空，因为是父级目录）
   - 图标：star（文本）或 ⭐（emoji版本）
   - 排序：2

3. **菜单管理** (ID: 3)
   - 类型：菜单
   - 父菜单：系统管理 (parent_id: 2)
   - 路径：/dashboard/system/menu
   - 图标：menu（文本）或 📋（emoji版本）
   - 排序：1

### 字符编码问题解决

如果遇到字符编码错误（如：`Incorrect string value: '\xF0\x9F\x8F\xA0'`），有两种解决方案：

**方案一：使用文本图标版本（推荐）**
- 直接执行 `init_menu.sql`，使用文本图标（home、star、menu）

**方案二：修改数据库字符集支持emoji**
```sql
-- 修改表字符集为utf8mb4
ALTER TABLE `menu` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 然后执行 init_menu_with_emoji.sql
```

### 注意事项

- 如果表中已有数据，建议先备份
- 脚本使用了 `ON DUPLICATE KEY UPDATE`，如果ID已存在会更新数据
- 如果不想使用固定ID，可以使用注释中的方式二（分步执行）

