package logger

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"devops-api/common/config"

	"go.uber.org/zap"
	"go.uber.org/zap/zapcore"
)

// rotatingWriter 写入按天分割的日志文件，命名 <dir>/<prefix>-YYYY-MM-DD.log。
type rotatingWriter struct {
	dir     string
	prefix  string
	current string
	file    *os.File
	mu      sync.Mutex
}

func newRotatingWriter(dir, prefix string) (*rotatingWriter, error) {
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, fmt.Errorf("create dir %s: %w", dir, err)
	}
	w := &rotatingWriter{dir: dir, prefix: prefix}
	if err := w.rotateIfNeeded(); err != nil {
		return nil, err
	}
	return w, nil
}

func (w *rotatingWriter) rotateIfNeeded() error {
	today := time.Now().Format("2006-01-02")
	if w.file != nil && w.current == today {
		return nil
	}

	if w.file != nil {
		_ = w.file.Close()
	}

	filename := fmt.Sprintf("%s-%s.log", w.prefix, today)
	path := filepath.Join(w.dir, filename)
	f, err := os.OpenFile(path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		return fmt.Errorf("open log file %s: %w", path, err)
	}

	w.file = f
	w.current = today
	return nil
}

func (w *rotatingWriter) Write(p []byte) (int, error) {
	w.mu.Lock()
	defer w.mu.Unlock()

	if err := w.rotateIfNeeded(); err != nil {
		return 0, err
	}
	return w.file.Write(p)
}

// 使用传入的配置初始化日志（依赖注入方式）
func Init(cfg *config.Config) error {
	logDir := "log"
	errDir := filepath.Join(logDir, "err")

	// 从配置的文件名提取前缀，兼容原有 filename；默认 app。
	base := filepath.Base(cfg.Logger.Filename)
	ext := filepath.Ext(base)
	prefix := strings.TrimSuffix(base, ext)
	if prefix == "" {
		prefix = "app"
	}

	// 1. 创建编码器配置
	encoderConfig := zap.NewProductionEncoderConfig()
	encoderConfig.TimeKey = "time"
	encoderConfig.EncodeTime = timeEncoder
	encoderConfig.EncodeLevel = zapcore.CapitalLevelEncoder

	// 2. 创建编码器
	jsonEncoder := zapcore.NewJSONEncoder(encoderConfig)

	// 根据环境选择控制台编码器
	var consoleEncoder zapcore.Encoder
	if cfg.System.Model == "debug" {
		// 开发环境使用彩色输出
		devConfig := encoderConfig
		devConfig.EncodeLevel = zapcore.CapitalColorLevelEncoder
		consoleEncoder = zapcore.NewConsoleEncoder(devConfig)
	} else {
		consoleEncoder = zapcore.NewConsoleEncoder(encoderConfig)
	}

	// 3. 创建日志写入器（按天分割）
	normalWriter, err := newRotatingWriter(logDir, prefix)
	if err != nil {
		return err
	}

	errorWriter, err := newRotatingWriter(errDir, "err")
	if err != nil {
		return err
	}

	// 4. 创建写入同步器
	normalWriteSyncer := zapcore.AddSync(normalWriter)
	errorWriteSyncer := zapcore.AddSync(errorWriter)
	consoleWriteSyncer := zapcore.AddSync(zapcore.Lock(os.Stdout))

	// 5. 解析日志级别
	logLevel, err := zapcore.ParseLevel(cfg.Logger.Level)
	if err != nil {
		logLevel = zapcore.InfoLevel
	}
	atomicLevel := zap.NewAtomicLevelAt(logLevel)

	// 6. 创建核心
	cores := zapcore.NewTee(
		// 控制台输出（按配置级别）
		zapcore.NewCore(
			consoleEncoder,
			consoleWriteSyncer,
			atomicLevel,
		),

		// 普通文件日志（记录配置级别及以上）
		zapcore.NewCore(
			jsonEncoder,
			normalWriteSyncer,
			atomicLevel,
		),

		// 错误文件日志（仅记录 Error 及以上）
		zapcore.NewCore(
			jsonEncoder,
			errorWriteSyncer,
			zap.NewAtomicLevelAt(zapcore.ErrorLevel),
		),
	)

	// 7. 创建 Logger
	logger := zap.New(
		cores,
		zap.AddCaller(),                       // 添加调用者信息
		zap.AddStacktrace(zapcore.ErrorLevel), // 错误时添加堆栈跟踪
	)

	// 8. 替换全局 logger
	zap.ReplaceGlobals(logger)

	// 9. 输出初始化成功日志
	zap.L().Info("logger initialization completed",
		zap.String("level", logLevel.String()),
		zap.String("log_dir", logDir),
		zap.String("err_dir", errDir),
		zap.String("prefix", prefix),
	)

	return nil
}

func timeEncoder(t time.Time, enc zapcore.PrimitiveArrayEncoder) {
	enc.AppendString(t.Format("2006-01-02 15:04:05.000"))
}
