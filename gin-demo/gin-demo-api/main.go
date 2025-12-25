package main

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"devops-api/common/app"
	"devops-api/common/config"
	"devops-api/common/logger"
	"devops-api/common/mysql"
	"devops-api/common/redis"
	"devops-api/docs"
	"devops-api/flag"
	"devops-api/routers"

	"go.uber.org/zap"
)

// @title Gin Devops Server API
// @version 0.0.1
// @description Gin Devops 接口文档
// @BasePath /api/v1
// @Schemes http
func main() {
	// 1. 解析命令行参数
	flag.Init()
	flag.PrintStartInfo()

	// 1.1 支持环境变量覆盖配置路径（CONFIG_FILE）
	configFile := flag.GetConfigFile()
	if envPath := os.Getenv("CONFIG_FILE"); envPath != "" {
		configFile = envPath
	}

	// 设置 swagger 基础路径（留空，路径中已包含 /api/v1 前缀）
	docs.SwaggerInfo.BasePath = ""

	// 2. 初始化全局配置管理器
	if err := config.InitGlobalConfig(configFile); err != nil {
		panic(fmt.Sprintf("配置初始化失败: %v", err))
	}

	// 3. 获取全局配置对象
	cfg := config.GetGlobalConfig()
	if cfg != nil {
		fmt.Println("配置加载解析成功")
		//fmt.Println(cfg)
	}

	// 4. 初始化日志
	if err := logger.Init(cfg); err != nil {
		panic(fmt.Sprintf("日志初始化失败: %v", err))
	}
	defer func() {
		_ = zap.L().Sync()
	}()
	zap.L().Info("日志初始化成功")

	// 5. 创建 App 实例
	application := app.NewApp()
	application.Config = cfg

	// 6. 初始化mysql数据库
	database, err := mysql.Init(cfg)
	if err != nil {
		zap.L().Fatal("数据库连接失败", zap.Error(err))
	}
	application.DB = database
	zap.L().Info("mysql数据库连接成功")

	// 7. 初始化 Redis（依赖注入）
	redisClient, err := redis.Init(cfg)
	if err != nil {
		zap.L().Fatal("Redis初始化失败", zap.Error(err))
	}
	application.Redis = redisClient
	zap.L().Info("redis连接成功")

	// 7. 数据库迁移
	if flag.ShouldMigrate() {
		zap.L().Info("检测到 -migrate 参数，开始执行数据库迁移...")
		// 注意：这里需要传入要迁移的模型，根据实际情况添加
		if err := mysql.Migrate(database); err != nil {
			zap.L().Fatal("数据库迁移失败", zap.Error(err))
		}
		zap.L().Info("数据库迁移完成")
	}

	// 8. 初始化路由
	router := routers.Init(application)
	zap.L().Info("路由初始化完成",
		zap.String("mode", cfg.System.Model),
		zap.String("address", cfg.System.Addr()),
		zap.Bool("swagger", cfg.System.EnableSwagger),
	)

	// 9. 启动服务器
	addr := cfg.System.Addr()
	srv := &http.Server{
		Addr:           addr,
		Handler:        router,
		ReadTimeout:    10 * time.Second,
		WriteTimeout:   10 * time.Second,
		MaxHeaderBytes: 1 << 20,
	}

	go func() {
		zap.L().Info("服务器启动成功",
			zap.String("name", cfg.System.Name),
			zap.String("version", cfg.System.Version),
			zap.String("addr", addr),
		)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			zap.L().Fatal("服务器启动失败", zap.Error(err))
		}
	}()

	// 10. 优雅关闭
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		zap.L().Error("服务器强制关闭", zap.Error(err))
	}

	// 关闭资源（依赖注入）
	if err := mysql.Close(database); err != nil {
		zap.L().Error("数据库关闭失败", zap.Error(err))
	}

	if err := redis.Close(redisClient); err != nil {
		zap.L().Error("Redis关闭失败", zap.Error(err))
	}

	zap.L().Info("服务器已安全退出")
}
