package service

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/config"
	"devops-api/common/result"
	"devops-api/common/util"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.uber.org/zap"
)

type IUserService interface {
	Login(c *gin.Context, dto model.LoginDto)
	CreateUser(c *gin.Context, dto model.AddUserDto)
	GetUserInfo(c *gin.Context, Id int)
	GetUserList(c *gin.Context, pageInfo result.PageInfo)
	UpdateUser(c *gin.Context, dto model.UpdateUserDto)
	DeleteUser(c *gin.Context, id uint)
	DeleteUsers(c *gin.Context, ids []uint)
	UpdateUserStatus(c *gin.Context, id uint, status int)
	ResetPassword(c *gin.Context, dto model.ResetPasswordDto)
	UpdateProfile(c *gin.Context, id uint, dto model.UpdateProfileDto)
	UpdatePassword(c *gin.Context, id uint, dto model.UpdatePasswordDto)
}

type UserServiceImpl struct{}

var userService = UserServiceImpl{}

func UserService() IUserService {
	return &userService
}

// Login 用户登录
func (u UserServiceImpl) Login(c *gin.Context, dto model.LoginDto) {
	// 获取客户端信息（用于记录日志）
	ipAddress := util.GetClientIP(c)
	loginLocation := util.GetRealAddressByIP(ipAddress)
	browser := util.GetBrowser(c)
	os := util.GetOS(c)

	// 1. 参数校验
	err := validator.New().Struct(dto)
	if err != nil {
		// 记录参数校验失败日志
		dao.CreateLoginInfo(dto.Username, ipAddress, loginLocation, browser, os, "参数校验失败", 2)
		result.FailWithError(err, "缺少参数", c)
		return
	}

	// 2. 验证码校验
	store := &util.RedisStore{}
	if !store.Verify(dto.IdKey, dto.Image, true) {
		// 记录验证码错误日志
		dao.CreateLoginInfo(dto.Username, ipAddress, loginLocation, browser, os, "验证码错误", 2)
		result.FailWithMessage("验证码错误", c)
		return
	}

	// 3. 查询用户
	user := dao.UserDetail(dto)
	if user.ID == 0 {
		// 记录用户不存在日志
		dao.CreateLoginInfo(dto.Username, ipAddress, loginLocation, browser, os, "用户不存在", 2)
		result.FailWithMessage("用户名或密码错误", c)
		return
	}

	// 4. 校验密码
	if !util.CheckPwd(user.Password, dto.Password) {
		// 记录密码错误日志
		dao.CreateLoginInfo(user.Username, ipAddress, loginLocation, browser, os, "密码错误", 2)
		result.FailWithMessage("用户名或密码错误", c)
		return
	}

	// 5. 检查账号状态
	if user.Status != 1 {
		// 记录账号被禁用日志
		dao.CreateLoginInfo(user.Username, ipAddress, loginLocation, browser, os, "账号已被禁用", 2)
		result.FailWithMessage("账号已被禁用", c)
		return
	}

	// 6. 生成 JWT Token
	cfg := config.GetGlobalConfig()
	jwtUser := model.JwtUser{
		ID:       user.ID,
		Username: user.Username,
		Nickname: user.Nickname,
		Icon:     user.Icon,
		Email:    user.Email,
		Phone:    user.Phone,
		Note:     user.Note,
	}

	token, err := util.GenerateToken(jwtUser, cfg)
	if err != nil {
		zap.L().Error("生成 Token 失败", zap.Error(err))
		// 记录Token生成失败日志
		dao.CreateLoginInfo(user.Username, ipAddress, loginLocation, browser, os, "Token生成失败", 2)
		result.FailWithMessage("登录失败，请稍后重试", c)
		return
	}

	// 7. 记录登录成功日志
	dao.CreateLoginInfo(user.Username, ipAddress, loginLocation, browser, os, "登录成功", 1)

	// 8. 返回成功响应
	result.OkWithData(map[string]interface{}{
		"token": token,
		"user":  jwtUser,
	}, c)
}

// CreateUser 创建用户
func (u UserServiceImpl) CreateUser(c *gin.Context, dto model.AddUserDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	bool := dao.CreateUser(dto)
	if !bool {
		result.FailWithMessage("创建用户失败", c)
		return
	}

	result.OkWithData(bool, c)
}

// GetUserInfo 根据id查询用户信息
func (u UserServiceImpl) GetUserInfo(c *gin.Context, Id int) {
	result.OkWithData(dao.GetUserInfo(Id), c)
}

// GetUserList 分页获取用户列表
func (u UserServiceImpl) GetUserList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetUserList(pageInfo)
	if err != nil {
		zap.L().Error("获取用户列表失败", zap.Error(err))
		result.FailWithMessage("获取用户列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// UpdateUser 修改用户
func (u UserServiceImpl) UpdateUser(c *gin.Context, dto model.UpdateUserDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.UpdateUser(dto)
	if !success {
		result.FailWithMessage("修改用户失败，用户名可能已存在", c)
		return
	}

	result.OkWithMessage("修改用户成功", c)
}

// DeleteUser 删除用户
func (u UserServiceImpl) DeleteUser(c *gin.Context, id uint) {
	success := dao.DeleteUser(id)
	if !success {
		result.FailWithMessage("删除用户失败", c)
		return
	}

	result.OkWithMessage("删除用户成功", c)
}

// DeleteUsers 批量删除用户
func (u UserServiceImpl) DeleteUsers(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的用户", c)
		return
	}

	success := dao.DeleteUsers(ids)
	if !success {
		result.FailWithMessage("批量删除用户失败", c)
		return
	}

	result.OkWithMessage("批量删除用户成功", c)
}

// UpdateUserStatus 修改用户状态
func (u UserServiceImpl) UpdateUserStatus(c *gin.Context, id uint, status int) {
	if status != 1 && status != 2 {
		result.FailWithMessage("状态值无效，只能为1（启用）或2（禁用）", c)
		return
	}

	success := dao.UpdateUserStatus(id, status)
	if !success {
		result.FailWithMessage("修改用户状态失败", c)
		return
	}

	result.OkWithMessage("修改用户状态成功", c)
}

// ResetPassword 重置密码
func (u UserServiceImpl) ResetPassword(c *gin.Context, dto model.ResetPasswordDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.ResetPassword(dto.ID, dto.Password)
	if !success {
		result.FailWithMessage("重置密码失败", c)
		return
	}

	result.OkWithMessage("重置密码成功", c)
}

// UpdateProfile 修改个人信息
func (u UserServiceImpl) UpdateProfile(c *gin.Context, id uint, dto model.UpdateProfileDto) {
	success := dao.UpdateProfile(id, dto)
	if !success {
		result.FailWithMessage("修改个人信息失败", c)
		return
	}

	result.OkWithMessage("修改个人信息成功", c)
}

// UpdatePassword 修改个人密码
func (u UserServiceImpl) UpdatePassword(c *gin.Context, id uint, dto model.UpdatePasswordDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.UpdatePassword(id, dto.OldPassword, dto.NewPassword)
	if !success {
		result.FailWithMessage("修改密码失败，旧密码错误", c)
		return
	}

	result.OkWithMessage("修改密码成功", c)
}
