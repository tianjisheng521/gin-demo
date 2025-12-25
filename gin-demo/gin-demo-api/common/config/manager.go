package config

import (
	"fmt"
	"sync"

	"github.com/fsnotify/fsnotify"
	"github.com/spf13/viper"
)

// ManagerConfig 配置管理器
type ManagerConfig struct {
	config        *Config
	viperInstance *viper.Viper
	configLock    *sync.RWMutex
	configFile    string
}

// NewManagerConfig 创建配置管理器（依赖注入方式）
func NewManagerConfig(filepath string) (*ManagerConfig, error) {
	cm := &ManagerConfig{
		viperInstance: viper.New(),
		configLock:    &sync.RWMutex{},
		configFile:    filepath,
	}

	// 设置配置文件
	cm.viperInstance.SetConfigFile(filepath)
	cm.viperInstance.SetConfigType("yaml")

	// 读取配置文件
	if err := cm.viperInstance.ReadInConfig(); err != nil {
		if _, ok := err.(viper.ConfigFileNotFoundError); ok {
			return nil, fmt.Errorf("配置文件未找到: %v", err)
		}
		return nil, fmt.Errorf("读取配置文件失败: %v", err)
	}

	// 反序列化配置
	c := &Config{}
	if err := cm.viperInstance.Unmarshal(c); err != nil {
		return nil, fmt.Errorf("反序列化失败: %v", err)
	}

	cm.config = c
	fmt.Printf("配置文件加载成功: %s\n", filepath)

	return cm, nil
}

// GetConfig 获取配置（线程安全）
func (cm *ManagerConfig) GetConfig() *Config {
	cm.configLock.RLock()
	defer cm.configLock.RUnlock()
	return cm.config
}

// UpdateConfig 更新配置到文件（线程安全，改进版）
func (cm *ManagerConfig) UpdateConfig(newConfig *Config) error {
	cm.configLock.Lock()
	defer cm.configLock.Unlock()

	// 使用现有的 viper 实例
	cm.viperInstance.Set("system", newConfig.System)
	cm.viperInstance.Set("mysql", newConfig.Mysql)
	cm.viperInstance.Set("logger", newConfig.Logger)
	cm.viperInstance.Set("redis", newConfig.Redis)
	cm.viperInstance.Set("jwt", newConfig.Jwt)

	// 写入配置文件
	if err := cm.viperInstance.WriteConfig(); err != nil {
		return fmt.Errorf("写入配置文件失败: %v", err)
	}

	// 更新内存中的配置
	cm.config = newConfig
	fmt.Println("配置文件更新成功")

	return nil
}

// watchConfig 监听配置文件变化（热更新）
func (cm *ManagerConfig) watchConfig() {
	cm.viperInstance.WatchConfig()
	cm.viperInstance.OnConfigChange(func(in fsnotify.Event) {
		fmt.Println("配置文件修改了...")

		cm.configLock.Lock()
		defer cm.configLock.Unlock()

		// 重新读取配置
		c := &Config{}
		if err := cm.viperInstance.Unmarshal(c); err != nil {
			fmt.Printf("重新加载配置失败: %v\n", err)
		} else {
			cm.config = c
			fmt.Println("配置已热更新")
		}
	})
}

// Reload 手动重新加载配置
func (cm *ManagerConfig) Reload() error {
	cm.configLock.Lock()
	defer cm.configLock.Unlock()

	// 重新读取配置文件
	if err := cm.viperInstance.ReadInConfig(); err != nil {
		return fmt.Errorf("重新读取配置文件失败: %v", err)
	}

	// 重新反序列化
	c := &Config{}
	if err := cm.viperInstance.Unmarshal(c); err != nil {
		return fmt.Errorf("重新反序列化失败: %v", err)
	}

	cm.config = c
	fmt.Println("配置已重新加载")

	return nil
}

// 全局配置管理器实例
var globalConfigManager *ManagerConfig

// InitGlobalConfig 初始化全局配置管理器
func InitGlobalConfig(filepath string) error {
	var err error
	globalConfigManager, err = NewManagerConfig(filepath)
	return err
}

// GetGlobalConfig 获取全局配置（线程安全）
func GetGlobalConfig() *Config {
	if globalConfigManager == nil {
		return nil
	}
	return globalConfigManager.GetConfig()
}

// GetGlobalManagerConfig 获取全局配置管理器实例
func GetGlobalManagerConfig() *ManagerConfig {
	return globalConfigManager
}
