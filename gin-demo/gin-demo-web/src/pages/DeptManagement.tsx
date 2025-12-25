import React, { useEffect, useState, useRef, useMemo } from 'react'
import './Page.css'
import './DeptManagement.css'

interface Dept {
  id: number
  parent_id: number
  dept_type: number // 1-公司 2-中心 3-部门
  dept_name: string
  dept_status: number // 1-正常 2-停用
  create_time?: string
  children?: Dept[] | null
}

interface DeptUser {
  id: number
  post_id: number
  dept_id: number
  username: string
  nickname: string
  status: number
  email: string
  phone: string
  create_time?: string
}

type DeptForm = {
  id: number
  parent_id: number
  dept_type: number
  dept_name: string
  dept_status: number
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

function deptTypeLabel(type: number) {
  if (type === 1) return '公司'
  if (type === 2) return '中心'
  if (type === 3) return '部门'
  return `类型${type}`
}

function deptStatusLabel(status: number) {
  return status === 1 ? '正常' : '停用'
}

function normalizeChildren(children?: Dept[] | null) {
  return Array.isArray(children) ? children : []
}

function getDescendantIds(rootId: number, nodes: Dept[]): Set<number> {
  const result = new Set<number>()
  const findRoot = (items: Dept[]): Dept | null => {
    for (const item of items) {
      if (item.id === rootId) return item
      const found = findRoot(normalizeChildren(item.children))
      if (found) return found
    }
    return null
  }
  const root = findRoot(nodes)
  if (!root) return result

  const walk = (item: Dept) => {
    for (const child of normalizeChildren(item.children)) {
      result.add(child.id)
      walk(child)
    }
  }
  walk(root)
  return result
}

type TreeOption = {
  id: number
  parent_id: number
  label: string
  children?: TreeOption[]
}

function buildDeptOptionsTree(depts: Dept[]): TreeOption[] {
  return depts.map((d) => ({
    id: d.id,
    parent_id: d.parent_id,
    label: d.dept_name,
    children: normalizeChildren(d.children).length ? buildDeptOptionsTree(normalizeChildren(d.children)) : [],
  }))
}

function findOptionLabelById(options: TreeOption[], id: number): string | null {
  for (const opt of options) {
    if (opt.id === id) return opt.label
    const found = findOptionLabelById(opt.children || [], id)
    if (found) return found
  }
  return null
}

function ParentDeptTreeSelect(props: {
  options: TreeOption[]
  value: number
  onChange: (value: number) => void
  invalidIds?: Set<number>
}) {
  const { options, value, onChange, invalidIds } = props
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<Set<number>>(new Set())

  const currentLabel =
    value === 0 ? '顶级部门' : findOptionLabelById(options, value) || `ID: ${value}`

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (containerRef.current && !containerRef.current.contains(target)) setOpen(false)
    }
    document.addEventListener('click', handleClickOutside, true)
    return () => document.removeEventListener('click', handleClickOutside, true)
  }, [open])

  const toggleExpand = (id: number) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const renderOption = (opt: TreeOption, level: number) => {
    const children = opt.children || []
    const hasChildren = children.length > 0
    const isExpanded = expanded.has(opt.id)
    const disabled = invalidIds?.has(opt.id) ?? false

    return (
      <React.Fragment key={opt.id}>
        <div
          className={`parent-select-item ${disabled ? 'disabled' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => {
            if (disabled) return
            onChange(opt.id)
            setOpen(false)
          }}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            if (disabled) return
            onChange(opt.id)
            setOpen(false)
          }}
        >
          <span className="parent-select-toggle-spacer" style={{ width: level * 16 }} />
          {hasChildren ? (
            <button
              type="button"
              className="parent-select-toggle"
              onClick={(e) => {
                e.stopPropagation()
                toggleExpand(opt.id)
              }}
              aria-label={isExpanded ? '收起' : '展开'}
            >
              {isExpanded ? '▾' : '▸'}
            </button>
          ) : (
            <span className="parent-select-toggle-spacer" style={{ width: 26 }} />
          )}
          <span className="parent-select-label">{opt.label}</span>
        </div>
        {hasChildren && isExpanded && children.map((child) => renderOption(child, level + 1))}
      </React.Fragment>
    )
  }

  return (
    <div className="parent-select" ref={containerRef}>
      <button
        type="button"
        className="parent-select-trigger"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="parent-select-trigger-text">{currentLabel}</span>
        <span className="parent-select-trigger-arrow">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <div className="parent-select-dropdown">
          <div
            className={`parent-select-item ${value === 0 ? 'selected' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => {
              onChange(0)
              setOpen(false)
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return
              onChange(0)
              setOpen(false)
            }}
          >
            <span className="parent-select-toggle-spacer" style={{ width: 26 }} />
            <span className="parent-select-label">顶级部门</span>
          </div>
          <div className="parent-select-divider" />
          <div className="parent-select-options">{options.map((opt) => renderOption(opt, 0))}</div>
        </div>
      )}
    </div>
  )
}

