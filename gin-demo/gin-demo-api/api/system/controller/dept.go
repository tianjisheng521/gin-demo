package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"

	"github.com/gin-gonic/gin"
)

// GetDeptList 查询部门列表
// @Summary 查询部门列表
// @Description 查询所有部门，返回树形结构
// @Tags 部门管理
// @Produce json
// @Success 200 {object} map[string]interface{} "统一响应，包含部门树形列表"
// @Router /api/v1/depts [get]
func GetDeptList(c *gin.Context) {
	service.DeptService().GetDeptList(c)
}

// CreateDept 新增部门
// @Summary 新增部门
// @Description 新增部门信息
// @Tags 部门管理
// @Accept json
// @Produce json
// @Param data body model.Dept true "部门信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/depts [post]
func CreateDept(c *gin.Context) {
	var dept model.Dept
	_ = c.BindJSON(&dept)
	service.DeptService().CreateDept(c, dept)
}

// GetDeptInfo 根据id查询部门
// @Summary 根据id查询部门
// @Description 通过部门 ID 查询部门详情
// @Tags 部门管理
// @Produce json
// @Param id query int true "部门ID"
// @Success 200 {object} map[string]interface{} "统一响应，含部门信息"
// @Router /api/v1/depts/info [get]
func GetDeptInfo(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Query("id"), 10, 32)
	service.DeptService().GetDeptInfo(c, uint(id))
}

// UpdateDept 修改部门
// @Summary 修改部门
// @Description 修改部门信息
// @Tags 部门管理
// @Accept json
// @Produce json
// @Param data body model.Dept true "部门信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/depts [put]
func UpdateDept(c *gin.Context) {
	var dept model.Dept
	_ = c.BindJSON(&dept)
	service.DeptService().UpdateDept(c, dept)
}

// DeleteDept 删除部门
// @Summary 删除部门
// @Description 根据ID删除部门
// @Tags 部门管理
// @Accept json
// @Produce json
// @Param id path int true "部门ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/depts/{id} [delete]
func DeleteDept(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.DeptService().DeleteDept(c, uint(id))
}

// GetDeptSelectList 部门下拉列表
// @Summary 部门下拉列表
// @Description 获取部门下拉列表，返回DeptVo格式
// @Tags 部门管理
// @Produce json
// @Success 200 {object} map[string]interface{} "统一响应，包含部门列表"
// @Router /api/v1/depts/select [get]
func GetDeptSelectList(c *gin.Context) {
	service.DeptService().GetDeptSelectList(c)
}

// GetUsersByDeptId 获取某部门下的所有用户
// @Summary 获取某部门下的所有用户
// @Description 获取指定部门下的所有用户列表
// @Tags 部门管理
// @Produce json
// @Param dept_id query int true "部门ID"
// @Success 200 {object} map[string]interface{} "统一响应，包含用户列表"
// @Router /api/v1/depts/users [get]
func GetUsersByDeptId(c *gin.Context) {
	deptId, _ := strconv.ParseUint(c.Query("dept_id"), 10, 32)
	service.DeptService().GetUsersByDeptId(c, uint(deptId))
}
