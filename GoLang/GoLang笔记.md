# GoLang笔记

## 1、了解Golang

### 1.1 执行流程分析

![image-20240905145917427](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905145917427.png)

### 1.2 上述两种执行流程的方式区别

* 在编译时，编译器会将程序运行依赖的库文件包含在可执行文件中，所以，可执行文件变大了很多
* 如果我们先编译生成了可执行文件，那么我们可以将该文件拷贝到没有go开发环境的机器上，仍然可以运行
* 如果我们直接go run，那么在另一个机器上执行也需要go环境，否则无法执行

### 1.3 语法注意事项

* 源文件以go为扩展名
* 程序的入口是main()函数
* 严格区分大小写
* 方法由一条条语句构成，每个语句后不需要分号
* go编译器是一行一行进行编译的，不能多条语句卸载一行
* 定义的变量或者import的包没有使用到，代码编译不能通过
* 大括号成对出现，缺一不可

### 1.4 Golang中注释类型

>go支持c语言风格的/**/块注释，也支持c++风格的//行注释

* 行注释 //
* 块注释/**/      注意：块注释中不可以嵌套块注释

### 1.5 代码风格

* 注意缩进
* 成对编程
* 运算符两边加空白
* 注释：推荐行注释
* 一条语句一行
* 一行不超过80字符，行长约定

### 1.6 API

Golang中文网在线标准库文档：https://studygolang.com/pkgdoc

## 2、基本变量与数据类型

### 1、变量

#### 1.1 变量的使用步骤

* 声明
* 赋值
* 使用

```go
package main

import "fmt"

func main() {
	// 1. 声明
	var age int
	// 2. 赋值
	age = 18
	// 3. 使用
	fmt.Println("age: ", age)

	// 声明和赋值可以合成一句
	var age2 int = 19
	fmt.Println("age2: ", age2)

	//var age int = 20
	//fmt.Println(age)

	/*变量重复定义会报错
	# command-line-arguments
	.\main.go:17:6: age redeclared in this block
	        .\main.go:7:6: other declaration of age
	*/

	// 赋值的时候不可以给不匹配的类型
	/*
		# command-line-arguments
		.\main.go:26:16: cannot use 12.58 (untyped float constant) as int value in variable declaration (truncated)
	*/
	var num int = 12.58
	fmt.Println("num: ", num)
}
```

#### 1.2 变量的4种使用形式

#### 1.3 支持一次性声明多个变量(多变量声明)

```go
package main

import "fmt"

// 全局变量: 定义在函数外的变量
var n7 = 100
var n8 = 1.2

// 设计者认为上面的全局变量写法太麻烦，可以一次性声明
var (
	n9  = 2000
	n10 = "sss"
)

func main() {
	// 第一种: 变量的使用方式: 指定变量的类型，并且赋值
	var num int = 18
	fmt.Println(num)
	// 第二种: 指定变量的类型，但是不赋值，使用默认值
	var num2 int
	fmt.Println(num2)
	// 第三种: 如果没有写变量的类型，那么根据=后面的值进行判定变量的类型(自动判断)
	var num3 = "tom"
	fmt.Println(num3)
	// 第四种: 省略var，注意 := 不能写为 =
	sex := "男"
	fmt.Println(sex)

	fmt.Println("---------------------------------------------------------------------------")
	// 声明多个变量
	var n1, n2, n3 int
	fmt.Println(n1)
	fmt.Println(n2)
	fmt.Println(n3)

	var n4, name, n5 = 10, "jack", 3.9
	fmt.Println(n4)
	fmt.Println(name)
	fmt.Println(n5)

	n6, height := 2.1, 100.3
	fmt.Println(n6)
	fmt.Println(height)

	fmt.Println(n7)
	fmt.Println(n8)
	fmt.Println(n9)
	fmt.Println(n10)
}
```

>执行结果如下

```go
(base) PS F:\GoProject\workspace\src\go-start\testproject01\unit2\demo02> go run .\main.go
18
0
tom
男
---------------------------------------------------------------------------
0
0
0
10
jack
3.9
2.1
100.3
100
1.2
2000
sss
```

### 2、数据类型

![image-20240905162009261](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905162009261.png)



>扩展：进制转换

#### 2.1 基本数据类型

##### 1 整数类型

![image-20240905162258594](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905162258594.png)

![image-20240905162307233](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905162307233.png)

![image-20240905163625926](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905163625926.png)

![image-20240905163638267](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905163638267.png)

>Golang的整数类型默认为整数类型

```go
package main

import (
	"fmt"
	"unsafe"
)

func main() {
	// 定义一个整数类型:
	//var num1 int8 = 230
	//fmt.Println(num1)
	//
	//var num2 uint8 = -20
	//fmt.Println(num2)

	var num3 = 28
	fmt.Printf("num3的类型是: %T", num3) // num3的类型是: int
	fmt.Println()
	fmt.Println(unsafe.Sizeof(num3)) // 占用字节数
}
```

![image-20240905164039201](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905164039201.png)

##### 2 浮点类型

![image-20240905164204768](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905164204768.png)

>* 底层存储空间和操作系统无关
>* 浮点类型底层存储: 符号位+指数位+尾数位，所以位数只是存了一个大概，很可能会出现精度损失

```go
package main

import "fmt"

func main() {
	// 定义浮点类型的数据
	var num1 float32 = 3.14
	fmt.Println(num1)
	// 可以表示正浮点数，也可以表示负的浮点数
	var num2 float32 = -3.14
	fmt.Println(num2)
	// 浮点数可以用十进制表示，也可以用科学计数法表示形式，E大写小写都可以
	var num3 float32 = 314e-2
	fmt.Println(num3)
	var num4 float32 = 314e+2
	fmt.Println(num4)
	var num5 float32 = 314e+2
	fmt.Println(num5)
	var num6 float64 = 314e+2
	fmt.Println(num6)

	// 浮点数可能会有精度损失，建议使用float64
	var num7 float32 = 256.00000000009411
	fmt.Println(num7)
	var num8 float64 = 256.00000000009411
	fmt.Println(num8)

	var num9 = 3.17
	fmt.Printf("num9对应的类型: %T", num9)
}
```

![image-20240905165546023](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905165546023.png)

##### 3 字符类型

>Golang中没有专门的字符类型，如果要存储单个字符，一般使用byte来保存
>
>Golang中字符使用UTF-8编码

```go
package main

import "fmt"

func main() {
	// 定义字符类型的数据
	var c1 byte = 'a'
	fmt.Println(c1) // 97
	var c2 byte = '6'
	fmt.Println(c2) // 54
	var c3 byte = '('
	fmt.Println(c3) // 40
	// 字符类型，本质上就是一个整数，也可以直接参与运算，输出字符的时候，会将对应的码值做一个输出
	// 字母、数字、标点等字符，底层是按照ANSII进行存储

	var c4 = "中"
	fmt.Println(c4)
	// 汉字字符，底层对应的是Unicode码值
	// 对应的码值为20013，byte类型溢出
	// 总结: Golang的字符对应的使用的是UTF-8编码(Unicode是字符集，UTF-8是编码方案)

	var c5 byte = 'A'
	fmt.Printf("c5对应的具体字符为: %c", c5)
}
```

![image-20240905171311082](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240905171311082.png)

>转义字符

```go
package main

import "fmt"

func main() {
	// 练习转义字符
	// \n 换行
	fmt.Println("aaa\nbbb")
	// \b 退格
	fmt.Println("aaa\bbbb")
	// \r 光标回到本行的开头，后续输入就会替换原有的字符
	fmt.Println("aaaaa\rbbb")
	// \t 制表符
	fmt.Println("aaaaaaaaaa")
	fmt.Println("aaa\tbb")
	fmt.Println("aa\tbb")

	// \"
	fmt.Println("\"Golang\"")
}
```

##### 4 布尔类型

* 布尔类型也叫bool类型，bool类型数据只允许取值true和false
* 布尔类型占1个字节
* 布尔类型适用于逻辑运算，一般用于程序流程控制

```go
package main

import "fmt"

func main() {
	// 测试布尔类型的数值
	var flag01 bool = true
	fmt.Println(flag01)

	var flag02 bool = false
	fmt.Println(flag02)

	var flag03 bool = 5 < 9
	fmt.Println(flag03)
}
```

##### 5 字符串类型

###### 1. 字符串的使用

```go
package main

import "fmt"

func main() {
	// 1 定义一个字符串
	var s1 string = "您好Golang"
	fmt.Println(s1)

	// 2 字符串是不可变的: 指的是字符串一旦定义好，其中的字符串的值不能改变
	var s2 string = "abc"
	// s2 = "def"
	// s2[0] = 't'
	fmt.Println(s2)

	// 3 字符串的表示形式:
	// (1) 如果字符串中没有特殊字符，字符串的表示形式用双引号
	//var s3 string = "ssadsadadaaa"
	// (2) 如果字符串中没有特殊字符，字符串的表示形式用反引号 ``
	var s4 string = `
package main

import "fmt"

func main() {
	// 测试布尔类型的数值
	var flag01 bool = true
	fmt.Println(flag01)

	var flag02 bool = false
	fmt.Println(flag02)

	var flag03 bool = 5 < 9
	fmt.Println(flag03)
}
	`
	fmt.Println(s4)

	// 4 字符串的拼接效果
	var s5 string = "abcd" + "efgk"
	s5 += "jkliu"
	fmt.Println(s5)

	// 当一个字符串过长的时候，注意: + 保留在上一行的最后
	var s6 string = "abcd" + "efgk" + "efgk" + "abcd" + "efgk" + "efgk" +
		"efgk" + "abcd" + "efgk" + "efgk" + "efgk" + "efgk" + "abcd" + "efgk" +
		"efgk" + "efgk" + "abcd" + "efgk" + "efgk"
	fmt.Println(s6)
}
```

##### 6 基本数据类型默认值

|  数据类型  | 默认值 |
| :--------: | :----: |
|  整数类型  |   0    |
|  浮点类型  |   0    |
|  布尔类型  | false  |
| 字符串类型 |   ""   |

>代码验证

```go
package main

import "fmt"

func main() {
	var a int
	var b float32
	var c float64
	var d bool
	var e string

	fmt.Println(a)
	fmt.Println(b)
	fmt.Println(c)
	fmt.Println(d)
	fmt.Println(e)
}
```

![image-20240906151844986](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240906151844986.png)

##### 7 基本数据类型之间的转换

* Go在不同类型的变量之间赋值时需要显式转换，并且只有显式转换(强制转换)
* 语法

表达式T(v)将值v转换为类型T

T: 就是数据类型

v: 就是需要转换的变量

* 案例

```go
package main

import "fmt"

func main() {
	// 进行类型转换
	var n1 int = 100
	//var n2 float32 = n1 在这里自动转换不好使，必须显式转换
	fmt.Println(n1)
	var n2 float32 = float32(n1)
	fmt.Println(n2)
	// 注意: n1的类型其实还是int类型，只是将n1的值100转为了float32
	fmt.Printf("n1的数据类型为: %T", n1)
	fmt.Println()
	fmt.Printf("n2的数据类型为: %T", n2)
	fmt.Println()

	// 将int64转为int8的时候，编译不会出错，但是数据会溢出
	var n3 int64 = 88888888888
	var n4 int8 = int8(n3)
	fmt.Println(n4) // 56

	var n5 int32 = 12
	var n6 int64 = int64(n5) + 30
	fmt.Println(n5)
	fmt.Println(n6)

	var n7 int64 = 12
	var n8 int8 = int8(n7) + 127 // 编译通过，值可能会溢出
	//var n9 int8 = int8(n7) + 128 // 编译不会通过
	fmt.Println(n8)
	//fmt.Println(n9)
}
```

![image-20240906155334301](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240906155334301.png)

##### 8 基本数据类型转为string

>方式一：fmt.Sprintf("%参数",表达式)

```go
package main

import "fmt"

func main() {
	var n1 int = 19
	var n2 float32 = 3.22
	var n3 bool = false
	var n4 byte = 'a'

	var s1 string = fmt.Sprintf("%d", n1)
	fmt.Printf("s1的数据类型是: %T , s1 = %v \n", s1, s1)

	var s2 string = fmt.Sprintf("%f", n2)
	fmt.Printf("s2的数据类型是: %T , s2 = %v \n", s2, s2)

	var s3 string = fmt.Sprintf("%t", n3)
	fmt.Printf("s3的数据类型是: %T , s3 = %v \n", s3, s3)

	var s4 string = fmt.Sprintf("%c", n4)
	fmt.Printf("s4的数据类型是: %T , s4 = %v \n", s4, s4)
}
```

![image-20240906161345494](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240906161345494.png)

>方式二：使用strconv包的函数

```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	var n1 int = 19
	//var n2 float32 = 3.22
	//var n3 bool = false
	//var n4 byte = 'a'

	var s1 string = strconv.FormatInt(int64(n1), 10) // 参数: 第一个参数必须转为int64类型，第二个参数指定字面值的进制形式为十进制
	fmt.Printf("s1的数据类型是: %T , s1 = %q \n", s1, s1)

	var n2 float64 = 4.29
	var s2 string = strconv.FormatFloat(n2, 'f', 9, 64)
	// 第二个参数: 'f' （-ddd.dddd） 第三个参数: 9 保留小数点后面9位  第四个参数: 表示这个小数是float64类型
	fmt.Printf("s2的数据类型是: %T , s2 = %q \n", s2, s2)

	var n3 bool = true
	var s3 string = strconv.FormatBool(n3)
	fmt.Printf("s3的数据类型是: %T ， s3 = %q \n", s3, s3)
}
```

![image-20240909094142255](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909094142255.png)

##### 9 string转为基本数据类型

>方法: 使用strconv包的函数

```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	// string --> bool
	var s1 string = "true"
	var b bool
	b, _ = strconv.ParseBool(s1)
	fmt.Printf("b的类型是: %T , b = %v \n", b, b)

	// string --> int64
	var s2 string = "19"
	var num1 int64
	num1, _ = strconv.ParseInt(s2, 10, 64)
	fmt.Printf("num1的类型是: %T , num1 = %v \n", num1, num1)

	// string --> float64
	var s3 string = "3.14"
	var f1 float64
	f1, _ = strconv.ParseFloat(s3, 64)
	fmt.Printf("f1的类型是: %T , f1 = %v \n", f1, f1)
}
```

![image-20240909095248635](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909095248635.png)

#### 2.2 复杂数据类型

##### 1 指针

>基本数据类型与内存

```go
package main

import "fmt"

func main() {
	var age int = 18
	// &符号+变量 就可以获取这个变量内存地址
	fmt.Println(&age) // 0xc00000a0f8
}
```

* 内存

![image-20240909101059918](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909101059918.png)

#####  2 指针变量

>& 符号获取内存地址
>
>\* 符号获取内存地址对应的具体值

```go
package main

import "fmt"

func main() {
	var age int = 18
	// &符号+变量 就可以获取这个变量内存地址
	fmt.Println(&age) // 0xc00000a0f8

	// 定义一个指针变量
	// var代表要声明一个变量
	// ptr指针变量的名字
	// ptr对应的类型是: *int 是一个指针类型(可以理解为指向int类型的指针)
	// &age就是一个指针，是ptr变量具体的值
	var ptr *int = &age
	fmt.Println(ptr)
	fmt.Println("ptr本身的地址为: ", &ptr)

	// 想获取ptr这个指针指向的那个数据
	fmt.Printf("ptr指向的具体值为: %v", *ptr)
}
```

![image-20240909102040685](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909102040685.png)

##### 3 指针细节

* 可以通过指针改变指向值

```go
package main

import "fmt"

func main() {
	var num int = 10
	fmt.Println(num)

	var ptr *int = &num
	*ptr = 20
	fmt.Println(num)
}
```

![image-20240909102805733](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909102805733.png)

* 指针变量接收的一定是地址值

```go
package main

import "fmt"

func main() {
	var num int = 10
	fmt.Println(num)

	var ptr *int = num   // 写法错误，少了&
	*ptr = 20
	fmt.Println(num)
}
```



* 指针变量的地址不可以不匹配

```go
package main

import "fmt"

func main() {
	var num int = 10
	fmt.Println(num)

	var ptr *float32 = &num    // 类型不匹配

}

```

*float32指向的是float32类型的数据，&num对应的是int

* 基本数据类型(又叫值类型)，都有对应的指针类型，形式为 *数据类型，比如int的对应指针就是\*int,float32对应的指针类型就是\*float32，依次类推

### 3、标识符的使用

#### 1 什么是标识符

>变量，方法等，只要是起名字的地方，那个地方就是标识符

2 标识符定义规则

>1、三个可以(组成部分): 数字、字母、下划线
>
>2、四个注意: 不可以以数字开头、严格区分大小写、不能包含空格、不可以使用Go中的保留关键字
>
>3、见名知意：增加可读性
>
>4、下划线"_"本身在Go中是一个特殊的标识符，称为空标识符，可以代表任何其他的标识符，但是它对应的值会被忽略，所以仅作为占位使用，不能单独作为标识符使用
>
>5、可以使用如下形式，但是不建议 var int int = 10     这种
>
>6、长度无限制，但是不建议太长

```go
package main

import "fmt"

func main() {
	var 年龄 int = 10
	fmt.Println(年龄)

	// var _ int = 20
	//fmt.Println(_)

	var int int = 30
	fmt.Println(int)
}
```

>7、起名规则
>
>(1)包名：尽量保持package的名字和目录保持一致，尽量采取有意义的包名，简短有意义，不要和标准库冲突
>
>* 为什么之前在定义源文件的时候，一般我们使用package main包
>
>  main包是一个程序的入口包，不定义无法生成可执行文件
>
>(2)变量名、函数名、常量名: 采用驼峰法
>
>(3)如果变量名、函数名、常量名首字母大小写，则可以被其他的包访问，如果首字母小写，则只能在本包中使用
>
>注意：
>
>import导入语句通常放在文件开头包声明语句的下面
>
>导入的包名需要使用双引号包裹起来
>
>包名是从$GOPATH/src后开始计算的，使用/进行路径分割

### 4、关键字和预定义标识符

![image-20240909141720590](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909141720590.png)

## 3、运算符

![image-20240909141842648](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909141842648.png)

### 1、算术运算符

>\+ ,  -, \* , / , % , ++ ,  --

* 算术运算符是对数值类型的变量进行计算的，比如，加减乘除

```go
package main

import "fmt"

func main() {
	// + 加号
	// 1.正数 2.相加操作 3.字符串拼接
	var n1 int = +10
	fmt.Println(n1)
	var n2 int = 3 + 9
	fmt.Println(n2)
	var s1 string = "abc" + "def"
	fmt.Printf(s1)

	// / 除号
	fmt.Println(10 / 3)   // 两个int类型数据运算，结果一定为整数类型
	fmt.Println(10.0 / 3) // 浮点类型参与运算，结果为浮点类型

	// % 取模 等价公式 a%b=a-a/b*b
	fmt.Println(10 % 3)
	fmt.Println(-10 % 3)
	fmt.Println(10 % -3)
	fmt.Println(-10 % -3)

	// ++ 自增操作
	var a int = 10
	a++
	fmt.Println(a)
	a--
	fmt.Println(a)
	// ++ 自增 加1操作 -- 自减 减1操作

}

```