function DeptManagement() {
  const [deptTree, setDeptTree] = useState<Dept[]>([])
  const [loading, setLoading] = useState(false)
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchForm, setSearchForm] = useState({ key: '', status: '', dept_type: '' })

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [formData, setFormData] = useState<DeptForm>({
    id: 0,
    parent_id: 0,
    dept_type: 3,
    dept_name: '',
    dept_status: 1,
  })

  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedDept, setSelectedDept] = useState<Dept | null>(null)

  const [showUsersModal, setShowUsersModal] = useState(false)
  const [usersLoading, setUsersLoading] = useState(false)
  const [deptUsers, setDeptUsers] = useState<DeptUser[]>([])

  const optionsTree = useMemo(() => buildDeptOptionsTree(deptTree), [deptTree])
  const invalidParentIds = useMemo(() => {
    if (!isEdit || !formData.id) return new Set<number>()
    const invalid = getDescendantIds(formData.id, deptTree)
    invalid.add(formData.id)
    return invalid
  }, [deptTree, formData.id, isEdit])

  const filteredTree = useMemo(() => {
    const keyword = searchForm.key.trim()
    const status = searchForm.status ? Number(searchForm.status) : null
    const deptType = searchForm.dept_type ? Number(searchForm.dept_type) : null
    if (!keyword && !status && !deptType) return deptTree

    const match = (d: Dept) => {
      const hitKey = keyword ? d.dept_name.includes(keyword) : true
      const hitStatus = status ? d.dept_status === status : true
      const hitType = deptType ? d.dept_type === deptType : true
      return hitKey && hitStatus && hitType
    }

    const filter = (nodes: Dept[]): Dept[] => {
      const res: Dept[] = []
      for (const node of nodes) {
        const children = filter(normalizeChildren(node.children))
        if (match(node) || children.length) res.push({ ...node, children })
      }
      return res
    }

    return filter(deptTree)
  }, [deptTree, searchForm.dept_type, searchForm.key, searchForm.status])

  const fetchDepts = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }
      const response = await fetch('/api/v1/depts', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const data = await response.json()
      if (data.code === 0) {
        setDeptTree(data.data || [])
      } else {
        alert(data.msg || '获取部门列表失败')
      }
    } catch (error) {
      console.error('获取部门列表失败:', error)
      const msg = error instanceof Error ? error.message : '网络请求失败'
      alert(`获取部门列表失败: ${msg}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDepts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const collectAllExpandableIds = (nodes: Dept[]) => {
    const ids: number[] = []
    const walk = (items: Dept[]) => {
      for (const item of items) {
        const children = normalizeChildren(item.children)
        if (children.length) {
          ids.push(item.id)
          walk(children)
        }
      }
    }
    walk(nodes)
    return ids
  }

  const handleExpandAll = () => setExpandedRows(new Set(collectAllExpandableIds(filteredTree)))
  const handleCollapseAll = () => setExpandedRows(new Set())

  const toggleExpand = (id: number) => {
    setExpandedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleOpenModal = async (dept?: Dept, presetParentId?: number) => {
    if (dept) {
      setIsEdit(true)
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          alert('请先登录')
          return
        }
        const response = await fetch(`/api/v1/depts/info?id=${dept.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        if (data.code === 0 && data.data) {
          const d = data.data as Dept
          setFormData({
            id: d.id,
            parent_id: d.parent_id,
            dept_type: d.dept_type,
            dept_name: d.dept_name,
            dept_status: d.dept_status,
          })
        } else {
          setFormData({
            id: dept.id,
            parent_id: dept.parent_id,
            dept_type: dept.dept_type,
            dept_name: dept.dept_name,
            dept_status: dept.dept_status,
          })
        }
      } catch {
        setFormData({
          id: dept.id,
          parent_id: dept.parent_id,
          dept_type: dept.dept_type,
          dept_name: dept.dept_name,
          dept_status: dept.dept_status,
        })
      }
    } else {
      setIsEdit(false)
      setFormData({
        id: 0,
        parent_id: presetParentId ?? 0,
        dept_type: 3,
        dept_name: '',
        dept_status: 1,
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

      const deptName = formData.dept_name.trim()
      if (!deptName) {
        alert('部门名称不能为空')
        return
      }
      if (invalidParentIds.has(formData.parent_id)) {
        alert('上级部门不能选择自身或下级部门')
        return
      }

      const url = '/api/v1/depts'
      const method = isEdit ? 'PUT' : 'POST'
      const payload = isEdit
        ? {
            id: formData.id,
            parent_id: formData.parent_id,
            dept_type: formData.dept_type,
            dept_name: deptName,
            dept_status: formData.dept_status,
          }
        : {
            parent_id: formData.parent_id,
            dept_type: formData.dept_type,
            dept_name: deptName,
            dept_status: formData.dept_status,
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
        await fetchDepts()
        alert(isEdit ? '修改成功' : '创建成功')
      } else {
        alert(data.msg || (isEdit ? '修改失败' : '创建失败'))
      }
    } catch (error) {
      console.error('保存部门失败:', error)
      alert('保存失败')
    }
  }

  const handleDelete = async (dept: Dept) => {
    const ok = confirm(`确认删除部门「${dept.dept_name}」？如有子部门或用户将无法删除。`)
    if (!ok) return
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }
      const response = await fetch(`/api/v1/depts/${dept.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        await fetchDepts()
        alert('删除成功')
      } else {
        alert(data.msg || '删除失败')
      }
    } catch (error) {
      console.error('删除部门失败:', error)
      alert('删除失败')
    }
  }

  const handleOpenDetail = async (dept: Dept) => {
    setSelectedDept(dept)
    setShowDetailModal(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await fetch(`/api/v1/depts/info?id=${dept.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0 && data.data) setSelectedDept(data.data as Dept)
    } catch {
      // ignore
    }
  }

  const handleOpenUsers = async (dept: Dept) => {
    setSelectedDept(dept)
    setShowUsersModal(true)
    setUsersLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }
      const response = await fetch(`/api/v1/depts/users?dept_id=${dept.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.code === 0) {
        setDeptUsers(data.data || [])
      } else {
        setDeptUsers([])
        alert(data.msg || '获取部门成员失败')
      }
    } catch (error) {
      console.error('获取部门成员失败:', error)
      alert('获取部门成员失败')
    } finally {
      setUsersLoading(false)
    }
  }

  // 扁平化树形数据（只包含展开的节点）
  const flattenDepts = (nodes: Dept[], level: number = 0): Array<Dept & { level: number }> => {
    const result: Array<Dept & { level: number }> = []
    for (const dept of nodes) {
      result.push({ ...dept, level })
      const children = normalizeChildren(dept.children)
      if (children.length > 0 && expandedRows.has(dept.id)) {
        result.push(...flattenDepts(children, level + 1))
      }
    }
    return result
  }

  // 获取扁平化后的部门列表
  const flattenedDepts = React.useMemo(() => flattenDepts(filteredTree, 0), [filteredTree, expandedRows])

  // 分页计算
  const total = flattenedDepts.length
  const totalPages = Math.ceil(total / pageSize) || 1
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  const paginatedDepts = flattenedDepts.slice(start, end)

  const renderRows = (nodes: Dept[], level: number): React.ReactNode[] => {
    const rows: React.ReactNode[] = []
    for (const dept of nodes) {
      const children = normalizeChildren(dept.children)
      const hasChildren = children.length > 0
      const isExpanded = expandedRows.has(dept.id)
      rows.push(
        <tr key={dept.id}>
          <td>
            <div className="dept-name-cell">
              <span style={{ width: level * 18, display: 'inline-block' }} />
              {hasChildren ? (
                <button
                  type="button"
                  className="expand-btn"
                  onClick={() => toggleExpand(dept.id)}
                  aria-label={isExpanded ? '收起' : '展开'}
                >
                  {isExpanded ? '▾' : '▸'}
                </button>
              ) : (
                <span style={{ width: 20, display: 'inline-block' }} />
              )}
              <span className="dept-name-text" title={dept.dept_name}>
                {dept.dept_name}
              </span>
            </div>
          </td>
          <td>
            <span className={`type-tag type-${dept.dept_type}`}>{deptTypeLabel(dept.dept_type)}</span>
          </td>
          <td>
            <span className={`status-tag status-${dept.dept_status}`}>
              {deptStatusLabel(dept.dept_status)}
            </span>
          </td>
          <td>{formatTime(dept.create_time)}</td>
          <td>
            <div className="action-buttons">
              <button className="btn-action btn-add" onClick={() => handleOpenModal(undefined, dept.id)}>
                新增子部门
              </button>
              <button className="btn-action btn-edit" onClick={() => handleOpenModal(dept)}>
                编辑
              </button>
              <button className="btn-action btn-view" onClick={() => handleOpenDetail(dept)}>
                详情
              </button>
              <button className="btn-action btn-status" onClick={() => handleOpenUsers(dept)}>
                成员
              </button>
              <button className="btn-action btn-delete" onClick={() => handleDelete(dept)}>
                删除
              </button>
            </div>
          </td>
        </tr>,
      )
      if (hasChildren && isExpanded) rows.push(...renderRows(children, level + 1))
    }
    return rows
  }

  return (
    <div className="dept-management">
      <div className="page-header">
        <h1>部门信息</h1>
        <p className="page-subtitle">组织架构与部门管理</p>
      </div>

      <div className="search-bar">
        <div className="search-item">
          <label>关键字</label>
          <input
            type="text"
            placeholder="部门名称"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
          />
        </div>
        <div className="search-item">
          <label>类型</label>
          <select
            value={searchForm.dept_type}
            onChange={(e) => setSearchForm({ ...searchForm, dept_type: e.target.value })}
          >
            <option value="">全部</option>
            <option value="1">公司</option>
            <option value="2">中心</option>
            <option value="3">部门</option>
          </select>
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
          <button className="btn-search" onClick={handleExpandAll}>
            🔍 展开匹配
          </button>
          <button
            className="btn-reset"
            onClick={() => {
              setSearchForm({ key: '', status: '', dept_type: '' })
              setExpandedRows(new Set())
            }}
          >
            重置
          </button>
        </div>
      </div>

      <div className="action-bar">
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增部门
        </button>
        <button className="btn-expand" onClick={handleExpandAll}>
          全部展开
        </button>
        <button className="btn-expand" onClick={handleCollapseAll}>
          全部收起
        </button>
        <button className="btn-expand" onClick={fetchDepts}>
          刷新
        </button>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="dept-table">
              <thead>
                <tr>
                  <th>部门名称</th>
                  <th>类型</th>
                  <th>状态</th>
                  <th>创建时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {paginatedDepts.length === 0 ? (
                  <tr>
                    <td className="empty-cell" colSpan={5}>
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  paginatedDepts.map((dept) => {
                    const children = normalizeChildren(dept.children)
                    const hasChildren = children.length > 0
                    const isExpanded = expandedRows.has(dept.id)
                    const level = dept.level || 0
                    return (
                      <tr key={dept.id}>
                        <td>
                          <div className="dept-name-cell">
                            <span style={{ width: level * 24, display: 'inline-block' }} />
                            {hasChildren ? (
                              <button
                                type="button"
                                className="expand-btn"
                                onClick={() => toggleExpand(dept.id)}
                                aria-label={isExpanded ? '收起' : '展开'}
                              >
                                {isExpanded ? '▾' : '▸'}
                              </button>
                            ) : (
                              <span style={{ width: 20, display: 'inline-block' }} />
                            )}
                            <span className="dept-name-text" title={dept.dept_name}>
                              {dept.dept_name}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className={`type-tag type-${dept.dept_type}`}>{deptTypeLabel(dept.dept_type)}</span>
                        </td>
                        <td>
                          <span className={`status-tag status-${dept.dept_status}`}>
                            {deptStatusLabel(dept.dept_status)}
                          </span>
                        </td>
                        <td>{formatTime(dept.create_time)}</td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-action btn-add" onClick={() => handleOpenModal(undefined, dept.id)}>
                              新增子部门
                            </button>
                            <button className="btn-action btn-edit" onClick={() => handleOpenModal(dept)}>
                              编辑
                            </button>
                            <button className="btn-action btn-view" onClick={() => handleOpenDetail(dept)}>
                              详情
                            </button>
                            <button className="btn-action btn-status" onClick={() => handleOpenUsers(dept)}>
                              成员
                            </button>
                            <button className="btn-action btn-delete" onClick={() => handleDelete(dept)}>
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

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑部门' : '新增部门'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>上级部门</label>
                    <ParentDeptTreeSelect
                      options={optionsTree}
                      value={formData.parent_id}
                      onChange={(v) => setFormData({ ...formData, parent_id: v })}
                      invalidIds={invalidParentIds}
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      部门类型 <span className="required">*</span>
                    </label>
                    <select
                      value={formData.dept_type}
                      onChange={(e) => setFormData({ ...formData, dept_type: Number(e.target.value) })}
                    >
                      <option value={1}>公司</option>
                      <option value={2}>中心</option>
                      <option value={3}>部门</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>
                      部门名称 <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.dept_name}
                      onChange={(e) => setFormData({ ...formData, dept_name: e.target.value })}
                      placeholder="请输入部门名称"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      状态 <span className="required">*</span>
                    </label>
                    <select
                      value={formData.dept_status}
                      onChange={(e) => setFormData({ ...formData, dept_status: Number(e.target.value) })}
                    >
                      <option value={1}>正常</option>
                      <option value={2}>停用</option>
                    </select>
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

      {showDetailModal && selectedDept && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal-content modal-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">🏢</div>
                <div>
                  <h2>部门详情</h2>
                  <p className="modal-subtitle">查看部门完整信息</p>
                </div>
              </div>
              <button className="modal-close" onClick={() => setShowDetailModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body detail-body">
              <div className="detail-section">
                <h3 className="detail-section-title">基本信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">部门ID</span>
                    <span className="detail-value">{selectedDept.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">部门名称</span>
                    <span className="detail-value highlight">{selectedDept.dept_name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">上级部门</span>
                    <span className="detail-value">
                      {selectedDept.parent_id === 0
                        ? '顶级部门'
                        : findOptionLabelById(optionsTree, selectedDept.parent_id) || selectedDept.parent_id}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">部门类型</span>
                    <span className="detail-value">
                      <span className={`type-tag type-${selectedDept.dept_type}`}>
                        {deptTypeLabel(selectedDept.dept_type)}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">状态</span>
                    <span className="detail-value">
                      <span className={`status-tag status-${selectedDept.dept_status}`}>
                        {deptStatusLabel(selectedDept.dept_status)}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedDept.create_time)}</span>
                  </div>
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

      {showUsersModal && selectedDept && (
        <div className="modal-overlay" onClick={() => setShowUsersModal(false)}>
          <div className="modal-content modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>部门成员 - {selectedDept.dept_name}</h2>
              <button className="modal-close" onClick={() => setShowUsersModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              {usersLoading ? (
                <div className="loading">加载中...</div>
              ) : (
                <div className="users-table-wrap">
                  <table className="users-table">
                    <thead>
                      <tr>
                        <th style={{ width: 90 }}>用户名</th>
                        <th style={{ width: 90 }}>昵称</th>
                        <th>邮箱</th>
                        <th style={{ width: 120 }}>手机号</th>
                        <th style={{ width: 90 }}>状态</th>
                        <th style={{ width: 170 }}>创建时间</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deptUsers.length === 0 ? (
                        <tr>
                          <td className="empty-cell" colSpan={6}>
                            暂无成员
                          </td>
                        </tr>
                      ) : (
                        deptUsers.map((u) => (
                          <tr key={u.id}>
                            <td>{u.username}</td>
                            <td>{u.nickname || '-'}</td>
                            <td className="ellipsis" title={u.email}>
                              {u.email || '-'}
                            </td>
                            <td>{u.phone || '-'}</td>
                            <td>
                              <span className={`status-tag status-${u.status}`}>
                                {u.status === 1 ? '启用' : '禁用'}
                              </span>
                            </td>
                            <td>{formatTime(u.create_time)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowUsersModal(false)}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DeptManagement