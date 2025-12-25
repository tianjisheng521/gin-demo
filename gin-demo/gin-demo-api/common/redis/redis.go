package redis

import (
	"context"
	"fmt"

	"devops-api/common/config"

	"github.com/redis/go-redis/v9"
)

var globalClient *redis.Client

// 使用传入的配置初始化 Redis
func Init(cfg *config.Config) (*redis.Client, error) {
	ctx := context.Background()
	address := cfg.Redis.Addr()

	client := redis.NewClient(&redis.Options{
		Addr:     address,
		Password: cfg.Redis.Password,
		DB:       cfg.Redis.DB,
		Protocol: 2,
	})

	pong, err := client.Ping(ctx).Result()
	if err != nil {
		return nil, fmt.Errorf("redis ping failed: %w", err)
	}

	fmt.Println("Connected to Redis:", pong)
	globalClient = client
	return client, nil
}

func GetRedisClient() *redis.Client {
	return globalClient
}

// 关闭 Redis 连接（依赖注入方式）
func Close(client *redis.Client) error {
	if client != nil {
		return client.Close()
	}
	return nil
}
