package dao

import (
	"time"

	"devops-api/api/system/model"
	. "devops-api/common/mysql"
	"devops-api/common/result"
	"devops-api/common/util"
)

// UserDetail 用户详情
func UserDetail(dto model.LoginDto) (userInfo model.User) {
	username := dto.Username
	Db.Where("username = ?", username).First(&userInfo)
	return userInfo
}

// GetUserByUsername 根据用户名查询用户
func GetUserByUsername(username string) (userInfo model.User) {
	Db.Where("username = ?", username).First(&userInfo)
	return userInfo
}

// CreateUser 新增用户
func CreateUser(dto model.AddUserDto) bool {
	// 判断用户是否已存在
	userByUsername := GetUserByUsername(dto.Username)
	if userByUsername.ID > 0 {
		return false
	}

	// 构建用户信息
	userInfo := model.User{
		PostId:     dto.PostId,
		DeptId:     dto.DeptId,
		Username:   dto.Username,
		Nickname:   dto.Nickname,
		Password:   util.HashPwd(dto.Password),
		Phone:      dto.Phone,
		Email:      dto.Email,
		Note:       dto.Note,
		Status:     dto.Status,
		CreateTime: time.Now(),
	}

	// 保存用户数据
	tx := Db.Create(&userInfo)

	// 分配角色
	UserExist := GetUserByUsername(dto.Username)
	var model model.UserRole
	model.UserId = UserExist.ID
	model.RoleId = dto.RoleId
	Db.Create(&model)
	// 根据数据库操作影响的行数判断是否创建成功
	if tx.RowsAffected > 0 {
		return true
	}
	return false
}

// GetUserInfo 根据id查询用户信息
func GetUserInfo(Id int) (userInfo model.UserInfo) {
	Db.Table("user").
		Select("user.*, user_role.role_id").
		Joins("LEFT JOIN user_role ON user.id = user_role.user_id").
		Where("user.id = ?", Id).
		First(&userInfo)
	return userInfo
}

// GetUserList 分页获取用户列表
func GetUserList(pageInfo result.PageInfo) (list []model.UserInfo, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := Db.Table("user").
		Select("user.*, user_role.role_id").
		Joins("LEFT JOIN user_role ON user.id = user_role.user_id")

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("user.username LIKE ? OR user.nickname LIKE ? OR user.email LIKE ? OR user.phone LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
	}

	// 按状态过滤：1-启用，2-禁用
	if pageInfo.Status == 1 || pageInfo.Status == 2 {
		query = query.Where("user.status = ?", pageInfo.Status)
	}

	// 获取总数
	err = query.Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	// 排序（默认按创建时间倒序）
	orderBy := "user.create_time DESC"
	if pageInfo.Sort != "" {
		orderBy = pageInfo.Sort
	}

	// 分页查询
	err = query.Order(orderBy).Limit(pageInfo.Limit).Offset(offset).Find(&list).Error
	return list, total, err
}

// UpdateUser 修改用户
func UpdateUser(dto model.UpdateUserDto) bool {
	// 查询用户是否存在
	var user model.User
	if err := Db.First(&user, dto.ID).Error; err != nil {
		return false
	}

	// 如果用户名改变，检查新用户名是否已存在
	if user.Username != dto.Username {
		existUser := GetUserByUsername(dto.Username)
		if existUser.ID > 0 && existUser.ID != dto.ID {
			return false
		}
	}

	// 更新用户信息
	user.PostId = dto.PostId
	user.DeptId = dto.DeptId
	user.Username = dto.Username
	user.Nickname = dto.Nickname
	user.Phone = dto.Phone
	user.Email = dto.Email
	user.Note = dto.Note
	user.Status = dto.Status

	tx := Db.Save(&user)
	if tx.RowsAffected == 0 {
		return false
	}

	// 更新角色关联
	var userRole model.UserRole
	result := Db.Where("user_id = ?", dto.ID).First(&userRole)
	if result.Error == nil {
		// 如果存在，更新
		userRole.RoleId = dto.RoleId
		Db.Save(&userRole)
	} else {
		// 如果不存在，创建新的
		userRole.UserId = dto.ID
		userRole.RoleId = dto.RoleId
		Db.Create(&userRole)
	}

	return true
}

// DeleteUser 删除用户
func DeleteUser(id uint) bool {
	// 删除用户角色关联
	Db.Where("user_id = ?", id).Delete(&model.UserRole{})
	// 删除用户
	tx := Db.Delete(&model.User{}, id)
	return tx.RowsAffected > 0
}

// DeleteUsers 批量删除用户
func DeleteUsers(ids []uint) bool {
	// 删除用户角色关联
	Db.Where("user_id IN ?", ids).Delete(&model.UserRole{})
	// 删除用户
	tx := Db.Where("id IN ?", ids).Delete(&model.User{})
	return tx.RowsAffected > 0
}

// UpdateUserStatus 修改用户状态
func UpdateUserStatus(id uint, status int) bool {
	tx := Db.Model(&model.User{}).Where("id = ?", id).Update("status", status)
	return tx.RowsAffected > 0
}

// ResetPassword 重置密码
func ResetPassword(id uint, password string) bool {
	hashedPassword := util.HashPwd(password)
	tx := Db.Model(&model.User{}).Where("id = ?", id).Update("password", hashedPassword)
	return tx.RowsAffected > 0
}

// UpdateProfile 修改个人信息
func UpdateProfile(id uint, dto model.UpdateProfileDto) bool {
	updates := make(map[string]interface{})
	if dto.Nickname != "" {
		updates["nickname"] = dto.Nickname
	}
	if dto.Icon != "" {
		updates["icon"] = dto.Icon
	}
	if dto.Email != "" {
		updates["email"] = dto.Email
	}
	if dto.Phone != "" {
		updates["phone"] = dto.Phone
	}
	if dto.Note != "" {
		updates["note"] = dto.Note
	}

	if len(updates) == 0 {
		return false
	}

	tx := Db.Model(&model.User{}).Where("id = ?", id).Updates(updates)
	return tx.RowsAffected > 0
}

// UpdatePassword 修改个人密码
func UpdatePassword(id uint, oldPassword, newPassword string) bool {
	// 查询用户
	var user model.User
	if err := Db.First(&user, id).Error; err != nil {
		return false
	}

	// 验证旧密码
	if !util.CheckPwd(user.Password, oldPassword) {
		return false
	}

	// 更新密码
	hashedPassword := util.HashPwd(newPassword)
	tx := Db.Model(&model.User{}).Where("id = ?", id).Update("password", hashedPassword)
	return tx.RowsAffected > 0
}
