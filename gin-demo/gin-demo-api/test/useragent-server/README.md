# User-Agent 测试服务器

## 文件说明

- `server.go` - 服务器源代码
- `useragent-server-linux-amd64` - Linux x86_64 架构的二进制文件
- `templates/useragent.html` - HTML 模板（已打包进二进制，无需单独部署）

## 部署方式

### 1. 上传到服务器

将 `useragent-server-linux-amd64` 文件上传到服务器任意目录，例如：

```bash
# 上传到 /opt/useragent-server/
scp useragent-server-linux-amd64 user@server:/opt/useragent-server/
```

### 2. 设置执行权限

```bash
chmod +x /opt/useragent-server/useragent-server-linux-amd64
```

### 3. 运行服务器

```bash
# 直接运行（前台运行）
/opt/useragent-server/useragent-server-linux-amd64

# 后台运行
nohup /opt/useragent-server/useragent-server-linux-amd64 > /var/log/useragent-server.log 2>&1 &

# 或使用 systemd 管理（推荐）
```

### 4. 使用 systemd 管理（推荐）

创建服务文件 `/etc/systemd/system/useragent-server.service`：

```ini
[Unit]
Description=User-Agent Test Server
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/useragent-server
ExecStart=/opt/useragent-server/useragent-server-linux-amd64
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

然后启动服务：

```bash
# 重载 systemd 配置
sudo systemctl daemon-reload

# 启动服务
sudo systemctl start useragent-server

# 设置开机自启
sudo systemctl enable useragent-server

# 查看状态
sudo systemctl status useragent-server

# 查看日志
sudo journalctl -u useragent-server -f
```

## 访问地址

- **JSON 接口**: `http://服务器IP:8888/`
- **HTML 页面**: `http://服务器IP:8888/page`

## 修改端口

如果需要修改端口，编辑 `server.go` 文件中的 `port` 变量，然后重新编译：

```go
port := ":8888"  // 修改为你需要的端口
```

重新编译命令：

```bash
GOOS=linux GOARCH=amd64 go build -o useragent-server-linux-amd64 server.go
```

## 注意事项

1. 确保服务器防火墙开放 8888 端口
2. 二进制文件已包含所有依赖，无需安装 Go 环境
3. HTML 模板已打包进二进制，无需单独部署模板文件
4. 如需编译其他架构，修改 GOOS 和 GOARCH 环境变量即可

## 其他架构编译

- **Linux ARM64**: `GOOS=linux GOARCH=arm64 go build -o useragent-server-linux-arm64 server.go`
- **Linux 386 (32位)**: `GOOS=linux GOARCH=386 go build -o useragent-server-linux-386 server.go`
- **Windows**: `GOOS=windows GOARCH=amd64 go build -o useragent-server-windows-amd64.exe server.go`