![image-20240909172912301](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909172912301.png)

### 2、赋值运算符

> 赋值运算符：=  +=  -=  *=  /=  %=
>
> 赋值运算符就是将某个运算后的值赋值给指定的变量

```go
package main

import "fmt"

func main() {
	var num1 int = 10
	fmt.Println(num1)
	var num2 int = (10+20)%3 + 3 - 7 // =右侧的值运算清楚后，在赋值给=的左侧
	fmt.Println(num2)

	var num3 int = 10
	num3 += 20 // 等价 num3 = num3 + 20
	fmt.Println(num3)
}
```

![image-20240909173557765](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909173557765.png)

> 练习，交换两个数的值并输出结果

```go
	// 练习，交换两个数的值并输出结果
	var a int = 8
	var b int = 4
	fmt.Printf("a = %v , b = %v \n", a, b)
	// 交换，引入一个中间变量
	var t int
	t = a
	a = b
	b = t
	fmt.Printf("a = %v , b = %v \n", a, b)
```

### 3、关系运算符

> ==   !=  >   <   >=  <=

关系运算符的结果都是bool型，要么true，要么false，关系表达式常用于流程控制中

```go
package main

import "fmt"

func main() {
	fmt.Println(5 == 9)
	fmt.Println(5 != 9)
	fmt.Println(5 > 9)
	fmt.Println(5 < 9)
	fmt.Println(5 >= 9)
	fmt.Println(5 <= 9)
}
```

![image-20240909174524339](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909174524339.png)

### 4、逻辑运算符

> 逻辑运算符  &&（逻辑与|短路与），|| （逻辑或|短路或），！（逻辑非）

```go
package main

import "fmt"

func main() {
	// 与逻辑: &&  两个数值|表达式   只要有一侧是false，结果一定为false
	// 也叫短路与，只要第一个数值|表达式的结果是false，那么后面的表达式就不用运算了，直接结果就是false
	fmt.Println(true && true)
	fmt.Println(true && false)
	fmt.Println(false && true)
	fmt.Println(false && false)

	// 或逻辑: ||  两个数值|表达式   只要有一侧是true，结果一定为true
	// 也叫短路或，只要第一个数值|表达式的结果是true，那么后面的表达式就不用运算了，直接结果就是true
	fmt.Println(true || true)
	fmt.Println(true || false)
	fmt.Println(false || true)
	fmt.Println(false || false)

	// 非逻辑: 取相反的结果
	fmt.Println(!true)
	fmt.Println(!false)
}
```

![image-20240909175127204](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909175127204.png)

### 5、位运算符

### 6、其他运算符

> &  返回变量的存储地址
>
> \*   取指针变量对应的数值

```go
package main

import "fmt"

func main() {
	// 定义一个变量
	var age int = 18
	fmt.Println("age对应的存储空间的地址为: ", &age)

	var ptr *int = &age
	fmt.Println(ptr)
	fmt.Println("ptr指针指向的具体值为: ", *ptr)
}
```

![image-20240909175626674](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909175626674.png)

### 7、运算符优先级别

![image-20240909175649100](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909175649100.png)

> 为了提高优先级，可以加()

### 8、获取用户终端输入

```go
package main

import "fmt"

func main() {
	// 实现功能: 键盘录入学生的年龄，姓名，成绩，是否是VIP
	// 方式1: Scanln
	var age int
	fmt.Println("请输入学生的年龄: ")
	// 传入age的地址的目的，在Scanln函数中，对地址中的值进行改变的时候，实际外面的age被影响了
	fmt.Scanln(&age)
	
	var name string
	fmt.Println("请输入学生的姓名: ")
	fmt.Scanln(&name)
	
	var score float32
	fmt.Println("请输入学生的成绩: ")
	fmt.Scanln(&score)
	
	var isVIP bool
	fmt.Println("请输入学生是否是VIP: ")
	fmt.Scanln(&isVIP)
	
	// 将上述数据在控制台打印输出
	fmt.Printf("学生的年龄为: %v, 姓名为: %v, 成绩为: %v, 是否为VIP: %v \n", age, name, score, isVIP)

	// 方式2: Scanf
	//fmt.Println("请录入学生的年龄，姓名，成绩，是否是VIP")
	//fmt.Scanf("%d %s %f %t", &age, &name, &score, &isVIP)
}
```

![image-20240909181156230](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909181156230.png)

## 4、流程控制

![image-20240909181358716](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909181358716.png)

![image-20240909181449203](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240909181449203.png)

### 1、分支结构

#### 1、if分支

##### 1 单分支

> 1、基本语法
>
> if 条件表达式{
>
> ​	逻辑代码
>
> }
>
> 当条件表达式为true时，就会执行代码
>
> PS：条件表达式左右的()可以不写，也建议不写
>
> PS：if和表达式中间，一定要有空格
>
> PS：即使只有一行代码{}也必须有

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现功能: 如果口罩的库存小于30个，提示库存不足
	//var count int = 20
	// 单分支
	//if count < 30 {
	//	fmt.Println("对不起，口罩库存不足")
	//}

	// if后面表达式，返回的结果一定是true或false
	// 如果返回的结果为true的话，那么{}中的代码就会执行
	// 如果返回的结果为false的话，那么{}中的代码就不会执行
	// if后面一定要有空格，和条件表达式分割开来
	// {}一定不能省略
	// 条件比到达时左右的()是建议省略的
	// 在Golang里，if后面可以并列的加入变量的定义

	if count := 20; count < 30 {
		fmt.Println("对不起，口罩库存不足")
	}
}
```

![image-20240909224741770](./assets/image-20240909224741770.png)

##### 2 双分支

> 1、基本语法
>
> if 条件表达式{
>
> ​	逻辑代码1
>
> } else {
>
> ​	逻辑代码2
>
> }
>
> 当条件表达式成立，即执行逻辑代码1，否则执行逻辑代码2，{}必须有
>
> PS：下面的格式是错误的
>
> if 条件表达式{
>
> ​	逻辑代码1
>
> } 
>
> else {
>
> ​	逻辑代码2
>
> }
>
> PS：空格加上，美观规范

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现功能: 如果口罩的库存小于30个，提示库存不足
	// 定义口罩的数量
	var count int = 20
	if count < 30 {
		fmt.Println("库存不足")
	} else {
		fmt.Println("库存充足")
	}
	
	// 双分支一定会走其中一个分支
}
```

![image-20240909225247030](./assets/image-20240909225247030.png)

##### 3 多分支

> 1、基本语法
>
> if 条件表达式1 {
>
> ​	逻辑代码1
>
> } else if 条件表达式2 {
>
> ​	逻辑代码2
>
> }
>
> ...
>
> else {
>
> ​	逻辑代码n
>
> }

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现功能: 根据给出的学生分数，判断学生的等级
	// >=90     A
	// >=80     B
	// >=70     C
	// >=60     D
	// <60      E

	// 方式1: 单分支
	// 定义一个学生的成绩
	//var socre int = 93
	//if socre >= 90 {
	//	fmt.Println("您的成绩为A级别")
	//}
	//if socre >= 80 && socre < 90 {
	//	fmt.Println("您的成绩为B级别")
	//}
	//if socre >= 70 && socre < 80 {
	//	fmt.Println("您的成绩为C级别")
	//}
	//if socre >= 60 && socre < 70 {
	//	fmt.Println("您的成绩为D级别")
	//}
	//if socre < 60 {
	//	fmt.Println("您的成绩为E级别")
	//}

	// 方式2: 多分支，优点，如果已经走了一个分支，下面的分支就不会再去判断执行了
	var socre int = 99
	if socre >= 90 {
		fmt.Println("您的成绩为A级别")
	} else if socre >= 80 {
		fmt.Println("你的成绩为B级别")
	} else if socre >= 70 {
		fmt.Println("您的成绩为C级别")
	} else if socre >= 60 {
		fmt.Println("您的成绩为D级别")
	} else {
		fmt.Println("您的成绩为E级别")
	}
	// 建议保证else的存在，只有else才会真正起到多选一的效果
}
```

![image-20240909230720750](./assets/image-20240909230720750.png)

#### 2、switch分支

> 1、基本语法
>
> switch 表达式 {
>
> ​	case 值1，值2，...
>
> ​		语句块1
>
> ​	case 值3，值4，...
>
> ​		语句块2
>
> ​	...
>
> ​	default:
>
> ​		语句块
>
> }

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现功能: 根据给出的学生分数，判断学生的等级
	// >=90     A
	// >=80     B
	// >=70     C
	// >=60     D
	// <60      E

	// 给出一个学生分数
	var score int = 98
	// 根据分数判断等级
	// switch后面是一个表达式，这个表达式的结果依次跟case进行比较，满足结果的话就执行冒号后面的代码
	// default分支可以放在任意位置，不一定非要放在最后
	switch score / 10 {
	case 10:
		fmt.Println("您的成绩为A级别")
	case 9:
		fmt.Println("您的成绩为A级别")
	case 8:
		fmt.Println("您的成绩为B级别")
	case 7:
		fmt.Println("您的成绩为C级别")
	case 6:
		fmt.Println("您的成绩为D级别")
	case 5:
		fmt.Println("您的成绩为E级别")
	case 4:
		fmt.Println("您的成绩为E级别")
	case 3:
		fmt.Println("您的成绩为E级别")
	case 2:
		fmt.Println("您的成绩为E级别")
	case 1:
		fmt.Println("您的成绩为E级别")
	case 0:
		fmt.Println("您的成绩为E级别")
	default:
		fmt.Println("您的成绩有误")
	}
}
```

![image-20240909231612519](./assets/image-20240909231612519.png)

> 2、注意事项
>
> * switch后是一个表达式(即：常量值、变量、一个有返回值的函数等都可以)
> * case后面的表达式如果是常量值，则要求不能重复
> * case后的各个值的数据类型必须和switch的表达式数据类型一直
> * case后面可以带多个值，使用逗号间隔，比如case 值1，值2
> * case后面不需要带break
> * default语句不是必须的，位置也是随意的
> * switch后也可不带表达式，当作if分支使用
> * switch后也可以直接声明|定义一个变量，分号结束，不推荐
> * switch穿透，利用fallthrough关键字，如果在case语句块后增加fallthrough，则会继续执行下一个case，也叫switch穿透

### 2、循环结构

#### 1. 语法结构

> for (初始表达式;布尔表达式:迭代因子) {
>
> ​	循环体;
>
> }
>
> for循环语句是支持迭代的一种通用结构，是最有效，最灵活的循环结构。for循环在每一次反复之前要进行初始化，即初始化表达式；随后，对布尔表达式进行判定，若结果为true，则执行循环体，否则，终止循环；最后在每一次反复的时候，进行某种形式的步进，即迭代因子
>
> 1）初始化部分设置循环变量的初始值
>
> 2）条件判断部分为任意布尔表达式
>
> 3）迭代因子控制循环变量的增减

![image-20240910091957234](assets/image-20240910091957234.png)

* 步骤1

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现一个功能: 求和 1+2+3+4+5
	// 定义变量
	var i1 int = 1
	var i2 int = 2
	var i3 int = 3
	var i4 int = 4
	var i5 int = 5

	var sum int = 0
	sum += i1
	sum += i2
	sum += i3
	sum += i4
	sum += i5

	fmt.Println(sum)
}
```

![image-20240910092440498](assets/image-20240910092440498.png)

* 步骤2

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现一个功能: 求和 1+2+3+4+5
	// 定义变量
	var i int = 1

	var sum int = 0
	sum += i
	i++
	sum += i
	i++
	sum += i
	i++
	sum += i
	i++
	sum += i
	i++

	fmt.Println(sum)
}
```

> 缺点：重复代码太多了

* 步骤3

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 实现一个功能: 求和 1+2+3+4+5
	// 定义变量
	var sum int = 0

	// 利用for循环来解决问题
	for i := 1; i <= 5; i++ {
		sum += i
	}

	fmt.Println(sum)

	// for循环的语法表达式
	// for 初始表达式; 布尔表达式; 迭代因子 {
	// 	循环体;
	// }
    // for的初始表达式不能使用var定义变量的形式，要用:=
}
```

#### 2. 细节

> 1、格式灵活

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// for循环的语法表达式
	// for 初始表达式; 布尔表达式; 迭代因子 {
	// 	循环体;
	// }

	for i := 1; i <= 5; i++ {
		fmt.Println("你好Golang")
	}
}
```

![image-20240910093854730](assets/image-20240910093854730.png)

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// for循环的语法表达式
	// for 初始表达式; 布尔表达式; 迭代因子 {
	// 	循环体;
	// }

	i := 1
	for i <= 5 {
		fmt.Println("你好Golang")
		i++
	}
}
```

![image-20240910093954223](assets/image-20240910093954223.png)

> 2、死循环

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// for循环的语法表达式
	// for 初始表达式; 布尔表达式; 迭代因子 {
	// 	循环体;
	// }

	// 死循环
	//for {
	//	fmt.Println("您好Golang")
	//}

	for {
		fmt.Println("您好Golang")
	}
}
```

#### 3、for range

> for range结构是Go语言特有的一种迭代结构，在许多情况下都非常有用，for range可以遍历数组、切片、字符串、map及通道，for range语法上类似与其他语言中的foreach语句，一般形式为
>
> for key,val := range coll {
>
> ​	...
>
> }

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 定义一个字符串
	var str string = "hello golang你好"
	// 方式1: 普通for循环 按照字节进行遍历输出的 (暂时不适用中文)
	for i := 0; i < len(str); i++ {
		fmt.Printf("%c \n", str[i])
	}

	// 方式2: for range
	for i, value := range str {
		fmt.Printf("索引为: %d , 具体的值为: %c \n ", i, value)
	}
	
	// 对str进行遍历，遍历的每个结果的索引值被i接收，每个结果的具体值被value接收
	// 遍历对字符进行遍历的
}
```

![image-20240910095440634](assets/image-20240910095440634.png)

### 3、关键字

#### 1. break

* 感受break在循环中的作用

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 功能: 求1-100的和，当和第一次超过300的时候，停止程序
	var sum int = 0
	for i := 1; i <= 100; i++ {
		sum += i
		fmt.Println(sum)
		if sum >= 300 {
			// 停止正在执行的这个循环
			break
		}
	}
	fmt.Println("----ok")
}
```

![image-20240910100027306](assets/image-20240910100027306.png)

> 总结: 
>
> 1、switch分支中，每个case分支后都用break结束当前分支，可以省略不写
>
> 2、break可以结束正在执行的循环

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 双重循环
	for i := 1; i <= 5; i++ {
		for j := 2; j <= 4; j++ {
			fmt.Printf("i: %v , j: %v \n", i, j)
		}
	}
}
```

![image-20240910100552922](assets/image-20240910100552922.png)

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 双重循环
	for i := 1; i <= 5; i++ {
		for j := 2; j <= 4; j++ {
			fmt.Printf("i: %v , j: %v \n", i, j)
			if i == 2 && j == 2 {
				break
			}
		}
	}
}
```

![image-20240910100639451](assets/image-20240910100639451.png)

> 总结: break的作用结束离他最近的循环，立即终止当前循环，跳出当前循环体，不在执行当前循环体中的剩余代码

* 标签

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 双重循环
	label2:
	for i := 1; i <= 5; i++ {
		for j := 2; j <= 4; j++ {
			fmt.Printf("i: %v , j: %v \n", i, j)
			if i == 2 && j == 2 {
				break label2
			}
		}
	}
}
```

![image-20240910100821594](assets/image-20240910100821594.png)

#### 2.continue

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 功能 输出1-100中被6整除的数
	// 方式1
	//for i := 1; i <= 100; i++ {
	//	if i%6 == 0 {
	//		fmt.Println(i)
	//	}
	//}

	// 方式2
	for i := 1; i <= 100; i++ {
		if i%6 != 0 {
			continue // 结束本次循环，继续下一次循环
		}
		fmt.Println(i)
	}
}
```

* 深入理解

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 双重循环
	for i := 1; i <= 5; i++ {
		for j := 2; j <= 4; j++ {
			if i == 2 && j == 2 {
				continue
			}
			fmt.Printf("i: %v , j: %v \n", i, j)
		}
	}
	fmt.Println("----ok")
}
```

![image-20240910102222147](assets/image-20240910102222147.png)

> 结论: continue的作用结束当前循环，直接开始下一次迭代，不会退出循环，只是跳过当前循环体的其余部分

* 标签

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	// 双重循环
	label:
	for i := 1; i <= 5; i++ {
		for j := 2; j <= 4; j++ {
			if i == 2 && j == 2 {
				continue label
			}
			fmt.Printf("i: %v , j: %v \n", i, j)
		}
	}
	fmt.Println("----ok")
}
```

![image-20240910102348972](assets/image-20240910102348972.png)

#### 3.goto

> Golang中的goto语句可以无条件地转移到程序中指定的行
>
> goto语句通常与条件语句配合使用，可以来实现条件转移
>
> 在go中一般不建议使用goto语句，以免造成程序流程混乱

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	fmt.Println("hello golang1")
	fmt.Println("hello golang2")
	if 1 == 1 {
		goto label1 // goto一般配和条件语句使用
	}
	fmt.Println("hello golang3")
	fmt.Println("hello golang4")
	fmt.Println("hello golang5")
	fmt.Println("hello golang6")
label1:
	fmt.Println("hello golang7")
	fmt.Println("hello golang8")
	fmt.Println("hello golang9")
}
```

![image-20240910102953648](assets/image-20240910102953648.png)

#### 4.return

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/9 22:38
// -------------------------------------------

package main

import "fmt"

func main() {
	for i := 1; i <= 100; i++ {
		fmt.Println(i)
		if i == 14 {
			return // 结束当前函数
		}
	}
	fmt.Println("hello golang")
}
```

![image-20240910103229673](assets/image-20240910103229673.png)

## 5、函数

### 1、函数的引入

> 1、为什么使用函数
>
> 提高代码的复用性，减少代码冗余，代码的维护性提高了
>
> 2、函数的定义
>
> 为完成某一功能的程序指令的集合称为函数
>
> 3、基本语法
>
> func 函数名 (形参列表) (返回值类型列表) {
>
> ​	执行语句
>
> ​	return + 返回值列表
>
> }

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/9/10 10:36
// -------------------------------------------

package main

import "fmt"

//func 函数名 (形参列表) (返回值类型列表) {
//	执行语句
//	return + 返回值列表
//}

// 自定义函数：功能 两个数相加
func cal(num1, num2 int) int { // 如果返回值类型就一个，那么()可以不写
	var sum int = 0
	sum += num1
	sum += num2
	return sum
}

