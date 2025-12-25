package model

import "time"

// 角色模型
type Role struct {
	ID          uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`                        // ID
	RoleName    string    `gorm:"column:role_name;varchar(64);comment:'角色名称';NOT NULL" json:"role_name"`       // 角色名称
	RoleKey     string    `gorm:"column:role_key;varchar(64);comment:'权限字符串';NOT NULL" json:"role_key"`        // 权限字符串
	Status      int       `gorm:"column:status;default:1;comment:'帐号启用状态：1->启用,2->禁用';NOT NULL" json:"status"` // 帐号启用状态：1->启用,2->禁用
	Description string    `gorm:"column:description;varchar(500);comment:'描述'" json:"description"`             // 描述
	CreateTime  time.Time `gorm:"column:create_time;comment:'创建时间';NOT NULL" json:"create_time"`               // 创建时间
}

func (Role) TableName() string {
	return "role"
}

// 角色菜单关联模型
type RoleMenu struct {
	RoleId uint `gorm:"column:role_id;comment:'角色id';NOT NULL" json:"role_id"` // 角色id
	MenuId uint `gorm:"column:menu_id;comment:'菜单id';NOT NULL" json:"menu_id"` // 菜单id
}

func (RoleMenu) TableName() string {
	return "role_menu"
}

// 新增参数
type AddUserRoleDto struct {
	RoleName    string // 角色名称
	RoleKey     string // 角色key
	Status      int    // 状态：1->启用,2->禁用
	Description string // 描述
}

// UpdateUserRoleDto 修改参数
type UpdateUserRoleDto struct {
	Id          uint   // Id
	RoleName    string // 角色名称
	RoleKey     string // 角色key
	Status      int    // 状态：1->启用,2->禁用
	Description string // 描述
}

// Id参数
type UserRoleIdDto struct {
	Id uint `json:"id"` // ID
}

// UpdateUserRoleStatusDto 设置状态参数
type UpdateUserRoleStatusDto struct {
	Id     uint // ID
	Status int  // 状态：1->启用,2->禁用
}

// 角色下拉列表
type RoleVo struct {
	Id       int    `json:"id"`       // ID
	RoleName string `json:"roleName"` // 角色名称
}

// IdVo 当前角色的菜单权限id
type IdVo struct {
	Id int `json:"id"` // ID
}

// AssignPermissionDto 分配权限参数
type AssignPermissionDto struct {
	RoleId  uint   `validate:"required"` // 角色ID
	MenuIds []uint `json:"menu_ids"`     // 菜单ID列表
}
