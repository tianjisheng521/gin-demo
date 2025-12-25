package service

import (
	"image/color"

	"devops-api/common/util"

	"github.com/mojocn/base64Captcha"
)

var store = &util.RedisStore{}

// CaptMake 生成验证码
func CaptMake() (id, b64s string) {
	var driver base64Captcha.Driver
	var driverString base64Captcha.DriverString
	// 配置验证码信息 - 科技感风格
	captchaConfig := base64Captcha.DriverString{
		Height:          60,
		Width:           200,
		NoiseCount:      0,     // 少量噪点增加科技感
		ShowLineOptions: 2 | 4, // 无干扰线，更简洁酷炫
		Length:          4,
		Source:          "1234567890",
		// 科技感配色：深紫蓝色调（赛博朋克风格）
		BgColor: &color.RGBA{
			R: 13, // 深色
			G: 17, // 深色
			B: 30, // 深蓝紫
			A: 255,
		},
		Fonts: []string{"wqy-microhei.ttc"},
	}
	driverString = captchaConfig
	driver = driverString.ConvertFonts()
	captcha := base64Captcha.NewCaptcha(driver, store)
	lid, lb64s, _, _ := captcha.Generate()
	return lid, lb64s
}
