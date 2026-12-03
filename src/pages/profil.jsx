import { useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const CSS = `
.pf{
  --ink:#0F1F33; --muted:#4B5D73; --green:#12805C; --green-soft:#DDF5EA;
  --navy:#0B2545; --blue:#1D5FD1; --blue-soft:#E6EFFD;
  --amber:#B45309; --amber-soft:#FEF3C7; --danger:#C62828; --danger-soft:#FDE8E8;
  --page:#F4F8FB; --card:#FFFFFF; --line:#D5DEE8; --track:#E2E8F0;
  --shadow:0 10px 28px rgba(15,31,51,.06);
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  color:var(--ink); background:var(--page); min-height:calc(100vh - 77px);
  text-align:left;
}
:root[data-theme="dark"] .pf{
  --ink:#F1F6FC; --muted:#DCE7F7; --green:#34D399; --green-soft:rgba(52,211,153,.14);
  --navy:#163B6E; --blue:#6FA8FF; --blue-soft:rgba(111,168,255,.15);
  --amber:#FBBF77; --amber-soft:rgba(251,191,119,.14); --danger:#FF9B9B; --danger-soft:rgba(255,155,155,.14);
  --page:#081A33; --card:#10325F; --line:#24497D; --track:#1B3F70;
  --shadow:0 10px 28px rgba(0,0,0,.28);
}
.pf *{box-sizing:border-box}
.pf .wrap{max-width:1180px;margin:0 auto;padding:32px 24px 56px}
.pf .head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:26px}
.pf .eyebrow{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--green);margin-bottom:6px}
.pf h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(26px,3.6vw,36px);line-height:1.15;margin:0}
.pf .sub{color:var(--muted);font-size:15px;margin:6px 0 0}
.pf .head-actions{display:flex;gap:10px;flex-wrap:wrap}

.pf .btn{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:10px 16px;font:600 14px/1.2 'Inter',sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:transform .14s,border-color .14s,background .14s}
.pf .btn:hover:not(:disabled){border-color:var(--green);transform:translateY(-1px)}
.pf .btn:disabled{opacity:.55;cursor:default}
.pf .btn.primary{background:var(--green);border-color:var(--green);color:#fff}
:root[data-theme="dark"] .pf .btn.primary{color:#06251C}
.pf .btn.ghost{background:transparent}
.pf .btn.danger{border-color:var(--danger);color:var(--danger);background:transparent}

.pf .banner{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--green);border-radius:18px;padding:18px 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px;box-shadow:var(--shadow)}
.pf .banner b{display:block;font-family:'Space Grotesk',sans-serif;font-size:16px;margin-bottom:3px}
.pf .banner span{font-size:14px;color:var(--muted)}

.pf .grid{display:grid;grid-template-columns:360px 1fr;gap:22px;align-items:start}
@media(max-width:920px){.pf .grid{grid-template-columns:1fr}}

.pf .card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px;box-shadow:var(--shadow)}
.pf .card.locked-stats{opacity:.82}
.pf .stack{display:grid;gap:22px}

.pf .id-top{display:flex;flex-direction:column;align-items:center;text-align:center;padding-bottom:20px;border-bottom:1px solid var(--line)}
.pf .avatar{width:76px;height:76px;border-radius:22px;background:linear-gradient(135deg,var(--green),var(--blue));color:#fff;display:grid;place-items:center;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:26px;letter-spacing:.03em;margin-bottom:14px;box-shadow:0 8px 18px rgba(18,128,92,.22)}
:root[data-theme="dark"] .pf .avatar{color:#06251C}
.pf .name{font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:700;margin:0}
.pf .email{font-size:13px;color:var(--muted);margin:4px 0 10px;word-break:break-all}
.pf .role-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:12.5px;font-weight:700;background:var(--green-soft);color:var(--green)}

.pf .edit-box{width:100%;margin-top:14px;text-align:left}
.pf .edit-box input{width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid var(--green);background:var(--page);color:var(--ink);font:500 14px 'Inter',sans-serif;outline:none}
.pf .edit-row{display:flex;gap:8px;margin-top:8px}
.pf .msg{margin-top:10px;font-size:13px;padding:9px 12px;border-radius:10px}
.pf .msg.ok{background:var(--green-soft);color:var(--green)}
.pf .msg.err{background:var(--danger-soft);color:var(--danger)}

.pf .ring-wrap{display:flex;flex-direction:column;align-items:center;padding-top:22px}
.pf .ring{
  --pct:0;
  width:152px;height:152px;border-radius:50%;
  background:conic-gradient(var(--ring-color,var(--green)) calc(var(--pct) * 1%), var(--track) 0);
  display:grid;place-items:center;position:relative;
}
.pf .ring::before{
  content:"";position:absolute;inset:14px;border-radius:50%;background:var(--card);
}
.pf .ring-inner{position:relative;z-index:1;text-align:center}
.pf .ring-num{font-family:'Space Grotesk',sans-serif;font-size:34px;font-weight:700;line-height:1.05;display:block}
.pf .ring-lbl{font-size:12px;color:var(--muted);font-weight:600;margin-top:2px;display:block}
.pf .risk-tag{margin-top:14px;font-size:13px;font-weight:700;padding:5px 14px;border-radius:999px}
.pf .risk-low{background:var(--green-soft);color:var(--green)}
.pf .risk-mid{background:var(--amber-soft);color:var(--amber)}
.pf .risk-high{background:var(--danger-soft);color:var(--danger)}
.pf .ring-note{font-size:13px;color:var(--muted);text-align:center;margin:10px 0 0;line-height:1.5}

.pf .card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
.pf .card-head h2{font-family:'Space Grotesk',sans-serif;font-size:19px;margin:0}
.pf .card-tag{font-size:12px;font-weight:600;color:var(--muted)}

.pf .prog-list{display:grid;gap:16px}
.pf .prog-meta{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;margin-bottom:7px}
.pf .prog-title{font-weight:600}
.pf .prog-val{font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}
.pf .bar{height:10px;border-radius:999px;background:var(--track);overflow:hidden}
.pf .bar-fill{height:100%;border-radius:999px;transition:width .35s ease}
.pf .bar-green{background:var(--green)}
.pf .bar-blue{background:var(--blue)}
.pf .bar-amber{background:var(--amber)}

.pf .badges{display:flex;flex-wrap:wrap;gap:10px}
.pf .badge{padding:9px 15px;border-radius:999px;font-size:13px;font-weight:700;border:1px solid transparent;display:inline-flex;align-items:center;gap:8px}
.pf .badge-dot{width:8px;height:8px;border-radius:50%;background:currentColor}
.pf .badge.unlocked{background:var(--green-soft);color:var(--green);border-color:rgba(18,128,92,.22)}
.pf .badge.unlocked.alt{background:var(--blue-soft);color:var(--blue);border-color:rgba(29,95,209,.22)}
.pf .badge.unlocked.warm{background:var(--amber-soft);color:var(--amber);border-color:rgba(180,83,9,.22)}
.pf .badge.locked{background:transparent;color:var(--muted);border-color:var(--line);opacity:.8}

.pf .table-wrap{overflow-x:auto}
.pf table{width:100%;border-collapse:collapse;font-size:14px}
.pf th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:0 12px 12px;border-bottom:1px solid var(--line)}
.pf td{padding:13px 12px;border-bottom:1px solid var(--line);vertical-align:middle}
.pf tr:last-child td{border-bottom:none}
.pf .pill-sm{display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:var(--green-soft);color:var(--green)}
.pf .empty{padding:26px 16px;text-align:center;color:var(--muted);font-size:14px;border:1px dashed var(--line);border-radius:16px}
.pf .quick-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;padding-top:18px;border-top:1px solid var(--line)}

:root[data-theme="dark"] .pf,
:root[data-theme="dark"] .pf h1,
:root[data-theme="dark"] .pf h2,
:root[data-theme="dark"] .pf h3,
:root[data-theme="dark"] .pf h4,
:root[data-theme="dark"] .pf h5,
:root[data-theme="dark"] .pf h6,
:root[data-theme="dark"] .pf p,
:root[data-theme="dark"] .pf b,
:root[data-theme="dark"] .pf strong,
:root[data-theme="dark"] .pf small,
:root[data-theme="dark"] .pf label,
:root[data-theme="dark"] .pf li,
:root[data-theme="dark"] .pf th,
:root[data-theme="dark"] .pf td,
:root[data-theme="dark"] .pf span:not(.role-pill):not(.risk-tag):not(.pill-sm):not(.badge-dot) {
  color: #F1F6FC;
}
:root[data-theme="dark"] .pf .eyebrow {
  color: #34D399;
}
:root[data-theme="dark"] .pf .btn.primary {
  color: #06251C;
}
:root[data-theme="dark"] .pf .btn.danger {
  color: #FF9B9B;
}

@media(max-width:560px){
  .pf .wrap{padding:22px 16px 44px}
  .pf .card{padding:20px 18px;border-radius:18px}
}
@media(prefers-reduced-motion:reduce){
  .pf .btn,.pf .bar-fill{transition:none}
}
`

const TOTAL_MATERI = 6
const TOTAL_SIMULASI = 4
const TOTAL_KUIS_TARGET = 1

function parseProgressCount(raw, maxCount) {
  if (!raw) return 0
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      const unique = new Set(
        parsed.map((item) => (typeof item === 'object' && item !== null ? item.id ?? item.key : item))
      )
      return Math.min(unique.size, maxCount)
    }
    if (parsed && typeof parsed === 'object') {
      const doneKeys = Object.entries(parsed).filter(([, v]) => Boolean(v))
      return Math.min(doneKeys.length, maxCount)
    }
  } catch {}
  return 0
}

