import React, { useEffect, useState, useMemo } from 'react'
import './Page.css'
import './PostManagement.css'

interface Post {
  id: number
  post_code: string
  post_name: string
  post_status: number // 1-正常 2-停用
  remark?: string
  create_time?: string
}

type PostForm = {
  id: number
  post_code: string
  post_name: string
  post_status: number
  remark: string
}

function formatTime(timeStr?: string) {
  if (!timeStr) return '-'
  const date = new Date(timeStr)
  if (Number.isNaN(date.getTime())) return timeStr
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function postStatusLabel(status: number) {
  return status === 1 ? '正常' : '停用'
}

function PostManagement() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchForm, setSearchForm] = useState({ key: '', status: '' })

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [formData, setFormData] = useState<PostForm>({
    id: 0,
    post_code: '',
    post_name: '',
    post_status: 1,
    remark: '',
  })

  const filteredPosts = useMemo(() => {
    if (!Array.isArray(posts)) return []
    const keyword = searchForm.key.trim()
    const status = searchForm.status ? Number(searchForm.status) : null
    const filtered = posts.filter((post) => {
      const matchKey = keyword ? post.post_name.includes(keyword) || post.post_code.includes(keyword) : true
      const matchStatus = status ? post.post_status === status : true
      return matchKey && matchStatus
    })
    // 前端分页
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return filtered.slice(start, end)
  }, [posts, searchForm.key, searchForm.status, currentPage, pageSize])

  const totalFiltered = useMemo(() => {
    if (!Array.isArray(posts)) return 0
    const keyword = searchForm.key.trim()
    const status = searchForm.status ? Number(searchForm.status) : null
    return posts.filter((post) => {
      const matchKey = keyword ? post.post_name.includes(keyword) || post.post_code.includes(keyword) : true
      const matchStatus = status ? post.post_status === status : true
      return matchKey && matchStatus
    }).length
  }, [posts, searchForm.key, searchForm.status])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }
      
      const response = await fetch('/api/v1/posts?page=1&limit=1000', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const data = await response.json()
      if (data.code === 0) {
        // 根据API文档，data包含list和count字段
        setPosts(Array.isArray(data.data?.list) ? data.data.list : [])
        setTotal(data.data?.count || 0)
      } else {
        setPosts([])
        setTotal(0)
        alert(data.msg || '获取岗位列表失败')
      }
    } catch (error) {
      console.error('获取岗位列表失败:', error)
      setPosts([])
      setTotal(0)
      const msg = error instanceof Error ? error.message : '网络请求失败'
      alert(`获取岗位列表失败: ${msg}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // 搜索时重置到第一页
  const handleSearch = () => {
    setCurrentPage(1)
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '', status: '' })
    setCurrentPage(1)
  }

  // 分页计算
  const totalPages = pageSize > 0 ? Math.ceil(totalFiltered / pageSize) : 1

  const handleOpenModal = (post?: Post) => {
    if (post) {
      setIsEdit(true)
      setFormData({
        id: post.id,
        post_code: post.post_code,
        post_name: post.post_name,
        post_status: post.post_status,
        remark: post.remark || '',
      })
    } else {
      setIsEdit(false)
      setFormData({
        id: 0,
        post_code: '',
        post_name: '',
        post_status: 1,
        remark: '',
      })
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      const postCode = formData.post_code.trim()
      const postName = formData.post_name.trim()
      
      if (!postCode) {
        alert('岗位编码不能为空')
        return
      }
      if (!postName) {
        alert('岗位名称不能为空')
        return
      }

      const url = '/api/v1/posts'
      const method = isEdit ? 'PUT' : 'POST'
      const payload = isEdit
        ? {
            id: formData.id,
            post_code: postCode,
            post_name: postName,
            post_status: formData.post_status,
            remark: formData.remark.trim(),
          }
        : {
            post_code: postCode,
            post_name: postName,
            post_status: formData.post_status,
            remark: formData.remark.trim(),
          }

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (data.code === 0) {
        setShowModal(false)
        await fetchPosts()
        alert(isEdit ? '修改成功' : '创建成功')
      } else {
        alert(data.msg || (isEdit ? '修改失败' : '创建失败'))
      }
    } catch (error) {
      console.error('保存岗位失败:', error)
      alert('保存失败')
    }
  }

  const handleDelete = async (post: Post) => {
    const ok = confirm(`确认删除岗位「${post.post_name}」？如有用户使用该岗位将无法删除。`)
    if (!ok) return
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }
      const response = await fetch(`/api/v1/posts/${post.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        await fetchPosts()
        alert('删除成功')
      } else {
        alert(data.msg || '删除失败')
      }
    } catch (error) {
      console.error('删除岗位失败:', error)
      alert('删除失败')
    }
  }

  return (
    <div className="post-management">
      <div className="page-header">
        <h1>岗位信息</h1>
        <p className="page-subtitle">岗位配置与人员岗位管理</p>
      </div>

      <div className="search-bar">
        <div className="search-item">
          <label>关键字</label>
          <input
            type="text"
            placeholder="岗位名称/编码"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
          />
        </div>
        <div className="search-item">
          <label>状态</label>
          <select
            value={searchForm.status}
            onChange={(e) => setSearchForm({ ...searchForm, status: e.target.value })}
          >
            <option value="">全部</option>
            <option value="1">正常</option>
            <option value="2">停用</option>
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

      <div className="action-bar">
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增岗位
        </button>
        <button className="btn-expand" onClick={fetchPosts}>
          刷新
        </button>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="post-table">
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>岗位编码</th>
                  <th style={{ width: '150px' }}>岗位名称</th>
                  <th style={{ width: '90px' }}>状态</th>
                  <th style={{ width: '200px' }}>备注</th>
                  <th style={{ width: '160px' }}>创建时间</th>
                  <th style={{ width: '120px' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.length === 0 ? (
                  <tr>
                    <td className="empty-cell" colSpan={6}>
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  filteredPosts.map((post) => (
                    <tr key={post.id}>
                      <td>{post.post_code}</td>
                      <td>{post.post_name}</td>
                      <td>
                        <span className={`status-tag status-${post.post_status}`}>
                          {postStatusLabel(post.post_status)}
                        </span>
                      </td>
                      <td className="ellipsis" title={post.remark}>
                        {post.remark || '-'}
                      </td>
                      <td>{formatTime(post.create_time)}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-action btn-edit" onClick={() => handleOpenModal(post)}>
                            编辑
                          </button>
                          <button className="btn-action btn-delete" onClick={() => handleDelete(post)}>
                            删除
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* 分页 */}
            {totalFiltered > 0 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  上一页
                </button>
                <span className="page-info">
                  第 {currentPage} / {totalPages} 页，共 {totalFiltered} 条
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

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑岗位' : '新增岗位'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>
                      岗位编码 <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.post_code}
                      onChange={(e) => setFormData({ ...formData, post_code: e.target.value })}
                      placeholder="请输入岗位编码"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      岗位名称 <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.post_name}
                      onChange={(e) => setFormData({ ...formData, post_name: e.target.value })}
                      placeholder="请输入岗位名称"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>
                      状态 <span className="required">*</span>
                    </label>
                    <select
                      value={formData.post_status}
                      onChange={(e) => setFormData({ ...formData, post_status: Number(e.target.value) })}
                    >
                      <option value={1}>正常</option>
                      <option value={2}>停用</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>备注</label>
                    <input
                      type="text"
                      value={formData.remark}
                      onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                      placeholder="请输入备注信息"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostManagement