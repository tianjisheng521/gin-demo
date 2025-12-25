import React from 'react'

export type MenuIconKey =
  | ''
  | 'home'
  | 'dashboard'
  | 'cloud'
  | 'cloud-upload'
  | 'menu'
  | 'user'
  | 'users'
  | 'search'
  | 'star'
  | 'setting'
  | 'system'
  | 'folder'
  | 'file'
  | 'grid'
  | 'chart'
  | 'send'
  | 'info'
  | 'lock'
  | 'key'

export const MENU_ICON_OPTIONS: { key: MenuIconKey; label: string }[] = [
  { key: '', label: '不设置' },
  { key: 'home', label: 'home' },
  { key: 'dashboard', label: 'dashboard' },
  { key: 'cloud', label: 'cloud' },
  { key: 'cloud-upload', label: 'cloud-upload' },
  { key: 'menu', label: 'menu' },
  { key: 'user', label: 'user' },
  { key: 'users', label: 'users' },
  { key: 'search', label: 'search' },
  { key: 'star', label: 'star' },
  { key: 'setting', label: 'setting' },
  { key: 'system', label: 'system' },
  { key: 'folder', label: 'folder' },
  { key: 'file', label: 'file' },
  { key: 'grid', label: 'grid' },
  { key: 'chart', label: 'chart' },
  { key: 'send', label: 'send' },
  { key: 'info', label: 'info' },
  { key: 'lock', label: 'lock' },
  { key: 'key', label: 'key' },
]

const ICON_KEY_SET = new Set<MenuIconKey>(MENU_ICON_OPTIONS.map((o) => o.key))

export const isMenuIconKey = (name: string): name is MenuIconKey => ICON_KEY_SET.has(name as MenuIconKey)

type IconProps = {
  name?: string | null
  size?: number
  className?: string
  title?: string
}

