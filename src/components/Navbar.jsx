import { useEffect, useState } from 'react'

const CSS = `
:root{--blue:#1D5FD1;--navy:#0B2545;--green:#12805C;--mint:#34D399;--bg:#F4F8FB;--card:#FFFFFF;--text:#0F1F33;--line:#D5DEE8}
:root[data-theme="dark"]{--bg:#081A33;--card:#10325F;--text:#F1F6FC;--line:#24497D;--blue:#6FA8FF;--green:#34D399}
html{scroll-padding-top:92px}
.jd-spacer{height:77px}
.jd-top{position:fixed;top:0;left:0;right:0;z-index:50;text-align:left;background:var(--bg);view-transition-name:jd-nav;border-bottom:1px solid var(--line);font:400 17px/1.6 Inter,system-ui,sans-serif;color:var(--text)}
.jd-top *{box-sizing:border-box}
.jd-top button{font:inherit;cursor:pointer}
.jd-top :focus-visible{outline:3px solid var(--blue);outline-offset:3px;border-radius:8px}
.jd-nav{max-width:1180px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:76px;gap:16px}
.jd-logo{display:flex;align-items:center;gap:10px;font:700 21px 'Space Grotesk',sans-serif;text-decoration:none;color:inherit}
.jd-logo i{width:34px;height:34px;border-radius:10px;background:var(--green);color:#fff;display:grid;place-items:center;font-style:normal}
:root[data-theme="dark"] .jd-logo i{color:#06251C}
.jd-menu{display:flex;gap:30px}
.jd-menu a{text-decoration:none;font-weight:500;padding:6px 0;border-bottom:2px solid transparent;color:inherit;transition:color .2s,border-color .2s}
.jd-menu a:hover,.jd-menu a[aria-current="page"]{border-color:var(--green);color:var(--green)}
.jd-actions{display:flex;gap:10px;align-items:center}
.jd-top .jd-icon{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text)}
.jd-top .jd-burger{display:none}
.jd-top .jd-login{background:var(--navy);color:#fff;border:0;border-radius:999px;padding:0 24px;min-height:44px;font-weight:600}
:root[data-theme="dark"] .jd-top .jd-login{background:var(--mint);color:#06251C}
.jd-user-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:14px;font-weight:600;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.jd-top .jd-logout{background:transparent;color:var(--text);border:1px solid var(--line);border-radius:999px;padding:0 16px;min-height:40px;font-size:14px;font-weight:600}
.jd-mobile-auth{display:none}
@media(max-width:900px){
  .jd-menu{position:absolute;top:76px;left:0;right:0;flex-direction:column;gap:0;background:var(--card);border-bottom:1px solid var(--line);padding:8px 24px 16px;
    visibility:hidden;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .2s,transform .2s,visibility .2s}
  .jd-menu.open{visibility:visible;opacity:1;transform:none;pointer-events:auto}
  .jd-menu a{padding:14px 0}
  .jd-top .jd-burger{display:inline-block}
}
@media(max-width:560px){
  .jd-top .jd-login,.jd-user-pill,.jd-top .jd-logout{display:none}
  .jd-mobile-auth{display:flex;gap:10px;margin-top:10px;padding-top:12px;border-top:1px solid var(--line)}
  .jd-mobile-auth button{flex:1;min-height:42px;border-radius:12px;font-weight:600;font-size:14px;border:1px solid var(--line);background:var(--bg);color:var(--text)}
  .jd-mobile-auth button.primary{background:var(--green);color:#fff;border:0}
  .jd-nav{padding:0 18px}
}
@media(prefers-reduced-motion:reduce){.jd-menu{transition:none}}
`

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Material+Symbols+Rounded&display=swap'

const NAV = [
  ['Beranda', 'home', ''],
  ['Edukasi', 'edukasi', ''],
  ['Simulasi', 'simulasi', ''],
  ['Kuis', 'kuis', ''],
  ['Profil', 'profil', ''],
]

const ACTIVE = { home: 'Beranda', edukasi: 'Edukasi', simulasi: 'Simulasi', kuis: 'Kuis', profil: 'Profil' }

export default function Navbar({ page, onNavigate, user, onOpenAuth, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (document.getElementById('jd-fonts')) return
    const l = document.createElement('link')
    l.id = 'jd-fonts'; l.rel = 'stylesheet'; l.href = FONT_URL
    document.head.appendChild(l)
  }, [])

  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('jd-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') }
    catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('jd-theme', theme) } catch {}
  }, [theme])

  const go = (e, target, hash) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(target, hash)
  }

  const displayName =
    user?.user_metadata?.display_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'

  return (
    <>
      <style>{CSS}</style>
      <header className="jd-top">
        <div className="jd-nav">
          <a className="jd-logo" href="#beranda" onClick={(e) => go(e, 'home', '')}><i>J</i>JejakDigital</a>
          <nav className={`jd-menu ${menuOpen ? 'open' : ''}`} aria-label="Menu utama">
            {NAV.map(([label, target, hash]) => (
              <a key={label} href={hash || `#${target === 'home' ? 'beranda' : target}`}
                aria-current={ACTIVE[page] === label ? 'page' : undefined}
                onClick={(e) => go(e, target, hash)}>
                {label}
              </a>
            ))}

            <div className="jd-mobile-auth">
              {user ? (
                <>
                  <button type="button" disabled>{displayName}</button>
                  <button type="button" onClick={() => { setMenuOpen(false); onLogout?.() }}>Keluar</button>
                </>
              ) : (
                <button type="button" className="primary" onClick={() => { setMenuOpen(false); onOpenAuth?.() }}>
                  Masuk / Daftar
                </button>
              )}
            </div>
          </nav>

          <div className="jd-actions">
            <button type="button" className="jd-icon" aria-label="Ganti mode terang/gelap"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>◐</button>
            <button type="button" className="jd-icon jd-burger" aria-label="Buka menu" aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}>☰</button>

            {user ? (
              <>
                <span className="jd-user-pill" title={user.email}>👤 {displayName}</span>
                <button type="button" className="jd-logout" onClick={onLogout}>Keluar</button>
              </>
            ) : (
              <button type="button" className="jd-login" onClick={onOpenAuth}>Masuk</button>
            )}
          </div>
        </div>
      </header>
      <div className="jd-spacer" aria-hidden="true" />
    </>
  )
}