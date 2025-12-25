package util

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/mssola/useragent"
)

// GetOS 获取客户端操作系统
func GetOS(c *gin.Context) string {
	userAgent := c.Request.Header.Get("User-Agent")
	if userAgent == "" {
		return "未知"
	}

	ua := useragent.New(userAgent)
	os := ua.OS()
	if os == "" {
		return "未知"
	}

	// 优化 Windows 版本识别
	os = enhanceOSDetection(os, userAgent)
	return os
}

// enhanceOSDetection 增强操作系统检测，特别是 Windows 版本
func enhanceOSDetection(os, userAgent string) string {
	userAgentLower := strings.ToLower(userAgent)

	// Windows 版本检测
	// 注意：Windows 11 的 User-Agent 仍然显示为 "Windows NT 10.0"
	// 这是因为微软为了兼容性，Windows 11 在 User-Agent 中仍然标识为 Windows 10
	// 这是浏览器的标准行为，无法通过 User-Agent 准确区分 Windows 10 和 Windows 11

	if strings.Contains(userAgentLower, "windows nt 10.0") {
		// 由于无法准确区分，返回 "Windows 10/11" 表示可能是两者之一
		// 或者可以根据实际需求返回更详细的版本信息
		return "Windows 10/11"
	}

	// 其他 Windows 版本
	if strings.Contains(userAgentLower, "windows nt 6.3") {
		return "Windows 8.1"
	}
	if strings.Contains(userAgentLower, "windows nt 6.2") {
		return "Windows 8"
	}
	if strings.Contains(userAgentLower, "windows nt 6.1") {
		return "Windows 7"
	}

	return os
}

// GetBrowser 获取客户端浏览器
func GetBrowser(c *gin.Context) string {
	userAgent := c.Request.Header.Get("User-Agent")
	if userAgent == "" {
		return "未知"
	}

	ua := useragent.New(userAgent)
	browser, _ := ua.Browser()
	if browser == "" {
		return "未知"
	}
	return browser
}

// GetUserAgentInfo 获取客户端User-Agent信息（操作系统和浏览器）
func GetUserAgentInfo(c *gin.Context) (os string, browser string) {
	os = GetOS(c)
	browser = GetBrowser(c)
	return os, browser
}
