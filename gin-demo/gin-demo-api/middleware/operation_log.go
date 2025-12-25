package middleware

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/config"
	"devops-api/common/util"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

// OperationLog 操作日志中间件
// 记录除GET请求外的所有操作日志
func OperationLog() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 先执行后续处理
		c.Next()

		// 只记录非GET请求
		if c.Request.Method == "GET" {
			return
		}

		// 排除不需要记录的接口
		path := c.Request.URL.Path
		if shouldSkipLog(path) {
			return
		}

		// 异步记录日志，避免影响请求响应时间
		go func() {
			recordOperationLog(c)
		}()
	}
}

// shouldSkipLog 判断是否需要跳过日志记录
func shouldSkipLog(path string) bool {
	// 排除的路径列表
	skipPaths := []string{
		"/api/v1/login",         // 登录接口
		"/api/v1/captcha",       // 验证码接口
		"/swagger",              // Swagger文档
		"/health",               // 健康检查
		"/api/v1/operationLogs", // 操作日志查询接口本身（避免循环记录）
	}

	for _, skipPath := range skipPaths {
		if strings.HasPrefix(path, skipPath) {
			return true
		}
	}
	return false
}

// recordOperationLog 记录操作日志
func recordOperationLog(c *gin.Context) {
	defer func() {
		if err := recover(); err != nil {
			zap.L().Error("记录操作日志失败", zap.Any("error", err))
		}
	}()

	// 获取配置
	cfg := config.GetGlobalConfig()
	if cfg == nil {
		return
	}

	// 解析JWT Token获取用户信息
	var adminId uint
	var username string

	authHeader := c.GetHeader("Authorization")
	if authHeader != "" {
		// 提取Bearer token
		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) == 2 && parts[0] == "Bearer" {
			tokenString := parts[1]
			claims, err := util.ParseToken(tokenString, cfg)
			if err == nil && claims != nil {
				// 从claims中获取用户信息
				if id, ok := claims["id"].(float64); ok {
					adminId = uint(id)
				}
				if name, ok := claims["username"].(string); ok {
					username = name
				}
			}
		}
	}

	// 如果没有用户信息，跳过记录（可能是未登录的请求）
	if adminId == 0 || username == "" {
		return
	}

	// 获取请求信息
	method := c.Request.Method
	ip := util.GetClientIP(c)
	url := c.Request.URL.Path
	if c.Request.URL.RawQuery != "" {
		url += "?" + c.Request.URL.RawQuery
	}

	// 生成操作描述
	description := generateOperationDescription(method, c.Request.URL.Path)

	// 构建操作日志对象
	operationLog := model.OperationLog{
		AdminId:     adminId,
		Username:    username,
		Method:      method,
		Ip:          ip,
		Url:         url,
		Description: description,
		CreateTime:  time.Now(),
	}

	// 保存到数据库
	dao.CreateOperationLog(operationLog)
}

// generateOperationDescription 根据请求方法和路径生成操作描述
func generateOperationDescription(method, path string) string {
	// 操作描述映射表
	descriptionMap := map[string]string{
		// 用户管理
		"POST /api/v1/users":               "创建用户",
		"PUT /api/v1/users":                "修改用户",
		"DELETE /api/v1/users/:id":         "删除用户",
		"DELETE /api/v1/users/batch":       "批量删除用户",
		"PUT /api/v1/users/reset-password": "重置密码",
		"PUT /api/v1/users/:id/status":     "修改用户状态",
		"PUT /api/v1/users/:id/profile":    "修改个人信息",
		"PUT /api/v1/users/:id/password":   "修改个人密码",

		// 登录日志管理
		"DELETE /api/v1/loginInfo/:id":   "删除登录日志",
		"DELETE /api/v1/loginInfo/batch": "批量删除登录日志",
		"DELETE /api/v1/loginInfo/clear": "清空登录日志",

		// 操作日志管理
		"DELETE /api/v1/operationLogs/:id":   "删除操作日志",
		"DELETE /api/v1/operationLogs/batch": "批量删除操作日志",
		"DELETE /api/v1/operationLogs/clear": "清空操作日志",

		// 岗位管理
		"POST /api/v1/posts":         "创建岗位",
		"PUT /api/v1/posts":          "修改岗位",
		"DELETE /api/v1/posts/:id":   "删除岗位",
		"DELETE /api/v1/posts/batch": "批量删除岗位",
		"PUT /api/v1/posts/status":   "修改岗位状态",

		// 角色管理
		"POST /api/v1/roles":            "创建角色",
		"PUT /api/v1/roles":             "修改角色",
		"DELETE /api/v1/roles/:id":      "删除角色",
		"DELETE /api/v1/roles/batch":    "批量删除角色",
		"PUT /api/v1/roles/status":      "修改角色状态",
		"POST /api/v1/roles/permission": "分配权限",

		// 部门管理
		"POST /api/v1/depts":       "创建部门",
		"PUT /api/v1/depts":        "修改部门",
		"DELETE /api/v1/depts/:id": "删除部门",

		// 菜单管理
		"POST /api/v1/menus":         "创建菜单",
		"PUT /api/v1/menus":          "修改菜单",
		"DELETE /api/v1/menus/:id":   "删除菜单",
		"DELETE /api/v1/menus/batch": "批量删除菜单",

		// 文件上传
		"POST /api/v1/upload/image": "上传图片",
	}

	// 先尝试精确匹配
	key := method + " " + path
	if desc, ok := descriptionMap[key]; ok {
		return desc
	}

	// 处理带ID的路径（如 /api/v1/users/123）
	// 移除路径中的ID部分，尝试匹配
	pathParts := strings.Split(path, "/")
	if len(pathParts) > 0 {
		// 检查最后一部分是否为数字（ID）
		lastPart := pathParts[len(pathParts)-1]
		if isNumeric(lastPart) {
			// 移除ID部分
			basePath := strings.Join(pathParts[:len(pathParts)-1], "/")
			key = method + " " + basePath + "/:id"
			if desc, ok := descriptionMap[key]; ok {
				return desc
			}
		}
	}

	// 如果没有匹配到，根据方法和路径生成默认描述
	return generateDefaultDescription(method, path)
}

// isNumeric 判断字符串是否为数字
func isNumeric(s string) bool {
	if s == "" {
		return false
	}
	for _, char := range s {
		if char < '0' || char > '9' {
			return false
		}
	}
	return true
}

// generateDefaultDescription 生成默认操作描述
func generateDefaultDescription(method, path string) string {
	// 根据HTTP方法生成描述前缀
	methodDesc := map[string]string{
		"POST":   "创建",
		"PUT":    "修改",
		"DELETE": "删除",
		"PATCH":  "更新",
	}

	prefix := methodDesc[method]
	if prefix == "" {
		prefix = "操作"
	}

	// 从路径中提取资源名称
	pathParts := strings.Split(strings.Trim(path, "/"), "/")
	if len(pathParts) >= 2 {
		resource := pathParts[len(pathParts)-1]
		// 移除复数形式
		if strings.HasSuffix(resource, "s") {
			resource = resource[:len(resource)-1]
		}
		// 简单的资源名称映射
		resourceMap := map[string]string{
			"user":         "用户",
			"role":         "角色",
			"menu":         "菜单",
			"dept":         "部门",
			"post":         "岗位",
			"loginInfo":    "登录日志",
			"operationLog": "操作日志",
		}
		if desc, ok := resourceMap[resource]; ok {
			return prefix + desc
		}
		return prefix + resource
	}

	return prefix + "操作"
}
