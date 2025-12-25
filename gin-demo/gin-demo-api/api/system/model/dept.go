package model

import "time"

// 部门模型
type Dept struct {
	ID         uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`                          // ID
	ParentId   uint      `gorm:"column:parent_id;comment:'父id';NOT NULL" json:"parent_id"`                      // 父id
	DeptType   uint      `gorm:"column:dept_type;comment:'部门类型（1->公司, 2->中心，3->部门）';NOT NULL" json:"dept_type"` // 部门类型（1->公司, 2->中心，3->部门）
	DeptName   string    `gorm:"column:dept_name;varchar(30);comment:'部门名称';NOT NULL" json:"dept_name"`         // 部门名称
	DeptStatus int       `gorm:"column:dept_status;default:1;comment:'部门状态（1->正常 2->停用）'" json:"dept_status"`   // 部门状态（1->正常 2->停用）
	CreateTime time.Time `gorm:"column:create_time;comment:'创建时间';NOT NULL" json:"create_time"`                 // 创建时间
	Children   []Dept    `json:"children" gorm:"-"`                                                             // 子集
}

func (Dept) TableName() string {
	return "dept"
}

// Id参数
type DeptIdDto struct {
	Id int `json:"id"` // ID
}

// 部门名称对象
type DeptVo struct {
	Id       uint   `json:"id"`        // ID
	ParentId uint   `json:"parent_id"` // 父id
	Label    string `json:"label"`     // 名称
}
