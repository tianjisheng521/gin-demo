import { Routes, Route } from 'react-router-dom'
import './Page.css'
import HostManagement from './HostManagement'
import BusinessGroupManagement from './BusinessGroupManagement'

function Assets() {
  return (
    <Routes>
      <Route index element={<AssetsHome />} />
      {/* CMDB 路径映射 */}
      <Route path="ecs" element={<HostManagement />} />
      <Route path="group" element={<BusinessGroupManagement />} />
    </Routes>
  )
}

function AssetsHome() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>资产管理</h1>
        <p className="page-subtitle">管理和监控系统资产</p>
      </div>
      <div className="page-content">
        <div className="placeholder-card">
          <p>资产管理功能开发中...</p>
        </div>
      </div>
    </div>
  )
}

export default Assets