const Svg = ({
  children,
  size,
  className,
  title,
}: {
  children: React.ReactNode
  size: number
  className?: string
  title?: string
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden={title ? undefined : true}
    role={title ? 'img' : 'presentation'}
  >
    {title ? <title>{title}</title> : null}
    {children}
  </svg>
)

export function MenuIcon({ name, size = 18, className, title }: IconProps) {
  const key = (name || '') as MenuIconKey
  if (!key) return null

  switch (key) {
    case 'home':
      return (
        <Svg size={size} className={className} title={title || 'home'}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 10v10h14V10" />
        </Svg>
      )
    case 'dashboard':
      return (
        <Svg size={size} className={className} title={title || 'dashboard'}>
          <path d="M4 13h7V4H4v9z" />
          <path d="M13 20h7v-7h-7v7z" />
          <path d="M13 4h7v7h-7V4z" />
          <path d="M4 20h7v-5H4v5z" />
        </Svg>
      )
    case 'cloud':
      return (
        <Svg size={size} className={className} title={title || 'cloud'}>
          <path d="M20 17.5a4.5 4.5 0 0 0-1.3-8.8A6 6 0 0 0 7.3 9.7" />
          <path d="M7.3 9.7A4.7 4.7 0 0 0 7 19h11" />
        </Svg>
      )
    case 'cloud-upload':
      return (
        <Svg size={size} className={className} title={title || 'cloud-upload'}>
          <path d="M20 17.5a4.5 4.5 0 0 0-1.3-8.8A6 6 0 0 0 7.3 9.7" />
          <path d="M7.3 9.7A4.7 4.7 0 0 0 7 19h11" />
          <path d="M12 12v7" />
          <path d="M8.5 15.5L12 12l3.5 3.5" />
        </Svg>
      )
    case 'menu':
      return (
        <Svg size={size} className={className} title={title || 'menu'}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </Svg>
      )
    case 'user':
      return (
        <Svg size={size} className={className} title={title || 'user'}>
          <path d="M20 21a8 8 0 0 0-16 0" />
          <path d="M12 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4z" />
        </Svg>
      )
    case 'users':
      return (
        <Svg size={size} className={className} title={title || 'users'}>
          <path d="M17 21a6 6 0 0 0-12 0" />
          <path d="M11 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4z" />
          <path d="M21 21a5 5 0 0 0-7-4.6" />
          <path d="M17 9.5a3 3 0 1 0-2.3-5.7" />
        </Svg>
      )
    case 'search':
      return (
        <Svg size={size} className={className} title={title || 'search'}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.2-3.2" />
        </Svg>
      )
    case 'star':
      return (
        <Svg size={size} className={className} title={title || 'star'}>
          <path d="M12 2l3.1 6.3 7 1-5.1 4.9 1.2 7-6.2-3.2-6.2 3.2 1.2-7L1.9 9.3l7-1z" />
        </Svg>
      )
    case 'setting':
      return (
        <Svg size={size} className={className} title={title || 'setting'}>
          <path d="M12 15.5a3.5 3.5 0 1 0-3.5-3.5 3.5 3.5 0 0 0 3.5 3.5z" />
          <path d="M19.4 15a1.8 1.8 0 0 0 .4 2l.1.1-1.6 2.8-0.2-.1a2 2 0 0 0-2.1-.1l-0.3.2a7.9 7.9 0 0 1-2.2 1l-0.1.3a2 2 0 0 0-1.6 1.4H10a2 2 0 0 0-1.6-1.4l-0.1-.3a7.9 7.9 0 0 1-2.2-1l-0.3-.2a2 2 0 0 0-2.1.1l-0.2.1L1.9 17.1l.1-.1a1.8 1.8 0 0 0 .4-2l-.1-.3a7.8 7.8 0 0 1 0-2.5l.1-.3a1.8 1.8 0 0 0-.4-2l-.1-.1L3.5 5l.2.1a2 2 0 0 0 2.1.1l.3-.2a7.9 7.9 0 0 1 2.2-1l.1-.3A2 2 0 0 0 10 2.2h4a2 2 0 0 0 1.6 1.4l.1.3a7.9 7.9 0 0 1 2.2 1l.3.2a2 2 0 0 0 2.1-.1l.2-.1L22.1 7l-.1.1a1.8 1.8 0 0 0-.4 2l.1.3a7.8 7.8 0 0 1 0 2.5z" />
        </Svg>
      )
    case 'system':
      return (
        <Svg size={size} className={className} title={title || 'system'}>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
          <path d="M8 6v12" />
        </Svg>
      )
    case 'folder':
      return (
        <Svg size={size} className={className} title={title || 'folder'}>
          <path d="M3 7h6l2 2h10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
        </Svg>
      )
    case 'file':
      return (
        <Svg size={size} className={className} title={title || 'file'}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </Svg>
      )
    case 'grid':
      return (
        <Svg size={size} className={className} title={title || 'grid'}>
          <path d="M4 4h7v7H4z" />
          <path d="M13 4h7v7h-7z" />
          <path d="M4 13h7v7H4z" />
          <path d="M13 13h7v7h-7z" />
        </Svg>
      )
    case 'chart':
      return (
        <Svg size={size} className={className} title={title || 'chart'}>
          <path d="M4 19V5" />
          <path d="M8 19V11" />
          <path d="M12 19V8" />
          <path d="M16 19v-6" />
          <path d="M20 19V9" />
        </Svg>
      )
    case 'send':
      return (
        <Svg size={size} className={className} title={title || 'send'}>
          <path d="M22 2L11 13" />
          <path d="M22 2l-7 20-4-9-9-4z" />
        </Svg>
      )
    case 'info':
      return (
        <Svg size={size} className={className} title={title || 'info'}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 10v6" />
          <path d="M12 7h.01" />
        </Svg>
      )
    case 'lock':
      return (
        <Svg size={size} className={className} title={title || 'lock'}>
          <path d="M7 11V8a5 5 0 0 1 10 0v3" />
          <path d="M6 11h12v10H6z" />
        </Svg>
      )
    case 'key':
      return (
        <Svg size={size} className={className} title={title || 'key'}>
          <path d="M21 2l-2 2" />
          <path d="M7.5 14.5a4.5 4.5 0 1 1 6.4-6.4 4.5 4.5 0 0 1-6.4 6.4z" />
          <path d="M10.7 11.3L21 21" />
          <path d="M17 17l2-2" />
          <path d="M15 19l2-2" />
        </Svg>
      )
    default:
      return null
  }
}