func main() {
	// 功能 10+20
	// 调用函数
	sum := cal(10, 20)
	fmt.Println(sum)

	//var num1 int = 10
	//var num2 int = 20
	// 求和
	//var sum int = 0
	//sum += num1
	//sum += num2
	//fmt.Println(sum)

	// 功能30+50
	var num3 int = 30
	var num4 int = 50
	// 调用函数
	sum1 := cal(num3, num4)

	// 求和
	//var sum1 int = 0
	//sum1 += num3
	//sum1 += num4
	fmt.Println(sum1)
}
```

### 2、函数的细节详讲

> 1、函数
>
> 对特定的功能进行提取，形成一个代码片段，就是函数
>
> 2、函数的作用
>
> 提高代码复用性
>
> 3、函数和函数是并列的关系，我们定义的函数不能写到main函数中
>
> 4、基本语法
>
> func 函数名 (形参列表) (返回值类型列表) {
>   执行语句
>   return + 返回值列表
> }
>
> 5、函数名
>
> * 遵循标识符命名规范
> * 首字母不能是数字
> * 首字母大写该函数可以被本包文件和其他包文件使用
> * 首字母小写只能本包文件使用，其他包文件不能使用
>
> 6、形参列表
>
> 形参列表：个数：可以是1个参数，可以是n个参数，可以是0个参数
>
> 形式参数列表：接收外来的数据
>
> 实际参数：实际传入的数据
>
> 7、返回值类型列表：函数的返回值对应的类型应该写在这个列表中
>
> 返回0个：
>
> ![image-20240910111004926](assets/image-20240910111004926.png)
>
> 返回1个：
>
> ![image-20240910111233505](assets/image-20240910111233505.png)
>
> 返回多个：
>
> ![image-20240910111547885](assets/image-20240910111547885.png)
>
> 8、通过例题感受内存分析
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 自定义函数：功能 交换两个数
> func exchangeNum(num1, num2 int) {
> 	var t int
> 	t = num1
> 	num1 = num2
> 	num2 = t
> }
> 
> func main() {
> 	// 调用函数，交换10和20
> 	var num1 int = 10
> 	var num2 int = 20
> 	fmt.Printf("交换前的两个数: num1 = %v , num2 = %v \n", num1, num2)
> 	exchangeNum(num1, num2)
> 	fmt.Printf("交换后的两个数: num1 = %v , num2 = %v \n", num1, num2)
> }
> ```
>
> ![image-20240910133235857](assets/image-20240910133235857.png)
>
> PS：希望出现的值交换并没有出现是为什么
>
> ![image-20240910134011173](assets/image-20240910134011173.png)
>
> 9、Golang中函数不支持重载
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 自定义函数：功能 交换两个数
> func exchangeNum(num1, num2 int) {
> 	var t int
> 	t = num1
> 	num1 = num2
> 	num2 = t
> }
> 
> func exchangeNum(num1 int) {
> 	var t int
> 	t = num1
> }
> ```
>
> ![image-20240910134634510](assets/image-20240910134634510.png)
>
> 10、Golang中支持可变参数(如果你希望参数带有可变数量的参数)
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 定义一个函数，函数的参数为：可变参数 ... 参数的变量可变
> // args...int 可以传入任意多个数量的int类型的数据，传入0个、1个、n个
> func test(args ...int) {
> 	// 函数内部处理可变参数的时候，将可变参数当作切片来处理
> 	// 遍历可变参数
> 	for i := 0; i < len(args); i++ {
> 		fmt.Println(args[i])
> 	}
> }
> 
> func main() {
> 	test()
> 	fmt.Println("-------------------")
> 	test(10)
> 	fmt.Println("-------------------")
> 	test(1, 2, 3, 4, 5)
> }
> ```
>
> ![image-20240910145713191](assets/image-20240910145713191.png)
>
> 11、基本数据类型和数组默认都是值传递，进行值拷贝，在函数内修改，不会影响原来的值
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> func test(num int) {
> 	num = 30
> 	fmt.Println("test---", num)
> }
> 
> func main() {
> 	var num int = 10
> 	test(num)
> 	fmt.Println("main---", num)
> }
> ```
>
> 
>
> ![image-20240910150310370](assets/image-20240910150310370.png)
>
> 12、以值传递方式的数据类型，如果希望在函数内的变量能修改函数外的变量，可以传入变量的地址&，函数内以指针的方式操作变量，从效果看类似引用传递
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 参数的类型是指针
> func test(num *int) {
> 	// 对地址对应的变量进行改变数值
> 	*num = 30
> 	fmt.Println("test---", *num)
> }
> 
> func main() {
> 	var num int = 10
> 	test(&num)
> 	fmt.Println("main---", num)
> }
> ```
>
> ![image-20240910150807995](assets/image-20240910150807995.png)
>
> 13、函数也是一种数据类型，可以赋值给一个变量，则该变量就是一个函数类型的变量了，通过该变量可以对函数调用
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 参数的类型是指针
> func test(num int) {
> 	fmt.Println(num)
> }
> 
> func main() {
> 	// 函数也是一种数据类型，可以赋值给一个变量
> 	a := test                                            // 变量就是一个函数类型的变量
> 	fmt.Printf("a的类型是: %T , test函数的类型是: %T \n", a, test) // a的类型是: func(int) , test函数的类型是: func(int)
> 
> 	// 通过该变量可以对函数调用
> 	a(10) // 等价于test(10)
> }
> ```
>
> ![image-20240910153618488](assets/image-20240910153618488.png)
>
> 14、函数既然是一种数据类型，在Go中，函数可以作为形参，并且调用（把函数本身当作一种数据类型）
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 参数的类型是指针
> func test(num int) {
> 	fmt.Println(num)
> }
> 
> // 定义一个函数，把另一个函数作为形参
> func test02(num1 int, num2 float32, testFunc func(int)) {
> 	fmt.Println("-------test02")
> }
> 
> func main() {
> 	// 函数也是一种数据类型，可以赋值给一个变量
> 	a := test                                            // 变量就是一个函数类型的变量
> 	fmt.Printf("a的类型是: %T , test函数的类型是: %T \n", a, test) // a的类型是: func(int) , test函数的类型是: func(int)
> 
> 	// 通过该变量可以对函数调用
> 	a(10) // 等价于test(10)
> 
> 	// 调用test02函数
> 	test02(10, 2, test)
> 	test02(10, 2, a)
> }
> ```
>
> ![image-20240910154056826](assets/image-20240910154056826.png)
>
> 15、为了简化数据类型定义，Go支持自定义数据类型
>
> 基本语法：type 自定义数据类型名 数据类型
>
> 可以理解为起了一个别名
>
> 例如：type myint int    这个myint就等价int来使用了
>
> ```go
> // -------------------------------------------
> // Package    : demo01
> // @file      : main.go
> // @author    : TianJiSheng
> // @contact   : 1502844386@qq.com
> // @time      : 2024/9/10 10:36
> // -------------------------------------------
> 
> package main
> 
> import "fmt"
> 
> //func 函数名 (形参列表) (返回值类型列表) {
> //	执行语句
> //	return + 返回值列表
> //}
> 
> // 参数的类型是指针
> func test(num int) {
> 	fmt.Println(num)
> }
> 
> // 定义一个函数，把另一个函数作为形参
> func test02(num1 int, num2 float32, testFunc func(int)) {
> 	fmt.Println("-------test02")
> }
> 
> func main() {
> 	// 函数也是一种数据类型，可以赋值给一个变量
> 	a := test                                            // 变量就是一个函数类型的变量
> 	fmt.Printf("a的类型是: %T , test函数的类型是: %T \n", a, test) // a的类型是: func(int) , test函数的类型是: func(int)
> 
> 	// 通过该变量可以对函数调用
> 	a(10) // 等价于test(10)
> 
> 	// 调用test02函数
> 	test02(10, 2, test)
> 	test02(10, 2, a)
> 
> 	// 自定义数据类型
> 	type myInt int
> 	var num1 myInt = 30
> 	fmt.Println("num1", num1)
> 
> 	var num2 int = 30
> 	num2 = int(num1) // 虽然是别名，但是myInt和int不是一个数据类型
> 	fmt.Println("num2", num2)
> }
> ```
>
> ![image-20240910154411788](assets/image-20240910154411788.png)
>
> 例如type mySum func (nt,int) int     这个mySum就等价于一个函数类型func（int，int）int
>
> ![image-20240910154627629](assets/image-20240910154627629.png)
>
> ![image-20240910154639646](assets/image-20240910154639646.png)
>
> 16、支持对函数返回值命名
>
> 传统写法
>
> ![image-20240910155054059](assets/image-20240910155054059.png)
>
> 升级写法
>
> ![image-20240910155030527](assets/image-20240910155030527.png)

### 3、包

#### 1、使用包的原因

> 我们不可能把所有的函数放在同一个源文件中，可以分门别类把函数放在不同的源文件中
>
> ![image-20240911110037953](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911110037953.png)
>
> 解决同名问题，两个人都想定义同一个函数，在同一个文件中是不可以定义相同的函数名字，此时用包来区分

项目结构

![image-20240911140013081](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911140013081.png)



代码展示

![image-20240911140044138](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911140044138.png)

![image-20240911140109607](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911140109607.png)

#### 2、包的详细要点

> 1、package进行包的声明，建议：包的声明这个包和所在文件夹同名
>
> 2、main包是程序的入口包，一般main函数会放在这个包下
>
> 3、打包语法
>
> package 包名
>
> 4、引入包的语法：import "包的路径"
>
> 包名是从￥GOPATH/src/后开始计算的，使用/进行路径分割
>
> 5、如果有多个包，建议一次性导入
>
> 6、在函数调用的时候要定位到所在的包
>
> 7、首字母大写，函数可以被其他包访问
>
> 8、一个目录下不能有重复的函数
>
> 9、包名和文件夹的名字可以不一样
>
> 10、一个目录下的同级文件归属一个包
>
> 11、包到底是什么
>
> * 在程序层面，所有使用相同package包名的源文件组成的代码块
> * 在源文件层面就是一个文件夹
>
> 12、可以给包起别名，起别名之后只能使用别名调用

### 4、init函数

> * init函数：初始化函数，可以用来进行一些初始化操作
>
> 每一个源文件都可以包含一个init函数，该函数会在main函数执行前，被Go运行框架调用
>
> ```go
> package main
> 
> import "fmt"
> 
> func init() {
> 	fmt.Println("init函数被执行")
> }
> func main() {
> 	fmt.Println("main函数被执行了")
> }
> ```
>
> ![image-20240911142700964](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911142700964.png)
>
> * 全局变量定义，init函数，main函数执行流程
>
> ```go
> package main
> 
> import "fmt"
> 
> var num int = test()
> 
> func test() int {
> 	fmt.Println("test函数被执行")
> 	return 10
> }
> func init() {
> 	fmt.Println("init函数被执行")
> }
> func main() {
> 	fmt.Println("main函数被执行了")
> }
> ```
>
> ![image-20240911142724809](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911142724809.png)
>
> 先执行全局变量的定义---> init函数的调用---> main函数的调用
>
> * 多个源文件都有init函数，如何执行
>
> ![image-20240911143405392](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911143405392.png)

### 5、匿名函数

> 1、Go支持匿名函数，如果我们某个函数只是希望使用一次，可以考虑使用匿名函数
>
> 2、匿名函数的使用方式
>
> * 在定义匿名函数时就直接调用，这种方式匿名函数只能带哦用一次
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义匿名函数
> 	result := func(num1, num2 int) int {
> 		return num1 + num2
> 	}(10, 20)
> 
> 	fmt.Println(result)
> }
> ```
>
> * 将匿名函数赋值给一个变量(该变量就是匿名函数了)，再通过该变量来调用匿名函数
>
> ![image-20240911144515085](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911144515085.png)
>
> 3、如何让一个匿名函数，可以在整个程序中有效呢，将匿名函数给一个全局变量就可以了
>
> ```go
> package main
> 
> import "fmt"
> 
> // 将匿名函数赋值给全局变量
> var Func01 = func(num1, num2 int) int {
> 	return num1 * num2
> }
> 
> func main() {
> 	// 定义匿名函数
> 	result := func(num1, num2 int) int {
> 		return num1 + num2
> 	}(10, 20)
> 
> 	fmt.Println(result)
> 
> 	// 将匿名函数赋值给一个变量，这个变量实际就是函数类型的变量
> 	// sub等价于匿名函数
> 	sub := func(num1, num2 int) int {
> 		return num1 - num2
> 	}
> 
> 	// 直接调用sub就是调用匿名函数
> 	result01 := sub(30, 100)
> 	fmt.Println(result01)
> 
> 	result02 := sub(30, 10009)
> 	fmt.Println(result02)
> 
> 	result03 := Func01(2, 3)
> 	fmt.Println(result03)
> }
> ```
>
> ![image-20240911144757067](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911144757067.png)

### 6、闭包

> 1、什么时闭包
>
> 闭包就是一个函数和与其相关的引用环境组合的一个整体
>
> 2、案例
>
> ```go
> package main
> 
> import "fmt"
> 
> // 函数功能，求和
> // 函数的名字：getSum 参数为空
> // getSum函数返回值为另一个函数，这个函数的参数是一个int类型的参数，返回值也是int类型
> func getSum() func(int) int {
> 	var sum int = 10
> 	return func(num int) int {
> 		sum = sum + num
> 		return sum
> 	}
> }
> 
> // 闭包: 返回的匿名函数+匿名函数以外的变量num
> 
> func main() {
> 	//
> 	f := getSum()
> 	fmt.Println(f(1))
> 	fmt.Println(f(2))
> 	fmt.Println(f(3))
> 
> }
> ```
>
> ![image-20240911152218044](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911152218044.png)
>
> 匿名函数中引用的变量会一直保存在内存中，可以一直使用
>
> 3、闭包的本质
>
> 闭包本质依旧是一个匿名函数，只是这个函数引入外界的变量/参数
>
> 匿名函数+引用的变量/参数=闭包
>
> 4、特点
>
> * 返回的是一个匿名函数，但是这个匿名函数引用到函数外的变量/参数，因此这个匿名函数就和变量/参数形成一个整体，构成闭包
> * 闭包中使用的变量/参数会一直保存在内存中，所以会一直使用，意味着闭包不可滥用
>
> 5、不适用闭包可以吗
>
> ```go
> package main
> 
> import "fmt"
> 
> // 函数功能，求和
> // 函数的名字：getSum 参数为空
> // getSum函数返回值为另一个函数，这个函数的参数是一个int类型的参数，返回值也是int类型
> func getSum() func(int) int {
> 	var sum int = 0
> 	return func(num int) int {
> 		sum = sum + num
> 		return sum
> 	}
> }
> 
> // 闭包: 返回的匿名函数+匿名函数以外的变量num
> 
> func main() {
> 	//
> 	f := getSum()
> 	fmt.Println(f(1))
> 	fmt.Println(f(2))
> 	fmt.Println(f(3))
> 
> 	fmt.Println("--------------------------------")
> 	fmt.Println(getSum01(0, 1))
> 	fmt.Println(getSum01(1, 2))
> 	fmt.Println(getSum01(3, 3))
> 
> }
> 
> func getSum01(sum, num int) int {
> 	sum = sum + num
> 	return sum
> }
> 
> // 不适用闭包，我想保留的值，不可以反复使用
> // 闭包应用场景，闭包可以保留上次引用的某个值，我们传入一次就可以反复使用了
> ```
>
> ![image-20240911153803665](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911153803665.png)

### 7、defer关键字

> 在函数中，经常需要创建资源，为了在函数执行完毕后，及时的释放资源，Go提供defer关键字

#### 1、案例展示

```go
package main

import "fmt"

func main() {
	fmt.Println(add(30, 50))
}

func add(num1, num2 int) int {
	// 在Golang中，程序遇到defer关键字，不会立即执行defer后的语句，而是将defer后的语句压入栈中，然后继续执行函数后面的代码
	defer fmt.Println("num1=", num1)
	defer fmt.Println("num2=", num2)
	// 栈的特点是：先进后出
	// 在函数执行完毕后，从栈中取出语句开始执行，将按照先进后厨的规则执行语句
	var sum int = num1 + num2
	fmt.Println("sum=", sum)
	return sum
}
```

![image-20240911154815319](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911154815319.png)

#### 2、改变效果

![image-20240911155044206](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911155044206.png)

发现：遇到defer关键字，会将后面的代码语句压入栈中，也会将相关的值同时拷贝入栈中，不会随着函数后面的变化而变化

#### 3、defer应用场景

比如你想关闭某个使用的资源，在使用的时候随手defer，因为defer有延迟执行机制(函数执行完在执行defer压入栈的语句)

### 8、系统函数

#### 1、字符串相关函数

> 1、统计字符串长度，按字节进行统计len(str)，使用内置函数不用导包，直接使用就行
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 统计字符串的长度，按字节统计
> 	var str string = "golang您好" // 在Golang中，一个汉字三个字节
> 	fmt.Println(len(str))       // 12字节
> }
> ```
>
> ![image-20240911160544620](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911160544620.png)
>
> 2、字符串便利
>
> r:=[]rune(str)
>
> 方式1：for-range循环
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 统计字符串的长度，按字节统计
> 	var str string = "golang您好" // 在Golang中，一个汉字三个字节
> 	fmt.Println(len(str))       // 12字节
> 
> 	// 对字符串进行遍历
> 	// 方式1: for-range
> 	for i, value := range str {
> 		fmt.Printf("索引为: %d , 具体的值为: %c \n", i, value)
> 	}
> }
> ```
>
> ![image-20240911162935995](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911162935995.png)
>
> 方式2：[]rune(str)
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 统计字符串的长度，按字节统计
> 	var str string = "golang您好" // 在Golang中，一个汉字三个字节
> 	fmt.Println(len(str))       // 12字节
> 
> 	// 对字符串进行遍历
> 	// 方式1: for-range
> 	for i, value := range str {
> 		fmt.Printf("索引为: %d , 具体的值为: %c \n", i, value)
> 	}
> 
> 	// 方式2: 利用r:=[]rune(str)
> 	r := []rune(str)
> 	for i := 0; i < len(r); i++ {
> 		fmt.Printf("%c \n", r[i])
> 	}
> }
> ```
>
> ![image-20240911163553318](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911163553318.png)
>
> 3、字符串转整数
>
> n,err:=strconv.Atoi("66")
>
> 4、整数转字符串
>
> str = strconv.Itoa(6887)
>
> ![image-20240911163826190](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911163826190.png)
>
> 5、查找字串是否在指定的字符串中
>
> strings.Contains("javaandgolang","go")
>
> 6、统计一个字符串有几个指定的子串
>
> strings.Count("javaandgolang","a")
>
> ![image-20240911164228772](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911164228772.png)
>
> 7、不区分大小写的字符串比较
>
> strings.EqualFold("go","Go")
>
> ![image-20240911164424367](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240911164424367.png)
>
> 8、返回字串在字符串第一次出现的索引值，如果没有返回-1
>
> strings.llndex("javaandgolang","a")
>
> ![image-20240912113917910](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912113917910.png)
>
> 9、字符串的替换
>
> strings.Replace("goandjavagogo","go","golang",n)        n可以指定你希望替换几个，n=-1表示全部替换
>
> ```go
> package main
> 
> import (
> 	"fmt"
> 	"strings"
> )
> 
> func main() {
> 	// 9、字符串的替换
> 	str1 := strings.Replace("goandjavagogo", "go", "golang", -1)
> 	str2 := strings.Replace("goandjavagogo", "go", "golang", 2)
> 	fmt.Println(str1)
> 	fmt.Println(str2)
> }
> ```
>
> ![image-20240912133830791](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912133830791.png)
>
> 10、按照指定的某个字符，为分割标识，将一个字符串分成字符串数组
>
> strings.Split("go-python-java","-")
>
> ![image-20240912134029068](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134029068.png)
>
> 
>
> 11、将字符串的字母进行大小写的转换
>
> strings.ToLower("Go")// go
>
> strings.ToUpper("go")// Go
>
> ![image-20240912134144312](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134144312.png)
>
> 12、将字符串左右两边的空格去掉
>
> strings,TrimSpace("   go and java   ")
>
> ![image-20240912134313168](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134313168.png)
>
> 13、将字符串左右两边指定的字符去掉
>
> strings.Trim("~golang~","~")
>
> ![image-20240912134359431](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134359431.png)
>
> 14、将字符串左边指定的字符去掉
>
> strings.TrimLeft("~golang~","~")
>
> ![image-20240912134448518](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134448518.png)
>
> 15、将字符串右边指定的字符去掉
>
> strings.TrimRight("~golang~","~")
>
> ![image-20240912134514104](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134514104.png)
>
> 16、判断字符串是否以指定的字符串开头
>
> strings.HasPrefix("http://java.sun.com/jsp/jstl/fmt","http")
>
> ![image-20240912134724711](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134724711.png)
>
> 17、判断字符串是否以指定的字符串结束
>
> strings.HasSuffix("demo.jpg", "jpg")
>
> ![image-20240912134706570](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912134706570.png)
>
> 

