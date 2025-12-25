package util

import (
	"devops-api/api/system/model"
	"devops-api/common/config"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

// GenerateToken 生成 JWT Token
func GenerateToken(user model.JwtUser, cfg *config.Config) (string, error) {
	claims := jwt.MapClaims{
		"id":       user.ID,
		"username": user.Username,
		"nickname": user.Nickname,
		"icon":     user.Icon,
		"email":    user.Email,
		"phone":    user.Phone,
		"note":     user.Note,
		"iss":      cfg.Jwt.Issuer,
		"exp":      time.Now().Add(time.Hour * time.Duration(cfg.Jwt.Expires)).Unix(),
		"iat":      time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(cfg.Jwt.Secret))
}

// ParseToken 解析 JWT Token
func ParseToken(tokenString string, cfg *config.Config) (jwt.MapClaims, error) {
	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		return []byte(cfg.Jwt.Secret), nil
	})

	if err != nil {
		return nil, err
	}

	if claims, ok := token.Claims.(jwt.MapClaims); ok && token.Valid {
		return claims, nil
	}

	return nil, jwt.ErrSignatureInvalid
}
