import { useEffect, useState, useRef } from 'react'
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom'
import './Layout.css'
import UserProfile from './UserProfile'
import { MenuIcon, isMenuIconKey } from './icons/menuIcons'

interface MenuNode {
  id: number
  parent_id: number
  menu_name: string
  icon?: string
  url?: string
  menu_type: number // 1目录 2菜单 3按钮
  menu_status: number // 1禁用 2启用
  children?: MenuNode[]
}

interface MenuItem {
  key: string
  label: string
  icon?: string
  path?: string
  children?: MenuItem[]
}

function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [user, setUser] = useState(() => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  })
  const token = localStorage.getItem('token')
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set())
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [profileTab, setProfileTab] = useState<'view' | 'edit' | 'password'>('view')
  const userMenuRef = useRef<HTMLDivElement>(null)
  const [menuLoading, setMenuLoading] = useState(false)

  const normalizePath = (url?: string) => {
    if (!url) return undefined
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    const cleaned = url.replace(/^\/+/, '')
    return `/${cleaned}`
  }

  // 构建菜单树
  const buildMenuTree = (list: MenuNode[]): MenuItem[] => {
    const map = new Map<number, MenuItem>()
    const originalChildrenCount = new Map<number, number>() // 保存原始子节点数量
    const menuTypeMap = new Map<number, number>() // 保存菜单类型，用于prune函数判断
    const roots: MenuItem[] = []

    // 第一遍：创建所有菜单项
    list.forEach((m) => {
      if (m.menu_status !== 2) return // 仅显示启用
      if (m.menu_type === 3) return // 按钮不展示在侧边栏
      const item: MenuItem = {
        key: m.id.toString(),
        label: m.menu_name,
        icon: m.icon,
        // 目录(menu_type=1)如果配置了url，也允许作为可点击节点；保证路径为绝对路径
        path: normalizePath(m.url),
        children: [],
      }
      map.set(m.id, item)
      menuTypeMap.set(m.id, m.menu_type) // 保存菜单类型
    })

    // 第二遍：构建树形结构并统计原始子节点数量
    list.forEach((m) => {
      if (m.menu_status !== 2) return
      if (m.menu_type === 3) return
      const current = map.get(m.id)
      if (!current) return
      if (m.parent_id && m.parent_id !== 0) {
        const parent = map.get(m.parent_id)
        if (parent) {
          if (!parent.children) parent.children = []
          parent.children.push(current)
          // 统计原始子节点数量
          const count = originalChildrenCount.get(m.parent_id) || 0
          originalChildrenCount.set(m.parent_id, count + 1)
        } else {
          roots.push(current) // 兜底
        }
      } else {
        roots.push(current)
      }
    })

    // 去掉无子项的目录（menu_type=1且无子项且无path）
    // 注意：如果原始数据中有子节点，即使过滤后为空，也应该保留父节点
    // 对于目录类型（menu_type=1）的菜单，即使没有path和子节点，也应该保留显示
    const prune = (items: MenuItem[]): MenuItem[] => {
      return items
        .map((it) => {
          const itemId = Number(it.key)
          const originalCount = originalChildrenCount.get(itemId) || 0
          const menuType = menuTypeMap.get(itemId) || 0
          const processedChildren = it.children && it.children.length > 0 ? prune(it.children) : undefined
          
          return {
            ...it,
            children: processedChildren,
            // 如果原始数据中有子节点，即使过滤后为空，也保留children为空数组（而不是undefined）
            // 这样父节点就不会被过滤掉
            _hasOriginalChildren: originalCount > 0,
            _menuType: menuType, // 保存菜单类型用于过滤判断
          } as MenuItem & { _hasOriginalChildren?: boolean; _menuType?: number }
        })
        .filter((it) => {
          const hasPath = !!it.path
          const hasChildren = it.children && it.children.length > 0
          const hadOriginalChildren = (it as any)._hasOriginalChildren === true
          const isDirectory = (it as any)._menuType === 1 // 目录类型
          // 保留条件：有路径、有子节点、原始数据中有子节点，或者是目录类型（即使没有path和子节点也显示）
          return hasPath || hasChildren || hadOriginalChildren || isDirectory
        })
        .map((it) => {
          // 移除临时属性
          const { _hasOriginalChildren, _menuType, ...cleanItem } = it as any
          return cleanItem as MenuItem
        })
    }

    return prune(roots)
  }

  const getIcon = (icon?: string) => {
    const map: Record<string, string> = {
      home: '🏠',
      dashboard: '📊',
      star: '⭐',
      menu: '📋',
      user: '👤',
      users: '👥',
      setting: '⚙️',
      system: '🛡️',
      folder: '📁',
      file: '📄',
    }
    if (!icon) return '📁'
    return map[icon.toLowerCase()] || icon
  }

  // 拉取菜单
  const fetchMenus = async () => {
    setMenuLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const res = await fetch('/api/v1/menus?page=1&limit=1000', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await res.json()
      if (data.code === 0) {
        const list: MenuNode[] = data.data?.list || []
        setMenuItems(buildMenuTree(list))
      }
    } catch (err) {
      console.error('加载菜单失败', err)
    } finally {
      setMenuLoading(false)
    }
  }

  // 检查登录状态
  useEffect(() => {
    if (!token || !user) {
      navigate('/login')
      return
    }
    // 拉取菜单
    fetchMenus()
  }, [token, user, navigate])

  // 点击外部关闭用户菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }
    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showUserMenu])

  // 当个人资料模态框关闭时，重新读取用户信息
  useEffect(() => {
    if (!showProfileModal) {
      const userStr = localStorage.getItem('user')
      if (userStr) {
        setUser(JSON.parse(userStr))
      }
    }
  }, [showProfileModal])

  // 监听storage事件，当用户信息更新时自动刷新
  useEffect(() => {
    const handleStorageChange = () => {
      const userStr = localStorage.getItem('user')
      if (userStr) {
        setUser(JSON.parse(userStr))
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  // 根据当前路径自动展开菜单
  useEffect(() => {
    const currentPath = location.pathname
    menuItems.forEach((item) => {
      if (item.children) {
        const hasActiveChild = item.children.some((child) => currentPath === child.path)
        if (hasActiveChild) {
          setExpandedMenus((prev) => new Set(prev).add(item.key))
        }
      }
    })
  }, [location.pathname, menuItems])

  // 如果未登录，不渲染内容
  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const handleMenuClick = (item: MenuItem) => {
    const hasChildren = item.children && item.children.length > 0
    if (hasChildren) {
      // 如果有子菜单，切换展开/折叠
      setExpandedMenus((prev) => {
        const newSet = new Set(prev)
        if (newSet.has(item.key)) {
          newSet.delete(item.key)
        } else {
          newSet.add(item.key)
        }
        return newSet
      })
      return
    }
    if (item.path) {
      // 如果没有子菜单，直接导航
      navigate(item.path)
    }
  }

  const handleSubMenuClick = (path: string, e: React.MouseEvent) => {
    e.stopPropagation()
    navigate(path)
  }

  const isMenuActive = (item: MenuItem): boolean => {
    if (item.path) {
      return location.pathname === item.path
    }
    if (item.children) {
      return item.children.some((child) => location.pathname === child.path)
    }
    return false
  }

  const isSubMenuActive = (path: string): boolean => {
    return location.pathname === path
  }

  return (
    <div className="layout-container">
      {/* 左侧导航栏 */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">⚡</div>
            <span className="logo-text">
              <span className="logo-text-main">devops</span>
              <span className="logo-text-sub">系统</span>
            </span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuLoading && <div className="nav-loading">菜单加载中...</div>}
          {!menuLoading &&
            menuItems.map((item) => {
              const isActive = isMenuActive(item)
              const isExpanded = expandedMenus.has(item.key)
              const hasChildren = item.children && item.children.length > 0

              return (
                <div key={item.key}>
                  <div
                    className={`nav-item ${isActive ? 'active' : ''} ${hasChildren ? 'has-children' : ''}`}
                    onClick={() => handleMenuClick(item)}
                  >
                    <span className="nav-icon">
                      {item.icon ? (
                        isMenuIconKey(item.icon) ? (
                          <MenuIcon name={item.icon} size={18} />
                        ) : (
                          <span className="nav-icon-fallback">{getIcon(item.icon)}</span>
                        )
                      ) : (
                        <span className="nav-icon-empty" />
                      )}
                    </span>
                    <span className="nav-label">{item.label}</span>
                    {hasChildren && (
                      <span className={`nav-arrow ${isExpanded ? 'expanded' : ''}`}>▼</span>
                    )}
                  </div>
                  {hasChildren && isExpanded && (
                    <div className="sub-menu">
                      {item.children!.map((subItem) => (
                        <div
                          key={subItem.key}
                        className={`sub-menu-item ${isSubMenuActive(subItem.path || '') ? 'active' : ''}`}
                        onClick={(e) => subItem.path && handleSubMenuClick(subItem.path, e)}
                        >
                        <span className="sub-menu-icon">
                          {subItem.icon ? (
                            isMenuIconKey(subItem.icon) ? (
                              <MenuIcon name={subItem.icon} size={16} />
                            ) : (
                              <span className="nav-icon-fallback">{getIcon(subItem.icon)}</span>
                            )
                          ) : (
                            <span className="nav-icon-empty" />
                          )}
                        </span>
                          <span className="sub-menu-label">{subItem.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
        </nav>
      </aside>

      {/* 右侧内容区 */}
      <main className="main-content">
        {/* 顶部栏 */}
        <header className="top-header">
          <div className="top-header-content">
            <div className="user-info-top" ref={userMenuRef} style={{ position: 'relative' }}>
              <div
                className="user-info-clickable"
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
              >
                <div className="user-avatar-top">
                  {user?.icon ? (
                    <img src={user.icon} alt="头像" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    <span>{user?.nickname?.[0] || user?.username?.[0] || 'U'}</span>
                  )}
                </div>
                <div className="user-details-top">
                  <span className="user-name-top">{user?.nickname || user?.username || 'User'}</span>
                  <span className="user-role-top">管理员</span>
                </div>
                <span className="user-menu-arrow" style={{ fontSize: '12px', opacity: 0.7 }}>
                  {showUserMenu ? '▲' : '▼'}
                </span>
              </div>
              {showUserMenu && (
                <div className="user-dropdown-menu">
                  <div
                    className="user-menu-item"
                    onClick={() => {
                      setProfileTab('view')
                      setShowProfileModal(true)
                      setShowUserMenu(false)
                    }}
                  >
                    <span className="user-menu-icon">👤</span>
                    <span>查看资料</span>
                  </div>
                  <div
                    className="user-menu-item"
                    onClick={() => {
                      setProfileTab('edit')
                      setShowProfileModal(true)
                      setShowUserMenu(false)
                    }}
                  >
                    <span className="user-menu-icon">✏️</span>
                    <span>修改信息</span>
                  </div>
                  <div
                    className="user-menu-item"
                    onClick={() => {
                      setProfileTab('password')
                      setShowProfileModal(true)
                      setShowUserMenu(false)
                    }}
                  >
                    <span className="user-menu-icon">🔒</span>
                    <span>修改密码</span>
                  </div>
                  <div className="user-menu-divider"></div>
                  <div className="user-menu-item" onClick={handleLogout}>
                    <span className="user-menu-icon">🚪</span>
                    <span>退出登录</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="top-header-border"></div>
        </header>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      {showProfileModal && (
        <UserProfile
          onClose={() => setShowProfileModal(false)}
          initialTab={profileTab}
        />
      )}
    </div>
  )
}

export default Layout
