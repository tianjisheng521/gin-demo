import { useState, useEffect } from 'react'
import './Page.css'
import './LoginLogManagement.css'

interface LoginLog {
  id: number
  username: string
  ip_address: string
  login_location: string
  browser: string
  os: string
  login_status: number // 1-成功 2-失败
  message: string
  login_time: string
}

function LoginLogManagement() {
  const [logs, setLogs] = useState<LoginLog[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [searchForm, setSearchForm] = useState({
    key: '',
  })

  // 获取登录日志列表
  const fetchLogs = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      const params = new URLSearchParams()
      params.append('page', currentPage.toString())
      params.append('limit', pageSize.toString())
      if (searchForm.key) {
        params.append('key', searchForm.key)
      }

      const response = await fetch(`/api/v1/loginInfo?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      if (data.code === 0) {
        setLogs(data.data?.list || [])
        setTotal(data.data?.count || 0)
      } else {
        console.error('获取登录日志列表失败:', data.msg || '未知错误')
        alert(data.msg || '获取登录日志列表失败')
        setLogs([])
        setTotal(0)
      }
    } catch (error) {
      console.error('获取登录日志列表失败:', error)
      const errorMessage = error instanceof Error ? error.message : '网络请求失败，请检查后端服务是否运行'
      alert(`获取登录日志列表失败: ${errorMessage}`)
      setLogs([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [currentPage, pageSize, searchForm.key])

  // 搜索
  const handleSearch = () => {
    setCurrentPage(1)
    fetchLogs()
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '' })
    setCurrentPage(1)
    setTimeout(() => {
      fetchLogs()
    }, 100)
  }

  // 删除日志
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该登录日志吗？')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/loginInfo/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('删除成功')
        fetchLogs()
      } else {
        alert(data.msg || '删除失败')
      }
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败')
    }
  }

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请选择要删除的登录日志')
      return
    }

    if (!confirm(`确定要删除选中的 ${selectedIds.length} 条登录日志吗？`)) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/loginInfo/batch', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ids: selectedIds }),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('批量删除成功')
        setSelectedIds([])
        fetchLogs()
      } else {
        alert(data.msg || '批量删除失败')
      }
    } catch (error) {
      console.error('批量删除失败:', error)
      alert('批量删除失败')
    }
  }

  // 清空日志
  const handleClearAll = async () => {
    if (!confirm('确定要清空所有登录日志吗？此操作不可恢复！')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/loginInfo/clear', {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('清空成功')
        setSelectedIds([])
        fetchLogs()
      } else {
        alert(data.msg || '清空失败')
      }
    } catch (error) {
      console.error('清空失败:', error)
      alert('清空失败')
    }
  }

  // 切换选择
  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  // 全选/取消全选
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(logs.map((log) => log.id))
    } else {
      setSelectedIds([])
    }
  }

  // 格式化时间
  const formatTime = (timeStr?: string) => {
    if (!timeStr) return '-'
    const date = new Date(timeStr)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  // 获取状态文本和样式
  const getStatusInfo = (status: number) => {
    if (status === 1) {
      return { text: '成功', className: 'status-success' }
    } else {
      return { text: '失败', className: 'status-failed' }
    }
  }

  // 分页计算
  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="login-log-management">
      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="用户名/IP/登录地点"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            title="请输入用户名、IP地址或登录地点"
          />
        </div>
        <div className="search-actions">
          <button className="btn-search" onClick={handleSearch}>
            🔍 搜索
          </button>
          <button className="btn-reset" onClick={handleReset}>
            重置
          </button>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="action-bar">
        {selectedIds.length > 0 && (
          <button className="btn-danger" onClick={handleBatchDelete}>
            🗑️ 批量删除 ({selectedIds.length})
          </button>
        )}
        <button className="btn-danger" onClick={handleClearAll}>
          🗑️ 清空所有日志
        </button>
      </div>

      {/* 表格 */}
      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="log-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>
                    <input
                      type="checkbox"
                      checked={selectedIds.length === logs.length && logs.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                    />
                  </th>
                  <th style={{ width: '100px' }}>用户名</th>
                  <th style={{ width: '120px' }}>IP地址</th>
                  <th style={{ width: '140px' }}>登录地点</th>
                  <th style={{ width: '100px' }}>浏览器</th>
                  <th style={{ width: '130px' }}>操作系统</th>
                  <th style={{ width: '90px' }}>登录状态</th>
                  <th style={{ width: '160px' }}>提示消息</th>
                  <th style={{ width: '160px' }}>登录时间</th>
                  <th style={{ width: '80px' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="empty-cell">
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => {
                    const statusInfo = getStatusInfo(log.login_status)
                    return (
                      <tr key={log.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(log.id)}
                            onChange={() => handleToggleSelect(log.id)}
                          />
                        </td>
                        <td>{log.username}</td>
                        <td>{log.ip_address}</td>
                        <td>{log.login_location || '-'}</td>
                        <td>{log.browser || '-'}</td>
                        <td>{log.os || '-'}</td>
                        <td>
                          <span className={`status-badge ${statusInfo.className}`}>
                            {statusInfo.text}
                          </span>
                        </td>
                        <td>{log.message || '-'}</td>
                        <td>{formatTime(log.login_time)}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-action btn-delete"
                              onClick={() => handleDelete(log.id)}
                              title="删除"
                            >
                              删除
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>

            {/* 分页 */}
            {total > 0 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  上一页
                </button>
                <span className="page-info">
                  第 {currentPage} / {totalPages} 页，共 {total} 条
                </span>
                <button
                  className="page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  下一页
                </button>
                <select
                  className="page-size-select"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value))
                    setCurrentPage(1)
                  }}
                >
                  <option value={10}>10 条/页</option>
                  <option value={20}>20 条/页</option>
                  <option value={50}>50 条/页</option>
                  <option value={100}>100 条/页</option>
                </select>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default LoginLogManagement

