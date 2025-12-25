package service

import (
	"devops-api/api/system/dao"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type ILoginInfoService interface {
	GetLoginInfoList(c *gin.Context, pageInfo result.PageInfo)
	DeleteLoginInfoById(c *gin.Context, id uint)
	DeleteLoginInfoByIds(c *gin.Context, ids []uint)
	ClearLoginInfo(c *gin.Context)
}

type LoginInfoServiceImpl struct{}

var loginInfoService = LoginInfoServiceImpl{}

func LoginInfoService() ILoginInfoService {
	return &loginInfoService
}

// GetLoginInfoList 分页获取登录日志列表
func (l LoginInfoServiceImpl) GetLoginInfoList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetLoginInfoList(pageInfo)
	if err != nil {
		zap.L().Error("获取登录日志列表失败", zap.Error(err))
		result.FailWithMessage("获取登录日志列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// DeleteLoginInfoById 根据id删除登录日志
func (l LoginInfoServiceImpl) DeleteLoginInfoById(c *gin.Context, id uint) {
	err := dao.DeleteLoginInfoById(id)
	if err != nil {
		zap.L().Error("删除登录日志失败", zap.Error(err))
		result.FailWithMessage("删除登录日志失败", c)
		return
	}

	result.OkWithMessage("删除登录日志成功", c)
}

// DeleteLoginInfoByIds 批量删除登录日志
func (l LoginInfoServiceImpl) DeleteLoginInfoByIds(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的登录日志", c)
		return
	}

	err := dao.DeleteLoginInfoByIds(ids)
	if err != nil {
		zap.L().Error("批量删除登录日志失败", zap.Error(err))
		result.FailWithMessage("批量删除登录日志失败", c)
		return
	}

	result.OkWithMessage("批量删除登录日志成功", c)
}

// ClearLoginInfo 清空登录日志
func (l LoginInfoServiceImpl) ClearLoginInfo(c *gin.Context) {
	err := dao.ClearLoginInfo()
	if err != nil {
		zap.L().Error("清空登录日志失败", zap.Error(err))
		result.FailWithMessage("清空登录日志失败", c)
		return
	}

	result.OkWithMessage("清空登录日志成功", c)
}