### 9、日期和时间相关函数

#### 1、时间和日期的函数需要导包time

获取当前时间，需要嗲用now函数

```go
package main

import (
	"fmt"
	"time"
)

func main() {
	// 时间和日期的函数，需要导入time包，需要调用now函数
	now := time.Now()
	// Now()返回值是一个结构体，类型是time.Time
	fmt.Printf("%v ~~~ 对应的类型为: %T \n", now, now) // 2024-09-12 13:52:11.4657431 +0800 CST m=+0.000000001 ~~~ 对应的类型为: time.Time
	fmt.Println(now)                             // 2024-09-12 13:50:20.0832354 +0800 CST m=+0.000000001

	// 调用结构体中的方法
	fmt.Printf("年: %v\n ", now.Year())
	fmt.Printf("月: %v\n ", now.Month())
	fmt.Printf("月: %v\n ", int(now.Month()))
	fmt.Printf("日: %v\n ", now.Day())
	fmt.Printf("时: %v\n ", now.Hour())
	fmt.Printf("分: %v\n ", now.Minute())
	fmt.Printf("秒: %v\n ", now.Second())
}
```

![image-20240912135750047](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912135750047.png)

#### 2、日期的格式化

按照格式格式化输出字符串

```go
package main

import (
	"fmt"
	"time"
)

func main() {
	// 时间和日期的函数，需要导入time包，需要调用now函数
	now := time.Now()
	// Now()返回值是一个结构体，类型是time.Time
	fmt.Printf("%v ~~~ 对应的类型为: %T \n", now, now) // 2024-09-12 13:52:11.4657431 +0800 CST m=+0.000000001 ~~~ 对应的类型为: time.Time
	fmt.Println(now)                             // 2024-09-12 13:50:20.0832354 +0800 CST m=+0.000000001

	// 调用结构体中的方法
	fmt.Printf("年: %v\n ", now.Year())
	fmt.Printf("月: %v\n ", now.Month())
	fmt.Printf("月: %v\n ", int(now.Month()))
	fmt.Printf("日: %v\n ", now.Day())
	fmt.Printf("时: %v\n ", now.Hour())
	fmt.Printf("分: %v\n ", now.Minute())
	fmt.Printf("秒: %v\n ", now.Second())

	fmt.Println("---------------------------------------")

	// PrintF将字符串直接输出
	fmt.Printf("当前年月日: %d-%d-%d 时分秒: %d-%d-%d \n", now.Year(), now.Month(), now.Day(), now.Hour(), now.Minute(), now.Second())
	// 	SprintF可以得到这个字符串，以便后续使用
	datestr := fmt.Sprintf("当前年月日: %d-%d-%d 时分秒: %d-%d-%d \n", now.Year(), now.Month(), now.Day(), now.Hour(), now.Minute(), now.Second())
	fmt.Println(datestr)
}
```

![image-20240912141115296](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912141115296.png)

#### 3、指定格式

```go
	// 这个参数字符串的各个数字必须固定，必须这样写
	datestr2 := now.Format("2006/01/02 15/04/05")
	fmt.Println(datestr2)

	// 选择任意的组合都可以，根据需求自己选择组合
	datestr3 := now.Format("2006 15:04")
	fmt.Println(datestr3)
```

### 10、内置函数

> 1、什么时内置函数|内建函数
>
> Golang提供了一些函数，不用导包可以直接使用，我们称之为内置函数|内建函数
>
> 2、内置函数存放位置
>
> 在builtin包下、使用内置函数，直接用就行
>
> 3、常用函数
>
> * len函数
>
> 统计字符串的长度，按照字节统计
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义一个字符串
> 	str := "golang"
> 	fmt.Println(len(str))
> }
> ```
>
> ![image-20240912142250851](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912142250851.png)
>
> * new函数
>
> 分配内存，主要用来分配值类型(int系列、float系列、bool、string、数组、结构体struct)
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// new分配内存、new函数的实参是一个类型而不是具体数值，new函数返回值对应类型的指针
> 	num := new(int)
> 	fmt.Printf("num的类型是: %T , num的值是: %v , num的地址: %v , num指针指向的值是: %v \n", num, num, &num, *num)
> }
> ```
>
> ![image-20240912142635470](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912142635470.png)
>
> ![image-20240912142821128](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912142821128.png)
>
> * make函数
>
> 分配内存，主要用来分配引用类型(指针、slice切片、map、管道chan、interface等)

## 6、错误处理

#### 1、defer+recover机制处理错误

##### 1、错误展示

```go
package main

import "fmt"

func main() {
	test()
	fmt.Println("上面的除法操作正常执行了")
	fmt.Println("正常执行下面的逻辑")
}

func test() {
	num1 := 10
	num2 := 0
	result := num1 / num2
	fmt.Println(result)
}
```

![image-20240912143446909](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912143446909.png)

发现程序中出现错误后，程序被终端，后续代码无法执行

##### 2、错误处理|捕获机制

引入机制：defer+recover机制处理错误，内置函数recover

```go
package main

import "fmt"

func main() {
	test()
	fmt.Println("上面的除法操作正常执行了")
	fmt.Println("正常执行下面的逻辑")
}

func test() {
	// 利用defer+recover来捕获错误，defer后加上匿名函数的调用
	defer func() {
		// 调用recover内置函数，可以捕获错误
		err := recover()
		// 如果没有捕获错误，返回值为零值，nil
		if err != nil {
			fmt.Println("错误已经捕获")
			fmt.Println("err是: ", err)
		}
	}()
	num1 := 10
	num2 := 0
	result := num1 / num2
	fmt.Println(result)
}
```

![image-20240912144134368](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912144134368.png)

优点：提升程序健壮性

#### 2、自定义错误

自定义错误需要调用errors包下的new函数，返回一个error类型

```go
package main

import (
	"errors"
	"fmt"
)

func main() {
	err := test()
	if err != nil {
		fmt.Println("自定义错误: ", err)
	}
	fmt.Println("上面的除法操作正常执行了")
	fmt.Println("正常执行下面的逻辑")
}

func test() (err error) {
	num1 := 10
	num2 := 0
	if num2 == 0 {
		// 抛出自定义错误
		return errors.New("除数不能为0")
	} else { // 如果除数不为0，就正常执行
		result := num1 / num2
		fmt.Println(result)
		// 如果没有错误，返回零值
		return nil
	}
}
```

![image-20240912145853812](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912145853812.png)

有一种情况，程序出现错误以后，后续代码就没有必要执行了,退出程序，借助builtin包下的内置函数panic

```go
package main

import (
	"errors"
	"fmt"
)

func main() {
	err := test()
	if err != nil {
		fmt.Println("自定义错误: ", err)
		panic(err)
	}
	fmt.Println("上面的除法操作正常执行了")
	fmt.Println("正常执行下面的逻辑")
}

func test() (err error) {
	num1 := 10
	num2 := 0
	if num2 == 0 {
		// 抛出自定义错误
		return errors.New("除数不能为0")
	} else { // 如果除数不为0，就正常执行
		result := num1 / num2
		fmt.Println(result)
		// 如果没有错误，返回零值
		return nil
	}
}
```

![image-20240912150151058](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240912150151058.png)

## 7、数组

### 1、数组的引入

#### 1. 练习的引入

```go
package main

import "fmt"

func main() {
	// 给出5个学生的成绩，求出成绩的总和，成绩的平均数
	// 成绩
	score1 := 95
	score2 := 91
	score3 := 39
	score4 := 60
	score5 := 21

	// 求和
	sum := score1 + score2 + score3 + score4 + score5
	// 平均数
	avg := sum / 5

	fmt.Printf("成绩的总和为: %v , 成绩的平均数为: %v \n", sum, avg)
}
```

![image-20240920133310462](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920133310462.png)

> 当前代码的缺点：
>
> 成绩变量定义的个数太多，成绩的管理费劲，维护费劲 -----------> 找个地方将数据存起来，数组
>
> 数组可以存储类型相同的数据，

#### 2. 数组解决问题

```go
package main

import "fmt"

func main() {
	// 给出5个学生的成绩，求出成绩的总和，成绩的平均数
	// 成绩  ---> 数组存储
	// 定义一个数组
	var scores [5]int
	// 将成绩存入数组
	scores[0] = 95
	scores[1] = 91
	scores[2] = 39
	scores[3] = 60
	scores[4] = 21

	// 求和
	// 定义一个变量专门接收成绩的和
	sum := 0
	for i := 0; i < len(scores); i++ {
		sum += scores[i]
	}

	// 平均数
	avg := sum / 5

	fmt.Printf("成绩的总和为: %v , 成绩的平均数为: %v \n", sum, avg)
}
```

![image-20240920134148172](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920134148172.png)

> 总结：
>
> 数组定义格式
>
> ```go
> var 数组名 [数组大小]数据类型
> ```
>
> 例如：
>
> var scores [5]int
> // 将成绩存入数组
> scores[0] = 95
> scores[1] = 91
> scores[2] = 39
> scores[3] = 60
> scores[4] = 21

### 2、内存分析

#### 1. 代码

```go
package main

import "fmt"

func main() {
	// 声明数组
	var arr [3]int16
	// 获取数组的长度
	fmt.Println(len(arr))
	// 打印数组
	fmt.Println(arr) // [0 0 0]
	// 证明arr中存储的是地址值
	fmt.Printf("arr的地址为: %p \n", &arr)
	// 第一个空间的地址
	fmt.Printf("arr的地址为: %p \n", &arr[0])
	// 第二个空间的地址
	fmt.Printf("arr的地址为: %p \n", &arr[1])
	// 第三个空间的地址
	fmt.Printf("arr的地址为: %p \n", &arr[2])
}
```

运行结果

![image-20240920141501118](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920141501118.png)

#### 2.内存分析

![image-20240920135447288](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920135447288.png)

PS：数组每个空间占用的字节数取决于数组类型

#### 3. 赋值内存分析

![image-20240920141725074](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920141725074.png)

### 3、数组的遍历

> 1、普通for循环
>
> 2、键值循环 for key，value := range coll {}
>
> 注意：
>
> 1、coll就是要遍历的数组
>
> 2、每次遍历得到的索引key接收，值value接受

```go
package main

import (
	"fmt"
)

func main() {
	// 给出5个学生的成绩，求出成绩的总和，成绩的平均数
	// 成绩  ---> 数组存储
	// 定义一个数组
	var scores [5]int
	// 将成绩存入数组 (循环+终端输入)
	for i := 0; i < len(scores); i++ { // i 是数组的下标
		fmt.Printf("请输入第%d个学生的成绩: ", i+1)
		fmt.Scanln(&scores[i])
	}

	// 展示一下班级的每个学生的成绩(数组进行遍历)
	// 方式1: 普通for循环
	for i := 0; i < len(scores); i++ {
		fmt.Printf("第%d个学生的成绩为: %d\n", i+1, scores[i])
	}
	fmt.Println("-----------------------------------")
	// 方式2: for-range循环
	for key, value := range scores {
		fmt.Printf("第%d个学生的成绩为: %d\n", key+1, value)
	}
}
```

![image-20240920164340491](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920164340491.png)

### 4、数组的初始化方式

```go
package main

import "fmt"

func main() {
	// 第一种
	var arr1 [3]int = [3]int{3, 6, 9}
	fmt.Println(arr1)
	// 第二种
	var arr2 = [3]int{1, 4, 7}
	fmt.Println(arr2)
	// 第三种
	var arr3 = [...]int{4, 5, 6, 7, 8, 9}
	fmt.Println(arr3)
	// 第四种
	var arr4 = [...]int{1: 11, 0: 100, 3: 22}
	fmt.Println(arr4)
}
```

![image-20240920165215037](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920165215037.png)

### 5、数组的注意事项

#### 1. 数组的长度属于类型的一部分

```go
package main

import "fmt"

func main() {
	// 定义数组
	var arr1 = [3]int{3, 6, 9}
	fmt.Println(arr1)
	fmt.Printf("数组的类型为: %T", arr1)

	var arr2 = [6]int{3, 6, 9, 1, 4, 7}
	fmt.Println(arr2)
	fmt.Printf("数组的类型为: %T", arr2)
}
```

![image-20240920170046273](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920170046273.png)

#### 2. Go中数组属于值类型，在默认情况下是值传递，因此会值拷贝

```go
package main

import "fmt"

func main() {
	var arr3 = [3]int{3, 6, 9}
	test1(arr3)
	fmt.Println(arr3) // [3 6 9]
}

func test1(arr [3]int) {
	arr[0] = 7
}
```

内存分析

![image-20240920170524692](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920170524692.png)

#### 3. 如果想在其他函数中去修改原来的数组，可以使用引用传递(指针方式)

![image-20240920170825318](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920170825318.png)

### 6、二维数组

#### 1. 二维数组的定义，有默认初始值

```go
package main

import "fmt"

func main() {
	// 定义二维数组
	var arr [2][3]int16
	fmt.Println(arr)

	fmt.Printf("arr的内存地址是: %p\n", &arr)
	fmt.Printf("arr[0]的内存地址是: %p\n", &arr[0])
	fmt.Printf("arr[0][0]的内存地址是: %p\n", &arr[0][0])

	fmt.Printf("arr[1]的内存地址是: %p\n", &arr[1])
	fmt.Printf("arr[1][0]的内存地址是: %p\n", &arr[1][0])
}

```

![image-20240920171534021](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920171534021.png)

#### 2. 二维数组的内存

![image-20240920171323327](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920171323327.png)

#### 3. 赋值

```go
package main

import "fmt"

func main() {
	// 定义二维数组
	var arr [2][3]int16
	fmt.Println(arr)

	fmt.Printf("arr的内存地址是: %p\n", &arr)
	fmt.Printf("arr[0]的内存地址是: %p\n", &arr[0])
	fmt.Printf("arr[0][0]的内存地址是: %p\n", &arr[0][0])

	fmt.Printf("arr[1]的内存地址是: %p\n", &arr[1])
	fmt.Printf("arr[1][0]的内存地址是: %p\n", &arr[1][0])

	// 赋值
	arr[0][1] = 47
	arr[0][0] = 82
	arr[1][1] = 25
	fmt.Println(arr)
}
```

![image-20240920171839827](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920171839827.png)

![image-20240920171903297](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920171903297.png)

#### 4. 二维数组的初始化操作

```go
	// 初始化操作
	var arr1 [2][3]int = [2][3]int{{1, 4, 7}, {2, 5, 8}}
	fmt.Println(arr1)
```

![image-20240920172045690](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920172045690.png)

### 7、二维数组的遍历

> 1、普通for循环
>
> 2、键值循环（for range）

```go
package main

import "fmt"

func main() {
	// 定义二维数组
	var arr = [3][3]int{{1, 4, 7}, {2, 5, 8}, {3, 6, 9}}
	fmt.Println(arr)
	fmt.Println("------------------------------------")

	// 方式1: 普通for循环
	for i := 0; i < len(arr); i++ {
		for j := 0; j < len(arr[i]); j++ {
			fmt.Print(arr[i][j], "\t")
		}
		fmt.Println()
	}
	fmt.Println("------------------------------------")
	// 方式2: for range循环
	for key, value := range arr {
		for k, v := range value {
			fmt.Printf("arr[%v][%v]=%v\t", key, k, v)
		}
		fmt.Println()
	}
}
```

![image-20240920173423819](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240920173423819.png)

## 8、切片

### 1、切片的引入

> 1、切片(slice)是Golang中一种特有的数据类型
>
> 2、数组有特定的用处，但是却有一些呆板(数组长度固定不可变)，切片是一种建立在数组类型之上的抽象，他构建在数组之上并且提供更强大的能力和便捷
>
> 3、切片(slice)是对数组一个连续片段的引用，所以切片是引用类型，这个片段可以是整个数组，或者是由起始和终止索引标识的一些项的子集，需要注意的是，终止索引标识的项不包括在切片内，切片提供一个相关数组的动态窗口
>
> 4、切片的语法
>
> var 切片名 []类型 = 数组的一个片段引用

```go
package main

import "fmt"

func main() {
	// 定义一个数组
	var intarr = [6]int{3, 6, 9, 1, 4, 7}
	// 切片构建在数组之上
	// 定义一个切片名字为slice，[]动态变化的数组长度不屑，int类型，intarr是原数组
	// [1:3] 切片  -  切出的一段片段  -  索引: 从1开始，到3结束(不包含3)  - [1,3)
	//var slice []int	= intarr[1:3]
	slice := intarr[1:3]
	// 输出数组
	fmt.Println("intarr: ", intarr)
	// 输出切片
	fmt.Println("slice: ", slice)
	// 切片元素个数
	fmt.Println("slice的元素个数: ", len(slice))
	// 获取切片的容量，容量可以动态变化
	fmt.Println("slice的容量: ", cap(slice))
}
```

![image-20240923111158633](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923111158633.png)

### 2、内存分析

> 切片有3个字段的数据结构，一个指向底层数组的指针，一个切片的长度，一个切片的容量

```go
	// 获取数组中下标为1的内存地址
	fmt.Printf("数组中下标为1的内存地址: %p \n", &intarr[1])
	fmt.Printf("切片中下标为0的内存地址: %p \n", &slice[0])
	slice[1] = 16
	fmt.Println("intarr: ", intarr)
	fmt.Println("slice: ", slice)
```

![image-20240923132202673](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923132202673.png)

内存分析

![image-20240923132215267](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923132215267.png)

### 3、切片的定义

> 1、定义一个切片，让后让切片去引用一个已经创建好的数组
>
> ![image-20240923132612679](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923132612679.png)
>
> 2、通过make函数来创建切片，基本语法var 切片名 [type = make([],len,[cap])
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义切片: make函数的三个参数: 1.切片类型 2.切片长度 3.切片的容量
> 	slice := make([]int, 4, 20)
> 	fmt.Println(slice) // [0 0 0 0]
> 	fmt.Println("切片的长度: ", len(slice))
> 	fmt.Println("切片的容量: ", cap(slice))
> 	slice[0] = 66
> 	slice[1] = 88
> 	fmt.Println(slice)
> }
> ```
>
> ![image-20240923133514835](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923133514835.png)
>
> PS: make底层创建一个数组，对外不可见，不可以直接对数组进行维护/操作，要通过slice去间接的访问各个元素
>
> 3、定义一个切片，直接指定具体数组，使用原理类似make的方式
>
> ![image-20240923133712359](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923133712359.png)
>
> ![image-20240923133720795](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923133720795.png)

### 4、切片的遍历

> 方式1：for循环常规方式遍历切片
>
> 方式2：for-range结构遍历切片

```go
package main

