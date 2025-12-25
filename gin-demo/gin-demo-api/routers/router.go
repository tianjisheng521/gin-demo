package routers

import (
	"net/http"

	"devops-api/api/system/controller"
	"devops-api/common/app"
	"devops-api/middleware"
	"devops-api/routers/system"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
	"go.uber.org/zap"
)

type RouterGroup struct {
	*gin.RouterGroup
	App *app.App
}

func Init(application *app.App) *gin.Engine {
	// 1. 从传入的应用实例获取配置
	cfg := application.Config

	// 2. 根据配置设置 Gin 运行模式
	if cfg.System.Model == "debug" {
		gin.SetMode(gin.DebugMode)
	} else {
		gin.SetMode(gin.ReleaseMode)
	}

	// 3. 创建 Gin 引擎
	router := gin.New()

	// 4. 注册中间件
	router.Use(
		middleware.GinLogger(zap.L()),
		middleware.GinRecovery(zap.L(), false),
		middleware.Cors(),
	)

	// 5. Swagger 文档
	if cfg.System.EnableSwagger {
		router.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
		zap.L().Info("Swagger API文档已启用", zap.String("path", "/swagger/index.html"))
	}

	// 6. 静态文件服务（用于访问上传的文件）
	if cfg.Upload.UrlPrefix != "" {
		router.StaticFS(cfg.Upload.UrlPrefix, http.Dir(cfg.Upload.Path))
		zap.L().Info("静态文件服务已启用", 
			zap.String("url_prefix", cfg.Upload.UrlPrefix),
			zap.String("path", cfg.Upload.Path))
	}

	// 路由注册
	register(router, application)

	// 如需 WebSocket，可在此单独挂载

	return router
}

// 路由注册中心
func register(router *gin.Engine, application *app.App) {
	// 0. 健康检查
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "msg": "服务运行正常"})
	})

	// 1. 创建不需要鉴权的路由组（登录、验证码等）
	publicGroup := router.Group("/api/v1")
	{
		// 登录接口
		publicGroup.POST("/login", controller.Login)

		// 验证码接口
		publicGroup.GET("/captcha", controller.Captcha)
	}

	// 2. 创建需要鉴权的路由组
	apiV1 := router.Group("/api/v1")
	// 注册操作日志中间件（记录非GET请求的操作）
	apiV1.Use(middleware.OperationLog())
	// 如需启用 JWT，可在此 middleware.JWTAuth(cfg)
	{
		// 注册需要鉴权的业务路由
		// 直接传递 *gin.RouterGroup 避免循环引用
		system.RegisterSystemRouters(apiV1)
// 		cmdb.RegisterCMDBRouters(apiV1)                    // 注册CMDB模块路由
// 		config_center.RegisterConfigCenterRouters(apiV1)    // 注册配置中心模块路由
// 		monitor.RegisterMonitorRouters(apiV1)               // 注册Monitor模块路由
	}
}
