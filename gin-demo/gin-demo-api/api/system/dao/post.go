package dao

import (
	"time"

	"devops-api/api/system/model"
	"devops-api/common/mysql"
	"devops-api/common/result"
)

// CreatePost 新增岗位
func CreatePost(post model.Post) bool {
	// 判断岗位编码是否已存在
	var existPost model.Post
	mysql.Db.Where("post_code = ?", post.PostCode).First(&existPost)
	if existPost.ID > 0 {
		return false
	}

	// 设置创建时间
	post.CreateTime = time.Now()

	// 保存岗位数据
	tx := mysql.Db.Create(&post)
	return tx.RowsAffected > 0
}

// GetPostInfo 根据id查询岗位信息
func GetPostInfo(id uint) (postInfo model.Post) {
	mysql.Db.First(&postInfo, id)
	return postInfo
}

// GetPostList 分页获取岗位列表
func GetPostList(pageInfo result.PageInfo) (list []model.Post, total int64, err error) {
	// 计算偏移量
	offset := (pageInfo.Page - 1) * pageInfo.Limit
	if offset < 0 {
		offset = 0
	}

	// 构建查询
	query := mysql.Db.Model(&model.Post{})

	// 如果有关键字，进行模糊搜索
	if pageInfo.Key != "" {
		query = query.Where("post_code LIKE ? OR post_name LIKE ?",
			"%"+pageInfo.Key+"%", "%"+pageInfo.Key+"%")
	}

	// 获取总数
	err = query.Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	// 排序（默认按创建时间倒序）
	orderBy := "create_time DESC"
	if pageInfo.Sort != "" {
		orderBy = pageInfo.Sort
	}

	// 分页查询
	err = query.Order(orderBy).Limit(pageInfo.Limit).Offset(offset).Find(&list).Error
	return list, total, err
}

// UpdatePost 修改岗位
func UpdatePost(post model.Post) bool {
	// 查询岗位是否存在
	var existPost model.Post
	if err := mysql.Db.First(&existPost, post.ID).Error; err != nil {
		return false
	}

	// 如果岗位编码改变，检查新编码是否已存在
	if existPost.PostCode != post.PostCode {
		var checkPost model.Post
		mysql.Db.Where("post_code = ?", post.PostCode).First(&checkPost)
		if checkPost.ID > 0 && checkPost.ID != post.ID {
			return false
		}
	}

	// 更新岗位信息
	tx := mysql.Db.Save(&post)
	return tx.RowsAffected > 0
}

// DeletePost 删除岗位
func DeletePost(id uint) bool {
	tx := mysql.Db.Delete(&model.Post{}, id)
	return tx.RowsAffected > 0
}

// DeletePosts 批量删除岗位
func DeletePosts(ids []uint) bool {
	tx := mysql.Db.Where("id IN ?", ids).Delete(&model.Post{})
	return tx.RowsAffected > 0
}

// UpdatePostStatus 修改岗位状态
func UpdatePostStatus(id uint, status int) bool {
	tx := mysql.Db.Model(&model.Post{}).Where("id = ?", id).Update("post_status", status)
	return tx.RowsAffected > 0
}

// GetPostSelectList 获取岗位下拉列表（只返回正常状态的岗位）
func GetPostSelectList() (list []model.UserPostVo, err error) {
	var posts []model.Post
	err = mysql.Db.Where("post_status = ?", 1).Order("create_time DESC").Find(&posts).Error
	if err != nil {
		return nil, err
	}

	// 转换为 UserPostVo
	list = make([]model.UserPostVo, len(posts))
	for i, post := range posts {
		list[i] = model.UserPostVo{
			Id:       int(post.ID),
			PostName: post.PostName,
		}
	}
	return list, nil
}
