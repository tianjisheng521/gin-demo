package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// GetLoginInfoList 分页获取登录日志列表
// @Summary 分页获取登录日志列表
// @Description 分页查询登录日志，支持关键字搜索
// @Tags 登录日志管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（用户名、IP、登录地点）"
// @Param sort query string false "排序字段" default(login_time DESC)
// @Success 200 {object} map[string]interface{} "统一响应，包含列表和总数"
// @Router /api/v1/loginInfo [get]
func GetLoginInfoList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.LoginInfoService().GetLoginInfoList(c, pageInfo)
}

// DeleteLoginInfoById 根据id删除登录日志
// @Summary 根据id删除登录日志
// @Description 通过ID删除单条登录日志
// @Tags 登录日志管理
// @Accept json
// @Produce json
// @Param id path int true "登录日志ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/loginInfo/{id} [delete]
func DeleteLoginInfoById(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.LoginInfoService().DeleteLoginInfoById(c, uint(id))
}

// DeleteLoginInfoByIds 批量删除登录日志
// @Summary 批量删除登录日志
// @Description 根据ID列表批量删除登录日志
// @Tags 登录日志管理
// @Accept json
// @Produce json
// @Param data body model.DelUserLoginInfoDto true "ID列表"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/loginInfo/batch [delete]
func DeleteLoginInfoByIds(c *gin.Context) {
	var dto model.DelUserLoginInfoDto
	_ = c.BindJSON(&dto)
	service.LoginInfoService().DeleteLoginInfoByIds(c, dto.Ids)
}

// ClearLoginInfo 清空登录日志
// @Summary 清空登录日志
// @Description 清空所有登录日志记录
// @Tags 登录日志管理
// @Accept json
// @Produce json
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/loginInfo/clear [delete]
func ClearLoginInfo(c *gin.Context) {
	service.LoginInfoService().ClearLoginInfo(c)
}
