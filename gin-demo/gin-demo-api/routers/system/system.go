package system

import (
	"devops-api/api/system/controller"

	"github.com/gin-gonic/gin"
)

// 注册系统模块的所有路由，避免循环依赖
func RegisterSystemRouters(router *gin.RouterGroup) {
	// 用户管理路由
	RegisterUserRoutes(router)
	// 登录日志管理路由
	RegisterLoginInfoRoutes(router)
	// 岗位管理路由
	RegisterPostRoutes(router)
	// 角色管理路由
	RegisterRoleRoutes(router)
	// 部门管理路由
	RegisterDeptRoutes(router)
	// 菜单管理路由
	RegisterMenuRoutes(router)
	// 文件上传路由
	RegisterUploadRoutes(router)
	// 操作日志管理路由
	RegisterOperationLogRoutes(router)
}

// 注册用户管理路由
func RegisterUserRoutes(router *gin.RouterGroup) {
	user := router.Group("/users") // /api/v1/users
	{
		user.GET("", controller.GetUserList)                  // GET /api/v1/users - 分页获取用户列表
		user.POST("", controller.CreateUser)                  // POST /api/v1/users - 创建用户
		user.PUT("", controller.UpdateUser)                   // PUT /api/v1/users - 修改用户
		user.GET("/info", controller.GetUserInfo)             // GET /api/v1/users/info - 查询用户详情
		user.DELETE("/:id", controller.DeleteUser)            // DELETE /api/v1/users/:id - 删除用户
		user.DELETE("/batch", controller.DeleteUsers)         // DELETE /api/v1/users/batch - 批量删除用户
		user.PUT("/:id/status", controller.UpdateUserStatus)  // PUT /api/v1/users/:id/status - 修改用户状态
		user.PUT("/reset-password", controller.ResetPassword) // PUT /api/v1/users/reset-password - 重置密码
		user.PUT("/:id/profile", controller.UpdateProfile)    // PUT /api/v1/users/:id/profile - 修改个人信息
		user.PUT("/:id/password", controller.UpdatePassword)  // PUT /api/v1/users/:id/password - 修改个人密码
	}
}

// 注册登录日志管理路由
func RegisterLoginInfoRoutes(router *gin.RouterGroup) {
	loginInfo := router.Group("/loginInfo") // /api/v1/loginInfo
	{
		loginInfo.GET("", controller.GetLoginInfoList)              // GET /api/v1/loginInfo - 分页获取登录日志列表
		loginInfo.DELETE("/:id", controller.DeleteLoginInfoById)    // DELETE /api/v1/loginInfo/:id - 根据id删除
		loginInfo.DELETE("/batch", controller.DeleteLoginInfoByIds) // DELETE /api/v1/loginInfo/batch - 批量删除
		loginInfo.DELETE("/clear", controller.ClearLoginInfo)       // DELETE /api/v1/loginInfo/clear - 清空登录日志
	}
}

// 注册岗位管理路由
func RegisterPostRoutes(router *gin.RouterGroup) {
	post := router.Group("/posts") // /api/v1/posts
	{
		post.GET("", controller.GetPostList)              // GET /api/v1/posts - 分页获取岗位列表
		post.POST("", controller.CreatePost)              // POST /api/v1/posts - 创建岗位
		post.PUT("", controller.UpdatePost)               // PUT /api/v1/posts - 修改岗位
		post.GET("/info", controller.GetPostInfo)         // GET /api/v1/posts/info - 查询岗位详情
		post.DELETE("/:id", controller.DeletePost)        // DELETE /api/v1/posts/:id - 删除岗位
		post.DELETE("/batch", controller.DeletePosts)     // DELETE /api/v1/posts/batch - 批量删除岗位
		post.PUT("/status", controller.UpdatePostStatus)  // PUT /api/v1/posts/status - 修改岗位状态
		post.GET("/select", controller.GetPostSelectList) // GET /api/v1/posts/select - 获取岗位下拉列表
	}
}

