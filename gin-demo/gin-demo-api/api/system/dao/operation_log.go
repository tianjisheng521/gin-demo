package dao

import (
	"devops-api/api/system/model"
	. "devops-api/common/mysql"
	"devops-api/common/result"
)

// GetOperationLogList 分页获取操作日志列表
func GetOperationLogList(pageInfo result.PageInfo) (list []model.OperationLog, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := Db.Model(&model.OperationLog{})

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("username LIKE ? OR ip LIKE ? OR url LIKE ? OR description LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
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

// DeleteOperationLogById 根据id删除操作日志
func DeleteOperationLogById(id uint) error {
	return Db.Where("id = ?", id).Delete(&model.OperationLog{}).Error
}

// DeleteOperationLogByIds 批量删除操作日志
func DeleteOperationLogByIds(ids []uint) error {
	return Db.Where("id IN ?", ids).Delete(&model.OperationLog{}).Error
}

// ClearOperationLog 清空操作日志
func ClearOperationLog() error {
	return Db.Where("1 = 1").Delete(&model.OperationLog{}).Error
}

// 新增操作日志
func CreateOperationLog(operationLog model.OperationLog) {
	Db.Create(&operationLog)
}
