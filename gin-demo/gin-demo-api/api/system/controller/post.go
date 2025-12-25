package controller

import (
	"strconv"

	"devops-api/api/system/model"
	"devops-api/api/system/service"
	"devops-api/common/result"

	"github.com/gin-gonic/gin"
)

// CreatePost 创建岗位
// @Summary 创建岗位
// @Description 新增岗位信息
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param data body model.Post true "岗位信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/posts [post]
func CreatePost(c *gin.Context) {
	var post model.Post
	_ = c.BindJSON(&post)
	service.PostService().CreatePost(c, post)
}

// GetPostInfo 查询岗位详情
// @Summary 查询岗位详情
// @Description 通过岗位 ID 查询岗位详情
// @Tags 岗位管理
// @Produce json
// @Param id query int true "岗位ID"
// @Success 200 {object} map[string]interface{} "统一响应，含岗位信息"
// @Router /api/v1/posts/info [get]
func GetPostInfo(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Query("id"), 10, 32)
	service.PostService().GetPostInfo(c, uint(id))
}

// GetPostList 分页获取岗位列表
// @Summary 分页获取岗位列表
// @Description 分页查询岗位，支持关键字搜索
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param page query int false "页码" default(1)
// @Param limit query int false "每页数量" default(10)
// @Param key query string false "搜索关键字（岗位编码、岗位名称）"
// @Param sort query string false "排序字段" default(create_time DESC)
// @Success 200 {object} map[string]interface{} "统一响应，包含列表和总数"
// @Router /api/v1/posts [get]
func GetPostList(c *gin.Context) {
	var pageInfo result.PageInfo
	_ = c.ShouldBindQuery(&pageInfo)
	service.PostService().GetPostList(c, pageInfo)
}

// UpdatePost 修改岗位
// @Summary 修改岗位
// @Description 修改岗位信息
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param data body model.Post true "岗位信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/posts [put]
func UpdatePost(c *gin.Context) {
	var post model.Post
	_ = c.BindJSON(&post)
	service.PostService().UpdatePost(c, post)
}

// DeletePost 删除岗位
// @Summary 删除岗位
// @Description 根据ID删除岗位
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param id path int true "岗位ID"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/posts/{id} [delete]
func DeletePost(c *gin.Context) {
	id, _ := strconv.ParseUint(c.Param("id"), 10, 32)
	service.PostService().DeletePost(c, uint(id))
}

// DeletePosts 批量删除岗位
// @Summary 批量删除岗位
// @Description 根据ID列表批量删除岗位
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param data body model.DelUserPostDto true "ID列表"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/posts/batch [delete]
func DeletePosts(c *gin.Context) {
	var dto model.DelUserPostDto
	_ = c.BindJSON(&dto)
	service.PostService().DeletePosts(c, dto.Ids)
}

// UpdatePostStatus 修改岗位状态
// @Summary 修改岗位状态
// @Description 启用或停用岗位
// @Tags 岗位管理
// @Accept json
// @Produce json
// @Param data body model.UpdateUserPostStatusDto true "状态信息"
// @Success 200 {object} map[string]interface{} "统一响应"
// @Router /api/v1/posts/status [put]
func UpdatePostStatus(c *gin.Context) {
	var dto model.UpdateUserPostStatusDto
	_ = c.BindJSON(&dto)
	service.PostService().UpdatePostStatus(c, dto)
}

// GetPostSelectList 获取岗位下拉列表
// @Summary 获取岗位下拉列表
// @Description 获取所有正常状态的岗位，用于下拉选择
// @Tags 岗位管理
// @Produce json
// @Success 200 {object} map[string]interface{} "统一响应，包含岗位列表"
// @Router /api/v1/posts/select [get]
func GetPostSelectList(c *gin.Context) {
	service.PostService().GetPostSelectList(c)
}
