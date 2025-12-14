const BASE_URL = "http://localhost/pweb-manajemen-jadwal/backend/jadwal";

export async function getJadwal() {
    const res = await fetch(`${BASE_URL}/read.php`);
    return res.json();
}

export async function createJadwal(payload) {
    const res = await fetch(`${BASE_URL}/create.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

export async function updateJadwal(payload) {
    const res = await fetch(`${BASE_URL}/update.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

export async function deleteJadwal(id) {
    const res = await fetch(`${BASE_URL}/delete.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
    });
    return res.json();
}
