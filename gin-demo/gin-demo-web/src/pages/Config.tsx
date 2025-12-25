import { Routes, Route } from 'react-router-dom'
import './Page.css'
import HostCredentials from './HostCredentials'

function Config() {
  return (
    <Routes>
      <Route index element={<ConfigHome />} />
      <Route path="ecskey" element={<HostCredentials />} />
    </Routes>
  )
}

function ConfigHome() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>配置中心</h1>
        <p className="page-subtitle">系统配置管理</p>
      </div>
      <div className="page-content">
        <div className="placeholder-card">
          <p>配置中心功能开发中...</p>
        </div>
      </div>
    </div>
  )
}

export default Config

