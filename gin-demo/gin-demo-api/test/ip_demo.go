package main

import (
	"devops-api/common/util"
	"fmt"
	"net/http/httptest"

	"github.com/gin-gonic/gin"
)

func main() {
	fmt.Println("╔═══════════════════════════════════════════════════════════╗")
	fmt.Println("║              IP 工具类功能测试                            ║")
	fmt.Println("╚═══════════════════════════════════════════════════════════╝")
	fmt.Println()

	// 测试1：测试地址获取
	fmt.Println("【测试1】IP 地址获取")
	testAddress()
	fmt.Println()

	// 测试2：测试从请求头获取IP
	fmt.Println("【测试2】从请求头获取客户端IP")
	testGetClientIP()
	fmt.Println()

	// 测试3：测试本机IP获取
	fmt.Println("【测试3】获取本机IP")
	testGetLocalIP()
	fmt.Println()

	fmt.Println("╔═══════════════════════════════════════════════════════════╗")
	fmt.Println("║                   测试完成                                ║")
	fmt.Println("╚═══════════════════════════════════════════════════════════╝")
}

// testAddress 测试地址获取
func testAddress() {
	testCases := []struct {
		ip   string
		desc string
	}{
		{"127.0.0.1", "服务器登录"},
		{"192.168.1.1", "局域网"},
		{"10.0.0.1", "局域网"},
		{"172.16.0.1", "局域网"},
		{"172.17.0.1", "局域网"},
		{"172.31.0.1", "局域网"},
		{"8.8.8.8", "公网IP（会查询地理位置）"},
		{"114.114.114.114", "公网IP（会查询地理位置）"},
		{"223.5.5.5", "公网IP（会查询地理位置）"},
		{"invalid-ip", "无效IP测试"},
	}

	for _, tc := range testCases {
		address := util.GetRealAddressByIP(tc.ip)
		fmt.Printf("  IP: %-15s 地址: %s\n", tc.ip, address)
		if tc.desc != "" {
			fmt.Printf("    说明: %s\n", tc.desc)
		}
	}
}

// testGetClientIP 测试从请求头获取客户端IP
func testGetClientIP() {
	gin.SetMode(gin.TestMode)

	testCases := []struct {
		name   string
		header map[string]string
		expect string
	}{
		{
			name:   "X-Forwarded-For 优先级最高",
			header: map[string]string{"X-Forwarded-For": "203.0.113.1, 198.51.100.1"},
			expect: "203.0.113.1",
		},
		{
			name:   "X-Real-IP 次优先级",
			header: map[string]string{"X-Real-IP": "192.168.1.100"},
			expect: "192.168.1.100",
		},
		{
			name:   "RemoteAddr 兜底",
			header: map[string]string{},
			expect: "127.0.0.1", // 测试环境默认
		},
		{
			name:   "X-Forwarded-For 优先于 X-Real-IP",
			header: map[string]string{"X-Forwarded-For": "10.0.0.1", "X-Real-IP": "192.168.1.1"},
			expect: "10.0.0.1",
		},
	}

	for _, tc := range testCases {
		// 创建测试请求
		req := httptest.NewRequest("GET", "/test", nil)
		for k, v := range tc.header {
			req.Header.Set(k, v)
		}
		if tc.expect == "127.0.0.1" && len(tc.header) == 0 {
			req.RemoteAddr = "127.0.0.1:12345"
		}

		// 创建响应记录器
		w := httptest.NewRecorder()

		// 创建 Gin 上下文
		c, _ := gin.CreateTestContext(w)
		c.Request = req

		// 测试获取IP
		ip := util.GetClientIP(c)
		address := util.GetRealAddressByIP(ip)

		fmt.Printf("  场景: %s\n", tc.name)
		fmt.Printf("    获取IP: %s\n", ip)
		fmt.Printf("    地址描述: %s\n", address)
		fmt.Println()
	}
}

// testGetLocalIP 测试获取本机IP
func testGetLocalIP() {
	localIP, err := util.GetLocalIP()
	if err != nil {
		fmt.Printf("  ✗ 获取本机IP失败: %v\n", err)
		return
	}

	fmt.Printf("  ✓ 本机IP: %s\n", localIP)

	// 获取本机IP的地址描述
	address := util.GetRealAddressByIP(localIP)
	fmt.Printf("    地址描述: %s\n", address)
}
