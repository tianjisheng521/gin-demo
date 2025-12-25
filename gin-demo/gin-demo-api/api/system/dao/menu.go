package dao

import (
	"time"

	"devops-api/api/system/model"
	. "devops-api/common/mysql"
	"devops-api/common/result"
)

// CreateMenu 新增菜单
func CreateMenu(dto model.AddMenuDto) bool {
	// 构建菜单信息
	menuInfo := model.Menu{
		ParentId:   dto.ParentId,
		MenuName:   dto.MenuName,
		Icon:       dto.Icon,
		Value:      dto.Value,
		MenuType:   dto.MenuType,
		Url:        dto.Url,
		MenuStatus: dto.MenuStatus,
		Sort:       dto.Sort,
		CreateTime: time.Now(),
	}

	// 保存菜单数据
	tx := Db.Create(&menuInfo)
	return tx.RowsAffected > 0
}

// GetMenuInfo 根据id查询菜单信息
func GetMenuInfo(id uint) (menuInfo model.Menu) {
	Db.First(&menuInfo, id)
	return menuInfo
}

// GetMenuList 分页获取菜单列表
func GetMenuList(pageInfo result.PageInfo) (list []model.Menu, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := Db.Model(&model.Menu{})

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("menu_name LIKE ? OR value LIKE ? OR url LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
	}

	// 获取总数
	err = query.Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	// 排序（默认按排序字段和创建时间倒序）
	orderBy := "sort ASC, create_time DESC"
	if pageInfo.Sort != "" {
		orderBy = pageInfo.Sort
	}

	// 分页查询
	err = query.Order(orderBy).Limit(pageInfo.Limit).Offset(offset).Find(&list).Error
	return list, total, err
}

// UpdateMenu 修改菜单
func UpdateMenu(dto model.UpdateMenuDto) bool {
	// 查询菜单是否存在
	var menu model.Menu
	if err := Db.First(&menu, dto.ID).Error; err != nil {
		return false
	}

	// 更新菜单信息
	updates := map[string]interface{}{
		"parent_id":   dto.ParentId,
		"menu_name":   dto.MenuName,
		"icon":        dto.Icon,
		"value":       dto.Value,
		"menu_type":   dto.MenuType,
		"url":         dto.Url,
		"menu_status": dto.MenuStatus,
		"sort":        dto.Sort,
	}

	tx := Db.Model(&model.Menu{}).Where("id = ?", dto.ID).Updates(updates)
	return tx.RowsAffected > 0
}

// DeleteMenu 删除菜单
func DeleteMenu(id uint) bool {
	// 检查是否有子菜单
	var childCount int64
	Db.Model(&model.Menu{}).Where("parent_id = ?", id).Count(&childCount)
	if childCount > 0 {
		return false // 有子菜单，不能删除
	}

	// 删除菜单
	tx := Db.Delete(&model.Menu{}, id)
	return tx.RowsAffected > 0
}

// DeleteMenus 批量删除菜单
func DeleteMenus(ids []uint) bool {
	// 检查是否有子菜单
	var childCount int64
	Db.Model(&model.Menu{}).Where("parent_id IN ?", ids).Count(&childCount)
	if childCount > 0 {
		return false // 有子菜单，不能删除
	}

	// 批量删除菜单
	tx := Db.Where("id IN ?", ids).Delete(&model.Menu{})
	return tx.RowsAffected > 0
}