import "fmt"

func main() {
	// 定义切片: make函数的三个参数: 1.切片类型 2.切片长度 3.切片的容量
	slice := make([]int, 4, 20)
	slice[0] = 66
	slice[1] = 88
	slice[2] = 99
	slice[3] = 100

	// 方式1: for循环
	for i := 0; i < len(slice); i++ {
		fmt.Printf("下标: %v , 元素: %v \n", i, slice[i])
	}
	fmt.Println("-------------------------------")
	// 方式2: for-range循环
	for k, v := range slice {
		fmt.Printf("下标: %v , 元素: %v \n", k, v)
	}
}
```

![image-20240923134455998](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923134455998.png)

### 5、切片的注意事项

> 1、切片定义后不可以直接使用，需要让其引用到一个数组，或者make一个空间供切片使用
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义切片
> 	var slice []int
> 	fmt.Println(slice)
> }
> ```
>
> ![image-20240923134949424](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923134949424.png)
>
> 2、切片使用不能越界
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义数组
> 	var intarr [6]int = [6]int{1, 4, 7, 2, 5, 8}
> 	// 定义切片
> 	var slice []int = intarr[1:4]
> 	fmt.Println(slice[0])
> 	fmt.Println(slice[1])
> 	fmt.Println(slice[2])
> 	fmt.Println(slice[3])
> }
> ```
>
> ![image-20240923135205544](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923135205544.png)
>
> 3、简写方式
>
> 1) var slice = arr[0:and]	--> var slice = arr[:end]
> 2) var slice = arr[start:len(arr)]    --> var slice = arr[start:]
> 3) var slice = arr[0:len(arr)]    --> var slice = arr[:]
>
> 4、切片可以继续切片
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义数组
> 	var intarr [6]int = [6]int{1, 4, 7, 2, 5, 8}
> 	// 定义切片
> 	var slice []int = intarr[1:4]
> 	//fmt.Println(slice[0])
> 	//fmt.Println(slice[1])
> 	//fmt.Println(slice[2])
> 	//fmt.Println(slice[3])
> 	// 对切片slice再次切片
> 	slice2 := slice[1:2]
> 	fmt.Println(slice2)
> 	slice2[0] = 66
> 	fmt.Println(intarr)
> 	fmt.Println(slice)
> }
> ```
>
> ![image-20240923135425572](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923135425572.png)
>
> 5、切片可以动态增长
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义数组
> 	var intarr [6]int = [6]int{1, 4, 7, 3, 6, 9}
> 	// 定义切片
> 	var slice []int = intarr[1:4] // [4 7 3]
> 	fmt.Println(slice)
> 
> 	slice2 := append(slice, 88, 50)
> 	fmt.Println(slice2) // [4 7 3 88 50]
> 	fmt.Println(slice)  // [4 7 3]
> 
> 	// 底层原理
> 	// 1. 底层追加元素的时候对数组进行扩容，老数组扩容为新数组
> 	// 2. 创建一个新数组，将老数组中的4，7，3复制到新数组中，在新数组中追加88，50
> 	// 3. slice2 底层数组的指向，指向的是新数组
> 	// 4. 往往我们在使用追加的时候其实想要的效果是给slice追加
> 	slice = append(slice, 88, 50)
> 	fmt.Println(slice)
> 	// 5. 底层的新数组，不能直接维护，需要通过切片简介维护操作
> }
> ```
>
> ![image-20240923140404857](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923140404857.png)
>
> 可以通过append函数将切片追加给切片
>
> ![image-20240923140558630](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923140558630.png)
>
> ![image-20240923140606884](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923140606884.png)
>
> 
>
> 6、复制操作
>
> ```go
> package main
> 
> import "fmt"
> 
> func main() {
> 	// 定义数组
> 	var a []int = []int{1, 4, 7, 3, 6, 9}
> 	var b []int = make([]int, 10)
> 	// 拷贝
> 	copy(b, a) // 将a中对应数组元素复制到b中
> 	fmt.Println(b)
> }
> ```
>
> ![image-20240923140907289](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240923140907289.png)

## 9、映射(map)

### 1、映射(map)的引入

> 1、映射(map)，Go语言中内置的一种类型，它将键值相关联，我们可以通过键key来获取对应的值value，类似于其它语言的集合
>
> ![image-20240924102445264](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924102445264.png)
>
> 2、基本语法
>
> var map变量名 map[keytype]valuetype
>
> PS：key,value的类型：bool、数字、string、指针、channel、还可以是只包含前面几个类型的接口、结构体、数组
>
> PS：key通常为int、string类型，value通常为数字(整数、浮点数)、string、map、结构体
>
> PS：key不可以为slice、map、function不可以
>
> 3、代码
>
> map的特点
>
> 1）map集合在使用前一定要make
>
> 2）map的key-value是无序的
>
> 3）key是不可以重复的，如果遇到重复，后一个value就会替换前一个value
>
> 4）value是可以重复的
>
> 5) make函数的第二个参数size可以省略，默认就分配一个内存

```go
package main

import "fmt"

func main() {
	// 定义map变量
	var a map[int]string
	// 只声明map内存是没有分配空间
	// 必须通过make函数进行初始化，才会分配空间
	a = make(map[int]string, 10) // map可以存放10个键值对
	// 将键值对存入map中
	a[20095452] = "张三"
	a[20095458] = "里斯"
	a[20095455] = "王五"
	a[20095453] = "就这"
	a[20095453] = "不是吧"
	a[20095451] = "不是吧"

	// 输出集合
	fmt.Println(a) // map[20095452:张三 20095453:就这 20095455:王五 20095458:里斯]
}
```

![image-20240924103451362](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924103451362.png)

### 2、map的3种创建方式

```go
package main

import "fmt"

func main() {
	// 方式1
	// 定义map变量
	var a map[int]string
	// 只声明map内存是没有分配空间
	// 必须通过make函数进行初始化，才会分配空间
	a = make(map[int]string, 10) // map可以存放10个键值对
	// 将键值对存入map中
	a[20095452] = "张三"
	a[20095458] = "里斯"
	a[20095455] = "王五"
	a[20095453] = "就这"
	a[20095453] = "不是吧"
	a[20095451] = "不是吧"

	// 输出集合
	fmt.Println(a) // map[20095452:张三 20095453:就这 20095455:王五 20095458:里斯]

	// 方式2
	b := make(map[int]string)
	b[20095452] = "张三"
	b[20091452] = "里斯"
	fmt.Println(b)

	// 方式3
	c := map[int]string{
		20095452: "张三",
		20090871: "里斯",
	}
	c[20098765] = "王五"
	fmt.Println(c)
}
```

![image-20240924104123071](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924104123071.png)

### 3、map的操作

> 1、增加和更新操作
>
> map["key"] = value    如果key不存在就是增加，如果key存在就是修改
>
> 2、删除操作
>
> delete(map,"key")，delete是内置函数，如果key存在，就删除该key-value，如果k的y不存在，不操作，也不会报错
>
> 3、清空操作
>
> 1）如果我们要删除map的所有key，没有一个专门的方法一次删除，可以遍历下key，逐个删除
>
> 2）或者map = mkae(...) make一个新的，让原来的成为垃圾，被gc回收
>
> 3）查找操作
>
> value，bool= map[key]
>
> value为返回的value、bool为是否返回，要么true要么false

```go
package main

import "fmt"

func main() {
	// 定义map变量
	b := make(map[int]string)
	// 增加
	b[20095452] = "张三"
	b[20091452] = "里斯"
	// 修改
	b[20091452] = "王五"
	// 删除
	delete(b, 20091452)
	delete(b, 20091412)
	fmt.Println(b)
	// 查找
	value, flag := b[20095451]
	fmt.Println(value)
	fmt.Println(flag)
}
```

![image-20240924105325696](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924105325696.png)

> 5、获取长度：len函数
>
> 6、遍历：for-range

```go
package main

import (
	"fmt"
)

func main() {
	// 定义map变量
	b := make(map[int]string)
	// 增加
	b[20095452] = "张三"
	b[20091452] = "里斯"
	b[20091112] = "王五"

	// 获取长度
	fmt.Println(len(b))

	// 遍历
	for k, v := range b {
		fmt.Printf("key为: %v , value为: %v \n", k, v)
	}

	fmt.Println("------------------------------")
	// 加深难度
	a := make(map[string]map[int]string)
	// 赋值
	a["班级1"] = make(map[int]string, 3)
	a["班级1"][20090101] = "露露"
	a["班级1"][20090102] = "丽丽"
	a["班级1"][20090103] = "菲菲"

	a["班级2"] = make(map[int]string, 3)
	a["班级2"][20080101] = "小红"
	a["班级2"][20080102] = "小明"
	a["班级2"][20080103] = "小飞"

	for k1, v1 := range a {
		fmt.Println(k1)
		for k2, v2 := range v1 {
			fmt.Printf("学生学号为: %v , 学生姓名为: %v \n", k2, v2)
		}
	}
}
```

![image-20240924110456515](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924110456515.png)

## 10、面向对象

### 1、面向对象的引入

> 1、Golang支持面向对象编程说明
>
> 1）Golang支持面向对象编程(OOP)，但是和传统的面向对象编程有区别，并不是纯粹的面向对象语言，Golang支持面向对象编程特性
>
> 2）Golang没有类(class)，Go语言的结构体(struct)和其他语言的类有相同地位，Golang基于struct实现OOP特性
>
> 3）Golang面向对象编程非常简洁，去掉了传统OOP语言的方法重载、构造函数和析构函数、隐藏的this指针等
>
> 4）Golang仍然有面向对象编程的继承，封装和多态的特性，只是实现的方式和其他OOP语言不一样，比如继承Golang没有extends关键字，继承是通过匿名字段来实现
>
> 2、结构体的引入
>
> 具体对象
>
> 一位老师：姗姗来迟	姓名：姗姗来迟	年龄：31岁	性别：女
>
> 可以使用变量来处理
>
> ```go
> package main
> 
> func main() {
> 	// 姗姗来迟
> 	name:="姗姗来迟"
> 	age:=12
> 	sex:="女"
> 	
> 	// 啥也不是
> 	name2:="啥也不是"
> 	age2:=82
> 	sex:=:"男"
> }
> ```
>
> 缺点；
> 1）不利于数据的管理维护
>
> 2）老师的很多属性属于一个对象，用变量管理太分散了

### 2、结构体

> 1、结构体、结构体对象的引入

![image-20240924113733760](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924113733760.png)

> 2、代码
>
> ```go
> package main
> 
> import "fmt"
> 
> // 定义老师结构体，将老师的各个属性，统一放入结构体中管理
> type Teacher struct {
> 	// 变量名大写外界可以访问这个属性
> 	Name   string
> 	Age    int
> 	School string
> }
> 
> func main() {
> 	// 创建老师结构体的实例、对象、变量
> 	var t1 Teacher  // var a int
> 	fmt.Println(t1) // 在未赋值时默认值 { 0 }
> 	t1.Name = "郝军"
> 	t1.Age = 30
> 	t1.School = "商洛学院"
> 	fmt.Println(t1)
> }
> ```
>
> ![image-20240924114352090](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924114352090.png)

![image-20240924114506280](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240924114506280.png)

### 3、结构体的创建

#### 方式1:直接创建

```go
package main

import "fmt"

// Teacher 定义老师结构体，将老师的各个属性，统一放入结构体中管理
type Teacher struct {
	// 变量名大写外界可以访问这个属性
	Name   string
	Age    int
	School string
}

func main() {
	// 创建老师结构体的实例、对象、变量
	var t1 Teacher  // var a int
	fmt.Println(t1) // 在未赋值时默认值 { 0 }
	t1.Name = "郝军"
	t1.Age = 30
	t1.School = "商洛学院"
	fmt.Println(t1)
}
```

#### 方式2：

```go
package main

import "fmt"

// Teacher 定义老师结构体，将老师的各个属性，统一放入结构体中管理
type Teacher struct {
	// 变量名大写外界可以访问这个属性
	Name   string
	Age    int
	School string
}

func main() {
	var t Teacher = Teacher{"苏晨龙", 31, "商洛学院"}
	fmt.Println(t)
}
```

#### 方式3：返回结构体指针

```go
package main

import "fmt"

// Teacher 定义老师结构体，将老师的各个属性，统一放入结构体中管理
type Teacher struct {
	// 变量名大写外界可以访问这个属性
	Name   string
	Age    int
	School string
}

func main() {
	var t *Teacher = new(Teacher)
	// t是指针，t其实指向的就是地址，应该给这个地址指向的对象的字段赋值
	(*t).Name = "张拓"
	(*t).Age = 19
	t.School = "商洛学院"
	// *的作用，根据地址取值
	// 为了符合习惯，go提供了简化的赋值方式，go编译器底层对t.School转化，实际上还是(*t).School = "商洛学院"
	fmt.Println(t)
}
```

#### 方式4：返回结构体指针

```go
package main

import "fmt"

// Teacher 定义老师结构体，将老师的各个属性，统一放入结构体中管理
type Teacher struct {
	// 变量名大写外界可以访问这个属性
	Name   string
	Age    int
	School string
}

func main() {
	var t *Teacher = &Teacher{}
	(*t).Name = "张拓"
	(*t).Age = 19
	t.School = "商洛学院"
	fmt.Println(t)
}
```

### 4、结构体之间的转换

1、结构体是用户单独定义的类型，和其他类型转换时需要有完全相同的字段(名字、个数和类型)

```go
package main

import "fmt"

type Student struct {
	Age int
}

type Person struct {
	Age int
}

func main() {
	var s Student
	var p Person = Person{10}
	s = Student(p)
	fmt.Println(s)
	fmt.Println(p)
}
```

![image-20240926165551065](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240926165551065.png)

2、结构体进行type重新定义(相当于取别名)，Golang认为是新的数据类型，但是相互间可以强制转换

```go
package main

import "fmt"

type Student struct {
	Age int
}
type Stu Student

func main() {
	var s1 Student = Student{10}
	var s2 Stu
	s2 = Stu(s1)
	fmt.Println(s1)
	fmt.Println(s2)
}
```

![image-20240926173203690](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240926173203690.png)

### 5、方法的引入

> 1、方法是作用在指定的数据类型上、和指定的数据类型绑定、因此自定义类型、都可以有方法，而不仅仅是struct
>
> 2、方法的声明和调用格式
>
> 声明
>
> ```go
> type A struct {
>  Num int
> }
> 
> func (a A) test(){
>  fmt.Println(a.Num)
> }
> ```
>
> 调用
>
> var a A
>
> a.test()
>
> 注意：
>
> func(a A) test()相当于A结构体有一个方法叫test
>
> (a A)体现方法test和结构体A绑定关系
>
> 3、代码层面
>
> ```go
> package main
> 
> import "fmt"
> 
> // Person 定义Person结构体
> type Person struct {
> 	Name string
> }
> 
> // 给Person结构体绑定方法test
> func (p Person) test() { // 参数名字随便起
> 	fmt.Println(p.Name)
> }
> func main() {
> 	// 创建结构体对象
> 	var p Person
> 	p.Name = "张拓"
> 	p.test()
> }
> ```
>
> 注意
>
> test方法中参数的名字随意起
>
> 结构体Person和test方法绑定，调用test方法必须使用指定的类型Person
>
> 如果其他类型变量调用test方法一定会报错
>
> 结构体对象传入test方法中，值传递，和函数参数传递一致
>
> ![image-20240927101636726](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927101636726.png)

### 6、方法的注意事项

1、结构体类型是值类型，在方法调用中，遵守值类型的传递机制，是值拷贝传递方式

![image-20240927103624436](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927103624436.png)

2、如希望在方法中修改结构体变量的值，可以通过结构体指针的方式来处理

```go
package main

import "fmt"

// Person 定义Person结构体
type Person struct {
	Name string
}

// 给Person结构体绑定方法test
func (p *Person) test() { // 参数名字随便起
	(*p).Name = "苏晨龙"
	fmt.Println((*p).Name)
}
func main() {
	// 创建结构体对象
	var p Person
	p.Name = "张拓"
	(&p).test()
	fmt.Println(p.Name)
}
```

![image-20240927140915322](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927140915322.png)

3、Golang中的方法作用在指定类型上的，和指定的数据类型绑定，因此自定义类型都可以有方法，而不仅仅是struct，比如int、float32都可以有方法

```go
package main

import "fmt"

// integer 定义integer
type integer int

// 给integer绑定print方法
func (i integer) print() {
	i = 30
	fmt.Println("i= ", i)
}

// 给integer绑定change方法
func (i *integer) change() {
	*i = 30
	fmt.Println("i= ", *i)
}
func main() {
	var i integer = 20
	i.print()
	i.change()
	fmt.Println(i)
}
```

![image-20240927142140376](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927142140376.png)

4、方法的访问范围控制的规则和函数一样，方法名首字母小写，只能在本包访问，方法首字母大写，可以在本包和其他包访问

5、如果一个类型实现了String()这个方法，那么fmt.Println默认会调用这个变量的String()进行输出

```go
package main

import "fmt"

type Student struct {
	Name string
	Age  int
}

func (s *Student) String() string {
	str := fmt.Sprintf("Name = %v , Name = %v", s.Name, s.Age)
	return str
}
func main() {
	stu := Student{
		Name: "张拓",
		Age:  29,
	}
	// 传入地址，如果绑定了String方法就会自动调用
	fmt.Println(&stu)
}
```

![image-20240927143630773](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927143630773.png)

### 7、方法和函数的区别

1、绑定指定类型

方法：需要绑定指定数据类型

函数：不需要绑定数据类型

2、调用方式不一样

函数的调用方式：函数名(实参列表)

方法的调用方式：变量.方法名(实参列表)

```go
package main

import "fmt"

type Student struct {
	Name string
}

// 定义方法
func (s Student) test01() {
	fmt.Println(s.Name)
}

// 定义函数
func hanshu(s Student) {
	fmt.Println(s.Name)
}
func main() {
	// 函数调用
	var s Student = Student{"郝军"}
	hanshu(s)

	// 方法调用
	s.test01()
}
```

![image-20240927145814405](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927145814405.png)

3、对于函数来说，参数类型对应是什么就要传入什么

```go
package main

import "fmt"

type Student struct {
	Name string
}

// 定义函数
func method01(s Student) {
	fmt.Println(s.Name)
}
func method02(s *Student) {
	fmt.Println((*s).Name)
}
func main() {
	// 函数调用
	var s Student = Student{"郝军"}
	method01(s)
	//method01(&s)错误
	//method02(s)错误
	method02(&s)
}
```

![image-20240927150237206](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927150237206.png)

4、对于方法来说，接收者位值类型，可以传入指针类型，接收者为指针类型，可以传入值类型

```go
package main

