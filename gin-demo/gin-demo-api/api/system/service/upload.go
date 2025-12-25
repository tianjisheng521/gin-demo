package service

import (
	"fmt"
	"io"
	"mime/multipart"
	"os"
	"path/filepath"
	"strings"
	"time"

	"devops-api/api/system/model"
	"devops-api/common/config"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type IUploadService interface {
	UploadImage(c *gin.Context, file *multipart.FileHeader)
	GetUploadedImages(c *gin.Context)
}

type UploadServiceImpl struct{}

var uploadService = UploadServiceImpl{}

func UploadService() IUploadService {
	return &uploadService
}

// UploadImage 上传图片
func (u UploadServiceImpl) UploadImage(c *gin.Context, file *multipart.FileHeader) {
	// 获取配置
	cfg := config.GetGlobalConfig()
	if cfg == nil {
		result.FailWithMessage("配置未初始化", c)
		return
	}

	uploadCfg := cfg.Upload

	// 1. 验证文件大小
	if file.Size > uploadCfg.MaxSize {
		result.FailWithMessage(fmt.Sprintf("文件大小超过限制，最大允许 %d MB", uploadCfg.MaxSize/(1024*1024)), c)
		return
	}

	// 2. 验证文件扩展名
	ext := strings.ToLower(strings.TrimPrefix(filepath.Ext(file.Filename), "."))
	if !isAllowedExt(ext, uploadCfg.AllowExts) {
		result.FailWithMessage(fmt.Sprintf("不支持的文件类型，允许的类型：%s", strings.Join(uploadCfg.AllowExts, ", ")), c)
		return
	}

	// 3. 创建存储目录（按日期分类）
	now := time.Now()
	dateDir := now.Format("2006/01/02")
	uploadDir := filepath.Join(uploadCfg.Path, dateDir)

	// 确保目录存在
	if err := os.MkdirAll(uploadDir, 0755); err != nil {
		zap.L().Error("创建上传目录失败", zap.Error(err), zap.String("dir", uploadDir))
		result.FailWithMessage("创建上传目录失败", c)
		return
	}

	// 4. 使用原始文件名，但需要清理不安全字符
	originalFilename := file.Filename
	// 清理文件名：移除路径分隔符和其他不安全字符
	filename := sanitizeFilename(originalFilename)
	filePath := filepath.Join(uploadDir, filename)

	// 检查文件是否已存在
	if _, err := os.Stat(filePath); err == nil {
		result.FailWithMessage(fmt.Sprintf("文件 %s 已存在，请使用其他文件名", filename), c)
		return
	}

	// 5. 保存文件
	src, err := file.Open()
	if err != nil {
		zap.L().Error("打开上传文件失败", zap.Error(err))
		result.FailWithMessage("打开上传文件失败", c)
		return
	}
	defer src.Close()

	dst, err := os.Create(filePath)
	if err != nil {
		zap.L().Error("创建目标文件失败", zap.Error(err), zap.String("path", filePath))
		result.FailWithMessage("保存文件失败", c)
		return
	}
	defer dst.Close()

	// 复制文件内容
	if _, err := io.Copy(dst, src); err != nil {
		zap.L().Error("保存文件内容失败", zap.Error(err))
		result.FailWithMessage("保存文件失败", c)
		return
	}

	// 6. 构建访问URL
	relativePath := filepath.Join(dateDir, filename)
	// 将路径中的反斜杠替换为正斜杠，确保URL正确
	relativePath = strings.ReplaceAll(relativePath, "\\", "/")
	url := fmt.Sprintf("%s/%s", strings.TrimSuffix(uploadCfg.UrlPrefix, "/"), relativePath)

	// 7. 返回响应
	response := model.UploadResponse{
		Url:      url,
		Path:     relativePath,
		Filename: filename,
		Size:     file.Size,
		Ext:      ext,
	}

	result.OkWithData(response, c)
}

// GetUploadedImages 获取已上传的图片列表
func (u UploadServiceImpl) GetUploadedImages(c *gin.Context) {
	// 获取配置
	cfg := config.GetGlobalConfig()
	if cfg == nil {
		result.FailWithMessage("配置未初始化", c)
		return
	}

	uploadCfg := cfg.Upload
	uploadDir := uploadCfg.Path

	// 获取查询参数
	limit := 20 // 默认返回20张图片
	if limitStr := c.Query("limit"); limitStr != "" {
		if parsedLimit, err := fmt.Sscanf(limitStr, "%d", &limit); err == nil && parsedLimit == 1 {
			if limit <= 0 || limit > 100 {
				limit = 20 // 超出范围，使用默认值
			}
		} else {
			limit = 20 // 无效值，使用默认值
		}
	}

	var imageUrls []string

	// 遍历上传目录，收集所有图片文件
	err := filepath.Walk(uploadDir, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return nil // 忽略错误，继续遍历
		}

		// 只处理文件，跳过目录
		if info.IsDir() {
			return nil
		}

		// 检查文件扩展名
		ext := strings.ToLower(strings.TrimPrefix(filepath.Ext(info.Name()), "."))
		if !isAllowedExt(ext, uploadCfg.AllowExts) {
			return nil // 不是允许的图片格式，跳过
		}

		// 获取相对路径
		relPath, err := filepath.Rel(uploadDir, path)
		if err != nil {
			return nil // 忽略错误
		}

		// 将路径中的反斜杠替换为正斜杠，确保URL正确
		relPath = strings.ReplaceAll(relPath, "\\", "/")

		// 构建访问URL
		url := fmt.Sprintf("%s/%s", strings.TrimSuffix(uploadCfg.UrlPrefix, "/"), relPath)
		imageUrls = append(imageUrls, url)

		return nil
	})

	if err != nil {
		zap.L().Error("遍历上传目录失败", zap.Error(err))
		result.FailWithMessage("获取图片列表失败", c)
		return
	}

	// 按时间倒序排序（最新的在前），并限制数量
	// 由于文件名包含时间戳，我们可以通过文件名排序
	if len(imageUrls) > limit {
		// 简单截取最后limit个（因为Walk是深度优先，最新的文件可能在后面）
		// 为了更好的效果，我们可以反转数组
		reversed := make([]string, 0, limit)
		for i := len(imageUrls) - 1; i >= 0 && len(reversed) < limit; i-- {
			reversed = append(reversed, imageUrls[i])
		}
		imageUrls = reversed
	} else {
		// 反转数组，最新的在前
		for i, j := 0, len(imageUrls)-1; i < j; i, j = i+1, j-1 {
			imageUrls[i], imageUrls[j] = imageUrls[j], imageUrls[i]
		}
	}

	result.OkWithData(map[string]interface{}{
		"images": imageUrls,
		"count":  len(imageUrls),
	}, c)
}

