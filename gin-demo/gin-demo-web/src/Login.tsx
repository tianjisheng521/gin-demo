import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function Login() {
  const navigate = useNavigate()
  const [captchaImg, setCaptchaImg] = useState<string>('')
  const [captchaId, setCaptchaId] = useState<string>('')
  const [captchaLoading, setCaptchaLoading] = useState<boolean>(false)
  const [captchaErr, setCaptchaErr] = useState<string>('')
  const [form, setForm] = useState({
    username: '',
    password: '',
    captchaText: '',
  })
  const [submitLoading, setSubmitLoading] = useState(false)
  const [submitMsg, setSubmitMsg] = useState<string>('')
  const [submitErr, setSubmitErr] = useState<string>('')

  const fetchCaptcha = async () => {
    try {
      setCaptchaLoading(true)
      setCaptchaErr('')
      const res = await fetch('/api/v1/captcha', { method: 'GET', cache: 'no-store' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const text = await res.text()
      let json: any
      try {
        json = JSON.parse(text)
      } catch {
        throw new Error('返回非 JSON，可能是未代理到后端或后端异常')
      }
      if (json?.code !== 0 || !json?.data?.image || !json?.data?.idKey) {
        throw new Error(json?.msg || '验证码获取失败')
      }
      setCaptchaImg(json.data.image)
      setCaptchaId(json.data.idKey)
    } catch (err) {
      setCaptchaErr(err instanceof Error ? err.message : '验证码获取失败')
    } finally {
      setCaptchaLoading(false)
    }
  }

  useEffect(() => {
    // 如果已登录，跳转到仪表板
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    if (token && userStr) {
      navigate('/dashboard')
      return
    }
    fetchCaptcha()
  }, [navigate])

  const onChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.username || !form.password || !form.captchaText || !captchaId) {
      setSubmitErr('请填写完整信息并刷新验证码')
      return
    }
    try {
      setSubmitLoading(true)
      setSubmitErr('')
      setSubmitMsg('')
      const res = await fetch('/api/v1/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          image: form.captchaText,
          id_key: captchaId,
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const text = await res.text()
      let json: any
      try {
        json = JSON.parse(text)
      } catch {
        throw new Error('返回非 JSON，可能是未代理到后端或后端异常')
      }
      if (json?.code !== 0) {
        throw new Error(json?.msg || '登录失败')
      }
      // 保存 token 和用户信息
      if (json.data?.token) {
        localStorage.setItem('token', json.data.token)
      }
      if (json.data?.user) {
        localStorage.setItem('user', JSON.stringify(json.data.user))
      }
      setSubmitMsg('登录成功，正在跳转...')
      // 延迟跳转，让用户看到成功消息
      setTimeout(() => {
        navigate('/dashboard')
      }, 500)
    } catch (err) {
      setSubmitErr(err instanceof Error ? err.message : '登录失败')
      fetchCaptcha()
    } finally {
      setSubmitLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="shell">
        <div className="pane hero">
          <div className="badge">SECURE ACCESS</div>
          <h1>
            DevOps Control
            <span>Portal</span>
          </h1>
          <p className="subtitle">智控运维中台 · Zero Trust · 实时可观测 · 玄空矩阵护航。</p>

          <div className="stat-grid">
            <div className="stat">
              <p className="label">SLA</p>
              <p className="value">99.99%</p>
            </div>
            <div className="stat">
              <p className="label">Online Nodes</p>
              <p className="value">128</p>
            </div>
            <div className="stat">
              <p className="label">Latency</p>
              <p className="value">18 ms</p>
            </div>
          </div>
        </div>

        <form className="pane form-pane" onSubmit={handleSubmit}>
          <div className="form-head">
            <div>
              <p className="badge ghost">LOGIN</p>
              <h2>身份验证</h2>
              <p className="subtitle">使用企业账号登录 · 支持 MFA / 人机校验。</p>
            </div>
            <button className="pill" type="button" disabled={captchaLoading} onClick={fetchCaptcha}>
              刷新矩阵
            </button>
          </div>

          <label className="field">
            <span>用户名</span>
            <input
              placeholder="corp\\j.doe 或 邮箱"
              autoComplete="username"
              value={form.username}
              onChange={onChange('username')}
              required
            />
          </label>

          <label className="field">
            <span>密码</span>
            <input
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={form.password}
              onChange={onChange('password')}
              required
            />
          </label>

          <div className="field captcha">
            <div>
              <span>验证码</span>
              <input
                placeholder="输入右侧字符"
                value={form.captchaText}
                onChange={onChange('captchaText')}
                required
              />
            </div>
            <button className="captcha-img" type="button" disabled={captchaLoading} onClick={fetchCaptcha}>
              {captchaImg ? (
                <img src={captchaImg} alt="captcha" />
              ) : (
                <div style={{ color: '#8fe3ff', fontSize: 12 }}>
                  {captchaLoading ? '加载中…' : ''}
                </div>
              )}
            </button>
          </div>
          {captchaErr && <p className="footnote" style={{ color: '#f28b82' }}>验证码获取失败：{captchaErr}</p>}
          {submitErr && <p className="footnote" style={{ color: '#f28b82' }}>{submitErr}</p>}
          {submitMsg && <p className="footnote" style={{ color: '#8fe3ff' }}>{submitMsg}</p>}

          <div className="actions">
            <button className="primary" type="submit" disabled={submitLoading}>
              {submitLoading ? '登录中...' : '登录系统'}
            </button>
            <button className="secondary" type="button">
              重置密码
            </button>
          </div>

          <p className="footnote">安全提示：公共设备请勿保存密码，操作超时将自动登出。</p>
        </form>
      </div>
    </div>
  )
}

export default Login
