package model

import (
	"time"
)

// User 用户模型对象
type User struct {
	ID         uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`                        //ID
	PostId     int       `gorm:"column:post_id;comment:'岗位id'" json:"post_id"`                                // 岗位id
	DeptId     int       `gorm:"column:dept_id;comment:'部门id'" json:"dept_id"`                                // 部门id
	Username   string    `gorm:"column:username;varchar(64);comment:'用户账号';NOT NULL" json:"username"`         // 用户账号
	Password   string    `gorm:"column:password;varchar(64);comment:'密码';NOT NULL" json:"password"`           // 密码
	Nickname   string    `gorm:"column:nickname;varchar(64);comment:'昵称'" json:"nickname"`                    // 昵称
	Status     int       `gorm:"column:status;default:1;comment:'帐号启用状态:1->启用,2->禁用';NOT NULL" json:"status"` // 帐号启用状态：1->启用,2->禁用
	Icon       string    `gorm:"column:icon;varchar(500);comment:'头像'" json:"icon"`                           //  头像
	Email      string    `gorm:"column:email;varchar(64);comment:'邮箱'" json:"email"`                          // 邮箱
	Phone      string    `gorm:"column:phone;varchar(64);comment:'电话'" json:"phone"`                          // 电话
	Note       string    `gorm:"column:note;varchar(500);comment:'备注'" json:"note"`                           // 备注
	CreateTime time.Time `gorm:"column:create_time;comment:'创建时间';NOT NULL" json:"create_time"`               // 创建时间
}

func (User) TableName() string {
	return "user"
}

// LoginDto 登录对象
type LoginDto struct {
	Username string `json:"username" validate:"required"`
	Password string `json:"password" validate:"required"`
	Image    string `json:"image" validate:"required,min=4,max=6"`
	IdKey    string `json:"id_key" validate:"required"`
}

// JwtUser 鉴权用户结构体
type JwtUser struct {
	ID       uint   `json:"id"`       //ID
	Username string `json:"username"` //用户名
	Nickname string `json:"nickname"` //昵称
	Icon     string `json:"icon"`     //头像
	Email    string `json:"email"`    //邮箱
	Phone    string `json:"phone"`    //电话
	Note     string `json:"note"`     //备注
}

// AddUserDto 新增用户参数
type AddUserDto struct {
	PostId   int    `json:"postId" validate:"required"` // 岗位id
	RoleId   uint   `json:"roleId" validate:"required"` // 角色id
	DeptId   int    `json:"deptId" validate:"required"` // 部门id
	Username string `json:"username" validate:"required"` // 用户名
	Password string `json:"password" validate:"required"` // 密码
	Nickname string `json:"nickname" validate:"required"` // 昵称
	Phone    string `json:"phone" validate:"required"` // 手机号
	Email    string `json:"email" validate:"required"` // 邮箱
	Note     string `json:"note"` // 备注
	Status   int    `json:"status" validate:"required"` // 状态：1->启用,2->禁用
}

// UserInfo 用户详情视图
type UserInfo struct {
	ID         uint      `json:"id"`          // ID
	Username   string    `json:"username"`    // 用户名
	Nickname   string    `json:"nickname"`   // 昵称
	Status     int       `json:"status"`      // 状态：1->启用,2->禁用
	PostId     int       `json:"post_id"`     // 岗位id
	DeptId     int       `json:"dept_id"`     // 部门id
	RoleId     uint      `json:"role_id"`     // 角色id
	Icon       string    `json:"icon"`        // 头像
	Email      string    `json:"email"`       // 邮箱
	Phone      string    `json:"phone"`       // 手机号
	Note       string    `json:"note"`        // 备注
	CreateTime time.Time `json:"create_time"` // 创建时间
}

// UpdateUserDto 修改用户参数
type UpdateUserDto struct {
	ID       uint   `json:"id" validate:"required"` // 用户ID
	PostId   int    `json:"postId" validate:"required"` // 岗位id
	RoleId   uint   `json:"roleId" validate:"required"` // 角色id
	DeptId   int    `json:"deptId" validate:"required"` // 部门id
	Username string `json:"username" validate:"required"` // 用户名
	Nickname string `json:"nickname" validate:"required"` // 昵称
	Phone    string `json:"phone" validate:"required"` // 手机号
	Email    string `json:"email" validate:"required"` // 邮箱
	Note     string `json:"note"` // 备注
	Status   int    `json:"status" validate:"required"` // 状态：1->启用,2->禁用
}

// UpdateUserStatusDto 修改用户状态参数
type UpdateUserStatusDto struct {
	ID     uint `validate:"required"` // 用户ID
	Status int  `validate:"required"` // 状态：1->启用,2->禁用
}

// ResetPasswordDto 重置密码参数
type ResetPasswordDto struct {
	ID       uint   `json:"id" validate:"required"` // 用户ID
	Password string `json:"password" validate:"required"` // 新密码
}

// UpdateProfileDto 修改个人信息参数
type UpdateProfileDto struct {
	Nickname string // 昵称
	Icon     string // 头像
	Email    string // 邮箱
	Phone    string // 手机号
	Note     string // 备注
}

// UpdatePasswordDto 修改个人密码参数
type UpdatePasswordDto struct {
	OldPassword string `validate:"required"` // 旧密码
	NewPassword string `validate:"required"` // 新密码
}

// DeleteUserDto 删除用户参数
type DeleteUserDto struct {
	Ids []uint `json:"ids"` // 用户ID列表（批量删除）
}
