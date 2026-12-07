import { useEffect, useState } from 'react'

const KEY = 'cloudtask-items'
const awal = [
  { id: 1, teks: 'Membuat repository GitHub', selesai: true },
  { id: 2, teks: 'Deploy aplikasi ke Vercel', selesai: true },
  { id: 3, teks: 'Screenshot tab Deployments', selesai: false },
  { id: 4, teks: 'Mengisi tabel jargon Vercel', selesai: false },
]

function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(data) ? data : awal
  } catch {
    return awal
  }
}

export default function Aplikasi() {
  const [items, setItems] = useState(muat)
  const [teks, setTeks] = useState('')
  const [filter, setFilter] = useState('semua')

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const tambah = (e) => {
    e.preventDefault()
    const t = teks.trim()
    if (!t) return
    setItems([...items, { id: Date.now(), teks: t, selesai: false }])
    setTeks('')
  }
  const toggle = (id) => setItems(items.map((i) => (i.id === id ? { ...i, selesai: !i.selesai } : i)))
  const hapus = (id) => setItems(items.filter((i) => i.id !== id))

  const tampil = items.filter((i) =>
    filter === 'aktif' ? !i.selesai : filter === 'selesai' ? i.selesai : true,
  )
  const jumlahSelesai = items.filter((i) => i.selesai).length
  const persen = items.length ? Math.round((jumlahSelesai / items.length) * 100) : 0

  return (
    <section className="app-page">
      <h1>Daftar Tugas Kelompok</h1>
      <p className="muted">Data tersimpan di browser Anda.</p>

      <div className="card">
        <div className="progress-head">
          <span>Progres</span>
          <strong>{jumlahSelesai}/{items.length} selesai ({persen}%)</strong>
        </div>
        <div className="progress"><div style={{ width: `${persen}%` }} /></div>

        <form className="todo-form" onSubmit={tambah}>
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Tulis tugas baru…"
            aria-label="Tugas baru"
          />
          <button className="btn btn-primary" type="submit">Tambah</button>
        </form>

        <div className="filters">
          {['semua', 'aktif', 'selesai'].map((f) => (
            <button key={f} className={filter === f ? 'chip active' : 'chip'} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {tampil.length === 0 && <li className="empty">Tidak ada tugas.</li>}
          {tampil.map((i) => (
            <li key={i.id} className={i.selesai ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={i.selesai} onChange={() => toggle(i.id)} />
                <span>{i.teks}</span>
              </label>
              <button className="icon-btn" onClick={() => hapus(i.id)} aria-label="Hapus">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
