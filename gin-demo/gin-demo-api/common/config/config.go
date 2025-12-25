package config

import (
	"fmt"
	"strconv"
)

// Config 总配置文件
type Config struct {
	System  System  `yaml:"system" mapstructure:"system"`
	Mysql   Mysql   `yaml:"mysql" mapstructure:"mysql"`
	Redis   Redis   `yaml:"redis" mapstructure:"redis"`
	Jwt     Jwt     `yaml:"jwt" mapstructure:"jwt"`
	Logger  Logger  `yaml:"logger" mapstructure:"logger"`
	Upload  Upload  `yaml:"upload" mapstructure:"upload"`
	Monitor Monitor `yaml:"monitor" mapstructure:"monitor"`
}

// System 系统配置
type System struct {
	Name          string `yaml:"name" mapstructure:"name"`
	Host          string `yaml:"host" mapstructure:"host"`
	Port          int    `yaml:"port" mapstructure:"port"`
	Model         string `yaml:"model" mapstructure:"model"`
	Version       string `yaml:"version" mapstructure:"version"`
	EnableSwagger bool   `yaml:"enable_swagger" mapstructure:"enable_swagger"`
}

// Mysql 数据库配置
type Mysql struct {
	Host     string `yaml:"host" mapstructure:"host"`
	Port     int    `yaml:"port" mapstructure:"port"`
	Config   string `yaml:"config" mapstructure:"config"`
	DB       string `yaml:"db" mapstructure:"db"`
	User     string `yaml:"user" mapstructure:"user"`
	Password string `yaml:"password" mapstructure:"password"`
	LogLevel string `yaml:"log_level" mapstructure:"log_level"`
}

// Redis 配置
type Redis struct {
	Host     string `yaml:"host" mapstructure:"host"`
	Port     int    `yaml:"port" mapstructure:"port"`
	Password string `yaml:"password" mapstructure:"password"`
	DB       int    `yaml:"db" mapstructure:"db"`
}

// Jwt 配置
type Jwt struct {
	Secret  string `yaml:"secret" mapstructure:"secret"`
	Issuer  string `yaml:"issuer" mapstructure:"issuer"`
	Expires int    `yaml:"expires" mapstructure:"expires"`
}

// Logger 日志配置
type Logger struct {
	Level      string `yaml:"level" mapstructure:"level"`
	Filename   string `yaml:"filename" mapstructure:"filename"`
	MaxSize    int    `yaml:"max_size" mapstructure:"max_size"`
	MaxAge     int    `yaml:"max_age" mapstructure:"max_age"`
	MaxBackups int    `yaml:"max_backups" mapstructure:"max_backups"`
}

func (s System) Addr() string {
	return fmt.Sprintf("%s:%d", s.Host, s.Port)
}

func (m Mysql) Dsn() string {
	return m.User + ":" + m.Password + "@tcp(" + m.Host + ":" + strconv.Itoa(m.Port) + ")/" + m.DB + "?" + m.Config
}

func (r Redis) Addr() string {
	return fmt.Sprintf("%s:%d", r.Host, r.Port)
}

// Upload 文件上传配置
type Upload struct {
	Path      string   `yaml:"path" mapstructure:"path"`           // 文件存储路径
	MaxSize   int64    `yaml:"max_size" mapstructure:"max_size"`   // 最大文件大小（字节），默认10MB
	AllowExts []string `yaml:"allow_exts" mapstructure:"allow_exts"` // 允许的文件扩展名
	UrlPrefix string   `yaml:"url_prefix" mapstructure:"url_prefix"` // 访问URL前缀
}

// Monitor 监控配置
type Monitor struct {
	Prometheus  Prometheus  `yaml:"prometheus" mapstructure:"prometheus"`
	Pushgateway Pushgateway `yaml:"pushgateway" mapstructure:"pushgateway"`
	Agent       Agent       `yaml:"agent" mapstructure:"agent"`
}

// Prometheus 配置
type Prometheus struct {
	URL string `yaml:"url" mapstructure:"url"`
}

// Pushgateway 配置
type Pushgateway struct {
	URL string `yaml:"url" mapstructure:"url"`
}

// Agent 配置
type Agent struct {
	HeartbeatServerURL string `yaml:"heartbeat_server_url" mapstructure:"heartbeat_server_url"`
	HeartbeatToken     string `yaml:"heartbeat_token" mapstructure:"heartbeat_token"`
}
