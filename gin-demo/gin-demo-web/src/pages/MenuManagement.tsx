import React, { useState, useEffect, useRef } from 'react'
import { MENU_ICON_OPTIONS, MenuIcon, isMenuIconKey, type MenuIconKey } from '../icons/menuIcons'
import './Page.css'
import './MenuManagement.css'

interface Menu {
  id: number
  parent_id: number
  menu_name: string
  icon: string
  value: string
  menu_type: number // 1->目录；2->菜单；3->按钮
  url: string
  menu_status: number // 1->禁用；2->启用
  sort: number
  create_time: string
  children?: Menu[]
}

function MenuManagement() {
  const [menus, setMenus] = useState<Menu[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null)
  const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null) // 当前选中的菜单ID
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [searchForm, setSearchForm] = useState({
    menu_name: '',
    menu_status: '',
  })
  const [formData, setFormData] = useState({
    id: 0,
    parent_id: 0,
    menu_name: '',
    icon: '' as MenuIconKey,
    value: '',
    menu_type: 1,
    url: '',
    menu_status: 2,
    sort: '' as number | '',
  })
  const iconOptions = MENU_ICON_OPTIONS

  const iconSelectRef = useRef<HTMLDivElement | null>(null)
  const [iconDropdownOpen, setIconDropdownOpen] = useState(false)

  useEffect(() => {
    if (!iconDropdownOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (iconSelectRef.current && !iconSelectRef.current.contains(target)) {
        setIconDropdownOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside, true)
    return () => document.removeEventListener('click', handleClickOutside, true)
  }, [iconDropdownOpen])

  // 获取菜单列表
  const fetchMenus = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      // 构建查询参数
      const params = new URLSearchParams()
      params.append('page', '1')
      params.append('limit', '1000')
      if (searchForm.menu_name) {
        params.append('key', searchForm.menu_name)
      }
      
      const response = await fetch(`/api/v1/menus?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      // 检查HTTP状态码
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log('菜单列表响应:', data)
      
      if (data.code === 0) {
        let menuList = data.data?.list || []
        
        // 前端筛选菜单状态
        if (searchForm.menu_status) {
          const filterStatus = Number(searchForm.menu_status)
          menuList = menuList.filter((menu: Menu) => menu.menu_status === filterStatus)
        }
        
        // 构建树形结构
        const menuTree = buildMenuTree(menuList)
        setMenus(menuTree)
      } else {
        console.error('获取菜单列表失败:', data.msg || '未知错误')
        alert(data.msg || '获取菜单列表失败')
      }
    } catch (error) {
      console.error('获取菜单列表失败:', error)
      const errorMessage = error instanceof Error ? error.message : '网络请求失败，请检查后端服务是否运行'
      alert(`获取菜单列表失败: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }

  // 构建菜单树形结构
  const buildMenuTree = (menuList: Menu[]): Menu[] => {
    const menuMap = new Map<number, Menu>()
    const rootMenus: Menu[] = []

    // 先创建所有菜单的映射
    menuList.forEach(menu => {
      menuMap.set(menu.id, { ...menu, children: [] })
    })

    // 构建树形结构
    menuList.forEach(menu => {
      const menuNode = menuMap.get(menu.id)!
      if (menu.parent_id === 0) {
        rootMenus.push(menuNode)
      } else {
        const parent = menuMap.get(menu.parent_id)
        if (parent) {
          if (!parent.children) {
            parent.children = []
          }
          parent.children.push(menuNode)
        }
      }
    })

    // 对每个节点的子节点进行排序
    const sortMenuTree = (menus: Menu[]): Menu[] => {
      return menus
        .map(menu => ({
          ...menu,
          children: menu.children ? sortMenuTree(menu.children) : [],
        }))
        .sort((a, b) => a.sort - b.sort)
    }

    return sortMenuTree(rootMenus)
  }

  useEffect(() => {
    fetchMenus()
  }, [])

  // 默认不展开，只显示顶级菜单

  // 切换展开/折叠
  const toggleExpand = (id: number) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  // 展开所有
  const expandAll = () => {
    const allIds = new Set<number>()
    const collectIds = (menus: Menu[]) => {
      menus.forEach(menu => {
        if (menu.children && menu.children.length > 0) {
          allIds.add(menu.id)
          collectIds(menu.children)
        }
      })
    }
    collectIds(menus)
    setExpandedRows(allIds)
  }

  // 折叠所有
  const collapseAll = () => {
    setExpandedRows(new Set())
  }

  // 打开创建/编辑弹窗
  const handleOpenModal = (menu?: Menu, parentId?: number) => {
    // 确保已有菜单数据用于下拉
    if (menus.length === 0) {
      fetchMenus()
    }
    setParentDropdownOpen(false)
    setExpandedParentNodes(new Set())
    setIconDropdownOpen(false)

    if (menu) {
      setIsEdit(true)
      setSelectedMenu(menu)
      setSelectedMenuId(menu.id) // 设置选中状态
      setFormData({
        id: menu.id,
        parent_id: menu.parent_id,
        menu_name: menu.menu_name,
        icon: (menu.icon || '') as MenuIconKey,
        value: menu.value || '',
        menu_type: menu.menu_type,
        url: menu.url || '',
        menu_status: menu.menu_status,
        sort: menu.sort ?? '',
      })
    } else {
      setIsEdit(false)
      setSelectedMenu(null)
      setFormData({
        id: 0,
        parent_id: parentId || 0,
        menu_name: '',
        icon: '' as MenuIconKey,
        value: '',
        menu_type: 1,
        url: '',
        menu_status: 2,
        sort: '',
      })
    }
    setShowModal(true)
  }

  // 打开查看详情弹窗
  const handleViewDetail = async (id: number) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/menus/info?id=${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setSelectedMenu(data.data)
        setSelectedMenuId(id) // 设置选中状态
        setShowDetailModal(true)
      } else {
        alert(data.msg || '获取菜单详情失败')
      }
    } catch (error) {
      console.error('获取菜单详情失败:', error)
      alert('获取菜单详情失败')
    }
  }

  // 关闭弹窗
  const handleCloseModal = () => {
    setShowModal(false)
    setShowDetailModal(false)
    setSelectedMenu(null)
    setIsEdit(false)
    setParentDropdownOpen(false)
    setExpandedParentNodes(new Set())
    setIconDropdownOpen(false)
  }

  // 提交表单
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const url = '/api/v1/menus'
      const method = isEdit ? 'PUT' : 'POST'

      // 处理排序字段：如果为空字符串，转换为 0
      const submitData = {
        ...formData,
        sort: formData.sort === '' ? 0 : formData.sort,
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submitData),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert(isEdit ? '修改菜单成功' : '创建菜单成功')
        handleCloseModal()
        fetchMenus()
      } else {
        alert(data.msg || '操作失败')
      }
    } catch (error) {
      console.error('操作失败:', error)
      alert('操作失败')
    }
  }

  // 删除菜单
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该菜单吗？如果菜单下有子菜单，将无法删除。')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/menus/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('删除成功')
        fetchMenus()
      } else {
        alert(data.msg || '删除失败')
      }
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败')
    }
  }

  // 搜索
  const handleSearch = () => {
    fetchMenus()
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({
      menu_name: '',
      menu_status: '',
    })
    setTimeout(() => {
      fetchMenus()
    }, 100)
  }

  // 格式化时间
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

  // 获取菜单类型文本
  const getMenuTypeText = (type: number) => {
    const types: { [key: number]: string } = {
      1: '目录',
      2: '菜单',
      3: '按钮',
    }
    return types[type] || '-'
  }

  // 获取菜单状态文本
  const getMenuStatusText = (status: number) => {
    return status === 2 ? '启用' : '禁用'
  }

  // 扁平化树形数据（只包含展开的节点）
  const flattenMenus = (menuList: Menu[], level: number = 0): Array<Menu & { level: number }> => {
    const result: Array<Menu & { level: number }> = []
    menuList.forEach(menu => {
      result.push({ ...menu, level })
      if (menu.children && menu.children.length > 0 && expandedRows.has(menu.id)) {
        result.push(...flattenMenus(menu.children, level + 1))
      }
    })
    return result
  }

  // 获取扁平化后的菜单列表
  const flattenedMenus = React.useMemo(() => flattenMenus(menus), [menus, expandedRows])

  // 分页计算
  const total = flattenedMenus.length
  const totalPages = Math.ceil(total / pageSize) || 1
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  const paginatedMenus = flattenedMenus.slice(start, end)

  // 渲染表格行（递归）
  const renderTableRows = (menuList: Menu[], level: number = 0): React.ReactNode[] => {
    const rows: React.ReactNode[] = []
    
    menuList.forEach(menu => {
      const hasChildren = menu.children && menu.children.length > 0
      const isExpanded = expandedRows.has(menu.id)
      
      rows.push(
        <tr key={menu.id} className={level > 0 ? 'child-row' : ''}>
          <td>
            <div style={{ display: 'flex', alignItems: 'center', paddingLeft: `${level * 24}px` }}>
              {hasChildren ? (
                <button
                  className="expand-btn"
                  onClick={() => toggleExpand(menu.id)}
                  style={{ marginRight: '8px' }}
                >
                  {isExpanded ? '▼' : '▶'}
                </button>
              ) : (
                <span style={{ width: '20px', display: 'inline-block' }}></span>
              )}
              {level > 0 && <span className="tree-indicator">└</span>}
              <span className="menu-name-text">{menu.menu_name}</span>
            </div>
          </td>
          <td>
            <span className="menu-icon-cell" title={menu.icon || ''}>
              {menu.icon ? (
                isMenuIconKey(menu.icon) ? (
                  <MenuIcon name={menu.icon} size={18} />
                ) : (
                  <span className="menu-icon-fallback">{menu.icon}</span>
                )
              ) : (
                '-'
              )}
            </span>
          </td>
          <td>{menu.sort || 0}</td>
          <td>{menu.value || '-'}</td>
          <td>{menu.url || '-'}</td>
          <td>
            <span className={`menu-type-badge type-${menu.menu_type}`}>
              {getMenuTypeText(menu.menu_type)}
            </span>
          </td>
          <td>
            <span className={`menu-status-badge status-${menu.menu_status}`}>
              {getMenuStatusText(menu.menu_status)}
            </span>
          </td>
          <td>{formatTime(menu.create_time)}</td>
          <td>
            <div className="action-buttons">
              <button
                className="btn-action btn-edit"
                onClick={() => handleOpenModal(menu)}
                title="编辑"
              >
                编辑
              </button>
              <button
                className="btn-action btn-view"
                onClick={() => handleViewDetail(menu.id)}
                title="查看"
              >
                查看
              </button>
              <button
                className="btn-action btn-delete"
                onClick={() => handleDelete(menu.id)}
                title="删除"
              >
                删除
              </button>
            </div>
          </td>
        </tr>
      )

      // 如果有子菜单且已展开，递归渲染子菜单
      if (hasChildren && isExpanded) {
        rows.push(...renderTableRows(menu.children!, level + 1))
      }
    })

    return rows
  }

  // 确保组件已加载
  useEffect(() => {
    console.log('MenuManagement component mounted')
  }, [])

  const parentSelectRef = useRef<HTMLDivElement | null>(null)
  const [parentDropdownOpen, setParentDropdownOpen] = useState(false)
  const [expandedParentNodes, setExpandedParentNodes] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (!parentDropdownOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (parentSelectRef.current && !parentSelectRef.current.contains(target)) {
        setParentDropdownOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside, true)
    return () => document.removeEventListener('click', handleClickOutside, true)
  }, [parentDropdownOpen])

  const findMenuById = (id: number, list: Menu[]): Menu | null => {
    for (const menu of list) {
      if (menu.id === id) return menu
      if (menu.children && menu.children.length > 0) {
        const found = findMenuById(id, menu.children)
        if (found) return found
      }
    }
    return null
  }

  const getSelectedParentName = (id: number): string | null => {
    if (id === 0) return null
    const found = findMenuById(id, menus)
    return found ? found.menu_name : null
  }

  const excludedParentIds = (() => {
    if (!isEdit || formData.id === 0) return new Set<number>()
    const current = findMenuById(formData.id, menus)
    const ids: number[] = []
    const walk = (node: Menu) => {
      ids.push(node.id)
      if (node.children && node.children.length > 0) {
        node.children.forEach(walk)
      }
    }
    if (current) walk(current)
    else ids.push(formData.id)
    return new Set(ids)
  })()

  const availableParentMenus = (() => {
    const filterTree = (list: Menu[]): Menu[] => {
      return list
        .filter((m) => !excludedParentIds.has(m.id))
        .map((m) => ({
          ...m,
          children: m.children ? filterTree(m.children) : [],
        }))
    }
    return filterTree(menus)
  })()

  const toggleParentNode = (id: number) => {
    setExpandedParentNodes((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleSelectParent = (id: number) => {
    setFormData((prev) => ({ ...prev, parent_id: id }))
    setParentDropdownOpen(false)
  }

  const renderParentTreeItems = (list: Menu[], level: number = 0): React.ReactNode[] => {
    const items: React.ReactNode[] = []
    list.forEach((m) => {
      const hasChildren = m.children && m.children.length > 0
      const isExpanded = expandedParentNodes.has(m.id)

      items.push(
        <div
          key={m.id}
          className={`parent-select-item ${formData.parent_id === m.id ? 'active' : ''}`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={() => handleSelectParent(m.id)}
        >
          {hasChildren ? (
            <button
              type="button"
              className="parent-select-toggle"
              onClick={(e) => {
                e.stopPropagation()
                toggleParentNode(m.id)
              }}
            >
              {isExpanded ? '▾' : '▸'}
            </button>
          ) : (
            <span className="parent-select-toggle-spacer" />
          )}
          <span className="parent-select-text">{m.menu_name}</span>
        </div>,
      )

      if (hasChildren && isExpanded) {
        items.push(...renderParentTreeItems(m.children!, level + 1))
      }
    })
    return items
  }

  const selectedParentName = getSelectedParentName(formData.parent_id)

  return (
    <div className="menu-management">
      <div className="page-header">
        <h1>菜单管理</h1>
        <p className="page-subtitle">管理系统菜单和权限</p>
      </div>

      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>菜单名称</label>
          <input
            type="text"
            placeholder="请输入菜单名称"
            value={searchForm.menu_name}
            onChange={(e) => setSearchForm({ ...searchForm, menu_name: e.target.value })}
          />
        </div>
        <div className="search-item">
          <label>菜单状态</label>
          <select
            value={searchForm.menu_status}
            onChange={(e) => setSearchForm({ ...searchForm, menu_status: e.target.value })}
          >
            <option value="">全部</option>
            <option value="1">禁用</option>
            <option value="2">启用</option>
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
          ➕ 新增菜单
        </button>
        <button className="btn-expand" onClick={expandAll}>
          展开全部
        </button>
        <button className="btn-collapse" onClick={collapseAll}>
          折叠全部
        </button>
      </div>

      {/* 表格 */}
      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <table className="menu-table">
            <thead>
              <tr>
                <th>菜单名称</th>
                <th>图标</th>
                <th>排序</th>
                <th>权限标识</th>
                <th>组件路径</th>
                <th>菜单类型</th>
                <th>状态</th>
                <th>创建时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedMenus.length === 0 ? (
                <tr>
                  <td colSpan={9} className="empty-cell">
                    暂无数据
                  </td>
                </tr>
              ) : (
                paginatedMenus.map(menu => {
                  const hasChildren = menu.children && menu.children.length > 0
                  const isExpanded = expandedRows.has(menu.id)
                  const level = (menu as any).level || 0
                  const isSelected = selectedMenuId === menu.id
                  
                  return (
                    <tr 
                      key={menu.id} 
                      className={`${level > 0 ? 'child-row' : ''} ${isSelected ? 'selected-row' : ''}`}
                    >
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', paddingLeft: `${level * 24}px` }}>
                          {hasChildren ? (
                            <button
                              className="expand-btn"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleExpand(menu.id)
                              }}
                              style={{ marginRight: '8px', flexShrink: 0 }}
                            >
                              {isExpanded ? '▾' : '▸'}
                            </button>
                          ) : (
                            <span style={{ width: '20px', display: 'inline-block', flexShrink: 0 }}></span>
                          )}
                          <span className="menu-name-text">{menu.menu_name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="menu-icon-cell" title={menu.icon || ''}>
                          {menu.icon ? (
                            isMenuIconKey(menu.icon) ? (
                              <MenuIcon name={menu.icon} size={18} />
                            ) : (
                              <span className="menu-icon-fallback">{menu.icon}</span>
                            )
                          ) : (
                            '-'
                          )}
                        </span>
                      </td>
                      <td>{menu.sort || 0}</td>
                      <td>{menu.value || '-'}</td>
                      <td>{menu.url || '-'}</td>
                      <td>
                        <span className={`menu-type-badge type-${menu.menu_type}`}>
                          {getMenuTypeText(menu.menu_type)}
                        </span>
                      </td>
                      <td>
                        <span className={`menu-status-badge status-${menu.menu_status}`}>
                          {getMenuStatusText(menu.menu_status)}
                        </span>
                      </td>
                      <td>{formatTime(menu.create_time)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleOpenModal(menu)
                            }}
                            title="编辑"
                          >
                            编辑
                          </button>
                          <button
                            className="btn-action btn-view"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleViewDetail(menu.id)
                            }}
                            title="查看"
                          >
                            查看
                          </button>
                          <button
                            className="btn-action btn-delete"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDelete(menu.id)
                            }}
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
        )}
      </div>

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

      {/* 创建/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑菜单' : '新增菜单'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    菜单类型 <span className="required">*</span>
                  </label>
                  <select
                    value={formData.menu_type}
                    onChange={(e) => setFormData({ ...formData, menu_type: Number(e.target.value) })}
                    required
                  >
                    <option value={1}>目录</option>
                    <option value={2}>菜单</option>
                    <option value={3}>按钮</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>上级菜单</label>
                  <div className="parent-select" ref={parentSelectRef}>
                    <button
                      type="button"
                      className="parent-select-trigger"
                      onClick={() => setParentDropdownOpen((prev) => !prev)}
                    >
                      <span className="parent-select-label">
                        {selectedParentName || '顶级菜单'}
                      </span>
                      <span className={`parent-select-caret ${parentDropdownOpen ? 'open' : ''}`}>
                        ▾
                      </span>
                    </button>
                    {parentDropdownOpen && (
                      <div className="parent-select-dropdown" onClick={(e) => e.stopPropagation()}>
                        <div
                          className={`parent-select-item ${formData.parent_id === 0 ? 'active' : ''}`}
                          style={{ paddingLeft: '8px' }}
                          onClick={() => handleSelectParent(0)}
                        >
                          <span className="parent-select-toggle-spacer" />
                          <span className="parent-select-text">顶级菜单</span>
                        </div>
                        {renderParentTreeItems(availableParentMenus)}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    菜单名称 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.menu_name}
                    onChange={(e) => setFormData({ ...formData, menu_name: e.target.value })}
                    required
                    placeholder="请输入菜单名称"
                  />
                </div>
                <div className="form-group">
                  <label>显示排序</label>
                  <input
                    type="number"
                    value={formData.sort === '' ? '' : formData.sort}
                    onChange={(e) => {
                      const value = e.target.value
                      setFormData({ ...formData, sort: value === '' ? '' : Number(value) })
                    }}
                    placeholder="请输入排序数字，数字越小越靠前"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>菜单图标</label>
                  <div className="icon-picker" ref={iconSelectRef}>
                    <button
                      type="button"
                      className="icon-picker-trigger"
                      onClick={() => setIconDropdownOpen((prev) => !prev)}
                    >
                      <span className="icon-picker-left">
                        {formData.icon ? (
                          <>
                            <span className="icon-picker-preview">
                              <MenuIcon name={formData.icon} size={18} />
                            </span>
                            <span className="icon-picker-text">{formData.icon}</span>
                          </>
                        ) : (
                          <span className="icon-picker-placeholder">不设置</span>
                        )}
                      </span>
                      <span className={`icon-picker-caret ${iconDropdownOpen ? 'open' : ''}`}>▾</span>
                    </button>
                    {iconDropdownOpen && (
                      <div className="icon-picker-dropdown" onClick={(e) => e.stopPropagation()}>
                        <div className="icon-picker-grid">
                          {iconOptions.map((opt) => (
                            <button
                              key={opt.label}
                              type="button"
                              className={`icon-picker-item ${
                                (opt.key || '') === (formData.icon || '') ? 'active' : ''
                              }`}
                              onClick={() => {
                                setFormData({ ...formData, icon: opt.key })
                                setIconDropdownOpen(false)
                              }}
                              title={opt.label}
                            >
                              {opt.key ? (
                                <span className="icon-picker-item-ic">
                                  <MenuIcon name={opt.key} size={18} />
                                </span>
                              ) : (
                                <span className="icon-picker-item-none">∅</span>
                              )}
                              <span className="icon-picker-item-label">{opt.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label>组件路径</label>
                  <input
                    type="text"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="如 /dashboard 或 /system/menu"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>权限标识</label>
                  <input
                    type="text"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    placeholder="如 system:menu:list"
                  />
                </div>
                <div className="form-group">
                  <label>显示状态</label>
                  <select
                    value={formData.menu_status}
                    onChange={(e) => setFormData({ ...formData, menu_status: Number(e.target.value) })}
                    required
                  >
                    <option value={2}>启用</option>
                    <option value={1}>停用</option>
                  </select>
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
      {showDetailModal && selectedMenu && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">📋</div>
                <div>
                  <h2>菜单详情</h2>
                  <p className="modal-subtitle">查看菜单完整信息</p>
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
                    <span className="detail-label">菜单ID</span>
                    <span className="detail-value">{selectedMenu.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">菜单名称</span>
                    <span className="detail-value highlight">{selectedMenu.menu_name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">父菜单ID</span>
                    <span className="detail-value">{selectedMenu.parent_id || '顶级菜单'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">图标</span>
                    <span className="detail-value">
                      {selectedMenu.icon ? (
                        <span className="menu-icon-detail">
                          <MenuIcon name={selectedMenu.icon} size={18} />
                          <span>{selectedMenu.icon}</span>
                        </span>
                      ) : (
                        '-'
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">配置信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">权限标识</span>
                    <span className="detail-value">{selectedMenu.value || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">组件路径</span>
                    <span className="detail-value">{selectedMenu.url || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">菜单类型</span>
                    <span className="detail-value">
                      <span className={`status-badge status-${selectedMenu.menu_type}`}>
                        {getMenuTypeText(selectedMenu.menu_type)}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">状态</span>
                    <span className="detail-value">
                      <span className={`status-badge status-${selectedMenu.menu_status}`}>
                        {getMenuStatusText(selectedMenu.menu_status)}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">排序</span>
                    <span className="detail-value">{selectedMenu.sort || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedMenu.create_time)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MenuManagement
