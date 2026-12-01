import { useState } from 'react'
import { supabase } from '../lib/supabase'

const CSS = `
.jd-auth-backdrop{position:fixed;inset:0;z-index:100;background:rgba(8,26,51,.58);backdrop-filter:blur(4px);display:grid;place-items:center;padding:18px;animation:jdFade .18s ease}
@keyframes jdFade{from{opacity:0}to{opacity:1}}
.jd-auth-box{width:min(100%,430px);background:var(--card,#fff);color:var(--text,#0F1F33);border:1px solid var(--line,#D5DEE8);border-radius:24px;padding:28px;box-shadow:0 20px 50px rgba(0,0,0,.25);position:relative;text-align:left;font:400 15px/1.5 Inter,system-ui,sans-serif}
.jd-auth-box *{box-sizing:border-box}
.jd-auth-close{position:absolute;top:16px;right:16px;width:36px;height:36px;border-radius:10px;border:1px solid var(--line,#D5DEE8);background:var(--bg,#F4F8FB);color:var(--text,#0F1F33);font:700 16px Inter,sans-serif;cursor:pointer}
.jd-auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--bg,#F4F8FB);border:1px solid var(--line,#D5DEE8);padding:5px;border-radius:14px;margin:14px 0 20px}
.jd-auth-tabs button{border:0;background:transparent;color:var(--text2,#4B5D73);font:600 14px Inter,sans-serif;padding:9px;border-radius:10px;cursor:pointer;transition:background .2s,color .2s}
.jd-auth-tabs button.on{background:var(--green,#12805C);color:#fff}
:root[data-theme="dark"] .jd-auth-tabs button.on{color:#06251C}
.jd-auth-box h2{font:700 24px/1.2 'Space Grotesk',sans-serif;margin:0 36px 4px 0}
.jd-auth-sub{font-size:13.5px;color:var(--text2,#4B5D73);margin:0}
.jd-auth-field{margin-bottom:14px}
.jd-auth-field label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.jd-auth-field input{width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line,#D5DEE8);background:var(--bg,#F4F8FB);color:var(--text,#0F1F33);font:inherit;outline:0}
.jd-auth-field input:focus{border-color:var(--green,#12805C)}
.jd-auth-pw-wrap{position:relative;display:flex;align-items:center}
.jd-auth-pw-wrap input{padding-right:44px}
.jd-auth-eye{position:absolute;right:8px;width:32px;height:32px;border:0;background:transparent;color:var(--text2,#4B5D73);border-radius:8px;display:grid;place-items:center;cursor:pointer;transition:color .15s,background .15s}
.jd-auth-eye:hover{color:var(--text,#0F1F33);background:rgba(128,128,128,.1)}
.jd-auth-eye .ms{font-family:'Material Symbols Rounded';font-weight:400;font-style:normal;font-size:20px;line-height:1;display:inline-block;font-feature-settings:'liga';-webkit-font-smoothing:antialiased}
.jd-auth-msg{padding:11px 14px;border-radius:12px;font-size:13px;margin-bottom:14px;line-height:1.5}
.jd-auth-msg.err{background:var(--danger-bg,#FDE8E8);color:var(--danger,#C62828)}
.jd-auth-msg.ok{background:var(--green-soft,#DDF5EA);color:var(--green,#12805C)}
.jd-auth-submit{width:100%;min-height:46px;border:0;border-radius:12px;background:var(--green,#12805C);color:#fff;font:700 15px Inter,sans-serif;cursor:pointer}
:root[data-theme="dark"] .jd-auth-submit{color:#06251C}
.jd-auth-submit:disabled{opacity:.6;cursor:default}
`

export default function AuthModal({ open, onClose }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null) // { type: 'err' | 'ok', text }

  if (!open) return null

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setMsg(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg(null)

    if (password.length < 6) {
      setMsg({ type: 'err', text: 'Kata sandi minimal 6 karakter.' })
      return
    }

    setLoading(true)
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (error) throw error
        setEmail('')
        setPassword('')
        setShowPass(false)
        onClose()
      } else {
        const cleanName = name.trim()
        if (!cleanName) {
          setMsg({ type: 'err', text: 'Nama tampilan wajib diisi.' })
          setLoading(false)
          return
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: cleanName },
          },
        })
        if (error) throw error

        if (data.session) {
          setName('')
          setEmail('')
          setPassword('')
          setShowPass(false)
          onClose()
        } else {
          setMsg({
            type: 'ok',
            text: 'Pendaftaran berhasil! Silakan cek kotak masuk emailmu untuk verifikasi akun sebelum masuk.',
          })
        }
      }
    } catch (err) {
      const raw = err?.message || ''
      const friendly = raw.includes('Invalid login credentials')
        ? 'Email atau kata sandi salah.'
        : raw.includes('User already registered')
          ? 'Email ini sudah terdaftar. Silakan masuk.'
          : raw || 'Terjadi kesalahan saat memproses akun.'
      setMsg({ type: 'err', text: friendly })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="jd-auth-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <style>{CSS}</style>
      <div className="jd-auth-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="jd-auth-close" aria-label="Tutup" onClick={onClose}>✕</button>
        <h2>{mode === 'login' ? 'Masuk ke JejakDigital' : 'Buat Akun Baru'}</h2>
        <p className="jd-auth-sub">
          {mode === 'login'
            ? 'Simpan progres belajar dan riwayat skor kuismu.'
            : 'Daftar gratis untuk menyimpan nama di leaderboard dan progres belajarmu.'}
        </p>

        <div className="jd-auth-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={mode === 'login'}
            className={mode === 'login' ? 'on' : ''} onClick={() => switchMode('login')}>
            Masuk
          </button>
          <button type="button" role="tab" aria-selected={mode === 'register'}
            className={mode === 'register' ? 'on' : ''} onClick={() => switchMode('register')}>
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="jd-auth-field">
              <label htmlFor="jd-name">Nama Tampilan</label>
              <input id="jd-name" type="text" placeholder="Contoh: Dimas" value={name}
                onChange={(e) => setName(e.target.value)} required />
            </div>
          )}

          <div className="jd-auth-field">
            <label htmlFor="jd-email">Email</label>
            <input id="jd-email" type="email" placeholder="nama@email.com" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="jd-auth-field">
            <label htmlFor="jd-pass">Kata Sandi</label>
            <div className="jd-auth-pw-wrap">
              <input
                id="jd-pass"
                type={showPass ? 'text' : 'password'}
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="jd-auth-eye"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                aria-pressed={showPass}
              >
                <span className="ms" aria-hidden="true">
                  {showPass ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {msg && <div className={`jd-auth-msg ${msg.type}`}>{msg.text}</div>}

          <button type="submit" className="jd-auth-submit" disabled={loading}>
            {loading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar Sekarang'}
          </button>
        </form>
      </div>
    </div>
  )
}