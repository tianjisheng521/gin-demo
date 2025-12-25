import { useState, useEffect } from 'react'
import './Page.css'
import './UserManagement.css'

interface User {
  id: number
  username: string
  nickname: string
  status: number // 1->启用，2->禁用
  post_id: number
  dept_id: number
  role_id: number
  email: string
  phone: string
  note: string
  create_time?: string
}

interface Post {
  id: number
  postName: string
}

interface Dept {
  id: number
  parent_id: number
  label: string
}

interface DeptTree {
  id: number
  parent_id: number
  dept_type: number
  dept_name: string
  dept_status: number
  children?: DeptTree[] | null
}

interface Role {
  id: number
  role_name: string
}

function UserManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [searchForm, setSearchForm] = useState({
    key: '',
    status: '',
  })
  const [formData, setFormData] = useState({
    id: 0,
    postId: 0,
    roleId: 0,
    deptId: 0,
    username: '',
    password: '',
    nickname: '',
    phone: '',
    email: '',
    note: '',
    status: 1,
  })
  const [resetPasswordData, setResetPasswordData] = useState({
    id: 0,
    password: '',
  })

  // 下拉列表数据
  const [posts, setPosts] = useState<Post[]>([])
  const [depts, setDepts] = useState<Dept[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  
  // 部门树相关
  const [deptTree, setDeptTree] = useState<DeptTree[]>([])
  const [selectedDeptId, setSelectedDeptId] = useState<number | null>(null)
  const [expandedDeptIds, setExpandedDeptIds] = useState<Set<number>>(new Set())

  // 获取岗位下拉列表
  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/posts/select', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setPosts(data.data || [])
      }
    } catch (error) {
      console.error('获取岗位列表失败:', error)
    }
  }

  // 获取部门下拉列表（用于表单选择）
  const fetchDepts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/depts/select', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setDepts(data.data || [])
      }
    } catch (error) {
      console.error('获取部门列表失败:', error)
    }
  }

  // 获取部门树（用于左侧树形展示）
  const fetchDeptTree = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch('/api/v1/depts', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setDeptTree(data.data || [])
        // 默认展开所有节点
        const allIds = new Set<number>()
        const collectIds = (nodes: DeptTree[]) => {
          nodes.forEach(node => {
            allIds.add(node.id)
            if (node.children && node.children.length > 0) {
              collectIds(node.children)
            }
          })
        }
        collectIds(data.data || [])
        setExpandedDeptIds(allIds)
      }
    } catch (error) {
      console.error('获取部门树失败:', error)
    }
  }

  // 获取角色列表（用于下拉选择）
  const fetchRoles = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/roles?page=1&limit=1000', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        // 只取启用的角色
        const enabledRoles = (data.data?.list || []).filter((role: any) => role.status === 1)
        setRoles(enabledRoles)
      }
    } catch (error) {
      console.error('获取角色列表失败:', error)
    }
  }

  // 获取用户列表
  const fetchUsers = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      // 如果选择了部门，使用部门用户接口
      if (selectedDeptId) {
        const response = await fetch(`/api/v1/depts/users?dept_id=${selectedDeptId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        if (data.code === 0) {
          let allUsers = data.data || []
          
          // 前端过滤：按关键字和状态
          if (searchForm.key) {
            const keyword = searchForm.key.toLowerCase()
            allUsers = allUsers.filter((user: User) => 
              user.username.toLowerCase().includes(keyword) ||
              user.nickname.toLowerCase().includes(keyword) ||
              (user.email && user.email.toLowerCase().includes(keyword)) ||
              (user.phone && user.phone.includes(keyword))
            )
          }
          if (searchForm.status) {
            allUsers = allUsers.filter((user: User) => user.status === Number(searchForm.status))
          }

          // 前端分页
          const start = (currentPage - 1) * pageSize
          const end = start + pageSize
          setUsers(allUsers.slice(start, end))
          setTotal(allUsers.length)
        } else {
          console.error('获取部门用户列表失败:', data.msg || '未知错误')
          alert(data.msg || '获取部门用户列表失败')
          setUsers([])
          setTotal(0)
        }
      } else {
        // 未选择部门，使用用户列表接口
        const params = new URLSearchParams()
        params.append('page', currentPage.toString())
        params.append('limit', pageSize.toString())
        if (searchForm.key) {
          params.append('key', searchForm.key)
        }
        if (searchForm.status) {
          params.append('status', searchForm.status)
        }

        const response = await fetch(`/api/v1/users?${params.toString()}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log('用户列表响应:', data)

        if (data.code === 0) {
          setUsers(data.data?.list || [])
          setTotal(data.data?.count || 0)
        } else {
          console.error('获取用户列表失败:', data.msg || '未知错误')
          alert(data.msg || '获取用户列表失败')
          setUsers([])
          setTotal(0)
        }
      }
    } catch (error) {
      console.error('获取用户列表失败:', error)
      const errorMessage = error instanceof Error ? error.message : '网络请求失败，请检查后端服务是否运行'
      alert(`获取用户列表失败: ${errorMessage}`)
      setUsers([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeptTree()
    fetchPosts()
    fetchDepts()
    fetchRoles()
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [currentPage, pageSize, selectedDeptId, searchForm.key, searchForm.status])

  // 搜索
  const handleSearch = () => {
    setCurrentPage(1)
    // fetchUsers会在useEffect中自动触发
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '', status: '' })
    setSelectedDeptId(null)
    setCurrentPage(1)
    setTimeout(() => {
      fetchUsers()
    }, 100)
  }

  // 切换部门展开/收起
  const toggleDeptExpand = (deptId: number) => {
    setExpandedDeptIds(prev => {
      const next = new Set(prev)
      if (next.has(deptId)) {
        next.delete(deptId)
      } else {
        next.add(deptId)
      }
      return next
    })
  }

  // 选择部门
  const handleSelectDept = (deptId: number) => {
    // 如果点击的是"全部用户"（deptId为0），设置为null
    if (deptId === 0) {
      setSelectedDeptId(null)
    } else {
      // 如果点击已选中的部门，取消选择
      if (selectedDeptId === deptId) {
        setSelectedDeptId(null)
      } else {
        setSelectedDeptId(deptId)
      }
    }
    setCurrentPage(1)
  }

  // 渲染部门树节点
  const renderDeptTree = (nodes: DeptTree[], level: number = 0): React.ReactNode => {
    return nodes.map(node => {
      const hasChildren = node.children && node.children.length > 0
      const isExpanded = expandedDeptIds.has(node.id)
      const isSelected = selectedDeptId === node.id
      // 公司类型（dept_type === 1）或顶级部门（parent_id === 0）点击时显示全部用户
      const isCompany = node.dept_type === 1 || node.parent_id === 0
      const displaySelected = isCompany ? selectedDeptId === null : isSelected
      
      return (
        <div key={node.id} className="dept-tree-node">
          <div
            className={`dept-tree-item ${displaySelected ? 'selected' : ''}`}
            style={{ paddingLeft: `${level * 20 + 8}px` }}
            onClick={() => {
              if (isCompany) {
                // 公司名称点击时显示全部用户
                handleSelectDept(0)
              } else {
                handleSelectDept(node.id)
              }
            }}
          >
            {hasChildren ? (
              <button
                type="button"
                className="dept-expand-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleDeptExpand(node.id)
                }}
              >
                {isExpanded ? '▾' : '▸'}
              </button>
            ) : (
              <span className="dept-expand-placeholder" />
            )}
            <span className="dept-tree-name" title={node.dept_name}>
              {node.dept_name}
            </span>
          </div>
          {hasChildren && isExpanded && (
            <div className="dept-tree-children">
              {renderDeptTree(node.children!, level + 1)}
            </div>
          )}
        </div>
      )
    })
  }

  // 打开创建/编辑弹窗
  const handleOpenModal = (user?: User) => {
    if (user) {
      setIsEdit(true)
      setSelectedUser(user)
      setFormData({
        id: user.id,
        postId: user.post_id,
        roleId: user.role_id,
        deptId: user.dept_id,
        username: user.username,
        password: '',
        nickname: user.nickname,
        phone: user.phone,
        email: user.email,
        note: user.note || '',
        status: user.status,
      })
    } else {
      setIsEdit(false)
      setSelectedUser(null)
      setFormData({
        id: 0,
        postId: 0,
        roleId: 0,
        deptId: 0,
        username: '',
        password: '',
        nickname: '',
        phone: '',
        email: '',
        note: '',
        status: 1,
      })
    }
    setShowModal(true)
  }

  // 打开查看详情弹窗
  const handleViewDetail = async (id: number) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/users/info?id=${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setSelectedUser(data.data)
        setShowDetailModal(true)
      } else {
        alert(data.msg || '获取用户详情失败')
      }
    } catch (error) {
      console.error('获取用户详情失败:', error)
      alert('获取用户详情失败')
    }
  }

  // 打开重置密码弹窗
  const handleOpenResetPassword = (user: User) => {
    setResetPasswordData({
      id: user.id,
      password: '',
    })
    setShowResetPasswordModal(true)
  }

  // 关闭弹窗
  const handleCloseModal = () => {
    setShowModal(false)
    setShowDetailModal(false)
    setShowResetPasswordModal(false)
    setSelectedUser(null)
    setIsEdit(false)
  }

  // 提交表单
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const url = '/api/v1/users'
      const method = isEdit ? 'PUT' : 'POST'

      // 构建请求数据
      const requestData: any = {
        postId: formData.postId,
        roleId: formData.roleId,
        deptId: formData.deptId,
        username: formData.username,
        nickname: formData.nickname,
        phone: formData.phone,
        email: formData.email,
        note: formData.note,
        status: formData.status,
      }

      // 编辑时需要添加id
      if (isEdit) {
        requestData.id = formData.id
      } else {
        // 新增时需要密码
        if (!formData.password) {
          alert('请输入密码')
          return
        }
        requestData.password = formData.password
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestData),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert(isEdit ? '修改用户成功' : '创建用户成功')
        handleCloseModal()
        fetchUsers()
      } else {
        alert(data.msg || '操作失败')
      }
    } catch (error) {
      console.error('操作失败:', error)
      alert('操作失败')
    }
  }

  // 删除用户
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该用户吗？')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/users/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('删除成功')
        fetchUsers()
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
      alert('请选择要删除的用户')
      return
    }

    if (!confirm(`确定要删除选中的 ${selectedIds.length} 个用户吗？`)) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/users/batch', {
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
        fetchUsers()
      } else {
        alert(data.msg || '批量删除失败')
      }
    } catch (error) {
      console.error('批量删除失败:', error)
      alert('批量删除失败')
    }
  }

  // 修改用户状态
  const handleStatusChange = async (id: number, status: number) => {
    try {
      const token = localStorage.getItem('token')
      const newStatus = status === 1 ? 2 : 1
      const response = await fetch(`/api/v1/users/${id}/status?status=${newStatus}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('修改状态成功')
        fetchUsers()
      } else {
        alert(data.msg || '修改状态失败')
      }
    } catch (error) {
      console.error('修改状态失败:', error)
      alert('修改状态失败')
    }
  }

  // 重置密码
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!resetPasswordData.password) {
      alert('请输入新密码')
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/users/reset-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          id: resetPasswordData.id,
          password: resetPasswordData.password,
        }),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('重置密码成功')
        handleCloseModal()
      } else {
        alert(data.msg || '重置密码失败')
      }
    } catch (error) {
      console.error('重置密码失败:', error)
      alert('重置密码失败')
    }
  }

  // 切换选择
  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  // 全选/取消全选
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(users.map((user) => user.id))
    } else {
      setSelectedIds([])
    }
  }

  // 格式化时间
  const formatTime = (timeStr?: string) => {
    if (!timeStr) return '-'
    const date = new Date(timeStr)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
  }

  // 获取状态文本
  const getStatusText = (status: number) => {
    return status === 1 ? '启用' : '禁用'
  }

  // 分页计算
  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="user-management">
      <div className="page-header">
        <h1>用户管理</h1>
        <p className="page-subtitle">管理系统用户信息</p>
      </div>

      <div className="user-management-layout">
        {/* 左侧部门树 */}
        <div className="dept-tree-sidebar">
          <div className="dept-tree-header">
            <h3>部门选择</h3>
            <button
              className="btn-refresh-tree"
              onClick={fetchDeptTree}
              title="刷新部门树"
            >
              🔄
            </button>
          </div>
          <div className="dept-tree-container">
            {deptTree.length === 0 ? (
              <div className="dept-tree-empty">暂无部门数据</div>
            ) : (
              <div className="dept-tree">
                {renderDeptTree(deptTree)}
              </div>
            )}
          </div>
        </div>

        {/* 右侧用户列表 */}
        <div className="user-list-content">
          {/* 搜索栏 */}
          <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="用户名/昵称/邮箱/手机号"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            title="请输入用户名、昵称、邮箱或手机号"
          />
        </div>
        <div className="search-item">
          <label>账号状态</label>
          <select
            value={searchForm.status}
            onChange={(e) => setSearchForm({ ...searchForm, status: e.target.value })}
          >
            <option value="">全部</option>
            <option value="1">启用</option>
            <option value="2">禁用</option>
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
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增用户
        </button>
        {selectedIds.length > 0 && (
          <button className="btn-danger" onClick={handleBatchDelete}>
            🗑️ 批量删除 ({selectedIds.length})
          </button>
        )}
      </div>

      {/* 表格 */}
      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="user-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>
                    <input
                      type="checkbox"
                      checked={selectedIds.length === users.length && users.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                    />
                  </th>
                  <th style={{ width: '150px' }}>用户名</th>
                  <th style={{ width: '150px' }}>昵称</th>
                  <th style={{ width: '220px' }}>邮箱</th>
                  <th style={{ width: '160px' }}>手机号</th>
                  <th style={{ width: '180px' }}>岗位</th>
                  <th style={{ width: '200px' }}>部门</th>
                  <th style={{ width: '180px' }}>角色</th>
                  <th style={{ width: '100px' }}>状态</th>
                  <th style={{ width: '160px' }}>创建时间</th>
                  <th style={{ width: 'auto' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="empty-cell">
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(user.id)}
                          onChange={() => handleToggleSelect(user.id)}
                        />
                      </td>
                      <td>{user.username}</td>
                      <td>{user.nickname}</td>
                      <td>{user.email || '-'}</td>
                      <td>{user.phone || '-'}</td>
                      <td>
                        {posts.find((p) => p.id === user.post_id)?.postName || '-'}
                      </td>
                      <td>
                        {depts.find((d) => d.id === user.dept_id)?.label || '-'}
                      </td>
                      <td>
                        {roles.find((r) => r.id === user.role_id)?.role_name || '-'}
                      </td>
                      <td>
                        <span className={`status-badge status-${user.status}`}>
                          {getStatusText(user.status)}
                        </span>
                      </td>
                      <td>{formatTime(user.create_time)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={() => handleOpenModal(user)}
                            title="编辑"
                          >
                            编辑
                          </button>
                          <button
                            className="btn-action btn-view"
                            onClick={() => handleViewDetail(user.id)}
                            title="查看"
                          >
                            查看
                          </button>
                          <button
                            className="btn-action btn-status"
                            onClick={() => handleStatusChange(user.id, user.status)}
                            title={user.status === 1 ? '禁用' : '启用'}
                          >
                            {user.status === 1 ? '禁用' : '启用'}
                          </button>
                          <button
                            className="btn-action btn-password"
                            onClick={() => handleOpenResetPassword(user)}
                            title="重置密码"
                          >
                            重置密码
                          </button>
                          <button
                            className="btn-action btn-delete"
                            onClick={() => handleDelete(user.id)}
                            title="删除"
                          >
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
      </div>

      {/* 创建/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑用户' : '新增用户'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    用户名 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                    placeholder="请输入用户名"
                    disabled={isEdit}
                  />
                </div>
                <div className="form-group">
                  <label>
                    昵称 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.nickname}
                    onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                    required
                    placeholder="请输入昵称"
                  />
                </div>
              </div>

              {!isEdit && (
                <div className="form-group">
                  <label>
                    密码 <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!isEdit}
                    placeholder="请输入密码"
                  />
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>
                    邮箱 <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="请输入邮箱"
                  />
                </div>
                <div className="form-group">
                  <label>
                    手机号 <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="请输入手机号"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    岗位 <span className="required">*</span>
                  </label>
                  <select
                    value={formData.postId}
                    onChange={(e) => setFormData({ ...formData, postId: Number(e.target.value) })}
                    required
                  >
                    <option value={0}>请选择岗位</option>
                    {posts.map((post) => (
                      <option key={post.id} value={post.id}>
                        {post.postName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>
                    部门 <span className="required">*</span>
                  </label>
                  <select
                    value={formData.deptId}
                    onChange={(e) => setFormData({ ...formData, deptId: Number(e.target.value) })}
                    required
                  >
                    <option value={0}>请选择部门</option>
                    {depts.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>
                  角色 <span className="required">*</span>
                </label>
                <select
                  value={formData.roleId}
                  onChange={(e) => setFormData({ ...formData, roleId: Number(e.target.value) })}
                  required
                >
                  <option value={0}>请选择角色</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.role_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    状态 <span className="required">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: Number(e.target.value) })}
                    required
                  >
                    <option value={1}>启用</option>
                    <option value={2}>禁用</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>备注</label>
                  <input
                    type="text"
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    placeholder="请输入备注"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  {isEdit ? '保存' : '创建'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 查看详情弹窗 */}
      {showDetailModal && selectedUser && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">👤</div>
                <div>
                  <h2>用户详情</h2>
                  <p className="modal-subtitle">查看用户完整信息</p>
                </div>
              </div>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <div className="modal-body detail-body">
              <div className="detail-section">
                <h3 className="detail-section-title">基本信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">用户ID</span>
                    <span className="detail-value">{selectedUser.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">用户名</span>
                    <span className="detail-value highlight">{selectedUser.username}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">昵称</span>
                    <span className="detail-value">{selectedUser.nickname}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">状态</span>
                    <span className={`status-badge status-${selectedUser.status}`}>
                      {getStatusText(selectedUser.status)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">联系信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">邮箱</span>
                    <span className="detail-value">{selectedUser.email || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">手机号</span>
                    <span className="detail-value">{selectedUser.phone || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">组织信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">岗位</span>
                    <span className="detail-value">
                      {posts.find((p) => p.id === selectedUser.post_id)?.postName || '-'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">部门</span>
                    <span className="detail-value">
                      {depts.find((d) => d.id === selectedUser.dept_id)?.label || '-'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">角色</span>
                    <span className="detail-value">
                      {roles.find((r) => r.id === selectedUser.role_id)?.role_name || '-'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">其他信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">备注</span>
                    <span className="detail-value">{selectedUser.note || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedUser.create_time)}</span>
                  </div>
                </div>
              </div>

            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                关闭
              </button>
              <button className="btn-primary" onClick={() => {
                handleCloseModal()
                handleOpenModal(selectedUser)
              }}>
                编辑用户
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 重置密码弹窗 */}
      {showResetPasswordModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>重置密码</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={handleResetPassword}>
              <div className="form-group">
                <label>
                  新密码 <span className="required">*</span>
                </label>
                <input
                  type="password"
                  value={resetPasswordData.password}
                  onChange={(e) =>
                    setResetPasswordData({ ...resetPasswordData, password: e.target.value })
                  }
                  required
                  placeholder="请输入新密码"
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  确定
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserManagement

