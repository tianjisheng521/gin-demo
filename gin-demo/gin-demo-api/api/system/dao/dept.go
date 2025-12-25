package dao

import (
	"time"

	"devops-api/api/system/model"
	"devops-api/common/mysql"
)

// CreateDept 新增部门
func CreateDept(dept model.Dept) bool {
	// 设置创建时间
	dept.CreateTime = time.Now()
	// 清空ID和Children，让数据库自动生成ID
	dept.ID = 0
	dept.Children = nil

	// 保存部门数据
	tx := mysql.Db.Create(&dept)
	return tx.RowsAffected > 0
}

// GetDeptInfo 根据id查询部门信息
func GetDeptInfo(id uint) (deptInfo model.Dept) {
	mysql.Db.First(&deptInfo, id)
	return deptInfo
}

// GetDeptList 查询部门列表（树形结构）
func GetDeptList() (list []model.Dept, err error) {
	// 查询所有部门
	var allDepts []model.Dept
	err = mysql.Db.Order("dept_type ASC, create_time ASC").Find(&allDepts).Error
	if err != nil {
		return nil, err
	}

	// 构建树形结构
	list = buildDeptTree(allDepts, 0)
	return list, nil
}

// buildDeptTree 构建部门树形结构
func buildDeptTree(allDepts []model.Dept, parentId uint) []model.Dept {
	var tree []model.Dept
	for _, dept := range allDepts {
		if dept.ParentId == parentId {
			// 递归查找子部门
			children := buildDeptTree(allDepts, dept.ID)
			dept.Children = children
			tree = append(tree, dept)
		}
	}
	return tree
}

// UpdateDept 修改部门
func UpdateDept(dept model.Dept) bool {
	// 不能将自己设置为自己的父部门
	if dept.ID == dept.ParentId {
		return false
	}

	// 清空Children字段，不更新
	dept.Children = nil

	// 更新部门信息（不更新CreateTime）
	tx := mysql.Db.Model(&model.Dept{}).Where("id = ?", dept.ID).Updates(map[string]interface{}{
		"parent_id":   dept.ParentId,
		"dept_type":   dept.DeptType,
		"dept_name":   dept.DeptName,
		"dept_status": dept.DeptStatus,
	})
	return tx.RowsAffected > 0
}

// DeleteDept 删除部门
func DeleteDept(id uint) bool {
	// 检查是否有子部门
	var childCount int64
	mysql.Db.Model(&model.Dept{}).Where("parent_id = ?", id).Count(&childCount)
	if childCount > 0 {
		return false // 有子部门，不能删除
	}

	// 检查是否有用户关联
	var userCount int64
	mysql.Db.Model(&model.User{}).Where("dept_id = ?", id).Count(&userCount)
	if userCount > 0 {
		return false // 有用户关联，不能删除
	}

	// 删除部门
	tx := mysql.Db.Delete(&model.Dept{}, id)
	return tx.RowsAffected > 0
}

// GetDeptVoList 获取部门下拉列表（返回DeptVo格式）
func GetDeptVoList() (list []model.DeptVo, err error) {
	var depts []model.Dept
	err = mysql.Db.Where("dept_status = ?", 1).Order("dept_type ASC, create_time ASC").Find(&depts).Error
	if err != nil {
		return nil, err
	}

	list = make([]model.DeptVo, 0, len(depts))
	for _, dept := range depts {
		list = append(list, model.DeptVo{
			Id:       dept.ID,
			ParentId: dept.ParentId,
			Label:    dept.DeptName,
		})
	}
	return list, nil
}

// GetUsersByDeptId 获取某部门下的所有用户
func GetUsersByDeptId(deptId uint) (users []model.User, err error) {
	err = mysql.Db.Where("dept_id = ?", deptId).Find(&users).Error
	return users, err
}