import "fmt"

type Student struct {
	Name string
}

// 定义函数
func method01(s Student) {
	fmt.Println(s.Name)
}
func method02(s *Student) {
	fmt.Println((*s).Name)
}

// 定义方法
func (s Student) test01() {
	fmt.Println(s.Name)
}
func (s *Student) test02() {
	fmt.Println((*s).Name)
}
func main() {
	var s Student = Student{"张拓"}
	s.test01()
	(&s).test01()// 虽然是指针类型调用，但是传递还是按照值传递的形式

	(&s).test02()
	s.test02() // 等价
}
```

![image-20240927150646877](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927150646877.png)

### 8、创建结构体实例时指定字段值

1、方式1：按照顺序赋值操作(缺点：必须按照顺序有局限性)

2、方式2：按照指定类型

3、方式3：想要返回结构体的指针类型

```go
package main

import "fmt"

type Student struct {
	Name string
	Age  int
}

func main() {
	// 方式1：按照顺序赋值操作(缺点: 必须按照顺序有局限性)
	var s1 Student = Student{"张拓", 99}
	fmt.Println(s1)
	// 方式2：按照指定类型
	var s2 Student = Student{
		Name: "郝军",
		Age:  99,
	}
	fmt.Println(s2)
	// 方式3：想要返回结构体的指针类型
	var s3 *Student = &Student{"苏晨龙", 100}
	fmt.Println(s3)
	var s4 *Student = &Student{
		Name: "郝军",
		Age:  99,
	}
	fmt.Println(s4)
}

```

![image-20240927151532176](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927151532176.png)

### 9、夸包创建结构体实例

1、创建不同的包

![image-20240927154053541](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927154053541.png)

2、student.go

```go
package model

type Student struct {
	Name string
	Age  int
}
```

3、main.go

```go
package main

import (
	"fmt"
	"go-start/testproject01/unit10/demo11/model"
)

func main() {
	// 跨包创建结构体Student实例
	//var s model.Student = model.Student{"郝军", 19}
	s := model.Student{Name: "郝军", Age: 19}
	fmt.Println(s)
}
```

![image-20240927154147802](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927154147802.png)

发现：如果结构体首字母大写，别的包可以访问，首字母小写不行

解决：结构体字母小写，跨包访问没问题：----> 工厂模式

```go
package model

type student struct {
	Name string
	Age  int
}

// 工厂模式
func NewStudent(n string, a int) *student {
	return &student{n, a}
}
```

```go
package main

import (
	"fmt"
	"go-start/testproject01/unit10/demo11/model"
)

func main() {
	s := model.NewStudent("苏晨龙", 20)
	fmt.Println(*s)
}
```

![image-20240927154644211](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927154644211.png)

### 10、封装

1、什么是封装

封装(encapsulation)就是把抽象出的字段和对字段的操作封装在一起，数据被保护在内部，程序的其他包只有通过被授权的操作方法，才能对字段操作

2、封装的好处

1）隐藏实现细节

2）可以对数据进行验证，保证安全合理

3、Golang中如何实现封装

1）建议将结构体，字段(属性)的首字母小写(求他包不能使用，类似private，实际开发不小写也可能，封装没有那么严格)

2）给结构体所在包提供一个工厂模式的函数，首字母大写(类似一个构造函数)

3）提供一个首字母大写的set方法，用于对属性判断并赋值

func (var 结构体类型名)SetXxx(参数列表){

​	// 加入数据验证的业务逻辑

​	var.Age=参数

}

4）提供一个首字母大写的Get方法，用于获取属性的值

func (var 结构体类型名)GetXxx() (返回值列表){

​	// 加入数据验证的业务逻辑

​	return var.字段

}

4、代码实现

![image-20240927163111354](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927163111354.png)

```go
package model

import "fmt"

type person struct {
	Name string
	age  int // 其他包不能直接访问
}

// 定义工厂模式的函数，相当于构造器
func NewPerson(name string) *person {
	return &person{
		Name: name,
	}
}

// SetAge 定义Set和Get方法，对age字段进行封装，因为在方法中可以加一系列的限制操作，确保被封装字段的安全合理性
func (p *person) SetAge(age int) {
	if age > 0 && age < 150 {
		p.age = age
	} else {
		fmt.Println("对不起，你传入的年龄范围不正确")
	}
}

func (p person) GetAge() int {
	return p.age
}
```

```go
package main

import (
	"fmt"
	"go-start/testproject01/unit10/demo12/model"
)

func main() {
	// 创建person结构体示例
	p := model.NewPerson("张拓")
	p.SetAge(20)
	fmt.Println(p.Name)
	fmt.Println(p.GetAge())
	fmt.Println(*p)
}
```

![image-20240927163145904](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927163145904.png)

### 11、继承的引入

1、继承的引入

当多个结构体存在相同的属性(字段)和方法时，可以从这些结构体中抽象结构体，在该结构体中定义这些相同的属性和方法，其他的结构体不需要重新定义这些属性和方法，只需嵌套一个匿名结构体即可，也就是说，在Golang中，如果一个struct嵌套了另一个匿名结构体，那么这个结构体可以直接访问匿名结构体的字段和方法，从而实现继承特性

![image-20240927163830373](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927163830373.png)

2、代码引入

```go
package main

import "fmt"

// Animal 定义动物结构体struct
type Animal struct {
	Age    int
	Weight float32
}

// Shout 给Animal绑定方法，喊叫
func (an *Animal) Shout() {
	fmt.Println("我可以大声喊叫")
}

// ShowInfo 给Animal绑定方法，自我展示
func (an *Animal) ShowInfo() {
	fmt.Printf("动物的年龄是: %v , 动物的体重是: %v \n", an.Age, an.Weight)
}

// Cat 定义Cat结构体
type Cat struct {
	// 为了复用性，体现继承思维，嵌入匿名结构体，将Animal中的字段和方法达到服用
	Animal
}

// 给Cat绑定挠人的方法
func (c *Cat) scratch() {
	fmt.Println("我是小猫，我可以挠人")
}
func main() {
	// 创建Cat结构体实例
	cat := &Cat{}
	cat.Animal.Age = 3
	cat.Animal.Weight = 10.6
	cat.Animal.Shout()
	cat.Animal.ShowInfo()
	cat.scratch()
}
```

![image-20240927165105514](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927165105514.png)

3、继承的有点

提高代码的复用性、扩展性

### 12、继承的注意事项

1、结构体可以使用嵌套匿名结构体所有的字段和方法，即首字母大写或者小写的字段、方法都可以使用

```go
package main

import "fmt"

// Animal 定义动物结构体struct
type Animal struct {
	Age    int
	weight float32
}

// Shout 给Animal绑定方法，喊叫
func (an *Animal) Shout() {
	fmt.Println("我可以大声喊叫")
}

// ShowInfo 给Animal绑定方法，自我展示
func (an *Animal) showInfo() {
	fmt.Printf("动物的年龄是: %v , 动物的体重是: %v \n", an.Age, an.weight)
}

// Cat 定义Cat结构体
type Cat struct {
	// 为了复用性，体现继承思维，嵌入匿名结构体，将Animal中的字段和方法达到服用
	Animal
}

// 给Cat绑定挠人的方法
func (c *Cat) scratch() {
	fmt.Println("我是小猫，我可以挠人")
}
func main() {
	// 创建Cat结构体实例
	cat := &Cat{}
	cat.Animal.Age = 3
	cat.Animal.weight = 10.6
	cat.Animal.Shout()
	cat.Animal.showInfo()
	cat.scratch()
}
```

2、匿名结构体字段访问可以简化

![image-20240927165615541](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927165615541.png)

等价于

![image-20240927165629511](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927165629511.png)

```go
package main

import "fmt"

// Animal 定义动物结构体struct
type Animal struct {
	Age    int
	weight float32
}

// Shout 给Animal绑定方法，喊叫
func (an *Animal) Shout() {
	fmt.Println("我可以大声喊叫")
}

// ShowInfo 给Animal绑定方法，自我展示
func (an *Animal) showInfo() {
	fmt.Printf("动物的年龄是: %v , 动物的体重是: %v \n", an.Age, an.weight)
}

// Cat 定义Cat结构体
type Cat struct {
	// 为了复用性，体现继承思维，嵌入匿名结构体，将Animal中的字段和方法达到服用
	Animal
}

// 给Cat绑定挠人的方法
func (c *Cat) scratch() {
	fmt.Println("我是小猫，我可以挠人")
}
func main() {
	// 创建Cat结构体实例
	cat := &Cat{}
	cat.Age = 3
	cat.weight = 10.6
	cat.Shout()
	cat.showInfo()
	cat.scratch()
}
```

cat.Age    cat对应的结构体中找是否有Age字段，如果有直接使用，没有就去找嵌入的结构体类型中的Age

3、当结构体和匿名结构体有相同的字段或者方法时，编译器采用就近原则访问，如希望访问匿名结构体的字段和方法，可以通过匿名结构体名来区分

```go
package main

import "fmt"

// Animal 定义动物结构体struct
type Animal struct {
	Age    int
	weight float32
}

// Shout 给Animal绑定方法，喊叫
func (an *Animal) Shout() {
	fmt.Println("我可以大声喊叫")
}

// ShowInfo 给Animal绑定方法，自我展示
func (an *Animal) showInfo() {
	fmt.Printf("动物的年龄是: %v , 动物的体重是: %v \n", an.Age, an.weight)
}

// Cat 定义Cat结构体
type Cat struct {
	// 为了复用性，体现继承思维，嵌入匿名结构体，将Animal中的字段和方法达到服用
	Animal
	Age int
}

// 给Cat绑定挠人的方法
func (c *Cat) scratch() {
	fmt.Println("我是小猫，我可以挠人")
}

// ShowInfo 给Cat绑定方法，自我展示
func (c *Cat) showInfo() {
	fmt.Printf("~~~~~~动物的年龄是: %v , 动物的体重是: %v \n", c.Age, c.weight)
}
func main() {
	// 创建Cat结构体实例
	cat := &Cat{}
	cat.Age = 3
	cat.weight = 10.6
	cat.Shout()
	cat.showInfo()
	cat.scratch()
}
```

![image-20240927170200274](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927170200274.png)

4、Golang中支持多继承：如一个结构体嵌套了多个匿名结构体，那么改结构体可以直接访问嵌套的匿名结构体的字段和方法，从而实现多重继承，为了代码的简洁性，建议不适用多重继承

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
}
type C struct {
	A
	B
}

func main() {
	// 构建C结构体实例
	c := C{
		A: A{10, "aaa"},
		B: B{20, "bbb"},
	}
	fmt.Println(c)
}
```

![image-20240927170856745](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927170856745.png)

5、如嵌入的匿名结构体有相同的字段名或者方法名，则在访问时，需要通过匿名结构体类型名来区分

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
	a int
}
type C struct {
	A
	B
}

func main() {
	// 构建C结构体实例
	c := C{
		A: A{10, "aaa"},
		B: B{20, "bbb", 30},
	}
	fmt.Println(c)
	fmt.Println(c.b)
	fmt.Println(c.d)
	fmt.Println(c.B.a)
}
```

![image-20240927171058194](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927171058194.png)

6、结构体的匿名字段可以是基本数据类型

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
	a int
}
type C struct {
	A
	B
	int
}

func main() {
	// 构建C结构体实例
	c := C{A{10, "aaa"}, B{20, "bbb", 30}, 999}
	fmt.Println(c)
	fmt.Println(c.b)
	fmt.Println(c.d)
	fmt.Println(c.B.a)
	fmt.Println(c.int)
}
```

![image-20240927171305769](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927171305769.png)

7、嵌套匿名结构体后，也可以在创建结构体变量是，直接指定各个匿名结构体字段的值

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
	a int
}
type C struct {
	A
	B
	int
}

func main() {
	// 构建C结构体实例
	c := C{
		A{
			a: 10,
			b: "aaa",
		},
		B{
			c: 20,
			d: "bbb",
			a: 40,
		},
		999,
	}
	fmt.Println(c)
	fmt.Println(c.b)
	fmt.Println(c.d)
	fmt.Println(c.B.a)
	fmt.Println(c.int)
}
```

8、嵌入匿名结构体的指针也是可以的

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
	a int
}
type C struct {
	A
	B
	int
}
type C1 struct {
	*A
	*B
	int
}

func main() {
	// 构建C结构体实例
	//c := C{A{10, "aaa"}, B{20, "bbb", 30}, 999}
	c := C{
		A{
			a: 10,
			b: "aaa",
		},
		B{
			c: 20,
			d: "bbb",
			a: 40,
		},
		999,
	}
	fmt.Println(c)
	fmt.Println(c.b)
	fmt.Println(c.d)
	fmt.Println(c.B.a)
	fmt.Println(c.int)

	c1 := C1{&A{10, "aaa"}, &B{20, "bbb", 30}, 999}
	fmt.Println(c1)
	fmt.Println(*c1.A)
	fmt.Println(*c1.B)
}
```

![image-20240927172244603](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927172244603.png)

9、结构体的字段可以是结构体类型的(组合模式)

```go
package main

import "fmt"

type A struct {
	a int
	b string
}

type B struct {
	c int
	d string
	a int
}
type C struct {
	A
	B
	int
}
type C1 struct {
	*A
	*B
	int
}

type D struct {
	a int
	b string
	c B // 组合模式
}

func main() {
	d := D{10, "nnn", B{77, "sss", 11}}
	fmt.Println(d)
	fmt.Println(d.c.d)
}
```

![image-20240927172533535](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927172533535.png)

### 13、接口的引入

1、代码入门

```go
package main

import "fmt"

// SayHello 接口的定义: 定义规则、定义规范、定义某种能力
type SayHello interface {
	// 声明没有实现的方法
	sayHello()
}

// Chinese 接口的实现: 定义一个结构体
// 中国人
type Chinese struct {
}

// 实现接口的方法  具体的实现
func (person Chinese) sayHello() {
	fmt.Println("你好")
}

// American A 接口的实现: 定义一个结构体
// 美国人
type American struct {
}

// American 实现接口的方法  具体的实现
func (person American) sayHello() {
	fmt.Println("hi")
}

// 定义一个函数: 专门用来各国人打招呼的函数，接受具备SayHello接口的能力的变量
func greet(s SayHello) {
	s.sayHello()
}
func main() {
	// 创建中国人实例
	c := Chinese{}
	// 创建美国人实例
	a := American{}

	// 美国人打招呼
	greet(a)
	// 中国人打招呼
	greet(c)
}
```

![image-20240927175437454](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240927175437454.png)

2、总结

1）接口中可以定义一组方法，但不需要具体实现，不需要方法体，并且接口中不能包含任何变量。到某个自定义类型要使用的时候(实现接口的时候)再根据具体情况把这些方法具体实现出来

2）实现接口要实现所有的方法才是实现

3）Golang中的接口不需要显示的实现接口，Golang中没有implement关键字(Golang中实现接口是基于方法的，不是基于接口的)

例如：

A接口a,b方法

B接口a。b方法

C结构体实现了a，b方法，那么C实现了A接口，也可以说实现了B接口(只要实现全部方法即可，和实际接口耦合性很低)

4）接口的目的是为了定义规范，具体由别人来实现即可

### 14、接口的注意事项

1）接口本身不能创建实例，但是可以指向一个实现了改接口的自定义类型的变量

![image-20240929092753902](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929092753902.png)

2）只要是自定义数据类型，就可以实现接口，不仅仅是结构体类型

![image-20240929093351944](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929093351944.png)

3）一个自定义类型可以实现多个接口

```go
package main

import "fmt"

type Ainterface interface {
	a()
}

type Binterface interface {
	b()
}

type Stu struct {
}

func (s Stu) a() {
	fmt.Println("aaaa")
}

func (s Stu) b() {
	fmt.Println("bbbb")
}
func main() {
	var s Stu
	var a Ainterface = s
	var b Binterface = s
	a.a()
	b.b()
}
```

![image-20240929093837179](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929093837179.png)

4）一个接口(比如A接口)可以继承多个别的接口(比如B，c接口)，这时如果要实现A接口，也必须将B，c接口的方法全部实现

```go
package main

import "fmt"

type Cinterface interface {
	c()
}

type Binterface interface {
	b()
}

type Ainterface interface {
	a()
	Binterface
	Cinterface
}

type Stu struct {
}

func (s Stu) a() {
	fmt.Println("a")
}

func (s Stu) b() {
	fmt.Println("b")
}
func (s Stu) c() {
	fmt.Println("c")
}
func main() {
	var s Stu
	var a Ainterface = s
	a.a()
	a.b()
	a.c()
}
```

![image-20240929094837346](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929094837346.png)

5）interface类型默认是一个指针(引用类型)，如果没有对interface初始化就使用，会输出nil

6）空接口没有任何方法，所以可以理解成所有类型都实现了空接口，也可以理解成我们可以把一个变量赋值给空接口

![image-20240929095201895](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929095201895.png)

### 15、多态

1）基本介绍

变量(实例)具有多种形态，面向对象的第三大特征。在Go中，多态特征是通过接口实现的，可以按照统一的接口来调用不同的实现，这时接口变量就呈现不同的形态

2）案例

![image-20240929134748520](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929134748520.png)

3）接口体现多态特征

* 多态参数：s叫多态参数

![image-20240929134807982](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929134807982.png)

* 多态数组

比如：定义SayHello数组，存放中国人结构体、美国人结构体

![image-20240929135050298](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929135050298.png)

### 16、断言

1）什么是断言

Go语言里面有一个语法，可以直接判断是否是该类型的变量，value,ok=element.(T)，这里value就是变量的值，ok是一个bool类型，element是interface变量，T是断言的类型

2）案例引入

```go
package main

import "fmt"

// SayHello 接口的定义: 定义规则、定义规范、定义某种能力
type SayHello interface {
	// 声明没有实现的方法
	sayHello()
}

// Chinese 接口的实现: 定义一个结构体
// 中国人
type Chinese struct {
}

// 实现接口的方法  具体的实现
func (person Chinese) sayHello() {
	fmt.Println("你好")
}

// 中国人特有的方法
func (person Chinese) niuYangGe() {
	fmt.Println("东北文化-扭秧歌")
}

// American A 接口的实现: 定义一个结构体
// 美国人
type American struct {
}

// American 实现接口的方法  具体的实现
func (person American) sayHello() {
	fmt.Println("hi")
}

// 定义一个函数: 专门用来各国人打招呼的函数，接受具备SayHello接口的能力的变量
func greet(s SayHello) {
	s.sayHello()
	// 断言
	var ch Chinese = s.(Chinese) // 看s是否能够转成Chinese类型并且赋值给ch变量
	ch.niuYangGe()
}

func main() {
	// 创建中国人实例
	c := Chinese{}
	// 创建美国人实例
	//a := American{}

	// 美国人打招呼
	//greet(a)
	// 中国人打招呼
	greet(c)
}
```

解决第二个返回值问题

