# go开发第三方库

## 1、生成图片验证码库

```go
package main

import (
	"github.com/gin-gonic/gin"
	"github.com/mojocn/base64Captcha"
	"image/color"
)

var result = base64Captcha.DefaultMemStore

func main() {
	r := gin.Default()

	r.GET("/cap", func(c *gin.Context) {
		id, b64s := CaptMake()
		c.JSON(200, gin.H{
			"id":   id,
			"b64s": b64s,
		})
	})

	r.GET("/verify", func(c *gin.Context) {
		id := c.Query("id")
		VerifyValue := c.Query("VerifyValue")
		c.JSON(200, gin.H{
			"result": VerifyCaptcha(id, VerifyValue),
		})
	})
	r.Run(":8080")

}

// mathConfig 创建并配置一个数学验证码驱动器
// 返回值：
//   - *base64Captcha.DriverMath：配置好的数学验证码驱动器实例
func mathConfig() *base64Captcha.DriverMath {
	// 配置数学验证码的基本参数
	mathType := &base64Captcha.DriverMath{
		Width:           200,                               // 验证码图片宽度
		Height:          50,                                // 验证码图片高度
		NoiseCount:      0,                                 // 噪点数量
		ShowLineOptions: base64Captcha.OptionShowSlimeLine, // 显示线条选项
		BgColor: &color.RGBA{ // 背景颜色设置
			R: 255,
			G: 192,
			B: 203,
			A: 29,
		},
		Fonts: nil, // 字体设置
	}
	return mathType
}


// digitConfig 创建并返回一个数字验证码驱动配置
// 
// 返回值:
//   - *base64Captcha.DriverDigit: 数字验证码驱动配置实例
func digitConfig() *base64Captcha.DriverDigit {
	// 配置数字验证码的基本参数
	digitType := &base64Captcha.DriverDigit{
		Height:   50,    // 验证码图片高度
		Width:    100,   // 验证码图片宽度
		Length:   5,     // 验证码数字长度
		MaxSkew:  0.45,  // 数字扭曲程度
		DotCount: 80,    // 背景噪点数量
	}
	return digitType
}



// stringConfig 配置并返回一个字符串类型的验证码驱动器
// 返回值：
// *base64Captcha.DriverString: 配置好的字符串验证码驱动器实例
func stringConfig() *base64Captcha.DriverString {
	// 创建字符串类型验证码配置
	stringType := &base64Captcha.DriverString{
		Height:          100,                    // 验证码图片高度
		Width:           50,                     // 验证码图片宽度
		NoiseCount:      0,                      // 噪点数量
		ShowLineOptions: base64Captcha.OptionShowHollowLine | base64Captcha.OptionShowSlimeLine, // 干扰线选项
		Length:          5,                      // 验证码字符长度
		Source:          "123456789qwertyuiopasdfghjklzxcvb", // 字符源
		BgColor: &color.RGBA{                    // 背景颜色配置
			R: 40,
			G: 30,
			B: 89,
			A: 29,
		},
		Fonts: nil,                              // 字体配置
	}
	return stringType
}



// chineseConfig 返回一个配置好的中文验证码驱动器
// 该函数用于创建并配置一个用于生成中文字符验证码的驱动器实例
// 返回值:
//   - *base64Captcha.DriverChinese: 配置好的中文验证码驱动器指针
func chineseConfig() *base64Captcha.DriverChinese {
	// 配置中文验证码的各项参数
	chineseType := &base64Captcha.DriverChinese{
		Height:          50,           // 验证码图片高度
		Width:           100,          // 验证码图片宽度
		NoiseCount:      0,            // 噪点数量
		ShowLineOptions: base64Captcha.OptionShowSlimeLine, // 显示线条选项
		Length:          2,            // 验证码字符长度
		Source:          "设想,你在,处理,消费者,的音,频输,出音,频可,能无,论什,么都,没有,任何,输出,或者,它可,能是,单声道,立体声,或是,环绕立,体声的,不想要,的值", // 中文字符源
		BgColor: &color.RGBA{          // 背景颜色配置
			R: 40,
			G: 30,
			B: 89,
			A: 29,
		},
		Fonts: nil,                    // 字体配置
	}
	return chineseType
}



// autoConfig 创建并返回一个音频验证码驱动配置
// 该函数用于生成中文语音验证码的配置参数
//
// 返回值:
//   - *base64Captcha.DriverAudio: 配置好的音频验证码驱动实例
func autoConfig() *base64Captcha.DriverAudio {
	// 创建中文语音验证码配置
	chineseType := &base64Captcha.DriverAudio{
		Length:   4,   // 设置验证码长度为4位
		Language: "zh", // 设置语言为中文
	}
	return chineseType
}



// CaptMake 生成一个验证码并返回其ID和base64编码的图片数据
// 返回值:
//
//	id: 验证码的唯一标识符
//	b64s: 验证码图片的base64编码字符串
func CaptMake() (id, b64s string) {
	// 使用mathConfig()配置和result结果存储创建新的验证码实例
	c := base64Captcha.NewCaptcha(mathConfig(), result)
	// 生成验证码，获取ID和base64编码的图片数据
	id, b64s, _, _ = c.Generate()
	return id, b64s
}

// VerifyCaptcha 验证验证码的有效性
//
// 参数:
//
//	id - 验证码的唯一标识符
//	VerifyValue - 用户输入的验证码值
//
// 返回值:
//
//	bool - 验证结果，true表示验证通过，false表示验证失败
func VerifyCaptcha(id, VerifyValue string) bool {
	return result.Verify(id, VerifyValue, true)
}

```



## 2、redis连接使用

```go
package main

import (
	"context"
	"fmt"
	"github.com/redis/go-redis/v9"
)

func main() {

	ctx := context.Background()
	client := redis.NewClient(&redis.Options{
		Addr:     "192.168.10.241:6380",
		Password: "qljl1rH.", // no password set
		DB:       0,          // use default DB
		Protocol: 2,
	})

	// 使用 Ping() 方法测试是否成功连接到 Redis 服务器
	pong, err := client.Ping(ctx).Result()
	if err != nil {
		fmt.Println("Failed to connect to Redis:", err)
		return
	}
	fmt.Println("Connected to Redis:", pong)

	// 设置键值对
	err = client.Set(ctx, "test", "jiushi", 0).Err()
	if err != nil {
		return
	}

	// 获取值
	val, err := client.Get(ctx, "test").Result()
	if err != nil {
		return
	}

	fmt.Println("test:", val)

}
```

