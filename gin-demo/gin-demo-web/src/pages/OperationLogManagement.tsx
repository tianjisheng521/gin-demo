import { useState, useEffect, useCallback } from 'react'
import './Page.css'
import './OperationLogManagement.css'

interface OperationLog {
  id: number
  admin_id: number
  username: string
  method: string
  ip: string // 后端返回的是 ip，不是 ip_address
  url: string // 后端返回的是 url，不是 path
  description: string // 后端返回的是 description，对应前端的 operation
  create_time: string
}

function OperationLogManagement() {
  const [logs, setLogs] = useState<OperationLog[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [searchForm, setSearchForm] = useState({
    key: '',
  })

  // 获取操作日志列表
  const fetchLogs = useCallback(async () => {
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

      const response = await fetch(`/api/v1/operationLogs?${params.toString()}`, {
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
        console.error('获取操作日志列表失败:', data.msg || '未知错误')
        // 如果接口不存在，显示提示信息
        if (data.msg?.includes('404') || response.status === 404) {
          setLogs([])
          setTotal(0)
          return
        }
        alert(data.msg || '获取操作日志列表失败')
        setLogs([])
        setTotal(0)
      }
    } catch (error) {
      console.error('获取操作日志列表失败:', error)
      // 如果接口不存在，不显示错误提示，只显示空数据
      if (error instanceof Error && error.message.includes('404')) {
        setLogs([])
        setTotal(0)
        setLoading(false)
        return
      }
      const errorMessage = error instanceof Error ? error.message : '网络请求失败，请检查后端服务是否运行'
      // 不显示错误提示，只记录日志
      console.log(`获取操作日志列表失败: ${errorMessage}`)
      setLogs([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [currentPage, pageSize, searchForm.key])

  useEffect(() => {
    fetchLogs()
  }, [fetchLogs])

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
    if (!confirm('确定要删除该操作日志吗？')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/operationLogs/${id}`, {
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
      alert('请选择要删除的操作日志')
      return
    }

    if (!confirm(`确定要删除选中的 ${selectedIds.length} 条操作日志吗？`)) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/operationLogs/batch', {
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
    if (!confirm('确定要清空所有操作日志吗？此操作不可恢复！')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/operationLogs/clear', {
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


  // 分页计算
  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="operation-log-management">
      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="用户名/操作/路径/IP"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            title="请输入用户名、操作、路径或IP地址"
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
            {logs.length === 0 && !loading ? (
              <div className="empty-placeholder">
                <p>暂无操作日志数据</p>
                <p className="empty-hint">操作日志功能需要后端接口支持</p>
              </div>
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
                      <th style={{ width: '150px' }}>操作描述</th>
                      <th style={{ width: '90px' }}>请求方法</th>
                      <th style={{ width: '250px' }}>请求路径</th>
                      <th style={{ width: '120px' }}>IP地址</th>
                      <th style={{ width: '160px' }}>操作时间</th>
                      <th style={{ width: '80px' }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => {
                      return (
                        <tr key={log.id}>
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(log.id)}
                              onChange={() => handleToggleSelect(log.id)}
                            />
                          </td>
                          <td>{log.username || '-'}</td>
                          <td title={log.description}>{log.description || '-'}</td>
                          <td>
                            <span className={`method-badge method-${log.method?.toLowerCase()}`}>
                              {log.method || '-'}
                            </span>
                          </td>
                          <td title={log.url}>{log.url || '-'}</td>
                          <td>{log.ip || '-'}</td>
                          <td>{formatTime(log.create_time)}</td>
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
                    })}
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
          </>
        )}
      </div>
    </div>
  )
}

export default OperationLogManagement

