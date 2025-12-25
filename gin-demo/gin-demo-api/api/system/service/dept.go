package service

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type IDeptService interface {
	GetDeptList(c *gin.Context)
	CreateDept(c *gin.Context, dept model.Dept)
	GetDeptInfo(c *gin.Context, id uint)
	UpdateDept(c *gin.Context, dept model.Dept)
	DeleteDept(c *gin.Context, id uint)
	GetDeptSelectList(c *gin.Context)
	GetUsersByDeptId(c *gin.Context, deptId uint)
}

type DeptServiceImpl struct{}

var deptService = DeptServiceImpl{}

func DeptService() IDeptService {
	return &deptService
}

// GetDeptList 查询部门列表
func (d DeptServiceImpl) GetDeptList(c *gin.Context) {
	list, err := dao.GetDeptList()
	if err != nil {
		zap.L().Error("获取部门列表失败", zap.Error(err))
		result.FailWithMessage("获取部门列表失败", c)
		return
	}

	result.OkWithData(list, c)
}

// CreateDept 新增部门
func (d DeptServiceImpl) CreateDept(c *gin.Context, dept model.Dept) {
	// 验证必填字段
	if dept.ParentId == 0 && dept.ID != 0 {
		// 如果ParentId为0且ID不为0，说明可能是顶级部门，允许
	}
	if dept.DeptType == 0 || dept.DeptName == "" || dept.DeptStatus == 0 {
		result.FailWithMessage("缺少必填参数", c)
		return
	}

	success := dao.CreateDept(dept)
	if !success {
		result.FailWithMessage("创建部门失败", c)
		return
	}

	result.OkWithMessage("创建部门成功", c)
}

// GetDeptInfo 根据id查询部门
func (d DeptServiceImpl) GetDeptInfo(c *gin.Context, id uint) {
	result.OkWithData(dao.GetDeptInfo(id), c)
}

// UpdateDept 修改部门
func (d DeptServiceImpl) UpdateDept(c *gin.Context, dept model.Dept) {
	// 验证必填字段
	if dept.ID == 0 {
		result.FailWithMessage("部门ID不能为空", c)
		return
	}
	if dept.DeptType == 0 || dept.DeptName == "" || dept.DeptStatus == 0 {
		result.FailWithMessage("缺少必填参数", c)
		return
	}

	success := dao.UpdateDept(dept)
	if !success {
		result.FailWithMessage("修改部门失败", c)
		return
	}

	result.OkWithMessage("修改部门成功", c)
}

// DeleteDept 删除部门
func (d DeptServiceImpl) DeleteDept(c *gin.Context, id uint) {
	success := dao.DeleteDept(id)
	if !success {
		result.FailWithMessage("删除部门失败", c)
		return
	}

	result.OkWithMessage("删除部门成功", c)
}

// GetDeptSelectList 部门下拉列表
func (d DeptServiceImpl) GetDeptSelectList(c *gin.Context) {
	list, err := dao.GetDeptVoList()
	if err != nil {
		zap.L().Error("获取部门下拉列表失败", zap.Error(err))
		result.FailWithMessage("获取部门下拉列表失败", c)
		return
	}

	result.OkWithData(list, c)
}

// GetUsersByDeptId 获取某部门下的所有用户
func (d DeptServiceImpl) GetUsersByDeptId(c *gin.Context, deptId uint) {
	users, err := dao.GetUsersByDeptId(deptId)
	if err != nil {
		zap.L().Error("获取部门用户列表失败", zap.Error(err))
		result.FailWithMessage("获取部门用户列表失败", c)
		return
	}

	result.OkWithData(users, c)
}
