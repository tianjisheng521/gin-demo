package model

// UploadResponse 文件上传响应
type UploadResponse struct {
	Url      string `json:"url"`       // 文件访问URL
	Path     string `json:"path"`      // 文件存储路径
	Filename string `json:"filename"`  // 文件名
	Size     int64  `json:"size"`      // 文件大小（字节）
	Ext      string `json:"ext"`       // 文件扩展名
}