```go
package main

import "fmt"

// SayHello 接口的定义: 定义规则、定义规范、定义某种能力
type SayHello interface {
	// 声明没有实现的方法
	sayHello()
}

// Chinese 接口的实现: 定义一个结构体
// 中国人
type Chinese struct {
}

// 实现接口的方法  具体的实现
func (person Chinese) sayHello() {
	fmt.Println("你好")
}

func (person Chinese) niuYangGe() {
	fmt.Println("东北文化-扭秧歌")
}

// American A 接口的实现: 定义一个结构体
// 美国人
type American struct {
}

// American 实现接口的方法  具体的实现
func (person American) sayHello() {
	fmt.Println("hi")
}

// 定义一个函数: 专门用来各国人打招呼的函数，接受具备SayHello接口的能力的变量
func greet(s SayHello) {
	s.sayHello()
	// 断言
	ch, flag := s.(Chinese) // 看s是否能够转成Chinese类型并且赋值给ch变量
	if flag == true {
		ch.niuYangGe()
	} else {
		fmt.Println("美国人不会")
	}
	fmt.Println("打招呼")
}

func main() {
	// 创建中国人实例
	//c := Chinese{}
	// 创建美国人实例
	a := American{}

	// 美国人打招呼
	greet(a)
	// 中国人打招呼
	//greet(c)
}
```



![image-20240929140547607](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929140547607.png)

更简略的写法

![image-20240929140734171](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929140734171.png)



3）Type Switch的基本用法

Type Switch是Go语言中一种特殊的switch语句，他比较的是类型而不是具体的值，他判断某个接口变量的类型，然后根据具体类型在做相应的处理

```go
package main

import (
	"fmt"
)

// SayHello 接口的定义: 定义规则、定义规范、定义某种能力
type SayHello interface {
	// 声明没有实现的方法
	sayHello()
}

// Chinese 接口的实现: 定义一个结构体
// 中国人
type Chinese struct {
}

// 实现接口的方法  具体的实现
func (person Chinese) sayHello() {
	fmt.Println("你好")
}

func (person Chinese) niuYangGe() {
	fmt.Println("东北文化-扭秧歌")
}

// American A 接口的实现: 定义一个结构体
// 美国人
type American struct {
}

// American 实现接口的方法  具体的实现
func (person American) sayHello() {
	fmt.Println("hi")
}

func (person American) disco() {
	fmt.Println("野狼disco")
}

// 定义一个函数: 专门用来各国人打招呼的函数，接受具备SayHello接口的能力的变量
func greet(s SayHello) {
	s.sayHello()
	// 断言
	//ch, flag := s.(Chinese) // 看s是否能够转成Chinese类型并且赋值给ch变量
	//if flag == true {
	//	ch.niuYangGe()
	//} else {
	//	fmt.Println("美国人不会")
	//}

	// 看s是否能够转成Chinese类型并且赋值给ch变量
	//if ch, flag := s.(Chinese); flag {
	//	ch.niuYangGe()
	//} else {
	//	fmt.Println("美国人不会")
	//}

	switch s.(type) { // type属于go中的关键字，固定写法
	case Chinese:
		ch := s.(Chinese)
		ch.niuYangGe()
	case American:
		am := s.(American)
		am.disco()
	}
	fmt.Println("打招呼")
}

func main() {
	// 创建中国人实例
	c := Chinese{}
	// 创建美国人实例
	//a := American{}

	// 美国人打招呼
	//greet(a)
	// 中国人打招呼
	greet(c)
}
```

## 11、文件的操作

### 1、文件

1）文件是什么

文件时保存数据的地方，是数据源的一种，比如word文档、txt文件、excel文件、jpg文件等都是文件，文件最主要的作用就是保存数据，它既可以是保存一张图片，也可以保存视频

2）os包下的File结构体等装了对文件的操作

![image-20240929142140443](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929142140443.png)

3）File结构体-----打开文件和关闭文件

* 打开文件，用于读取：函数

![image-20240929142342109](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929142342109.png)

传入一个字符串(文件的路径)，返回的是文件的指针，和是否打开成功

* 关闭文件；方法

![image-20240929142455094](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929142455094.png)

使文件不能用于读写，他返回可能出现的错误

4）案例

```go
package main

import (
	"fmt"
	"os"
)

func main() {
	// 打开文件
	file, err := os.Open("F:\\GoProject\\workspace\\src\\go-start\\testproject01\\unit11\\demo01\\test,txt")
	if err != nil {
		fmt.Println("打开文件出错了，错误为: ", err)
	}

	// 没有出错，输出文件
	fmt.Printf("文件=%v", file)

	// 关闭文件
	err = file.Close()
	if err != nil {
		fmt.Println("文件关闭失败")
	}
}
```

![image-20240929143231773](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929143231773.png)

### 2、io的引入

1）io流对文件进行操作

![image-20240929143620498](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929143620498.png)

### 3、读取文件(一次性)

