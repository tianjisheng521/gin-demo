import { useState, useEffect } from 'react'
import './UserProfile.css'

interface UserProfileProps {
  onClose: () => void
  initialTab?: 'view' | 'edit' | 'password'
}

interface UserInfo {
  id: number
  username: string
  nickname: string
  email: string
  phone: string
  note: string
  icon?: string
  post_id?: number
  dept_id?: number
  role_id?: number
  status?: number
  create_time?: string
}

function UserProfile({ onClose, initialTab = 'view' }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<'view' | 'edit' | 'password'>(initialTab)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [editForm, setEditForm] = useState({
    nickname: '',
    email: '',
    phone: '',
    note: '',
    icon: '',
  })
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [uploading, setUploading] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [avatarMode, setAvatarMode] = useState<'preset' | 'upload'>('preset')
  const [uploadedAvatars, setUploadedAvatars] = useState<string[]>([])

  // 获取用户信息
  const fetchUserInfo = async () => {
    setLoading(true)
    try {
      const userStr = localStorage.getItem('user')
      const user = userStr ? JSON.parse(userStr) : null
      if (!user || !user.id) {
        alert('无法获取用户信息')
        return
      }

      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/users/info?id=${user.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0) {
        setUserInfo(data.data)
        setEditForm({
          nickname: data.data.nickname || '',
          email: data.data.email || '',
          phone: data.data.phone || '',
          note: data.data.note || '',
          icon: data.data.icon || '',
        })
        setImageError(false) // 重置图片错误状态
      } else {
        alert(data.msg || '获取用户信息失败')
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
      alert('获取用户信息失败')
    } finally {
      setLoading(false)
    }
  }

  // 获取已上传的头像列表
  const fetchUploadedAvatars = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/v1/upload/images?limit=50', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (data.code === 0 && data.data?.images) {
        setUploadedAvatars(data.data.images)
        // 根据当前头像判断模式（如果用户已有头像）
        if (userInfo?.icon) {
          const isInList = data.data.images.includes(userInfo.icon)
          setAvatarMode(isInList ? 'preset' : 'upload')
        }
      }
    } catch (error) {
      console.error('获取已上传头像失败:', error)
    }
  }

  useEffect(() => {
    fetchUserInfo()
  }, [])

  // 获取已上传头像列表（在用户信息加载后）
  useEffect(() => {
    if (userInfo) {
      fetchUploadedAvatars()
    }
  }, [userInfo])

  // 上传头像
  const handleAvatarUpload = async (file: File) => {
    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml', 'image/x-icon']
    if (!allowedTypes.includes(file.type)) {
      alert('不支持的文件类型，仅支持 jpg、jpeg、png、gif、bmp、webp、svg、ico 格式')
      return
    }

    // 验证文件大小（10MB）
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      alert(`文件大小超过限制，最大允许 10MB，当前文件大小: ${(file.size / 1024 / 1024).toFixed(2)}MB`)
      return
    }

    setUploading(true)
    try {
      const token = localStorage.getItem('token')
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/v1/upload/image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      })

      if (!response.ok) {
        throw new Error(`HTTP错误: ${response.status}`)
      }

      const data = await response.json()

      if (data.code === 0) {
        // 更新头像URL
        const imageUrl = data.data.url
        console.log('上传成功，返回的URL:', imageUrl)
        console.log('完整响应数据:', data.data)
        setImageError(false) // 重置错误状态
        setEditForm({ ...editForm, icon: imageUrl })
        // 同时更新 userInfo 中的头像
        if (userInfo) {
          setUserInfo({ ...userInfo, icon: imageUrl })
        }
        // 刷新已上传头像列表，将新上传的头像添加到列表中
        fetchUploadedAvatars()
        alert('头像上传成功')
      } else {
        throw new Error(data.msg || '上传失败')
      }
    } catch (error) {
      console.error('上传头像失败:', error)
      alert(error instanceof Error ? error.message : '上传失败')
    } finally {
      setUploading(false)
    }
  }

  // 修改个人信息
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userInfo) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/users/${userInfo.id}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editForm),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('修改成功')
        // 更新localStorage中的用户信息
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          user.nickname = editForm.nickname
          user.email = editForm.email
          user.phone = editForm.phone
          user.note = editForm.note
          user.icon = editForm.icon
          localStorage.setItem('user', JSON.stringify(user))
        }
        // 触发storage事件，通知其他组件更新
        window.dispatchEvent(new Event('storage'))
        // 刷新用户信息
        fetchUserInfo()
        setActiveTab('view')
      } else {
        alert(data.msg || '修改失败')
      }
    } catch (error) {
      console.error('修改个人信息失败:', error)
      alert('修改失败')
    }
  }

  // 修改密码
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userInfo) return

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('两次输入的新密码不一致')
      return
    }

    if (passwordForm.newPassword.length < 6) {
      alert('新密码长度至少为6位')
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/v1/users/${userInfo.id}/password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword,
        }),
      })

      const data = await response.json()
      if (data.code === 0) {
        alert('修改密码成功')
        setPasswordForm({
          oldPassword: '',
          newPassword: '',
          confirmPassword: '',
        })
        setActiveTab('view')
      } else {
        alert(data.msg || '修改密码失败')
      }
    } catch (error) {
      console.error('修改密码失败:', error)
      alert('修改密码失败')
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
    })
  }

  if (loading && !userInfo) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content user-profile-modal" onClick={(e) => e.stopPropagation()}>
          <div className="loading">加载中...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content user-profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>个人中心</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="user-profile-tabs">
          <button
            className={`tab-button ${activeTab === 'view' ? 'active' : ''}`}
            onClick={() => setActiveTab('view')}
          >
            👤 查看资料
          </button>
          <button
            className={`tab-button ${activeTab === 'edit' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('edit')
              // 切换到修改信息标签时，重新获取最新的用户信息
              fetchUserInfo()
            }}
          >
            ✏️ 修改信息
          </button>
          <button
            className={`tab-button ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            🔒 修改密码
          </button>
        </div>

        <div className="user-profile-content">
          {/* 查看资料 */}
          {activeTab === 'view' && userInfo && (
            <div className="profile-view">
              <div className="profile-avatar-section">
                <div className="profile-avatar-large">
                  {userInfo.icon ? (
                    <img src={userInfo.icon} alt="头像" />
                  ) : (
                    <span>{userInfo.nickname?.[0] || userInfo.username?.[0] || 'U'}</span>
                  )}
                </div>
                <div className="profile-avatar-info">
                  <h3>{userInfo.nickname || userInfo.username}</h3>
                  <p className="profile-username">@{userInfo.username}</p>
                </div>
              </div>

              <div className="profile-detail-section">
                <div className="detail-group">
                  <h4>基本信息</h4>
                  <div className="detail-list detail-list-grid">
                    <div className="detail-item">
                      <span className="detail-label">用户ID</span>
                      <span className="detail-value">{userInfo.id}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">用户名</span>
                      <span className="detail-value highlight">{userInfo.username}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">昵称</span>
                      <span className="detail-value">{userInfo.nickname || '-'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">状态</span>
                      <span className={`status-badge status-${userInfo.status || 1}`}>
                        {userInfo.status === 1 ? '启用' : '禁用'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-group">
                  <h4>联系信息</h4>
                  <div className="detail-list detail-list-grid">
                    <div className="detail-item">
                      <span className="detail-label">邮箱</span>
                      <span className="detail-value">{userInfo.email || '-'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">手机号</span>
                      <span className="detail-value">{userInfo.phone || '-'}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-group">
                  <h4>其他信息</h4>
                  <div className="detail-list detail-list-grid">
                    <div className="detail-item">
                      <span className="detail-label">备注</span>
                      <span className="detail-value">{userInfo.note || '-'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">创建时间</span>
                      <span className="detail-value">{formatTime(userInfo.create_time)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 修改信息 */}
          {activeTab === 'edit' && userInfo && (
            <form className="profile-edit" onSubmit={handleUpdateProfile}>
              <div className="profile-avatar-section profile-avatar-section-edit">
                <div className="profile-avatar-wrapper">
                  <div className="profile-avatar-large">
                    {editForm.icon && !imageError ? (
                      <img 
                        src={editForm.icon} 
                        alt="头像" 
                        onError={() => {
                          console.error('图片加载失败:', editForm.icon)
                          setImageError(true)
                        }}
                        onLoad={() => {
                          setImageError(false)
                        }}
                      />
                    ) : (
                      <span>{editForm.nickname?.[0] || userInfo.username?.[0] || 'U'}</span>
                    )}
                  </div>
                  <div className="avatar-mode-switch">
                    <button
                      type="button"
                      className={`avatar-mode-btn ${avatarMode === 'preset' ? 'active' : ''}`}
                      onClick={() => setAvatarMode('preset')}
                    >
                      预设头像
                    </button>
                    <button
                      type="button"
                      className={`avatar-mode-btn ${avatarMode === 'upload' ? 'active' : ''}`}
                      onClick={() => setAvatarMode('upload')}
                    >
                      本地上传
                    </button>
                  </div>
                </div>
                <div className="profile-avatar-info">
                  <h3>{editForm.nickname || userInfo.username}</h3>
                  <p className="profile-username">@{userInfo.username}</p>
                </div>
              </div>

              {avatarMode === 'preset' && (
                <div className="preset-avatars-section">
                  <h4>选择头像</h4>
                  {uploadedAvatars.length > 0 ? (
                    <div className="preset-avatars-grid">
                      {uploadedAvatars.map((avatar, index) => (
                        <div
                          key={`uploaded-${index}`}
                          className={`preset-avatar-item ${editForm.icon === avatar ? 'selected' : ''}`}
                          onClick={() => {
                            setEditForm({ ...editForm, icon: avatar })
                            setImageError(false)
                          }}
                        >
                          <img src={avatar} alt={`头像 ${index + 1}`} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-avatars-tip">暂无可用头像，请先上传头像</div>
                  )}
                </div>
              )}

              {avatarMode === 'upload' && (
                <div className="avatar-upload-section">
                  <label className="avatar-upload-btn-large" title="点击上传头像">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          handleAvatarUpload(file)
                        }
                      }}
                      disabled={uploading}
                      style={{ display: 'none' }}
                    />
                    {uploading ? '📤 上传中...' : '📷 选择本地图片上传'}
                  </label>
                  <p className="upload-tip">支持 jpg、png、gif 等格式，最大 10MB</p>
                </div>
              )}

              <div className="profile-detail-section">
                <div className="detail-group">
                  <h4>基本信息</h4>
                  <div className="form-list form-list-grid">
                    <div className="form-item">
                      <label>
                        昵称 <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        value={editForm.nickname}
                        onChange={(e) => setEditForm({ ...editForm, nickname: e.target.value })}
                        required
                        placeholder="请输入昵称"
                      />
                    </div>
                    <div className="form-item">
                      <label>
                        邮箱 <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        required
                        placeholder="请输入邮箱"
                      />
                    </div>
                  </div>
                </div>

                <div className="detail-group">
                  <h4>联系信息</h4>
                  <div className="form-list form-list-grid">
                    <div className="form-item">
                      <label>
                        手机号 <span className="required">*</span>
                      </label>
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        required
                        placeholder="请输入手机号"
                      />
                    </div>
                    <div className="form-item form-item-full">
                      <label>备注</label>
                      <textarea
                        value={editForm.note}
                        onChange={(e) => setEditForm({ ...editForm, note: e.target.value })}
                        placeholder="请输入备注"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('view')}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  保存
                </button>
              </div>
            </form>
          )}

          {/* 修改密码 */}
          {activeTab === 'password' && userInfo && (
            <form className="profile-password" onSubmit={handleUpdatePassword}>
              <div className="profile-avatar-section">
                <div className="profile-avatar-large">
                  {userInfo.icon ? (
                    <img src={userInfo.icon} alt="头像" />
                  ) : (
                    <span>{userInfo.nickname?.[0] || userInfo.username?.[0] || 'U'}</span>
                  )}
                </div>
                <div className="profile-avatar-info">
                  <h3>{userInfo.nickname || userInfo.username}</h3>
                  <p className="profile-username">@{userInfo.username}</p>
                </div>
              </div>

              <div className="profile-detail-section">
                <div className="detail-group">
                  <h4>🔒 修改密码</h4>
                  <p className="password-tip">为了您的账户安全，请定期更换密码</p>
                  <div className="form-list">
                    <div className="form-item">
                      <label>
                        旧密码 <span className="required">*</span>
                      </label>
                      <input
                        type="password"
                        value={passwordForm.oldPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                        required
                        placeholder="请输入当前密码"
                      />
                    </div>
                    <div className="form-item">
                      <label>
                        新密码 <span className="required">*</span>
                      </label>
                      <input
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        required
                        placeholder="请输入新密码（至少6位）"
                        minLength={6}
                      />
                    </div>
                    <div className="form-item">
                      <label>
                        确认新密码 <span className="required">*</span>
                      </label>
                      <input
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        required
                        placeholder="请再次输入新密码"
                        minLength={6}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('view')}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  修改密码
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserProfile

