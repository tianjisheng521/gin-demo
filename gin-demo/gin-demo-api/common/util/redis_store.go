package util

import (
	"context"
	"fmt"
	"time"

	mredis "devops-api/common/redis"

	"github.com/redis/go-redis/v9"
	"go.uber.org/zap"
)

var ctx = context.Background()

type RedisStore struct {
	client *redis.Client
}

func (r *RedisStore) ensureClient() *redis.Client {
	if r.client == nil {
		r.client = mredis.GetRedisClient()
	}
	return r.client
}

// Set 实现 base64Captcha.Store 接口，必须返回 error
func (r *RedisStore) Set(id string, value string) error {
	client := r.ensureClient()
	if client == nil {
		return fmt.Errorf("redis client not initialized")
	}
	key := id
	err := client.Set(ctx, key, value, time.Minute*5).Err()
	if err != nil {
		zap.L().Error("Redis Set Error", zap.Error(err))
		return err
	}
	return nil
}

// Get 获取验证码
func (r *RedisStore) Get(id string, clear bool) string {
	client := r.ensureClient()
	if client == nil {
		zap.L().Error("Redis Get Error", zap.Error(fmt.Errorf("redis client not initialized")))
		return ""
	}
	key := id
	val, err := client.Get(ctx, key).Result()
	if err != nil {
		zap.L().Error("Redis Get Error", zap.Error(err))
		return ""
	}

	// 如果 clear 为 true，获取后删除
	if clear {
		if err := client.Del(ctx, key).Err(); err != nil {
			zap.L().Error("Redis Del Error", zap.Error(err))
		}
	}

	return val
}

// Verify 验证码校验
func (r *RedisStore) Verify(id, answer string, clear bool) bool {
	v := r.Get(id, clear)
	return v == answer
}
