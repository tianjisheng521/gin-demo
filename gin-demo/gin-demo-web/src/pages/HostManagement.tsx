import { useState, useEffect, useMemo } from 'react'
import './Page.css'
import './HostManagement.css'
import aliyunLogo from '../assets/阿里云.png'
import tencentCloudLogo from '../assets/腾讯云.png'
import baiduCloudLogo from '../assets/百度云.png'
import { hostApi, businessGroupApi, accountAuthApi } from '../api/index'

// 主机接口定义
interface Host {
  id: number
  hostName: string
  groupId: number
  groupName?: string
  privateIp: string
  publicIp: string
  sshIp: string
  sshName: string
  sshKeyId?: number
  sshPort: number
  remark: string
  vendor: number // 1->自建,2->阿里云,3->腾讯云
  region: string
  instanceId: string
  name: string
  os: string
  status: number // 1->认证成功,2->未认证,3->认证失败
  cpu: string
  memory: string
  disk: string
  billingType: string
  createTime?: string
  expireTime?: string
  updateTime?: string
}

// 业务分组接口（用于下拉选择）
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
}

// 账号认证接口
interface AccountAuth {
  id: number
  alias: string
  host: string
  port: number
  name: string
  password: string // 加密后的密码
  type: number
  remark: string
  create_time?: string
  update_time?: string
}

// 主机表单数据
interface HostForm {
  id: number
  hostName: string
  groupId: number
  privateIp: string
  publicIp: string
  sshIp: string
  sshName: string
  sshKeyId: number
  sshPort: number
  remark: string
  vendor: number
  region: string
  instanceId: string
  name: string
  os: string
  status: number
  cpu: string
  memory: string
  disk: string
  billingType: string
  expireTime: string
}

