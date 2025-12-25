package util

import (
	"github.com/go-playground/validator/v10"
	"reflect"
)

func GetVaildMsg(err error, obj any) string {
	// 将err接口断言为具体类型
	if errs, ok := err.(validator.ValidationErrors); ok {
		// 断言成功
		getObj := reflect.TypeOf(obj)
		// 检查是否为指针类型
		if getObj.Kind() == reflect.Ptr {
			// 是指针类型，获取元素类型
			elemType := getObj.Elem()
			if elemType.Kind() == reflect.Struct {
				// 循环每一个错误信息
		for _, e := range errs {
			// 根据报错字段名，获取结构体具体字段
					if f, exits := elemType.FieldByName(e.Field()); exits {
				msg := f.Tag.Get("msg")
						if msg != "" {
				return msg
			}
		}
	}
			}
		} else if getObj.Kind() == reflect.Struct {
			// 不是指针，但是结构体类型
			for _, e := range errs {
				if f, exits := getObj.FieldByName(e.Field()); exits {
					msg := f.Tag.Get("msg")
					if msg != "" {
						return msg
					}
				}
			}
		}
		// 如果没有找到自定义消息，返回默认验证错误消息
		if len(errs) > 0 {
			return errs[0].Error()
		}
	}
	// 如果不是验证错误，返回原始错误消息
	if err != nil {
	return err.Error()
	}
	return "参数验证失败"
}
