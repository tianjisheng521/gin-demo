package dao

import (
	"time"

	"devops-api/api/system/model"
	. "devops-api/common/mysql"
	"devops-api/common/result"
)

// GetLoginInfoList 分页获取登录日志列表
func GetLoginInfoList(pageInfo result.PageInfo) (list []model.LoginInfo, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := Db.Model(&model.LoginInfo{})

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("username LIKE ? OR ip_address LIKE ? OR login_location LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
	}

	// 获取总数
	err = query.Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	// 排序（默认按登录时间倒序）
	orderBy := "login_time DESC"
	if pageInfo.Sort != "" {
		orderBy = pageInfo.Sort
	}

	// 分页查询
	err = query.Order(orderBy).Limit(pageInfo.Limit).Offset(offset).Find(&list).Error
	return list, total, err
}

// CreateLoginInfo 新增登录日志
func CreateLoginInfo(username, ipAddress, loginLocation, browser, os, message string, loginStatus int) {
	sysLoginInfo := model.LoginInfo{
		Username:      username,
		IpAddress:     ipAddress,
		LoginLocation: loginLocation,
		Browser:       browser,
		Os:            os,
		Message:       message,
		LoginStatus:   loginStatus,
		LoginTime:     time.Now(),
	}
	Db.Save(&sysLoginInfo)
}

// DeleteLoginInfoById 根据id删除登录日志
func DeleteLoginInfoById(id uint) error {
	return Db.Where("id = ?", id).Delete(&model.LoginInfo{}).Error
}

// DeleteLoginInfoByIds 批量删除登录日志
func DeleteLoginInfoByIds(ids []uint) error {
	return Db.Where("id IN ?", ids).Delete(&model.LoginInfo{}).Error
}

// ClearLoginInfo 清空登录日志
func ClearLoginInfo() error {
	return Db.Where("1 = 1").Delete(&model.LoginInfo{}).Error
}
