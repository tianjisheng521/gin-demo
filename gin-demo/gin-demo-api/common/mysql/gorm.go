package mysql

import (
	"time"

	"devops-api/common/config"

	"go.uber.org/zap"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

var Db *gorm.DB

// 使用传入的配置初始化数据库
func Init(cfg *config.Config) (*gorm.DB, error) {
	// 判断是否配置了 MySQL
	if cfg.Mysql.Host == "" {
		zap.L().Warn("未配置MySQL地址，取消gorm连接")
		return nil, nil
	}

	// 构建 MySQL DSN
	dsn := cfg.Mysql.Dsn()

	// 根据配置设置日志级别
	var mysqlLogger logger.Interface
	if cfg.Mysql.LogLevel == "debug" {
		mysqlLogger = logger.Default.LogMode(logger.Info)
	} else {
		mysqlLogger = logger.Default.LogMode(logger.Error)
	}

	// 连接数据库
	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{
		Logger: mysqlLogger,
	})
	if err != nil {
		zap.L().Error("mysql连接失败",
			zap.String("host", cfg.Mysql.Host),
			zap.Int("port", cfg.Mysql.Port),
			zap.String("mysql", cfg.Mysql.DB),
			zap.Error(err))
		return nil, err
	}

	// 获取底层 sql.DB
	sqlDB, err := db.DB()
	if err != nil {
		zap.L().Error("获取数据库实例失败", zap.Error(err))
		return nil, err
	}

	// 测试连接
	if err := sqlDB.Ping(); err != nil {
		zap.L().Error("数据库ping失败", zap.Error(err))
		sqlDB.Close()
		return nil, err
	}

	// 配置连接池
	sqlDB.SetMaxIdleConns(10)
	sqlDB.SetMaxOpenConns(100)
	sqlDB.SetConnMaxLifetime(time.Hour * 4)

	zap.L().Info("mysql连接成功",
		zap.String("host", cfg.Mysql.Host),
		zap.String("mysql", cfg.Mysql.DB))

	// 全局Db实例
	Db = db
	return db, nil
}

// 关闭数据库连接（依赖注入方式）
func Close(db *gorm.DB) error {
	if db != nil {
		sqlDB, err := db.DB()
		if err != nil {
			return err
		}
		return sqlDB.Close()
	}
	return nil
}
