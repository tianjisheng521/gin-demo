package service

import (
	"devops-api/api/system/dao"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type IOperationLogService interface {
	GetOperationLogList(c *gin.Context, pageInfo result.PageInfo)
	DeleteOperationLogById(c *gin.Context, id uint)
	DeleteOperationLogByIds(c *gin.Context, ids []uint)
	ClearOperationLog(c *gin.Context)
}

type OperationLogServiceImpl struct{}

var operationLogService = OperationLogServiceImpl{}

func OperationLogService() IOperationLogService {
	return &operationLogService
}

// GetOperationLogList 分页获取操作日志列表
func (o OperationLogServiceImpl) GetOperationLogList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetOperationLogList(pageInfo)
	if err != nil {
		zap.L().Error("获取操作日志列表失败", zap.Error(err))
		result.FailWithMessage("获取操作日志列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// DeleteOperationLogById 根据id删除操作日志
func (o OperationLogServiceImpl) DeleteOperationLogById(c *gin.Context, id uint) {
	err := dao.DeleteOperationLogById(id)
	if err != nil {
		zap.L().Error("删除操作日志失败", zap.Error(err))
		result.FailWithMessage("删除操作日志失败", c)
		return
	}

	result.OkWithMessage("删除操作日志成功", c)
}

// DeleteOperationLogByIds 批量删除操作日志
func (o OperationLogServiceImpl) DeleteOperationLogByIds(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的操作日志", c)
		return
	}

	err := dao.DeleteOperationLogByIds(ids)
	if err != nil {
		zap.L().Error("批量删除操作日志失败", zap.Error(err))
		result.FailWithMessage("批量删除操作日志失败", c)
		return
	}

	result.OkWithMessage("批量删除操作日志成功", c)
}

// ClearOperationLog 清空操作日志
func (o OperationLogServiceImpl) ClearOperationLog(c *gin.Context) {
	err := dao.ClearOperationLog()
	if err != nil {
		zap.L().Error("清空操作日志失败", zap.Error(err))
		result.FailWithMessage("清空操作日志失败", c)
		return
	}

	result.OkWithMessage("清空操作日志成功", c)
}
