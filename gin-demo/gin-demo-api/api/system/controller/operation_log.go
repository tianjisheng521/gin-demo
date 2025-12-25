package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// GetOperationLogList 分页获取操作日志列表
// @Summary 分页获取操作日志列表
// @Description 分页查询操作日志，支持关键字搜索
// @Tags 操作日志管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（用户名、IP、URL、操作描述）"
// @Param sort query string false "排序字段" default(create_time DESC)
// @Success 200 {object} map[string]interface{} "统一响应，包含列表和总数"
// @Router /api/v1/operationLogs [get]
func GetOperationLogList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.OperationLogService().GetOperationLogList(c, pageInfo)
}

// DeleteOperationLogById 根据id删除操作日志
// @Summary 根据id删除操作日志
// @Description 通过ID删除单条操作日志
// @Tags 操作日志管理
// @Accept json
// @Produce json
// @Param id path int true "操作日志ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/operationLogs/{id} [delete]
func DeleteOperationLogById(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.OperationLogService().DeleteOperationLogById(c, uint(id))
}

// DeleteOperationLogByIds 批量删除操作日志
// @Summary 批量删除操作日志
// @Description 根据ID列表批量删除操作日志
// @Tags 操作日志管理
// @Accept json
// @Produce json
// @Param data body model.BatchDeleteSysOperationLogDto true "ID列表"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/operationLogs/batch [delete]
func DeleteOperationLogByIds(c *gin.Context) {
	var dto model.BatchDeleteSysOperationLogDto
	_ = c.BindJSON(&dto)
	service.OperationLogService().DeleteOperationLogByIds(c, dto.Ids)
}

// ClearOperationLog 清空操作日志
// @Summary 清空操作日志
// @Description 清空所有操作日志记录
// @Tags 操作日志管理
// @Accept json
// @Produce json
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/operationLogs/clear [delete]
func ClearOperationLog(c *gin.Context) {
	service.OperationLogService().ClearOperationLog(c)
}
