-- 菜单初始化数据
-- 注意：执行前请先清空现有菜单数据（如果表已存在数据）
-- DELETE FROM menu;

-- 第一步：确保menu表的字符集为utf8mb4（如果报错可以跳过，说明已经是utf8mb4了）
ALTER TABLE `menu` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 方式一：使用固定ID（推荐，如果表是空的）
-- 插入仪表盘菜单（顶级菜单，ID=1）
INSERT INTO `menu` (`id`, `parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (1, 0, '仪表盘', 'home', 'dashboard', 1, '/dashboard', 2, 1, NOW())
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
VALUES (2, 0, '系统管理', 'star', 'system', 1, '', 2, 2, NOW())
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
VALUES (3, 2, '菜单管理', 'menu', 'system:menu', 2, '/dashboard/system/menu', 2, 1, NOW())
ON DUPLICATE KEY UPDATE 
  `parent_id` = VALUES(`parent_id`),
  `menu_name` = VALUES(`menu_name`),
  `icon` = VALUES(`icon`),
  `value` = VALUES(`value`),
  `menu_type` = VALUES(`menu_type`),
  `url` = VALUES(`url`),
  `menu_status` = VALUES(`menu_status`),
  `sort` = VALUES(`sort`);

-- 方式二：如果不想使用固定ID，可以使用以下方式（需要分步执行）
/*
-- 第一步：插入仪表盘
INSERT INTO `menu` (`parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (0, '仪表盘', '🏠', 'dashboard', 1, '/dashboard', 2, 1, NOW());

-- 第二步：插入系统管理
INSERT INTO `menu` (`parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (0, '系统管理', '⭐', 'system', 1, '', 2, 2, NOW());

-- 第三步：插入菜单管理（使用系统管理的ID）
SET @system_menu_id = (SELECT id FROM `menu` WHERE `menu_name` = '系统管理' LIMIT 1);
INSERT INTO `menu` (`parent_id`, `menu_name`, `icon`, `value`, `menu_type`, `url`, `menu_status`, `sort`, `create_time`) 
VALUES (@system_menu_id, '菜单管理', '📋', 'system:menu', 2, '/dashboard/system/menu', 2, 1, NOW());
*/