// 注册角色管理路由
func RegisterRoleRoutes(router *gin.RouterGroup) {
	role := router.Group("/roles") // /api/v1/roles
	{
		role.GET("", controller.GetRoleList)                  // GET /api/v1/roles - 分页获取角色列表
		role.POST("", controller.CreateRole)                  // POST /api/v1/roles - 创建角色
		role.PUT("", controller.UpdateRole)                   // PUT /api/v1/roles - 修改角色
		role.GET("/info", controller.GetRoleInfo)             // GET /api/v1/roles/info - 查询角色详情
		role.DELETE("/:id", controller.DeleteRole)            // DELETE /api/v1/roles/:id - 删除角色
		role.DELETE("/batch", controller.DeleteRoles)         // DELETE /api/v1/roles/batch - 批量删除角色
		role.PUT("/status", controller.UpdateRoleStatus)      // PUT /api/v1/roles/status - 修改角色状态
		role.GET("/menus", controller.GetRoleMenuIds)         // GET /api/v1/roles/menus - 查询角色菜单id列表
		role.POST("/permission", controller.AssignPermission) // POST /api/v1/roles/permission - 分配权限
	}
}

// 注册部门管理路由
func RegisterDeptRoutes(router *gin.RouterGroup) {
	dept := router.Group("/depts") // /api/v1/depts
	{
		dept.GET("", controller.GetDeptList)              // GET /api/v1/depts - 查询部门列表（树形结构）
		dept.POST("", controller.CreateDept)              // POST /api/v1/depts - 创建部门
		dept.PUT("", controller.UpdateDept)               // PUT /api/v1/depts - 修改部门
		dept.GET("/info", controller.GetDeptInfo)         // GET /api/v1/depts/info - 查询部门详情
		dept.DELETE("/:id", controller.DeleteDept)        // DELETE /api/v1/depts/:id - 删除部门
		dept.GET("/select", controller.GetDeptSelectList) // GET /api/v1/depts/select - 获取部门下拉列表
		dept.GET("/users", controller.GetUsersByDeptId)   // GET /api/v1/depts/users - 获取某部门下的所有用户
	}
}

// 注册菜单管理路由
func RegisterMenuRoutes(router *gin.RouterGroup) {
	menu := router.Group("/menus") // /api/v1/menus
	{
		menu.GET("", controller.GetMenuList)          // GET /api/v1/menus - 分页获取菜单列表
		menu.POST("", controller.CreateMenu)          // POST /api/v1/menus - 创建菜单
		menu.PUT("", controller.UpdateMenu)           // PUT /api/v1/menus - 修改菜单
		menu.GET("/info", controller.GetMenuInfo)     // GET /api/v1/menus/info - 查询菜单详情
		menu.DELETE("/:id", controller.DeleteMenu)    // DELETE /api/v1/menus/:id - 删除菜单
		menu.DELETE("/batch", controller.DeleteMenus) // DELETE /api/v1/menus/batch - 批量删除菜单
	}
}

// 注册文件上传路由
func RegisterUploadRoutes(router *gin.RouterGroup) {
	upload := router.Group("/upload") // /api/v1/upload
	{
		upload.POST("/image", controller.UploadImage)       // POST /api/v1/upload/image - 上传图片
		upload.GET("/images", controller.GetUploadedImages) // GET /api/v1/upload/images - 获取已上传的图片列表
	}
}

// 注册操作日志管理路由
func RegisterOperationLogRoutes(router *gin.RouterGroup) {
	operationLog := router.Group("/operationLogs") // /api/v1/operationLogs
	{
		operationLog.GET("", controller.GetOperationLogList)              // GET /api/v1/operationLogs - 分页获取操作日志列表
		operationLog.DELETE("/:id", controller.DeleteOperationLogById)  // DELETE /api/v1/operationLogs/:id - 根据id删除
		operationLog.DELETE("/batch", controller.DeleteOperationLogByIds) // DELETE /api/v1/operationLogs/batch - 批量删除
		operationLog.DELETE("/clear", controller.ClearOperationLog)     // DELETE /api/v1/operationLogs/clear - 清空操作日志
	}
}
