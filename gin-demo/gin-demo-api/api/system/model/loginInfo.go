package model

import "time"

// 登录日志
type LoginInfo struct {
	ID            uint      `gorm:"column:id;comment:'主键';primaryKey;NOT NULL" json:"id"`                    // ID
	Username      string    `gorm:"column:username;varchar(50);comment:'用户账号'" json:"username"`              // 用户账号
	IpAddress     string    `gorm:"column:ip_address;varchar(128);comment:'登录IP地址'" json:"ip_address"`       // 登录IP地址
	LoginLocation string    `gorm:"column:login_location;varchar(255);comment:'登录地点'" json:"login_location"` // 登录地点
	Browser       string    `gorm:"column:browser;varchar(50);comment:'浏览器类型'" json:"browser"`               // 浏览器类型
	Os            string    `gorm:"column:os;varchar(50);comment:'操作系统'" json:"os"`                          // 操作系统
	LoginStatus   int       `gorm:"column:login_status;comment:'登录状态（1-成功 2-失败）'" json:"login_status"`       // 登录状态（1-成功 2-失败）
	Message       string    `gorm:"column:message;varchar(255);comment:'提示消息'" json:"message"`               // 提示消息
	LoginTime     time.Time `gorm:"column:login_time;comment:'访问时间'" json:"login_time"`                      // 访问时间
}

func (LoginInfo) TableName() string {
	return "login_info"
}

// Id参数
type UserLoginInfoIdDto struct {
	Id uint `json:"id"` // ID
}

// 批量删除登录日志Id列表
type DelUserLoginInfoDto struct {
	Ids []uint `json:"ids"` // Id列表
}
