package util

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/base64"
	"errors"
	"io"
	"log"

	"golang.org/x/crypto/bcrypt"
)

// HashPwd 对给定的密码进行哈希处理。
// 该函数使用bcrypt算法，以最小的成本参数进行哈希处理。
// 参数:
//
//	pwd: 待哈希处理的原始密码字符串。
//
// 返回值:
//
//	返回哈希处理后的密码字符串。
//
// 注意:
//
//	如果在哈希处理过程中发生错误，将会记录警告日志，并返回空字符串。
func HashPwd(pwd string) string {
	// 使用bcrypt的MinCost成本参数对密码进行哈希处理。
	hash, err := bcrypt.GenerateFromPassword([]byte(pwd), bcrypt.MinCost)
	// 如果发生错误，记录警告日志。
	if err != nil {
		log.Println(err)
	}
	// 返回哈希处理后的密码字符串。
	return string(hash)
}

// CheckPwd 检查密码是否匹配。
// 该函数接受两个参数：hashPwd 和 pwd。
// hashPwd 是存储在数据库中的哈希密码，pwd 是用户输入的原始密码。
// 函数返回一个布尔值，表示密码是否匹配。
func CheckPwd(hashPwd string, pwd string) bool {
	// 将哈希密码转换为字节切片。
	byteHash := []byte(hashPwd)

	// 使用bcrypt库比较哈希密码和用户输入的原始密码。
	// 如果密码不匹配，CompareHashAndPassword将返回错误。
	err := bcrypt.CompareHashAndPassword(byteHash, []byte(pwd))

	// 如果比较密码时发生错误，记录错误信息并返回false。
	if err != nil {
		log.Println(err)
		return false
	}

	// 如果密码匹配，返回true。
	return true
}

// 加密密钥，建议从配置文件读取，这里使用固定密钥（32字节，AES-256）
// 注意：AES-256 需要精确的 32 字节密钥
var encryptionKey = []byte("devops-api-encryption-key-32b!!!")

// init 函数用于验证密钥长度
func init() {
	keyLen := len(encryptionKey)
	if keyLen != 16 && keyLen != 24 && keyLen != 32 {
		log.Fatalf("加密密钥长度无效: %d 字节，AES 需要 16、24 或 32 字节的密钥", keyLen)
	}
}

// EncryptPassword 加密密码
// 使用 AES-256-GCM 模式加密密码
// 参数: plaintext - 原始密码
// 返回: 加密后的Base64编码字符串，错误信息
func EncryptPassword(plaintext string) (string, error) {
	// 创建AES cipher
	block, err := aes.NewCipher(encryptionKey)
	if err != nil {
		return "", err
	}

	// 创建GCM模式
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}

	// 生成随机nonce
	nonce := make([]byte, gcm.NonceSize())
	if _, err = io.ReadFull(rand.Reader, nonce); err != nil {
		return "", err
	}

	// 加密密码
	ciphertext := gcm.Seal(nonce, nonce, []byte(plaintext), nil)

	// 返回Base64编码的密文
	return base64.StdEncoding.EncodeToString(ciphertext), nil
}

// DecryptPassword 解密密码
// 使用 AES-256-GCM 模式解密密码
// 参数: ciphertext - Base64编码的加密密码
// 返回: 解密后的原始密码，错误信息
func DecryptPassword(ciphertext string) (string, error) {
	// Base64解码
	data, err := base64.StdEncoding.DecodeString(ciphertext)
	if err != nil {
		return "", err
	}

	// 创建AES cipher
	block, err := aes.NewCipher(encryptionKey)
	if err != nil {
		return "", err
	}

	// 创建GCM模式
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}

	// 检查密文长度
	nonceSize := gcm.NonceSize()
	if len(data) < nonceSize {
		return "", errors.New("ciphertext too short")
	}

	// 提取nonce和密文
	nonce, ciphertextBytes := data[:nonceSize], data[nonceSize:]

	// 解密
	plaintext, err := gcm.Open(nil, nonce, ciphertextBytes, nil)
	if err != nil {
		return "", err
	}

	return string(plaintext), nil
}