// isAllowedExt 检查文件扩展名是否允许
func isAllowedExt(ext string, allowExts []string) bool {
	if len(allowExts) == 0 {
		return true // 如果没有配置允许的扩展名，则允许所有
	}

	for _, allowedExt := range allowExts {
		if strings.ToLower(allowedExt) == ext {
			return true
		}
	}
	return false
}

// sanitizeFilename 清理文件名，移除不安全字符
func sanitizeFilename(filename string) string {
	// 移除路径分隔符和其他不安全字符
	filename = strings.ReplaceAll(filename, "\\", "_")
	filename = strings.ReplaceAll(filename, "/", "_")
	filename = strings.ReplaceAll(filename, "..", "_")
	filename = strings.ReplaceAll(filename, ":", "_")
	filename = strings.ReplaceAll(filename, "*", "_")
	filename = strings.ReplaceAll(filename, "?", "_")
	filename = strings.ReplaceAll(filename, "\"", "_")
	filename = strings.ReplaceAll(filename, "<", "_")
	filename = strings.ReplaceAll(filename, ">", "_")
	filename = strings.ReplaceAll(filename, "|", "_")
	// 移除前后空格
	filename = strings.TrimSpace(filename)
	// 如果文件名为空，使用默认名称
	if filename == "" {
		filename = "upload"
	}
	return filename
}
