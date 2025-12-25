package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// CreateRole 创建角色
// @Summary 创建角色
// @Description 新增角色信息
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param data body model.AddUserRoleDto true "角色信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles [post]
func CreateRole(c *gin.Context) {
	var dto model.AddUserRoleDto
	_ = c.BindJSON(&dto)
	service.RoleService().CreateRole(c, dto)
}

// GetRoleInfo 查询角色详情
// @Summary 查询角色详情
// @Description 通过角色 ID 查询角色详情
// @Tags 角色管理
// @Produce json
// @Param id query int true "角色ID"
// @Success 200 {object} map[string]interface{} "统一响应，含角色信息"
// @Router /api/v1/roles/info [get]
func GetRoleInfo(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Query("id"), 10, 32)
	service.RoleService().GetRoleInfo(c, uint(id))
}

// GetRoleList 分页获取角色列表
// @Summary 分页获取角色列表
// @Description 分页查询角色，支持关键字搜索
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（角色名称、角色编码）"
// @Param sort query string false "排序字段" default(create_time DESC)
// @Success 200 {object} map[string]interface{} "统一响应，包含列表和总数"
// @Router /api/v1/roles [get]
func GetRoleList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.RoleService().GetRoleList(c, pageInfo)
}

// UpdateRole 修改角色
// @Summary 修改角色
// @Description 修改角色信息
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param data body model.UpdateUserRoleDto true "角色信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles [put]
func UpdateRole(c *gin.Context) {
	var dto model.UpdateUserRoleDto
	_ = c.BindJSON(&dto)
	service.RoleService().UpdateRole(c, dto)
}

// DeleteRole 删除角色
// @Summary 删除角色
// @Description 根据ID删除角色
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param id path int true "角色ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles/{id} [delete]
func DeleteRole(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.RoleService().DeleteRole(c, uint(id))
}

// DeleteRoles 批量删除角色
// @Summary 批量删除角色
// @Description 根据ID列表批量删除角色
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param data body object true "ID列表" SchemaExample({"ids": [1, 2, 3]})
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles/batch [delete]
func DeleteRoles(c *gin.Context) {
	var dto struct {
		Ids []uint `json:"ids"`
	}
	_ = c.BindJSON(&dto)
	service.RoleService().DeleteRoles(c, dto.Ids)
}

// UpdateRoleStatus 修改角色状态
// @Summary 修改角色状态
// @Description 启用或禁用角色
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param data body model.UpdateUserRoleStatusDto true "状态信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles/status [put]
func UpdateRoleStatus(c *gin.Context) {
	var dto model.UpdateUserRoleStatusDto
	_ = c.BindJSON(&dto)
	service.RoleService().UpdateRoleStatus(c, dto)
}

// GetRoleMenuIds 查询角色菜单id列表
// @Summary 查询角色菜单id列表
// @Description 获取角色已分配的菜单ID列表
// @Tags 角色管理
// @Produce json
// @Param role_id query int true "角色ID"
// @Success 200 {object} map[string]interface{} "统一响应，包含菜单ID列表"
// @Router /api/v1/roles/menus [get]
func GetRoleMenuIds(c *gin.Context) {
	roleId, _ := strconv.ParseUint(c.Query("role_id"), 10, 32)
	service.RoleService().GetRoleMenuIds(c, uint(roleId))
}

// AssignPermission 分配权限
// @Summary 分配权限
// @Description 为角色分配菜单权限
// @Tags 角色管理
// @Accept json
// @Produce json
// @Param data body model.AssignPermissionDto true "权限分配信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/roles/permission [post]
func AssignPermission(c *gin.Context) {
	var dto model.AssignPermissionDto
	_ = c.BindJSON(&dto)
	service.RoleService().AssignPermission(c, dto)
}