function getInitials(label) {
  const parts = String(label || 'PG')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parts.length) return 'PG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function formatDateId(iso) {
  if (!iso) return '-'
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

export default function ProfilPage({
  user,
  onOpenAuth,
  onLogout,
  onNavigate,
}) {
  const [profileName, setProfileName] = useState('')
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [savingName, setSavingName] = useState(false)
  const [statusMsg, setStatusMsg] = useState(null)

  const [attempts, setAttempts] = useState([])
  const [loadingHistory, setLoadingHistory] = useState(false)

  const [edukasiDone, setEdukasiDone] = useState(0)
  const [simulasiDone, setSimulasiDone] = useState(0)

  useEffect(() => {
    if (!user) {
      setEdukasiDone(0)
      setSimulasiDone(0)
      return
    }

    const userEduKey = `jd-edukasi-done-${user.id}`
    const userSimKey = `jd-simulasi-done-${user.id}`
    const userQuizKey = `jd-kuis-attempts-${user.id}`

    const syncLocalProgress = () => {
      setEdukasiDone(parseProgressCount(localStorage.getItem(userEduKey), TOTAL_MATERI))
      setSimulasiDone(parseProgressCount(localStorage.getItem(userSimKey), TOTAL_SIMULASI))
      try {
        const localQuiz = JSON.parse(localStorage.getItem(userQuizKey) || '[]')
        if (Array.isArray(localQuiz) && localQuiz.length > 0) {
          setAttempts((prev) => (prev.length ? prev : localQuiz))
        }
      } catch {}
    }

    syncLocalProgress()
    window.addEventListener('jd-progress-update', syncLocalProgress)
    window.addEventListener('storage', syncLocalProgress)
    return () => {
      window.removeEventListener('jd-progress-update', syncLocalProgress)
      window.removeEventListener('storage', syncLocalProgress)
    }
  }, [user])

  useEffect(() => {
    if (!user) {
      setProfileName('')
      setAttempts([])
      setEditing(false)
      setStatusMsg(null)
      return
    }

    const fallbackName =
      user.user_metadata?.display_name ||
      user.email?.split('@')[0] ||
      'Pengguna'
    setProfileName(fallbackName)
    setDraftName(fallbackName)

    const readLocalAttempts = () => {
      try {
        const raw = localStorage.getItem(`jd-kuis-attempts-${user.id}`)
        const parsed = JSON.parse(raw || '[]')
        return Array.isArray(parsed) ? parsed : []
      } catch {
        return []
      }
    }

    const initialLocal = readLocalAttempts()
    if (initialLocal.length > 0) {
      setAttempts(initialLocal)
    }

    if (!isSupabaseConfigured()) return

    let active = true
    setLoadingHistory(true)

    ;(async () => {
      try {
        const { data: prof } = await supabase
          .from('profiles')
          .select('display_name')
          .eq('id', user.id)
          .maybeSingle()

        if (active && prof?.display_name) {
          setProfileName(prof.display_name)
          setDraftName(prof.display_name)
        }
      } catch {}

      try {
        const { data: rows, error } = await supabase
          .from('quiz_attempts')
          .select('id, score, accuracy, best_streak, correct_answers, total_questions, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(8)

        if (active) {
          if (!error && Array.isArray(rows) && rows.length > 0) {
            setAttempts(rows)
          } else {
            setAttempts(readLocalAttempts())
          }
        }
      } catch {
        if (active) setAttempts(readLocalAttempts())
      } finally {
        if (active) setLoadingHistory(false)
      }
    })()

    return () => {
      active = false
    }
  }, [user])

  const displayName = user
    ? profileName || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Pengguna'
    : 'Tamu JejakDigital'

  const activeEdu = user ? edukasiDone : 0
  const activeSim = user ? simulasiDone : 0
  const activeAttempts = user ? attempts : []
  const kuisDone = user ? Math.min(activeAttempts.length, TOTAL_KUIS_TARGET) : 0

  const bestAccuracy = useMemo(() => {
    if (!user || !activeAttempts.length) return 0
    return Math.max(...activeAttempts.map((a) => Number(a.accuracy) || 0))
  }, [user, activeAttempts])

  const privacyScore = useMemo(() => {
    if (!user) return 0
    const eduRatio = activeEdu / TOTAL_MATERI
    const simRatio = activeSim / TOTAL_SIMULASI
    const kuisFactor = activeAttempts.length ? Math.min(1, 0.55 + (bestAccuracy / 100) * 0.45) : 0
    if (activeEdu === 0 && activeSim === 0 && !activeAttempts.length) return 0
    const raw = Math.round(eduRatio * 35 + simRatio * 25 + kuisFactor * 40)
    return Math.max(0, Math.min(100, raw))
  }, [user, activeEdu, activeSim, activeAttempts.length, bestAccuracy])

  const levelInfo = useMemo(() => {
    if (!user) return { level: 0, title: 'Belum masuk akun' }
    if (privacyScore >= 85) return { level: 5, title: 'Pelindung Digital' }
    if (privacyScore >= 70) return { level: 4, title: 'Penjaga Data' }
    if (privacyScore >= 50) return { level: 3, title: 'Pengamat Privasi' }
    if (privacyScore >= 25) return { level: 2, title: 'Penjelajah Waspada' }
    return { level: 1, title: 'Pemula Digital' }
  }, [user, privacyScore])

  const riskInfo = useMemo(() => {
    if (!user) return { label: 'Belum masuk akun', cls: 'risk-high', ring: 'var(--track)' }
    if (privacyScore >= 75) return { label: 'Risiko rendah', cls: 'risk-low', ring: 'var(--green)' }
    if (privacyScore >= 40) return { label: 'Risiko sedang', cls: 'risk-mid', ring: 'var(--amber)' }
    return { label: 'Belum terukur', cls: 'risk-high', ring: 'var(--danger)' }
  }, [user, privacyScore])

  const badges = useMemo(
    () => [
      { id: 'b1', label: 'Pemula Aman', tone: '', unlocked: !!user && (activeEdu >= 1 || activeSim >= 1 || activeAttempts.length >= 1) },
      { id: 'b2', label: 'Pembaca Aktif', tone: 'alt', unlocked: !!user && activeEdu >= 3 },
      { id: 'b3', label: 'Penjaga Data', tone: 'warm', unlocked: !!user && privacyScore >= 70 },
      { id: 'b4', label: 'Ahli Privasi', tone: '', unlocked: !!user && bestAccuracy >= 80 && activeEdu >= 5 },
    ],
    [user, activeEdu, activeSim, activeAttempts.length, privacyScore, bestAccuracy]
  )

  const handleSaveName = async (e) => {
    e.preventDefault()
    const clean = draftName.trim()
    if (!clean) {
      setStatusMsg({ type: 'err', text: 'Nama tampilan tidak boleh kosong.' })
      return
    }
    if (!user) return

    setSavingName(true)
    setStatusMsg(null)
    try {
      await supabase.auth.updateUser({ data: { display_name: clean } })
      const { error } = await supabase
        .from('profiles')
        .upsert({ id: user.id, display_name: clean, updated_at: new Date().toISOString() })
      if (error) throw error

      setProfileName(clean)
      setEditing(false)
      setStatusMsg({ type: 'ok', text: 'Nama tampilan berhasil diperbarui.' })
    } catch (err) {
      setStatusMsg({ type: 'err', text: err?.message || 'Gagal menyimpan perubahan nama.' })
    } finally {
      setSavingName(false)
    }
  }

  return (
    <div className="pf">
      <style>{CSS}</style>
      <div className="wrap">
        <div className="head">
          <div>
            <div className="eyebrow">PUSAT KENDALI AKUN &amp; PROGRES</div>
            <h1>Profil Saya</h1>
            <p className="sub">
              {user
                ? 'Pantau tingkat keamanan digital, progres modul, dan riwayat kuis yang tersimpan pada akunmu.'
                : 'Statistik profil tidak aktif sebelum masuk. Masuk untuk mengaktifkan progres, skor privasi, dan riwayat kuis.'}
            </p>
          </div>
          {user && (
            <div className="head-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setDraftName(displayName)
                  setEditing((v) => !v)
                  setStatusMsg(null)
                }}
              >
                {editing ? 'Batal Edit' : 'Edit Nama'}
              </button>
              <button type="button" className="btn danger" onClick={onLogout}>
                Keluar
              </button>
            </div>
          )}
        </div>

        {!user && (
          <div className="banner">
            <div>
              <b>Belum masuk akun</b>
              <span>Masuk terlebih dahulu untuk mengaktifkan statistik progres, skor privasi, serta mengakses Simulasi dan Kuis.</span>
            </div>
            <button type="button" className="btn primary" onClick={onOpenAuth}>
              Masuk Sekarang
            </button>
          </div>
        )}

        <div className="grid">
          <aside className={`card ${!user ? 'locked-stats' : ''}`}>
            <div className="id-top">
              <div className="avatar" aria-hidden="true">{getInitials(displayName)}</div>
              <h2 className="name">{displayName}</h2>
              <div className="email">{user ? user.email : 'Belum masuk akun'}</div>
              <span className="role-pill">
                {user ? `${levelInfo.title} · Level ${levelInfo.level}` : levelInfo.title}
              </span>

              {editing && user && (
                <form className="edit-box" onSubmit={handleSaveName}>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Nama tampilan baru"
                    aria-label="Nama tampilan baru"
                  />
                  <div className="edit-row">
                    <button type="submit" className="btn primary" disabled={savingName}>
                      {savingName ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      className="btn ghost"
                      onClick={() => {
                        setEditing(false)
                        setDraftName(displayName)
                      }}
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              {statusMsg && (
                <div className={`msg ${statusMsg.type}`} role="status">
                  {statusMsg.text}
                </div>
              )}
            </div>

            <div className="ring-wrap">
              <div
                className="ring"
                style={{ '--pct': privacyScore, '--ring-color': riskInfo.ring }}
                aria-label={`Skor privasi ${privacyScore} dari 100`}
              >
                <div className="ring-inner">
                  <span className="ring-num">{privacyScore}</span>
                  <span className="ring-lbl">Skor privasi</span>
                </div>
              </div>
              <span className={`risk-tag ${riskInfo.cls}`}>{riskInfo.label}</span>
              <p className="ring-note">
                {user
                  ? 'Dihitung dari kelengkapan materi edukasi, simulasi, dan akurasi kuis.'
                  : 'Belum masuk akun — skor privasi belum aktif.'}
              </p>
            </div>
          </aside>

          <div className="stack">
            <section className={`card ${!user ? 'locked-stats' : ''}`} aria-labelledby="pf-prog-title">
              <div className="card-head">
                <h2 id="pf-prog-title">Progres belajar</h2>
                <span className="card-tag">{user ? 'Sinkron otomatis' : 'Belum masuk akun'}</span>
              </div>

              <div className="prog-list">
                <div>
                  <div className="prog-meta">
                    <span className="prog-title">Edukasi literasi digital</span>
                    <span className="prog-val">{activeEdu} dari {TOTAL_MATERI}</span>
                  </div>
                  <div className="bar">
                    <div
                      className="bar-fill bar-green"
                      style={{ width: `${Math.round((activeEdu / TOTAL_MATERI) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="prog-meta">
                    <span className="prog-title">Simulasi kasus keamanan</span>
                    <span className="prog-val">{activeSim} dari {TOTAL_SIMULASI}</span>
                  </div>
                  <div className="bar">
                    <div
                      className="bar-fill bar-blue"
                      style={{ width: `${Math.round((activeSim / TOTAL_SIMULASI) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="prog-meta">
                    <span className="prog-title">Kuis evaluasi mandiri</span>
                    <span className="prog-val">{kuisDone} dari {TOTAL_KUIS_TARGET}</span>
                  </div>
                  <div className="bar">
                    <div
                      className="bar-fill bar-amber"
                      style={{ width: `${Math.round((kuisDone / TOTAL_KUIS_TARGET) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="quick-links">
                <button type="button" className="btn" onClick={() => onNavigate?.('edukasi')}>
                  Buka Edukasi
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => (user ? onNavigate?.('simulasi') : onOpenAuth?.())}
                >
                  {user ? 'Mulai Simulasi' : 'Masuk untuk Simulasi'}
                </button>
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => (user ? onNavigate?.('kuis') : onOpenAuth?.())}
                >
                  {user ? 'Kerjakan Kuis' : 'Masuk untuk Kuis'}
                </button>
              </div>
            </section>

            <section className={`card ${!user ? 'locked-stats' : ''}`} aria-labelledby="pf-badge-title">
              <div className="card-head">
                <h2 id="pf-badge-title">Badge pencapaian</h2>
                <span className="card-tag">
                  {user ? `${badges.filter((b) => b.unlocked).length} dari ${badges.length} terbuka` : 'Belum masuk akun'}
                </span>
              </div>

              <div className="badges">
                {badges.map((b) => (
                  <span
                    key={b.id}
                    className={`badge ${b.unlocked ? `unlocked ${b.tone}`.trim() : 'locked'}`}
                  >
                    <span className="badge-dot" aria-hidden="true" />
                    {b.label}
                  </span>
                ))}
              </div>
            </section>

            <section className={`card ${!user ? 'locked-stats' : ''}`} aria-labelledby="pf-history-title">
              <div className="card-head">
                <h2 id="pf-history-title">Riwayat kuis terbaru</h2>
                <span className="card-tag">
                  {user ? `${activeAttempts.length} percobaan` : 'Belum masuk akun'}
                </span>
              </div>

              {!user ? (
                <div className="empty">
                  Belum masuk akun. Masuk ke akunmu untuk melihat riwayat kuis dan statistik.
                </div>
              ) : loadingHistory ? (
                <div className="empty">Memuat riwayat kuis...</div>
              ) : !activeAttempts.length ? (
                <div className="empty">
                  Belum ada riwayat kuis tersimpan. Selesaikan kuis untuk mencatat skormu di sini.
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Tanggal</th>
                        <th>Benar</th>
                        <th>Akurasi</th>
                        <th>Skor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeAttempts.map((row) => (
                        <tr key={row.id}>
                          <td>{formatDateId(row.created_at)}</td>
                          <td>{row.correct_answers}/{row.total_questions}</td>
                          <td><span className="pill-sm">{Number(row.accuracy) || 0}%</span></td>
                          <td><strong>{row.score} poin</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}