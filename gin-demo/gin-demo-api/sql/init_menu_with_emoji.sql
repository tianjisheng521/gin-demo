-- 菜单初始化数据（使用emoji图标版本）
-- 注意：此版本需要数据库支持utf8mb4字符集
-- 如果报字符编码错误，请先执行：ALTER TABLE `menu` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 第一步：确保menu表的字符集为utf8mb4
ALTER TABLE `menu` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 插入仪表盘菜单（顶级菜单，ID=1）
INSERT INTO `menu` (`id`, `parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (1, 0, '仪表盘', '🏠', 'dashboard', 1, '/dashboard', 2, 1, NOW())
ON DUPLICATE KEY UPDATE 
  `menu_name` = VALUES(`menu_name`),
  `icon` = VALUES(`icon`),
  `value` = VALUES(`value`),
  `menu_type` = VALUES(`menu_type`),
  `url` = VALUES(`url`),
  `menu_status` = VALUES(`menu_status`),
  `sort` = VALUES(`sort`);

-- 插入系统管理菜单（顶级菜单，ID=2）
INSERT INTO `menu` (`id`, `parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (2, 0, '系统管理', '⭐', 'system', 1, '', 2, 2, NOW())
ON DUPLICATE KEY UPDATE 
  `menu_name` = VALUES(`menu_name`),
  `icon` = VALUES(`icon`),
  `value` = VALUES(`value`),
  `menu_type` = VALUES(`menu_type`),
  `url` = VALUES(`url`),
  `menu_status` = VALUES(`menu_status`),
  `sort` = VALUES(`sort`);

-- 插入菜单管理（系统管理的子菜单，ID=3，parent_id=2）
INSERT INTO `menu` (`id`, `parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (3, 2, '菜单管理', '📋', 'system:menu', 2, '/dashboard/system/menu', 2, 1, NOW())
ON DUPLICATE KEY UPDATE 
  `parent_id` = VALUES(`parent_id`),
  `menu_name` = VALUES(`menu_name`),
  `icon` = VALUES(`icon`),
  `value` = VALUES(`value`),
  `menu_type` = VALUES(`menu_type`),
  `url` = VALUES(`url`),
  `menu_status` = VALUES(`menu_status`),
  `sort` = VALUES(`sort`);

