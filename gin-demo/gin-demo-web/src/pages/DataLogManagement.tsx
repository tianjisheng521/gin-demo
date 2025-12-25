import { useState, useEffect } from 'react'
import './Page.css'
import './DataLogManagement.css'

interface DataLog {
  id: number
  username: string
  table_name: string
  operation: string // INSERT, UPDATE, DELETE
  old_data?: string
  new_data?: string
  ip_address: string
  status: number // 1-成功 2-失败
  remark?: string
  create_time: string
}

function DataLogManagement() {
  const [logs, setLogs] = useState<DataLog[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [searchForm, setSearchForm] = useState({
    key: '',
    table_name: '',
    operation: '',
  })

  // 获取数据日志列表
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
      if (searchForm.table_name) {
        params.append('table_name', searchForm.table_name)
      }
      if (searchForm.operation) {
        params.append('operation', searchForm.operation)
      }

      // 接口路径为 /api/v1/dataLogs
      const response = await fetch(`/api/v1/dataLogs?${params.toString()}`, {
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
        console.error('获取数据日志列表失败:', data.msg || '未知错误')
        if (data.msg?.includes('404') || response.status === 404) {
          setLogs([])
          setTotal(0)
          return
        }
        alert(data.msg || '获取数据日志列表失败')
        setLogs([])
        setTotal(0)
      }
    } catch (error) {
      console.error('获取数据日志列表失败:', error)
      if (error instanceof Error && error.message.includes('404')) {
        setLogs([])
        setTotal(0)
        setLoading(false)
        return
      }
      const errorMessage = error instanceof Error ? error.message : '网络请求失败，请检查后端服务是否运行'
      console.log(`获取数据日志列表失败: ${errorMessage}`)
      setLogs([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [currentPage, pageSize, searchForm.key, searchForm.table_name, searchForm.operation])

  // 搜索
  const handleSearch = () => {
    setCurrentPage(1)
    fetchLogs()
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '', table_name: '', operation: '' })
    setCurrentPage(1)
    setTimeout(() => {
      fetchLogs()
    }, 100)
  }

  // 删除日志
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该数据日志吗？')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/dataLogs/${id}`, {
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
      alert('请选择要删除的数据日志')
      return
    }

    if (!confirm(`确定要删除选中的 ${selectedIds.length} 条数据日志吗？`)) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/dataLogs/batch', {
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
    if (!confirm('确定要清空所有数据日志吗？此操作不可恢复！')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/dataLogs/clear', {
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

  // 获取操作类型文本和样式
  const getOperationInfo = (operation: string) => {
    const op = operation?.toUpperCase()
    if (op === 'INSERT') {
      return { text: '新增', className: 'operation-insert' }
    } else if (op === 'UPDATE') {
      return { text: '更新', className: 'operation-update' }
    } else if (op === 'DELETE') {
      return { text: '删除', className: 'operation-delete' }
    }
    return { text: operation || '-', className: 'operation-other' }
  }

  // 表名选项（示例）
  const tableOptions = [
    { value: '', label: '全部表' },
    { value: 'user', label: '用户表' },
    { value: 'role', label: '角色表' },
    { value: 'menu', label: '菜单表' },
    { value: 'dept', label: '部门表' },
    { value: 'post', label: '岗位表' },
  ]

  // 操作类型选项
  const operationOptions = [
    { value: '', label: '全部操作' },
    { value: 'INSERT', label: '新增' },
    { value: 'UPDATE', label: '更新' },
    { value: 'DELETE', label: '删除' },
  ]

  // 分页计算
  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="data-log-management">
      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="用户名/表名"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            title="请输入用户名或表名"
          />
        </div>
        <div className="search-item">
          <label>表名</label>
          <select
            value={searchForm.table_name}
            onChange={(e) => setSearchForm({ ...searchForm, table_name: e.target.value })}
          >
            {tableOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="search-item">
          <label>操作类型</label>
          <select
            value={searchForm.operation}
            onChange={(e) => setSearchForm({ ...searchForm, operation: e.target.value })}
          >
            {operationOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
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
                <p>暂无数据日志数据</p>
                <p className="empty-hint">数据日志功能需要后端接口支持</p>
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
                      <th style={{ width: '120px' }}>表名</th>
                      <th style={{ width: '90px' }}>操作类型</th>
                      <th style={{ width: '200px' }}>旧数据</th>
                      <th style={{ width: '200px' }}>新数据</th>
                      <th style={{ width: '120px' }}>IP地址</th>
                      <th style={{ width: '160px' }}>备注</th>
                      <th style={{ width: '160px' }}>操作时间</th>
                      <th style={{ width: '80px' }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => {
                      const operationInfo = getOperationInfo(log.operation)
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
                          <td>{log.table_name || '-'}</td>
                          <td>
                            <span className={`operation-badge ${operationInfo.className}`}>
                              {operationInfo.text}
                            </span>
                          </td>
                          <td title={log.old_data}>
                            <span className="data-text">{log.old_data || '-'}</span>
                          </td>
                          <td title={log.new_data}>
                            <span className="data-text">{log.new_data || '-'}</span>
                          </td>
                          <td>{log.ip_address}</td>
                          <td title={log.remark}>{log.remark || '-'}</td>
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

export default DataLogManagement

