import "./index.css";
import { useEffect, useMemo, useState } from "react";
import { createJadwal, deleteJadwal, getJadwal, updateJadwal } from "./services/api";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

const emptyForm = {
  id: null,
  mata_kuliah: "",
  hari: "Senin",
  jam_mulai: "",
  jam_selesai: "",
  ruangan: "",
  dosen: "",
};

const validate = (data) => {
  if (!data.mata_kuliah.trim()) return "Mata kuliah wajib diisi.";
  if (!data.hari) return "Hari wajib dipilih.";
  if (!data.jam_mulai) return "Jam mulai wajib diisi.";
  if (!data.jam_selesai) return "Jam selesai wajib diisi.";
  if (!data.ruangan.trim()) return "Ruangan wajib diisi.";
  if (data.jam_selesai <= data.jam_mulai) return "Jam selesai harus lebih besar dari jam mulai.";
  return "";
};

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEdit = useMemo(() => form.id !== null, [form.id]);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getJadwal();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setError("Tidak bisa ambil data. Pastikan API jalan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = ({ target }) => {
    setForm((prev) => ({ ...prev, [target.name]: target.value }));
  };

  const handleEdit = (row) => {
    setError("");
    setForm({
      id: Number(row.id),
      mata_kuliah: row.mata_kuliah || "",
      hari: row.hari || "Senin",
      jam_mulai: String(row.jam_mulai || "").slice(0, 5),
      jam_selesai: String(row.jam_selesai || "").slice(0, 5),
      ruangan: row.ruangan || "",
      dosen: row.dosen || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate(form);
    if (msg) return setError(msg);

    setLoading(true);
    setError("");
    try {
      const payload = { ...form, id: isEdit ? Number(form.id) : undefined, dosen: form.dosen.trim() };
      isEdit ? await updateJadwal(payload) : await createJadwal(payload);
      setForm(emptyForm);
      await load();
    } catch {
      setError("Gagal simpan. Cek log backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus jadwal ini?")) return;
    setLoading(true);
    setError("");
    try {
      await deleteJadwal(Number(id));
      await load();
    } catch {
      setError("Gagal hapus. Cek endpoint delete.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="wrap">
      <header className="hero">
        <div>
          <p className="eyebrow">React + PHP + MySQL</p>
          <h2>Manajemen Jadwal Kuliah</h2>
        </div>
        <button type="button" className="ghost" onClick={load} disabled={loading}>
          Refresh
        </button>
      </header>

      {error && <p className="alert">{error}</p>}

      <section className="card">
        <div className="card-head">
          <h3>{isEdit ? "Edit Jadwal" : "Tambah Jadwal"}</h3>
          {isEdit && (
            <button type="button" className="ghost" onClick={cancelEdit} disabled={loading}>
              Batal
            </button>
          )}
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Mata Kuliah</span>
            <input
              name="mata_kuliah"
              value={form.mata_kuliah}
              onChange={handleChange}
              placeholder="Pemrograman Web"
              required
            />
          </label>

          <label className="field">
            <span>Hari</span>
            <select name="hari" value={form.hari} onChange={handleChange}>
              {HARI.map((hari) => (
                <option key={hari}>{hari}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Jam Mulai</span>
            <input type="time" name="jam_mulai" value={form.jam_mulai} onChange={handleChange} required />
          </label>

          <label className="field">
            <span>Jam Selesai</span>
            <input type="time" name="jam_selesai" value={form.jam_selesai} onChange={handleChange} required />
          </label>

          <label className="field">
            <span>Ruangan</span>
            <input name="ruangan" value={form.ruangan} onChange={handleChange} placeholder="Lab 2 / A101" required />
          </label>

          <label className="field">
            <span>Dosen (opsional)</span>
            <input name="dosen" value={form.dosen} onChange={handleChange} placeholder="Pak Budi" />
          </label>

          <div className="actions">
            <button type="submit" disabled={loading}>
              {loading ? "Memproses..." : isEdit ? "Simpan" : "Tambah"}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-head">
          <h3>Daftar Jadwal</h3>
          <small>{loading ? "Loading..." : `${items.length} data`}</small>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mata Kuliah</th>
                <th>Hari</th>
                <th>Mulai</th>
                <th>Selesai</th>
                <th>Ruangan</th>
                <th>Dosen</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td>{it.mata_kuliah}</td>
                  <td>{it.hari}</td>
                  <td>{String(it.jam_mulai).slice(0, 5)}</td>
                  <td>{String(it.jam_selesai).slice(0, 5)}</td>
                  <td>{it.ruangan}</td>
                  <td>{it.dosen || "-"}</td>
                  <td>
                    <button type="button" className="ghost" onClick={() => handleEdit(it)} disabled={loading}>
                      Edit
                    </button>{" "}
                    <button type="button" onClick={() => handleDelete(it.id)} disabled={loading}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {items.length === 0 && !loading && (
                <tr>
                  <td colSpan="7" align="center">
                    Belum ada data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
