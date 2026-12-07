import { anggota } from '../data/anggota.js'
import { info } from '../data/info.js'

function inisial(nama) {
  return nama.split(' ').filter(Boolean).slice(0, 2).map((s) => s[0]).join('').toUpperCase()
}

export default function Tim() {
  return (
    <section>
      <div className="page-head">
        <span className="badge">{info.kelompok} · {info.kelas}</span>
        <h1>Profil Anggota Kelompok</h1>
        <p className="muted">{info.mataKuliah}</p>
      </div>

      <div className="grid grid-team">
        {anggota.map((a) => (
          <article className="card member" key={a.nama + a.nim}>
            {a.foto ? (
              <img className="avatar" src={a.foto} alt={`Foto ${a.nama}`} />
            ) : (
              <div className="avatar avatar-initial">{inisial(a.nama)}</div>
            )}
            <h3>{a.nama}</h3>
            <p className="nim">NIM {a.nim}</p>
            <p className="role">{a.peran}</p>
            <p className="muted bio">{a.bio}</p>
            <div className="tags">
              {a.keahlian.map((k) => <span className="tag" key={k}>{k}</span>)}
            </div>
            <div className="links">
              {a.github && <a href={a.github} target="_blank" rel="noreferrer">GitHub</a>}
              {a.email && <a href={`mailto:${a.email}`}>Email</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
