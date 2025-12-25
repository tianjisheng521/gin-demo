package main

import (
	"fmt"
	"devops-api/common/util"
)

func main() {
	password := "123456"
	hashedPassword := util.HashPwd(password)
	fmt.Printf("原始密码: %s\n", password)
	fmt.Printf("加密后的密码: %s\n", hashedPassword)
	fmt.Println("\n可以直接复制上面的哈希值更新数据库中的密码")
}

