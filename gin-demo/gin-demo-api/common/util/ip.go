package util

import (
	"encoding/json"
	"io"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/text/encoding/simplifiedchinese"
	"golang.org/x/text/transform"
)

// GetRealAddressByIP 根据IP获取地址信息
func GetRealAddressByIP(ip string) string {
	toByteIp := ipToByte(ip)
	if toByteIp == nil {
		return "未知地址"
	}

	if isLocalIp(toByteIp) {
		return "服务器登录"
	}
	if isLANIp(toByteIp) {
		return "局域网"
	}
	return getLocation(ip)
}

// ipToByte 将IP字符串转换为 net.IP（支持IPv4和IPv6）
func ipToByte(ipstr string) net.IP {
	// 先尝试使用标准库解析（支持IPv4和IPv6）
	ip := net.ParseIP(ipstr)
	if ip != nil {
		return ip
	}

	// 兼容旧的手动解析方式（仅IPv4）
	ips := strings.Split(ipstr, ".")
	if len(ips) != 4 {
		return nil
	}

	ipBytes := make([]byte, 4)
	for i, s := range ips {
		u, err := strconv.ParseUint(strings.TrimSpace(s), 10, 8)
		if err != nil {
			return nil
		}
		ipBytes[i] = byte(u)
	}

	return net.IP(ipBytes)
}

// isLocalIp 判断IP是否为本地IP
func isLocalIp(IP net.IP) bool {
	if IP.IsLoopback() || IP.IsLinkLocalMulticast() || IP.IsLinkLocalUnicast() {
		return true
	}
	return false
}

// isLANIp 判断IP是否为局域网IP
func isLANIp(IP net.IP) bool {
	if ip4 := IP.To4(); ip4 != nil {
		switch true {
		case ip4[0] == 10:
			return true
		case ip4[0] == 172 && ip4[1] >= 16 && ip4[1] <= 31:
			return true
		case ip4[0] == 192 && ip4[1] == 168:
			return true
		default:
			return false
		}
	}
	return false
}

// locationResponse 地理位置API响应结构
type locationResponse struct {
	Code int    `json:"code"`
	Addr string `json:"addr"`
}

// getLocation 通过第三方API获取IP地理位置
func getLocation(ip string) string {
	url := "https://whois.pconline.com.cn/ipJson.jsp?json=true&ip=" + ip

	// 创建HTTP客户端，设置超时
	client := &http.Client{
		Timeout: 5 * time.Second,
	}

	resp, err := client.Get(url)
	if err != nil {
		return "未知地址"
	}
	defer resp.Body.Close()

	// 读取响应体
	bytes, err := io.ReadAll(resp.Body)
	if err != nil {
		return "未知地址"
	}

	// 将GBK编码转换为UTF-8
	src := string(bytes)
	tmp, _, err := transform.String(simplifiedchinese.GBK.NewDecoder(), src)
	if err != nil {
		return "未知地址"
	}

	// 解析JSON
	var jsonData locationResponse
	if err := json.Unmarshal([]byte(tmp), &jsonData); err != nil {
		return "未知地址"
	}

	if jsonData.Code == 0 {
		addr := jsonData.Addr
		return addr
	} else {
		return "未知地址"
	}
}

// GetClientIP 获取客户端IP地址（适配 Gin）
func GetClientIP(c *gin.Context) string {
	forwarded := c.GetHeader("X-Forwarded-For")
	if forwarded != "" {
		ips := strings.Split(forwarded, ",")
		if len(ips) > 0 {
			return strings.TrimSpace(ips[0])
		}
	}

	ip := c.GetHeader("X-Real-IP")
	if ip != "" {
		return ip
	}

	ip, _, err := net.SplitHostPort(c.Request.RemoteAddr)
	if err != nil {
		return c.Request.RemoteAddr
	}
	return ip
}

// GetLocalIP 获取本机IP地址
func GetLocalIP() (ip string, err error) {
	addrs, err := net.InterfaceAddrs()
	if err != nil {
		return
	}
	for _, addr := range addrs {
		ipAddr, ok := addr.(*net.IPNet)
		if !ok {
			continue
		}
		if ipAddr.IP.IsLoopback() {
			continue
		}
		if !ipAddr.IP.IsGlobalUnicast() {
			continue
		}
		return ipAddr.IP.String(), nil
	}
	return
}
