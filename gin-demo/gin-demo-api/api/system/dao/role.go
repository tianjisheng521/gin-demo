package dao

import (
	"time"

	"devops-api/api/system/model"
	"devops-api/common/mysql"
	"devops-api/common/result"
)

// CreateRole 新增角色
func CreateRole(dto model.AddUserRoleDto) bool {
	// 判断角色编码是否已存在
	var existRole model.Role
	mysql.Db.Where("role_key = ?", dto.RoleKey).First(&existRole)
	if existRole.ID > 0 {
		return false
	}

	// 构建角色信息
	roleInfo := model.Role{
		RoleName:    dto.RoleName,
		RoleKey:     dto.RoleKey,
		Status:      dto.Status,
		Description: dto.Description,
		CreateTime:  time.Now(),
	}

	// 保存角色数据
	tx := mysql.Db.Create(&roleInfo)
	return tx.RowsAffected > 0
}

// GetRoleInfo 根据id查询角色信息
func GetRoleInfo(id uint) (roleInfo model.Role) {
	mysql.Db.First(&roleInfo, id)
	return roleInfo
}

// GetRoleList 分页获取角色列表
func GetRoleList(pageInfo result.PageInfo) (list []model.Role, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := mysql.Db.Model(&model.Role{})

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("role_name LIKE ? OR role_key LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
	}

	// 获取总数
	err = query.Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	// 排序（默认按创建时间倒序）
	orderBy := "create_time DESC"
	if pageInfo.Sort != "" {
		orderBy = pageInfo.Sort
	}

	// 分页查询
	err = query.Order(orderBy).Limit(pageInfo.Limit).Offset(offset).Find(&list).Error
	return list, total, err
}

// UpdateRole 修改角色
func UpdateRole(dto model.UpdateUserRoleDto) bool {
	// 查询角色是否存在
	var role model.Role
	if err := mysql.Db.First(&role, dto.Id).Error; err != nil {
		return false
	}

	// 如果角色编码改变，检查新编码是否已存在
	if role.RoleKey != dto.RoleKey {
		var existRole model.Role
		mysql.Db.Where("role_key = ?", dto.RoleKey).First(&existRole)
		if existRole.ID > 0 && existRole.ID != dto.Id {
			return false
		}
	}

	// 更新角色信息
	role.RoleName = dto.RoleName
	role.RoleKey = dto.RoleKey
	role.Status = dto.Status
	role.Description = dto.Description

	tx := mysql.Db.Save(&role)
	return tx.RowsAffected > 0
}

// DeleteRole 删除角色
func DeleteRole(id uint) bool {
	// 删除角色菜单关联
	mysql.Db.Where("role_id = ?", id).Delete(&model.RoleMenu{})
	// 删除角色
	tx := mysql.Db.Delete(&model.Role{}, id)
	return tx.RowsAffected > 0
}

// DeleteRoles 批量删除角色
func DeleteRoles(ids []uint) bool {
	// 删除角色菜单关联
	mysql.Db.Where("role_id IN ?", ids).Delete(&model.RoleMenu{})
	// 删除角色
	tx := mysql.Db.Where("id IN ?", ids).Delete(&model.Role{})
	return tx.RowsAffected > 0
}

// UpdateRoleStatus 修改角色状态
func UpdateRoleStatus(dto model.UpdateUserRoleStatusDto) bool {
	tx := mysql.Db.Model(&model.Role{}).Where("id = ?", dto.Id).Update("status", dto.Status)
	return tx.RowsAffected > 0
}

// GetRoleMenuIds 查询角色菜单id列表
func GetRoleMenuIds(roleId uint) (menuIds []uint, err error) {
	var roleMenus []model.RoleMenu
	err = mysql.Db.Where("role_id = ?", roleId).Find(&roleMenus).Error
	if err != nil {
		return nil, err
	}

	menuIds = make([]uint, 0, len(roleMenus))
	for _, rm := range roleMenus {
		menuIds = append(menuIds, rm.MenuId)
	}
	return menuIds, nil
}

// AssignPermission 分配权限
func AssignPermission(roleId uint, menuIds []uint) bool {
	// 开启事务
	tx := mysql.Db.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	// 删除原有权限
	if err := tx.Where("role_id = ?", roleId).Delete(&model.RoleMenu{}).Error; err != nil {
		tx.Rollback()
		return false
	}

	// 添加新权限
	if len(menuIds) > 0 {
		roleMenus := make([]model.RoleMenu, 0, len(menuIds))
		for _, menuId := range menuIds {
			roleMenus = append(roleMenus, model.RoleMenu{
				RoleId: roleId,
				MenuId: menuId,
			})
		}
		if err := tx.Create(&roleMenus).Error; err != nil {
			tx.Rollback()
			return false
		}
	}

	// 提交事务
	if err := tx.Commit().Error; err != nil {
		return false
	}
	return true
}
