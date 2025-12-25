package flag

import (
	"flag"
	"fmt"
	"os"
)

// Option 定义命令行参数结构体
type Option struct {
	ConfigFile string // 配置文件路径
	Migrate    bool   // 是否迁移数据库
	Version    bool   // 是否显示版本信息
}

var Opt = &Option{}

// Init 初始化命令行参数
func Init() {
	// 定义命令行参数
	flag.StringVar(&Opt.ConfigFile, "c", "config.yaml", "指定配置文件路径")
	flag.StringVar(&Opt.ConfigFile, "config", "config.yaml", "指定配置文件路径")

	flag.BoolVar(&Opt.Migrate, "m", false, "是否执行数据库自动迁移")
	flag.BoolVar(&Opt.Migrate, "migrate", false, "是否执行数据库自动迁移")

	flag.BoolVar(&Opt.Version, "v", false, "显示版本信息")
	flag.BoolVar(&Opt.Version, "version", false, "显示版本信息")

	// 自定义帮助信息
	flag.Usage = usage

	// 解析命令行参数
	flag.Parse()

	// 处理版本信息
	if Opt.Version {
		showVersion()
		os.Exit(0)
	}

	// 验证配置文件是否存在
	if err := validateConfigFile(); err != nil {
		fmt.Printf("配置文件验证失败: %v\n", err)
		fmt.Println()
		flag.Usage()
		os.Exit(1)
	}
}

// usage 自定义帮助信息
func usage() {
	fmt.Fprintf(os.Stderr, `
╔═══════════════════════════════════════════════════════════╗
║              Gin Devops Server - 命令行工具                   ║
╚═══════════════════════════════════════════════════════════╝

用法: %s [选项]

选项:
`, os.Args[0])
	flag.PrintDefaults()
	fmt.Fprintf(os.Stderr, `
示例:
  # 使用默认配置启动
  %s

  # 指定配置文件
  %s -c /path/to/config.yaml
  %s --config=/path/to/config.yaml

  # 启动并执行数据库迁移
  %s -m
  %s --migrate

  # 组合使用
  %s -c config.yaml -m

  # 显示版本信息
  %s -v
  %s --version

`, os.Args[0], os.Args[0], os.Args[0], os.Args[0], os.Args[0], os.Args[0], os.Args[0], os.Args[0])
}

// showVersion 显示版本信息
func showVersion() {
	fmt.Printf(`
MengFan Server
Version: 0.0.1
Go Version: %s
Build Time: %s
Git Commit: %s

`, "go1.25.1", "2025-11-08", "unknown")
}

// validateConfigFile 验证配置文件是否存在
func validateConfigFile() error {
	if Opt.ConfigFile == "" {
		return fmt.Errorf("配置文件路径不能为空")
	}

	// 检查文件是否存在
	if _, err := os.Stat(Opt.ConfigFile); os.IsNotExist(err) {
		return fmt.Errorf("配置文件不存在: %s", Opt.ConfigFile)
	}

	return nil
}

// GetConfigFile 获取配置文件路径
func GetConfigFile() string {
	return Opt.ConfigFile
}

// ShouldMigrate 是否需要执行数据库迁移
func ShouldMigrate() bool {
	return Opt.Migrate
}

// PrintStartInfo 打印启动信息
func PrintStartInfo() {
	fmt.Printf(`
╔═══════════════════════════════════════════════════════════╗
║              Gin Devops Server 启动中...                      ║
╚═══════════════════════════════════════════════════════════╝

📁  配置文件: %s
🗄️  数据迁移: %v

`, Opt.ConfigFile, Opt.Migrate)
}