function HostManagement() {
  const [hosts, setHosts] = useState<Host[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showImportModal, setShowImportModal] = useState(false)
  const [importFile, setImportFile] = useState<File | null>(null)
  const [importGroupId, setImportGroupId] = useState<number>(0)
  const [showCloudHostModal, setShowCloudHostModal] = useState(false)
  const [cloudHostStep, setCloudHostStep] = useState(1) // 1-选择云服务商, 2-输入凭据并确认
  const [selectedCloudProvider, setSelectedCloudProvider] = useState<number>(0) // 0-未选择, 2-阿里云, 3-腾讯云, 4-百度云
  const [accessKeyId, setAccessKeyId] = useState<string>('')
  const [accessKeySecret, setAccessKeySecret] = useState<string>('')
  const [isEdit, setIsEdit] = useState(false)
  const [selectedHost, setSelectedHost] = useState<Host | null>(null)
  const [businessGroups, setBusinessGroups] = useState<BusinessGroup[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)
  const [expandedGroupIds, setExpandedGroupIds] = useState<Set<number>>(new Set())
  const [accountAuths, setAccountAuths] = useState<Array<{ id: number; alias: string }>>([])

  const [searchForm, setSearchForm] = useState({
    key: '',
    status: '',
    groupId: '',
  })

  const [formData, setFormData] = useState<HostForm>({
    id: 0,
    hostName: '',
    groupId: 0,
    privateIp: '',
    publicIp: '',
    sshIp: '',
    sshName: 'root',
    sshKeyId: 0,
    sshPort: 22,
    remark: '',
    vendor: 1,
    region: '',
    instanceId: '',
    name: '',
    os: '',
    status: 2,
    cpu: '',
    memory: '',
    disk: '',
    billingType: '',
    expireTime: '',
  })

  // 获取业务分组列表（用于下拉选择）
  const fetchBusinessGroups = async () => {
    try {
      // 使用带主机数量的API
      const response = await businessGroupApi.getBusinessGroupsWithHostCount();
      setBusinessGroups(response.data || []);
    } catch (error) {
      console.error('获取业务分组列表失败:', error)
    }
  }

  // 获取认证凭据列表（用于下拉选择）
  const fetchAccountAuths = async () => {
    try {
      const response = await accountAuthApi.getAllAccountAuths();
      // 只提取id和alias字段用于下拉选择
      const authList = response.data || [];
      setAccountAuths(authList.map(auth => ({ id: auth.id, alias: auth.alias })));
    } catch (error) {
      console.error('获取认证凭据列表失败:', error)
    }
  }

  // 转换主机对象字段：后端snake_case -> 前端camelCase
  const convertHostFields = (host: any): Host => {
    return {
      id: host.id || host.id,
      hostName: host.host_name || host.hostName || '',
      groupId: host.group_id || host.groupId || 0,
      groupName: host.group_name || host.groupName,
      privateIp: host.private_ip || host.privateIp || '',
      publicIp: host.public_ip || host.publicIp || '',
      sshIp: host.ssh_ip || host.sshIp || '',
      sshName: host.ssh_name || host.sshName || '',
      sshKeyId: host.ssh_key_id || host.sshKeyId,
      sshPort: host.ssh_port || host.sshPort || 22,
      remark: host.remark || host.remark || '',
      vendor: host.vendor || host.vendor || 1,
      region: host.region || host.region || '',
      instanceId: host.instance_id || host.instanceId || '',
      name: host.name || host.name || '',
      os: host.os || host.os || '',
      status: host.status || host.status || 2,
      cpu: host.cpu || host.cpu || '',
      memory: host.memory || host.memory || '',
      disk: host.disk || host.disk || '',
      billingType: host.billing_type || host.billingType || '',
      createTime: host.create_time || host.createTime,
      expireTime: host.expire_time || host.expireTime,
      updateTime: host.update_time || host.updateTime,
    };
  };

  // 获取所有分组ID（扁平化）
  const getAllGroupOptions = useMemo(() => {
    const result: Array<{ id: number; name: string; level: number }> = []
    const walk = (items: BusinessGroup[], level: number) => {
      items.forEach(item => {
        result.push({ id: item.id, name: item.name, level })
        if (item.children && item.children.length > 0) {
          walk(item.children, level + 1)
        }
      })
    }
    walk(businessGroups, 0)
    return result
  }, [businessGroups])

  // 获取主机列表
  const fetchHosts = async () => {
    setLoading(true)
    try {
      let result: any;

      if (selectedGroupId) {
        // 如果选中了分组，使用分组接口获取该分组下的主机
        result = await hostApi.getHostsByGroupId(selectedGroupId);
        let allHosts = result.data || [];
        
        // 转换后端返回的snake_case字段为前端需要的camelCase字段
        allHosts = allHosts.map(host => convertHostFields(host));
        
        // 前端过滤：按关键字和状态
        if (searchForm.key) {
          const keyword = searchForm.key.toLowerCase()
          allHosts = allHosts.filter((host: Host) => 
            host.hostName.toLowerCase().includes(keyword) ||
            host.name.toLowerCase().includes(keyword) ||
            (host.sshIp && host.sshIp.includes(keyword)) ||
            (host.privateIp && host.privateIp.includes(keyword)) ||
            (host.publicIp && host.publicIp.includes(keyword))
          )
        }
        if (searchForm.status) {
          allHosts = allHosts.filter((host: Host) => host.status === Number(searchForm.status))
        }

        if (allHosts && allHosts.length > 0) {
          // 前端分页
          const start = (currentPage - 1) * pageSize
          const end = start + pageSize
          const pagedHosts = allHosts.slice(start, end)

          setHosts(pagedHosts)
          setTotal(allHosts.length)
        } else {
          setHosts([]);
          setTotal(0);
        }
      } else {
        // 未选择分组，使用分页接口
        result = await hostApi.getHosts({
          page: currentPage,
          limit: pageSize,
          key: searchForm.key || undefined,
          status: searchForm.status ? Number(searchForm.status) : undefined,
        });
        
        const originalHosts = result.data?.list || [];
        if (originalHosts && originalHosts.length > 0) {
          // 转换后端返回的snake_case字段为前端需要的camelCase字段，并添加模拟的监控数据
          const hostsWithMockData = originalHosts.map(host => {
            const convertedHost = convertHostFields(host);
            return {
              ...convertedHost,
              cpuUsage: Math.random() * 100, // 随机CPU使用率 0-100%
              memoryUsage: Math.random() * 100, // 随机内存使用率 0-100%
              diskUsage: Math.random() * 100, // 随机磁盘使用率 0-100%
              processCount: Math.floor(Math.random() * 100) + 10, // 随机进程数 10-110
              portCount: Math.floor(Math.random() * 50) + 10, // 随机端口数 10-60
              isOnline: Math.random() > 0.3 // 70%概率在线
            };
          });
          setHosts(hostsWithMockData);
        } else {
          setHosts([]);
        }
        setTotal(result.data?.count || 0)
      }
    } catch (error) {
      console.error('获取主机列表失败:', error)
      alert('获取主机列表失败')
      setHosts([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBusinessGroups()
    fetchAccountAuths()
  }, [])

  useEffect(() => {
    fetchHosts()
  }, [currentPage, pageSize, searchForm.key, searchForm.status, selectedGroupId])

  // 搜索
  const handleSearch = () => {
    setCurrentPage(1)
    fetchHosts()
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '', status: '', groupId: '' })
    setSelectedGroupId(null)
    setCurrentPage(1)
    setTimeout(() => {
      fetchHosts()
    }, 100)
  }

  // 切换分组展开/收起
  const toggleGroupExpand = (id: number) => {
    setExpandedGroupIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  // 选择分组
  const handleSelectGroup = (groupId: number | null) => {
    setSelectedGroupId(groupId)
    setCurrentPage(1)
    // fetchHosts会在useEffect中自动触发
  }

  // 渲染业务分组树
  const renderGroupTree = (nodes: BusinessGroup[], level: number = 0): React.ReactNode => {
    return nodes.map(node => {
      const hasChildren = node.children && node.children.length > 0
      const isExpanded = expandedGroupIds.has(node.id)
      const isSelected = selectedGroupId === node.id

      return (
        <div key={node.id} className="group-tree-node">
          <div
            className={`group-tree-item ${isSelected ? 'selected' : ''}`}
            style={{ paddingLeft: `${level * 20 + 8}px` }}
            onClick={() => handleSelectGroup(node.id)}
          >
            {hasChildren ? (
              <button
                type="button"
                className="group-expand-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleGroupExpand(node.id)
                }}
              >
                {isExpanded ? '▾' : '▸'}
              </button>
            ) : (
              <span className="group-expand-placeholder">•</span>
            )}
            <span className="group-tree-name">{node.name}</span>
            {node.host_count !== undefined && (
              <span className="group-host-count">({node.host_count})</span>
            )}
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

  // 打开创建/编辑弹窗
  const handleOpenModal = (host?: Host) => {
    if (host) {
      setIsEdit(true)
      setSelectedHost(host)
      setFormData({
        id: host.id,
        hostName: host.hostName,
        groupId: host.groupId,
        privateIp: host.privateIp || '',
        publicIp: host.publicIp || '',
        sshIp: host.sshIp,
        sshName: host.sshName || 'root',
        sshKeyId: host.sshKeyId || 0,
        sshPort: host.sshPort || 22,
        remark: host.remark || '',
        vendor: host.vendor || 1,
        region: host.region || '',
        instanceId: host.instanceId || '',
        name: host.name || '',
        os: host.os || '',
        status: host.status || 2,
        cpu: host.cpu || '',
        memory: host.memory || '',
        disk: host.disk || '',
        billingType: host.billingType || '',
        expireTime: host.expireTime || '',
      })
    } else {
      setIsEdit(false)
      setSelectedHost(null)
      setFormData({
        id: 0,
        hostName: '',
        groupId: 0,
        privateIp: '',
        publicIp: '',
        sshIp: '',
        sshName: 'root',
        sshKeyId: 0,
        sshPort: 22,
        remark: '',
        vendor: 1,
        region: '',
        instanceId: '',
        name: '',
        os: '',
        status: 2,
        cpu: '',
        memory: '',
        disk: '',
        billingType: '',
        expireTime: '',
      })
    }
    setShowModal(true)
  }

  // 打开查看详情弹窗
  const handleViewDetail = async (id: number) => {
    try {
      const response = await hostApi.getHostById(id);
      setSelectedHost(response.data)
      setShowDetailModal(true)
    } catch (error) {
      console.error('获取主机详情失败:', error)
    }
  }

  // 关闭弹窗
  const handleCloseModal = () => {
    setShowModal(false)
    setShowDetailModal(false)
    setShowImportModal(false)
    setShowCloudHostModal(false)
    setSelectedHost(null)
    setIsEdit(false)
    setImportFile(null)
    setImportGroupId(0)
    setCloudHostStep(1)
    setSelectedCloudProvider(0)
    setAccessKeyId('')
    setAccessKeySecret('')
  }

  // 下载导入模板
  const handleDownloadTemplate = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('请先登录')
        return
      }

      const response = await fetch('/api/v1/cmdb/hosts/import/template', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('下载失败')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = '主机导入模板.xlsx'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('下载模板失败:', error)
      alert('下载模板失败')
    }
  }

  // 导入主机
  const handleImportHosts = async () => {
    if (!importFile) {
      alert('请选择Excel文件')
      return
    }

    if (!importGroupId) {
      alert('请选择分组')
      return
    }

    try {
      const response = await hostApi.importHosts(importFile, importGroupId);
      const { successCount, totalCount, failedCount } = response.data || {};
      alert(`导入完成！成功: ${successCount}条，失败: ${failedCount}条，总计: ${totalCount}条`);
      handleCloseModal();
      fetchHosts();
    } catch (error) {
      console.error('导入失败:', error);
    }
  }

  // 格式化时间用于输入框
  const formatDateTimeForInput = (timeStr: string) => {
    if (!timeStr) return ''
    const date = new Date(timeStr)
    if (isNaN(date.getTime())) return ''
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day}T${hours}:${minutes}`
  }

  // 格式化时间用于显示
  const formatTime = (timeStr?: string) => {
    if (!timeStr) return '-'
    const date = new Date(timeStr)
    if (isNaN(date.getTime())) return timeStr
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // 获取状态文本
  const getStatusText = (status: number) => {
    const statusMap: Record<number, string> = {
      1: '认证成功',
      2: '未认证',
      3: '认证失败',
    }
    return statusMap[status] || '未知'
  }

  // 获取供应商文本
  const getVendorText = (vendor: number) => {
    const vendorMap: Record<number, string> = {
      1: '自建',
      2: '阿里云',
      3: '腾讯云',
    }
    return vendorMap[vendor] || '未知'
  }

  // 查找分组名称
  const findGroupName = (groupId: number): string => {
    const find = (nodes: BusinessGroup[]): string | null => {
      for (const node of nodes) {
        if (node.id === groupId) return node.name
        if (node.children) {
          const found = find(node.children)
          if (found) return found
        }
      }
      return null
    }
    return find(businessGroups) || `ID: ${groupId}`
  }

  // 分页计算
  const totalPages = Math.ceil(total / pageSize) || 1

  return (
    <div className="host-management">
      <div className="page-header">
        <h1>主机管理</h1>
        <p className="page-subtitle">管理系统主机信息</p>
      </div>

      <div className="host-management-layout">
        {/* 左侧业务分组树 */}
        <div className="group-tree-sidebar">
          <div className="group-tree-header">
            <h3>业务分组</h3>
            <div className="group-tree-header-right">
              <span className="group-count-info">{businessGroups.length}</span>
              <button
                className="btn-refresh-tree"
                onClick={fetchBusinessGroups}
                title="刷新分组树"
              >
                🔍
              </button>
            </div>
          </div>
          <div className="group-tree-container">
            {businessGroups.length === 0 ? (
              <div className="group-tree-empty">暂无分组数据</div>
            ) : (
              <div className="group-tree">
                <div
                  className={`group-tree-item ${selectedGroupId === null ? 'selected' : ''}`}
                  onClick={() => handleSelectGroup(null)}
                  style={{ paddingLeft: '8px' }}
                >
                  <span className="group-expand-placeholder">•</span>
                  <span className="group-tree-name">全部主机</span>
                </div>
                {renderGroupTree(businessGroups)}
              </div>
            )}
          </div>
        </div>

        {/* 右侧主机列表 */}
        <div className="host-list-content">
          {/* 搜索栏 */}
          <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="主机名/IP地址"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <div className="search-item">
          <label>状态</label>
          <select
            value={searchForm.status}
            onChange={(e) => setSearchForm({ ...searchForm, status: e.target.value })}
          >
            <option value="">全部</option>
            <option value="1">认证成功</option>
            <option value="2">未认证</option>
            <option value="3">认证失败</option>
          </select>
        </div>
        <div className="search-item">
          <label>业务分组</label>
          <select
            value={searchForm.groupId}
            onChange={(e) => setSearchForm({ ...searchForm, groupId: e.target.value })}
          >
            <option value="">全部</option>
            {getAllGroupOptions.map((group) => (
              <option key={group.id} value={group.id}>
                {'  '.repeat(group.level)}{group.name}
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
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增主机
        </button>
        <button className="btn-import" onClick={() => setShowImportModal(true)}>
          📥 导入主机
        </button>
        <button 
          className="btn-cloud" 
          onClick={() => {
            setShowCloudHostModal(true)
            setCloudHostStep(1)
            setSelectedCloudProvider(0)
          }}
          style={{
            padding: '10px 20px',
            borderRadius: '4px',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            fontWeight: 500,
            background: 'linear-gradient(135deg, rgba(126, 87, 255, 0.2), rgba(0, 224, 255, 0.2))',
            border: '1px solid rgba(126, 87, 255, 0.3)',
            color: '#e8f0ff',
          }}
        >
          ☁️ 云主机
        </button>
        {selectedIds.length > 0 && (
          <button className="btn-danger" onClick={async () => {
            if (!confirm(`确定要删除选中的 ${selectedIds.length} 个主机吗？`)) {
              return
            }

            try {
              // 逐个删除（如果后端支持批量删除接口，可以优化）
              let successCount = 0
              let failCount = 0

              for (const id of selectedIds) {
                try {
                  await hostApi.deleteHost(id);
                  successCount++
                } catch (error) {
                  failCount++
                }
              }

              alert(`批量删除完成！成功: ${successCount}条，失败: ${failCount}条`)
              setSelectedIds([])
              fetchHosts()
            } catch (error) {
              console.error('批量删除失败:', error)
              alert('批量删除失败')
            }
          }}>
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
            <table className="host-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>
                    <input
                      type="checkbox"
                      checked={selectedIds.length === hosts.length && hosts.length > 0}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedIds(hosts.map(h => h.id))
                        } else {
                          setSelectedIds([])
                        }
                      }}
                    />
                  </th>
                  <th style={{ width: '150px' }}>主机</th>
                  <th style={{ width: '120px' }}>IP地址</th>
                  <th style={{ width: '100px' }}>CPU</th>
                  <th style={{ width: '100px' }}>内存</th>
                  <th style={{ width: '100px' }}>磁盘</th>
                  <th style={{ width: '80px' }}>进程</th>
                  <th style={{ width: '80px' }}>端口</th>
                  <th style={{ width: '100px' }}>配置</th>
                  <th style={{ width: '80px' }}>状态</th>
                  <th style={{ width: '80px' }}>认证</th>
                  <th style={{ width: '80px' }}>类型</th>
                  <th style={{ width: 'auto' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {hosts.length === 0 ? (
                  <tr>
                    <td colSpan={13} className="empty-cell">
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  hosts.map((host) => (
                    <tr key={host.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(host.id)}
                          onChange={() => {
                            if (selectedIds.includes(host.id)) {
                              setSelectedIds(selectedIds.filter(id => id !== host.id))
                            } else {
                              setSelectedIds([...selectedIds, host.id])
                            }
                          }}
                        />
                      </td>
                      <td>
                        <div className="host-info">
                          <span className="host-icon">🐧</span>
                          <span className="host-name">{host.ssh_ip || host.sshIp || host.host_name || host.hostName || '-'}</span>
                        </div>
                      </td>
                      <td>
                        <div className="ip-info">
                          <div className="ip-item public-ip">
                            <span className="ip-icon">🌐</span>
                            <span>{host.public_ip || host.publicIp || '-'}</span>
                          </div>
                          <div className="ip-item private-ip">
                            <span className="ip-icon">🔒</span>
                            <span>{host.ssh_ip || host.sshIp || host.private_ip || host.privateIp || '-'}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="progress-cell">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${host.cpuUsage?.toFixed(0) || 0}%` }}
                            ></div>
                          </div>
                          <span className="progress-text">{host.cpuUsage?.toFixed(2) || '0.00'}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="progress-cell">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${host.memoryUsage?.toFixed(0) || 0}%` }}
                            ></div>
                          </div>
                          <span className="progress-text">{host.memoryUsage?.toFixed(2) || '0.00'}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="progress-cell">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${host.diskUsage?.toFixed(0) || 0}%` }}
                            ></div>
                          </div>
                          <span className="progress-text">{host.diskUsage?.toFixed(2) || '0.00'}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="metric-item">
                          <span className="metric-icon">📊</span>
                          <span>{host.processCount || 0}</span>
                        </div>
                      </td>
                      <td>
                        <div className="metric-item">
                          <span className="metric-icon">🔌</span>
                          <span>{host.portCount || 0}</span>
                        </div>
                      </td>
                      <td>
                        <div className="config-info">
                          <span className="config-icon">⚙️</span>
                          <span>{host.cpu || '4核'}{host.memory ? `, ${host.memory}` : ', 7G'}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${host.isOnline ? 'status-online' : 'status-offline'}`}>
                          {host.isOnline ? '在线' : '离线'}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge status-${host.status || 0}`}>
                          {getStatusText(host.status)}
                        </span>
                      </td>
                      <td>
                        <div className="vendor-info">
                          <span className="vendor-icon">📁</span>
                          <span>{getVendorText(host.vendor)}</span>
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={() => handleOpenModal(host)}
                            title="编辑"
                          >
                            编辑
                          </button>
                          <button
                            className="btn-action btn-view"
                            onClick={() => handleViewDetail(host.id)}
                            title="查看"
                          >
                            查看
                          </button>
                          <button
                            className="btn-action btn-delete"
                            onClick={async () => {
                              if (!confirm('确定要删除该主机吗？')) {
                                return
                              }

                              try {
                                await hostApi.deleteHost(host.id);
                                alert('删除成功');
                                fetchHosts();
                              } catch (error) {
                                console.error('删除失败:', error);
                                alert('删除失败');
                              }
                            }}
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
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑主机' : '新增主机'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={async (e) => {
              e.preventDefault()
              try {
                if (!formData.hostName.trim()) {
                  alert('主机名称不能为空')
                  return
                }

                if (!formData.name.trim()) {
                  alert('ECS主机名称不能为空')
                  return
                }

                if (!formData.sshIp.trim()) {
                  alert('SSH连接IP不能为空')
                  return
                }

                if (!formData.groupId) {
                  alert('请选择业务分组')
                  return
                }

                const payload: any = {
                  hostName: formData.hostName.trim(),
                  name: formData.name.trim(), // 使用name字段，而不是重复使用hostName
                  groupId: formData.groupId,
                  sshIp: formData.sshIp.trim(),
                  sshName: formData.sshName.trim() || 'root',
                  sshKeyId: formData.sshKeyId || undefined,
                  sshPort: formData.sshPort || 22,
                  remark: formData.remark.trim() || undefined,
                  vendor: formData.vendor || 1,
                  status: formData.status || 2,
                  privateIp: formData.privateIp.trim() || undefined,
                  publicIp: formData.publicIp.trim() || undefined,
                  region: formData.region.trim() || undefined,
                  instanceId: formData.instanceId.trim() || undefined,
                  os: formData.os.trim() || undefined,
                  cpu: formData.cpu.trim() || undefined,
                  memory: formData.memory.trim() || undefined,
                  disk: formData.disk.trim() || undefined,
                  billingType: formData.billingType.trim() || undefined,
                  expireTime: formData.expireTime ? formData.expireTime.replace('T', ' ') : undefined,
                }

                if (isEdit) {
                  payload.id = formData.id
                }

                try {
                  if (isEdit) {
                    await hostApi.updateHost(payload);
                    alert('更新主机成功');
                  } else {
                    await hostApi.createHost(payload);
                    alert('创建主机成功');
                  }
                  handleCloseModal();
                  fetchHosts();
                } catch (error) {
                  console.error('操作失败:', error);
                }
              } catch (error) {
                console.error('操作失败:', error)
                alert('操作失败')
              }
            }}>
              <div className="form-group">
                <label>
                  主机名称 <span className="required">*</span>
                </label>
                <input
                  type="text"
                  value={formData.hostName}
                  onChange={(e) => setFormData({ ...formData, hostName: e.target.value })}
                  required
                  placeholder="请输入主机名称"
                />
              </div>

              <div className="form-group">
                <label>
                  所属分组 <span className="required">*</span>
                </label>
                <select
                  value={formData.groupId}
                  onChange={(e) => setFormData({ ...formData, groupId: Number(e.target.value) })}
                  required
                >
                  <option value={0}>请选择分组</option>
                  {getAllGroupOptions.map((group) => (
                    <option key={group.id} value={group.id}>
                      {'  '.repeat(group.level)}{group.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>SSH连接</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={formData.sshName}
                    onChange={(e) => setFormData({ ...formData, sshName: e.target.value })}
                    placeholder="用户名"
                    style={{ width: '120px' }}
                  />
                  <span style={{ color: '#a0b4c9' }}>@</span>
                  <input
                    type="text"
                    value={formData.sshIp}
                    onChange={(e) => setFormData({ ...formData, sshIp: e.target.value })}
                    placeholder="IP地址"
                    style={{ flex: 1, minWidth: '150px' }}
                  />
                  <span style={{ color: '#a0b4c9' }}>-p</span>
                  <input
                    type="number"
                    value={formData.sshPort}
                    onChange={(e) => setFormData({ ...formData, sshPort: Number(e.target.value) })}
                    placeholder="22"
                    min="1"
                    max="65535"
                    style={{ width: '80px' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  认证凭据 <span className="required">*</span>
                </label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <select
                    value={formData.sshKeyId}
                    onChange={(e) => setFormData({ ...formData, sshKeyId: Number(e.target.value) })}
                    required
                    style={{ flex: 1 }}
                  >
                    <option value={0}>请选择认证凭据</option>
                    {accountAuths.map((auth) => (
                      <option key={auth.id} value={auth.id}>
                        {auth.alias}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      // 打开新窗口跳转到主机凭据页面
                      window.open('/#/config/ecskey', '_blank')
                      // 刷新认证凭据列表
                      setTimeout(() => {
                        fetchAccountAuths()
                      }, 1000)
                    }}
                    style={{
                      padding: '10px 16px',
                      border: '1px solid rgba(230, 162, 60, 0.3)',
                      borderRadius: '6px',
                      background: 'rgba(230, 162, 60, 0.15)',
                      color: '#ffd54f',
                      fontSize: '14px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    ➕ 创建凭据
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>备注</label>
                <textarea
                  value={formData.remark}
                  onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                  placeholder="请输入备注信息"
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    fontSize: '14px',
                    color: '#e8f0ff',
                    background: 'rgba(255, 255, 255, 0.05)',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                  }}
                />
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
      {showDetailModal && selectedHost && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-detail modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">🖥️</div>
                <div>
                  <h2>主机详情</h2>
                  <p className="modal-subtitle">查看主机完整信息</p>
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
                    <span className="detail-label">主机ID</span>
                    <span className="detail-value">{selectedHost.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">主机名称</span>
                    <span className="detail-value highlight">{selectedHost.hostName}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">ECS主机名称</span>
                    <span className="detail-value">{selectedHost.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">业务分组</span>
                    <span className="detail-value">
                      {selectedHost.group_name || selectedHost.groupName || findGroupName(selectedHost.group_id || selectedHost.groupId)}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">状态</span>
                    <span className="detail-value">
                      <span className={`status-badge status-${selectedHost.status}`}>
                        {getStatusText(selectedHost.status)}
                      </span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">供应商</span>
                    <span className="detail-value">{getVendorText(selectedHost.vendor)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">网络信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">SSH连接IP</span>
                    <span className="detail-value">{selectedHost.ssh_ip || selectedHost.sshIp}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">SSH端口</span>
                    <span className="detail-value">{selectedHost.ssh_port || selectedHost.sshPort || 22}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">SSH用户名</span>
                    <span className="detail-value">{selectedHost.ssh_name || selectedHost.sshName || 'root'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">私网IP</span>
                    <span className="detail-value">{selectedHost.private_ip || selectedHost.privateIp || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">公网IP</span>
                    <span className="detail-value">{selectedHost.public_ip || selectedHost.publicIp || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">区域</span>
                    <span className="detail-value">{selectedHost.region || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">系统信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item">
                    <span className="detail-label">操作系统</span>
                    <span className="detail-value">{selectedHost.os || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">CPU</span>
                    <span className="detail-value">{selectedHost.cpu || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">内存</span>
                    <span className="detail-value">{selectedHost.memory || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">磁盘</span>
                    <span className="detail-value">{selectedHost.disk || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">实例ID</span>
                    <span className="detail-value">{selectedHost.instance_id || selectedHost.instanceId || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">计费方式</span>
                    <span className="detail-value">{selectedHost.billing_type || selectedHost.billingType || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">其他信息</h3>
                <div className="detail-list detail-list-grid">
                  <div className="detail-item detail-item-full">
                    <span className="detail-label">备注</span>
                    <span className="detail-value">{selectedHost.remark || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedHost.create_time || selectedHost.createTime)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">到期时间</span>
                    <span className="detail-value">{formatTime(selectedHost.expire_time || selectedHost.expireTime)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">更新时间</span>
                    <span className="detail-value">{formatTime(selectedHost.update_time || selectedHost.updateTime)}</span>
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
                  handleOpenModal(selectedHost)
                }}
              >
                编辑主机
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 导入云主机弹窗 */}
      {showCloudHostModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>导入云主机</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              {/* 步骤指示器 */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '30px', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: cloudHostStep >= 1 ? 'linear-gradient(135deg, rgba(0, 224, 255, 0.3), rgba(126, 87, 255, 0.3))' : 'rgba(255, 255, 255, 0.1)',
                      border: cloudHostStep >= 1 ? '2px solid rgba(0, 224, 255, 0.5)' : '2px solid rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: cloudHostStep >= 1 ? '#8fe3ff' : '#8fa4bd',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    1
                  </div>
                  <span style={{ fontSize: '14px', color: cloudHostStep >= 1 ? '#8fe3ff' : '#8fa4bd' }}>
                    选择云服务商
                  </span>
                </div>
                <div
                  style={{
                    width: '60px',
                    height: '2px',
                    background: cloudHostStep >= 2 ? 'rgba(0, 224, 255, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: cloudHostStep >= 2 ? 'linear-gradient(135deg, rgba(0, 224, 255, 0.3), rgba(126, 87, 255, 0.3))' : 'rgba(255, 255, 255, 0.1)',
                      border: cloudHostStep >= 2 ? '2px solid rgba(0, 224, 255, 0.5)' : '2px solid rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: cloudHostStep >= 2 ? '#8fe3ff' : '#8fa4bd',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    2
                  </div>
                  <span style={{ fontSize: '14px', color: cloudHostStep >= 2 ? '#8fe3ff' : '#8fa4bd' }}>
                    输入凭据并确认
                  </span>
                </div>
              </div>

              {/* 步骤1: 选择云服务商 */}
              {cloudHostStep === 1 && (
                <div>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label style={{ marginBottom: '16px', display: 'block', fontSize: '14px', color: '#a0b4c9' }}>
                      选择云服务商
                    </label>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                      {/* 阿里云 */}
                      <div
                        onClick={() => setSelectedCloudProvider(2)}
                        style={{
                          padding: '20px',
                          border: selectedCloudProvider === 2 ? '2px solid rgba(0, 224, 255, 0.5)' : '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          background: selectedCloudProvider === 2 ? 'rgba(0, 224, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          minWidth: '120px',
                        }}
                      >
                        <div
                          style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '8px',
                            background: '#FF6A00',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                        >
                          {/* 阿里云官方图标 */}
                          <img 
                            src={aliyunLogo}
                            alt="阿里云"
                            style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                          />
                        </div>
                        <input
                          type="radio"
                          checked={selectedCloudProvider === 2}
                          onChange={() => setSelectedCloudProvider(2)}
                          style={{ accentColor: '#00e0ff' }}
                        />
                        <span style={{ fontSize: '14px', color: '#e8f0ff' }}>阿里云</span>
                      </div>

                      {/* 腾讯云 */}
                      <div
                        onClick={() => setSelectedCloudProvider(3)}
                        style={{
                          padding: '20px',
                          border: selectedCloudProvider === 3 ? '2px solid rgba(0, 224, 255, 0.5)' : '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          background: selectedCloudProvider === 3 ? 'rgba(0, 224, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          minWidth: '120px',
                        }}
                      >
                        <div
                          style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #00D4FF 0%, #0066FF 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                        >
                          {/* 腾讯云官方图标 */}
                          <img 
                            src={tencentCloudLogo}
                            alt="腾讯云"
                            style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                          />
                        </div>
                        <input
                          type="radio"
                          checked={selectedCloudProvider === 3}
                          onChange={() => setSelectedCloudProvider(3)}
                          style={{ accentColor: '#00e0ff' }}
                        />
                        <span style={{ fontSize: '14px', color: '#e8f0ff' }}>腾讯云</span>
                      </div>

                      {/* 百度云 */}
                      <div
                        onClick={() => setSelectedCloudProvider(4)}
                        style={{
                          padding: '20px',
                          border: selectedCloudProvider === 4 ? '2px solid rgba(0, 224, 255, 0.5)' : '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          background: selectedCloudProvider === 4 ? 'rgba(0, 224, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          minWidth: '120px',
                        }}
                      >
                        <div
                          style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '8px',
                            background: '#3385FF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                        >
                          {/* 百度云官方图标 */}
                          <img 
                            src={baiduCloudLogo}
                            alt="百度云"
                            style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                          />
                        </div>
                        <input
                          type="radio"
                          checked={selectedCloudProvider === 4}
                          onChange={() => setSelectedCloudProvider(4)}
                          style={{ accentColor: '#00e0ff' }}
                        />
                        <span style={{ fontSize: '14px', color: '#e8f0ff' }}>百度云</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 步骤2: 输入凭据并确认 */}
              {cloudHostStep === 2 && (
                <div>
                  <div className="form-group">
                    <label>
                      AccessKey ID <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={accessKeyId}
                      onChange={(e) => setAccessKeyId(e.target.value)}
                      placeholder="请输入AccessKey ID"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '14px',
                        color: '#e8f0ff',
                        background: 'rgba(255, 255, 255, 0.05)',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      AccessKey Secret <span className="required">*</span>
                    </label>
                    <input
                      type="password"
                      value={accessKeySecret}
                      onChange={(e) => setAccessKeySecret(e.target.value)}
                      placeholder="请输入AccessKey Secret"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '14px',
                        color: '#e8f0ff',
                        background: 'rgba(255, 255, 255, 0.05)',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  <div style={{ marginTop: '8px', marginBottom: '16px' }}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        let url = ''
                        switch (selectedCloudProvider) {
                          case 2: // 阿里云
                            url = 'https://help.aliyun.com/document_detail/53045.html'
                            break
                          case 3: // 腾讯云
                            url = 'https://cloud.tencent.com/document/product/598/37140'
                            break
                          case 4: // 百度云
                            url = 'https://cloud.baidu.com/doc/Reference/s/9jwvz2egb'
                            break
                          default:
                            alert('请先选择云服务商')
                            return
                        }
                        if (url) {
                          window.open(url, '_blank')
                        }
                      }}
                      style={{
                        color: '#00e0ff',
                        fontSize: '14px',
                        textDecoration: 'none',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.textDecoration = 'underline'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.textDecoration = 'none'
                      }}
                    >
                      如何获取AccessKey?
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                取消
              </button>
              {cloudHostStep === 1 ? (
                <button
                  className="btn-primary"
                  onClick={() => {
                    if (selectedCloudProvider === 0) {
                      alert('请选择云服务商')
                      return
                    }
                    setCloudHostStep(2)
                  }}
                >
                  下一步
                </button>
              ) : (
                <>
                  <button
                    className="btn-secondary"
                    onClick={() => setCloudHostStep(1)}
                  >
                    上一步
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      if (!accessKeyId.trim()) {
                        alert('请输入AccessKey ID')
                        return
                      }
                      if (!accessKeySecret.trim()) {
                        alert('请输入AccessKey Secret')
                        return
                      }
                      // TODO: 实现云主机导入逻辑
                      alert('云主机导入功能开发中...')
                    }}
                  >
                    确认导入
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 导入主机弹窗 */}
      {showImportModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Excel导入主机</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              {/* 模板下载 */}
              <div className="form-group">
                <label>模板下载</label>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'linear-gradient(135deg, rgba(0, 224, 255, 0.2), rgba(126, 87, 255, 0.2))',
                    border: '1px solid rgba(0, 224, 255, 0.3)',
                    color: '#e8f0ff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  📥 下载模板
                </button>
              </div>

              {/* 选择分组 */}
              <div className="form-group">
                <label>选择分组</label>
                <select
                  value={importGroupId}
                  onChange={(e) => setImportGroupId(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#e8f0ff',
                    background: 'rgba(255, 255, 255, 0.05)',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23e8f0ff' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                    paddingRight: '36px',
                  }}
                >
                  <option value={0}>请选择分组</option>
                  {getAllGroupOptions.map((group) => (
                    <option key={group.id} value={group.id}>
                      {'  '.repeat(group.level)}{group.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* 上传Excel */}
              <div className="form-group">
                <label>上传Excel</label>
                <div>
                  <input
                    type="file"
                    id="excel-file-input"
                    accept=".xlsx,.xls"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      setImportFile(file || null)
                    }}
                    style={{ display: 'none' }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById('excel-file-input')?.click()
                    }}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      background: 'linear-gradient(135deg, rgba(0, 224, 255, 0.2), rgba(126, 87, 255, 0.2))',
                      border: '1px solid rgba(0, 224, 255, 0.3)',
                      color: '#e8f0ff',
                    }}
                  >
                    选择文件
                  </button>
                  {importFile && (
                    <span style={{ marginLeft: '12px', color: '#8fe3ff', fontSize: '14px' }}>
                      {importFile.name}
                    </span>
                  )}
                </div>
                <p style={{ marginTop: '8px', fontSize: '12px', color: '#8fa4bd' }}>
                  请上传Excel文件 (.xlsx或.xls格式)
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                取消
              </button>
              <button className="btn-primary" onClick={handleImportHosts}>
                导入主机
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HostManagement

