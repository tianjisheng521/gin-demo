import { useState, useEffect, useMemo } from 'react'
import './Page.css'
import './BusinessGroupManagement.css'
import { businessGroupApi } from '../api/index'

interface BusinessGroup {
  id: number
  name: string
  code: string
  parent_id: number
  sort: number
  status: number // 1-启用，2-禁用
  description: string
  create_time?: string
  children?: BusinessGroup[]
  hosts?: Host[]
}

interface Host {
  id: number
  hostName: string
  name: string
  groupId: number
  groupName?: string
  sshIp: string
  status: number
}

interface BusinessGroupForm {
  id: number
  name: string
  code: string
  parentId: number
  sort: number
  status: number
  description: string
}

function BusinessGroupManagement() {
  const [groups, setGroups] = useState<BusinessGroup[]>([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<BusinessGroup | null>(null)
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set())
  const [searchForm, setSearchForm] = useState({ key: '', status: '' })

  const [formData, setFormData] = useState<BusinessGroupForm>({
    id: 0,
    name: '',
    code: '',
    parentId: 0,
    sort: 0,
    status: 1,
    description: '',
  })

  // 获取业务分组列表
  const fetchGroups = async () => {
    setLoading(true)
    try {
      const response = await businessGroupApi.getBusinessGroups();
      setGroups(response.data || []);
      // 默认展开所有节点
      const allIds = new Set<number>()
      const collectIds = (nodes: BusinessGroup[]) => {
        nodes.forEach(node => {
          allIds.add(node.id)
          if (node.children && node.children.length > 0) {
            collectIds(node.children)
          }
        })
      }
      collectIds(response.data || [])
      setExpandedIds(allIds)
    } catch (error) {
      console.error('获取业务分组列表失败:', error)
      alert('获取业务分组列表失败')
      setGroups([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGroups()
  }, [])

  // 过滤分组
  const filteredGroups = useMemo(() => {
    const keyword = searchForm.key.trim().toLowerCase()
    const status = searchForm.status ? Number(searchForm.status) : null

    if (!keyword && !status) return groups

    const filter = (nodes: BusinessGroup[]): BusinessGroup[] => {
      const result: BusinessGroup[] = []
      for (const node of nodes) {
        const children = node.children ? filter(node.children) : []
        const matchName = !keyword || node.name.toLowerCase().includes(keyword) || node.code.toLowerCase().includes(keyword)
        const matchStatus = !status || node.status === status
        const match = matchName && matchStatus

        if (match || children.length > 0) {
          result.push({ ...node, children: children.length > 0 ? children : node.children })
        }
      }
      return result
    }

    return filter(groups)
  }, [groups, searchForm.key, searchForm.status])

  // 切换展开/收起
  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  // 打开创建/编辑弹窗
  const handleOpenModal = (group?: BusinessGroup, presetParentId?: number) => {
    if (group) {
      setIsEdit(true)
      setFormData({
        id: group.id,
        name: group.name,
        code: group.code,
        parentId: group.parent_id,
        sort: group.sort,
        status: group.status,
        description: group.description || '',
      })
    } else {
      setIsEdit(false)
      setFormData({
        id: 0,
        name: '',
        code: '',
        parentId: presetParentId || 0,
        sort: 0,
        status: 1,
        description: '',
      })
    }
    setShowModal(true)
  }

  // 打开详情弹窗
  const handleViewDetail = (group: BusinessGroup) => {
    setSelectedGroup(group)
    setShowDetailModal(true)
  }

  // 关闭弹窗
  const handleCloseModal = () => {
    setShowModal(false)
    setShowDetailModal(false)
    setSelectedGroup(null)
    setIsEdit(false)
  }

  // 提交表单
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (!formData.name.trim()) {
        alert('分组名称不能为空')
        return
      }

      if (!formData.code.trim()) {
        alert('分组编码不能为空')
        return
      }

      // 构建请求数据，确保字段名与后端DTO一致
      const payload: any = {
        name: formData.name.trim(),
        code: formData.code.trim(),
        parentId: formData.parentId,
        sort: formData.sort,
        status: formData.status,
        description: formData.description.trim() || '',
      }

      // 编辑时需要添加id
      if (isEdit) {
        payload.id = formData.id
      }

      if (isEdit) {
        await businessGroupApi.updateBusinessGroup(payload);
        alert('更新业务分组成功');
      } else {
        await businessGroupApi.createBusinessGroup(payload);
        alert('创建业务分组成功');
      }
      handleCloseModal();
      fetchGroups();
    } catch (error) {
      console.error('操作失败:', error);
    }
  }

  // 删除分组
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该业务分组吗？')) {
      return
    }

    try {
      await businessGroupApi.deleteBusinessGroup(id);
      alert('删除成功');
      fetchGroups();
    } catch (error) {
      console.error('删除失败:', error);
    }
  }

  // 获取所有分组ID（用于下拉选择）
  const getAllGroupIds = (nodes: BusinessGroup[]): Array<{ id: number; name: string; level: number }> => {
    const result: Array<{ id: number; name: string; level: number }> = []
    const walk = (items: BusinessGroup[], level: number) => {
      items.forEach(item => {
        result.push({ id: item.id, name: item.name, level })
        if (item.children && item.children.length > 0) {
          walk(item.children, level + 1)
        }
      })
    }
    walk(nodes, 0)
    return result
  }

  const allGroupOptions = useMemo(() => getAllGroupIds(groups), [groups])

  // 渲染分组树
  const renderGroupTree = (nodes: BusinessGroup[], level: number = 0): React.ReactNode => {
    return nodes.map(node => {
      const hasChildren = node.children && node.children.length > 0
      const isExpanded = expandedIds.has(node.id)

      return (
        <div key={node.id} className="group-tree-node">
          <div
            className="group-tree-item"
            style={{ paddingLeft: `${level * 24 + 12}px` }}
          >
            {hasChildren ? (
              <button
                type="button"
                className="group-expand-btn"
                onClick={() => toggleExpand(node.id)}
              >
                {isExpanded ? '▾' : '▸'}
              </button>
            ) : (
              <span className="group-expand-placeholder" />
            )}
            <span className="group-tree-name" title={node.name}>
              {node.name}
            </span>
            <span className="group-tree-code" title={node.code}>
              ({node.code})
            </span>
            <span className={`status-badge status-${node.status}`}>
              {node.status === 1 ? '启用' : '禁用'}
            </span>
            <div className="group-tree-actions">
              <button
                className="btn-action btn-add"
                onClick={() => handleOpenModal(undefined, node.id)}
                title="新增子分组"
              >
                新增子分组
              </button>
              <button
                className="btn-action btn-edit"
                onClick={() => handleOpenModal(node)}
                title="编辑"
              >
                编辑
              </button>
              <button
                className="btn-action btn-view"
                onClick={() => handleViewDetail(node)}
                title="查看"
              >
                查看
              </button>
              <button
                className="btn-action btn-delete"
                onClick={() => handleDelete(node.id)}
                title="删除"
              >
                删除
              </button>
            </div>
          </div>
          {hasChildren && isExpanded && (
            <div className="group-tree-children">
              {renderGroupTree(node.children!, level + 1)}
            </div>
          )}
        </div>
      )
    })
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
    })
  }

  // 查找分组名称
  const findGroupName = (id: number): string => {
    if (id === 0) return '顶级分组'
    const find = (nodes: BusinessGroup[]): string | null => {
      for (const node of nodes) {
        if (node.id === id) return node.name
        if (node.children) {
          const found = find(node.children)
          if (found) return found
        }
      }
      return null
    }
    return find(groups) || `ID: ${id}`
  }

  return (
    <div className="business-group-management">
      <div className="page-header">
        <h1>业务分组管理</h1>
        <p className="page-subtitle">管理业务分组信息</p>
      </div>

      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="分组名称/编码"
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
            <option value="1">启用</option>
            <option value="2">禁用</option>
          </select>
        </div>
        <div className="search-actions">
          <button className="btn-search" onClick={fetchGroups}>
            🔍 搜索
          </button>
          <button
            className="btn-reset"
            onClick={() => {
              setSearchForm({ key: '', status: '' })
              fetchGroups()
            }}
          >
            重置
          </button>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="action-bar">
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增分组
        </button>
        <button className="btn-expand" onClick={() => {
          const allIds = new Set<number>()
          const collectIds = (nodes: BusinessGroup[]) => {
            nodes.forEach(node => {
              allIds.add(node.id)
              if (node.children && node.children.length > 0) {
                collectIds(node.children)
              }
            })
          }
          collectIds(filteredGroups)
          setExpandedIds(allIds)
        }}>
          全部展开
        </button>
        <button className="btn-expand" onClick={() => setExpandedIds(new Set())}>
          全部收起
        </button>
        <button className="btn-expand" onClick={fetchGroups}>
          刷新
        </button>
      </div>

      {/* 分组树 */}
      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : filteredGroups.length === 0 ? (
          <div className="empty-cell">暂无数据</div>
        ) : (
          <div className="group-tree-container">
            {renderGroupTree(filteredGroups)}
          </div>
        )}
      </div>

      {/* 创建/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑业务分组' : '新增业务分组'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    分组名称 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="请输入分组名称"
                  />
                </div>
                <div className="form-group">
                  <label>
                    分组编码 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    required
                    placeholder="请输入分组编码（唯一）"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>上级分组</label>
                  <select
                    value={formData.parentId}
                    onChange={(e) => setFormData({ ...formData, parentId: Number(e.target.value) })}
                  >
                    <option value={0}>顶级分组</option>
                    {allGroupOptions
                      .filter(opt => !isEdit || opt.id !== formData.id)
                      .map(opt => (
                        <option key={opt.id} value={opt.id}>
                          {'  '.repeat(opt.level)}{opt.name}
                        </option>
                      ))}
                  </select>
                </div>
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
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>排序</label>
                  <input
                    type="number"
                    value={formData.sort}
                    onChange={(e) => setFormData({ ...formData, sort: Number(e.target.value) })}
                    placeholder="排序值，数字越小越靠前"
                  />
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
                  {isEdit ? '保存' : '创建'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 查看详情弹窗 */}
      {showDetailModal && selectedGroup && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">📁</div>
                <div>
                  <h2>业务分组详情</h2>
                  <p className="modal-subtitle">查看业务分组完整信息</p>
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
                    <span className="detail-label">分组ID</span>
                    <span className="detail-value">{selectedGroup.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">分组名称</span>
                    <span className="detail-value highlight">{selectedGroup.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">分组编码</span>
                    <span className="detail-value">{selectedGroup.code}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">上级分组</span>
                    <span className="detail-value">
                      {selectedGroup.parent_id === 0
                        ? '顶级分组'
                        : findGroupName(selectedGroup.parent_id)}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">排序</span>
                    <span className="detail-value">{selectedGroup.sort}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">状态</span>
                    <span className="detail-value">
                      <span className={`status-badge status-${selectedGroup.status}`}>
                        {selectedGroup.status === 1 ? '启用' : '禁用'}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item detail-item-full">
                    <span className="detail-label">描述</span>
                    <span className="detail-value">{selectedGroup.description || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedGroup.create_time)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                关闭
              </button>
              <button
                className="btn-primary"
                onClick={() => {
                  handleCloseModal()
                  handleOpenModal(selectedGroup)
                }}
              >
                编辑分组
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BusinessGroupManagement

