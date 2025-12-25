package model

import "time"

// 菜单模型
type Menu struct {
	ID         uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`               // ID
	ParentId   uint      `gorm:"column:parent_id;comment:'父菜单id'" json:"parent_id"`                  // 父菜单id
	MenuName   string    `gorm:"column:menu_name;varchar(100);comment:'菜单名称'" json:"menu_name"`      // 菜单名称
	Icon       string    `gorm:"column:icon;varchar(100);comment:'菜单图标'" json:"icon"`                // 菜单图标
	Value      string    `gorm:"column:value;varchar(100);comment:'权限值'" json:"value"`               // 权限值
	MenuType   uint      `gorm:"column:menu_type;comment:'菜单类型：1->目录；2->菜单；3->按钮'" json:"menu_type"` // 菜单类型：1->目录；2->菜单；3->按钮
	Url        string    `gorm:"column:url;varchar(100);comment:'菜单url'" json:"url"`                 // 菜单url
	MenuStatus uint      `gorm:"column:menu_status;comment:'启用状态；1->禁用；2->启用'" json:"menu_status"`   // 启用状态；1->禁用；2->启用
	Sort       uint      `gorm:"column:sort;comment:'排序'" json:"sort"`                               // 排序
	CreateTime time.Time `gorm:"column:create_time;comment:'创建时间'" json:"create_time"`               // 创建时间
	Children   []Menu    `json:"children" gorm:"-"`                                                  // 子集
}

func (Menu) TableName() string {
	return "menu"
}

// UserMenuVo 对象
type MenuVo struct {
	Id       uint   `json:"id"`        // ID
	ParentId uint   `json:"parent_id"` // 父id
	Label    string `json:"label"`     // 名称
}

// Id参数
type MenuIdDto struct {
	Id uint `json:"id"` // ID
}

// 菜单级vo
type MenuSvo struct {
	MenuName string `json:"menu_name"` // 菜单名称
	Icon     string `json:"icon"`      // 图标
	Url      string `json:"url"`       // url
}

// 左侧菜单vo
type LeftMenuVo struct {
	Id          uint      `json:"id"`            // ID
	MenuName    string    `json:"menu_name"`     // 菜单名称
	Icon        string    `json:"icon"`          // 图标
	Url         string    `json:"url"`           // url
	MenuSvoList []MenuSvo `json:"menu_svo_list"` // 菜单列表
}

// 权限vo
type ValueVo struct {
	Value string `json:"value"` // 权限
}

// AddMenuDto 新增菜单参数
type AddMenuDto struct {
	ParentId   uint   `json:"parent_id" validate:"min=0"`                  // 父菜单id（顶级菜单为0，允许0值）
	MenuName   string `json:"menu_name" validate:"required"`               // 菜单名称
	Icon       string `json:"icon"`                                        // 菜单图标
	Value      string `json:"value"`                                       // 权限值
	MenuType   uint   `json:"menu_type" validate:"required,min=1,max=3"`   // 菜单类型：1->目录；2->菜单；3->按钮
	Url        string `json:"url"`                                         // 菜单url
	MenuStatus uint   `json:"menu_status" validate:"required,min=1,max=2"` // 启用状态：1->禁用；2->启用
	Sort       uint   `json:"sort"`                                        // 排序
}

// UpdateMenuDto 修改菜单参数
type UpdateMenuDto struct {
	ID         uint   `json:"id" validate:"required"`                      // 菜单ID
	ParentId   uint   `json:"parent_id" validate:"min=0"`                  // 父菜单id（顶级菜单为0，允许0值）
	MenuName   string `json:"menu_name" validate:"required"`               // 菜单名称
	Icon       string `json:"icon"`                                        // 菜单图标
	Value      string `json:"value"`                                       // 权限值
	MenuType   uint   `json:"menu_type" validate:"required,min=1,max=3"`   // 菜单类型：1->目录；2->菜单；3->按钮
	Url        string `json:"url"`                                         // 菜单url
	MenuStatus uint   `json:"menu_status" validate:"required,min=1,max=2"` // 启用状态：1->禁用；2->启用
	Sort       uint   `json:"sort"`                                        // 排序
}

// DeleteMenuDto 删除菜单参数
type DeleteMenuDto struct {
	Ids []uint `json:"ids"` // 菜单ID列表（批量删除）
}
