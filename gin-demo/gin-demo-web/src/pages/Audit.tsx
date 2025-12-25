import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import './Page.css'
import './Audit.css'
import LoginLogManagement from './LoginLogManagement'
import OperationLogManagement from './OperationLogManagement'
import DataLogManagement from './DataLogManagement'

function Audit() {
  const navigate = useNavigate()
  const location = useLocation()
  
  // 根据当前路径确定激活的标签
  const getActiveTab = () => {
    const path = location.pathname
    if (path.includes('/monitor/operator')) return 'operator'
    if (path.includes('/monitor/loginlog')) return 'loginlog'
    if (path.includes('/monitor/dblog')) return 'dblog'
    return 'operator' // 默认
  }

  const [activeTab, setActiveTab] = useState(getActiveTab())

  // 当路径变化时更新激活的标签
  useEffect(() => {
    setActiveTab(getActiveTab())
  }, [location.pathname])

  const handleTabClick = (tab: string) => {
    setActiveTab(tab)
    navigate(`/monitor/${tab}`)
  }

  // 默认跳转到操作日志
  useEffect(() => {
    if (location.pathname === '/audit' || location.pathname === '/audit/') {
      navigate('/monitor/operator', { replace: true })
    }
  }, [location.pathname, navigate])

  return (
    <div className="audit-container">
      <div className="page-header">
        <h1>操作审计</h1>
        <p className="page-subtitle">查看操作日志和审计记录</p>
      </div>

      <div className="audit-tabs">
        <button
          className={`audit-tab ${activeTab === 'operator' ? 'active' : ''}`}
          onClick={() => handleTabClick('operator')}
        >
          📝 操作日志
        </button>
        <button
          className={`audit-tab ${activeTab === 'loginlog' ? 'active' : ''}`}
          onClick={() => handleTabClick('loginlog')}
        >
          🔐 登录日志
        </button>
        <button
          className={`audit-tab ${activeTab === 'dblog' ? 'active' : ''}`}
          onClick={() => handleTabClick('dblog')}
        >
          📊 数据日志
        </button>
      </div>

      <div className="audit-content">
        <Routes>
          <Route index element={<OperationLogManagement />} />
          <Route path="operator" element={<OperationLogManagement />} />
          <Route path="loginlog" element={<LoginLogManagement />} />
          <Route path="dblog" element={<DataLogManagement />} />
        </Routes>
      </div>
    </div>
  )
}

export default Audit
