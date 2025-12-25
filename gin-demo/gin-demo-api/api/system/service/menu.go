package service

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.uber.org/zap"
)

type IMenuService interface {
	CreateMenu(c *gin.Context, dto model.AddMenuDto)
	GetMenuInfo(c *gin.Context, id uint)
	GetMenuList(c *gin.Context, pageInfo result.PageInfo)
	UpdateMenu(c *gin.Context, dto model.UpdateMenuDto)
	DeleteMenu(c *gin.Context, id uint)
	DeleteMenus(c *gin.Context, ids []uint)
}

type MenuServiceImpl struct{}

var menuService = MenuServiceImpl{}

func MenuService() IMenuService {
	return &menuService
}

// CreateMenu 创建菜单
func (m MenuServiceImpl) CreateMenu(c *gin.Context, dto model.AddMenuDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.CreateMenu(dto)
	if !success {
		result.FailWithMessage("创建菜单失败", c)
		return
	}

	result.OkWithMessage("创建菜单成功", c)
}

// GetMenuInfo 根据id查询菜单
func (m MenuServiceImpl) GetMenuInfo(c *gin.Context, id uint) {
	menuInfo := dao.GetMenuInfo(id)
	if menuInfo.ID == 0 {
		result.FailWithMessage("菜单不存在", c)
		return
	}

	result.OkWithData(menuInfo, c)
}

// GetMenuList 分页获取菜单列表
func (m MenuServiceImpl) GetMenuList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetMenuList(pageInfo)
	if err != nil {
		zap.L().Error("获取菜单列表失败", zap.Error(err))
		result.FailWithMessage("获取菜单列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// UpdateMenu 修改菜单
func (m MenuServiceImpl) UpdateMenu(c *gin.Context, dto model.UpdateMenuDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.UpdateMenu(dto)
	if !success {
		result.FailWithMessage("修改菜单失败", c)
		return
	}

	result.OkWithMessage("修改菜单成功", c)
}

// DeleteMenu 删除菜单
func (m MenuServiceImpl) DeleteMenu(c *gin.Context, id uint) {
	success := dao.DeleteMenu(id)
	if !success {
		result.FailWithMessage("删除菜单失败，该菜单下存在子菜单", c)
		return
	}

	result.OkWithMessage("删除菜单成功", c)
}

// DeleteMenus 批量删除菜单
func (m MenuServiceImpl) DeleteMenus(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的菜单", c)
		return
	}

	success := dao.DeleteMenus(ids)
	if !success {
		result.FailWithMessage("批量删除菜单失败，选中的菜单下存在子菜单", c)
		return
	}

	result.OkWithMessage("批量删除菜单成功", c)
}
