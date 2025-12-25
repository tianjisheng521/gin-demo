package result

import (
	"net/http"

	"devops-api/common/util"

	"github.com/gin-gonic/gin"
)

const (
	Success = 0
	Error   = 7
)

// Response 定义了API响应的数据结构。
// 它包含三个字段：Code, Data 和 Msg，
// 分别用于表示响应状态码、响应数据和响应消息。
type Response struct {
	// Code 是响应的状态码，用于表示请求的处理结果。
	// 例如：200表示成功，404表示未找到资源等。
	Code int `json:"code"`

	// Data 是响应的主体内容，类型为any意味着它可以承载任何类型的数据。
	// 这种设计提供了灵活性，但也要求使用者根据实际情境理解数据结构。
	Data any `json:"data"`

	// Msg 是对响应结果的简短描述，用于提供额外的信息。
	// 例如：成功时可能包含操作完成的消息，失败时可能包含错误详情。
	Msg string `json:"msg"`
}

// PageInfo 分页参数
type PageInfo struct {
	Page    int    `form:"page" json:"page"`       // 页码
	Limit   int    `form:"limit" json:"limit"`     // 每页数量
	Key     string `form:"key" json:"key"`          // 搜索关键字
	Sort    string `form:"sort" json:"sort"`        // 排序字段
	Status  int    `form:"status" json:"status"`    // 状态：1-启用，2-禁用
	GroupID uint   `form:"group_id" json:"group_id"` // 分组ID（用于主机管理）
	Vendor  int    `form:"vendor" json:"vendor"`    // 供应商（用于主机管理）
}

// ListResponse 是一个泛型结构体，表示分页响应。
// 它包含关于项目总数的摘要信息以及当前页的项目列表。
// 类型参数 T 表示列表中项目的类型，可以是任何类型。
type ListResponse[T any] struct {
	// Count 表示项目的总数。
	Count int64 `json:"count"`
	// List 表示当前页的项目列表，具体类型为 T。
	List T `json:"list"`
}

func Result(code int, data any, msg string, c *gin.Context) {
	// 使用gin框架的JSON方法，将响应数据以JSON格式返回给客户端。
	// 响应包括三个部分：code（响应码）、data（响应数据）、msg（消息）。
	// 这里使用http.StatusOK作为HTTP状态码，表示请求已经成功处理。
	c.JSON(http.StatusOK, Response{
		Code: code,
		Data: data,
		Msg:  msg,
	})
}

// Ok 是一个用于返回成功响应的辅助函数。
// 主要用于简化成功响应的构建过程，通过调用 Result 函数来统一响应格式。
// 参数:
//
//	data - 任意类型的data，作为成功响应的一部分，用于传递额外信息或数据。
//	msg - 成功消息的字符串，用于告知客户端成功操作的详细信息。
//	c - gin.Context的指针，用于处理HTTP请求和响应。
func Ok(data any, msg string, c *gin.Context) {
	Result(Success, data, msg, c)
}

// OkWithData 向客户端返回成功状态和相关数据。
// 该函数主要用于简化成功响应的构建过程，通过封装通用的成功响应结构，
// 允许在处理请求时更方便快捷地返回成功状态和数据给客户端。
//
// 参数:
// - data: 任意类型的data，代表请求成功时返回的数据。
// - c: 指向gin.Context的指针，用于处理HTTP请求和响应的上下文。
func OkWithData(data any, c *gin.Context) {
	Result(Success, data, "成功", c)
}

// OkWithList 返回一个包含列表和计数的HTTP 200响应
// 该函数主要用于API响应，将数据封装成统一的格式返回给客户端
// 参数:
// - list: 任意类型的列表数据，代表查询结果
// - count: int64类型，代表列表数据的总数量
// - c: *gin.Context类型，用于处理HTTP请求和响应的上下文
func OkWithList(list any, count int64, c *gin.Context) {
	OkWithData(ListResponse[any]{
		List:  list,
		Count: count,
	}, c)
}