1）读取文件的内容并显示在终端(使用ioutil一次将整个文件读入到内存中，这种方式适用于文件不大的情况，相关方法和函数(ioutil.ReadFile)

![image-20240929143943261](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929143943261.png)

2）案例

```go
package main

import (
	"fmt"
	"io/ioutil"
)

func main() {
	// 在下面的程序中不需要进行Open|Close操作，因为文件的打开和关闭操作被封装在ReadFile函数内部了
	// 读取文件
	content, err := ioutil.ReadFile("F:\\GoProject\\workspace\\src\\go-start\\testproject01\\unit11\\demo02\\test,txt") // 返回内容为[]byte,err
	if err != nil {
		fmt.Println("读取出错，错误为: ", err)
	}

	// 如果读取成功，将内容显示在终端
	fmt.Printf("%v", content)
	fmt.Printf("%v", string(content))
}
```

![image-20240929144503479](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929144503479.png)

### 4、读取文件(带缓冲区)

1）读取文件的内容并显示在终端(带缓冲区的方式，4096字节)，适合读取比较大的文件,使用os.Open,file.close,bufio.NewReader(),reader.ReadString函数和方法

```go
package main

import (
	"bufio"
	"fmt"
	"io"
	"os"
)

func main() {
	// 打开文件
	file, err := os.Open("F:\\GoProject\\workspace\\src\\go-start\\testproject01\\unit11\\demo02\\test,txt")
	if err != nil {
		fmt.Println("文件打开失败,err= ", err)
	}

	// 当函数退出时，让file关闭，防止内存泄露
	defer file.Close()

	// 创建一个流
	reader := bufio.NewReader(file)
	// 读取操作
	for {
		str, err := reader.ReadString('\n')
		if err == io.EOF {
			break
		}
		fmt.Println(str)
	}
	fmt.Println("文件读取结束")
}
```

### 5、写入文件

1）打开文件操作

![image-20240929172902672](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929172902672.png)

三个参数含义

* 要打开的文件的路径
* 文件打开模式(可以利用|符号进行组合)

![image-20240929173025273](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20240929173025273.png)

* 权限控制(linux|unix系统下才生效，windows设置不生效)

案例：

```go
package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	// 写入文件操作
	// 打开文件
	file, err := os.OpenFile("./demo.txt", os.O_RDWR|os.O_APPEND|os.O_CREATE, 0666)
	if err != nil {
		fmt.Println("打开文件失败,", err)
	}
	// 及时将文件关闭
	defer file.Close()
	// 写入文件操作   io流   缓冲输出流(带缓冲区)
	writer := bufio.NewWriter(file)
	for i := 0; i < 10; i++ {
		writer.WriteString("你好 苏晨龙\n")
	}
	// 流带缓冲区，刷新数据，真正写入文件中
	writer.Flush()
}
```

### 6、文件的复制操作

```go
package main

import (
	"fmt"
	"io/ioutil"
)

func main() {
	// 定义源文件
	file1Path := "F:\\GoProject\\workspace\\src\\go-start\\testproject01\\unit11\\demo05\\demo.txt"
	// 定义目标文件
	file2Path := "F:\\GoProject\\workspace\\src\\go-start\\testproject01\\unit11\\demo05\\demo1.txt"
	// 对文件进行读取
	content, err := ioutil.ReadFile(file1Path)
	if err != nil {
		fmt.Println("读取有问题")
		return
	}
	// 写出文件
	err = ioutil.WriteFile(file2Path, content, 0666)
	if err != nil {
		fmt.Println("写出失败")
	}
}
```

## 12、协程和管道

### 1、程序、进程、线程、协程

#### 1、程序(program)

是为完成特定任务、用某种语言编写的一组指令的集合，是一段静态的代码

#### 2、进程(process)

是程序的一次执行过程、正在运行的一个程序、进程作为资源分配的单位、在内存中会为每个进程分配不同的内存区域(进程是动态的)是一个动的过程、进程的生命周期、有他自身的产生、存在和消亡的过程

#### 3、线程(thread)

进程可进一步细化为线程、是一个程序内部的一条执行路径

若一个进程同一时间并行执行多个进程，就是支持多线程的

![image-20241008162848559](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241008162848559.png)

#### 4、协程(goroutine)

又称为维线程，纤程，协程是一种用户态的轻量级线程

作用：在执行A函数的时候，可以随时中断去执行B函数，然后中断继续执行A函数(可以自动切换)，注意这一切换过程并不是函数调用(没有调用语句)，过程很像多线程、然而协程中只有一个线程在执行(协程本质是个单线程)

![image-20241008163648440](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241008163648440.png)

![image-20241008164236999](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241008164236999.png)

### 2、协程入门

#### 1、案例

请编写一个程序完成以下功能

1）在主线程中，开启一个goroutine，该goruntine每隔1秒输出"hello golang"

2）在主线程中也每隔一秒输出"hello msb"，输出10次后，退出程序

3）要求主线程和goruntine同时执行

```go
package main

import (
	"fmt"
	"strconv"
	"time"
)

func test() {
	for i := 0; i < 10; i++ {
		fmt.Println("hello golang + " + strconv.Itoa(i))
		// 阻塞1秒
		time.Sleep(time.Second)
	}
}
func main() { // 主线程
	go test()// 开启一个协程
	for i := 0; i < 10; i++ {
		fmt.Println("hello 张拓 + " + strconv.Itoa(i))
		// 阻塞1秒
		time.Sleep(time.Second)
	}
}
```

![image-20241009092723020](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009092723020.png)

主线程和协程执行流程

![image-20241009092954189](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009092954189.png)

### 3、主死从随：主线程结束，协程也结束

1）如果主线程退出了，即使协程没有执行完毕也会退出

2）当然协程可以在主线程没有退出前，就自己结束了，比如完成了自己的任务

```go
package main

import (
	"fmt"
	"strconv"
	"time"
)

func test() {
	for i := 0; i < 1000; i++ {
		fmt.Println("hello golang + " + strconv.Itoa(i))
		// 阻塞1秒
		time.Sleep(time.Second)
	}
}
func main() { // 主线程
	go test() // 开启一个协程
	for i := 0; i < 10; i++ {
		fmt.Println("hello 张拓 + " + strconv.Itoa(i))
		// 阻塞1秒
		time.Sleep(time.Second)
	}
}
```

![image-20241009093302669](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009093302669.png)

### 4、启动多个协程

1）案例

```go
package main

import (
	"fmt"
	"time"
)

func main() { // 主线程
	// 匿名函数+外部变量=闭包
	for i := 1; i <= 5; i++ {
		// 启动一个协程
		// 使用匿名函数，直接调用匿名函数
		go func(n int) {
			fmt.Println(n)
		}(i)
	}
	time.Sleep(time.Second)
}
```

![image-20241009094209446](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009094209446.png)

### 5、使用WaitGroup控制协程退出

1）WaitGroup的作用

WaitGroup用于等待一组线程的结束，父线程调用Add方法来设定应等待的线程数量，每个被等待的线程在结束时应调用Done方法，同时主线程可以调用Wait方法阻塞至所有线程结束。解决主线程在子协程结束后自动结束

2）主要函数

![image-20241009094744548](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009094744548.png)

3）案例

```go
package main

import (
	"fmt"
	"sync"
)

var wg sync.WaitGroup // 只定义无需赋值
func main() { // 主线程
	// 匿名函数+外部变量=闭包
	// 启动五个协程
	for i := 1; i <= 5; i++ {
		wg.Add(1) // 协程开始的时候加1操作
		go func(n int) {
			fmt.Println(n)
			wg.Done() // 协程执行完成减1
		}(i)
	}
	// 主线程一直阻塞，什么时候wg减为0就停止
	wg.Wait()
}
```

![image-20241009095858835](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009095858835.png)

2）如果忘记计数器减1操作，结合defer关键字使用

```go
package main

import (
	"fmt"
	"sync"
)

var wg sync.WaitGroup // 只定义无需赋值
func main() { // 主线程
	// 匿名函数+外部变量=闭包
	// 启动五个协程
	for i := 1; i <= 5; i++ {
		wg.Add(1) // 协程开始的时候加1操作
		go func(n int) {
			defer wg.Done() // 协程执行完成减1
			fmt.Println(n)

		}(i)
	}
	// 主线程一直阻塞，什么时候wg减为0就停止
	wg.Wait()
}
```

3）可以最开始在知道协程次数的情况下先Add操作

```go
package main

import (
	"fmt"
	"sync"
)

var wg sync.WaitGroup // 只定义无需赋值
func main() { // 主线程
	// 匿名函数+外部变量=闭包
    wg.Add(5) // 协程开始的时候加1操作
	// 启动五个协程
	for i := 1; i <= 5; i++ {
		
		go func(n int) {
			defer wg.Done() // 协程执行完成减1
			fmt.Println(n)

		}(i)
	}
	// 主线程一直阻塞，什么时候wg减为0就停止
	wg.Wait()
}
```

注意：Add中的次数与协程的次数保持一致

### 6、多个协程操作同一数据案例

```go
package main

import (
	"fmt"
	"sync"
)

var totalNum int
var wg sync.WaitGroup // 只定义无需赋值

func total() {
	defer wg.Done()
	for i := 0; i <= 10000; i++ {
		totalNum = totalNum + 1
	}
}

func sub() {
	defer wg.Done()
	for i := 0; i <= 10000; i++ {
		totalNum = totalNum - 1
	}
}

func main() { // 主线程
	wg.Add(2)
	go total()
	go sub()
	wg.Wait()
	fmt.Println(totalNum)
}
```

结果：在理论上，这个totalNum的结果应该是0，但是事实上不是

![image-20241009102159640](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009102159640.png)

问题出现的原因：

![image-20241009101934215](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009101934215.png)

解决问题：

确保一个协程在执行逻辑的时候另外的写成不执行   -------> 锁的机制---------> 加入互斥锁

```go 
package main

import (
	"fmt"
	"sync"
)

var totalNum int
var wg sync.WaitGroup // 只定义无需赋值
// 加入互斥锁
var lock sync.Mutex

func total() {
	defer wg.Done()
	for i := 0; i <= 10000; i++ {
		// 加锁
		lock.Lock()
		totalNum = totalNum + 1
		// 解锁
		lock.Unlock()
	}
}

func sub() {
	defer wg.Done()
	for i := 0; i <= 10000; i++ {
		// 加锁
		lock.Lock()
		totalNum = totalNum - 1
		// 解锁
		lock.Unlock()
	}
}

func main() { // 主线程
	wg.Add(2)
	go total()
	go sub()
	wg.Wait()
	fmt.Println(totalNum)
}
```

![image-20241009102830121](C:\Users\Administrator\Desktop\测试\go\GoLang\assets\image-20241009102830121.png)

### 7、读写锁的引入

golang中sync包实现了两种锁，Mutex(互斥锁)和RWMutex(读写锁)

1）互斥锁

其中Mutex为互斥锁，Lock()加锁，Unlock()解锁，使用Lock()加锁后，便不能再次对其进行加锁，直到利用Unlock()解锁对其解锁后，才能再次加锁，适用于读写不确定场景，即读写次数没有明显的区别，性能与效率较低

2）读写锁

RWMutex是一个读写锁，其经常用于读次数远远多于写次数的场景

在读的时候，数据之间不产生影响，写和读之间才会产生影响

3）案例

```go
package main

import (
	"fmt"
	"sync"
	"time"
)

var totalNum int
var wg sync.WaitGroup // 只定义无需赋值
// 加入读写锁
var lock sync.RWMutex

func read() {
	defer wg.Done()
	lock.RLock() // 如果只是读数据，那么这个锁不会产生影响，但是读写同时发生的时候，就会有影响
	fmt.Println("开始读取数据")
	time.Sleep(time.Second)
	fmt.Println("读取数据成功")
	lock.RUnlock()
}

func write() {
	defer wg.Done()
	lock.Lock()
	fmt.Println("开始修改数据")
	time.Sleep(time.Second * 10)
	fmt.Println("修改数据成功")
	lock.Unlock()
}

func main() { // 主线程
	wg.Add(6)
	// 启动协程------> 场合：读多写少
	for i := 0; i < 5; i++ {
		go read()
	}
	go write()
	wg.Wait()
}
```

```go
PS E:\GoProject\src\go-start\testproject01\unit12\demo05> go run .\main.go
开始读取数据
开始读取数据
读取数据成功
读取数据成功
开始修改数据
修改数据成功
开始读取数据
开始读取数据
开始读取数据
读取数据成功
读取数据成功
读取数据成功
```

### 8、管道介绍

#### 1、管道(channel)特质介绍

1）管道本质就是一个数据结构---队列

2）数据是先进先出

3）自身线程安全、多协程访问时、不需要加锁、channel本身就是线程安全的

4）管道有类型的，一个string的管道只能存放string类型数据

![image-20241011231355382](./assets/image-20241011231355382.png)

### 9、管道入门案例

1）管道的定义

var 变量名 chan 数据类型

PS1：chan管道关键字

PS2：数据类型指的是管道的类型，里面放入数据的类型，管道是有类型的，int类型的管道只能写入整数int

PS3：管道是引用类型的，必须初始化才能写入数据，即make后才能使用

2）案例

```go
package main

import "fmt"

func main() {
	// 定义一个int类型的管道
	var intChan chan int
	// 初始化管道
	intChan = make(chan int, 3)

	// 证明管道是引用类型
	fmt.Printf("intChan的值: %v\n", intChan) // 0xc0000b6080

	// 向管道存放数据
	intChan <- 10
	num := 30
	intChan <- num
	intChan <- 50
	// 注意: 不能存放大于容量的数据
	// intChan<- 90

	// 在管道中读取数据
	num1 := <-intChan
	num2 := <-intChan
	num3 := <-intChan

	fmt.Println(num1)
	fmt.Println(num2)
	fmt.Println(num3)

	// 注意: 在没有使用协程的情况下，如果管道的数据已经全部取出，再取就会报错
	num4 := <-intChan
	fmt.Println(num4)
	
	// 输出管道的长度和容量
	fmt.Printf("管道的长度是: %v , 管道的容量是: %v\n", len(intChan), cap(intChan))
}
```

![image-20241011233022074](./assets/image-20241011233022074.png)

### 10、管道的关闭

#### 1、管道的关闭

使用内置函数close可以关闭管道，当管道关闭后，就不能在向管道写数据了，但是仍然可以从该管道读取数据

![image-20241011233158285](./assets/image-20241011233158285.png)

```go
package main

import "fmt"

func main() {
	// 定义一个int类型的管道
	var intChan chan int
	// 初始化管道
	intChan = make(chan int, 3)
	// 管道中写入数据
	intChan <- 10
	intChan <- 20

	// 关闭管道
	close(intChan)

	// 再次写入数据 -----> 报错
	//intChan <- 30

	// 当管道关闭后，读取数据是可以的
	num := <-intChan
	fmt.Println(num)
}
```

![image-20241012215343835](./assets/image-20241012215343835.png)

#### 2、管道的遍历

管道支持for-range的额方式进行遍历，请注意两个细节

1）在遍历时，如果管道没有关闭，则会出现deadlock的错误

2）在遍历时，如果管道已经关闭，则会正常遍历数据，遍历完后，就会退出遍历

```go
package main

import "fmt"

func main() {
	// 定义一个int类型的管道
	var intChan chan int
	// 初始化管道
	intChan = make(chan int, 100)
	// 管道中写入数据
	for i := 1; i < 100; i++ {
		intChan <- i
	}

	// 关闭管道
	close(intChan)

	// 管道的遍历
	for v := range intChan {
		fmt.Println("value = ", v)
	}
}
```

![image-20241012220116509](./assets/image-20241012220116509.png)

### 11、协程和管道 协同工作案例

#### 1、案例需求

请完成协程和管道协同工作的案例，具体要求

1）开启一个writeData协程，向管道中写入50个整数

2）开启一个readData协程，从管道中读取writeData写入的数据

3）注意: writeData和readData操作的是同一个管道

4）主线程需要等待writeData和readData协程都完成工作才退出

#### 2、原理图分析

![image-20241012235642331](./assets/image-20241012235642331.png)

#### 3、代码

```go
package main

import (
	"fmt"
	"sync"
	"time"
)

var wg sync.WaitGroup

func writeData(intChan chan int) {
	defer wg.Done()
	for i := 1; i <= 50; i++ {
		intChan <- i
		fmt.Println("写入的数据为: ", i)
		time.Sleep(time.Second)
	}
	// 管道关闭
}

func readData(intChan chan int) {
	defer wg.Done()
	for v := range intChan {
		fmt.Println("读取的数据为: ", v)
		time.Sleep(time.Second)
	}
}
func main() {
	// 写协程和读协程共同操作同一个管道
	intChan := make(chan int, 50)

	wg.Add(2)
	// 开启读和写的协程
	go writeData(intChan)
	go readData(intChan)

	// 一直阻塞
	wg.Wait()
}
```

![image-20241012235817294](./assets/image-20241012235817294.png)

### 12、声明只读只写管道

#### 1、管道可以声明为只读或者只写性质

```go
package main

import "fmt"

func main() {
	// 默认情况下，管道是双向的
	//var intChan chan int
	// 声明为只写
	var intChan2 chan<- int // 管道具备只写性质
	intChan2 = make(chan int, 3)
	intChan2 <- 20
	//num:= <-intChan2 报错
	fmt.Println("intChan2: ", intChan2)
	// 声明为只读
	var intChan3 <-chan int
	if intChan3 != nil {
		num1 := <-intChan3
		fmt.Println("num1: ", num1)
	}
}
```

![image-20241013000555866](./assets/image-20241013000555866.png)

### 13、管道的阻塞

1）当管道只写入数据，不读取数据，就会出现阻塞

2）写的快，读的慢，不会出现阻塞问题

### 14、select功能

1）select功能，解决多个管道的选择问题，也可以叫多路复用，可以从多个管道中随机公平地选择一个来执行

PS：case后面必须进行的是io操作，不能是等值，随机取选择一个io操作

PS：default防止select被阻塞住，加入default

案例展示

```go
package main

import (
	"fmt"
	"time"
)

func main() {
	// 定义一个int管道
	intChan := make(chan int, 1)
	go func() {
		time.Sleep(time.Second * 1)
		intChan <- 10
	}()
	// 定义一个string管道
	stringChan := make(chan string, 1)
	go func() {
		time.Sleep(time.Second * 120)
		stringChan <- "hello"
	}()

	//fmt.Println(<-intChan) // 本身取数据就是阻塞的
	select {
	case v := <-intChan:
		fmt.Println("intChan :", v)
	case v := <-stringChan:
		fmt.Println("stringChan: ", v)
	default:
		fmt.Println("防止select阻塞")
	}
}
```

![image-20241013002232008](./assets/image-20241013002232008.png)

### 15、defer+recover机制处理错误

1）问题原因：多个协程工作，其中一个协程出现panic，导致程序崩溃

2）解决办法：利用defer+recover捕获panic进行处理，即使协程出现 问题，主线程仍然不受影响可以继续执行

3）案例

```go
package main

import (
	"fmt"
	"time"
)

// 输出数字
func printNum() {
	for i := 1; i <= 10; i++ {
		fmt.Println(i)
	}
}

// 除法操作
func devide() {
	defer func() {
		err := recover()
		if err != nil {
			fmt.Println("devide出现错误: ", err)
		}
	}()
	num1 := 10
	num2 := 0
	result := num1 / num2
	fmt.Println(result)
}
func main() {
	go printNum()
	go devide()
	time.Sleep(time.Second * 5)
}
```

![image-20241013111919184](assets/image-20241013111919184.png)

## 13、网络编程

### 1、网络编程引入

1）网络编程

把分布在不同地区的计算机与专门的外部设备用通信线路互连成一个规模大、功能强的网络系统，从而使众多计算机可以方便地互相传递信息、共享硬件、软件、数据信息等

设备之间在网络中进行数据传输，发送|接收数据

![image-20241013112216712](assets/image-20241013112216712.png)

2）通信的两个重要的要素：IP+PORT

![image-20241013112338174](assets/image-20241013112338174.png)

3）设备之间进行传输的时候，必须遵守一定的规则------> 通信协议

![image-20241013112449349](assets/image-20241013112449349.png)

![image-20241013112517577](assets/image-20241013112517577.png)

![image-20241013112603569](assets/image-20241013112603569.png)

![image-20241013112631493](assets/image-20241013112631493.png)

![image-20241013112641068](assets/image-20241013112641068.png)

### 2、基于tcp协议的网络 通信

#### 1、创建客户端

1）调用Dial函数，net包下

![image-20241013113147402](assets/image-20241013113147402.png)

2）代码

```go
// -------------------------------------------
// Package    : client
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 11:29
// -------------------------------------------

package main

import (
	"fmt"
	"net"
)

func main() {
	// 打印启动信息
	fmt.Println("客户端启动...")

	// 调用Dial函数；参数需要指定tcp协议，指定服务器端的IP+PORT
	conn, err := net.Dial("tcp", "127.0.0.1:8888")
	if err != nil {
		fmt.Println("客户端连接失败，错误原因是: ", err)
		return
	}
	fmt.Println("客户端连接成功, conn: ", conn)
}
```

#### 2、创建服务器端

1）进行监听，listen在net包

![image-20241013113652646](assets/image-20241013113652646.png)

2）代码

```go
// -------------------------------------------
// Package    : server
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 11:35
// -------------------------------------------

package main

import (
	"fmt"
	"net"
)

func main() {
	// 打印服务器端启动信息
	fmt.Println("服务器端启动了...")

	// 进行监听
	listen, err := net.Listen("tcp", "127.0.0.1:8888")
	if err != nil {
		fmt.Println("监听失败，err: ", err)
		return
	}
	// 监听成功后
	// 等待客户端的连接
	for {
		conn, err2 := listen.Accept()
		if err2 != nil {
			fmt.Println("客户端等待连接失败，err2: ", err2)
		} else {
			fmt.Println("等待连接成功，con=%v , 接收到的客户端信息：%v\n", conn, conn.RemoteAddr().String())
		}
	}
}
```

![image-20241013114322700](assets/image-20241013114322700.png)

![image-20241013114336090](assets/image-20241013114336090.png)

#### 3、发送终端数据

1）客户端发送数据

```go
// -------------------------------------------
// Package    : client
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 11:29
// -------------------------------------------

package main

import (
	"bufio"
	"fmt"
	"net"
	"os"
)

func main() {
	// 打印启动信息
	fmt.Println("客户端启动...")

	// 调用Dial函数；参数需要指定tcp协议，指定服务器端的IP+PORT
	conn, err := net.Dial("tcp", "127.0.0.1:8888")
	if err != nil {
		fmt.Println("客户端连接失败，错误原因是: ", err)
		return
	}
	fmt.Println("客户端连接成功, conn: ", conn)

	// 通过客户端发送单行数据，然后退出
	reader := bufio.NewReader(os.Stdin) // os.Stdin代表终端标准输入
	// 从终端读取一行用户输入的信息
	str, err := reader.ReadString('\n')
	if err != nil {
		fmt.Println("终端输入失败，err: ", err)
	}

	// 将str数据发送给服务器
	n, err := conn.Write([]byte(str))
	if err != nil {
		fmt.Println("连接失败，err: ", err)
	}
	fmt.Printf("终端数据通过客户端发送成功，一共发送了%d字节的数据，并退出", n)
}
```

2）服务器端接收数据

```go
// -------------------------------------------
// Package    : server
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 11:35
// -------------------------------------------

package main

import (
	"fmt"
	"net"
)

func process(conn net.Conn) {
	// 连接用完要关闭
	defer conn.Close()

	for {
		// 创建一个切片，将读取的数据放入切片
		buf := make([]byte, 1024)

		// 从conn中读取数据
		n, err := conn.Read(buf)
		if err != nil {
			return
		}
		// 将读取的内容在服务器端输出
		fmt.Println(string(buf[0:n]))
	}
}
func main() {
	// 打印服务器端启动信息
	fmt.Println("服务器端启动了...")

	// 进行监听
	listen, err := net.Listen("tcp", "127.0.0.1:8888")
	if err != nil {
		fmt.Println("监听失败，err: ", err)
		return
	}
	// 监听成功后
	// 等待客户端的连接
	for {
		conn, err2 := listen.Accept()
		if err2 != nil {
			fmt.Println("客户端等待连接失败，err2: ", err2)
		} else {
			fmt.Printf("等待连接成功，con=%v , 接收到的客户端信息：%v\n", conn, conn.RemoteAddr().String())
		}
		go process(conn)
	}
}
```

3）处理结果

![image-20241013115942276](assets/image-20241013115942276.png)

![image-20241013115953561](assets/image-20241013115953561.png)

## 14、反射

### 1、反射的引入

1）反射可以做什么

* 反射可以在运行时动态获取变量的各种信息，比如变量的类型，类别等信息
* 如果是结构体变量，还可以获取到结构体本身的信息(包括结构体的字段，方法)
* 通过反射，可以修改变量的值，可以调用关联的方法
* 使用反射，需要import ("reflect")

2）反射相关的函数

1）reflect.TypeOf(变量名)，获取变量的类型，返回reflect.Type类型

2）reflect.ValueOf(变量名)，获取变量的值，返回reflect.Value类型(reflect.Value是一个结构体类型)，通过reflect.Value，可以获取到关于该变量的很多信息

![image-20241013120429808](assets/image-20241013120429808.png)

### 2、对基本数据类型反射

1）反射相关的函数

* reflect.TypeOf(变量名)，获取变量的类型，返回reflect.Type类型
* reflect.ValueOf(变量名)，获取变量的值，返回reflect.Value类型(reflect.Value是一个结构体类型)，通过reflect.Value，可以获取到关于该变量的很多信息

2）代码

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 利用一个函数，函数内的参数定义为空接口
func testReflect(i interface{}) { // 空接口没有任何方法，所以可以理解成所有类型都实现了空接口，也可以理解成我们可以把一个变量赋值给空接口
	// 1. 调用TypeOf函数，返回reflect.Type类型数据
	reType := reflect.TypeOf(i)
	fmt.Println("reType:", reType)
	fmt.Printf("reType的具体类型是: %T\n", reType)
	// 2. 调用ValueOf函数，返回reflect.Value类型数据
	reValue := reflect.ValueOf(i)
	fmt.Println("reValue:", reValue)
	fmt.Printf("reValue的具体类型是: %T\n", reValue)

	// num1:=100
	// 如果真想获取reValue的数值，要调用Int()方法，返回v持有的有符号整数
	num2 := 80 + reValue.Int()
	fmt.Println(num2)

	// reValue转成空接口
	i2 := reValue.Interface()
	// 类型断言
	n := i2.(int)
	n2 := n + 30
	fmt.Println(n2)
}
func main() {
	// 对基本数据类型进行反射
	// 定义一个基本数据类型
	var num int = 100
	testReflect(num)
}
```

![image-20241013122333609](assets/image-20241013122333609.png)

### 3、对结构体进行反射

1）反射的函数

* reflect.TypeOf(变量名)，获取变量的类型，返回reflect.Type类型
* reflect.ValueOf(变量名)，获取变量的值，返回reflect.Value类型(reflect.Value是一个结构体类型)，通过reflect.Value，可以获取到关于该变量的很多信息

2）代码

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 利用一个函数，函数内的参数定义为空接口
func testReflect(i interface{}) { // 空接口没有任何方法，所以可以理解成所有类型都实现了空接口，也可以理解成我们可以把一个变量赋值给空接口
	// 1. 调用TypeOf函数，返回reflect.Type类型数据
	reType := reflect.TypeOf(i)
	fmt.Println("reType:", reType)
	fmt.Printf("reType的具体类型是: %T\n", reType)
	// 2. 调用ValueOf函数，返回reflect.Value类型数据
	reValue := reflect.ValueOf(i)
	fmt.Println("reValue:", reValue)
	fmt.Printf("reValue的具体类型是: %T\n", reValue)

	// reValue转成空接口
	i2 := reValue.Interface()
	// 类型断言
	n, flag := i2.(Student)
	if flag == true {
		fmt.Printf("学生的名字是: %v , 学生的年龄是: %v\n", n.Name, n.Age)
	}
}

// 定义学生结构体
type Student struct {
	Name string
	Age  int
}

func main() {
	// 对结构体类型进行反射
	// 定义结构体实例
	str := Student{
		Name: "郝军",
		Age:  20,
	}
	testReflect(str)
}
```

![image-20241013122924182](assets/image-20241013122924182.png)

### 4、获取变量的类别：两种方式

#### 1、获取变量的类别：两种方式

1）reflect.Type.Kind()

2）reflect.Value.Kind()

#### 2、Kind的值是常量值

![image-20241013123130167](assets/image-20241013123130167.png)

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 利用一个函数，函数内的参数定义为空接口
func testReflect(i interface{}) { // 空接口没有任何方法，所以可以理解成所有类型都实现了空接口，也可以理解成我们可以把一个变量赋值给空接口
	// 1. 调用TypeOf函数，返回reflect.Type类型数据
	reType := reflect.TypeOf(i)

	// 2. 调用ValueOf函数，返回reflect.Value类型数据
	reValue := reflect.ValueOf(i)

	// 3. 获取变量的类别
	// 1) reType.Kind
	k1 := reType.Kind()
	fmt.Println(k1)
	// 2) reValue.Kind
	k2 := reValue.Kind()
	fmt.Println(k2)

	// 获取变量的类型
	// reValue转成空接口
	i2 := reValue.Interface()
	// 类型断言
	n, flag := i2.(Student)
	if flag == true {
		fmt.Printf("结构体的类型是是: %T\n", n)
	}
}

// Student 定义学生结构体
type Student struct {
	Name string
	Age  int
}

func main() {
	// 对结构体类型进行反射
	// 定义结构体实例
	str := Student{
		Name: "郝军",
		Age:  20,
	}
	testReflect(str)
}

```

![image-20241013123727490](assets/image-20241013123727490.png)

### 5、通过反射修改变量的值

#### 1、修改基本数据类型的值

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 利用一个函数，函数内的参数定义为空接口
func testReflect(i interface{}) { // 空接口没有任何方法，所以可以理解成所有类型都实现了空接口，也可以理解成我们可以把一个变量赋值给空接口
	reValue := reflect.ValueOf(i)

	// 通过SetInt()来改变值
	reValue.Elem().SetInt(40)
}
func main() {
	// 对基本数据类型进行反射
	// 定义一个基本数据类型
	var num int = 100
	testReflect(&num) // 传入指针的地址
	fmt.Println(num)
}
```

![image-20241013124505155](assets/image-20241013124505155.png)

### 6、通过反射操作结构体的属性和方法

1）代码

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 定义结构体
type Student struct {
	Name string
	Age  int
}

// Print 结构体绑定方法
func (s Student) CPrint() {
	fmt.Println("调用了CPrint()方法")
	fmt.Println("学生的名字是: ", s.Name)
}

func (s Student) AGetSum(n1, n2 int) int {
	fmt.Println("调用了AGetSum()方法")
	return n1 + n2
}

func (s Student) BSet(name string, age int) {
	s.Name = name
	s.Age = age
}

// TestStudentStruct 定义函数操作结构体进行反射操作
func TestStudentStruct(a interface{}) {
	// a转成reflect.Value类型
	val := reflect.ValueOf(a)
	fmt.Println(val)

	// 通过reflect.Value类型操作结构体内部字段
	n1 := val.NumField()
	fmt.Println(n1)
	// 遍历获取具体字段
	for i := 0; i < n1; i++ {
		fmt.Printf("第%d个字段的值是: %v\n", i, val.Field(i))
	}
	// 通过reflect.Value类型操作结构体内部方法
	n2 := val.NumMethod()
	fmt.Println(n2)

	// 调用CPrint()方法
	// 调用方法，方法的首字母必须大写才能有对应的反射的访问权限
	// 方法的顺序按照ASCII的顺序排列的
	val.Method(2).Call(nil)

	// 调用AGetSum()方法
	// 定义Value的切片
	var params []reflect.Value
	params = append(params, reflect.ValueOf(10))
	params = append(params, reflect.ValueOf(20))
	result := val.Method(0).Call(params)
	fmt.Println("AGetSum方法的返回值为: ", result[0].Int())
}
func main() {
	// 定义结构体实例
	s := Student{
		Name: "张拓",
		Age:  20,
	}

	// 调用TestStudentStruct
	TestStudentStruct(s)
}
```

![image-20241013131937719](assets/image-20241013131937719.png)

### 7、通过反射修改结构体的字段值

```go
// -------------------------------------------
// Package    : demo01
// @file      : main.go
// @author    : TianJiSheng
// @contact   : 1502844386@qq.com
// @time      : 2024/10/13 12:08
// -------------------------------------------

package main

import (
	"fmt"
	"reflect"
)

// 定义结构体
type Student struct {
	Name string
	Age  int
}

// Print 结构体绑定方法
func (s Student) CPrint() {
	fmt.Println("调用了CPrint()方法")
	fmt.Println("学生的名字是: ", s.Name)
}

func (s Student) AGetSum(n1, n2 int) int {
	fmt.Println("调用了AGetSum()方法")
	return n1 + n2
}

func (s Student) BSet(name string, age int) {
	s.Name = name
	s.Age = age
}

// TestStudentStruct 定义函数操作结构体进行反射操作
func TestStudentStruct(a interface{}) {
	// a转成reflect.Value类型
	val := reflect.ValueOf(a)
	fmt.Println(val)

	n := val.Elem().NumField()
	fmt.Println(n)

	// 修改字段的值
	val.Elem().Field(0).SetString("郝军")
}
func main() {
	// 定义结构体实例
	s := Student{
		Name: "张拓",
		Age:  20,
	}

	// 调用TestStudentStruct
	TestStudentStruct(&s)
	fmt.Println(s)
}
```

![image-20241013132333008](assets/image-20241013132333008.png)















