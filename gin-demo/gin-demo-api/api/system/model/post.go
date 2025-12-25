package model

import "time"

type Post struct {
	ID         uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`                               // ID
	PostCode   string    `gorm:"column:post_code;varchar(64);comment:'岗位编码';NOT NULL" json:"post_code"`              // 岗位编码
	PostName   string    `gorm:"column:post_name;varchar(50);comment:'岗位名称';NOT NULL" json:"post_name"`              // 岗位名称
	PostStatus int       `gorm:"column:post_status;default:1;comment:'状态(1->正常 2->停用）';NOT NULL" json:"post_status"` // 状态（1->正常 2->停用）
	CreateTime time.Time `gorm:"column:create_time;comment:'创建时间';NOT NULL" json:"create_time"`                      // 创建时间
	Remark     string    `gorm:"column:remark;varchar(500);comment:'备注'" json:"remark"`                              // 备注
}

func (Post) TableName() string {
	return "post"
}

// Id参数
type UserPostIdDto struct {
	Id uint `json:"id"` // ID
}

// 删除岗位参数
type DelUserPostDto struct {
	Ids []uint `json:"ids"` // Id列表
}

// 修改状态参数
type UpdateUserPostStatusDto struct {
	Id         int // ID
	PostStatus int // 状态（1->正常 2->停用）
}

// 岗位下拉列表对象模型
type UserPostVo struct {
	Id       int    `json:"id"`       // ID
	PostName string `json:"postName"` // 岗位名称
}
