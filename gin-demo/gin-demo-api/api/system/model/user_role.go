package model

type UserRole struct {
	RoleId uint `gorm:"column:role_id;comment:'角色id';NOT NULL" json:"role_id"` // 角色id
	UserId uint `gorm:"column:user_id;comment:'用户id';NOT NULL" json:"user_id"` // 用户id
}

func (UserRole) TableName() string {
	return "user_role"
}
