package service

import (
	"devops-api/api/system/dao"
	"devops-api/api/system/model"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type IPostService interface {
	CreatePost(c *gin.Context, post model.Post)
	GetPostInfo(c *gin.Context, id uint)
	GetPostList(c *gin.Context, pageInfo result.PageInfo)
	UpdatePost(c *gin.Context, post model.Post)
	DeletePost(c *gin.Context, id uint)
	DeletePosts(c *gin.Context, ids []uint)
	UpdatePostStatus(c *gin.Context, dto model.UpdateUserPostStatusDto)
	GetPostSelectList(c *gin.Context)
}

type PostServiceImpl struct{}

var postService = PostServiceImpl{}

func PostService() IPostService {
	return &postService
}

// CreatePost 创建岗位
func (p PostServiceImpl) CreatePost(c *gin.Context, post model.Post) {
	// 验证必填字段
	if post.PostCode == "" || post.PostName == "" {
		result.FailWithMessage("岗位编码和岗位名称不能为空", c)
		return
	}

	success := dao.CreatePost(post)
	if !success {
		result.FailWithMessage("创建岗位失败，岗位编码可能已存在", c)
		return
	}

	result.OkWithMessage("创建岗位成功", c)
}

// GetPostInfo 根据id查询岗位信息
func (p PostServiceImpl) GetPostInfo(c *gin.Context, id uint) {
	result.OkWithData(dao.GetPostInfo(id), c)
}

// GetPostList 分页获取岗位列表
func (p PostServiceImpl) GetPostList(c *gin.Context, pageInfo result.PageInfo) {
	// 设置默认值
	if pageInfo.Page <= 0 {
		pageInfo.Page = 1
	}
	if pageInfo.Limit <= 0 {
		pageInfo.Limit = 10
	}

	list, total, err := dao.GetPostList(pageInfo)
	if err != nil {
		zap.L().Error("获取岗位列表失败", zap.Error(err))
		result.FailWithMessage("获取岗位列表失败", c)
		return
	}

	result.OkWithList(list, total, c)
}

// UpdatePost 修改岗位
func (p PostServiceImpl) UpdatePost(c *gin.Context, post model.Post) {
	// 验证必填字段
	if post.ID == 0 || post.PostCode == "" || post.PostName == "" {
		result.FailWithMessage("岗位ID、岗位编码和岗位名称不能为空", c)
		return
	}

	success := dao.UpdatePost(post)
	if !success {
		result.FailWithMessage("修改岗位失败，岗位编码可能已存在", c)
		return
	}

	result.OkWithMessage("修改岗位成功", c)
}

// DeletePost 删除岗位
func (p PostServiceImpl) DeletePost(c *gin.Context, id uint) {
	success := dao.DeletePost(id)
	if !success {
		result.FailWithMessage("删除岗位失败", c)
		return
	}

	result.OkWithMessage("删除岗位成功", c)
}

// DeletePosts 批量删除岗位
func (p PostServiceImpl) DeletePosts(c *gin.Context, ids []uint) {
	if len(ids) == 0 {
		result.FailWithMessage("请选择要删除的岗位", c)
		return
	}

	success := dao.DeletePosts(ids)
	if !success {
		result.FailWithMessage("批量删除岗位失败", c)
		return
	}

	result.OkWithMessage("批量删除岗位成功", c)
}

// UpdatePostStatus 修改岗位状态
func (p PostServiceImpl) UpdatePostStatus(c *gin.Context, dto model.UpdateUserPostStatusDto) {
	if dto.PostStatus != 1 && dto.PostStatus != 2 {
		result.FailWithMessage("状态值无效，只能为1（正常）或2（停用）", c)
		return
	}

	success := dao.UpdatePostStatus(uint(dto.Id), dto.PostStatus)
	if !success {
		result.FailWithMessage("修改岗位状态失败", c)
		return
	}

	result.OkWithMessage("修改岗位状态成功", c)
}

// GetPostSelectList 获取岗位下拉列表
func (p PostServiceImpl) GetPostSelectList(c *gin.Context) {
	list, err := dao.GetPostSelectList()
	if err != nil {
		zap.L().Error("获取岗位下拉列表失败", zap.Error(err))
		result.FailWithMessage("获取岗位下拉列表失败", c)
		return
	}

	result.OkWithData(list, c)
}
