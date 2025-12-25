package main

import (
	"devops-api/common/util"
	_ "embed"
	"fmt"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
)

//go:embed templates/useragent.html
var useragentTemplate string

func main() {
	// 设置 Gin 为发布模式（生产环境）
	gin.SetMode(gin.ReleaseMode)

	// 创建 Gin 引擎
	router := gin.Default()

	// 解析并设置 HTML 模板（从 embed 中加载）
	tmpl, err := template.New("useragent.html").Parse(useragentTemplate)
	if err != nil {
		fmt.Printf("解析模板失败: %v\n", err)
		return
	}
	router.SetHTMLTemplate(tmpl)

	// 主页路由 - JSON 格式
	router.GET("/", func(c *gin.Context) {
		// 获取操作系统和浏览器信息
		os := util.GetOS(c)
		browser := util.GetBrowser(c)
		userAgent := c.Request.Header.Get("User-Agent")
		ip := util.GetClientIP(c)
		address := util.GetRealAddressByIP(ip)

		// 返回 JSON 数据
		c.JSON(http.StatusOK, gin.H{
			"code": 0,
			"data": gin.H{
				"os":        os,
				"browser":   browser,
				"userAgent": userAgent,
				"ip":        ip,
				"address":   address,
			},
			"msg": "成功",
		})
	})

	// HTML 页面路由
	router.GET("/page", func(c *gin.Context) {
		// 获取操作系统和浏览器信息
		os := util.GetOS(c)
		browser := util.GetBrowser(c)
		userAgent := c.Request.Header.Get("User-Agent")
		ip := util.GetClientIP(c)
		address := util.GetRealAddressByIP(ip)

		c.HTML(http.StatusOK, "useragent.html", gin.H{
			"os":        os,
			"browser":   browser,
			"userAgent": userAgent,
			"ip":        ip,
			"address":   address,
		})
	})

	// 启动服务器
	port := ":8888"
	fmt.Println("╔═══════════════════════════════════════════════════════════╗")
	fmt.Println("║          User-Agent 测试服务器启动中...                    ║")
	fmt.Println("╚═══════════════════════════════════════════════════════════╝")
	fmt.Println()
	fmt.Printf("📡 服务器地址: http://localhost%s\n", port)
	fmt.Printf("📄 JSON 接口: http://localhost%s\n", port)
	fmt.Printf("🌐 HTML 页面: http://localhost%s/page\n", port)
	fmt.Println()
	fmt.Println("按 Ctrl+C 停止服务器")

	if err := router.Run(port); err != nil {
		fmt.Printf("服务器启动失败: %v\n", err)
	}
}
