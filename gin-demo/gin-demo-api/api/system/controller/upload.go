package controller

import (
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// UploadImage 上传图片
// @Summary 上传图片
// @Description 上传图片文件，支持jpg、jpeg、png、gif、bmp、webp、svg、ico等格式
// @Tags 文件上传
// @Accept multipart/form-data
// @Produce json
// @Param file formData file true "图片文件"
// @Success 200 {object} map[string]interface{} "统一响应，包含文件URL等信息"
// @Router /api/v1/upload/image [post]
func UploadImage(c *gin.Context) {
	// 获取上传的文件
	file, err := c.FormFile("file")
	if err != nil {
		result.FailWithMessage("请选择要上传的文件", c)
		return
	}

	// 调用service处理上传
	service.UploadService().UploadImage(c, file)
}

// GetUploadedImages 获取已上传的图片列表
// @Summary 获取已上传的图片列表
// @Description 获取uploads目录下所有已上传的图片URL列表
// @Tags 文件上传
// @Accept json
// @Produce json
// @Param limit query int false "返回数量限制，默认20，最大100"
// @Success 200 {object} map[string]interface{} "统一响应，包含图片URL列表"
// @Router /api/v1/upload/images [get]
func GetUploadedImages(c *gin.Context) {
	// 调用service获取图片列表
	service.UploadService().GetUploadedImages(c)
}

