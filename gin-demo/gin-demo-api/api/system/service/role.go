package service

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.uber.org/zap"
)

type IRoleService interface {
	CreateRole(c *gin.Context, dto model.AddUserRoleDto)
	GetRoleInfo(c *gin.Context, id uint)
	GetRoleList(c *gin.Context, pageInfo result.PageInfo)
	UpdateRole(c *gin.Context, dto model.UpdateUserRoleDto)
	DeleteRole(c *gin.Context, id uint)
	DeleteRoles(c *gin.Context, ids []uint)
	UpdateRoleStatus(c *gin.Context, dto model.UpdateUserRoleStatusDto)
	GetRoleMenuIds(c *gin.Context, roleId uint)
	AssignPermission(c *gin.Context, dto model.AssignPermissionDto)
}

type RoleServiceImpl struct{}

var roleService = RoleServiceImpl{}

func RoleService() IRoleService {
	return &roleService
}

// CreateRole 创建角色
func (r RoleServiceImpl) CreateRole(c *gin.Context, dto model.AddUserRoleDto) {
	// 验证必填字段
	if dto.RoleName == "" || dto.RoleKey == "" {
		result.FailWithMessage("角色名称和角色编码不能为空", c)
		return
	}

	success := dao.CreateRole(dto)
	if !success {
		result.FailWithMessage("创建角色失败，角色编码可能已存在", c)
		return
	}

	result.OkWithMessage("创建角色成功", c)
}

// GetRoleInfo 根据id查询角色信息
func (r RoleServiceImpl) GetRoleInfo(c *gin.Context, id uint) {
	result.OkWithData(dao.GetRoleInfo(id), c)
}

// GetRoleList 分页获取角色列表
func (r RoleServiceImpl) GetRoleList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetRoleList(pageInfo)
	if err != nil {
		zap.L().Error("获取角色列表失败", zap.Error(err))
		result.FailWithMessage("获取角色列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// UpdateRole 修改角色
func (r RoleServiceImpl) UpdateRole(c *gin.Context, dto model.UpdateUserRoleDto) {
	// 验证必填字段
	if dto.Id == 0 || dto.RoleName == "" || dto.RoleKey == "" {
		result.FailWithMessage("角色ID、角色名称和角色编码不能为空", c)
		return
	}

	success := dao.UpdateRole(dto)
	if !success {
		result.FailWithMessage("修改角色失败，角色编码可能已存在", c)
		return
	}

	result.OkWithMessage("修改角色成功", c)
}

// DeleteRole 删除角色
func (r RoleServiceImpl) DeleteRole(c *gin.Context, id uint) {
	success := dao.DeleteRole(id)
	if !success {
		result.FailWithMessage("删除角色失败", c)
		return
	}

	result.OkWithMessage("删除角色成功", c)
}

// DeleteRoles 批量删除角色
func (r RoleServiceImpl) DeleteRoles(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的角色", c)
		return
	}

	success := dao.DeleteRoles(ids)
	if !success {
		result.FailWithMessage("批量删除角色失败", c)
		return
	}

	result.OkWithMessage("批量删除角色成功", c)
}

// UpdateRoleStatus 修改角色状态
func (r RoleServiceImpl) UpdateRoleStatus(c *gin.Context, dto model.UpdateUserRoleStatusDto) {
	if dto.Status != 1 && dto.Status != 2 {
		result.FailWithMessage("状态值无效，只能为1（启用）或2（禁用）", c)
		return
	}

	success := dao.UpdateRoleStatus(dto)
	if !success {
		result.FailWithMessage("修改角色状态失败", c)
		return
	}

	result.OkWithMessage("修改角色状态成功", c)
}

// GetRoleMenuIds 查询角色菜单id列表
func (r RoleServiceImpl) GetRoleMenuIds(c *gin.Context, roleId uint) {
	menuIds, err := dao.GetRoleMenuIds(roleId)
	if err != nil {
		zap.L().Error("获取角色菜单列表失败", zap.Error(err))
		result.FailWithMessage("获取角色菜单列表失败", c)
		return
	}

	result.OkWithData(menuIds, c)
}

// AssignPermission 分配权限
func (r RoleServiceImpl) AssignPermission(c *gin.Context, dto model.AssignPermissionDto) {
	err := validator.New().Struct(dto)
	if err != nil {
		result.FailWithError(err, "缺少参数", c)
		return
	}

	success := dao.AssignPermission(dto.RoleId, dto.MenuIds)
	if !success {
		result.FailWithMessage("分配权限失败", c)
		return
	}

	result.OkWithMessage("分配权限成功", c)
}
