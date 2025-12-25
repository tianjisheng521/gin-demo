import { useState, useEffect } from 'react'
import './Page.css'
import './HostCredentials.css'
import { accountAuthApi } from '../api/index'

// 主机凭据接口定义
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

// 主机凭据表单数据
interface AccountAuthForm {
  id: number
  alias: string
  host: string
  port: number
  name: string
  password: string // 明文密码
  type: number
  remark: string
}

function HostCredentials() {
  const [accounts, setAccounts] = useState<AccountAuth[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState<AccountAuth | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [decryptedPassword, setDecryptedPassword] = useState<string>('')

  const [searchForm, setSearchForm] = useState({
    key: '',
  })

  const [formData, setFormData] = useState<AccountAuthForm>({
    id: 0,
    alias: '',
    host: '', // 暂时隐藏，但后端需要，默认值可以后续处理
    port: 22,
    name: '',
    password: '',
    type: 1, // 1-密码认证, 2-密钥认证, 3-公钥认证
    remark: '',
  })

  // 获取主机凭据列表
  const fetchAccounts = async () => {
    setLoading(true)
    try {
      const response = await accountAuthApi.getAccountAuths({
        page: currentPage,
        limit: pageSize,
        key: searchForm.key || undefined,
      });
      setAccounts(response.data?.list || []);
      setTotal(response.data?.count || 0);
    } catch (error) {
      console.error('获取主机凭据列表失败:', error)
      alert('获取主机凭据列表失败')
      setAccounts([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAccounts()
  }, [currentPage, pageSize, searchForm.key])

  // 搜索
  const handleSearch = () => {
    setCurrentPage(1)
    fetchAccounts()
  }

  // 重置搜索
  const handleReset = () => {
    setSearchForm({ key: '' })
    setCurrentPage(1)
    setTimeout(() => {
      fetchAccounts()
    }, 100)
  }

  // 打开创建/编辑弹窗
  const handleOpenModal = (account?: AccountAuth) => {
    if (account) {
      setIsEdit(true)
      setSelectedAccount(account)
      setFormData({
        id: account.id,
        alias: account.alias,
        host: account.host || '0.0.0.0', // 确保有值
        port: account.port,
        name: account.name,
        password: '', // 编辑时不显示密码，需要单独解密
        type: account.type,
        remark: account.remark || '',
      })
    } else {
      setIsEdit(false)
      setSelectedAccount(null)
      setFormData({
        id: 0,
        alias: '',
        host: '0.0.0.0', // 默认值，隐藏字段
        port: 22,
        name: '',
        password: '',
        type: 1, // 默认密码认证
        remark: '',
      })
    }
    setShowPassword(false)
    setDecryptedPassword('')
    setShowModal(true)
  }

  // 打开查看详情弹窗
  const handleViewDetail = async (id: number) => {
    try {
      const response = await accountAuthApi.getAccountAuthById(id);
      setSelectedAccount(response.data)
      setShowDetailModal(true)
    } catch (error) {
      console.error('获取主机凭据详情失败:', error)
    }
  }

  // 解密密码
  const handleDecryptPassword = async (id: number) => {
    try {
      const response = await accountAuthApi.decryptPassword(id);
      setDecryptedPassword(response.data?.password || '');
      setShowPassword(true);
    } catch (error) {
      console.error('解密密码失败:', error);
    }
  }

  // 关闭弹窗
  const handleCloseModal = () => {
    setShowModal(false)
    setShowDetailModal(false)
    setSelectedAccount(null)
    setIsEdit(false)
    setShowPassword(false)
    setDecryptedPassword('')
  }

  // 格式化时间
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

  // 获取类型文本
  const getTypeText = (type: number) => {
    const typeMap: Record<number, string> = {
      1: '密码认证',
      2: '密钥认证',
      3: '公钥认证',
    }
    return typeMap[type] || '未知'
  }

  // 提交表单
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (!formData.alias.trim()) {
        alert('凭据名称不能为空')
        return
      }

      if (!formData.name.trim()) {
        alert('用户名不能为空')
        return
      }

      if (!isEdit) {
        if (formData.type === 1 && !formData.password.trim()) {
          alert('密码不能为空')
          return
        }
        if (formData.type === 2 && !formData.password.trim()) {
          alert('私钥不能为空')
          return
        }
        // 公钥认证(type === 3)不需要输入密钥，系统自动使用DevOps服务器的私钥
      }

      const payload: any = {
        alias: formData.alias.trim(),
        host: formData.host.trim() || '0.0.0.0', // 如果host为空，使用默认值
        port: formData.port,
        name: formData.name.trim(),
        type: formData.type,
        remark: formData.remark.trim() || '',
      }

      // 编辑时，如果密码为空则不更新密码
      if (isEdit) {
        payload.id = formData.id
        if (formData.password.trim()) {
          payload.password = formData.password.trim()
        }
      } else {
        // 创建时，根据认证类型设置密码
        if (formData.type === 1 || formData.type === 2) {
          // 密码认证和密钥认证需要密码/密钥
          if (!formData.password.trim()) {
            alert(formData.type === 1 ? '密码不能为空' : '私钥不能为空')
            return
          }
          payload.password = formData.password.trim()
        } else if (formData.type === 3) {
          // 公钥认证不需要密码，但后端要求字段存在，使用空字符串
          payload.password = ''
        }
      }

      if (isEdit) {
        await accountAuthApi.updateAccountAuth(payload);
        alert('更新主机凭据成功');
      } else {
        await accountAuthApi.createAccountAuth(payload);
        alert('创建主机凭据成功');
      }
      handleCloseModal();
      fetchAccounts();
    } catch (error) {
      console.error('操作失败:', error);
    }
  }

  // 删除主机凭据
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该主机凭据吗？')) {
      return
    }

    try {
      await accountAuthApi.deleteAccountAuth(id);
      alert('删除成功');
      fetchAccounts();
    } catch (error) {
      console.error('删除失败:', error);
    }
  }

  // 分页计算
  const totalPages = Math.ceil(total / pageSize) || 1

  return (
    <div className="host-credentials">
      <div className="page-header">
        <h1>主机凭据</h1>
        <p className="page-subtitle">管理系统主机凭据信息</p>
      </div>

      {/* 搜索栏 */}
      <div className="search-bar">
        <div className="search-item">
          <label>搜索关键字</label>
          <input
            type="text"
            placeholder="别名/用户名"
            value={searchForm.key}
            onChange={(e) => setSearchForm({ ...searchForm, key: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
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
        <button className="btn-add" onClick={() => handleOpenModal()}>
          ➕ 新增凭据
        </button>
      </div>

      {/* 表格 */}
      <div className="table-container">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <table className="credentials-table">
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>别名</th>
                  <th style={{ width: '8%' }}>端口</th>
                  <th style={{ width: '12%' }}>用户名</th>
                  <th style={{ width: '10%' }}>类型</th>
                  <th style={{ width: 'auto' }}>备注</th>
                  <th style={{ width: '15%' }}>创建时间</th>
                  <th style={{ width: '200px' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {accounts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-cell">
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  accounts.map((account) => (
                    <tr key={account.id}>
                      <td title={account.alias}>{account.alias}</td>
                      <td>{account.port}</td>
                      <td title={account.name}>{account.name}</td>
                      <td>{getTypeText(account.type)}</td>
                      <td title={account.remark}>{account.remark || '-'}</td>
                      <td>{formatTime(account.create_time)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={() => handleOpenModal(account)}
                            title="编辑"
                          >
                            编辑
                          </button>
                          <button
                            className="btn-action btn-view"
                            onClick={() => handleViewDetail(account.id)}
                            title="查看"
                          >
                            查看
                          </button>
                          <button
                            className="btn-action btn-delete"
                            onClick={() => handleDelete(account.id)}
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

      {/* 创建/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEdit ? '编辑凭据' : '创建凭据'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>
                  凭据名称 <span className="required">*</span>
                </label>
                <input
                  type="text"
                  value={formData.alias}
                  onChange={(e) => setFormData({ ...formData, alias: e.target.value })}
                  required
                  placeholder="请输入凭据名称"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    用户名 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="请输入用户名"
                  />
                </div>
                <div className="form-group">
                  <label>
                    端口 <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.port}
                    onChange={(e) => setFormData({ ...formData, port: Number(e.target.value) })}
                    required
                    placeholder="默认: 22"
                    min="1"
                    max="65535"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  认证类型 <span className="required">*</span>
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="authType"
                      value={1}
                      checked={formData.type === 1}
                      onChange={(e) => setFormData({ ...formData, type: Number(e.target.value) })}
                      required
                    />
                    <span>密码认证</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="authType"
                      value={2}
                      checked={formData.type === 2}
                      onChange={(e) => setFormData({ ...formData, type: Number(e.target.value) })}
                    />
                    <span>密钥认证</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="authType"
                      value={3}
                      checked={formData.type === 3}
                      onChange={(e) => setFormData({ ...formData, type: Number(e.target.value) })}
                    />
                    <span>公钥认证</span>
                  </label>
                </div>
              </div>

              {formData.type === 1 && (
                <div className="form-group">
                  <label>
                    密码 {!isEdit && <span className="required">*</span>}
                    {isEdit && (
                      <span style={{ fontSize: '12px', color: '#8fa4bd', marginLeft: '8px' }}>
                        (留空则不更新)
                      </span>
                    )}
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!isEdit && formData.type === 1}
                    placeholder={isEdit ? '留空则不更新密码' : '请输入密码'}
                  />
                </div>
              )}

              {/* 密钥认证配置说明和输入 */}
              {formData.type === 2 && (
                <>
                  {/* 配置说明 - 紧凑布局 */}
                  <div className="form-group">
                    <label style={{ marginBottom: '6px' }}>配置说明</label>
                    <div className="config-description">
                      <div className="config-description-title">
                        <span className="info-icon">ℹ️</span>
                        密钥认证配置说明
                      </div>
                      <div className="config-description-content">
                        <div className="config-steps">
                          <div className="config-step">
                            <span className="step-icon">⚠️</span>
                            <div className="step-content">
                              <div className="step-text">请按以下步骤配置密钥认证:</div>
                              <div className="step-item">
                                1. 在目标主机执行: <code>cat ~/.ssh/id_rsa.pub &gt;&gt; ~/.ssh/authorized_keys</code>
                              </div>
                              <div className="step-item">
                                2. 复制目标主机的私钥内容到下方文本框
                              </div>
                              <div className="step-item">
                                3. 私钥格式应包含完整的BEGIN和END标记
                              </div>
                            </div>
                          </div>
                          <div className="config-hint">
                            <span className="hint-icon">💡</span>
                            <span className="hint-text">
                              密钥认证需要预先在目标主机配置公钥, 然后上传对应的私钥内容。
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 私钥内容输入 - 紧凑布局 */}
                  <div className="form-group">
                    <label>
                      私钥内容 {!isEdit && <span className="required">*</span>}
                      {isEdit && (
                        <span style={{ fontSize: '12px', color: '#8fa4bd', marginLeft: '8px' }}>
                          (留空则不更新)
                        </span>
                      )}
                    </label>
                    <div className="key-input-hint">
                      请输入SSH私钥内容, 格式如下:
                    </div>
                    <textarea
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required={!isEdit && formData.type === 2}
                      placeholder={`-----BEGIN OPENSSH PRIVATE KEY-----\nXXXXXXXXXXX\n-----END OPENSSH PRIVATE KEY-----`}
                      rows={5}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '13px',
                        color: '#e8f0ff',
                        background: 'rgba(255, 255, 255, 0.05)',
                        resize: 'vertical',
                        fontFamily: 'monospace',
                        boxSizing: 'border-box',
                        lineHeight: '1.5',
                      }}
                    />
                  </div>
                </>
              )}

              {/* 公钥认证配置说明（不需要输入密钥） */}
              {formData.type === 3 && (
                <div className="form-group">
                  <label style={{ marginBottom: '6px' }}>配置说明</label>
                  <div className="config-description">
                    <div className="config-description-title">
                      <span className="info-icon">ℹ️</span>
                      公钥认证配置说明
                    </div>
                    <div className="config-description-content">
                      <div className="config-steps">
                        <div className="config-step">
                          <span className="step-icon">⚠️</span>
                          <div className="step-content">
                            <div className="step-item">
                              1. 复制DevOps服务器的公钥: <code>cat ~/.ssh/id_rsa.pub</code>
                            </div>
                            <div className="step-item">
                              2. 将公钥添加到目标主机: <code>echo "公钥内容" &gt;&gt; /root/.ssh/authorized_keys</code>
                            </div>
                          </div>
                        </div>
                        <div className="config-hint">
                          <span className="hint-icon">💡</span>
                          <span className="hint-text">
                            提示: 公钥认证无需存储密码或密钥, 系统会自动使用DevOps服务器的私钥进行认证。
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="form-group" style={{ display: 'none' }}>
                <label>
                  IP地址 <span className="required">*</span>
                </label>
                <input
                  type="text"
                  value={formData.host}
                  onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                  required
                  placeholder="请输入IP地址"
                />
              </div>

              <div className="form-group">
                <label>备注</label>
                <textarea
                  value={formData.remark}
                  onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                  placeholder="请输入备注"
                  rows={2}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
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
                <button type="submit" className="btn-primary">
                  确定
                </button>
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  取消
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 查看详情弹窗 */}
      {showDetailModal && selectedAccount && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content modal-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <div className="modal-title-icon">🔐</div>
                <div>
                  <h2>主机凭据详情</h2>
                  <p className="modal-subtitle">查看主机凭据完整信息</p>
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
                    <span className="detail-label">凭据ID</span>
                    <span className="detail-value">{selectedAccount.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">别名</span>
                    <span className="detail-value highlight">{selectedAccount.alias}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">IP地址</span>
                    <span className="detail-value">{selectedAccount.host}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">端口</span>
                    <span className="detail-value">{selectedAccount.port}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">用户名</span>
                    <span className="detail-value">{selectedAccount.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">类型</span>
                    <span className="detail-value">{getTypeText(selectedAccount.type)}</span>
                  </div>
                  <div className="detail-item detail-item-full">
                    <span className="detail-label">备注</span>
                    <span className="detail-value">{selectedAccount.remark || '-'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">创建时间</span>
                    <span className="detail-value">{formatTime(selectedAccount.create_time)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">更新时间</span>
                    <span className="detail-value">{formatTime(selectedAccount.update_time)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3 className="detail-section-title">密码信息</h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <span className="detail-label">密码</span>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      {showPassword ? (
                        <>
                          <span className="detail-value" style={{ fontFamily: 'monospace' }}>
                            {decryptedPassword || '******'}
                          </span>
                          <button
                            className="btn-action btn-view"
                            onClick={() => {
                              setShowPassword(false)
                              setDecryptedPassword('')
                            }}
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            隐藏
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="detail-value">******</span>
                          <button
                            className="btn-action btn-view"
                            onClick={() => handleDecryptPassword(selectedAccount.id)}
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            查看密码
                          </button>
                        </>
                      )}
                    </div>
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
                  handleOpenModal(selectedAccount)
                }}
              >
                编辑凭据
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HostCredentials

