package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// CreateMenu 创建菜单
// @Summary 创建菜单
// @Description 新增菜单信息
// @Tags 菜单管理
// @Accept json
// @Produce json
// @Param data body model.AddMenuDto true "菜单信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/menus [post]
func CreateMenu(c *gin.Context) {
	var dto model.AddMenuDto
	_ = c.BindJSON(&dto)
	service.MenuService().CreateMenu(c, dto)
}

// GetMenuInfo 根据id查询菜单
// @Summary 根据id查询菜单
// @Description 通过菜单 ID 查询菜单详情
// @Tags 菜单管理
// @Produce json
// @Param id query int true "菜单ID"
// @Success 200 {object} map[string]interface{} "统一响应，含菜单信息"
// @Router /api/v1/menus/info [get]
func GetMenuInfo(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Query("id"), 10, 32)
	service.MenuService().GetMenuInfo(c, uint(id))
}

// GetMenuList 分页获取菜单列表
// @Summary 分页获取菜单列表
// @Description 分页查询菜单，支持关键字搜索
// @Tags 菜单管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（菜单名称、权限值、URL）"
// @Param sort query string false "排序字段" default("sort ASC, create_time DESC")
// @Success 200 {object} map[string]interface{} "统一响应，包含菜单列表和总数"
// @Router /api/v1/menus [get]
func GetMenuList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.MenuService().GetMenuList(c, pageInfo)
}

// UpdateMenu 修改菜单
// @Summary 修改菜单
// @Description 修改菜单信息
// @Tags 菜单管理
// @Accept json
// @Produce json
// @Param data body model.UpdateMenuDto true "菜单信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/menus [put]
func UpdateMenu(c *gin.Context) {
	var dto model.UpdateMenuDto
	_ = c.BindJSON(&dto)
	service.MenuService().UpdateMenu(c, dto)
}

// DeleteMenu 删除菜单
// @Summary 删除菜单
// @Description 根据ID删除菜单
// @Tags 菜单管理
// @Accept json
// @Produce json
// @Param id path int true "菜单ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/menus/{id} [delete]
func DeleteMenu(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.MenuService().DeleteMenu(c, uint(id))
}

// DeleteMenus 批量删除菜单
// @Summary 批量删除菜单
// @Description 根据ID列表批量删除菜单
// @Tags 菜单管理
// @Accept json
// @Produce json
// @Param data body model.DeleteMenuDto true "菜单ID列表"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/menus/batch [delete]
func DeleteMenus(c *gin.Context) {
	var dto model.DeleteMenuDto
	_ = c.BindJSON(&dto)
	service.MenuService().DeleteMenus(c, dto.Ids)
}