// OkWithMessage 是一个用于返回成功消息的辅助函数。
// 主要用于通过 gin 框架的上下文对象返回给客户端一个自定义的成功消息。
// 该函数不返回任何值。
func OkWithMessage(msg string, c *gin.Context) {
	// 调用 Result 函数发送一个成功的响应，包含自定义的成功消息。
	// Success: 表示成功状态的常量。
	// map[string]any{}: 空的数据负载，因为仅需发送消息，不需要额外的数据。
	// msg: 自定义的成功消息，用于告知客户端具体的成功信息。
	// c: *gin.Context 类型的参数，代表当前的上下文对象，用于与客户端进行交互。
	Result(Success, map[string]any{}, msg, c)
}

// OkWith 返回一个成功的HTTP响应。
// 该函数使用gin框架的Context对象，通常在处理HTTP请求时调用。
// 主要用于当操作成功但无需返回任何数据时，向客户端指示操作成功。
func OkWith(c *gin.Context) {
	// 调用Result函数生成一个成功的响应，包含一个空的数据显示成功，但没有具体数据。
	Result(Success, map[string]any{}, "成功", c)
}

// Fail 是一个用于简化错误响应处理的函数。
// 它接受一个任意类型的 data 对象、一个字符串 msg 以及一个 gin.Context 对象作为参数。
// 该函数通过调用 Result 函数来统一处理错误响应的返回。
// 参数:
//   - data: 任意类型的对象，通常用于传递错误相关的数据。
//   - msg: 字符串类型，描述错误信息。
//   - c: 指向 gin.Context 的指针，用于处理 HTTP 请求和响应。
func Fail(data any, msg string, c *gin.Context) {
	Result(Error, data, msg, c)
}

// FailWithMessage 是一个用于处理失败情况的辅助函数，它通过调用 Result 函数返回一个错误响应。
// 主要用于API接口中，当出现错误或异常时向客户端返回统一格式的错误信息。
// 参数:
//
//	msg - 错误信息，告知客户端具体的错误情况。
//	c - *gin.Context，当前请求的上下文，用于处理HTTP请求和响应。
func FailWithMessage(msg string, c *gin.Context) {
	Result(Error, map[string]any{}, msg, c)
}

// FailWithError 是一个用于处理错误的函数。
// 它接受一个错误对象 err，一个任意类型的对象 obj，以及一个指向 gin.Context 的指针 c。
// 该函数的主要作用是根据提供的错误和对象生成一个有效的错误消息，并在请求中返回错误信息。
func FailWithError(err error, obj any, c *gin.Context) {
	// 使用 utils.GetVaildMsg 函数根据 err 和 obj 获取一个有效的错误消息。
	msg := util.GetVaildMsg(err, obj)
	// 调用 FailWithMessage 函数将错误消息返回到客户端。
	FailWithMessage(msg, c)
}

// FailWithCode 根据错误代码返回错误信息。
// 该函数通过错误代码从错误映射中查找对应的错误消息，并将其作为响应返回给客户端。
// 如果错误代码在映射中不存在，则返回一个通用的未知错误消息。
// 参数:
//
//	code - 错误代码，用于从错误映射中查找对应的错误消息。
//	c - 指向gin.Context的指针，用于处理HTTP请求和响应。
func FailWithCode(code ErrorCode, c *gin.Context) {
	// 尝试从错误映射中获取与错误代码对应的错误消息。
	msg, ok := ErrorMap[code]
	if ok {
		// 如果找到了对应的错误消息，则构建一个包含错误代码和错误消息的响应返回给客户端。
		Result(int(code), map[string]any{}, msg, c)
		return
	}
	// 如果错误代码在映射中不存在，则构建一个包含通用错误代码和未知错误消息的响应返回给客户端。
	Result(Error, map[string]any{}, "未知错误", c)
}
