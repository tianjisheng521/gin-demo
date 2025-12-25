package controller

import (
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// Captcha 获取图形验证码
// @Summary 获取图形验证码
// @Description 返回验证码图片的 base64 以及对应的 idKey
// @Tags 公共接口
// @Produce json
// @Success 200 {object} map[string]interface{} "idKey 与 base64 图片"
// @Router /api/v1/captcha [get]
func Captcha(c *gin.Context) {
	id, base64Image := service.CaptMake()
	result.OkWithData(map[string]interface{}{"idKey": id, "image": base64Image}, c)
}
