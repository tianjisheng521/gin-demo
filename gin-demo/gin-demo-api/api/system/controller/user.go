package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// CreateUser 创建用户
// @Summary 创建用户
// @Description 新增用户并分配角色
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param data body model.AddUserDto true "用户信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users [post]
func CreateUser(c *gin.Context) {
	var dto model.AddUserDto
	_ = c.BindJSON(&dto)
	service.UserService().CreateUser(c, dto)
}

// Login 用户登录
// @Summary 用户登录
// @Description 用户登录接口，需要验证码和用户名密码
// @Tags 公共接口
// @Accept json
// @Produce json
// @Param data body model.LoginDto true "登录信息"
// @Success 200 {object} map[string]interface{} "统一响应，包含 token 和用户信息"
// @Failure 400 {object} map[string]interface{} "参数错误或验证码错误"
// @Failure 401 {object} map[string]interface{} "用户名或密码错误"
// @Router /api/v1/login [post]
func Login(c *gin.Context) {
	var dto model.LoginDto
	_ = c.BindJSON(&dto)
	service.UserService().Login(c, dto)
}

// GetUserInfo 查询用户详情
// @Summary 查询用户详情
// @Description 通过用户 ID 查询用户详情
// @Tags 用户管理
// @Produce json
// @Param id query int true "用户ID"
// @Success 200 {object} map[string]interface{} "统一响应，含用户信息"
// @Router /api/v1/users/info [get]
func GetUserInfo(c *gin.Context) {
	Id, _ := strconv.Atoi(c.Query("id"))
	service.UserService().GetUserInfo(c, Id)
}

// GetUserList 分页获取用户列表
// @Summary 分页获取用户列表
// @Description 分页查询用户，支持关键字搜索
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（用户名、昵称、邮箱、手机号）"
// @Param sort query string false "排序字段" default(create_time DESC)
// @Success 200 {object} map[string]interface{} "统一响应，包含列表和总数"
// @Router /api/v1/users [get]
func GetUserList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.UserService().GetUserList(c, pageInfo)
}

// UpdateUser 修改用户
// @Summary 修改用户
// @Description 修改用户信息并更新角色关联
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param data body model.UpdateUserDto true "用户信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users [put]
func UpdateUser(c *gin.Context) {
	var dto model.UpdateUserDto
	_ = c.BindJSON(&dto)
	service.UserService().UpdateUser(c, dto)
}

// DeleteUser 删除用户
// @Summary 删除用户
// @Description 根据ID删除用户
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param id path int true "用户ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/{id} [delete]
func DeleteUser(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.UserService().DeleteUser(c, uint(id))
}

// DeleteUsers 批量删除用户
// @Summary 批量删除用户
// @Description 根据ID列表批量删除用户
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param data body model.DeleteUserDto true "ID列表"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/batch [delete]
func DeleteUsers(c *gin.Context) {
	var dto model.DeleteUserDto
	_ = c.BindJSON(&dto)
	service.UserService().DeleteUsers(c, dto.Ids)
}

// UpdateUserStatus 修改用户状态
// @Summary 修改用户状态
// @Description 启用或禁用用户账号
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param id path int true "用户ID"
// @Param status query int true "状态：1-启用，2-禁用"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/{id}/status [put]
func UpdateUserStatus(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	status, _ := strconv.Atoi(c.Query("status"))
	service.UserService().UpdateUserStatus(c, uint(id), status)
}

// ResetPassword 重置密码
// @Summary 重置密码
// @Description 管理员重置用户密码
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param data body model.ResetPasswordDto true "重置密码信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/reset-password [put]
func ResetPassword(c *gin.Context) {
	var dto model.ResetPasswordDto
	_ = c.BindJSON(&dto)
	service.UserService().ResetPassword(c, dto)
}

// UpdateProfile 修改个人信息
// @Summary 修改个人信息
// @Description 用户修改自己的个人信息
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param id path int true "用户ID"
// @Param data body model.UpdateProfileDto true "个人信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/{id}/profile [put]
func UpdateProfile(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	var dto model.UpdateProfileDto
	_ = c.BindJSON(&dto)
	service.UserService().UpdateProfile(c, uint(id), dto)
}

// UpdatePassword 修改个人密码
// @Summary 修改个人密码
// @Description 用户修改自己的密码
// @Tags 用户管理
// @Accept json
// @Produce json
// @Param id path int true "用户ID"
// @Param data body model.UpdatePasswordDto true "密码信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/users/{id}/password [put]
func UpdatePassword(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	var dto model.UpdatePasswordDto
	_ = c.BindJSON(&dto)
	service.UserService().UpdatePassword(c, uint(id), dto)
}
