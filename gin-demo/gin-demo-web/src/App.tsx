import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login'
import Layout from './Layout'
import Dashboard from './Dashboard'
import Assets from './pages/Assets'
import Containers from './pages/Containers'
import Services from './pages/Services'
import Tasks from './pages/Tasks'
import Tools from './pages/Tools'
import System from './pages/System'
import Config from './pages/Config'
import Audit from './pages/Audit'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* 业务主布局，从根开始，便于 /system/menu 等路径直接访问 */}
      <Route path="/" element={<Layout />}>
        {/* 默认跳转到仪表盘 */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="assets/*" element={<Assets />} />
        <Route path="cmdb/*" element={<Assets />} />
        <Route path="containers" element={<Containers />} />
        <Route path="services" element={<Services />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="tools" element={<Tools />} />
        <Route path="system/*" element={<System />} />
        <Route path="config/*" element={<Config />} />
        <Route path="audit/*" element={<Audit />} />
        <Route path="monitor/*" element={<Audit />} />
      </Route>

      {/* 兜底 */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
