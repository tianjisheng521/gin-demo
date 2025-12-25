package mysql

import (
	systemmodel "devops-api/api/system/model"

	"go.uber.org/zap"
	"gorm.io/gorm"
)

// 负责执行数据库迁移
func Migrate(db *gorm.DB) error {
	if db == nil {
		zap.L().Warn("数据库连接为空，跳过迁移")
		return nil
	}

	zap.L().Info("开始执行数据库迁移...")

	// 定义需要迁移的所有模型
	models := []interface{}{
		&systemmodel.User{},
		&systemmodel.UserRole{},
		&systemmodel.LoginInfo{},
		&systemmodel.Post{},
		&systemmodel.Role{},
		&systemmodel.RoleMenu{},
		&systemmodel.Menu{},
		&systemmodel.Dept{},
		&systemmodel.OperationLog{},
	}

	// 记录要迁移的表名
	tableNames := []string{
		"user",
		"user_role",
		"login_info",
		"post",
		"role",
		"role_menu",
		"menu",
		"dept",
		"operation_log",
	}

	// 执行迁移
	err := db.AutoMigrate(models...)
	if err != nil {
		zap.L().Error("数据库表结构生成失败", zap.Error(err))
		return err
	}

	// 验证表是否创建成功
	for _, tableName := range tableNames {
		if db.Migrator().HasTable(tableName) {
			zap.L().Info("表迁移成功", zap.String("table", tableName))
		} else {
			zap.L().Warn("表可能未创建", zap.String("table", tableName))
		}
	}

	zap.L().Info("数据库表结构生成完成", zap.Int("tables", len(models)))
	return nil
}
