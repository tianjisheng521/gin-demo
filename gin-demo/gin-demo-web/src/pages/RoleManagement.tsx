import React, { useEffect, useMemo, useState } from 'react'
import './Page.css'
import './RoleManagement.css'

interface Role {
  id: number
  role_name: string
  role_key: string
  status: number // 1启用 2禁用
  description?: string
  create_time: string
}

interface Menu {
  id: number
  parent_id: number
  menu_name: string
  menu_type: number
  menu_status: number
  sort: number
  children?: Menu[]
}

function RoleManagement() {
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchForm, setSearchForm] = useState({ key: '' })
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [formData, setFormData] = useState({
    id: 0,
    role_name: '',
    role_key: '',
    status: 1,
    description: '',
  })

  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)

  const [showPermissionModal, setShowPermissionModal] = useState(false)
  const [menuTree, setMenuTree] = useState<Menu[]>([])
  const [menuLoading, setMenuLoading] = useState(false)
  const [permissionLoading, setPermissionLoading] = useState(false)
  const [checkedMenuIds, setCheckedMenuIds] = useState<Set<number>>(new Set())

  const formatTime = (timeStr: string) => {
    if (!timeStr) return '-'
    const date = new Date(timeStr)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const fetchRoles = async (page = currentPage, limit = pageSize, keyOverride?: string) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      const params = new URLSearchParams()
      params.append('page', page.toString())
      params.append('limit', limit.toString())
      const key = keyOverride !== undefined ? keyOverride : searchForm.key
      if (key) params.append('key', key)
      params.append('sort', 'create_time DESC')

      const response = await fetch(`/api/v1/roles?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const data = await response.json()
      if (data.code === 0) {
        setRoles(data.data?.list || [])
        setTotal(data.data?.count || 0)
        setSelectedIds([])
      } else {
        alert(data.msg || '获取角色列表失败')
      }
    } catch (error) {
      console.error('获取角色列表失败:', error)
      const msg = error instanceof Error ? error.message : '网络请求失败'
      alert(`获取角色列表失败: ${msg}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRoles()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageSize])

  const handleSearch = () => {
    setCurrentPage(1)
    fetchRoles(1, pageSize)
  }

  const handleReset = () => {
    setSearchForm({ key: '' })
    setCurrentPage(1)
    fetchRoles(1, pageSize, '')
  }

  const handleOpenModal = (role?: Role) => {
    if (role) {
      setIsEdit(true)
      setFormData({
        id: role.id,
        role_name: role.role_name,
        role_key: role.role_key,
        status: role.status,
        description: role.description || '',
      })
    } else {
      setIsEdit(false)
      setFormData({
        id: 0,
        role_name: '',
        role_key: '',
        status: 1,
        description: '',
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setIsEdit(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      const roleName = formData.role_name.trim()
      const roleKey = formData.role_key.trim()
      if (!roleName || !roleKey) {
        alert('角色名称和角色编码不能为空')
        return
      }

      const url = '/api/v1/roles'
      const method = isEdit ? 'PUT' : 'POST'
      const basePayload = {
        role_name: roleName,
        role_key: roleKey,
        // 兼容部分后端使用 camelCase 字段
        roleName,
        roleKey,
        status: formData.status,
        description: formData.description,
      }
      const payload = isEdit
        ? {
            id: formData.id,
            ...basePayload,
          }
        : basePayload

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const data = await response.json()
      if (data.code === 0) {
        alert(isEdit ? '修改角色成功' : '创建角色成功')
        handleCloseModal()
        fetchRoles()
      } else {
        alert(data.msg || '操作失败')
      }
    } catch (error) {
      console.error('操作失败:', error)
      const msg = error instanceof Error ? error.message : '网络请求失败'
      alert(`操作失败: ${msg}`)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该角色吗？')) return
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch(`/api/v1/roles/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        alert('删除成功')
        setSelectedIds((prev) => prev.filter((rid) => rid !== id))
        fetchRoles()
      } else {
        alert(data.msg || '删除失败')
      }
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败')
    }
  }

  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请选择要删除的角色')
      return
    }
    if (!confirm(`确定要删除选中的 ${selectedIds.length} 个角色吗？`)) return
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch('/api/v1/roles/batch', {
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
        fetchRoles()
      } else {
        alert(data.msg || '批量删除失败')
      }
    } catch (error) {
      console.error('批量删除失败:', error)
      alert('批量删除失败')
    }
  }

  const handleToggleStatus = async (role: Role) => {
    const nextStatus = role.status === 1 ? 2 : 1
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch('/api/v1/roles/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: role.id, status: nextStatus }),
      })
      const data = await response.json()
      if (data.code === 0) {
        setRoles((prev) =>
          prev.map((r) => (r.id === role.id ? { ...r, status: nextStatus } : r)),
        )
      } else {
        alert(data.msg || '状态修改失败')
      }
    } catch (error) {
      console.error('状态修改失败:', error)
      alert('状态修改失败')
    }
  }

  const handleViewDetail = async (id: number) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch(`/api/v1/roles/info?id=${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        setSelectedRole(data.data)
        setShowDetailModal(true)
      } else {
        alert(data.msg || '获取角色详情失败')
      }
    } catch (error) {
      console.error('获取角色详情失败:', error)
      alert('获取角色详情失败')
    }
  }

  const buildMenuTree = (menuList: Menu[]): Menu[] => {
    const menuMap = new Map<number, Menu>()
    const rootMenus: Menu[] = []

    menuList.forEach((menu) => {
      menuMap.set(menu.id, { ...menu, children: [] })
    })

    menuList.forEach((menu) => {
      const node = menuMap.get(menu.id)!
      if (menu.parent_id === 0) {
        rootMenus.push(node)
      } else {
        const parent = menuMap.get(menu.parent_id)
        if (parent) {
          if (!parent.children) parent.children = []
          parent.children.push(node)
        } else {
          rootMenus.push(node)
        }
      }
    })

    const sortTree = (list: Menu[]): Menu[] =>
      list
        .map((m) => ({
          ...m,
          children: m.children ? sortTree(m.children) : [],
        }))
        .sort((a, b) => (a.sort || 0) - (b.sort || 0))

    return sortTree(rootMenus)
  }

  const fetchMenus = async () => {
    setMenuLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const params = new URLSearchParams()
      params.append('page', '1')
      params.append('limit', '1000')
      const response = await fetch(`/api/v1/menus?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        const list: Menu[] = data.data?.list || []
        setMenuTree(buildMenuTree(list))
      } else {
        alert(data.msg || '获取菜单列表失败')
      }
    } catch (error) {
      console.error('获取菜单列表失败:', error)
      alert('获取菜单列表失败')
    } finally {
      setMenuLoading(false)
    }
  }

  const fetchRoleMenuIds = async (roleId: number): Promise<number[]> => {
    const token = localStorage.getItem('token')
    if (!token) return []
    const response = await fetch(`/api/v1/roles/menus?role_id=${roleId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await response.json()
    if (data.code === 0) return data.data || []
    return []
  }

  const handleOpenPermissionModal = async (role: Role) => {
    setSelectedRole(role)
    setShowPermissionModal(true)
    setPermissionLoading(true)
    try {
      if (menuTree.length === 0) {
        await fetchMenus()
      }
      const ids = await fetchRoleMenuIds(role.id)
      setCheckedMenuIds(new Set(ids))
    } finally {
      setPermissionLoading(false)
    }
  }

  const handleClosePermissionModal = () => {
    setShowPermissionModal(false)
    setSelectedRole(null)
    setCheckedMenuIds(new Set())
  }

  const toggleMenuChecked = (menu: Menu, checked: boolean) => {
    const collectIds = (node: Menu, acc: number[]) => {
      acc.push(node.id)
      if (node.children && node.children.length > 0) {
        node.children.forEach((c) => collectIds(c, acc))
      }
    }
    setCheckedMenuIds((prev) => {
      const next = new Set(prev)
      const ids: number[] = []
      collectIds(menu, ids)
      if (checked) ids.forEach((id) => next.add(id))
      else ids.forEach((id) => next.delete(id))
      return next
    })
  }

  const renderMenuItems = (list: Menu[], level = 0): React.ReactNode[] => {
    const nodes: React.ReactNode[] = []
    list.forEach((m) => {
      const hasChildren = m.children && m.children.length > 0
      nodes.push(
        <div
          key={m.id}
          className="perm-menu-item"
          style={{ paddingLeft: `${level * 18 + 8}px` }}
        >
          <label className="perm-menu-label">
            <input
              type="checkbox"
              checked={checkedMenuIds.has(m.id)}
              onChange={(e) => toggleMenuChecked(m, e.target.checked)}
            />
            <span className="perm-menu-name">{m.menu_name}</span>
            <span className="perm-menu-type">
              {m.menu_type === 1 ? '目录' : m.menu_type === 2 ? '菜单' : '按钮'}
            </span>
          </label>
        </div>,
      )
      if (hasChildren) {
        nodes.push(...renderMenuItems(m.children!, level + 1))
      }
    })
    return nodes
  }

  const handleSubmitPermission = async () => {
    if (!selectedRole) return
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const menuIds = Array.from(checkedMenuIds)
      const payload = {
        role_id: selectedRole.id,
        roleId: selectedRole.id,
        RoleId: selectedRole.id,
        menu_ids: menuIds,
        menuIds,
        MenuIds: menuIds,
      }
      const response = await fetch('/api/v1/roles/permission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (data.code === 0) {
        alert('分配权限成功')
        handleClosePermissionModal()
      } else {
        alert(data.msg || '分配权限失败')
      }
    } catch (error) {
      console.error('分配权限失败:', error)
      alert('分配权限失败')
    }
  }

  const totalPages = useMemo(() => Math.ceil(total / pageSize), [total, pageSize])
  const allChecked = useMemo(
    () => roles.length > 0 && selectedIds.length === roles.length,
    [roles.length, selectedIds.length],
  )

  return (
    <div className="role-management">
      <div className="page-header">
        <h1>角色管理</h1>
        <p className="page-subtitle">管理系统角色与权限</p>
      </div>

      <div className="search-bar">
        <div className="search-item">
          <label>关键字</label>
          <input
            type="text"
            placeholder="角色名称/角色编码"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
          />
        </div>
        <div className="search-actions">
          <button className="btn-search" onClick={handleSearch}>
            搜索
          </button>
          <button className="btn-reset" onClick={handleReset}>
            重置
          </button>
        </div>
      </div>

      <div className="action-bar">
        <button className="btn-add" onClick={() => handleOpenModal()}>
          新增角色
        </button>
        <button className="btn-expand" onClick={handleBatchDelete}>
          批量删除
        </button>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="role-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>
                    <input
                      type="checkbox"
                      checked={allChecked}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedIds(roles.map((r) => r.id))
                        } else {
                          setSelectedIds([])
                        }
                      }}
                    />
                  </th>
                  <th style={{ width: '150px' }}>角色名称</th>
                  <th style={{ width: '150px' }}>角色编码</th>
                  <th style={{ width: '90px' }}>状态</th>
                  <th style={{ width: '200px' }}>描述</th>
                  <th style={{ width: '160px' }}>创建时间</th>
                  <th style={{ width: '240px' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {roles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-cell">
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  roles.map((role) => (
                    <tr key={role.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(role.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedIds((prev) => [...prev, role.id])
                            } else {
                              setSelectedIds((prev) => prev.filter((id) => id !== role.id))
                            }
                          }}
                        />
                      </td>
                      <td>{role.role_name}</td>
                      <td>{role.role_key}</td>
                      <td>
                        <button
                          type="button"
                          className={`status-badge status-${role.status}`}
                          onClick={() => handleToggleStatus(role)}
                          title="点击切换状态"
                        >
                          {role.status === 1 ? '启用' : '禁用'}
                        </button>
                      </td>
                      <td>{role.description || '-'}</td>
                      <td>{formatTime(role.create_time)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={() => handleOpenModal(role)}
                          >
                            编辑
                          </button>
                          <button
                            className="btn-action btn-view"
                            onClick={() => handleViewDetail(role.id)}
                          >
                            查看
                          </button>
                          <button
                            className="btn-action btn-permission"
                            onClick={() => handleOpenPermissionModal(role)}
                          >
                            授权
                          </button>
                          <button
                            className="btn-action btn-delete"
                            onClick={() => handleDelete(role.id)}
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

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑角色' : '新增角色'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    角色名称 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.role_name}
                    onChange={(e) => setFormData({ ...formData, role_name: e.target.value })}
                    required
                    placeholder="请输入角色名称"
                  />
                </div>
                <div className="form-group">
                  <label>
                    角色编码 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.role_key}
                    onChange={(e) => setFormData({ ...formData, role_key: e.target.value })}
                    required
                    placeholder="请输入角色编码"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    状态 <span className="required">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: Number(e.target.value) })}
                  >
                    <option value={1}>启用</option>
                    <option value={2}>禁用</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入描述"
                  />
                </div>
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

      {showDetailModal && selectedRole && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>角色详情</h2>
              <button className="modal-close" onClick={() => setShowDetailModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">角色名称</span>
                  <span className="detail-value">{selectedRole.role_name}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">角色编码</span>
                  <span className="detail-value">{selectedRole.role_key}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">状态</span>
                  <span className="detail-value">
                    {selectedRole.status === 1 ? '启用' : '禁用'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">描述</span>
                  <span className="detail-value">{selectedRole.description || '-'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">创建时间</span>
                  <span className="detail-value">{formatTime(selectedRole.create_time)}</span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDetailModal(false)}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {showPermissionModal && selectedRole && (
        <div className="modal-overlay" onClick={handleClosePermissionModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>分配权限 - {selectedRole.role_name}</h2>
              <button className="modal-close" onClick={handleClosePermissionModal}>
                ×
              </button>
            </div>
            <div className="modal-body">
              {permissionLoading || menuLoading ? (
                <div className="loading">加载中...</div>
              ) : (
                <div className="perm-menu-tree">{renderMenuItems(menuTree)}</div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleClosePermissionModal}>
                取消
              </button>
              <button className="btn-primary" onClick={handleSubmitPermission}>
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RoleManagement
