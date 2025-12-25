import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

type SparkPoint = { x: number; y: number }

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

const formatCompact = (n: number) => {
  const abs = Math.abs(n)
  if (abs >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (abs >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return `${n}`
}

const formatBytes = (bytes: number) => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'] as const
  const safe = Math.max(0, bytes)
  let u = 0
  let v = safe
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024
    u += 1
  }
  return `${v.toFixed(v >= 10 || u === 0 ? 0 : 1)} ${units[u]}`
}

const buildSpark = (seed: number, points = 26, base = 50, variance = 16) => {
  const data: SparkPoint[] = []
  let v = base
  for (let i = 0; i < points; i++) {
    const t = Math.sin((i + 1) * 0.55 + seed) * 0.9 + Math.cos((i + 1) * 0.17 + seed) * 0.6
    const noise = (t * variance + (seed % 7) * 0.6) * 0.22
    v = clamp(v + noise, 2, 98)
    data.push({ x: i, y: v })
  }
  return data
}

function Sparkline({
  data,
  stroke = '#00e0ff',
  fill = 'rgba(0, 224, 255, 0.12)',
}: {
  data: SparkPoint[]
  stroke?: string
  fill?: string
}) {
  const w = 140
  const h = 44
  const pad = 4
  const ys = data.map((d) => d.y)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const scaleX = (x: number) => (x / Math.max(1, data.length - 1)) * (w - pad * 2) + pad
  const scaleY = (y: number) => {
    const denom = Math.max(1e-6, maxY - minY)
    return h - pad - ((y - minY) / denom) * (h - pad * 2)
  }
  const line = data
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x).toFixed(2)} ${scaleY(p.y).toFixed(2)}`)
    .join(' ')
  const area = `${line} L ${scaleX(data[data.length - 1].x).toFixed(2)} ${(h - pad).toFixed(
    2,
  )} L ${scaleX(data[0].x).toFixed(2)} ${(h - pad).toFixed(2)} Z`

  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path d={area} fill={fill} />
      <path d={line} fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Donut({
  value,
  label,
  tone = 'cyan',
}: {
  value: number
  label: string
  tone?: 'cyan' | 'violet' | 'green' | 'red'
}) {
  const v = clamp(value, 0, 100)
  const r = 34
  const c = 2 * Math.PI * r
  const dash = (v / 100) * c
  return (
    <div className="donut">
      <svg viewBox="0 0 100 100" className={`donut-svg tone-${tone}`} aria-hidden="true">
        <circle className="donut-track" cx="50" cy="50" r={r} />
        <circle
          className="donut-ring"
          cx="50"
          cy="50"
          r={r}
          strokeDasharray={`${dash} ${c - dash}`}
        />
      </svg>
      <div className="donut-center">
        <div className="donut-value">{v.toFixed(0)}%</div>
        <div className="donut-label">{label}</div>
      </div>
    </div>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  const userStr = localStorage.getItem('user')
  const user = userStr ? (JSON.parse(userStr) as { username?: string; nickname?: string }) : null

  const now = new Date()
  const [lastUpdated, setLastUpdated] = useState(() => now)
  const refresh = () => setLastUpdated(new Date())

  const kpi = useMemo(() => {
    const traffic = buildSpark(2.2, 26, 58, 22)
    const latency = buildSpark(5.1, 26, 46, 18)
    const errors = buildSpark(7.4, 26, 14, 10)
    const deploy = buildSpark(3.3, 26, 52, 14)

    return {
      traffic,
      latency,
      errors,
      deploy,
      cards: [
        {
          title: '请求吞吐',
          value: `${formatCompact(128_450)}/h`,
          sub: '环比 +6.2%',
          tone: 'cyan' as const,
          spark: traffic,
        },
        {
          title: 'P95 延迟',
          value: '86 ms',
          sub: '过去 1h -12ms',
          tone: 'violet' as const,
          spark: latency,
        },
        {
          title: '错误率',
          value: '0.27%',
          sub: 'SLO 预算 78%',
          tone: 'green' as const,
          spark: errors,
        },
        {
          title: '发布成功率',
          value: '99.1%',
          sub: '本周 34 次发布',
          tone: 'cyan' as const,
          spark: deploy,
        },
      ],
      summary: {
        slo: 99.95,
        errorBudget: 78,
        cpu: 43,
        mem: 68,
        disk: 54,
        netIn: 128_000_000,
        netOut: 86_000_000,
      },
    }
  }, [])

  const services = useMemo(
    () => [
      { name: 'auth-service', env: 'prod', status: 'healthy', p95: 72, rps: 182, err: 0.08 },
      { name: 'api-gateway', env: 'prod', status: 'healthy', p95: 64, rps: 420, err: 0.12 },
      { name: 'billing', env: 'prod', status: 'degraded', p95: 128, rps: 66, err: 0.45 },
      { name: 'scheduler', env: 'prod', status: 'healthy', p95: 88, rps: 31, err: 0.05 },
      { name: 'audit-log', env: 'prod', status: 'healthy', p95: 54, rps: 120, err: 0.03 },
    ],
    [],
  )

  const activity = useMemo(
    () => [
      { id: 1, who: 'admin', what: '创建角色', when: '2 分钟前', tone: 'success' as const },
      { id: 2, who: 'alice', what: '更新菜单权限', when: '18 分钟前', tone: 'success' as const },
      { id: 3, who: 'bob', what: '修改系统配置', when: '47 分钟前', tone: 'warning' as const },
      { id: 4, who: 'charlie', what: '登录失败 (密码错误)', when: '1 小时前', tone: 'error' as const },
      { id: 5, who: 'david', what: '发布 v2.4.1', when: '2 小时前', tone: 'success' as const },
    ],
    [],
  )

  const incidents = useMemo(
    () => [
      { id: 11, title: 'billing p95 升高', sev: 'P2', when: '14:32', open: true },
      { id: 12, title: '单节点磁盘接近阈值', sev: 'P3', when: '09:05', open: true },
      { id: 13, title: '异常登录尝试增多', sev: 'P3', when: '昨天', open: false },
    ],
    [],
  )

  const titleName = user?.nickname || user?.username || 'User'
  const today = now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <div className="dashboard-page">
      <div className="dashboard-main">
        <div className="dash-hero">
          <div className="dash-hero-left">
            <div className="dash-kicker">CONTROL CENTER</div>
            <h1 className="dash-title">
              欢迎回来，<span className="dash-title-name">{titleName}</span>
            </h1>
            <div className="dash-sub">
              <span className="dash-sub-item">{today}</span>
              <span className="dash-dot" />
              <span className="dash-sub-item">
                最近更新：
                {lastUpdated.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
          <div className="dash-hero-right">
            <div className="hero-badges">
              <span className="hero-badge tone-cyan">prod</span>
              <span className="hero-badge tone-violet">region: cn-east-1</span>
              <span className="hero-badge tone-green">SLO OK</span>
            </div>
            <button className="hero-refresh" type="button" onClick={refresh}>
              刷新数据
            </button>
          </div>
          <div className="hero-glow" aria-hidden="true" />
        </div>

        <div className="kpi-grid">
          {kpi.cards.map((c) => (
            <div key={c.title} className={`kpi-card tone-${c.tone}`}>
              <div className="kpi-head">
                <div className="kpi-title">{c.title}</div>
                <div className="kpi-pill">{c.sub}</div>
              </div>
              <div className="kpi-body">
                <div className="kpi-value">{c.value}</div>
                <Sparkline
                  data={c.spark}
                  stroke={c.tone === 'violet' ? '#7e57ff' : c.tone === 'green' ? '#35d07f' : '#00e0ff'}
                  fill={
                    c.tone === 'violet'
                      ? 'rgba(126, 87, 255, 0.12)'
                      : c.tone === 'green'
                        ? 'rgba(53, 208, 127, 0.12)'
                        : 'rgba(0, 224, 255, 0.12)'
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <div className="dash-grid">
          <section className="dash-card span-7">
            <header className="dash-card-head">
              <div>
                <h3>服务健康概览</h3>
                <p>核心链路实时健康、延迟与错误率</p>
              </div>
              <div className="dash-card-actions">
                <button type="button" className="ghost-btn" onClick={() => navigate('/services')}>
                  服务列表
                </button>
                <button type="button" className="ghost-btn" onClick={() => navigate('/audit')}>
                  审计日志
                </button>
              </div>
            </header>
            <div className="service-table">
              <div className="service-row service-head">
                <div>Service</div>
                <div>Env</div>
                <div>Status</div>
                <div>P95</div>
                <div>RPS</div>
                <div>Error</div>
              </div>
              {services.map((s) => (
                <div key={s.name} className="service-row">
                  <div className="svc-name">{s.name}</div>
                  <div className="svc-env">{s.env}</div>
                  <div className="svc-status">
                    <span className={`svc-dot ${s.status}`} />
                    <span className={`svc-text ${s.status}`}>{s.status}</span>
                  </div>
                  <div className="svc-metric">{s.p95} ms</div>
                  <div className="svc-metric">{s.rps}</div>
                  <div className={`svc-metric ${s.err > 0.3 ? 'warn' : ''}`}>{s.err.toFixed(2)}%</div>
                </div>
              ))}
            </div>
          </section>

          <section className="dash-card span-5">
            <header className="dash-card-head">
              <div>
                <h3>SLO & 预算</h3>
                <p>可靠性预算与资源水位</p>
              </div>
              <span className="chip tone-cyan">实时</span>
            </header>
            <div className="slo-grid">
              <Donut value={kpi.summary.errorBudget} label="预算剩余" tone="cyan" />
              <Donut value={kpi.summary.slo} label="SLO" tone="violet" />
            </div>
            <div className="mini-metrics">
              <div className="mini-metric">
                <div className="mini-label">CPU</div>
                <div className="mini-bar">
                  <div className="mini-fill tone-cyan" style={{ width: `${kpi.summary.cpu}%` }} />
                </div>
                <div className="mini-value">{kpi.summary.cpu}%</div>
              </div>
              <div className="mini-metric">
                <div className="mini-label">Memory</div>
                <div className="mini-bar">
                  <div className="mini-fill tone-violet" style={{ width: `${kpi.summary.mem}%` }} />
                </div>
                <div className="mini-value">{kpi.summary.mem}%</div>
              </div>
              <div className="mini-metric">
                <div className="mini-label">Disk</div>
                <div className="mini-bar">
                  <div className="mini-fill tone-green" style={{ width: `${kpi.summary.disk}%` }} />
                </div>
                <div className="mini-value">{kpi.summary.disk}%</div>
              </div>
              <div className="mini-metric">
                <div className="mini-label">Net In/Out</div>
                <div className="mini-inline">
                  <span className="mini-pill tone-cyan">{formatBytes(kpi.summary.netIn)}/h</span>
                  <span className="mini-pill tone-violet">{formatBytes(kpi.summary.netOut)}/h</span>
                </div>
              </div>
            </div>
          </section>

          <section className="dash-card span-6">
            <header className="dash-card-head">
              <div>
                <h3>告警与事件</h3>
                <p>近期告警、处理中与已恢复</p>
              </div>
              <button type="button" className="ghost-btn" onClick={() => navigate('/audit')}>
                查看全部
              </button>
            </header>
            <div className="incident-list">
              {incidents.map((it) => (
                <div key={it.id} className={`incident ${it.open ? 'open' : 'closed'}`}>
                  <div className="incident-left">
                    <span className={`sev sev-${it.sev.toLowerCase()}`}>{it.sev}</span>
                    <div className="incident-title">{it.title}</div>
                  </div>
                  <div className="incident-right">
                    <span className="incident-time">{it.when}</span>
                    <span className={`incident-state ${it.open ? 'open' : 'closed'}`}>
                      {it.open ? '处理中' : '已恢复'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="dash-card span-6">
            <header className="dash-card-head">
              <div>
                <h3>最近活动</h3>
                <p>账号与权限操作、发布与变更</p>
              </div>
              <span className="chip tone-violet">{activity.length}</span>
            </header>
            <div className="timeline">
              {activity.map((a) => (
                <div key={a.id} className="timeline-item">
                  <div className={`timeline-dot ${a.tone}`} />
                  <div className="timeline-body">
                    <div className="timeline-text">
                      <strong>{a.who}</strong> {a.what}
                    </div>
                    <div className="timeline-time">{a.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="dash-card quick span-12">
          <header className="dash-card-head">
            <div>
              <h3>快速操作</h3>
              <p>常用入口与运维工作流</p>
            </div>
          </header>
          <div className="quick-grid">
            <button type="button" className="quick-btn tone-cyan" onClick={() => navigate('/system/user')}>
              <div className="quick-ic">U</div>
              <div className="quick-txt">
                <div className="quick-title">用户管理</div>
                <div className="quick-desc">创建/禁用/重置密码</div>
              </div>
            </button>
            <button type="button" className="quick-btn tone-violet" onClick={() => navigate('/system/role')}>
              <div className="quick-ic">R</div>
              <div className="quick-txt">
                <div className="quick-title">角色权限</div>
                <div className="quick-desc">授权、菜单权限编排</div>
              </div>
            </button>
            <button type="button" className="quick-btn tone-green" onClick={() => navigate('/system/menu')}>
              <div className="quick-ic">M</div>
              <div className="quick-txt">
                <div className="quick-title">菜单管理</div>
                <div className="quick-desc">路由、权限点与排序</div>
              </div>
            </button>
            <button type="button" className="quick-btn tone-cyan" onClick={() => navigate('/services')}>
              <div className="quick-ic">S</div>
              <div className="quick-txt">
                <div className="quick-title">服务中心</div>
                <div className="quick-desc">健康检查、流量与依赖</div>
              </div>
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Dashboard
