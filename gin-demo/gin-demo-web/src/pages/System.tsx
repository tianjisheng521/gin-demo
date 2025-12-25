import { Routes, Route } from 'react-router-dom'
import './Page.css'
import UserManagement from './UserManagement'
import MenuManagement from './MenuManagement'
import RoleManagement from './RoleManagement'
import DeptManagement from './DeptManagement'
import PostManagement from './PostManagement'

function System() {
  return (
    <Routes>
      <Route index element={<SystemHome />} />
      <Route path="user" element={<UserManagement />} />
      <Route path="role" element={<RoleManagement />} />
      <Route path="menu" element={<MenuManagement />} />
      <Route path="depts" element={<DeptManagement />} />
      <Route path="posts" element={<PostManagement />} />
    </Routes>
  )
}

function SystemHome() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>系统管理</h1>
        <p className="page-subtitle">系统配置和管理</p>
      </div>
      <div className="page-content">
        <div className="placeholder-card">
          <p>系统设置功能开发中...</p>
        </div>
      </div>
    </div>
  )
}

export default System
