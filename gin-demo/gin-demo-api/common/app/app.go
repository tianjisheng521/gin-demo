package app

import (
	"devops-api/common/config"

	"github.com/redis/go-redis/v9"
	"gorm.io/gorm"
)

// 应用程序的核心结构，包含所有依赖
type App struct {
	Config *config.Config
	DB     *gorm.DB
	Redis  *redis.Client
}

// 创建新的应用实例
func NewApp() *App {
	return &App{}
}
